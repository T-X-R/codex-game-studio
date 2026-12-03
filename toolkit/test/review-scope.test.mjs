import assert from 'node:assert/strict';
import { test } from 'node:test';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const cli = fileURLToPath(new URL('../dist/cli.js', import.meta.url));
test('review scope exposes read-only observations without a content verdict', () => {
  const result = spawnSync(process.execPath, [cli, 'schema', 'review scope', '--json'], { encoding: 'utf8' });
  assert.equal(result.status, 0, result.stdout);
  assert.equal(JSON.parse(result.stdout).data.effect, 'read');
});

import { readFile, rm, symlink, utimes } from 'node:fs/promises';
import { join } from 'node:path';
import { readReviewScope } from '../dist/review-scope.js';
import { fixture, committed, latest } from './review-scope-fixture.mjs';
const unavailable = async () => { throw new Error('Git is unavailable in this fixture'); };

test('no prior review includes only direct system GDDs; empty scope remains an observation', async t => {
  const { root, write } = await fixture(t);
  let result = await readReviewScope(root, unavailable);
  assert.equal(result.fullReviewRequired, true); assert.equal(result.basis, 'full');
  assert.deepEqual(result.changed, []); assert.equal(result.qualityAssessed, false);
  for (const name of ['combat.md', 'game-concept.md', 'systems-index.md', 'game-pillars.md',
    'gameplay-tags.md', 'fixture-swap-ledger.md', 'entity-registry.md', 'sound-bible.md', 'UPPER.MD', 'nested/combat.md']) {
    await write(`design/gdd/${name}`, '## Dependencies\ninventory.md\n');
  }
  result = await readReviewScope(root, unavailable);
  assert.deepEqual(result.changed, ['design/gdd/combat.md']);
  assert.deepEqual(result.dependencies, []); // full scope exits before dependency extraction
  assert.deepEqual(result.warnings, []);
  await assert.rejects(readReviewScope(join(root, 'project.yaml')), { code: 'INVALID_ARGUMENT' });
});

test('fallback uses lexically latest report and strict newer mtimes with explicit unavailable provenance', async t => {
  const { root, write } = await fixture(t);
  const older = 'design/gdd/gdd-cross-review-2025-01-01.md';
  await write(older); await write(latest);
  await write('design/gdd/combat.md', '## 2. Dependencies extras\n[inventory](inventory.md) foo-bar.md inventory.md\n### Details\nsub.md\n## Rules\nnot-a-dependency.md\n##\nstill-not.md\n');
  await write('design/gdd/equal.md'); await write('design/gdd/old.md');
  for (const [path, seconds] of [[older, 500], [latest, 200], ['design/gdd/combat.md', 201], ['design/gdd/equal.md', 200], ['design/gdd/old.md', 199]]) await utimes(join(root, path), seconds, seconds);
  const result = await readReviewScope(root, unavailable);
  assert.equal(result.priorReview, latest); assert.equal(result.basis, 'mtime');
  assert.match(result.warnings[0], /Git review history unavailable/);
  assert.deepEqual(result.changed, ['design/gdd/combat.md']);
  assert.deepEqual(result.dependencies.map(dep => dep.target), ['foo-bar.md', 'inventory.md', 'sub.md']);
  assert.equal(result.exitCode, 0);
});

test('real Git includes committed, staged, working and untracked changes, renames and Unicode paths without recursion', async t => {
  const { root, write, git } = await committed(t);
  const unchanged = await readReviewScope(root);
  assert.equal(unchanged.basis, 'git'); assert.deepEqual(unchanged.changed, []);
  assert.deepEqual(unchanged.dependencies, []); assert.equal(unchanged.exitCode, 0);
  await write('design/gdd/combat.md', '## 6) Dependencies\ninventory.md\n');
  git('add', 'design/gdd/combat.md'); git('commit', '--quiet', '-m', 'Synthetic changed GDD');
  git('mv', 'design/gdd/old name.md', 'design/gdd/new name.md');
  await write('design/gdd/untracked 中文 name.md', '## Dependencies\ncombat.md\n');
  await write('design/gdd/staged.md'); git('add', 'design/gdd/staged.md');
  await write('design/gdd/new name.md', '## dependencies\ninventory.md\n');
  await rm(join(root, 'design/gdd/deleted.md'));
  await write('design/gdd/nested/ignored.md'); await write('design/gdd/game-concept.md');
  const before = git('status', '--porcelain=v1', '-z');
  const result = await readReviewScope(root);
  assert.equal(result.basis, 'git'); assert.equal(result.exitCode, 0);
  assert.deepEqual(result.changed, ['design/gdd/combat.md', 'design/gdd/new name.md', 'design/gdd/staged.md', 'design/gdd/untracked 中文 name.md']);
  assert.deepEqual(result.dependencies, [
    { source: 'design/gdd/combat.md', target: 'inventory.md' },
    { source: 'design/gdd/new name.md', target: 'inventory.md' },
    { source: 'design/gdd/untracked 中文 name.md', target: 'combat.md' },
  ]);
  assert.equal(git('status', '--porcelain=v1', '-z'), before);
  const cliResult = spawnSync(process.execPath, [cli, 'review', 'scope', '--project', root, '--json'], { encoding: 'utf8' });
  assert.equal(cliResult.status, 0, cliResult.stdout);
  assert.deepEqual(JSON.parse(cliResult.stdout).data, result);
});

test('Git status repository paths are mapped back to a nested game project', async t => {
  const prefix = 'games/space game/';
  const { root, write, git } = await committed(t, prefix);
  await write(prefix + 'project.yaml', 'name: Nested\n');
  await write(prefix + 'design/gdd/combat.md', 'changed');
  await write(prefix + 'design/gdd/new 中文.md');
  await write('design/gdd/outside.md');
  const result = await readReviewScope(join(root, prefix));
  assert.equal(result.basis, 'git');
  assert.deepEqual(result.changed, ['design/gdd/combat.md', 'design/gdd/new 中文.md']);
  git('add', prefix); git('commit', '--quiet', '-m', 'Synthetic changed nested files');
  assert.deepEqual((await readReviewScope(join(root, prefix))).changed, result.changed);
});

test('uncommitted review uses marked mtime fallback; known baseline failures never report no changes', async t => {
  const { root, write } = await fixture(t);
  await write(latest); await write('design/gdd/combat.md');
  await utimes(join(root, latest), 100, 100); await utimes(join(root, 'design/gdd/combat.md'), 200, 200);
  const fallback = await readReviewScope(root, async () => '');
  assert.equal(fallback.basis, 'mtime'); assert.match(fallback.warnings[0], /no reachable Git commit/);
  const base = 'a'.repeat(40);
  for (const broken of ['timeout', 'malformed status', 'truncated diff', 'truncated rename']) {
    const result = await readReviewScope(root, async (_root, args) => {
      if (args[0] === 'log') return base + '\n';
      if (args[0] === 'rev-parse') return '\n';
      if (broken === 'timeout') throw new Error('Process timed out');
      if (args[0] === 'diff') return broken === 'truncated diff' ? 'design/gdd/combat.md' : '';
      return broken === 'truncated rename' ? 'R  design/gdd/combat.md\0' : 'garbage\0';
    });
    assert.equal(result.basis, 'unavailable', broken); assert.equal(result.exitCode, 3);
    assert.equal(result.changed, null); assert.deepEqual(result.dependencies, []);
    assert.ok(result.reason);
  }
});

test('linked GDD directory is rejected and unreadable changed input cannot yield an empty success', async t => {
  const { root, write } = await fixture(t);
  await write('outside/combat.md'); await write('design/placeholder');
  await symlink(join(root, 'outside'), join(root, 'design/gdd'), process.platform === 'win32' ? 'junction' : 'dir');
  await assert.rejects(readReviewScope(root), { code: 'UNSAFE_PATH' });
  await rm(join(root, 'design/gdd'));
  await write(latest); await write('design/gdd/combat.md');
  const result = await readReviewScope(root, async (_root, args) => {
    if (args[0] === 'log') return 'b'.repeat(40);
    if (args[0] === 'rev-parse') return '\n';
    if (args[0] === 'diff') return 'design/gdd/combat.md\0';
    await rm(join(root, 'design/gdd/combat.md'));
    return '';
  });
  assert.equal(result.changed, null); assert.equal(result.exitCode, 3);
  assert.match(result.reason, /could not be completely observed/);
  assert.equal(await readFile(join(root, latest), 'utf8'), '# System\n');
});
