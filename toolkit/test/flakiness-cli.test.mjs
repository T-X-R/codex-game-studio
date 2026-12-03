import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mkdtemp, writeFile, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('flakiness CLI keeps no-result diagnostics with non-success exit and never invents a named passing test', async t => {
  const root = await mkdtemp(join(tmpdir(), 'studio-flakiness-cli-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await writeFile(join(root, 'project.yaml'), 'project: { name: Result fixture }\n');
  const source = '<testsuite><testcase classname="NoName"/></testsuite>';
  await writeFile(join(root, 'results.xml'), source);
  const cli = fileURLToPath(new URL('../dist/cli.js', import.meta.url));
  const run = (...args) => {
    const output = spawnSync(process.execPath, [cli, ...args, '--json'], { encoding: 'utf8' });
    return { ...output, body: JSON.parse(output.stdout) };
  };
  assert.equal(run('schema', 'flakiness stats').body.data.effect, 'read');
  const observed = run('flakiness', 'stats', 'results.xml', '--project', root, '--runs');
  assert.equal(observed.status, 3, observed.stdout);
  assert.equal(observed.body.status, 'not_assessed');
  assert.equal(observed.body.error.code, 'NO_TEST_RESULTS');
  assert.equal(observed.body.data.counts.filesRead, 1);
  assert.equal(observed.body.data.counts.noId, 1);
  assert.equal(observed.body.data.counts.clean, 0);
  assert.deepEqual(observed.body.data.tests, []);
  assert.equal(observed.body.data.runs[0].noId, 1);
  const missing = run('flakiness', 'stats', 'missing.xml', '--project', root);
  assert.equal(missing.status, 3);
  assert.equal(missing.body.error.code, 'RESULT_FILE_MISSING');
  assert.equal(run('flakiness', 'stats', '--project', root, '--format', 'invented').status, 2);
  assert.equal(await readFile(join(root, 'results.xml'), 'utf8'), source);
});
