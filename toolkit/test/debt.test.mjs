import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mkdtemp, mkdir, writeFile, readFile, rm, symlink, readdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { scoreDebtPair, parseDebtRegister, scoreDebtRegister, debtStats, matchDebt } from '../dist/debt.js';

const cli = fileURLToPath(new URL('../dist/cli.js', import.meta.url));
const header = '| ID | Category | Description | Files | Effort | Impact | Priority | Status | Added | Sprint |\n';
const row = (id, { category = 'Code Quality Debt', description = 'Debt', files = '`./src/a.ts`, src/b.ts', effort = 'M', impact = 'High', priority = 'later', status = 'Open', added = '2026-12-01', sprint = '-' } = {}) =>
  `| ${id} | ${category} | ${description} | ${files} | ${effort} | ${impact} | ${priority} | ${status} | ${added} | ${sprint} |\n`;
async function fixture(t, source) {
  const root = await mkdtemp(join(tmpdir(), 'studio-debt-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(join(root, 'docs'));
  await writeFile(join(root, 'project.yaml'), 'project:\n  name: Debt fixture\n');
  if (source !== undefined) await writeFile(join(root, 'docs/tech-debt-register.md'), source);
  return root;
}

test('debt pair score uses exact half-up tenths and distinguishes missing from unrecognized values', () => {
  assert.deepEqual(scoreDebtPair('low', 'xl'), { impact: 'Low', effort: 'XL', value: '0.3', fraction: '1/4', reason: null, qualityAssessed: false });
  assert.equal(scoreDebtPair('High', 'XL').value, '0.8');
  assert.equal(scoreDebtPair('Medium', 'S').value, '2.0');
  assert.equal(scoreDebtPair('Critical', 'L').value, '1.3');
  assert.equal(scoreDebtPair('—', '–').reason, 'impact and effort not judged');
  assert.equal(scoreDebtPair('', 'M').reason, 'impact not judged');
  assert.equal(scoreDebtPair('High', '--').reason, 'effort not judged');
  for (const args of [['urgent', 'S'], ['Low', 'huge']]) assert.throws(() => scoreDebtPair(...args), { code: 'INVALID_ARGUMENT' });
});

test('register parser retains escaped cells, moved ID columns, original line provenance and ambiguity diagnostics', () => {
  const text = '\uFEFF# Debt\r\n| Category | ID | Description | Status | Added |\r\n|---|---|---|---|---|\r\n'
    + '| test debt | TD-001 | a \\| b | Open | 2026-02-30 |\r\n'
    + '| Test | TD-001 | again | Accepted - keep | - |\r\n'
    + '| Test | TD-002 | too short |\r\n';
  const result = parseDebtRegister(text);
  assert.deepEqual(result.columns, ['Category', 'ID', 'Description', 'Status', 'Added']);
  assert.deepEqual(result.counts, { items: 2, malformed: 1, duplicateIds: 1 });
  assert.equal(result.items[0].description, 'a | b');
  assert.equal(result.items[0].category, 'Test');
  assert.equal(result.items[0].addedDate, null);
  assert.equal(result.items[0].line, 4);
  assert.equal(result.items[1].effort, '');
  assert.deepEqual(result.diagnostics.find(d => d.code === 'DUPLICATE_ID').lines, [4, 5]);
  assert.ok(result.diagnostics.some(d => d.code === 'INVALID_DATE' && d.value === '2026-02-30'));
});

test('commented and fenced debt examples are ignored while headerless real rows disclose canonical-column assumption', () => {
  const text = '<!--\n' + header + row('TD-999') + '-->\n```md\n' + header + row('TD-888') + '```\n' + row('TD-001');
  const result = parseDebtRegister(text);
  assert.deepEqual(result.items.map(item => item.id), ['TD-001']);
  assert.equal(result.assumedCanonicalColumns, true);
  assert.equal(result.diagnostics[0].code, 'ASSUMED_CANONICAL_COLUMNS');
  assert.deepEqual(parseDebtRegister(header + row('TD-002', { description: 'ID' }) + row('TD-003')).items.map(item => item.id), ['TD-002', 'TD-003']);
  const example = '```html\n<!-- example opening marker\n```\n' + header + row('TD-004');
  assert.deepEqual(parseDebtRegister(example).items.map(item => [item.id, item.line]), [['TD-004', 5]]);
});

test('register score sorts displayed scores then oldest dates; preserves historical rows and original priorities', async t => {
  const source = header + row('TD-001', { impact: 'Critical', effort: 'XL', added: '-' })
    + row('TD-002', { impact: 'Low', effort: 'S', added: '2026-11-01' })
    + row('TD-003', { impact: 'High', effort: 'S', status: 'Resolved 2026-12-02' })
    + row('TD-004', { impact: '?', effort: '-' }) + row('TD-005', { impact: 'Low', effort: 'S', added: '2026-11-01' });
  const root = await fixture(t, source), result = await scoreDebtRegister(root);
  assert.deepEqual(result.items.map(item => item.id), ['TD-003', 'TD-002', 'TD-005', 'TD-001', 'TD-004']);
  assert.deepEqual(result.items.map(item => item.rank), [null, 1, 2, 3, null]);
  assert.deepEqual([result.scored, result.notScored, result.openRanked], [4, 1, 3]);
  assert.equal(result.items.at(-1).score.reason, 'impact unrecognised: ?; effort not judged');
  assert.ok(result.items.every(item => item.priority === 'later'));
  assert.equal(await readFile(join(root, 'docs/tech-debt-register.md'), 'utf8'), source);
});

test('stats counts inclusive windows, strictly older open items, unknown dates and effort categories without a trend verdict', async t => {
  const root = await fixture(t, header
    + row('TD-001', { added: '2026-12-01', effort: 'S' })
    + row('TD-002', { added: '2026-11-30', category: 'Custom', effort: 'XL' })
    + row('TD-003', { added: '2026-12-03', status: 'Resolved 2026-12-03' })
    + row('TD-004', { added: '2026-02-30', effort: 'huge' })
    + row('TD-005', { added: '-', effort: '—', status: 'Accepted - risk' })
    + row('TD-006', { added: '2026-12-02', status: 'Resolved someday' })
    + row('TD-007', { status: 'Opening' }));
  const result = await debtStats(root, { today: '2026-12-03', since: '2026-12-01', olderThan: '2' });
  assert.deepEqual(result.totals, { open: 3, resolved: 2, accepted: 1, other: 1 });
  assert.deepEqual(result.window, { since: '2026-12-01', until: '2026-12-03', added: 4, resolved: 1, net: 3 });
  assert.deepEqual(result.undated, { added: 2, resolved: 1 });
  assert.deepEqual(result.openItems.map(item => [item.ageDays, item.older]), [[2, false], [3, true], [null, null]]);
  assert.equal(result.olderCount, 1); assert.equal(result.qualityAssessed, false);
  assert.deepEqual(result.effortOpen, { S: 1, M: 0, L: 0, XL: 1, unjudged: 0, unrecognized: 1 });
  assert.equal(result.categories.at(-1).category, 'Custom');
  const noWindow = await debtStats(root, { today: '2026-12-03' });
  assert.equal(noWindow.window, null); assert.equal(noWindow.olderCount, null);
  for (const options of [{ today: '2026-02-29' }, { until: '2026-12-03' }, { since: '2027-01-01', until: '2026-01-01' }, { olderThan: '-1' }, { olderThan: '1.5' }]) {
    await assert.rejects(debtStats(root, options), { code: 'INVALID_ARGUMENT' });
  }
});

test('match is exact Open file membership with normalized known categories and visible damaged-row diagnostics', async t => {
  const root = await fixture(t, header + row('TD-001') + row('TD-002', { files: 'src/ab.ts' })
    + row('TD-003', { status: 'Resolved 2026-12-02' }) + row('TD-001', { category: 'Test' }) + '| TD-009 | malformed |\n');
  const result = await matchDebt(root, '`./src/a.ts`', 'CODE QUALITY debt');
  assert.deepEqual(result.matches.map(item => item.id), ['TD-001']);
  assert.equal(result.counts.malformed, 1); assert.equal(result.counts.duplicateIds, 1);
  assert.equal((await matchDebt(root, 'src/a')).matches.length, 0);
  assert.equal((await matchDebt(root, 'src/a.ts')).matches.length, 2);
});

test('missing, empty, invalid UTF-8 and unsafe registers remain distinct and never cause writes', async t => {
  const root = await fixture(t);
  await assert.rejects(scoreDebtRegister(root), { code: 'ASSESSMENT_INCOMPLETE', exitCode: 3 });
  await writeFile(join(root, 'docs/tech-debt-register.md'), '');
  assert.equal((await scoreDebtRegister(root)).counts.items, 0);
  await assert.rejects(scoreDebtRegister(root, '../other.md'), { code: 'UNSAFE_PATH' });
  await symlink(join(root, 'docs/tech-debt-register.md'), join(root, 'linked.md'));
  await assert.rejects(scoreDebtRegister(root, 'linked.md'), { code: 'UNSAFE_PATH' });
  await writeFile(join(root, 'docs/tech-debt-register.md'), Buffer.from([0xff]));
  await assert.rejects(scoreDebtRegister(root), { code: 'INVALID_ARGUMENT' });
  assert.ok(!(await readdir(root)).includes('.game-studio'));
});

test('debt CLI exposes real read contracts and rejects incomplete pairs and irrelevant register scope', async t => {
  const root = await fixture(t, header + row('TD-001'));
  const run = (...args) => {
    const output = spawnSync(process.execPath, [cli, ...args, '--json'], { encoding: 'utf8' });
    return { ...output, data: JSON.parse(output.stdout) };
  };
  for (const command of ['debt score', 'debt stats', 'debt match']) assert.equal(run('schema', command).data.data.effect, 'read');
  assert.equal(run('debt', 'score', 'Low', 'XL').data.data.value, '0.3');
  assert.equal(run('debt', 'score', 'Low').status, 2);
  assert.equal(run('debt', 'score', 'Low', 'S', '--register', 'other.md').status, 2);
  assert.equal(run('debt', 'score', '--project', root).data.data.openRanked, 1);
  assert.equal(run('debt', 'stats', '--project', root, '--today', '2026-12-03').data.data.totals.open, 1);
  assert.equal(run('debt', 'match', '--project', root, '--file', 'src/a.ts').data.data.matches.length, 1);
});
