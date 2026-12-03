import { lstat, readFile, readdir, realpath } from 'node:fs/promises';
import { basename, dirname } from 'node:path';
import { StudioError } from './contract.js';
import { hash, safePath } from './files.js';
import { readSettings } from './config.js';
import { resolveCommand } from './run-tests.js';
import { metadata } from './metadata.js';
import { applyInstall, describePlan, type InstallPlan } from './install.js';
import { clean, date, editBrief, editPolish, editStory, gameName, invalid, linesOf, parseBrief, storyFacts, today, visibleLines, type CutOperation, type Row } from './cut-brief.js';

async function text(root: string, path: string): Promise<string | null> {
  try { return new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(await readFile(await safePath(root, path))); }
  catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return null;
    if (error instanceof TypeError) throw new StudioError('INVALID_ARGUMENT', `Invalid UTF-8 in ${path}; no document is rewritten`);
    throw error;
  }
}
async function entries(root: string, path: string) {
  try { return (await readdir(await safePath(root, path), { withFileTypes: true })).sort((a, b) => Buffer.compare(Buffer.from(a.name), Buffer.from(b.name))); }
  catch (error) { if ((error as NodeJS.ErrnoException).code === 'ENOENT') return []; throw error; }
}
async function stories(root: string) {
  const result: { path: string; text: string }[] = [];
  for (const epic of await entries(root, 'production/epics')) {
    const folder = `production/epics/${epic.name}`;
    await safePath(root, folder);
    if (!epic.isDirectory()) continue;
    for (const file of await entries(root, folder)) {
      if (!/^story-.*\.md$/.test(file.name)) continue;
      const path = `${folder}/${file.name}`;
      await safePath(root, path);
      if (file.isFile()) {
        const contents = await text(root, path);
        if (contents === null) throw new StudioError('FILE_CONFLICT', `Story disappeared while reading: ${path}`, 4);
        result.push({ path, text: contents });
      }
    }
  }
  return result;
}
async function newerGameFile(root: string, folder: string, record: string) {
  const time = (await lstat(await safePath(root, record))).mtimeMs;
  async function walk(path: string): Promise<string | null> {
    for (const entry of await entries(root, path)) {
      const child = `${path}/${entry.name}`;
      if (child === `${folder}/evidence` || child === `${folder}/dist` || ['brief.md', 'feel-log.md', 'polish-list.md'].includes(entry.name)) continue;
      await safePath(root, child);
      if (entry.isDirectory()) { const newer = await walk(child); if (newer) return newer; }
      else if (entry.isFile() && (await lstat(await safePath(root, child))).mtimeMs > time) return child;
    }
    return null;
  }
  return walk(folder);
}
function recordedDates(line: string, on: string): Row[] {
  const value = clean(line.replace(/^\*\*Dates:\*\* */, ''));
  const match = /^target (\d{4}-\d{2}-\d{2}) \((.+)\) · freeze (\d{4}-\d{2}-\d{2})$/.exec(value);
  try {
    if (!match) throw new Error();
    const target = date(match[1]!), freeze = date(match[3]!);
    return [['recorded', target, freeze, match[2]!], ...(freeze < on ? [['passed', 'freeze', freeze]] : []), ...(target < on ? [['passed', 'target', target]] : [])];
  } catch { return [['recorded', 'unreadable', value]]; }
}

/** Source-compatible observation rows. Reading never runs a game, changes a goal or judges cuts. */
export async function readCuts(input: string, on = today(), target?: string) {
  date(on); if (target !== undefined) date(target);
  const project = await realpath(input), briefPath = 'design/game-brief.md', brief = await text(project, briefPath);
  if (brief === null) throw new StudioError('ASSESSMENT_INCOMPLETE', 'No design/game-brief.md; cut works from its Features list', 3);
  const parsed = parseBrief(brief), rows: Row[] = [['brief', briefPath]];
  let folder = '', copy = '';
  if (await text(project, 'package.json') === null) {
    for (const entry of await entries(project, 'prototypes')) {
      const path = `prototypes/${entry.name}`; await safePath(project, path);
      if (!entry.isDirectory()) continue;
      const other = await text(project, `${path}/brief.md`);
      if (other === null) continue;
      if (other === brief) { folder = path; copy = path; break; }
      if (!folder && parsed.title && parseBrief(other).title === parsed.title) folder = path;
    }
  }
  if (copy) rows.push(['brief', `${copy}/brief.md`]);
  else if (folder) rows.push(['brief_differs', `${folder}/brief.md`]);
  rows.push(...parsed.rows.flatMap(row => row[0] === 'date-line' ? recordedDates(row[1]!, on) : [row]));
  if (target) {
    if (target <= on) rows.push(['target_past', target]);
    else {
      const days = (Date.parse(target) - Date.parse(on)) / 86400000;
      rows.push(['proposed', 'freeze', new Date(Date.parse(on) + Math.floor(days * 7 / 10) * 86400000).toISOString().slice(0, 10), String(days)]);
    }
  }
  await safePath(project, 'project.yaml'); await safePath(project, 'project.local.yaml');
  const config = await readSettings(project, ['project.goal']);
  const goal = config.settings['project.goal']!;
  rows.push(goal.value === null ? ['goal', '-', 'unset'] : ['goal', String(goal.value), 'set', goal.source]);
  rows.push(['dates', goal.value === null ? 'guess' : ['sell', 'early_access', 'publisher'].includes(String(goal.value)) ? 'asked' : 'not_asked']);
  let feel = 'design/feel-log.md';
  let smoke: Awaited<ReturnType<typeof resolveCommand>> | null = null;
  if (folder) {
    rows.push(['game', 'one-shot', folder]); feel = `${folder}/feel-log.md`;
    const recordPath = `${folder}/evidence/check-run.yaml`, record = await text(project, recordPath);
    if (record === null) rows.push(['record', 'none']);
    else {
      const newer = await newerGameFile(project, folder, recordPath), open: Row[] = [];
      let time = '-', inChecks = false, id = '', result = '', mark = '', why = '';
      const flush = () => { if (id && result === 'fail' && mark !== 'deliberate') open.push(['open', id, why || '-']); id = ''; };
      for (const line of linesOf(record)) {
        if (line.startsWith('time: ')) { time = line.slice(6).replaceAll('"', ''); continue; }
        if (line.startsWith('checks:')) { inChecks = true; continue; }
        if (/^[a-z_]+:/.test(line)) { flush(); inChecks = false; continue; }
        if (!inChecks) continue;
        if (line.startsWith('  - id: ')) { flush(); id = line.slice(8); result = ''; mark = ''; why = ''; }
        else if (line.startsWith('    result: ')) result = line.slice(12);
        else if (line.startsWith('    mark: ')) mark = line.slice(10);
        else if (line.startsWith('    why: ')) why = line.slice(9).replace(/^"|"$/g, '').replaceAll('\\"', '"');
      }
      flush(); rows.push(['record', recordPath, time, newer ? 'stale' : 'fresh', ...(newer ? [newer] : [])], ...open);
    }
  } else {
    rows.push(['game', 'project', '.'], ['record', 'none']);
    smoke = await resolveCommand(project, 'smoke');
    rows.push(smoke.command ? ['smoke', smoke.command] : ['smoke', 'none', smoke.reason ?? 'No configured command']);
  }
  const feelText = await text(project, feel);
  rows.push(feelText === null ? ['feel', 'none'] : ['feel', feel, String(linesOf(feelText).filter(line => line.startsWith('## Feel pass ')).length)]);
  const polishPath = 'design/polish-list.md', polish = await text(project, polishPath);
  if (polish === null) rows.push(['polish', 'none', polishPath]);
  else {
    const lines = visibleLines(linesOf(polish)), title = lines.find(line => line.startsWith('# Polish list: '))?.slice(15) ?? '';
    if (title && gameName(title) !== gameName(parsed.title)) rows.push(['polish', 'other_game', title]);
    else {
      const entries = lines.flatMap(line => /^- \[[xX ]\] /.test(line) ? [[line[3] === ' ' ? 'open' : 'ticked', line.slice(6)]] : []);
      rows.push(['polish', polishPath, String(entries.filter(row => row[0] === 'open').length), String(entries.filter(row => row[0] === 'ticked').length)], ...entries.map(row => ['polish_row', ...row]));
    }
  }
  let otherStories = 0;
  for (const story of await stories(project)) {
    const facts = storyFacts(story.text), requirement = facts.lines[facts.requirementLine] ?? '';
    const number = /Brief MVP feature ([0-9]+)/.exec(requirement)?.[1];
    if (number || requirement.includes('Brief Out of scope:')) rows.push(['story', number ?? 'cut', facts.status || '-', story.path]);
    else otherStories++;
  }
  if (otherStories) rows.push(['stories_other', String(otherStories)]);
  return { project, rows, goal, smoke, warnings: config.warnings, qualityAssessed: false };
}

function object(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) invalid('Cut request and operations must be objects');
  return value as Record<string, unknown>;
}
function line(value: unknown, label: string): string {
  if (typeof value !== 'string' || !value || /[\t\r\n\0]/.test(value)) invalid(`${label} requires one nonempty line without tabs`);
  return value;
}
function keys(value: Record<string, unknown>, allowed: string[]) {
  if (Object.keys(value).some(key => !allowed.includes(key))) invalid(`Unexpected field in cut request: ${Object.keys(value).filter(key => !allowed.includes(key)).join(', ')}`);
}
export async function planCuts(input: string, requestValue: unknown) {
  const request = object(requestValue); keys(request, ['schemaVersion', 'briefs', 'today', 'operations']);
  if (request.schemaVersion !== 1 || !Array.isArray(request.briefs) || request.briefs.length < 1 || request.briefs.length > 2 || !Array.isArray(request.operations)) invalid('Expected schemaVersion:1, one or two briefs and operations array');
  const briefs = request.briefs.map(value => line(value, 'brief'));
  if (new Set(briefs).size !== briefs.length) invalid('Duplicate brief path');
  if (briefs[0] !== 'design/game-brief.md' || (briefs[1] !== undefined && !/^prototypes\/[^/]+\/brief\.md$/.test(briefs[1]))) {
    invalid('Briefs must name design/game-brief.md and optionally one matching prototypes/<name>/brief.md copy');
  }
  const on = date(request.today === undefined ? today() : line(request.today, 'today'));
  const operations: CutOperation[] = request.operations.map(value => {
    const op = object(value), kind = op.op;
    if (kind === 'cut' || kind === 'mark') {
      keys(op, kind === 'cut' ? ['op', 'number', 'reason'] : ['op', 'number']);
      if (!Number.isSafeInteger(op.number) || Number(op.number) < 1) invalid('Feature number must be a positive safe integer');
      return kind === 'cut' ? { op: kind, number: Number(op.number), reason: line(op.reason, 'reason') } : { op: kind, number: Number(op.number) };
    }
    if (kind === 'back') {
      keys(op, ['op', 'item', 'state']); if (op.state !== 'built' && op.state !== 'not_yet') invalid('Restored state must be built or not_yet');
      return { op: kind, item: line(op.item, 'item'), state: op.state };
    }
    if (kind === 'dates') { keys(op, ['op', 'target', 'freeze', 'what']); return { op: kind, target: line(op.target, 'target'), freeze: line(op.freeze, 'freeze'), what: line(op.what, 'what') }; }
    if (kind === 'polish' || kind === 'tick' || kind === 'drop') { keys(op, ['op', 'row']); return { op: kind, row: line(op.row, 'row') }; }
    return invalid(`Unknown cut operation: ${String(kind)}`);
  });
  const project = await realpath(input), original = await text(project, briefs[0]!);
  if (original === null) invalid(`No such brief: ${briefs[0]}`);
  if (briefs[1] && await text(project, briefs[1]) !== original) invalid('Two briefs must contain identical text');
  const plan: InstallPlan = { project, version: metadata.version, changes: [] }, rows: Row[] = [];
  if (operations.some(op => ['cut', 'mark', 'back', 'dates'].includes(op.op))) {
    const edited = editBrief(original, operations, on); rows.push(...edited.rows);
    for (const path of briefs) if (edited.after !== original) plan.changes.push({ path, before: original, after: edited.after });
    if (edited.mapping.length) for (const story of await stories(project)) {
      const next = editStory(story.text, edited.mapping, story.path, on);
      if (next) { rows.push(next.row); if (next.after !== story.text) plan.changes.push({ path: story.path, before: story.text, after: next.after }); }
    }
  }
  if (operations.some(op => 'row' in op)) {
    const path = 'design/polish-list.md', before = await text(project, path);
    const edited = editPolish(before, parseBrief(original).title || basename(dirname(briefs[0]!)), operations, on);
    rows.push(...edited.rows); if (before !== edited.after) plan.changes.push({ path, before, after: edited.after });
  }
  if (new Set(plan.changes.map(change => change.path)).size !== plan.changes.length) invalid('Brief, story and polish destinations overlap');
  return { plan, rows, planHash: hash(JSON.stringify({ plan, original, on, operations, briefs })) };
}

export async function applyCuts(input: string, requestPath: string, dryRun: boolean, expected?: string) {
  const project = await realpath(input), source = await text(project, requestPath);
  if (source === null) invalid(`Missing cut request: ${requestPath}`);
  let request: unknown;
  try { request = JSON.parse(source); } catch { return invalid('Cut request must be valid JSON'); }
  const { plan, rows, planHash } = await planCuts(project, request);
  if (plan.changes.some(change => change.path === requestPath)) invalid('Cut request cannot be one of its output paths');
  if (!dryRun) {
    if (!expected || !/^[a-f0-9]{64}$/.test(expected)) invalid('Preview with --dry-run, then apply with --expect-plan <planHash>');
    if (expected !== planHash) throw new StudioError('FILE_CONFLICT', 'Cut inputs changed since preview; review a new plan', 4);
    await applyInstall(plan);
  }
  return { ...describePlan(plan), rows, planHash, dryRun, qualityAssessed: false,
    ...(dryRun ? { preview: plan.changes.map(({ path, before, after }) => ({ path, before, after })) } : { wrote: plan.changes.map(change => change.path) }) };
}
