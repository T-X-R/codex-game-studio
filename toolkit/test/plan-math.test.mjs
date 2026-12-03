import assert from 'node:assert/strict';
import { test } from 'node:test';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const cli = fileURLToPath(new URL('../dist/cli.js', import.meta.url));
test('planning math commands expose read-only contracts', () => {
  for (const name of ['plan days', 'plan pct', 'plan sprint', 'plan progress']) {
    const result = spawnSync(process.execPath, [cli, 'schema', name, '--json'], { encoding: 'utf8' });
    assert.equal(result.status, 0, result.stdout);
    assert.equal(JSON.parse(result.stdout).data.effect, 'read');
  }
});

import { readFile, symlink, utimes } from 'node:fs/promises';
import { join } from 'node:path';
import { planDays, planPercentage, findSprint, readPlanProgress } from '../dist/plan-math.js';
import { fixture, progressText } from './plan-math-fixture.mjs';

test('date differences validate real dates and preserve negative, leap-year and DST-independent differences', () => {
  assert.equal(planDays('2024-02-28', '2024-03-01').days, 2);
  assert.equal(planDays('2026-03-09', '2026-03-08').days, -1);
  assert.equal(planDays('2000-02-28', '2000-03-01').days, 2);
  assert.equal(planDays('1900-02-28', '1900-03-01').days, 1);
  assert.equal(planDays('2026-01-01', '2026-01-01').days, 0);
  for (const value of ['2026-02-29', '2026-04-31', '2026-13-01', '2026-00-01', '2026-01-00', '2026-1-01', 'x']) {
    assert.throws(() => planDays(value, '2026-01-01'), { code: 'INVALID_ARGUMENT' });
  }
});

test('percentage is half-up on exact decimals with zero denominator and invalid input distinguished', () => {
  for (const [part, whole, places, expected] of [
    ['23', '40', '0', '58'], ['1', '8', '0', '13'], ['1', '3', '1', '33.3'],
    ['0.1', '0.8', '0', '13'], ['1', '3', '9', '33.333333333'], ['2', '1', '2', '200.00'], ['.', '10', '0', '0'],
  ]) assert.equal(planPercentage(part, whole, places).value, expected);
  assert.deepEqual(planPercentage('5', '0'), { part: '5', whole: '0', places: 0, value: null, reason: 'zero denominator', qualityAssessed: false });
  for (const value of ['-1', '+1', '1e3', '', 'a', '1.2.3', ' 1']) assert.throws(() => planPercentage(value, '1'), { code: 'INVALID_ARGUMENT' });
  for (const places of ['10', '-1', '0.5', '00']) assert.throws(() => planPercentage('1', '2', places), { code: 'INVALID_ARGUMENT' });
});

test('sprint lookup preserves padded number matching and latest number, ignoring nested plans and retrospectives', async t => {
  const { root, write } = await fixture(t);
  await assert.rejects(findSprint(root, 'latest'), { code: 'ASSESSMENT_INCOMPLETE', exitCode: 3 });
  await write('production/sprints/sprint-003.md'); await write('production/sprints/sprint-12.md');
  await write('production/sprints/sprint-99-retrospective.md'); await write('production/sprints/nested/sprint-100.md');
  await utimes(join(root, 'production/sprints/sprint-003.md'), 999, 999);
  await utimes(join(root, 'production/sprints/sprint-12.md'), 100, 100);
  for (const selection of ['3', '03', '003', 'sprint-3', 'SPRINT003']) assert.equal((await findSprint(root, selection)).path, 'production/sprints/sprint-003.md');
  assert.equal((await findSprint(root, 'latest')).number, '12');
  await assert.rejects(findSprint(root, '../3'), { code: 'INVALID_ARGUMENT' });
  await assert.rejects(findSprint(root, '13'), { code: 'ASSESSMENT_INCOMPLETE' });
  await write('production/sprints/sprint-03.md');
  await assert.rejects(findSprint(root, '3'), error => error.code === 'SPRINT_AMBIGUOUS' && error.exitCode === 4 && error.message.includes('sprint-003.md') && error.message.includes('sprint-03.md'));
});

test('progress preserves source counts, priorities, rounded band and date provenance without a verdict or mutation', async t => {
  const { root, write } = await fixture(t);
  await write('production/sprint-status.yaml', progressText);
  const result = await readPlanProgress(root, '2026-11-06');
  assert.equal(result.sprint, '003'); assert.equal(result.qualityAssessed, false);
  assert.deepEqual([result.daysTotal, result.daysElapsed, result.daysLeft, result.timePercent], [10, 5, 5, 50]);
  assert.deepEqual([result.stories, result.done, result.donePercent, result.gap], [4, 1, 25, 25]);
  assert.deepEqual(result.statuses, { backlog: 0, 'ready-for-dev': 0, 'in-progress': 1, review: 0, done: 1, blocked: 1, other: 1 });
  assert.deepEqual(result.matchedBand, { name: 'At Risk', rule: '10 < gap <= 25' });
  assert.deepEqual([result.mustHave, result.mustHaveDone, result.timeLeftPercent, result.updatedDaysAgo], [2, 1, 50, 2]);
  const cliRun = spawnSync(process.execPath, [cli, 'plan', 'progress', '--project', root, '--today', '2026-11-06', '--json'], { encoding: 'utf8' });
  assert.equal(cliRun.status, 0, cliRun.stdout); assert.deepEqual(JSON.parse(cliRun.stdout).data, result);
  assert.equal(await readFile(join(root, 'production/sprint-status.yaml'), 'utf8'), progressText);
});

test('band edges use displayed rounded percentages; progress supports before-start and reversed durations', async t => {
  const { root, write } = await fixture(t);
  for (const [today, expectedGap, name] of [['2026-11-02', 10, 'On Track'], ['2026-11-03', 20, 'At Risk'], ['2026-11-04', 30, 'Behind']]) {
    await write('production/sprint-status.yaml', 'start: 2026-11-01\nend: 2026-11-11\nstories:\n - status: backlog\n');
    const result = await readPlanProgress(root, today);
    assert.equal(result.gap, expectedGap); assert.equal(result.matchedBand.name, name);
  }
  await write('production/sprint-status.yaml', 'start: 2026-11-02\nend: 2026-11-10\nstories:\n - status: backlog\n');
  assert.equal((await readPlanProgress(root, '2026-11-01')).timePercent, -13);
  await write('production/sprint-status.yaml', 'start: 2026-11-10\nend: 2026-11-02\nstories:\n - status: backlog\n');
  assert.equal((await readPlanProgress(root, '2026-11-11')).timePercent, -13);
});

test('missing or empty progress and invalid dates stay distinct; source line parsing does not imply YAML validation', async t => {
  const { root, write } = await fixture(t);
  await assert.rejects(readPlanProgress(root, '2026-11-01'), { code: 'ASSESSMENT_INCOMPLETE', exitCode: 3 });
  await write('production/sprint-status.yaml', '');
  const empty = await readPlanProgress(root, '2026-11-01');
  assert.equal(empty.stories, 0); assert.equal(empty.donePercent, null); assert.equal(empty.matchedBand.name, null);
  await write('production/sprint-status.yaml', 'start: 2026-02-29\nend: 2026-04-31\nupdated: 2026-13-01\nstories:\n - status: "done"\n   priority: must-have\n');
  const invalidDates = await readPlanProgress(root, '2026-11-01');
  assert.equal(invalidDates.start, null); assert.equal(invalidDates.end, null); assert.equal(invalidDates.updatedDaysAgo, null);
  assert.equal(invalidDates.done, 1); assert.equal(invalidDates.donePercent, 100); assert.equal(invalidDates.gap, null);
  await write('production/sprint-status.yaml', 'start: 2026-11-01\nend: 2026-11-01\nstories:\n - status: done\n');
  const zeroDuration = await readPlanProgress(root, '2026-11-01');
  assert.equal(zeroDuration.daysTotal, 0); assert.equal(zeroDuration.timePercent, null);
  await assert.rejects(readPlanProgress(root, '2026-02-29'), { code: 'INVALID_ARGUMENT' });
});

test('unsafe linked paths and invalid roots fail instead of successful planning observations', async t => {
  const { root, write } = await fixture(t);
  await write('outside/sprint-1.md'); await write('production/placeholder');
  await symlink(join(root, 'outside'), join(root, 'production/sprints'), process.platform === 'win32' ? 'junction' : 'dir');
  await assert.rejects(findSprint(root, '1'), { code: 'UNSAFE_PATH' });
  await assert.rejects(readPlanProgress(join(root, 'project.yaml')), { code: 'INVALID_ARGUMENT' });
  const missing = spawnSync(process.execPath, [cli, 'plan', 'progress', '--project', root, '--json'], { encoding: 'utf8' });
  assert.equal(missing.status, 3); assert.equal(JSON.parse(missing.stdout).status, 'not_assessed');
});
