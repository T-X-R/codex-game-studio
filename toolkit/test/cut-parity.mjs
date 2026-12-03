// Opt-in comparison with retained Bash sources; separate from the portable core suite and live workflow acceptance.
// Run after the maintainer build: node toolkit/test/cut-parity.mjs (Node 24–26).
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, mkdtemp, readFile, readdir, realpath, utimes, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import { readCuts, applyCuts } from '../dist/cut.js';

const major = Number(process.versions.node.split('.')[0]);
assert.ok(major >= 24 && major <= 26, 'Use the supported Node 24–26 runtime');
const repository = fileURLToPath(new URL('../../', import.meta.url));
const directory = await realpath(await mkdtemp(join(tmpdir(), 'game-studio-cut-parity-')));
const on = '2026-12-03';
const briefPath = 'design/game-brief.md';
const copyPath = 'prototypes/tower/brief.md';
const polishPath = 'design/polish-list.md';
const recordPath = 'prototypes/tower/evidence/check-run.yaml';
const digest = value => createHash('sha256').update(value).digest('hex');
const results = [];
const brief = '# Game Brief: Drowned Tower\n\n## In your words\nSell a short climbing game.\n'
  + '## Features\n- [x] Climb one floor\n- [ ] Ghost companion\n- [x] Tide rises\n- [ ] Boss rush\n'
  + '## Keep\n- The tide keeps rising\n## Avoid\n- No inventory screen\n## Out of scope\n- No boss fights\n';
const story = (number, status = 'Ready') => `# Story\n> **Status**: ${status}\n`
  + `**Requirement**: \`Brief MVP feature ${number}\`\n\n## Acceptance Criteria\n- [ ] Preserve this criterion.\n`;
const projectFiles = {
  'project.yaml': 'project:\n  goal: sell\nengine:\n  name: Web\n',
  [briefPath]: brief,
  'production/epics/tower/story-001.md': story(1, 'Complete'),
  'production/epics/tower/story-002.md': story(2),
  'production/epics/tower/story-003.md': story(3, 'Done'),
  'production/epics/tower/story-004.md': story(4, 'In Progress'),
  'production/epics/other/story-005.md': '# Other\nStatus: Ready\nRequirement: TR-other-001\n',
  'notes.txt': 'Unrelated hand-written content must survive.\n',
};
const oneShotFiles = {
  ...projectFiles, [copyPath]: brief,
  'prototypes/tower/config.js': 'const CONFIG = { tideSpeed: 2 };\n',
  'prototypes/tower/index.html': '<html><body>Tower</body></html>\n',
  [recordPath]: 'time: "2026-12-01T10:00:00Z"\nchecks:\n  - id: readable\n    result: fail\n    why: "Text is small"\n'
    + '  - id: deliberate\n    result: fail\n    mark: deliberate\n  - id: restart\n    result: pass\n',
  'prototypes/tower/feel-log.md': '# Feel log\n## Feel pass 1\n- [ ] Add clearer text\n## Feel pass 2\n- [x] Clear restart\n',
};

async function put(root, path, contents) {
  const target = join(root, path);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, contents);
}
async function snapshot(root, prefix = '') {
  const files = {};
  for (const entry of (await readdir(join(root, prefix), { withFileTypes: true })).sort((a, b) => a.name.localeCompare(b.name))) {
    const path = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) Object.assign(files, await snapshot(root, path));
    else if (entry.isFile()) files[path] = await readFile(join(root, path), 'utf8');
  }
  return files;
}
function normalizeText(text) {
  // Only the documented tool-name migration, not arbitrary content/path replacement.
  return text.replace(/cut by \/cut(?= )/g, 'cut by game-studio-cut')
    .replace(/^<!-- \/cut (?=\d{4}-\d{2}-\d{2}\.)/gm, '<!-- game-studio-cut ');
}
const backupPattern = /^\.game-studio\/backups\/[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}\.json$/;
const normalizedFiles = files => Object.fromEntries(Object.entries(files)
  .filter(([path]) => !backupPattern.test(path)).map(([path, text]) => [path, normalizeText(text)]));
const normalizedRows = rows => rows.map(row => row.map(normalizeText));
const parseRows = output => output.replace(/\n$/, '').split('\n').filter(Boolean).map(line => line.split('\t'));
function compare(result, label, actual, expected) {
  try { assert.deepEqual(actual, expected); }
  catch (error) { result.disagreements.push({ label, message: error.message, expected, actual }); }
}
async function fixture(name, files, stale = false) {
  const base = join(directory, name), roots = { source: join(base, 'source'), native: join(base, 'native') };
  for (const root of Object.values(roots)) {
    await mkdir(root, { recursive: true });
    for (const [path, text] of Object.entries(files)) {
      await put(root, path, text);
      await utimes(join(root, path), new Date('2026-12-01T00:00:00Z'), new Date('2026-12-01T00:00:00Z'));
    }
    if (Object.hasOwn(files, recordPath)) {
      const time = new Date('2026-12-02T00:00:00Z');
      await utimes(join(root, recordPath), time, time);
      if (stale) {
        const changed = new Date('2026-12-03T00:00:00Z');
        await utimes(join(root, 'prototypes/tower/config.js'), changed, changed);
      }
    }
  }
  return { base, ...roots };
}
function bash(script, root, args = []) {
  const result = spawnSync('bash', [join(repository, '.claude/scripts', script), '--root', root, '--today', on, ...args],
    { cwd: root, encoding: 'utf8', env: { ...process.env, LC_ALL: 'C', TZ: 'UTC' }, timeout: 30_000 });
  if (result.error) throw result.error;
  return { status: result.status, stdout: result.stdout, stderr: result.stderr };
}
async function recordCase(name, operation) {
  const result = { name, status: 'PASS', adaptations: [], disagreements: [] };
  try { await operation(result); }
  catch (error) { result.disagreements.push({ label: 'execution', message: error.stack ?? String(error) }); }
  if (result.disagreements.length) result.status = 'FAIL';
  results.push(result);
  console.log(JSON.stringify({ name, status: result.status, disagreements: result.disagreements.map(item => item.label) }));
}
function applyReadAdaptation(result, sourceRows, nativeRows, adaptation) {
  const sourceRow = sourceRows.find(row => row[0] === adaptation.kind);
  const nativeRow = nativeRows.find(row => row[0] === adaptation.kind);
  compare(result, `${adaptation.kind}: declared source adaptation`, sourceRow, adaptation.source);
  compare(result, `${adaptation.kind}: declared native adaptation`, nativeRow, adaptation.native);
  result.adaptations.push(adaptation);
  // Do not normalize an unexpected difference under the guise of an adaptation.
  if (isDeepStrictEqual(sourceRow, adaptation.source) && isDeepStrictEqual(nativeRow, adaptation.native)) {
    sourceRows[sourceRows.indexOf(sourceRow)] = [...nativeRow];
  }
}
async function readCase(name, files, options = {}) {
  await recordCase(`read-${name}`, async result => {
    const roots = await fixture(`read-${name}`, files, options.stale);
    const beforeSource = await snapshot(roots.source), beforeNative = await snapshot(roots.native);
    const old = bash('cut-read.sh', roots.source, options.target ? ['--target', options.target] : []);
    const observed = await readCuts(roots.native, on, options.target);
    await put(roots.base, 'source-read.json', JSON.stringify(old, null, 2));
    await put(roots.base, 'native-read.json', JSON.stringify(observed, null, 2));
    compare(result, 'source exit', old.status, 0);
    compare(result, 'quality unassessed', observed.qualityAssessed, false);
    const sourceRows = normalizedRows(parseRows(old.stdout));
    const nativeRows = normalizedRows(observed.rows);
    for (const adaptation of options.adaptations ?? []) applyReadAdaptation(result, sourceRows, nativeRows, adaptation);
    if (options.warning) compare(result, 'documented config warning', observed.warnings.some(value => value.includes(options.warning)), true);
    compare(result, 'ordered observation rows', nativeRows, sourceRows);
    compare(result, 'source read preservation', await snapshot(roots.source), beforeSource);
    compare(result, 'native read preservation', await snapshot(roots.native), beforeNative);
    result.rows = observed.rows.length;
  });
}
function sourceArgs(request) {
  const args = request.briefs.flatMap(path => ['--brief', path]);
  for (const op of request.operations) {
    if (op.op === 'cut') args.push('--cut', String(op.number), op.reason);
    else if (op.op === 'mark') args.push('--mark', String(op.number));
    else if (op.op === 'back') args.push('--back', op.item, op.state);
    else if (op.op === 'dates') args.push('--dates', op.target, op.freeze, op.what);
    else args.push(`--${op.op}`, op.row);
  }
  return args;
}
async function applyCase(name, files, steps, briefs = [briefPath]) {
  const roots = await fixture(`apply-${name}`, files);
  for (const [index, operations] of steps.entries()) {
    await recordCase(`apply-${name}-${index + 1}`, async result => {
      const request = { schemaVersion: 1, briefs, today: on, operations };
      for (const root of [roots.source, roots.native]) await put(root, 'cut-request.json', JSON.stringify(request));
      const beforeSource = await snapshot(roots.source), beforeNative = await snapshot(roots.native);
      const preview = await applyCuts(roots.native, 'cut-request.json', true);
      compare(result, 'dry-run preservation', await snapshot(roots.native), beforeNative);
      const old = bash('cut-apply.sh', roots.source, sourceArgs(request));
      const applied = await applyCuts(roots.native, 'cut-request.json', false, preview.planHash);
      const sourceFiles = await snapshot(roots.source), nativeFiles = await snapshot(roots.native);
      const evidence = `step-${index + 1}`;
      await put(roots.base, `${evidence}-source.json`, JSON.stringify(old, null, 2));
      await put(roots.base, `${evidence}-native.json`, JSON.stringify({ preview, applied }, null, 2));
      await put(roots.base, `${evidence}-source-files.json`, JSON.stringify(sourceFiles, null, 2));
      await put(roots.base, `${evidence}-native-files.json`, JSON.stringify(nativeFiles, null, 2));
      compare(result, 'source exit', old.status, 0);
      compare(result, 'quality unassessed', applied.qualityAssessed, false);
      compare(result, 'preview/apply plan identity', applied.planHash, preview.planHash);
      const sourceRows = normalizedRows(parseRows(old.stdout));
      compare(result, 'ordered operation rows', normalizedRows(applied.rows), sourceRows.filter(row => row[0] !== 'wrote'));
      compare(result, 'ordered wrote paths', applied.wrote, sourceRows.filter(row => row[0] === 'wrote').map(row => row[1]));
      const newBackups = Object.keys(nativeFiles).filter(path => backupPattern.test(path) && !Object.hasOwn(beforeNative, path));
      compare(result, 'transaction backup count', newBackups.length, preview.preview.length ? 1 : 0);
      for (const path of newBackups) {
        const backup = JSON.parse(nativeFiles[path]);
        compare(result, `transaction backup ${path}`, backup,
          { project: roots.native, version: preview.version, changes: preview.preview });
      }
      compare(result, 'unexpected native transaction files',
        Object.keys(nativeFiles).filter(path => path.startsWith('.game-studio/') && !backupPattern.test(path)), []);
      compare(result, 'source has no native transaction artifacts',
        Object.keys(sourceFiles).filter(path => path.startsWith('.game-studio/')), []);
      result.adaptations.push({ kind: 'transaction backup',
        reason: 'Native transactional IO preserves an exact preview-plan backup; source Bash has none. All other game files are compared literally.',
        paths: newBackups });
      compare(result, 'complete game fixture files', normalizedFiles(nativeFiles), normalizedFiles(sourceFiles));
      for (const [path, content] of Object.entries(beforeNative)) {
        if (!applied.wrote.includes(path)) compare(result, `native unchanged ${path}`, nativeFiles[path], content);
      }
      const sourceWrote = sourceRows.filter(row => row[0] === 'wrote').map(row => row[1]);
      for (const [path, content] of Object.entries(beforeSource)) {
        if (!sourceWrote.includes(path)) compare(result, `source unchanged ${path}`, sourceFiles[path], content);
      }
      result.wrote = applied.wrote;
    });
  }
}

await readCase('fresh-identical-briefs', oneShotFiles);
await readCase('stale-record', oneShotFiles, { stale: true });
await readCase('divergent-copy', { ...oneShotFiles, [copyPath]: `${brief}\nDifferent hand edit.\n` });
await readCase('hobby', { ...oneShotFiles, 'project.yaml': 'project:\n  goal: hobby\n' });
await readCase('unset-goal', { ...oneShotFiles, 'project.yaml': 'project: {}\n' });
await readCase('invalid-goal', { ...oneShotFiles, 'project.yaml': 'project:\n  goal: mystery\n' }, {
  adaptations: [{ kind: 'goal', reason: 'Native validated configuration ignores an invalid enum instead of exposing it as unknown.',
    source: ['goal', 'mystery', 'unknown', 'project.yaml'], native: ['goal', '-', 'unset'] }], warning: 'Invalid project.goal',
});
await readCase('local-goal-shadow', { ...oneShotFiles, 'project.yaml': 'project:\n  goal: hobby\n', 'project.local.yaml': 'project:\n  goal: sell\n' }, {
  adaptations: [
    { kind: 'goal', reason: 'project.goal is project-wide; native resolution ignores forbidden personal overrides.',
      source: ['goal', 'sell', 'set', 'project.local.yaml'], native: ['goal', 'hobby', 'set', 'project.yaml'] },
    { kind: 'dates', reason: 'Date applicability follows that effective project goal.', source: ['dates', 'asked'], native: ['dates', 'not_asked'] },
  ], warning: 'not locally overridable',
});
const dates = '**Dates:** target 2026-12-01 (release) · freeze 2026-11-20\n';
await readCase('past-dates-at-end', { ...oneShotFiles, [briefPath]: `${brief}\n${dates}`, [copyPath]: `${brief}\n${dates}` });
const datesFirst = brief.replace('\n\n## In your words', `\n${dates}\n## In your words`);
await readCase('dates-before-features', { ...oneShotFiles, [briefPath]: datesFirst, [copyPath]: datesFirst });
await readCase('target-freeze', oneShotFiles, { target: '2027-01-02' });
await readCase('target-not-future', oneShotFiles, { target: on });
const web = { ...projectFiles, 'package.json': '{"scripts":{"smoke":"node smoke.mjs"}}\n' };
await readCase('project-engine-smoke', web);
await readCase('project-command-override', { ...web, 'project.yaml': `${projectFiles['project.yaml']}commands:\n  smoke: node custom-smoke.mjs\n` }, {
  adaptations: [{ kind: 'smoke', reason: 'Native smoke honors the configured command before engine-table fallback.',
    source: ['smoke', 'npm run smoke'], native: ['smoke', 'node custom-smoke.mjs'] }],
});
await readCase('project-missing-smoke-script', { ...web, 'package.json': '{"scripts":{}}\n' }, {
  adaptations: [{ kind: 'smoke', reason: 'Native Web fallback checks that the package actually declares its smoke script.',
    source: ['smoke', 'npm run smoke'], native: ['smoke', 'none', 'Web engine default requires package.json scripts.smoke'] }],
});
await readCase('other-game-polish', { ...oneShotFiles, [polishPath]: '# Polish list: Another game\n- [ ] Other issue · from: you said\n' });
const firstRow = 'Readable text · from: readable check of 2026-12-01';
const doneRow = 'Restart cue · from: you said';
const dropRow = 'Ghost sound · from: you said';
const newRow = 'Clear win screen · from: you said';
const polish = `# Polish list: Drowned Tower\n<!-- /cut 2026-12-01. Tick [x] when done. Each row says where it came from. -->\n- [ ] ${firstRow}\n- [x] ${doneRow}\n- [ ] ${dropRow}\n`;
await readCase('own-polish', { ...oneShotFiles, [polishPath]: polish });
await applyCase('cut-mark-dates-restore', oneShotFiles, [
  [{ op: 'cut', number: 2, reason: 'Keep the climb focused' }, { op: 'mark', number: 4 },
    { op: 'dates', target: '2027-01-02', freeze: '2026-12-24', what: 'release' }, { op: 'polish', row: firstRow }],
  [{ op: 'back', item: 'Ghost companion', state: 'not_yet' }],
], [briefPath, copyPath]);
await applyCase('completed-built-cuts-restore', projectFiles, [
  [{ op: 'cut', number: 1, reason: 'Rework the climb later' }, { op: 'cut', number: 3, reason: 'Ship without tide' }],
  [{ op: 'back', item: 'Climb one floor', state: 'built' }, { op: 'back', item: 'Tide rises', state: 'built' }],
]);
await applyCase('polish-preservation', { ...projectFiles, [polishPath]: polish }, [
  [{ op: 'tick', row: firstRow }, { op: 'drop', row: dropRow }, { op: 'polish', row: newRow }, { op: 'polish', row: doneRow }],
  [{ op: 'tick', row: firstRow }, { op: 'polish', row: newRow }],
]);
await applyCase('date-insert-move', projectFiles, [
  [{ op: 'dates', target: '2027-01-02', freeze: '2026-12-24', what: 'release' }],
  [{ op: 'dates', target: '2027-02-02', freeze: '2027-01-10', what: 'pitch/demo' }],
]);
const raw = brief.replace('- [ ] Ghost companion', '2. Ghost companion').replace('- [ ] Boss rush', '* Boss rush');
await applyCase('raw-features-mark', { ...projectFiles, [briefPath]: raw }, [[{ op: 'mark', number: 2 }, { op: 'mark', number: 4 }]]);
await applyCase('crlf', Object.fromEntries(Object.entries(projectFiles).map(([path, text]) => [path, text.replaceAll('\n', '\r\n')])),
  [[{ op: 'cut', number: 2, reason: 'Later' }, { op: 'polish', row: firstRow }]]);

const sourcePaths = ['cut-read.sh', 'cut-apply.sh', 'yaml-get.awk', 'engine-row.awk'].map(path => `.claude/scripts/${path}`)
  .concat('.claude/engines/engines.tsv');
const sourceHashes = Object.fromEntries(await Promise.all(sourcePaths.map(async path => [path, digest(await readFile(join(repository, path)))])));
const failures = results.filter(result => result.status === 'FAIL');
const report = { node: process.version, platform: process.platform, locale: 'C', date: on, sourceHashes,
  scope: 'Named source-vs-native cut observation and file-mutation fixtures; not complete workflow, cross-platform or human acceptance.',
  normalization: 'Exact /cut status/comment branding and fixture-declared configuration/smoke adaptations; ordered rows remain ordered. Native transaction backups are checked separately against exact preview plans, not compared to absent Bash backups.',
  excludedDeliberateFixes: ['HTML-commented story/polish examples', 'Restoring item names with inline backticks', 'Already-built mark must not edit checkbox-like feature body text'],
  status: failures.length ? 'FAIL' : 'PASS', results };
const evidence = join(directory, 'parity.json');
await writeFile(evidence, JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({ directory, evidence, comparisons: results.length, status: report.status,
  failures: failures.map(result => ({ name: result.name, disagreements: result.disagreements.map(item => item.label) })) }));
if (failures.length) process.exitCode = 1;
