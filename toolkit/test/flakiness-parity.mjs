// Opt-in source comparison. Bash/awk are not requirements of the portable core suite.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtemp, mkdir, writeFile, readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { readFlakinessStats } from '../dist/flakiness.js';

const source = fileURLToPath(new URL('../../.claude/scripts/flaky-stats.sh', import.meta.url));
const root = await mkdtemp(join(tmpdir(), 'studio-flakiness-parity-'));
const fixtures = new Map();
const write = async (path, text) => {
  await mkdir(dirname(join(root, path)), { recursive: true });
  await writeFile(join(root, path), text); fixtures.set(path, text);
};
const checks = [];
function legacy(files, options, expectedExit = 0) {
  const args = [source, '--root', root, '--format', options.format ?? 'auto', ...(options.runs ? ['--runs'] : []), ...(options.all ? ['--all'] : []), ...files];
  const run = spawnSync('bash', args, { encoding: 'utf8', env: { ...process.env, LC_ALL: 'C' } });
  assert.equal(run.status, expectedExit, run.stderr);
  return run.stdout.trimEnd().split('\n').map(line => line.split('\t'));
}
async function compare(name, files, options = { runs: true, all: true }, noNamedResults = false) {
  try {
    const old = legacy(files, options, noNamedResults ? 4 : 0), current = await readFlakinessStats(root, files, options);
    assert.equal(current.exitCode, noNamedResults ? 3 : 0);
    if (noNamedResults) assert.match(current.reason, /no recognized named/);
    const single = kind => old.find(row => row[0] === kind);
    assert.deepEqual(single('runs').slice(1).map(Number), [current.counts.runsAnalysed, current.counts.filesRead]);
    for (const [label, value] of [['tests', current.counts.tests], ['clean', current.counts.clean], ['flaky', current.counts.mixedOutcomes], ['always_fail', current.counts.alwaysFail], ['no_result', current.counts.noResult], ['no_id', current.counts.noId]]) {
      assert.equal(Number(single(label)[1]), value, label);
    }
    for (const row of old.filter(row => row[0] === 'tier')) assert.equal(Number(row[2]), current.tiers[row[1]], row[1]);
    assert.deepEqual(old.filter(row => row[0] === 'TEST').map(row => row.slice(1, 10)), current.tests.map(row => [row.id, String(row.countedRuns), String(row.pass), String(row.fail), String(row.skip), row.failPercent === null ? '-' : row.failPercent.toFixed(1), row.pattern, row.mixedOutcomes ? 'yes' : 'no', row.tier]));
    assert.deepEqual(old.filter(row => row[0] === 'RUN').map(row => row.slice(1)), current.runs.map(row => [row.index, row.path, row.format, row.results, row.pass, row.fail, row.skip, row.noId].map(String)));
    assert.deepEqual(old.filter(row => row[0] === 'scan').map(row => row.slice(1)), current.scan.map(row => [row.path, row.present ? 'present' : 'absent']));
    const unknown = new Map();
    for (const row of current.unrecognized) {
      const key = `${row.format}\t${row.value}`;
      unknown.set(key, (unknown.get(key) ?? 0) + row.count);
    }
    assert.deepEqual(old.filter(row => row[0] === 'unrecognised').map(row => [row[1], row[2], Number(row[3])]), [...unknown].map(([key, count]) => [...key.split('\t'), count]));
    assert.equal(single('data_note')[1] !== '-', current.counts.runsAnalysed < 5);
    checks.push({ name, result: 'PASS', files: files.length || 'default', tests: current.counts.tests,
      sourceExit: noNamedResults ? 4 : 0, nativeExit: current.exitCode });
  } catch (error) { checks.push({ name, result: 'FAIL', error: error.message }); }
}

const lists = {};
for (const format of ['junit', 'nunit', 'unreal', 'text']) {
  lists[format] = [];
  for (let i = 0; i < 3; i++) {
    const status = i === 0 ? 'P' : 'F';
    let text;
    if (format === 'junit') text = `<?xml version="1.0"?><testsuite>
<!-- <testcase name="sample"><failure/></testcase> -->
<testcase\n classname='Suite' name="flaky &amp; case">${status === 'F' ? '<failure/>' : ''}</testcase>
<testcase name="clean"/><testcase name="skipped"><skipped/></testcase>
<testcase name="fail-wins"><skipped/><error/></testcase>
<system-out><![CDATA[<testcase name="fake"/>]]></system-out>
</testsuite>\r\n`;
    else if (format === 'nunit') text = `<test-run><test-suite>
<test-case fullname="Suite.flaky" name="short" result="${status === 'P' ? 'Passed' : 'Failed'}"/>
<test-case name="clean" result="Passed"/>
<test-case name="skipped" result="Skipped"/>
<test-case name="inconclusive" result="Inconclusive"/>
<test-case name="unrecognized" result="Warning"/>
</test-suite></test-run>\n`;
    else if (format === 'unreal') text = `Log: Test Completed. Result={${status === 'P' ? 'Success' : 'Fail'}} Name={short} Path={Suite.flaky}
Log: Test Completed. Result={Success} Name={clean}
Log: Test Completed. Result={Cancelled} Path={skipped}
Log: Test Completed. Result={Fail}
`;
    else text = `\x1b[32m2026-12-03T12:00:00Z [${status === 'P' ? 'PASSED' : 'FAILED'}] flaky (0.5s)\x1b[0m
Test passed: clean |\nTest failed: broken\nPASSED 4 FAILED 1\n`;
    const path = `formats/${format}/${i}.${format === 'junit' || format === 'nunit' ? 'xml' : 'log'}`;
    await write(path, text); lists[format].push(path);
  }
  await compare(`${format}-explicit`, lists[format], { format, runs: true, all: true });
  await compare(`${format}-auto`, lists[format]);
}
await compare('mixed-formats-auto', Object.values(lists).flat());
await compare('default-filter-and-no-run-details', lists.junit, {});
await compare('caller-run-order', [...lists.junit].reverse());

const edges = [];
for (let i = 0; i < 101; i++) {
  const rows = [['below', 101], ['at1', 100], ['at5', 20], ['at25', 4], ['high', 3], ['suspected', 2]]
    .filter(([, n]) => i < n).map(([id]) => `<testcase name="${id}">${i === 0 ? '<failure/>' : ''}</testcase>`);
  rows.push(`<testcase name="always"><failure/></testcase>`, '<testcase name="skip"><skipped/></testcase>');
  if (i < 2) rows.push(`<testcase name="sparse">${i ? '<failure/>' : ''}</testcase>`);
  const path = `edges/${String(i).padStart(3, '0')}.xml`;
  await write(path, `<testsuite>${rows.join('')}</testsuite>`); edges.push(path);
}
await compare('exact-thresholds-and-sparse-samples', edges);
await write('reports/deep/z.xml', '<testsuite><testcase name="default.pass"/></testsuite>');
await write('test-results/a.log', 'FAILED default.fail\n');
await write('Saved/Logs/u.log', 'Test Completed. Result={Success} Path={default.unreal}\n');
await write('reports/ignore.md', 'FAILED ignored\n');
await compare('default-discovery', []);
await write('no-results/empty.log', 'No test results yet\n');
await write('no-results/unnamed.log', 'Test Completed. Result={Cancelled}\nTest Completed. Result={Fail}\n');
await compare('no-results-retains-counts-and-run', ['no-results/empty.log'], { runs: true, all: true }, true);
await compare('unnamed-results-retain-no-id-unknown-and-run', ['no-results/empty.log', 'no-results/unnamed.log'], { runs: true, all: true }, true);
for (const [path, text] of fixtures) assert.equal(await readFile(join(root, path), 'utf8'), text, `Source modified: ${path}`);
const report = {
  node: process.version, platform: process.platform, sourceHash: createHash('sha256').update(await readFile(source)).digest('hex'),
  comparisons: checks.length, result: checks.every(row => row.result === 'PASS') ? 'PASS' : 'FAIL', checks,
  intentionalDifferences: [
    'Invalid UTF-8, malformed/truncated XML and DTDs return explicit unassessed errors; no partial testcase PASS',
    'Auto detection ignores comment/CDATA examples including text fallback; format keywords inside examples cannot select a parser',
    'Numeric XML entities decoded; absent testcase name is missing identity even when classname exists',
    'Repeated same status markers on text summary lines are excluded',
    'Root-confined paths and no symlink traversal replace arbitrary external source paths',
    'Duplicate per-file test IDs and identical contents diagnosed; independent-run/code identity never claimed',
    'No files throws; no recognized named results retains observations with source exit4 normalized to native not-assessed exit3',
  ],
  scope: 'Read-only valid-input source comparison; corrected source defects have native regression tests. No live engine, native Skill or cross-platform acceptance claim.',
};
await writeFile(join(root, 'report.json'), JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({ root, ...report }));
if (report.result !== 'PASS') process.exitCode = 1;
