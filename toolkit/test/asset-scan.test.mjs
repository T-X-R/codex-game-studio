import assert from 'node:assert/strict';
import { test } from 'node:test';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const cli = fileURLToPath(new URL('../dist/cli.js', import.meta.url));
test('asset observations extend check with repeatable explicit budgets', () => {
  const result = spawnSync(process.execPath, [cli, 'schema', 'check', '--json'], { encoding: 'utf8' });
  assert.equal(result.status, 0, result.stdout);
  const schema = JSON.parse(result.stdout).data;
  assert.equal(schema.options.budget.multiple, true);
});

import { mkdtemp, mkdir, writeFile, readFile, rm, realpath, symlink } from 'node:fs/promises';
import { basename, dirname, join } from 'node:path';
import { tmpdir } from 'node:os';
import { scanAssets } from '../dist/asset-scan.js';
const noTool = { executable: null, describe: async () => { throw new Error('Missing tool must not be called'); } };
const audioTool = { executable: 'controlled-file-probe', describe: async () => ({ description: 'WAVE audio, 48000 Hz' }) };
const png = (width, height) => {
  const bytes = Buffer.alloc(24); Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]).copy(bytes);
  bytes.writeUInt32BE(13, 8); bytes.write('IHDR', 12); bytes.writeUInt32BE(width, 16); bytes.writeUInt32BE(height, 20); return bytes;
};
async function fixture(t, config = 'engine:\n  name: Godot\n') {
  const root = await realpath(await mkdtemp(join(tmpdir(), 'studio-assets 空间 ')));
  t.after(() => rm(root, { recursive: true, force: true }));
  const write = async (path, text) => { await mkdir(dirname(join(root, path)), { recursive: true }); await writeFile(join(root, path), text); };
  await write('project.yaml', config);
  return { root, write };
}
async function godot(t) {
  const data = await fixture(t), { write } = data;
  await write('assets/art/Bad-Name.PNG', png(3, 8)); await write('assets/art/good.png', png(8, 8));
  await write('assets/art/broken.png', 'bad'); await write('assets/art/photo.jpg', 'jpeg???');
  await write('assets/audio/sound.wav', 'audio????'); await write('assets/data/state.json', '{}');
  await write('assets/shaders/self.gdshader', '// res://assets/shaders/self.gdshader\n');
  await write('assets/vfx/nested/puff.png', png(4, 4));
  await write('assets/misc/out.png', png(1, 1)); await write('assets/root.dat', 'outside');
  await write('assets/art/good.png.import', 'generated'); await write('assets/shaders/self.gdshader.uid', 'generated'); await write('assets/art/.gitkeep', '');
  await write('src/main.gd', 'load("res://assets/art/good.png")\nload("res://assets/missing.png")\nvar dir = "res://assets/vfx/"\nvar built = "res://assets/art/%s.png"\n# res://assets/audio/sound.wav.\n');
  await write('scenes/level.tscn', 'path="res://assets/art/good.png"\npath="res://assets/missing.png"\n');
  await write('.godot/ignored.gd', 'load("res://assets/art/Bad-Name.PNG")\n');
  await write('.game-studio/ignored.gd', 'load("res://assets/art/Bad-Name.PNG")\n');
  return data;
}
const check = (result, name) => result.checks.find(row => row.name === name);
const rows = (result, kind) => result.observations.filter(row => row.kind === kind);

test('Godot preserves categories, exclusions, PNG facts, most-specific budgets and reference observations', async t => {
  const { root } = await godot(t);
  const options = { budget: ['all=10', 'texture=30', 'PNG=24', 'audio=8'], maxDim: 4, sampleRates: '44100', files: true };
  const result = await scanAssets(root, options, audioTool);
  assert.equal(result.exitCode, 0); assert.equal(result.qualityAssessed, false); assert.equal(result.scanned, 8); assert.equal(result.outsideScope, 2);
  assert.deepEqual(result.excluded, [{ kind: '.import', count: 1 }, { kind: '.uid', count: 1 }, { kind: '.gitkeep', count: 1 }]);
  assert.deepEqual(result.hits, { naming: 1, pot: 1, size: 2, dim: 2, rate: 1, notread: 2, orphan: 5, missing: 1 });
  assert.equal(rows(result, 'NAMING')[0].detail, 'uppercase,hyphen');
  assert.equal(rows(result, 'POT')[0].dimensions, '3x8'); assert.equal(rows(result, 'POT')[0].axis, 'width');
  assert.ok(rows(result, 'SIZE').some(row => row.path.endsWith('sound.wav') && row.budget === 8 && row.overage === 1 && row.key === 'type:audio'));
  assert.equal(rows(result, 'MISSING')[0].location, 'scenes/level.tscn:2'); assert.equal(rows(result, 'MISSING')[0].references, 2);
  assert.deepEqual(rows(result, 'DYNAMIC').map(row => [row.mode, row.covered]), [['pattern', null], ['prefix', 1]]);
  assert.ok(rows(result, 'ORPHAN').some(row => row.path.endsWith('self.gdshader')));
  assert.equal(check(result, 'art_pattern').state, 'not_checkable'); assert.equal(check(result, 'data').state, 'not_run');
  assert.equal(result.files.find(file => file.path.endsWith('Bad-Name.PNG')).bytes, 24);
  assert.equal(result.files.find(file => file.path.endsWith('sound.wav')).sampleRate, 48000);
  assert.deepEqual(await readFile(join(root, 'assets/art/good.png')), png(8, 8));
});

test('category filters leave exclusion/outside denominators intact and absent budgets remain unassessed', async t => {
  const { root } = await godot(t);
  const result = await scanAssets(root, { category: 'ART' }, noTool);
  assert.equal(result.scanned, 4); assert.equal(result.outsideScope, 2); assert.equal(result.excluded[0].count, 1);
  assert.equal(result.hits.size, null); assert.equal(check(result, 'size').state, 'not_run');
  assert.equal(result.hits.rate, null); assert.equal(result.hits.missing, 0);
  assert.equal(rows(result, 'DYNAMIC').length, 1); assert.equal(result.files, undefined);
});

test('Unity, Unreal and Web retain their own scan exclusions without borrowing Godot naming or reference rules', async t => {
  for (const engine of ['Unity', 'Unreal', 'Web']) {
    const { root, write } = await fixture(t, `engine:\n  name: ${engine}\n`);
    const folder = { Unity: 'Assets', Unreal: 'Content', Web: 'assets' }[engine];
    for (const name of ['Art/Bad-Name.PNG', 'Art/mesh.uasset', 'World.umap', 'script.cs', 'assembly.asmdef', 'texture.meta', '.gitkeep']) await write(`${folder}/${name}`, 'bytes');
    const result = await scanAssets(root, { files: true, budget: ['all=1'] }, noTool);
    assert.equal(result.scanned, { Unity: 3, Unreal: 2, Web: 6 }[engine]);
    assert.equal(check(result, 'naming').state, 'not_run'); assert.equal(result.hits.naming, null);
    assert.equal(check(result, 'orphans').state, 'not_run'); assert.equal(check(result, 'missing').state, 'not_run');
    if (engine === 'Unreal') { assert.equal(check(result, 'pot').state, 'not_run'); assert.equal(rows(result, 'NOTREAD').length, 0); }
  }
});

test('audio observations distinguish missing tool, unknown/failed measurement, Hz, kHz and absent comparison standards', async t => {
  const { root, write } = await fixture(t);
  for (const name of ['hz.wav', 'khz.wav', 'unknown.ogg', 'failed.mp3']) await write(`assets/audio/${name}`, 'audio');
  let result = await scanAssets(root, { files: true, sampleRates: '48000' }, noTool);
  assert.equal(result.audioTool.state, 'missing'); assert.equal(result.hits.rate, null); assert.equal(rows(result, 'NOTREAD').length, 4);
  const tool = { executable: 'controlled-probe', describe: async path => ({
    'hz.wav': { description: 'sample rate 48000 Hz' }, 'khz.wav': { description: 'audio 22.05 kHz' },
    'unknown.ogg': { description: 'Ogg data' }, 'failed.mp3': { description: null, reason: 'probe failed' },
  })[basename(path)] };
  result = await scanAssets(root, { files: true, sampleRates: '48000' }, tool);
  assert.equal(result.hits.rate, 1); assert.equal(rows(result, 'RATE')[0].hz, 22050); assert.equal(rows(result, 'NOTREAD').length, 2);
  assert.equal(rows(result, 'NOTREAD').find(row => row.path.endsWith('failed.mp3')).reason, 'probe failed');
  const withoutStandard = await scanAssets(root, {}, tool);
  assert.equal(check(withoutStandard, 'rate').state, 'ran'); assert.equal(withoutStandard.hits.rate, null);
  const cliRun = spawnSync(process.execPath, [cli, 'check', '--kind', 'assets', '--project', root, '--sample-rates', '48000', '--json'], { env: { ...process.env, PATH: '' }, encoding: 'utf8' });
  assert.equal(cliRun.status, 0, cliRun.stdout); assert.equal(JSON.parse(cliRun.stdout).data.audioTool.state, 'missing');
});

test('unknown/absent/empty inputs and configured code roots keep their distinct assessment states', async t => {
  const unknown = await fixture(t, '{}\n'); assert.equal((await scanAssets(unknown.root, {}, noTool)).exitCode, 3);
  const missing = await fixture(t); assert.equal((await scanAssets(missing.root, {}, noTool)).exitCode, 4);
  await mkdir(join(missing.root, 'assets'));
  let result = await scanAssets(missing.root, {}, noTool);
  assert.equal(result.scanned, 0); assert.equal(check(result, 'naming').state, 'not_run'); assert.equal(result.hits.naming, null);
  await missing.write('project.yaml', 'engine:\n  name: Godot\n  code_root: gameplay\n');
  await missing.write('gameplay/main.gd', 'load("res://assets/art/absent.png")');
  result = await scanAssets(missing.root, {}, noTool);
  assert.equal(result.scanned, 0); assert.equal(result.hits.orphan, null); assert.equal(result.hits.missing, 1);
  assert.equal(check(result, 'missing').state, 'ran');
  await missing.write('project.yaml', 'engine:\n  name: Godot\n  code_root: ../outside\n');
  result = await scanAssets(missing.root, {}, noTool);
  assert.equal(check(result, 'missing').state, 'not_run'); assert.equal(result.hits.missing, null);
  const flat = await fixture(t, 'engine:\n  name: Godot\n  code_root: .\n');
  await flat.write('assets/art/item.png', png(4, 4)); await flat.write('.godot/cache.gd', '# generated cache, not game code');
  const cacheOnly = await scanAssets(flat.root, {}, noTool);
  assert.equal(check(cacheOnly, 'orphans').state, 'not_run'); assert.equal(cacheOnly.hits.orphan, null);
});

test('custom POSIX names and validation preserve explicit standards and reject duplicate budgets or unsafe roots', async t => {
  const { root, write } = await fixture(t);
  await write('assets/art/a1.png', png(0, 4)); await write('assets/art/Bad.PNG', png(4, 4));
  let result = await scanAssets(root, { nameRegex: '^[[:lower:][:digit:]_]+\\.png$', budget: ['all=1K'], maxDim: 4 }, noTool);
  assert.equal(result.hits.naming, 1); assert.equal(result.hits.pot, 1); assert.equal(result.hits.dim, 0);
  result = await scanAssets(root, { nameRegex: '^[[:alnum:][:punct:]]+$' }, noTool); assert.equal(result.hits.naming, 0);
  result = await scanAssets(root, { nameRegex: '^[[:upper:][.a.][=a=]1badPNGpng.]+$' }, noTool); assert.equal(result.hits.naming, 0);
  for (const options of [{ budget: ['PNG=2', 'png=3'] }, { budget: ['all=2.5M'] }, { budget: ['all=9007199254740992'] }, { maxDim: 0 },
    { sampleRates: '44100,,48000' }, { nameRegex: '[' }, { nameRegex: '[[:unknown:]]' }, { category: 'unknown' }, { engine: 'imaginary' }]) {
    await assert.rejects(scanAssets(root, options, noTool), { code: 'INVALID_ARGUMENT' });
  }
  const outside = await fixture(t); await mkdir(join(outside.root, 'real-assets')); await symlink(join(outside.root, 'real-assets'), join(outside.root, 'assets'), process.platform === 'win32' ? 'junction' : 'dir');
  const rejected = await scanAssets(outside.root, {}, noTool); assert.notEqual(rejected.exitCode, 0);
  const invalid = spawnSync(process.execPath, [cli, 'check', '--kind', 'markers', '--budget', 'all=1K', '--project', root, '--json'], { encoding: 'utf8' });
  assert.equal(invalid.status, 2);
  const repeated = spawnSync(process.execPath, [cli, 'check', '--kind', 'assets', '--budget', 'all=1K', '--budget', 'png=24', '--project', root, '--json'], { encoding: 'utf8' });
  assert.equal(repeated.status, 0, repeated.stdout); assert.equal(JSON.parse(repeated.stdout).data.hits.size, 0);
});
