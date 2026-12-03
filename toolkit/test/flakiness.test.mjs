import assert from 'node:assert/strict';
import test from 'node:test';
import { mkdtemp, mkdir, readFile, rm, symlink, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { tmpdir } from 'node:os';
import { readFlakinessStats } from '../dist/flakiness.js';

async function fixture(t) {
  const root = await mkdtemp(join(tmpdir(), 'studio-flakiness-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const write = async (path, text) => { await mkdir(dirname(join(root, path)), { recursive: true }); await writeFile(join(root, path), text); };
  return { root, write };
}
const junit = rows => `<testsuite>${rows.map(([id, result]) => `<testcase name="${id}">${result === 'F' ? '<failure/>' : result === 'S' ? '<skipped/>' : ''}</testcase>`).join('')}</testsuite>`;
const byId = result => new Map(result.tests.map(row => [row.id, row]));

test('JUnit histories preserve source order, source bytes, skips and raw-observation limits', async t => {
  const { root, write } = await fixture(t);
  const paths = ['test-results/z.xml', 'test-results/a.xml', 'test-results/m.xml'];
  const documents = [junit([['flaky', 'P'], ['clean', 'P'], ['skip', 'S']]),
    junit([['flaky', 'F'], ['clean', 'P'], ['skip', 'S']]), junit([['flaky', 'F'], ['clean', 'P'], ['skip', 'S']])];
  await Promise.all(paths.map((path, i) => write(path, documents[i])));
  const result = await readFlakinessStats(root, paths, { runs: true, all: true });
  const rows = byId(result);
  assert.equal(rows.get('flaky').pattern, 'PFF');
  assert.equal(rows.get('flaky').tier, 'high');
  assert.equal(rows.get('flaky').failPercent, 66.6);
  assert.equal(rows.get('skip').countedRuns, 0);
  assert.equal(rows.get('skip').tier, 'no-result');
  assert.equal(rows.get('skip').failPercent, null);
  assert.deepEqual(result.counts, { filesRead: 3, runsAnalysed: 3, tests: 3, clean: 1, mixedOutcomes: 1, alwaysFail: 0, noResult: 1, noId: 0 });
  assert.deepEqual(result.runs.map(row => row.path), paths);
  assert.equal(result.qualityAssessed, false); assert.equal(result.independenceAssessed, false);
  assert.equal(result.exitCode, 0); assert.equal(result.reason, null);
  assert.equal(result.duplicateFiles.length, 1);
  assert.ok(result.warnings.some(item => item.includes('Identical')));
  const filtered = await readFlakinessStats(root, paths);
  assert.deepEqual(filtered.tests.map(row => row.id), ['flaky', 'skip']);
  assert.deepEqual(filtered.runs, []);
  for (let i = 0; i < paths.length; i++) assert.equal(await readFile(join(root, paths[i]), 'utf8'), documents[i]);
});

test('XML parses multiline quoted attributes and entities while ignoring comments and CDATA', async t => {
  const { root, write } = await fixture(t);
  await write('results.xml', `\uFEFF<?xml version="1.0"?>\r\n<testsuite>
<!-- <test-case fullname="wrong format" result="Failed"/> -->
<![CDATA[<testcase name="fake"><failure/></testcase>]]>
<testcase\n classname='Combat &amp; UI'\n name="less &lt; &#x1F600; &#65; &quot;quoted&quot; >">
<system-out><![CDATA[<error/>]]></system-out></testcase>
<testcase name='skipped'><skipped/></testcase>
<testcase name='failure-wins'><skipped/><error/></testcase>
<testcase classname="NoName"/>
</testsuite>`);
  const result = await readFlakinessStats(root, ['results.xml'], { all: true, runs: true });
  assert.equal(result.runs[0].format, 'junit');
  const rows = byId(result);
  assert.equal(rows.get('Combat & UI.less < 😀 A "quoted" >').pattern, 'P');
  assert.equal(rows.get('skipped').pattern, 'S');
  assert.equal(rows.get('failure-wins').pattern, 'F');
  assert.equal(result.counts.tests, 3); assert.equal(result.counts.noId, 1);
});

test('NUnit fullname, pass/fail-only history and unknown outcomes remain distinct', async t => {
  const { root, write } = await fixture(t);
  await write('nunit.xml', `<test-run>
<test-case name="short" fullname="Suite.Full" result="Passed"/>
<test-case name="failed" result="Failed"/>
<test-case name="inc" result="Inconclusive"/>
<test-case name="skip" result="Skipped"/>
<test-case name="unknown" result="Warning"/>
<test-case name="missing"/>
<test-case result="Passed"/>
</test-run>`);
  const result = await readFlakinessStats(root, ['nunit.xml'], { all: true, runs: true });
  assert.equal(result.runs[0].format, 'nunit');
  assert.deepEqual([result.runs[0].pass, result.runs[0].fail, result.runs[0].skip, result.runs[0].noId], [1, 1, 4, 1]);
  assert.equal(byId(result).get('Suite.Full').pattern, 'P');
  assert.equal(byId(result).get('failed').tier, 'always-fail');
  assert.deepEqual(result.unrecognized.map(row => [row.value, row.count]), [['Warning', 1], ['(none)', 1]]);
});

test('auto mode cannot promote XML comment or CDATA examples into plain text results', async t => {
  const { root, write } = await fixture(t);
  for (const content of ['<!-- PASSED fake -->', '<![CDATA[FAILED fake]]>', '<!-- PASSED unfinished', '<report><!-- PASSED fake --></report>']) {
    await write('examples.xml', content);
    const observation = await readFlakinessStats(root, ['examples.xml']);
    assert.equal(observation.exitCode, 3);
    assert.equal(observation.counts.tests, 0);
    assert.equal(observation.counts.clean, 0);
  }
  await write('mixed.log', '<!-- FAILED example -->\nPASSED real\n<![CDATA[PASSED sample]]>');
  const result = await readFlakinessStats(root, ['mixed.log'], { all: true });
  assert.deepEqual(result.tests.map(row => [row.id, row.pattern]), [['real', 'P']]);
  await write('plain.log', '<test_name> PASSED');
  assert.equal((await readFlakinessStats(root, ['plain.log'], { all: true })).counts.tests, 1);
});

test('Unreal prefers Path, falls back to Name and counts unknown and unnamed outcomes', async t => {
  const { root, write } = await fixture(t);
  await write('unreal.log', [
    'Log: Test Completed. Result={Success} Name={short} Path={Game.Suite}',
    'Log: Test Completed. Result={Fail} Name={fallback}',
    'Log: Test Completed. Result={Cancelled} Path={cancelled}',
    'Log: Test Completed. Result={Fail}',
  ].join('\r\n'));
  const result = await readFlakinessStats(root, ['unreal.log'], { all: true, runs: true });
  assert.equal(result.runs[0].format, 'unreal');
  assert.deepEqual(result.tests.map(row => [row.id, row.pattern]), [['fallback', 'F'], ['Game.Suite', 'P'], ['cancelled', 'S']]);
  assert.equal(result.counts.noId, 1);
  assert.deepEqual(result.unrecognized, [{ path: 'unreal.log', format: 'unreal', value: 'Cancelled', count: 1 }]);
});

test('text IDs discard formatting, timing and timestamp; summary lines do not invent tests', async t => {
  const { root, write } = await fixture(t);
  await write('text.log', [
    '\x1b[32m2026-12-03T10:00:00Z [PASSED] inventory_roundtrip (0.5s)\x1b[0m',
    '2026-12-03 10:00:01 [FAILED] inventory_roundtrip 12ms',
    'Test passed: Unity.Store |',
    'Test failed: Unity.Load',
    'PASSED 4 FAILED 1',
    'PASSED one PASSED two',
    'NOT_PASSED named',
  ].join('\n'));
  const result = await readFlakinessStats(root, ['text.log'], { all: true });
  assert.equal(result.counts.tests, 3);
  assert.equal(byId(result).get('inventory_roundtrip').pattern, 'PF');
  assert.equal(byId(result).get('inventory_roundtrip').tier, 'suspected');
  assert.equal(byId(result).get('Unity.Store').pattern, 'P');
  assert.equal(byId(result).get('Unity.Load').pattern, 'F');
  assert.deepEqual(result.duplicates, [{ path: 'text.log', id: 'inventory_roundtrip', occurrences: 2 }]);
  assert.ok(result.warnings.some(item => item.includes('independent runs')));
});

test('exact rate edges, sparse per-test samples and skipped outcomes control tiers', async t => {
  const { root, write } = await fixture(t);
  const paths = [];
  for (let i = 0; i < 101; i++) {
    const rows = [['below', i === 0 ? 'F' : 'P'], ['skipped-sample', i === 0 ? 'P' : i === 1 ? 'F' : 'S']];
    for (const [id, count] of [['at25', 4], ['at5', 20], ['at1', 100]]) if (i < count) rows.push([id, i === 0 ? 'F' : 'P']);
    if (i < 3) rows.push(['high', i < 2 ? 'F' : 'P'], ['always', 'F']);
    if (i < 2) rows.push(['sparse', i === 0 ? 'F' : 'P']);
    const path = `test-results/${String(i).padStart(3, '0')}.xml`;
    paths.push(path); await write(path, junit(rows));
  }
  const result = await readFlakinessStats(root, paths, { all: true });
  const rows = byId(result);
  for (const [id, tier, percent] of [['at25', 'moderate', 25], ['at5', 'moderate', 5], ['at1', 'low', 1], ['below', 'below-low', 0.9], ['high', 'high', 66.6], ['always', 'always-fail', 100], ['sparse', 'suspected', 50], ['skipped-sample', 'suspected', 50]]) {
    assert.equal(rows.get(id).tier, tier, id); assert.equal(rows.get(id).failPercent, percent, id);
  }
  assert.equal(rows.get('skipped-sample').countedRuns, 2);
  assert.equal(rows.get('skipped-sample').skip, 99);
  assert.equal(result.counts.runsAnalysed, 101);
});

test('repeated occurrences and copied artifacts are exposed without claiming independent run confirmation', async t => {
  const { root, write } = await fixture(t);
  const content = junit([['retries', 'P'], ['retries', 'F'], ['retries', 'F']]);
  await write('one.xml', content); await write('copy.xml', content);
  const result = await readFlakinessStats(root, ['one.xml', 'copy.xml'], { all: true, runs: true });
  assert.equal(result.counts.filesRead, 2); assert.equal(result.tests[0].countedRuns, 6);
  assert.equal(result.tests[0].tier, 'high'); // raw threshold observation, never a confirmation verdict
  assert.equal(result.independenceAssessed, false);
  assert.deepEqual(result.duplicates, [{ path: 'one.xml', id: 'retries', occurrences: 3 }, { path: 'copy.xml', id: 'retries', occurrences: 3 }]);
  assert.deepEqual(result.duplicateFiles, [{ path: 'copy.xml', sameContentAs: 'one.xml' }]);
});

test('default discovery is recursive, sorted, restricted to result extensions and reports absent locations', async t => {
  const { root, write } = await fixture(t);
  await write('test-results/z.xml', junit([['z', 'P']]));
  await write('reports/deep/a.txt', 'PASSED a');
  await write('reports/readme.md', 'FAILED fake');
  await write('.github/ci.yaml', 'FAILED yaml');
  const result = await readFlakinessStats(root, [], { runs: true, all: true });
  assert.deepEqual(result.runs.map(row => row.path), ['reports/deep/a.txt', 'test-results/z.xml']);
  assert.deepEqual(result.scan, [{ path: 'test-results', present: true }, { path: 'reports', present: true }, { path: 'Saved/Logs', present: false }]);
  assert.equal(result.counts.tests, 2);
});

test('malformed XML never accepts a partial test as PASS or a partial file as clean', async t => {
  const { root, write } = await fixture(t);
  const documents = [
    '<testsuite><testcase name="truncated">',
    '<testsuite><testcase name="closed"/></wrong>',
    '<testsuite><testcase name="closed"/>',
    '<testsuite><testcase name="bad></testcase></testsuite>',
    '<testsuite><testcase name="a" name="b"/></testsuite>',
    '<testsuite><testcase name="&unknown;"/></testsuite>',
    '<testsuite><testcase name="control">\u0000</testcase></testsuite>',
    '<testsuite><!-- unterminated',
    '<testsuite><![CDATA[unterminated',
    '<testsuite><testcase name="nested"><testcase name="inner"/></testcase></testsuite>',
    '<!DOCTYPE testsuite SYSTEM "https://example.invalid/test.dtd"><testsuite><testcase name="x"/></testsuite>',
    '<test-run><test-case name="early" result="Passed"/>',
  ];
  for (const document of documents) {
    await write('broken.xml', document);
    await assert.rejects(readFlakinessStats(root, ['broken.xml'], { format: document.startsWith('<test-run') ? 'nunit' : 'junit' }), { code: 'INVALID_RESULT_FILE' }, document);
  }
});

test('empty, missing, unreadable-format and unnamed-only inputs remain non-clean outcomes', async t => {
  const { root, write } = await fixture(t);
  await assert.rejects(readFlakinessStats(root), { code: 'NO_RESULT_FILES' });
  await assert.rejects(readFlakinessStats(root, ['absent.xml']), { code: 'RESULT_FILE_MISSING' });
  await write('empty.log', 'No test results yet');
  const empty = await readFlakinessStats(root, ['empty.log'], { runs: true });
  assert.equal(empty.exitCode, 3); assert.match(empty.reason, /no recognized named/);
  assert.equal(empty.counts.filesRead, 1); assert.equal(empty.counts.runsAnalysed, 0);
  assert.equal(empty.counts.clean, 0); assert.deepEqual(empty.tests, []);
  assert.deepEqual(empty.runs, [{ index: 1, path: 'empty.log', format: 'text', results: 0, pass: 0, fail: 0, skip: 0, noId: 0 }]);
  await write('unnamed.xml', '<testsuite><testcase classname="ClassOnly"/></testsuite>');
  const unnamed = await readFlakinessStats(root, ['unnamed.xml'], { runs: true });
  assert.equal(unnamed.exitCode, 3); assert.equal(unnamed.counts.noId, 1);
  assert.equal(unnamed.runs[0].noId, 1); assert.equal(unnamed.counts.clean, 0);
  await write('unknown.log', 'Test Completed. Result={Cancelled}\nTest Completed. Result={Fail}\n');
  const unknown = await readFlakinessStats(root, ['empty.log', 'unknown.log'], { runs: true });
  assert.equal(unknown.exitCode, 3); assert.equal(unknown.counts.filesRead, 2);
  assert.equal(unknown.counts.noId, 2); assert.equal(unknown.counts.tests, 0);
  assert.equal(unknown.runs[1].noId, 2); assert.equal(unknown.runs[1].results, 0);
  assert.deepEqual(unknown.unrecognized, [{ path: 'unknown.log', format: 'unreal', value: 'Cancelled', count: 1 }]);
  await write('invalid.xml', Buffer.from([0xff, 0xfe]));
  await assert.rejects(readFlakinessStats(root, ['invalid.xml']), { code: 'INVALID_RESULT_FILE' });
  await assert.rejects(readFlakinessStats(root, ['empty.log'], { format: 'unknown' }), { code: 'INVALID_ARGUMENT' });
  await assert.rejects(readFlakinessStats(root, ['']), { code: 'UNSAFE_PATH' });
});

test('explicit and discovered result paths cannot escape the project or traverse symlinks', async t => {
  const { root, write } = await fixture(t);
  await write('reports/pass.xml', junit([['safe', 'P']]));
  await assert.rejects(readFlakinessStats(root, ['../outside.xml']), { code: 'UNSAFE_PATH' });
  await assert.rejects(readFlakinessStats(root, [join(root, 'reports/pass.xml')]), { code: 'UNSAFE_PATH' });
  await symlink(join(root, 'reports'), join(root, 'linked'), process.platform === 'win32' ? 'junction' : 'dir');
  await assert.rejects(readFlakinessStats(root, ['linked/pass.xml']), { code: 'UNSAFE_PATH' });
  await symlink(join(root, 'reports/pass.xml'), join(root, 'reports/link.xml'), 'file');
  await assert.rejects(readFlakinessStats(root), { code: 'UNSAFE_PATH' });
});
