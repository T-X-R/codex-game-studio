// Opt-in retained Bash comparison, separate from the portable core suite.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtemp, mkdir, writeFile, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { scoreDebtPair, scoreDebtRegister, debtStats, matchDebt } from '../dist/debt.js';

const script = fileURLToPath(new URL('../../.claude/scripts/debt-register.sh', import.meta.url));
const root = await mkdtemp(join(tmpdir(), 'studio-debt-parity-'));
await mkdir(join(root, 'docs'));
const source = '| ID | Category | Description | Files | Effort | Impact | Priority | Status | Added | Sprint |\n'
  + '| TD-001 | Architecture Debt | Split core | `./src/a.ts`, src/b.ts | XL | High | later | Open | 2026-11-01 | 1 |\n'
  + '| TD-002 | Test | Missing test | src/a.ts | S | Low | later | Open | 2026-11-01 | - |\n'
  + '| TD-003 | Code Quality | a \\| b | src/a.ts | M | Medium | keep | Resolved 2026-12-03 | 2026-12-01 | 2 |\n'
  + '| TD-004 | Custom | Unknown | src/x.ts | huge | — | - | Open | - | - |\n'
  + '| TD-005 | Test | Accepted risk | src/a.ts | - | Critical | - | Accepted - risk | 2026-12-02 | - |\n'
  + '| TD-006 | Documentation | Body | src/ab.ts | M | High | - | Opening | 2026-12-03 | - |\n'
  + '| TD-007 | Test | Other | src/a.ts | S | Low | - | Open | 2026-12-01 | - |\n'
  + '| TD-007 | Performance | Duplicate kept | src/c.ts | L | Critical | - | Open | 2026-12-02 | - |\n'
  + '| TD-009 | malformed |\n';
await writeFile(join(root, 'docs/tech-debt-register.md'), source);
const results = [];
function bash(args) {
  const run = spawnSync('bash', [script, '--root', root, ...args], { encoding: 'utf8', env: { ...process.env, LC_ALL: 'C' } });
  assert.equal(run.status, 0, run.stderr);
  return run.stdout.trimEnd().split('\n').map(line => line.split('\t'));
}
async function compare(name, check) {
  try { await check(); results.push({ name, result: 'PASS' }); }
  catch (error) { results.push({ name, result: 'FAIL', error: error.message }); }
}
for (const [impact, effort] of [['Low', 'XL'], ['High', 'XL'], ['Critical', 'L'], ['Medium', 'S'], ['—', 'M'], ['Low', '—']]) {
  await compare(`pair-${impact}-${effort}`, () => {
    const rows = bash(['score', impact, effort]), result = scoreDebtPair(impact, effort);
    assert.deepEqual(rows, [['score', result.value ?? '-', `${result.impact ?? '-'}/${result.effort ?? '-'}`, result.fraction ?? result.reason]]);
  });
}
await compare('register-score-order-and-diagnostics', async () => {
  const old = bash(['score']), current = await scoreDebtRegister(root);
  assert.deepEqual(old.filter(row => row[0] === 'ROW'), current.items.map(item => ['ROW', item.rank === null ? '-' : String(item.rank), item.id, item.score.value ?? '-',
    item.score.impact ?? '-', item.score.effort ?? '-', item.priority || '-', item.addedDate ?? (item.added || '-'), item.state, item.score.reason ?? '-']));
  assert.equal(Number(old.find(row => row[0] === 'open_ranked')[1]), current.openRanked);
  assert.equal(Number(old.find(row => row[0] === 'scored')[1]), current.scored);
  assert.equal(Number(old.find(row => row[0] === 'malformed')[1]), current.counts.malformed);
  assert.equal(Number(old.find(row => row[0] === 'duplicate_ids')[1]), current.counts.duplicateIds);
});
for (const window of [false, true]) await compare(`stats-window-${window}`, async () => {
  const args = ['stats', '--today', '2026-12-03', '--older-than', '2'];
  if (window) args.push('--since', '2026-12-01', '--until', '2026-12-03');
  const old = bash(args), current = await debtStats(root, { today: '2026-12-03', olderThan: '2', ...(window ? { since: '2026-12-01', until: '2026-12-03' } : {}) });
  for (const [label, value] of [['open', current.totals.open], ['resolved', current.totals.resolved], ['accepted', current.totals.accepted], ['other_status', current.totals.other],
    ['added_in_window', current.window?.added ?? '-'], ['resolved_in_window', current.window?.resolved ?? '-'], ['net_in_window', current.window?.net ?? '-']]) {
    assert.equal(old.find(row => row[0] === label)[1], String(value), label);
  }
  const effort = value => ['S', 'M', 'L', 'XL', 'unjudged', 'unrecognized'].map(key => String(value[key]));
  assert.deepEqual(old.filter(row => row[0] === 'category'), current.categories.map(row => ['category', row.category, String(row.open), ...effort(row.effort)]));
  assert.deepEqual(old.find(row => row[0] === 'effort_open'), ['effort_open', ...effort(current.effortOpen)]);
  assert.deepEqual(old.find(row => row[0] === 'undated'), ['undated', String(current.undated.added), String(current.undated.resolved)]);
  assert.deepEqual(old.find(row => row[0] === 'older_than'), ['older_than', '2', String(current.olderCount)]);
  assert.deepEqual(old.filter(row => row[0] === 'OPEN').map(row => [row[1], row[7], row[9]]), current.openItems.map(item => [item.id, item.ageDays === null ? '-' : String(item.ageDays), item.older === null ? '-' : item.older ? 'yes' : 'no']));
});
for (const selected of [undefined, 'TEST debt']) await compare(`match-${selected ?? 'any'}`, async () => {
  const old = bash(['match', '--file', '`./src/a.ts`', ...(selected ? ['--category', selected] : [])]);
  const current = await matchDebt(root, '`./src/a.ts`', selected);
  assert.deepEqual(old.filter(row => row[0] === 'MATCH'), current.matches.map(item => ['MATCH', item.id, String(item.line), item.category, item.status, item.files]));
});
assert.equal(await readFile(join(root, 'docs/tech-debt-register.md'), 'utf8'), source);
const report = { node: process.version, platform: process.platform, sourceHash: createHash('sha256').update(await readFile(script)).digest('hex'),
  comparisons: results.length, result: results.every(row => row.result === 'PASS') ? 'PASS' : 'FAIL', results,
  intentionalDifferences: ['Full named-column mapping including moved ID', 'Comment/fenced examples excluded', 'Real calendar dates required and invalid recorded dates diagnosed', 'Match retains malformed/duplicate diagnostics', 'Confined register paths', 'Pair mode rejects irrelevant --register'],
  scope: 'Read-only helper comparison; no native workflow, test execution or platform acceptance claim' };
await writeFile(join(root, 'report.json'), JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({ root, ...report }));
if (report.result !== 'PASS') process.exitCode = 1;
