// Optional maintainer comparison; requires Bash. Native core tests do not.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { readBugStats } from '../dist/bug-stats.js';
import { populated, today } from './bug-stats-fixture.mjs';
const source = fileURLToPath(new URL('../../.claude/scripts/bug-stats.sh', import.meta.url));

function sourceObservation(text) {
  const result = { counts: { bugs: 0, open: 0, closed: 0, openBySeverity: { S1: 0, S2: 0, S3: 0, S4: 0, unrated: 0 } }, statuses: [], systems: [], oldestOpen: null, bugs: [] };
  for (const line of text.trimEnd().split('\n')) {
    const [kind, ...values] = line.split('\t');
    if (['bugs', 'open', 'closed'].includes(kind)) result.counts[kind] = Number(values[0]);
    else if (/^open_s[1-4]$/.test(kind)) result.counts.openBySeverity[kind.slice(5).toUpperCase()] = Number(values[0]);
    else if (kind === 'open_unrated') result.counts.openBySeverity.unrated = Number(values[0]);
    else if (kind === 'status') result.statuses.push({ status: values[0], count: Number(values[1]) });
    else if (kind === 'system') result.systems.push({ system: values[0], open: Number(values[1]), highSeverity: Number(values[2]) });
    else if (kind === 'oldest_open' && values[0] !== '-') result.oldestOpen = { id: values[0], ageDays: Number(values[1]) };
    else if (kind === 'BUG') {
      const [id, path, severity, priority, state, status, reported, age, system, title] = values;
      result.bugs.push({ id, path, severity: severity === '-' ? null : severity, priority: priority === '-' ? null : priority,
        state, status, reported: reported === '-' ? null : reported, ageDays: age === '-' ? null : Number(age), system, title });
    }
  }
  return result;
}

test('one actual upstream Bash run matches every count, ordering and bug row on the migrated fixture', async t => {
  const { root } = await populated(t);
  const scopes = ['production', './production/qa'];
  const legacy = spawnSync('bash', [source, '--root', root, '--today', today, ...scopes], { encoding: 'utf8' });
  assert.equal(legacy.status, 0, legacy.stderr);
  const { counts, statuses, systems, oldestOpen, bugs } = await readBugStats(root, scopes, today);
  assert.deepEqual({ counts, statuses, systems, oldestOpen, bugs }, sourceObservation(legacy.stdout));
});
