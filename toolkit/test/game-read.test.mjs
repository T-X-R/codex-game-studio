import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, readdir, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { readGame } from '../dist/game-read.js';

async function fixture(t, files) {
  const root = await mkdtemp(join(tmpdir(), 'studio-game-read-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  for (const [path, contents] of Object.entries(files)) {
    await mkdir(dirname(join(root, path)), { recursive: true });
    await writeFile(join(root, path), contents);
  }
  return root;
}
const family = (result, name) => result.rows.filter(row => row[0] === name);
const has = (result, row) => assert.ok(result.rows.some(value => JSON.stringify(value) === JSON.stringify(row)), JSON.stringify(row));

test('HTML and folder entry retain locations, first observations and occurrence versus line units without executing source', async t => {
  const code = [
    'throw new Error("This source must never run");',
    'fetch("https://example.invalid/api"); xhr.open("GET", "//example.invalid/x");',
    'new WebSocket("local"); new EventSource("https://example.invalid/events");',
    'requestAnimationFrame(frame); setInterval(tick, 10); setTimeout(stop, 20);',
    'on("keydown", event => event.code === "KeyA"); on("keyup", noop);',
    'if (event.key === " ") stop(); on("pointerdown", noop);',
    'on("mousedown", noop); on("touchstart", noop); on("click", noop); on("gamepadconnected", noop);',
    'Math.random(); Math.random(); Date.now(); performance.now();',
    'localStorage.setItem("x", localStorage.getItem("x")); indexedDB.open("a");',
    'new AudioContext(); new Audio("sound.ogg"); new Audio("two.ogg");',
    'new Worker("worker.js"); new SharedWorker("shared.js"); navigator.serviceWorker;',
    'state = "menu"; scene === "play"; mode == "menu";',
    '  // TODO: finish feedback',
    'const SPEED = -1.25;',
    'requestAnimationFrame(again);',
  ].join('\n');
  const page = `<title>  Demo  </title>\n<audio src="sound.ogg"></audio><audio></audio>\n<iframe src="frame.html"></iframe>\n<script>\n${code}\n</script>\n`;
  const root = await fixture(t, { 'game/index.html': page, 'game/sound.ogg': '', 'game/frame.html': '' });
  const result = await readGame(root, 'game');
  assert.deepEqual((await readGame(root, 'game/index.html')).rows, result.rows);
  assert.equal(result.page, 'game/index.html');
  assert.equal(result.qualityAssessed, false);
  has(result, ['title', 'Demo']);
  has(result, ['script', 'inline', '1', '17']);
  has(result, ['server', 'fetch', 'inline 1:3']);
  has(result, ['server', 'XMLHttpRequest', 'inline 1:3']);
  has(result, ['server', 'WebSocket', 'inline 1:4']);
  has(result, ['server', 'EventSource', 'inline 1:4']);
  assert.deepEqual(family(result, 'loop'), [['loop', 'requestAnimationFrame', 'inline 1:5'], ['loop', 'setInterval', 'inline 1:5'], ['loop', 'setTimeout', 'inline 1:5']]);
  assert.deepEqual(family(result, 'input').map(row => [row[1], row[3]]), [
    ['keydown', 'KeyA space'], ['keyup', 'KeyA space'], ['pointerdown', '-'], ['mousedown', '-'], ['touchstart', '-'], ['click', '-'], ['gamepadconnected', '-'],
  ]);
  assert.deepEqual(family(result, 'count'), [['count', 'Math.random', '2'], ['count', 'Date.now', '1'], ['count', 'performance.now', '1']]);
  assert.deepEqual(family(result, 'save'), [['save', 'localStorage', '1'], ['save', 'indexedDB', '1']]);
  assert.deepEqual(family(result, 'sound'), [['sound', 'AudioContext', '1'], ['sound', 'new Audio', '1'], ['sound', '<audio>', '1']]);
  assert.deepEqual(family(result, 'other').map(row => row[1]), ['Worker', 'SharedWorker', 'serviceWorker', 'iframe']);
  has(result, ['states', 'menu play']);
  has(result, ['todo', 'inline 1:14', '// TODO: finish feedback']);
  has(result, ['tune', 'inline 1:15', 'SPEED', '-1.25']);
  has(result, ['files', '1', '17']);
  assert.equal(await readFile(join(root, 'game/index.html'), 'utf8'), page);
  assert.deepEqual((await readdir(root)).sort(), ['game']);
});

test('external scripts and one level of imports retain module identity, requester and sorted network/missing observations', async t => {
  const main = 'import "./dep.js";\nimport "./missing.js";\nimport "https://example.invalid/module.js";\nimport "package-name";\nsetTimeout(main, 1);\n';
  const dep = 'import "./deep.js";\nMath.random();\n';
  const page = '<title>Modules</title>\n<script src="js/main.js?version=1#code"></script>\n<script src="https://example.invalid/cdn.js"></script>\n<link href="//example.invalid/font">\n<img src="missing.png?x#y">\n<a href="#anchor"></a><a href="mailto:a@example.invalid"></a><img src="data:image/png,anything">\n<script type="importmap">\n{"imports":{"x":"https://example.invalid/map.js"}}\n</script>\n';
  const root = await fixture(t, { 'index.html': page, 'js/main.js': main, 'js/dep.js': dep, 'js/deep.js': 'Math.random(); Math.random();\n' });
  const result = await readGame(root, '.');
  has(result, ['script', 'js/main.js', '5', String(Buffer.byteLength(main))]);
  has(result, ['script', 'module', 'js/dep.js', '2', String(Buffer.byteLength(dep))]);
  assert.equal(family(result, 'script').length, 3);
  assert.deepEqual(family(result, 'network'), [
    ['network', '//example.invalid/font', 'the page'], ['network', 'https://example.invalid/cdn.js', 'the page'],
    ['network', 'https://example.invalid/map.js', 'the import map'], ['network', 'https://example.invalid/module.js', 'js/main.js'],
  ]);
  assert.deepEqual(family(result, 'missing'), [['missing', 'js/missing.js', 'js/main.js'], ['missing', 'missing.png', 'the page']]);
  has(result, ['count', 'Math.random', '1']);
  assert.ok(result.uninspected.some(row => row.reference === 'package-name'));
  assert.equal(result.coverage.importDepth, 1);
  assert.match(result.coverage.limitations.join(' '), /inline imports, deeper dependencies/);
});

test('all-minified and page-only results do not manufacture zero counts but retain page audio/frame facts', async t => {
  const root = await fixture(t, {
    'index.html': '<script src="bundle.js"></script>\n<audio></audio>\n<iframe></iframe>\n',
    'bundle.js': '__webpack_require__(x); Math.random(); requestAnimationFrame(tick);\n',
    'plain.html': '<audio></audio>\n<iframe></iframe>\n',
  });
  for (const path of ['index.html', 'plain.html']) {
    const result = await readGame(root, path);
    assert.deepEqual(family(result, 'count'), []);
    has(result, ['loop', 'none']);
    has(result, ['files', '0', '0']);
    has(result, ['sound', '<audio>', '1']);
    has(result, ['other', 'iframe', 'the page']);
    assert.equal(result.coverage.behaviorObserved, false);
    assert.equal(result.coverage.minifiedScripts, path === 'index.html' ? 1 : 0);
  }
});

test('minification thresholds and precedence exclude unread code from counts', async t => {
  const scripts = { 'boundary.js': 'x'.repeat(300), 'average.js': 'x'.repeat(301), 'long.js': 'x'.repeat(2001) + '\n'.repeat(8), 'bundle.js': '__webpack_require__' + 'x'.repeat(3000) };
  const root = await fixture(t, { 'index.html': Object.keys(scripts).map(path => `<script src="${path}"></script>`).join('\n'), ...scripts });
  const result = await readGame(root, 'index.html');
  assert.deepEqual(family(result, 'minified'), [
    ['minified', 'average.js', 'minified: lines average 301 characters'],
    ['minified', 'long.js', 'minified: 8 lines, the longest 2001 characters'],
    ['minified', 'bundle.js', 'a bundler built it'],
  ]);
  has(result, ['files', '1', '1']);
});

test('adjacent and multiline tags are all observed and ./ external scripts remain scripts', async t => {
  const root = await fixture(t, { 'index.html': '<script src="./main.js"></script><script>Math.random();</script><script>Math.random();</script>\n<script\n src="other.js">ignored inline body</script>', 'main.js': 'Date.now();\n', 'other.js': 'performance.now();\n' });
  const result = await readGame(root, 'index.html');
  assert.equal(family(result, 'script').length, 4);
  has(result, ['script', 'main.js', '1', '12']);
  has(result, ['script', 'other.js', '1', '19']);
  assert.deepEqual(family(result, 'count'), [['count', 'Math.random', '2'], ['count', 'Date.now', '1'], ['count', 'performance.now', '1']]);
});

test('input and dependency paths reject escapes and symlinks while allowing internal parent imports', async t => {
  const root = await fixture(t, { 'game/index.html': '<script src="../../../outside.js"></script>\n<script src="linked.js"></script>\n<script src="main.js"></script>\n', 'game/main.js': 'import "../shared.js";\n', 'shared.js': 'Math.random();\n' });
  const outside = await fixture(t, { 'outside.js': 'Date.now();\n', 'index.html': '<script>Date.now()</script>' });
  await symlink(join(outside, 'outside.js'), join(root, 'game/linked.js'));
  await symlink(outside, join(root, 'linked'));
  for (const path of ['../index.html', join(outside, 'index.html'), 'linked/index.html', 'game/linked.js']) {
    await assert.rejects(readGame(root, path), { code: 'UNSAFE_PATH' });
  }
  const result = await readGame(root, 'game');
  assert.equal(result.uninspected.length, 2);
  assert.ok(result.uninspected.some(row => row.reference === '../../../outside.js'));
  assert.ok(result.uninspected.some(row => row.reference === 'linked.js'));
  has(result, ['count', 'Date.now', '0']);
  has(result, ['count', 'Math.random', '1']);
  assert.match(result.warnings.join(' '), /not inspected|symlink/i);
});

test('bounded state, TODO and tuning observations retain order and source numeric syntax', async t => {
  const code = [
    ...Array.from({ length: 25 }, (_, i) => `state = "state_${String.fromCharCode(97 + i)}";`),
    ...Array.from({ length: 12 }, (_, i) => `// TODO ${i}: ${'z'.repeat(140)}`),
    '  const INDENTED = 1;', 'const AB = 2;',
    ...Array.from({ length: 42 }, (_, i) => `const VALUE_${i} = ${i};`),
  ].join('\n');
  const root = await fixture(t, { 'index.html': '<script src="main.js"></script>', 'main.js': code });
  const result = await readGame(root, 'index.html');
  assert.equal(family(result, 'states')[0][1].split(' ').length, 20);
  assert.equal(family(result, 'todo').length, 10);
  assert.equal(family(result, 'todo')[0][2].length, 120);
  assert.equal(family(result, 'tune').length, 40);
  assert.equal(family(result, 'tune')[0][2], 'VALUE_0');
  assert.equal(family(result, 'tune').at(-1)[2], 'VALUE_39');
});

test('missing entry, absent folder index, non-HTML input and invalid UTF-8 fail explicitly', async t => {
  const root = await fixture(t, { 'game/main.js': '', 'invalid.html': Buffer.from([0xff, 0xfe]), 'bad-script.html': '<script src="bad.js"></script>', 'bad.js': Buffer.from([0xff]) });
  for (const path of ['missing.html', 'game', 'game/main.js']) await assert.rejects(readGame(root, path), { code: 'ASSESSMENT_INCOMPLETE', exitCode: 3 });
  for (const path of ['invalid.html', 'bad-script.html']) await assert.rejects(readGame(root, path), { code: 'INVALID_ARGUMENT' });
});

test('external UTF-8 BOM and CRLF retain source bytes, line locations and lexical tuning behavior', async t => {
  const source = '\uFEFFconst SPEED = 1;\r\nDate.now();\r\n';
  const root = await fixture(t, { 'index.html': '\uFEFF<title>BOM</title>\r\n<script src="main.js"></script>\r\n', 'main.js': source });
  const result = await readGame(root, 'index.html');
  has(result, ['title', 'BOM']);
  has(result, ['script', 'main.js', '2', String(Buffer.byteLength(source))]);
  has(result, ['count', 'Date.now', '1']);
  assert.deepEqual(family(result, 'tune'), [], 'BOM must not silently disappear before lexical top-level matching');
  assert.equal(await readFile(join(root, 'main.js'), 'utf8'), source);
});
