import assert from 'node:assert/strict';
import { test } from 'node:test';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const cli = fileURLToPath(new URL('../dist/cli.js', import.meta.url));
test('existing check surface advertises marker observations and repeatable exclusions', () => {
  const result = spawnSync(process.execPath, [cli, 'schema', 'check', '--json'], { encoding: 'utf8' });
  assert.equal(result.status, 0, result.stdout);
  const schema = JSON.parse(result.stdout).data;
  assert.equal(schema.effect, 'read');
  assert.equal(schema.options.exclude.multiple, true);
});

import { mkdtemp, mkdir, writeFile, readFile, rm, realpath, symlink } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { readCodeMarkers } from '../dist/code-markers.js';
async function fixture(t, config = 'engine:\n  name: Web\n') {
  const root = await realpath(await mkdtemp(join(tmpdir(), 'studio-markers 空间 ')));
  t.after(() => rm(root, { recursive: true, force: true }));
  const write = async (path, text) => { await mkdir(dirname(join(root, path)), { recursive: true }); await writeFile(join(root, path), text); };
  await write('project.yaml', config);
  const run = (...args) => {
    const result = spawnSync(process.execPath, [cli, 'check', '--project', root, ...args, '--json'], { cwd: tmpdir(), encoding: 'utf8' });
    return { ...result, body: JSON.parse(result.stdout) };
  };
  return { root, write, run };
}

test('all source extensions retain per-line markers, language call precedence, placeholders and file denominators', async t => {
  const { root, write } = await fixture(t);
  const languages = {
    gd: ['object.print("ignored"); prints("yes")', 'prints'], cs: ['print("first"); Debug.LogWarning("yes")', 'Debug.LogWarning'],
    cpp: ['printf("first"); UE_LOG(LogTemp, Warning, "yes")', 'UE_LOG'], cc: ['AddOnScreenDebugMessage("yes")', 'AddOnScreenDebugMessage'],
    c: ['printf("yes")', 'printf'], h: ['UE_LOG(LogTemp, Log, "yes")', 'UE_LOG'], hpp: ['printf("yes")', 'printf'],
    rs: ['eprintln!("yes")', 'eprintln!'], py: ['myprint("ignored"); print("yes")', 'print'],
    js: ['debugger; console.debug("yes")', 'console.debug'], ts: ['console.log("yes")', 'console.log'], lua: ['print("yes")', 'print'],
    java: ['println("first"); System.out.println("yes")', 'System.out.println'], kt: ['println("yes")', 'println'],
  };
  for (const [extension, [call]] of Object.entries(languages)) await write(`code/file.${extension}`, `TODO TODO_FIXME FIXME HACK TODO\r\n${call}\r\nPLACEHOLDER temp_next wip_name`);
  await write('code/empty.gd', ''); await write('code/ignored.JS', 'TODO'); await write('code/scene.tscn', 'TODO');
  const result = await readCodeMarkers(root, { paths: ['code'], long: 2 });
  assert.equal(result.qualityAssessed, false); assert.equal(result.assessed, true);
  assert.deepEqual(result.counts, { scannedFiles: 15, scannedLines: 42, todo: 28, fixme: 14, hack: 14, debug: 14, placeholder: 14, longFiles: 14 });
  for (const [extension, [, call]] of Object.entries(languages)) {
    assert.equal(result.observations.find(row => row.path === `code/file.${extension}` && row.kind === 'DEBUG').value, call);
  }
  assert.ok(result.observations.filter(row => row.kind === 'PLACEHOLDER').every(row => row.value === 'placeholder'));
  assert.equal(await readFile(join(root, 'code/empty.gd'), 'utf8'), '');
});

test('repeatable exclusions compose; ordinary repeated options keep last-value behavior', async t => {
  const { root, write, run } = await fixture(t);
  await write('code/a.ts', 'TODO\n'); await write('code/b.ts', 'FIXME\n'); await write('code/nested/c.ts', 'HACK\n');
  const result = run('code', '--kind', 'markers', '--exclude', 'code/a.*', '--exclude', 'code/b.*', '--long', '0', '--long', '99');
  assert.equal(result.status, 0, result.stdout);
  assert.deepEqual(result.body.data.files, ['code/nested/c.ts']);
  assert.deepEqual(result.body.data.exclude, ['code/a.*', 'code/b.*']);
  assert.equal(result.body.data.longThreshold, 99); assert.equal(result.body.data.counts.longFiles, 0);
  assert.equal((await readCodeMarkers(root, { paths: ['code'], exclude: ['code/*'] })).counts.scannedFiles, 0);
  await write('code/café.ts', 'TODO');
  const bytes = await readCodeMarkers(root, { paths: ['code'], exclude: ['code/caf?.ts', 'code/[ab].ts'] });
  assert.deepEqual(bytes.files, ['code/café.ts', 'code/nested/c.ts']); // ? means one byte, matching the source's C locale.
});

test('POSIX character classes in exclusion brackets preserve C-locale source matching', async t => {
  const { root, write } = await fixture(t);
  for (const name of ['1', 'a', 'B', 'é']) await write(`code/${name}.ts`, '// TODO\n');
  assert.deepEqual((await readCodeMarkers(root, { paths: ['code'], exclude: ['code/[[:digit:]].ts'] })).files,
    ['code/B.ts', 'code/a.ts', 'code/é.ts']);
  assert.deepEqual((await readCodeMarkers(root, { paths: ['code'], exclude: ['code/[a[:digit:]].ts'] })).files,
    ['code/B.ts', 'code/é.ts']);
  assert.deepEqual((await readCodeMarkers(root, { paths: ['code'], exclude: ['code/[[:alnum:]].ts'] })).files,
    ['code/é.ts']);
  await assert.rejects(readCodeMarkers(root, { paths: ['code'], exclude: ['code/[[:unknown:]].ts'] }), { code: 'INVALID_ARGUMENT' });
});

test('other check kinds retain positional and option restrictions', async t => {
  const { run } = await fixture(t);
  for (const kind of ['prototype', 'gdd', 'adr-deps', 'content', 'artifacts']) {
    assert.equal(run('one', 'two', '--kind', kind).status, 2, kind);
    assert.equal(run('--kind', kind, '--long', '2').status, 2, kind);
    assert.equal(run('--kind', kind, '--exclude', 'ignored/*').status, 2, kind);
  }
  assert.equal(run('--kind', 'markers', '--phase', 'concept').status, 2);
  const unrelated = spawnSync(process.execPath, [cli, 'version', '--exclude', 'ignored/*', '--json'], { encoding: 'utf8' });
  assert.equal(unrelated.status, 2);
});

test('default flat code roots prune framework directories; explicit scopes remain deliberate', async t => {
  const { root, write, run } = await fixture(t, 'engine:\n  name: Web\n  code_root: .\n');
  await write('main.ts', 'TODO\n'); await write('game/nested.ts', 'HACK\n');
  for (const folder of ['.claude', '.codex', '.agents', '.game-studio', '.git', 'toolkit', 'studio', 'production', 'design', 'docs', 'tests', 'studio-tests', 'prototypes', 'tools', 'node_modules', 'dist']) await write(`${folder}/ignore.ts`, 'FIXME\n');
  const result = run('--kind', 'markers');
  assert.equal(result.status, 0, result.stdout); assert.deepEqual(result.body.data.files, ['game/nested.ts', 'main.ts']);
  const explicit = await readCodeMarkers(root, { paths: ['.', './game', join(root, 'game')] });
  assert.equal(explicit.counts.scannedFiles, 18); assert.ok(explicit.files.includes('docs/ignore.ts'));
});

test('unknown or invalid code roots remain unassessed; known missing roots and explicit empty scopes report zero', async t => {
  const { root, write, run } = await fixture(t, '{}\n');
  let result = run('--kind', 'markers');
  assert.equal(result.status, 3); assert.equal(result.body.status, 'not_assessed'); assert.equal(result.body.data.counts.scannedFiles, 0);
  await write('src/main.ts', 'TODO'); await write('Assets/main.cs', 'TODO');
  result = run('--kind', 'markers'); assert.equal(result.status, 3); assert.match(result.body.data.reason, /Multiple/);
  await write('project.yaml', 'engine:\n  name: Web\n  code_root: ../outside\n');
  result = run('--kind', 'markers'); assert.equal(result.status, 3); assert.equal(result.body.data.codeRoot.state, 'invalid');
  assert.equal(run('src', '--kind', 'markers').status, 0);
  const missing = await readCodeMarkers(root, { paths: ['absent'] });
  assert.equal(missing.assessed, true); assert.equal(missing.counts.scannedFiles, 0); assert.deepEqual(missing.missingPaths, ['absent']);
  const known = await fixture(t, 'engine:\n  name: Godot\n');
  const empty = await readCodeMarkers(known.root);
  assert.equal(empty.assessed, true); assert.equal(empty.codeRoot.state, 'missing'); assert.equal(empty.counts.scannedFiles, 0);
});

test('invalid thresholds, patterns and unsafe paths fail explicitly and source files remain untouched', async t => {
  const { root, write } = await fixture(t);
  await write('src/test.gd', 'TODO\nprint("yes")\n');
  for (const long of ['', -1, '1.5', 'many', '9007199254740992']) await assert.rejects(readCodeMarkers(root, { paths: ['src'], long }), { code: 'INVALID_ARGUMENT' });
  await assert.rejects(readCodeMarkers(root, { paths: ['src'], exclude: ['['] }), { code: 'INVALID_ARGUMENT' });
  await assert.rejects(readCodeMarkers(root, { paths: ['../outside'] }), { code: 'UNSAFE_PATH' });
  await assert.rejects(readCodeMarkers(root, { paths: [''] }), { code: 'INVALID_ARGUMENT' });
  await symlink(join(root, 'src'), join(root, 'linked'), process.platform === 'win32' ? 'junction' : 'dir');
  await assert.rejects(readCodeMarkers(root, { paths: ['linked'] }), { code: 'UNSAFE_PATH' });
  assert.equal(await readFile(join(root, 'src/test.gd'), 'utf8'), 'TODO\nprint("yes")\n');
});
