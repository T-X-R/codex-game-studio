import { lstat, readFile, realpath } from 'node:fs/promises';
import { stringify } from 'yaml';
import { parseConfig, enums, type Json } from './config.js';
import { StudioError } from './contract.js';
import { safePath } from './files.js';
import { metadata } from './metadata.js';
import type { Change, InstallPlan } from './install.js';

const projectFile = 'project.yaml', reportFile = 'production/migration-report.md';
const stageFile = 'production/stage.txt', reviewFile = 'production/review-mode.txt';
const preferenceFiles = ['.claude/docs/technical-preferences.md', 'docs/technical-preferences.md'];
const fields = [
  ['Engine & Language', 'Engine', 'engine.name'], ['Engine & Language', 'Language', 'engine.language'],
  ['Engine & Language', 'Rendering', 'engine.rendering'], ['Engine & Language', 'Physics', 'engine.physics'],
  ['Input & Platform', 'Target Platforms', 'platform.targets'], ['Input & Platform', 'Primary Input', 'platform.primary_input'],
  ['Input & Platform', 'Gamepad Support', 'platform.gamepad_support'], ['Input & Platform', 'Touch Support', 'platform.touch_support'],
  ['Naming Conventions', 'Classes', 'naming.classes'], ['Naming Conventions', 'Variables', 'naming.variables'],
  ['Naming Conventions', 'Constants', 'naming.constants'], ['Naming Conventions', 'Signals/Events', 'naming.signals'],
  ['Naming Conventions', 'Files', 'naming.files'], ['Naming Conventions', 'Scenes/Prefabs', 'naming.scenes'],
  ['Performance Budgets', 'Target Framerate', 'performance.target_framerate'], ['Performance Budgets', 'Frame Budget', 'performance.frame_budget_ms'],
  ['Performance Budgets', 'Draw Calls', 'performance.draw_call_limit'], ['Performance Budgets', 'Memory Ceiling', 'performance.memory_ceiling_mb'],
  ['Testing', 'Framework', 'testing.framework'], ['Testing', 'Minimum Coverage', 'qa.coverage_minimum'],
  ['Engine Specialists', 'Language/Code Specialist', 'specialists.code'], ['Engine Specialists', 'Shader Specialist', 'specialists.shader'],
  ['Engine Specialists', 'UI Specialist', 'specialists.ui'], ['Engine Specialists', 'Additional Specialists', 'specialists.additional'],
] as const;
interface Input { path: string; bytes: Buffer | null; text: string | null; malformed: boolean }
interface Preserved { key: string; value: Json; source: string }
interface Unmigrated { source: string; field: string; value: string; reason: string }
interface Preferences { input: Input; values: Map<string, string>; configured: boolean }
const unset = (value: string) => !value || value.startsWith('[TO BE CONFIGURED');
const cell = (value: string) => value.replaceAll('\\', '\\\\').replaceAll('|', '\\|').replace(/\r?\n/g, '<br>');
const show = (value: Json | undefined) => value === undefined ? '<unset>' : typeof value === 'string' ? value : JSON.stringify(value);
const conflict = (message: string): never => { throw new StudioError('MIGRATION_CONFLICT', message, 4); };

async function readInput(root: string, path: string): Promise<Input> {
  const absolute = await safePath(root, path);
  try {
    const stat = await lstat(absolute);
    if (!stat.isFile() || stat.nlink !== 1) conflict(`Migration needs a regular unlinked file: ${path}`);
    const bytes = await readFile(absolute);
    try { return { path, bytes, text: new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes), malformed: false }; }
    catch (error) { if (!(error instanceof TypeError)) throw error; return { path, bytes, text: null, malformed: true }; }
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return { path, bytes: null, text: null, malformed: false };
    throw error;
  }
}
function guard(input: Input): Change {
  const content = input.bytes?.toString('base64') ?? null;
  return { path: input.path, before: content, after: content, encoding: 'base64' };
}
function singleLine(input: Input, warnings: string[], unmigrated: Unmigrated[]): string | null {
  if (input.bytes === null) return null;
  if (input.malformed) {
    warnings.push(`${input.path} is not valid UTF-8; left untouched and not migrated`);
    unmigrated.push({ source: input.path, field: 'file', value: '<invalid UTF-8>', reason: 'Cannot parse single-line configuration' });
    return null;
  }
  const lines = input.text!.replace(/^\uFEFF/, '').split(/\r?\n/);
  if (lines.slice(1).some(line => line.trim())) {
    warnings.push(`${input.path} has more than one nonempty line; left untouched and not migrated`);
    unmigrated.push({ source: input.path, field: 'file', value: input.text!, reason: 'Expected a single-line value; trailing content would be lost' });
    return null;
  }
  const value = lines[0]!.trim();
  if (!value) warnings.push(`${input.path} is empty; its setting remains unset`);
  return value || null;
}
function parsePreferences(input: Input, warnings: string[], manual: string[], unmigrated: Unmigrated[]): Preferences {
  const values = new Map<string, string>();
  if (input.bytes === null) return { input, values, configured: false };
  if (input.malformed) {
    warnings.push(`${input.path} is not valid UTF-8; no preferences from it are migrated`);
    unmigrated.push({ source: input.path, field: 'file', value: '<invalid UTF-8>', reason: 'Cannot parse preferences' });
    return { input, values, configured: false };
  }
  const lines = input.text!.replace(/^\uFEFF/, '').split(/\r?\n/);
  const knownSections = new Set<string>([...fields.map(field => field[0]), 'Forbidden Patterns', 'Allowed Libraries / Addons', 'Architecture Decisions Log']);
  const duplicate = new Set<string>();
  let section = '', fence = '', comment = false, configured = false;
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i]!;
    // Examples/comments are not preferences. Wrapped values are handled below.
    if (fence) {
      const close = /^\s*(`{3,}|~{3,})\s*$/.exec(line)?.[1];
      if (close && close[0] === fence[0] && close.length >= fence.length) fence = '';
      continue;
    }
    if (comment) { const end = line.indexOf('-->'); if (end < 0) continue; line = line.slice(end + 3); comment = false; }
    while (line.includes('<!--')) {
      const start = line.indexOf('<!--'), end = line.indexOf('-->', start + 4);
      if (end < 0) { line = line.slice(0, start); comment = true; break; }
      line = line.slice(0, start) + line.slice(end + 3);
    }
    const marker = /^\s*(`{3,}|~{3,})/.exec(line)?.[1];
    if (marker) { fence = marker; continue; }
    const heading = /^## (.+?)\s*$/.exec(line);
    if (heading) {
      section = heading[1]!;
      if (!knownSections.has(section)) manual.push(`Custom section ## ${section} in ${input.path} is not migrated; integrate it by hand`);
      continue;
    }
    const bullet = /^\s*-\s+\*\*([^*]+)\*\*:\s*(.*)$/.exec(line);
    if (!bullet) continue;
    let label = bullet[1]!, value = bullet[2]!.trim();
    if (label === 'Signals') label = 'Signals/Events'; if (label === 'Scenes') label = 'Scenes/Prefabs';
    while (i + 1 < lines.length && /^\s+\S/.test(lines[i + 1]!) && !/^\s*-\s*\*\*/.test(lines[i + 1]!)) value += ` ${lines[++i]!.trim()}`;
    const field = fields.find(entry => entry[0] === section && entry[1] === label);
    const knownLabel = fields.some(entry => entry[1] === label);
    if (!unset(value) && knownLabel) configured = true;
    if (!field) {
      if (!unset(value) && knownLabel) unmigrated.push({ source: input.path, field: label, value, reason: `Recognized key outside its expected section (${section || 'no section'})` });
      continue;
    }
    const key = field[2];
    if (values.has(key) || duplicate.has(key)) {
      const previous = values.get(key);
      if (previous !== undefined) unmigrated.push({ source: input.path, field: key, value: previous, reason: 'Duplicate preference; no value chosen' });
      values.delete(key); duplicate.add(key);
      unmigrated.push({ source: input.path, field: key, value, reason: 'Duplicate preference; no value chosen' });
      warnings.push(`${input.path}: duplicate ${label}; ${key} was not migrated`); continue;
    }
    values.set(key, unset(value) ? '' : value);
  }
  manual.push(`Forbidden Patterns, Allowed Libraries and other unmapped content remain in ${input.path}; the file is never deleted`);
  return { input, values, configured };
}
function splitList(value: string): string[] {
  const parts: string[] = []; let depth = 0, start = 0;
  for (let i = 0; i < value.length; i++) {
    if (value[i] === '(') depth++; else if (value[i] === ')' && depth) depth--;
    else if (value[i] === ',' && !depth) { const part = value.slice(start, i).trim(); if (part) parts.push(part); start = i + 1; }
  }
  const last = value.slice(start).trim(); if (last) parts.push(last);
  return parts;
}
function agentName(value: string) { return value.match(/[a-z][a-z0-9]*(?:-[a-z0-9]+)+/)?.[0] ?? value.trim(); }
function convertPreferences(preferences: Preferences, warnings: string[], manual: string[], unmigrated: Unmigrated[]): Preserved[] {
  const entries: Preserved[] = [], values = preferences.values, source = preferences.input.path;
  const add = (key: string, value: Json) => entries.push({ key, value, source });
  const raw = (key: string) => values.get(key) ?? '';
  const strings = (keys: string[]) => { for (const key of keys) {
    add(key, raw(key) || null);
    if (!raw(key)) { warnings.push(`${key} written as null — ${source} had no value`); manual.push(`Set ${key} or delete it to resolve through defaults`); }
  } };
  if (raw('engine.name')) {
    const parts = raw('engine.name').split(/\s+/), last = parts.at(-1)!;
    add('engine.name', parts[0]!);
    add('engine.version', parts.length > 1 && /^[0-9]+(?:\.[0-9]+)*[A-Za-z0-9]*$/.test(last) ? last : null);
    if (entries.at(-1)!.value === null) { warnings.push(`engine.version written as null — ${source} had no parseable version`); manual.push('Set engine.version or remove the unset key'); }
    strings(['engine.language', 'engine.rendering', 'engine.physics']);
  } else for (const key of ['engine.language', 'engine.rendering', 'engine.physics']) if (raw(key)) {
    unmigrated.push({ source, field: key, value: raw(key), reason: 'Engine name missing; source migration does not emit engine block' });
    warnings.push(`${key} is not migrated because engine.name is missing`);
  }
  for (const prefix of ['specialists', 'naming', 'performance', 'platform']) {
    const keys = fields.filter(field => field[2].startsWith(`${prefix}.`)).map(field => field[2]);
    if (!keys.some(key => raw(key))) continue;
    if (prefix === 'naming') { strings(keys); continue; }
    if (prefix === 'performance') {
      for (const key of keys) add(key, numeric(raw(key), key, source, warnings, manual, unmigrated));
      continue;
    }
    if (prefix === 'platform') {
      add('platform.targets', splitList(raw('platform.targets')));
      strings(['platform.primary_input', 'platform.gamepad_support', 'platform.touch_support']); continue;
    }
    for (const key of keys) {
      const original = raw(key);
      const value = key === 'specialists.additional' ? splitList(original).map(agentName) : agentName(original);
      add(key, Array.isArray(value) ? value : value || null);
      const kept = Array.isArray(value) ? value.join(', ') : value;
      if (kept) {
        warnings.push(`${key} preserves legacy role identifier(s) ${kept}; Codex role availability is unresolved, not verified by migration`);
        manual.push(`Resolve ${key} to actual installed Codex roles before delegation; no agent was invoked`);
      }
      if (original && original !== kept) {
        warnings.push(`${key} trimmed to ${kept}; legacy value: ${original}`);
        if (original.includes(' or ')) manual.push(`${key} had alternative candidates; kept the first per entry — choose the intended specialist manually: ${original}`);
      } else if (!original && key !== 'specialists.additional') {
        warnings.push(`${key} written as null — ${source} had no value`); manual.push(`Set ${key} or delete it to resolve through defaults`);
      }
    }
  }
  if (raw('testing.framework')) add('testing.framework', raw('testing.framework'));
  if (raw('qa.coverage_minimum')) {
    const value = numeric(raw('qa.coverage_minimum'), 'qa.coverage_minimum', source, warnings, manual, unmigrated);
    if (value !== null) add('qa.coverage_minimum', value);
  }
  return entries;
}
function numeric(raw: string, key: string, source: string, warnings: string[], manual: string[], unmigrated: Unmigrated[]): number | null {
  const value = raw.replace(/\s*(ms|MB|mb|fps|FPS|%)\s*$/, '');
  if (!value) return null;
  const number = Number(value);
  if (!/^[0-9]+(?:\.[0-9]+)?$/.test(value) || !Number.isFinite(number)) {
    warnings.push(`${key} not migrated: ${raw} is not a single number`); manual.push(`Set ${key} by hand; legacy value: ${raw}`);
    unmigrated.push({ source, field: key, value: raw, reason: 'Not a single number' }); return null;
  }
  if (key === 'qa.coverage_minimum' && (!Number.isInteger(number) || number > 100) || key === 'performance.draw_call_limit' && !Number.isInteger(number)) {
    warnings.push(`${key} not migrated: ${raw} is outside the supported integer range`); manual.push(`Set ${key} by hand; legacy value: ${raw}`);
    unmigrated.push({ source, field: key, value: raw, reason: 'Invalid integer/range' }); return null;
  }
  return number;
}
function get(config: Record<string, Json>, key: string): Json | undefined {
  let value: Json | undefined = config;
  for (const part of key.split('.')) value = value && typeof value === 'object' && !Array.isArray(value) ? value[part] : undefined;
  return value;
}
function meaningful(entry: Preserved) { return entry.value !== null && (!Array.isArray(entry.value) || entry.value.length > 0); }
function compare(config: Record<string, Json>, entries: Preserved[]) {
  return entries.filter(meaningful).flatMap(entry => JSON.stringify(get(config, entry.key)) === JSON.stringify(entry.value) ? [] :
    [`${entry.source}: ${entry.key} is ${show(entry.value)}, but project.yaml has ${show(get(config, entry.key))}`]);
}
function makeReport(sources: string[], entries: Preserved[], warnings: string[], manual: string[], unmigrated: Unmigrated[], review: string | null) {
  return '# Migration report — v1.0 to Codex Game Studio\n\nGenerated by `game-studio config migrate`. Legacy files were **not** deleted.\nRead this report before separately invoking `game-studio config migrate --finalize`.\n\n'
    + '## Source files detected\n\n' + sources.map(path => `- \`${path}\``).join('\n')
    + '\n\n## Values preserved\n\n| Setting | Value | From |\n|---|---|---|\n'
    + entries.filter(meaningful).map(entry => `| \`${entry.key}\` | ${cell(show(entry.value))} | ${cell(entry.source)} |`).join('\n')
    + '\n\n## Defaults applied\n\nNew settings are not written: modes.rigor, modes.workflow, modes.automation, docs.density, qa.level, team.size, modes.story_granularity and testing.strict resolve at read time.\nUse `game-studio config get --json` for actual values and provenance. Codex defaults automation to guided.\n'
    + (review ? '\nThe explicit migrated modes.review_mode overrides the modes.rigor expansion.\n' : '\nmodes.review_mode is deliberately not written: no nonempty parseable legacy choice; modes.rigor supplies it.\n')
    + '\n## Warnings\n\n' + (warnings.map(value => `- ${value}`).join('\n') || 'None.')
    + '\n\n## Manual review\n\n' + (manual.map(value => `- ${value}`).join('\n') || 'None.')
    + '\n\n## Unmigrated values\n\n' + (unmigrated.map(entry => `- ${entry.source}: ${entry.field} — ${entry.reason}; original: ${entry.value}`).join('\n') || 'None.') + '\n';
}

/** Plan only. The caller previews with no writes or applies through the shared guarded transaction. */
export async function planConfigMigration(input: string, options: { finalize?: boolean } = {}) {
  const project = await realpath(input);
  if (!(await lstat(project)).isDirectory()) throw new StudioError('INVALID_ARGUMENT', 'Migration root must be a directory');
  const inputs = await Promise.all([projectFile, reportFile, stageFile, reviewFile, ...preferenceFiles].map(path => readInput(project, path)));
  const [configuration, priorReport, stageInput, reviewInput] = inputs as [Input, Input, Input, Input, ...Input[]];
  if (configuration.malformed) throw new StudioError('INVALID_CONFIG', 'project.yaml is not valid UTF-8; no migration writes are allowed');
  const existing = configuration.text === null ? null : (parseConfig(configuration.text, projectFile).toJS({ maxAliasCount: 50 }) ?? {}) as Record<string, Json>;
  const warnings: string[] = [], manualReview: string[] = [], unmigrated: Unmigrated[] = [];
  const stage = singleLine(stageInput, warnings, unmigrated), oldReview = singleLine(reviewInput, warnings, unmigrated);
  const review = oldReview === 'none' ? 'solo' : oldReview;
  if (oldReview === 'none') warnings.push('modes.review_mode none renamed to solo — the same no-reviews tier');
  if (review) warnings.push(`modes.review_mode is explicitly ${review}; this overrides modes.rigor, so changing rigor will not change review depth unless this key is removed`);
  const entries: Preserved[] = [];
  for (const [key, value, source] of [['project.stage', stage, stageFile], ['modes.review_mode', review, reviewFile]] as const) if (value) {
    entries.push({ key, value, source });
    if (!enums[key]!.includes(value)) { warnings.push(`${key} ${value} is outside the supported enum; preserved raw`); manualReview.push(`Confirm ${key}: ${value} by hand`); }
  }
  const preferences = inputs.slice(4).map(item => parsePreferences(item, warnings, manualReview, unmigrated));
  const converted = preferences.map(item => convertPreferences(item, warnings, manualReview, unmigrated));
  const configured = preferences.map((item, index) => ({ item, values: converted[index]! })).filter(row => row.item.configured);
  if (configured.length > 1) {
    const normalized = (values: Preserved[]) => JSON.stringify(values.filter(meaningful).map(({ key, value }) => [key, value]).sort(([a], [b]) => String(a).localeCompare(String(b))));
    if (normalized(configured[0]!.values) !== normalized(configured[1]!.values)) conflict('The legacy and canonical technical-preferences files disagree; choose their authoritative values before migration');
    warnings.push('Both technical-preferences files contain matching mapped values; both originals are preserved');
  }
  entries.push(...(configured[0]?.values ?? []));
  for (const entry of entries) if (entry.key.startsWith('engine.') && enums[entry.key] && typeof entry.value === 'string' && !enums[entry.key]!.includes(entry.value)) {
    warnings.push(`${entry.key} ${entry.value} is outside the supported enum; preserved raw`);
    manualReview.push(`Confirm ${entry.key}: ${entry.value} by hand`);
  }
  const sources = inputs.slice(2).filter(item => item.bytes !== null).map(item => item.path);
  const plan: InstallPlan = { project, version: metadata.version, changes: [] };
  const base = { plan, warnings, manualReview, unmigrated, preserved: entries, sources, qualityAssessed: false };
  if (options.finalize) {
    if (existing === null) conflict('project.yaml does not exist; migrate and review the report before finalizing');
    const differences = compare(existing!, entries);
    for (const [item, value] of [[stageInput, stage], [reviewInput, review]] as const) {
      if (item.bytes !== null && value === null) differences.push(`${item.path} is empty or malformed; preservation cannot be verified`);
    }
    if (differences.length) conflict(`Nothing deleted; legacy values are not preserved:\n${differences.join('\n')}`);
    for (const item of [stageInput, reviewInput]) if (item.bytes !== null) plan.changes.push({ path: item.path, before: item.bytes.toString('base64'), after: null, encoding: 'base64' });
    if (!plan.changes.length) return { ...base, action: 'noop' as const, reason: 'No legacy stage/review files to finalize; technical preferences are retained', report: null };
    plan.changes.push(...inputs.filter(item => ![stageFile, reviewFile].includes(item.path)).map(guard));
    return { ...base, action: 'finalize' as const, reason: 'Only verified legacy stage/review files are scheduled for removal; technical preferences are retained', report: null };
  }
  const legacyPresent = stageInput.bytes !== null || reviewInput.bytes !== null || preferences.some(item => item.configured);
  if (existing !== null) {
    const differences = compare(existing, entries);
    if (differences.length) conflict(`Both project.yaml and legacy configuration exist and disagree:\n${differences.join('\n')}`);
    if (legacyPresent && priorReport.bytes !== null) conflict('A migration report and matching legacy files already exist; review the report and use the separate finalize action instead of rerunning migration');
    return { ...base, action: 'noop' as const, reason: legacyPresent ? 'project.yaml exists and mapped legacy values mirror it; no migration needed' : 'project.yaml exists and no configured legacy values were found', report: null };
  }
  if (!legacyPresent) return { ...base, action: 'noop' as const, reason: 'No configured legacy files found; this is not a v1.0 migration', report: null };
  if (priorReport.bytes !== null) conflict('production/migration-report.md already exists; preserve it and resolve the incomplete previous migration first');
  warnings.push('modes.rigor is not written; Codex defaults to minimal, lighter than the old standard process. Pin standard to retain that process level');
  manualReview.push('Choose modes.rigor: leave unset for minimal, or explicitly set standard to retain the v1.0 process level');
  const document: Record<string, Json> = { schema_version: 1, framework: { version: metadata.version } };
  for (const entry of entries) {
    const [group, key] = entry.key.split('.') as [string, string];
    document[group] ??= {};
    (document[group] as Record<string, Json>)[key] = entry.value;
  }
  const enumComments = entries.filter(entry => enums[entry.key] && typeof entry.value === 'string' && !enums[entry.key]!.includes(entry.value))
    .map(entry => `# _migration_warning: ${entry.key} ${JSON.stringify(entry.value)} preserved raw; review manually\n`).join('');
  const yaml = '# Codex Game Studio configuration migrated from v1.0 legacy files.\n# Review production/migration-report.md before the separate finalize action.\n'
    + enumComments + stringify(document, { lineWidth: 0 });
  parseConfig(yaml, projectFile);
  const report = makeReport(sources, entries, warnings, manualReview, unmigrated, review);
  plan.changes.push({ path: projectFile, before: null, after: yaml }, { path: reportFile, before: null, after: report });
  plan.changes.push(...inputs.slice(2).map(guard));
  return { ...base, action: 'migrate' as const, reason: 'Create configuration and migration report together; leave all legacy files intact', report };
}
