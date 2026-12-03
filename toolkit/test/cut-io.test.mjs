import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mkdtemp, mkdir, writeFile, readFile, readdir, rm, symlink, utimes } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { readCuts, planCuts, applyCuts } from '../dist/cut.js';

const cli = fileURLToPath(new URL('../dist/cli.js', import.meta.url));
const brief = '# Game Brief: Demo\n\n## Features\n- [ ] Jump\n- [x] Dash\n\n## Out of scope\n- [-] Shop · cut: later (2026-01-01)\n';
const request = operations => ({ schemaVersion: 1, briefs: ['design/game-brief.md'], today: '2026-12-03', operations });
async function fixture(t) {
  const root = await mkdtemp(join(tmpdir(), 'studio-cut-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const write = async (path, text) => { await mkdir(dirname(join(root, path)), { recursive: true }); await writeFile(join(root, path), text); };
  const read = path => readFile(join(root, path), 'utf8');
  await write('project.yaml', 'project:\n  name: Demo\n  engine: web\n');
  await write('design/game-brief.md', brief);
  return { root, write, read };
}

test('cut preview is read-only; apply synchronizes both briefs, stories and polish while preserving unrelated files', async t => {
  const { root, write, read } = await fixture(t);
  await write('prototypes/demo/brief.md', brief);
  await write('production/epics/demo/story-jump.md', '**Status:** Ready\n**Requirement:** `Brief MVP feature 1`\n');
  await write('production/epics/demo/story-dash.md', 'Status: Complete\nRequirement: Brief MVP feature 2\n');
  await write('src/user.txt', 'leave this alone');
  const body = request([{ op: 'cut', number: 1, reason: 'focus' }, { op: 'polish', row: 'Improve sound · from: playtest' }]);
  body.briefs.push('prototypes/demo/brief.md');
  await write('cut.json', JSON.stringify(body));
  const before = (await readdir(root, { recursive: true })).sort();
  const preview = await applyCuts(root, 'cut.json', true);
  assert.equal(preview.preview.length, 5);
  assert.deepEqual((await readdir(root, { recursive: true })).sort(), before);
  assert.equal(await read('design/game-brief.md'), brief);
  await assert.rejects(applyCuts(root, 'cut.json', false), { code: 'INVALID_ARGUMENT' });
  const result = await applyCuts(root, 'cut.json', false, preview.planHash);
  assert.equal(result.wrote.length, 5);
  assert.equal(await read('design/game-brief.md'), await read('prototypes/demo/brief.md'));
  assert.match(await read('production/epics/demo/story-jump.md'), /Blocked.*focus/);
  assert.match(await read('production/epics/demo/story-dash.md'), /Status: Complete\nRequirement: Brief MVP feature 1/);
  assert.match(await read('design/polish-list.md'), /Improve sound · from: playtest/);
  assert.equal(await read('src/user.txt'), 'leave this alone');
});

test('changed brief, affected story, request or new affected story invalidates the preview without writes', async t => {
  for (const change of ['brief', 'story', 'request', 'new-story']) {
    const { root, write, read } = await fixture(t);
    const story = 'Status: Ready\nRequirement: Brief MVP feature 1\n';
    await write('production/epics/demo/story-a.md', story);
    await write('cut.json', JSON.stringify(request([{ op: 'cut', number: 1, reason: 'focus' }])));
    const preview = await applyCuts(root, 'cut.json', true);
    if (change === 'brief') await write('design/game-brief.md', brief.replace('Jump', 'Climb'));
    if (change === 'story') await write('production/epics/demo/story-a.md', story + 'Player note\n');
    if (change === 'request') await write('cut.json', JSON.stringify(request([{ op: 'cut', number: 1, reason: 'different' }])));
    if (change === 'new-story') await write('production/epics/demo/story-b.md', story);
    const expected = await read('design/game-brief.md');
    await assert.rejects(applyCuts(root, 'cut.json', false, preview.planHash), { code: 'FILE_CONFLICT' });
    assert.equal(await read('design/game-brief.md'), expected);
    assert.ok(!(await readdir(root)).includes('.game-studio'));
  }
});

test('invalid or conflicting requests fail before any document is written', async t => {
  const { root, write, read } = await fixture(t);
  await write('design/polish-list.md', '# Polish list: Other game\n');
  for (const body of [
    request([{ op: 'cut', number: 1, reason: 'focus' }, { op: 'tick', row: 'missing' }]),
    request([{ op: 'cut', number: 1, reason: 'focus' }, { op: 'mark', number: 1 }]),
    request([{ op: 'dates', target: '2026-12-04', freeze: '2026-12-05', what: 'release' }]),
    request([{ op: 'unknown' }]), { ...request([]), unknown: true },
    { ...request([]), briefs: ['design/game-brief.md', 'missing.md'] },
  ]) {
    await assert.rejects(planCuts(root, body));
    assert.equal(await read('design/game-brief.md'), brief);
    assert.equal(await read('design/polish-list.md'), '# Polish list: Other game\n');
  }
  assert.ok(!(await readdir(root)).includes('.game-studio'));
});

test('cut rejects escaping paths, symlinks and invalid UTF-8 instead of rewriting them', async t => {
  const { root, write, read } = await fixture(t);
  await assert.rejects(planCuts(root, { ...request([]), briefs: ['../outside.md'] }));
  await assert.rejects(planCuts(root, { ...request([{ op: 'dates', target: '2027-01-01', freeze: '2026-12-20', what: 'release' }]), briefs: ['project.yaml'] }), { code: 'INVALID_ARGUMENT' });
  await write('design/game-brief.md', Buffer.from([0xff]));
  await assert.rejects(planCuts(root, request([])), { code: 'INVALID_ARGUMENT' });
  await write('design/game-brief.md', brief);
  await mkdir(join(root, 'prototypes/linked'), { recursive: true });
  await symlink(join(root, 'design/game-brief.md'), join(root, 'prototypes/linked/brief.md'));
  await assert.rejects(planCuts(root, { ...request([{ op: 'mark', number: 1 }]), briefs: ['design/game-brief.md', 'prototypes/linked/brief.md'] }), { code: 'UNSAFE_PATH' });
  assert.equal(await read('design/game-brief.md'), brief);
});

test('read reports original stale failures, deliberate exclusions, dates and comments without running the game', async t => {
  const { root, write, read } = await fixture(t);
  await write('prototypes/demo/brief.md', brief);
  await write('prototypes/demo/game.js', 'throw new Error("must never execute")');
  await write('prototypes/demo/evidence/check-run.yaml', 'time: "2026-01-01"\nchecks:\n  - id: failed\n    result: fail\n    why: "jump stuck"\n  - id: accepted\n    result: fail\n    mark: deliberate\n');
  await utimes(join(root, 'prototypes/demo/evidence/check-run.yaml'), 100, 100);
  await write('design/polish-list.md', '# Polish list: Demo\n<!-- example\n- [ ] hidden · from: example\n-->\n- [x] sound · from: playtest\n');
  const data = await readCuts(root, '2026-12-03', '2026-12-13');
  assert.equal(data.qualityAssessed, false);
  assert.ok(data.rows.some(row => row[0] === 'record' && row[3] === 'stale'));
  assert.deepEqual(data.rows.filter(row => row[0] === 'open'), [['open', 'failed', 'jump stuck']]);
  assert.deepEqual(data.rows.filter(row => row[0] === 'proposed'), [['proposed', 'freeze', '2026-12-10', '10']]);
  assert.deepEqual(data.rows.filter(row => row[0] === 'polish_row'), [['polish_row', 'ticked', 'sound · from: playtest']]);
  assert.equal(await read('design/game-brief.md'), brief);
});

test('CLI exposes read and guarded write contracts and preserves documents on missing preview', async t => {
  const { root, write, read } = await fixture(t);
  await write('cut.json', JSON.stringify(request([{ op: 'mark', number: 1 }])));
  const run = (...args) => {
    const result = spawnSync(process.execPath, [cli, ...args, '--json'], { encoding: 'utf8' });
    return { ...result, body: JSON.parse(result.stdout) };
  };
  assert.equal(run('schema', 'cut read').body.data.effect, 'read');
  assert.equal(run('schema', 'cut apply').body.data.effect, 'write');
  assert.equal(run('cut', 'read', '--project', root).status, 0);
  assert.equal(run('cut', 'apply', '--project', root, '--input', 'cut.json').status, 2);
  assert.equal(await read('design/game-brief.md'), brief);
  const preview = run('cut', 'apply', '--project', root, '--input', 'cut.json', '--dry-run');
  assert.equal(preview.status, 0, preview.stdout);
  const applied = run('cut', 'apply', '--project', root, '--input', 'cut.json', '--expect-plan', preview.body.data.planHash);
  assert.equal(applied.status, 0, applied.stdout);
  assert.match(await read('design/game-brief.md'), /- \[x\] Jump/);
});
