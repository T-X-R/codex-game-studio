// Optional maintainer comparison: Bash never runs in the portable core suite.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { planDays, planPercentage, findSprint, readPlanProgress } from '../dist/plan-math.js';
import { fixture, progressText } from './plan-math-fixture.mjs';
const script = fileURLToPath(new URL('../../.claude/scripts/plan-math.sh', import.meta.url));
const cleanups = [];
let comparisons = 0;
try {
  const { root, write } = await fixture({ after: fn => cleanups.push(fn) });
  const source = (...args) => {
    const result = spawnSync('bash', [script, ...args, '--root', root, '--today', '2026-11-06'], { encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr); comparisons++;
    return result.stdout.trimEnd().split('\n').map(line => line.split('\t'));
  };
  for (const [start, end] of [['2024-02-28', '2024-03-01'], ['2026-11-06', '2026-11-01'], ['1900-02-28', '1900-03-01']]) {
    assert.equal(String(planDays(start, end).days), source('days', start, end)[0][1]);
  }
  for (const [part, whole, places] of [['23', '40', '0'], ['0.1', '0.8', '0'], ['1', '3', '3'], ['3', '0', '0'], ['.', '1', '0']]) {
    assert.equal(planPercentage(part, whole, places).value ?? '-', source('pct', part, whole, '--places', places)[0][1]);
  }
  await write('production/sprints/sprint-003.md'); await write('production/sprints/sprint-12.md');
  await write('production/sprints/sprint-99-retrospective.md');
  for (const selection of ['03', 'latest']) {
    const actual = await findSprint(root, selection), expected = source('sprint', selection)[0];
    assert.deepEqual([actual.number, actual.path], expected.slice(1));
  }
  for (const text of [progressText, '', 'start: 2026-02-29\nend: 2026-11-01\nstories:\n - status: done\n']) {
    await write('production/sprint-status.yaml', text);
    const actual = await readPlanProgress(root, '2026-11-06');
    const rows = source('progress');
    const expected = Object.fromEntries(rows.filter(row => row[0] !== 'status').map(row => [row[0], row[1]]));
    const keys = { sprint: 'sprint', start: 'start', end: 'end', today: 'today', days_total: 'daysTotal', days_elapsed: 'daysElapsed',
      days_left: 'daysLeft', time_pct: 'timePercent', stories: 'stories', done: 'done', done_pct: 'donePercent', gap: 'gap',
      must_have: 'mustHave', must_have_done: 'mustHaveDone', time_left_pct: 'timeLeftPercent', updated_days_ago: 'updatedDaysAgo' };
    for (const [sourceKey, targetKey] of Object.entries(keys)) assert.equal(String(actual[targetKey] ?? '-'), expected[sourceKey], sourceKey);
    assert.deepEqual(Object.entries(actual.statuses).map(([name, count]) => [name, String(count)]), rows.filter(row => row[0] === 'status').map(row => row.slice(1)));
    assert.deepEqual([actual.matchedBand.name ?? '-', actual.matchedBand.rule], rows.find(row => row[0] === 'band').slice(1));
  }
  console.log(`plan-math source parity: ${comparisons} actual Bash comparisons across days, pct, sprint and progress`);
} finally { for (const cleanup of cleanups) await cleanup(); }
