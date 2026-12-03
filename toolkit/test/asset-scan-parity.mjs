// Maintainer-only source comparison. Bash/awk/file are not portable core-test requirements.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { mkdtemp, mkdir, writeFile, rm, realpath } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { tmpdir } from 'node:os';
import { scanAssets } from '../dist/asset-scan.js';
const source = fileURLToPath(new URL('../../.claude/scripts/asset-scan.sh', import.meta.url));
const root = await realpath(await mkdtemp(join(tmpdir(), 'studio-asset-parity 空间 ')));
try {
  const write = async (path, bytes) => { await mkdir(dirname(join(root, path)), { recursive: true }); await writeFile(join(root, path), bytes); };
  const png = (w, h) => { const data = Buffer.alloc(24); Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]).copy(data); data.writeUInt32BE(13, 8); data.write('IHDR', 12); data.writeUInt32BE(w, 16); data.writeUInt32BE(h, 20); return data; };
  const wav = Buffer.alloc(44); wav.write('RIFF'); wav.writeUInt32LE(36, 4); wav.write('WAVEfmt ', 8); wav.writeUInt32LE(16, 16); wav.writeUInt16LE(1, 20); wav.writeUInt16LE(1, 22); wav.writeUInt32LE(22050, 24); wav.writeUInt32LE(44100, 28); wav.writeUInt16LE(2, 32); wav.writeUInt16LE(16, 34); wav.write('data', 36);
  await write('project.yaml', 'engine:\n  name: Godot\n');
  await write('assets/art/Bad-Name.PNG', png(3, 8)); await write('assets/art/good.png', png(8, 8));
  await write('assets/art/broken.png', 'bad'); await write('assets/art/other.jpg', 'jpg'); await write('assets/vfx/puff.png', png(4, 4));
  await write('assets/audio/tone.wav', wav); await write('assets/data/state.json', '{}');
  await write('assets/shaders/self.gdshader', '// res://assets/shaders/self.gdshader\n');
  await write('assets/misc/out.png', png(1, 1)); await write('assets/art/good.png.import', 'generated'); await write('assets/shaders/self.gdshader.uid', 'generated'); await write('assets/art/.gitkeep', '');
  await write('src/main.gd', 'load("res://assets/art/good.png")\nload("res://assets/art/missing.png")\nvar dir = "res://assets/vfx/"\nvar built = "res://assets/art/%s.png"\n# res://assets/audio/tone.wav.\n');
  await write('scenes/level.tscn', 'path="res://assets/art/missing.png"\n'); await write('.godot/ignored.gd', 'load("res://assets/art/Bad-Name.PNG")\n');
  const budget = ['all=10', 'texture=30', 'png=24', 'audio=40'];
  const legacy = spawnSync('bash', [source, '--root', root, '--engine', 'godot', ...budget.flatMap(value => ['--budget', value]), '--max-dim', '4', '--sample-rates', '48000', '--files'], { encoding: 'utf8' });
  assert.equal(legacy.status, 0, legacy.stderr);
  const parsed = { scanned: 0, outsideScope: 0, excluded: [], categories: [], checks: [], hits: {}, observations: [], files: [] };
  for (const line of legacy.stdout.trimEnd().split('\n')) {
    const [kind, a, b, c, d, e, f] = line.split('\t');
    const value = field => field === '-' ? null : Number(field);
    if (kind === 'scanned') parsed.scanned = Number(a);
    else if (kind === 'outside_scope') parsed.outsideScope = Number(a);
    else if (kind === 'excluded') parsed.excluded.push({ kind: a, count: Number(b) });
    else if (kind === 'category') parsed.categories.push({ name: a, count: Number(b) });
    else if (kind === 'check') parsed.checks.push({ name: a, state: b });
    else if (kind === 'hits') parsed.hits[a] = value(b);
    else if (kind === 'NAMING') parsed.observations.push({ kind, path: a, rule: b, detail: c });
    else if (kind === 'POT') parsed.observations.push({ kind, path: a, dimensions: b, axis: c });
    else if (kind === 'SIZE') parsed.observations.push({ kind, path: a, bytes: Number(b), budget: Number(c), overage: Number(d), key: e });
    else if (kind === 'DIM') parsed.observations.push({ kind, path: a, dimensions: b, maximum: Number(c) });
    else if (kind === 'RATE') parsed.observations.push({ kind, path: a, hz: Number(b), allowed: c });
    else if (kind === 'NOTREAD') parsed.observations.push({ kind, path: a, measurement: b, reason: c });
    else if (kind === 'ORPHAN') parsed.observations.push({ kind, path: a, bytes: value(b) });
    else if (kind === 'MISSING') parsed.observations.push({ kind, path: a, location: b, references: Number(c) });
    else if (kind === 'DYNAMIC') parsed.observations.push({ kind, mode: a, path: b, location: c, covered: value(d) });
    else if (kind === 'FILE') parsed.files.push({ path: a, category: b, type: c, bytes: value(d), dimensions: e === '-' ? null : e, sampleRate: value(f) });
  }
  const result = await scanAssets(root, { engine: 'godot', budget, maxDim: 4, sampleRates: '48000', files: true });
  const current = Object.fromEntries(Object.keys(parsed).map(key => [key, key === 'checks' ? result.checks.map(({ name, state }) => ({ name, state })) : result[key]]));
  assert.deepEqual(current, parsed);
  console.log(JSON.stringify({ legacyRuns: 1, scanned: result.scanned, observations: result.observations.length, checks: result.checks.length, audioTool: result.audioTool, result: 'matched' }));
} finally { await rm(root, { recursive: true, force: true }); }
