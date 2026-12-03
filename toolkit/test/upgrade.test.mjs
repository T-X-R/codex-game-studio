import assert from 'node:assert/strict';
import { test } from 'node:test';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const cli = fileURLToPath(new URL('../dist/cli.js', import.meta.url));

test('upgrade is an explicit bootstrap command with local archive and preview options', () => {
  const result = spawnSync(process.execPath, [cli, 'schema', 'upgrade', '--json'], { encoding: 'utf8' });
  assert.equal(result.status, 0, result.stdout);
  const data = JSON.parse(result.stdout).data;
  assert.equal(data.effect, 'process');
  for (const key of ['to', 'archive', 'offline', 'dry-run', 'project']) assert.ok(data.options[key], key);
});

import { mkdtemp, mkdir, writeFile, readFile, readdir, rm, stat, realpath } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { promisify } from 'node:util';
import { execFile } from 'node:child_process';
import { prepareUpgrade, stageUpgrade, upgradeProject } from '../dist/upgrade.js';
import { applyInstall, planInstall, planDetach, recoverInstall } from '../dist/install.js';
import { inspectRuntime, restoreRuntime, npmPath } from '../dist/runtime.js';
import { planAttach } from '../dist/attach.js';
import { metadata } from '../dist/metadata.js';
import { compareVersions, readUpgradeArchive } from '../dist/upgrade-archive.js';
const exec = promisify(execFile);
const targetVersion = '0.2.0';
const skill = '.agents/skills/game-studio-kept/SKILL.md';
const role = '.codex/agents/game-studio-kept.toml';
const removed = '.agents/skills/game-studio-retired/SKILL.md';
const added = '.agents/skills/game-studio-added/SKILL.md';
const resource = fileURLToPath(new URL('../resources/studio/codex/', import.meta.url));

async function workspace(t) {
  const root = await realpath(await mkdtemp(join(tmpdir(), 'game-studio-upgrade 空间 ')));
  t.after(() => rm(root, { recursive: true, force: true }));
  return root;
}
async function write(root, path, content) {
  await mkdir(dirname(join(root, path)), { recursive: true });
  await writeFile(join(root, path), content);
}
async function snapshot(root) {
  const files = {};
  async function visit(path = '') {
    for (const entry of await readdir(join(root, path), { withFileTypes: true })) {
      const child = path ? `${path}/${entry.name}` : entry.name;
      if (entry.isDirectory()) await visit(child);
      else if (entry.isFile()) files[child] = (await readFile(join(root, child))).toString('base64');
    }
  }
  await visit(); return files;
}
async function installed(t) {
  const root = await workspace(t);
  await write(root, 'project.yaml', 'schema_version: 1\nengine:\n  name: Web\n');
  await write(root, 'game.js', 'user game');
  await write(root, 'AGENTS.md', 'user instructions\n');
  await write(root, '.gitignore', 'secret.txt\n');
  await applyInstall(await planInstall(root, {
    '.game-studio/package.json': JSON.stringify({ name: 'game-studio-project-runtime', private: true, dependencies: { [metadata.name]: metadata.version } }, null, 2) + '\n',
    '.game-studio/run.cjs': `const {pathToFileURL}=require('node:url'); const path=require('node:path'); import(pathToFileURL(path.join(__dirname,'node_modules/${metadata.name}/dist/cli.js')).href);\n`,
    [skill]: 'old skill', [role]: 'old role', [removed]: 'old removed skill',
    'AGENTS.md': 'user instructions\n<!-- game-studio:start -->\nold guide\n<!-- game-studio:end -->\n',
    '.gitignore': 'secret.txt\n# game-studio:start\nold ignore\n# game-studio:end\n',
  }, metadata.version, { 'AGENTS.md': 'user instructions\n', '.gitignore': 'secret.txt\n' }));
  await write(root, `.game-studio/node_modules/${metadata.name}/package.json`, JSON.stringify({ name: metadata.name, version: metadata.version, type: 'module' }));
  await write(root, `.game-studio/node_modules/${metadata.name}/dist/cli.js`, `console.log(JSON.stringify({version:${JSON.stringify(metadata.version)}}));`);
  return root;
}
async function archive(t, overrides = {}) {
  const root = await workspace(t);
  const pkg = join(root, 'package');
  const { brokenEntrypoint, ...packageOverrides } = overrides;
  const packageValue = { name: metadata.name, version: targetVersion, private: true, type: 'module',
    gameStudio: { installationSchema: 1 }, engines: { node: '>=24 <27' },
    scripts: { postinstall: "node -e \"require('node:fs').writeFileSync('unexpected-postinstall','bad')\"" }, ...packageOverrides };
  await write(pkg, 'package.json', JSON.stringify(packageValue));
  await write(pkg, 'dist/cli.js', brokenEntrypoint ? 'throw new Error(\"broken runtime\");' :
    `console.log(${JSON.stringify(JSON.stringify({ schemaVersion: 1, command: 'version', status: 'ok',
      data: { name: metadata.name, version: packageValue.version }, version: packageValue.version }))});`);
  await write(pkg, `resources/${skill}`, 'new skill');
  await write(pkg, `resources/${added}`, 'added skill');
  await write(pkg, `resources/${role}`, 'new role');
  for (const name of ['run.cjs.template', 'AGENTS.md.template', 'gitignore.template']) {
    await write(pkg, `resources/studio/codex/${name}`, await readFile(join(resource, name)));
  }
  const result = await exec(process.execPath, [await npmPath(), 'pack', '--json', '--ignore-scripts', '--pack-destination', root], { cwd: pkg });
  return join(root, JSON.parse(result.stdout)[0].filename);
}
function invoke(root, args = ['version']) {
  const result = spawnSync(process.execPath, [join(root, '.game-studio/run.cjs'), ...args], { encoding: 'utf8' });
  return { ...result, body: JSON.parse(result.stdout) };
}

test('exact version validation rejects downgrades, ranges and unsupported archive schema without writes', async t => {
  assert.equal(compareVersions('1.0.0-beta.10', '1.0.0-beta.2'), 1);
  assert.equal(compareVersions('1.0.0', '1.0.0-rc.1'), 1);
  for (const value of ['latest', '^1.0.0', '01.0.0', '1.0.0-01']) assert.throws(() => compareVersions(value, '1.0.0'), { code: 'INVALID_ARGUMENT' });
  const root = await installed(t), before = await snapshot(root);
  const good = await archive(t);
  await assert.rejects(prepareUpgrade(root, '0.0.1', good), { code: 'UNSUPPORTED_MIGRATION' });
  await assert.rejects(prepareUpgrade(root, '0.3.0', good), { code: 'INVALID_ARCHIVE' });
  const unsupported = await archive(t, { gameStudio: { installationSchema: 2 } });
  await assert.rejects(prepareUpgrade(root, targetVersion, unsupported), { code: 'INVALID_ARCHIVE' });
  assert.deepEqual(await snapshot(root), before);
});

test('dry-run previews complete managed changes without writing or staging', async t => {
  const root = await installed(t), source = await archive(t), before = await snapshot(root);
  const result = await upgradeProject(root, targetVersion, source, true, true);
  assert.equal(result.dryRun, true);
  assert.equal(result.preparation.network, false);
  assert.ok(result.changes.some(change => change.path === '.game-studio/runtime.json'));
  assert.ok(result.changes.some(change => change.path === removed && change.action === 'restore-or-remove'));
  assert.deepEqual(await snapshot(root), before);
  assert.equal(invoke(root).body.version, metadata.version);
});

test('real npm staging upgrades all owned content together, ignores scripts and reruns idempotently', async t => {
  const root = await installed(t), source = await archive(t);
  const before = await snapshot(root);
  const result = await upgradeProject(root, targetVersion, source, false, true);
  const state = await inspectRuntime(root);
  assert.equal(state.state, 'ready'); assert.equal(state.expectedVersion, targetVersion);
  assert.ok(state.entry.startsWith(join(root, result.runtimeDirectory)));
  assert.equal(invoke(root).body.version, targetVersion);
  assert.equal(await readFile(join(root, skill), 'utf8'), 'new skill');
  assert.equal(await readFile(join(root, role), 'utf8'), 'new role');
  assert.equal(await readFile(join(root, added), 'utf8'), 'added skill');
  const doctor = spawnSync(process.execPath, [cli, 'doctor', '--project', root, '--json'], { encoding: 'utf8' });
  assert.equal(doctor.status, 0, doctor.stdout);
  assert.equal(JSON.parse(doctor.stdout).data.runtime.runtimeRoot, state.runtimeRoot);
  await assert.rejects(stat(join(root, removed)), { code: 'ENOENT' });
  assert.equal(await readFile(join(root, 'game.js'), 'utf8'), 'user game');
  assert.ok((await readFile(join(root, 'AGENTS.md'), 'utf8')).startsWith('user instructions\n'));
  assert.equal((await readFile(join(root, `.game-studio/node_modules/${metadata.name}/dist/cli.js`))).toString('base64'), before[`.game-studio/node_modules/${metadata.name}/dist/cli.js`]);
  await assert.rejects(stat(join(state.runtimeRoot, `node_modules/${metadata.name}/unexpected-postinstall`)), { code: 'ENOENT' });
  const lock = JSON.parse(await readFile(join(state.runtimeRoot, 'package-lock.json'), 'utf8'));
  assert.equal(lock.packages[''].dependencies[metadata.name], targetVersion);
  assert.equal(lock.packages[`node_modules/${metadata.name}`].resolved, 'file:runtime.tgz');
  const upgraded = await snapshot(root);
  const again = await upgradeProject(root, targetVersion, source, false, true);
  assert.deepEqual(again.changes, []); assert.equal(again.preparation, null);
  assert.deepEqual(await snapshot(root), upgraded);
});

test('edited owned, removed-owned and unrelated conflicting paths stop before staging', async t => {
  const source = await archive(t);
  for (const path of [skill, removed, 'AGENTS.md', added]) {
    const root = await installed(t);
    await write(root, path, 'user modification');
    const before = await snapshot(root);
    await assert.rejects(upgradeProject(root, targetVersion, source, false, true), { code: 'FILE_CONFLICT' });
    assert.deepEqual(await snapshot(root), before);
  }
  const root = await installed(t);
  await write(root, '.game-studio/runtime.json', '{}');
  const before = await snapshot(root);
  await assert.rejects(upgradeProject(root, targetVersion, source, false, true), { code: 'INVALID_INSTALLATION' });
  assert.deepEqual(await snapshot(root), before);
});

test('stage dependency or CLI failure leaves the old runtime and managed files untouched', async t => {
  const root = await installed(t), before = await snapshot(root);
  for (const failure of [{ dependencies: { 'upgrade-fixture-missing': 'file:absent-dependency.tgz' } }, { brokenEntrypoint: true }]) {
    const broken = await archive(t, failure);
    await assert.rejects(upgradeProject(root, targetVersion, broken, false, true), { code: 'UPGRADE_STAGE_FAILED' });
  }
  assert.deepEqual(await snapshot(root), before);
  assert.equal(invoke(root).body.version, metadata.version);
  assert.deepEqual(await readdir(join(root, '.game-studio/runtimes')), []);
});

test('interrupted activation blocks calls, recovers before-images and leaves the staged runtime retained', async t => {
  const root = await installed(t), before = await snapshot(root), source = await archive(t);
  const prepared = await prepareUpgrade(root, targetVersion, source, true);
  await stageUpgrade(prepared);
  await write(root, '.game-studio/transaction.json', JSON.stringify(prepared.plan));
  const throughPin = prepared.plan.changes.findIndex(change => change.path === '.game-studio/package.json');
  for (const change of prepared.plan.changes.slice(0, throughPin + 1)) await write(root, change.path, change.after);
  assert.equal((await inspectRuntime(root)).state, 'installing');
  const blocked = invoke(root);
  assert.equal(blocked.status, 4); assert.equal(blocked.body.error.code, 'INSTALL_LOCKED');
  await assert.rejects(restoreRuntime(root, undefined, false, true), { code: 'INSTALL_LOCKED' });
  await recoverInstall(root);
  const after = await snapshot(root);
  for (const [path, bytes] of Object.entries(before)) assert.equal(after[path], bytes, path);
  assert.equal(invoke(root).body.version, metadata.version);
  assert.ok(await stat(join(root, prepared.relativeRoot, 'package-lock.json')));
  await assert.rejects(stat(join(root, '.game-studio/runtime.json')), { code: 'ENOENT' });
});

test('restore repairs the active generation only; attach cannot downgrade and detach preserves runtime/game data', async t => {
  const root = await installed(t), source = await archive(t);
  const result = await upgradeProject(root, targetVersion, source, false, true);
  const state = await inspectRuntime(root);
  const legacy = await readFile(join(root, `.game-studio/node_modules/${metadata.name}/dist/cli.js`));
  await rm(join(state.runtimeRoot, 'node_modules'), { recursive: true });
  assert.equal((await inspectRuntime(root)).state, 'missing');
  await restoreRuntime(root, undefined, false, true);
  assert.equal(invoke(root).body.version, targetVersion);
  assert.deepEqual(await readFile(join(root, `.game-studio/node_modules/${metadata.name}/dist/cli.js`)), legacy);
  await assert.rejects(planAttach(root), { code: 'UNSUPPORTED_MIGRATION' });
  await applyInstall(await planDetach(root));
  assert.equal(await readFile(join(root, 'AGENTS.md'), 'utf8'), 'user instructions\n');
  assert.equal(await readFile(join(root, 'game.js'), 'utf8'), 'user game');
  assert.ok(await stat(join(root, result.runtimeDirectory, 'runtime.tgz')));
  assert.ok(await stat(join(root, result.runtimeDirectory, 'package-lock.json')));
  assert.equal((await inspectRuntime(root)).state, 'unattached');
});

import { gzipSync } from 'node:zlib';
function tarEntry(name, content = '', type = '0') {
  const bytes = Buffer.from(content), header = Buffer.alloc(512);
  header.write(name); header.write(bytes.length.toString(8).padStart(11, '0'), 124);
  header.write(type, 156); header.fill(32, 148, 156);
  header.write([...header].reduce((sum, byte) => sum + byte, 0).toString(8).padStart(6, '0') + '\0 ', 148);
  return Buffer.concat([header, bytes, Buffer.alloc((512 - bytes.length % 512) % 512)]);
}
function tarArchive(entries) { return gzipSync(Buffer.concat([...entries, Buffer.alloc(1024)])); }
function paxRecord(key, value) {
  const tail = ` ${key}=${value}\n`;
  let size = Buffer.byteLength(tail) + 1;
  while (size !== Buffer.byteLength(String(size) + tail)) size = Buffer.byteLength(String(size) + tail);
  return String(size) + tail;
}

test('archive reader accepts npm extended paths and rejects malformed or unsafe payloads without extraction', async t => {
  const source = await archive(t);
  const files = readUpgradeArchive(await readFile(source), targetVersion).files;
  const entries = [...files].map(([path, bytes]) => tarEntry(path, bytes));
  const longPath = `package/resources/${skill.replace('SKILL.md', `references/${'long-'.repeat(35)}guide.md`)}`;
  const withPax = tarArchive([...entries, tarEntry('PaxHeader', paxRecord('path', longPath), 'x'), tarEntry('short', 'reference')]);
  assert.equal(readUpgradeArchive(withPax, targetVersion).files.get(longPath).toString(), 'reference');
  for (const bad of [
    tarArchive([...entries, tarEntry('package/../outside', 'bad')]),
    tarArchive([...entries, tarEntry('package/link', '', '2')]),
    tarArchive([...entries, tarEntry('package/package.json', '{}')]),
    tarArchive([...entries, tarEntry('package', 'not a directory')]),
    tarArchive([tarEntry('package/package.json', 'null')]),
    tarArchive([...entries, tarEntry('PaxHeader', '99 path=truncated\n', 'x')]),
    Buffer.from('not gzip'),
  ]) assert.throws(() => readUpgradeArchive(bad, targetVersion), { code: 'INVALID_ARCHIVE' });
});

test('retired files restore original user content and preserve unrelated neighboring files', async t => {
  const root = await installed(t), source = await archive(t);
  const manifestPath = join(root, '.game-studio/install.json');
  const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
  manifest.files[removed].original = 'original user guide';
  await writeFile(manifestPath, JSON.stringify(manifest));
  const neighbor = '.agents/skills/game-studio-retired/personal.txt';
  await write(root, neighbor, 'my notes');
  await upgradeProject(root, targetVersion, source, false, true);
  assert.equal(await readFile(join(root, removed), 'utf8'), 'original user guide');
  assert.equal(await readFile(join(root, neighbor), 'utf8'), 'my notes');
  assert.equal(Object.hasOwn(JSON.parse(await readFile(manifestPath, 'utf8')).files, removed), false);
});

test('a stale prepared upgrade refuses concurrent edits before activation', async t => {
  const root = await installed(t), source = await archive(t);
  const prepared = await prepareUpgrade(root, targetVersion, source, true);
  await stageUpgrade(prepared);
  await write(root, skill, 'changed while staging');
  await assert.rejects(applyInstall(prepared.plan), { code: 'FILE_CONFLICT' });
  assert.equal(invoke(root).body.version, metadata.version);
  assert.equal(await readFile(join(root, skill), 'utf8'), 'changed while staging');
  await assert.rejects(stat(join(root, '.game-studio/runtime.json')), { code: 'ENOENT' });
});
