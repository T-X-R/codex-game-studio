// Maintainer-only legacy comparison: Bash/awk are test dependencies, not runtime requirements.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { mkdtemp, mkdir, writeFile, rm, realpath } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { readCodeMarkers } from '../dist/code-markers.js';
const source = fileURLToPath(new URL('../../.claude/scripts/code-markers.sh', import.meta.url));
const root = await realpath(await mkdtemp(join(tmpdir(), 'studio-marker-parity 空间 ')));
try {
  const write = async (path, text) => { await mkdir(dirname(join(root, path)), { recursive: true }); await writeFile(join(root, path), text); };
  const calls = { gd: 'object.print("no"); print_debug("yes")', cs: 'print("first"); Debug.LogWarning("yes")',
    cpp: 'printf("first"); UE_LOG(LogTemp, Warning, "yes")', cc: 'AddOnScreenDebugMessage("yes")', c: 'printf("yes")', h: 'UE_LOG(LogTemp, Log, "yes")', hpp: 'printf("yes")',
    rs: 'eprintln!("yes")', py: 'myprint("no"); print("yes")', js: 'debugger; console.debug("yes")', ts: 'console.log("yes")',
    lua: 'print("yes")', java: 'println("first"); System.out.println("yes")', kt: 'println("yes")' };
  for (const [extension, call] of Object.entries(calls)) await write(`code/file.${extension}`, `TODO FIXME HACK TODO_FIXME TODO\r\n${call}\r\nPLACEHOLDER temp_other wip_other`);
  await write('code/empty.ts', ''); await write('code/café.ts', 'debugger; TODO');
  await write('code/sub/x.ts', 'TODO\n'); await write('code/skip.ts', 'FIXME\n'); await write('code/skip.gd', 'HACK\n');
  await write('code/ignored.JS', 'TODO\n'); await write('code/scene.tscn', 'TODO\n');
  await write('code/1.ts', 'TODO\n'); await write('code/A.ts', 'FIXME\n');
  const paths = ['code', './code/sub'], exclude = ['code/skip.?s', 'code/skip.gd', 'code/caf?.ts', 'code/[[:digit:]].ts', 'code/[[:upper:]7].ts'];
  const legacy = spawnSync('bash', [source, '--root', root, '--long', '2', ...exclude.flatMap(pattern => ['--exclude', pattern]), ...paths], { encoding: 'utf8' });
  assert.equal(legacy.status, 0, legacy.stderr);
  const counts = {}, observations = [];
  const keys = { scanned_files: 'scannedFiles', scanned_lines: 'scannedLines', todo: 'todo', fixme: 'fixme', hack: 'hack', debug: 'debug', placeholder: 'placeholder', long_files: 'longFiles' };
  for (const line of legacy.stdout.trimEnd().split('\n')) {
    const [kind, a, b, c] = line.split('\t');
    if (keys[kind]) counts[keys[kind]] = Number(a);
    else if (kind === 'LONG') observations.push({ kind, path: a, lines: Number(b) });
    else if (['MARK', 'DEBUG', 'PLACEHOLDER'].includes(kind)) observations.push({ kind, value: a, path: b, line: Number(c) });
  }
  const current = await readCodeMarkers(root, { paths, long: 2, exclude });
  assert.deepEqual(current.counts, counts); assert.deepEqual(current.observations, observations);
  console.log(JSON.stringify({ legacyRuns: 1, sourceExtensions: Object.keys(calls).length, scannedFiles: counts.scannedFiles, observations: observations.length, result: 'matched' }));
} finally { await rm(root, { recursive: true, force: true }); }
