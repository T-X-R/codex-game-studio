import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { tmpdir } from 'node:os';
export async function fixture(t) {
  const root = await mkdtemp(join(tmpdir(), 'review-scope-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const write = async (path, text = '# System\n') => { await mkdir(dirname(join(root, path)), { recursive: true }); await writeFile(join(root, path), text); };
  const git = (...args) => execFileSync('git', ['-c', `core.hooksPath=${join(root, 'disabled-hooks')}`, '-c', 'commit.gpgsign=false',
    '-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.invalid', ...args], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  await write('project.yaml', 'name: Review Fixture\n');
  return { root, write, git };
}
export const latest = 'design/gdd/gdd-cross-review-2025-02-01.md';
export async function committed(t, prefix = '') {
  const f = await fixture(t);
  f.git('init', '--quiet');
  await f.write(prefix + latest);
  await f.write(prefix + 'design/gdd/combat.md', '## Dependencies\ninventory.md\n');
  await f.write(prefix + 'design/gdd/inventory.md', '## Dependencies\ncrafting.md\n');
  await f.write(prefix + 'design/gdd/old name.md');
  await f.write(prefix + 'design/gdd/deleted.md');
  f.git('add', '.'); f.git('commit', '--quiet', '-m', 'Synthetic baseline');
  assert.match(f.git('rev-parse', 'HEAD').trim(), /^[a-f0-9]{40,64}$/);
  return f;
}
