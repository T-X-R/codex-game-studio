// Optional maintainer comparison. Bash is deliberately not part of *.test.mjs.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { copyFile, mkdir, rm, utimes } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readReviewScope } from '../dist/review-scope.js';
import { committed, latest } from './review-scope-fixture.mjs';
const cleanups = [];
try {
  const { root, write, git } = await committed({ after: fn => cleanups.push(fn) });
  const script = '.claude/scripts/review-scope.sh';
  await mkdir(join(root, '.claude/scripts'), { recursive: true });
  await copyFile(fileURLToPath(new URL('../../.claude/scripts/review-scope.sh', import.meta.url)), join(root, script));
  await write('design/gdd/combat.md', '## 6. Dependencies\ninventory.md missing-system.md\n### Fine detail\nextra.md\n## Rules\nnot-a-dependency.md\n');
  git('mv', 'design/gdd/old name.md', 'design/gdd/new name.md');
  await write('design/gdd/untracked space.md');
  await write('design/gdd/nested/ignored.md'); await write('design/gdd/sound-bible.md');
  await rm(join(root, 'design/gdd/deleted.md'));
  const compare = async expectedBasis => {
    const output = execFileSync('bash', [script], { cwd: root, encoding: 'utf8', env: { ...process.env, LC_ALL: 'C' } });
    const actual = await readReviewScope(root);
    assert.equal(actual.basis, expectedBasis);
    const prior = output.match(/^PRIOR_REVIEW: (.+)$/m)[1];
    assert.equal(actual.priorReview ?? 'NONE (full review required)', prior);
    const changedSection = output.split('CHANGED:\n')[1].split('DEPS ')[0];
    const changed = changedSection.split('\n').filter(line => line.startsWith('  ') && !line.startsWith('  (')).map(line => line.slice(2));
    assert.deepEqual(actual.changed, changed);
    const deps = [...output.matchAll(/^  (.+) -> (.+)$/gm)].map(match => ({ source: `design/gdd/${match[1]}`, target: match[2] }));
    assert.deepEqual(actual.dependencies, deps);
    console.log(`review-scope source parity: ${expectedBasis}, ${changed.length} GDDs, ${deps.length} dependencies`);
  };
  await compare('git');
  await rm(join(root, '.git'), { recursive: true });
  await utimes(join(root, latest), 200, 200);
  for (const path of ['combat.md', 'new name.md', 'untracked space.md']) await utimes(join(root, 'design/gdd', path), 201, 201);
  await utimes(join(root, 'design/gdd/inventory.md'), 100, 100);
  await compare('mtime');
  await rm(join(root, latest));
  await compare('full');
} finally { for (const cleanup of cleanups) await cleanup(); }
