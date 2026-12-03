// Opt-in retained-source comparison, separate from portable core tests and live game acceptance.
// Run after root-coordinated build: node toolkit/test/game-read-parity.mjs (Node 24–26).
// No row normalization: deliberate scanner/safety fixes are tested in game-read.test.mjs instead.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, mkdtemp, readFile, readdir, realpath, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readGame } from '../dist/game-read.js';

const major = Number(process.versions.node.split('.')[0]);
assert.ok(major >= 24 && major <= 26, 'Use the supported Node 24–26 runtime');
const repository = fileURLToPath(new URL('../../', import.meta.url));
const source = join(repository, '.claude/scripts/game-read.sh');
const evidence = await realpath(await mkdtemp(join(tmpdir(), 'game-studio-game-read-parity-')));
const digest = value => createHash('sha256').update(value).digest('hex');
const inline = '<title>  Play Demo  </title>\n<script>\n'
  + 'const SPEED = -2.5;\nstate = "menu"; scene === "play";\n'
  + 'on("keydown", e => e.code === "KeyA");\nif(e.key === " ") action();\non("keyup", up);\non("click", click);\n'
  + 'requestAnimationFrame(frame); setInterval(tick, 30); setTimeout(end, 10);\n'
  + 'Math.random(); Math.random(); Date.now(); performance.now();\n'
  + 'localStorage.getItem("x"); localStorage.getItem("y"); indexedDB.open("a");\n'
  + 'new AudioContext(); new Audio("sound.ogg");\n'
  + 'fetch("https://example.invalid/api"); xhr.open("GET", "//example.invalid/x");\n'
  + 'new WebSocket("ws://example.invalid/ws"); new EventSource("https://example.invalid/events");\n'
  + 'new Worker("worker.js"); new SharedWorker("shared.js"); navigator.serviceWorker;\n'
  + '// TODO: add the end screen\n</script>\n<audio></audio>\n<iframe></iframe>\n';
const examples = [
  { name: 'standalone-all-observations', entry: 'game.html', files: { 'game.html': inline } },
  { name: 'folder-all-observations', entry: 'game', files: { 'game/index.html': inline } },
  { name: 'scripts-imports-resources', entry: '.', files: {
    'index.html': '<title>Modules</title>\n<script src="js/main.js?v=1#x"></script>\n<script src="https://example.invalid/cdn.js"></script>\n<link href="//example.invalid/font">\n<img src="missing.png?v=1">\n<a href="#a"></a>\n<script type="importmap">\n{"imports":{"x":"https://example.invalid/map.js"}}\n</script>\n',
    'js/main.js': 'import "./dep.js";\nimport "./dep.js";\nimport "./missing.js";\nimport "https://example.invalid/mod.js";\nsetTimeout(tick, 1);\n',
    'js/dep.js': 'import "./deep.js";\nMath.random();\n',
    'js/deep.js': 'Date.now();\n',
  } },
  { name: 'minified-mixed-readable', entry: 'index.html', files: {
    'index.html': '<script src="normal.js"></script>\n<script src="bundle.js"></script>\n<script src="long.js"></script>\n<script src="average.js"></script>\n',
    'normal.js': 'Date.now();\n', 'bundle.js': '__webpack_require__(Math.random());\n',
    'long.js': 'a'.repeat(2001) + '\n'.repeat(8), 'average.js': 'a'.repeat(301),
  } },
  { name: 'all-minified', entry: 'index.html', files: { 'index.html': '<script src="bundle.js"></script>\n', 'bundle.js': '__webpack_require__(Math.random());\n' } },
  { name: 'no-scripts', entry: 'index.html', files: { 'index.html': '<title>First</title>\n<title> Final </title>\n<a href="gone.html">Open</a>\n' } },
  { name: 'caps-and-inline-order', entry: 'index.html', files: {
    'index.html': Array.from({ length: 12 }, (_, i) => `<script>\nconst VALUE_${i} = ${i};\n// TODO: finish ${i}\n</script>\n`).join(''),
  } },
  { name: 'bom-and-crlf', entry: 'index.html', files: { 'index.html': '\uFEFF<title>BOM</title>\r\n<script src="main.js"></script>\r\n', 'main.js': '\uFEFFconst SPEED = 1;\r\nDate.now();\r\n' } },
  { name: 'empty-external', entry: 'index.html', files: { 'index.html': '<script src="empty.js"></script>\n', 'empty.js': '' } },
];
async function put(root, path, contents) {
  await mkdir(dirname(join(root, path)), { recursive: true });
  await writeFile(join(root, path), contents);
}
async function snapshot(root, prefix = '') {
  const result = {};
  for (const entry of (await readdir(join(root, prefix), { withFileTypes: true })).sort((a, b) => a.name.localeCompare(b.name))) {
    const path = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) Object.assign(result, await snapshot(root, path));
    else result[path] = digest(await readFile(join(root, path)));
  }
  return result;
}
const results = [];
for (const example of examples) {
  const base = join(evidence, example.name), roots = { source: join(base, 'source'), native: join(base, 'native') };
  for (const root of Object.values(roots)) for (const [path, contents] of Object.entries(example.files)) await put(root, path, contents);
  const before = { source: await snapshot(roots.source), native: await snapshot(roots.native) };
  const legacy = spawnSync('bash', [source, example.entry, '--root', roots.source], { cwd: roots.source, encoding: 'utf8', env: { ...process.env, LC_ALL: 'C' }, timeout: 30_000 });
  const row = { name: example.name, pass: false, disagreements: [] };
  await writeFile(join(base, 'source.stdout.tsv'), legacy.stdout ?? '');
  await writeFile(join(base, 'source.stderr.txt'), legacy.stderr ?? '');
  if (legacy.error || legacy.status !== 0) row.disagreements.push({ kind: 'source-execution', status: legacy.status, error: legacy.error?.message, stderr: legacy.stderr });
  try {
    const native = await readGame(roots.native, example.entry);
    await writeFile(join(base, 'native.json'), JSON.stringify(native, null, 2) + '\n');
    const expected = legacy.stdout.replace(/\n$/, '').split('\n').filter(Boolean).map(line => line.split('\t'));
    try { assert.deepEqual(native.rows, expected); }
    catch (error) { row.disagreements.push({ kind: 'ordered-rows', message: error.message, expected, actual: native.rows }); }
    assert.equal(native.qualityAssessed, false);
  } catch (error) { row.disagreements.push({ kind: 'native-execution', error: error.stack }); }
  for (const key of ['source', 'native']) {
    try { assert.deepEqual(await snapshot(roots[key]), before[key]); }
    catch (error) { row.disagreements.push({ kind: `${key}-mutated-inputs`, message: error.message }); }
  }
  row.pass = row.disagreements.length === 0;
  results.push(row);
}
const report = {
  source: '.claude/scripts/game-read.sh', sourceSha256: digest(await readFile(source)), node: process.version,
  compared: 'Exact ordered TSV rows on isolated identical fixtures; no normalization; both inputs remain byte-identical.',
  deliberateFixesExcluded: ['Adjacent and multiline script tag handling', './ external script source identity', 'Page audio/frame facts with no readable scripts', 'Safe path/symlink restrictions and explicit uninspected coverage'],
  scope: 'Source observation parity only; no game execution, network, browser or human play acceptance.',
  pass: results.every(result => result.pass), cases: results,
};
await writeFile(join(evidence, 'parity.json'), JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({ pass: report.pass, cases: results.length, disagreements: results.filter(result => !result.pass).map(result => result.name), evidence: join(evidence, 'parity.json') }, null, 2));
if (!report.pass) process.exitCode = 1;
