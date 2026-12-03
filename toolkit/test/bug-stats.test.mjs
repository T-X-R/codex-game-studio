import assert from 'node:assert/strict';
import { test } from 'node:test';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const cli = fileURLToPath(new URL('../dist/cli.js', import.meta.url));

test('bug stats exposes a read-only observation command', () => {
  const result = spawnSync(process.execPath, [cli, 'schema', 'bug stats', '--json'], { encoding: 'utf8' });
  assert.equal(result.status, 0, result.stdout);
  const schema = JSON.parse(result.stdout).data;
  assert.equal(schema.effect, 'read');
  assert.ok(schema.options.today);
});

import { readFile, symlink } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { readBugStats } from '../dist/bug-stats.js';
import { fixture, populated, today } from './bug-stats-fixture.mjs';
test('default scan preserves first header fields, empty bugs, source filename matching and open policy', async t => {
  const { root } = await populated(t);
  const result = await readBugStats(root, [], today);
  assert.equal(result.qualityAssessed, false);
  assert.deepEqual(result.counts, { bugs: 6, open: 4, closed: 2, openBySeverity: { S1: 1, S2: 0, S3: 1, S4: 0, unrated: 2 } });
  assert.deepEqual(result.oldestOpen, { id: 'BUG-42', ageDays: 2 });
  const first = result.bugs.find(bug => bug.id === 'BUG-42');
  assert.equal(first.status, 'Open'); assert.equal(first.priority, 'P2'); assert.equal(first.title, 'Crash  now');
  const templated = result.bugs.find(bug => bug.id === 'BUG-0004');
  assert.equal(templated.severity, null); assert.equal(templated.priority, null);
  assert.equal(templated.state, 'OPEN'); assert.equal(templated.ageDays, 1);
  assert.ok(result.bugs.some(bug => bug.id === 'BUG-0007.MD'));
  const original = await readFile(join(root, first.path));
  const cliRun = spawnSync(process.execPath, [cli, 'bug', 'stats', '--project', root, '--today', today, '--json'], { cwd: tmpdir(), encoding: 'utf8' });
  assert.equal(cliRun.status, 0, cliRun.stdout);
  assert.deepEqual(JSON.parse(cliRun.stdout).data, result);
  assert.deepEqual(await readFile(join(root, first.path)), original);
});

test('explicit scopes recurse and deduplicate overlapping relative and absolute paths', async t => {
  const { root } = await populated(t);
  const result = await readBugStats(root, ['production', './production/qa/', join(root, 'production/qa')], today);
  assert.equal(result.counts.bugs, 7);
  assert.equal(result.counts.openBySeverity.S2, 1);
  assert.equal(result.bugs.find(bug => bug.id === 'BUG-0005').ageDays, -1);
  assert.deepEqual(result.systems[0], { system: '-', open: 2, highSeverity: 0 }); // ties use byte order
  assert.deepEqual(result.systems[1], { system: 'Combat', open: 2, highSeverity: 2 });
});

test('empty input is a zero-bug observation; invalid dates and escaping paths cannot become success', async t => {
  const { root, write } = await fixture(t);
  const empty = await readBugStats(root, [], today);
  assert.equal(empty.counts.bugs, 0); assert.equal(empty.oldestOpen, null);
  assert.deepEqual(empty.bugs, []); assert.deepEqual(empty.systems, []);
  assert.deepEqual(empty.missingPaths, ['production/qa/bugs']);
  for (const date of ['yesterday', '2024-2-01', '', '2024-20-01']) await assert.rejects(readBugStats(root, [], date), { code: 'INVALID_ARGUMENT' });
  await assert.rejects(readBugStats(join(root, 'project.yaml'), [], today), { code: 'INVALID_ARGUMENT' });
  await assert.rejects(readBugStats(root, ['../outside'], today), { code: 'UNSAFE_PATH' });
  await assert.rejects(readBugStats(root, [''], today), { code: 'INVALID_ARGUMENT' });
  await write('production/qa/bugs/BUG-1.md', '**Status**: Closed\n');
  await symlink(join(root, 'production/qa/bugs'), join(root, 'linked'), process.platform === 'win32' ? 'junction' : 'dir');
  await assert.rejects(readBugStats(root, ['linked'], today), { code: 'UNSAFE_PATH' });
});

