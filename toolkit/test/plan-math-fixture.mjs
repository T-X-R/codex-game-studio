import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { tmpdir } from 'node:os';
export async function fixture(t) {
  const root = await mkdtemp(join(tmpdir(), 'plan-math-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const write = async (path, text = '') => { await mkdir(dirname(join(root, path)), { recursive: true }); await writeFile(join(root, path), text); };
  await write('project.yaml', 'name: Planning fixture\n');
  return { root, write };
}
export const progressText = `sprint: "003" # note
start: 2026-11-01
end: 2026-11-11
updated: '2026-11-04'
stories:
  - path: story-001.md
    status: done
    priority: must-have
  - status: in-progress
    priority: must-have
  - status: blocked
    priority: should-have
  - status: waiting # kept as other
other-section:
  - status: done
`;
