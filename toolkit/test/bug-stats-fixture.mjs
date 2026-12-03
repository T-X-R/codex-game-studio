import { mkdtemp, mkdir, writeFile, rm, realpath } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';

export const today = '2024-03-01';
export async function fixture(t) {
  const root = await realpath(await mkdtemp(join(tmpdir(), 'studio-bug-stats 空间 ')));
  t.after(() => rm(root, { recursive: true, force: true }));
  const write = async (path, text) => { await mkdir(dirname(join(root, path)), { recursive: true }); await writeFile(join(root, path), text); };
  await write('project.yaml', 'engine:\n  name: Web\n');
  return { root, write };
}
export async function populated(t) {
  const data = await fixture(t), { write } = data;
  await write('production/qa/bugs/BUG-0001.md', '**ID**: bug-42: owner ID\n**Title**: Cr**ash\t now\n**Severity**: S1 — Critical\n**Priority**: P2 (soon)\n**Status**: Open\n**Reported**: on 2024-02-28\n- **System**: Combat\n## Fix Record\n**Status**: Closed\n');
  await write('production/qa/bugs/BUG-0002.md', '**Severity**: S4\r\n**Status**: Verified Fixed (QA)\r\n**Reported**: 2020-01-01\r\n**System**: Combat\r\n');
  await write('production/qa/bugs/bug-0003.md', '');
  await write('production/qa/bugs/BUG-0004.md', '```text\n**Status**: Closed\n**Severity**: S1\n~~~\n> - **Severity**: [S1 / S2 / S3 / S4]\n**Priority**: [P1 / P2]\n**Status**: Closedness\n**Reported**: 2024-02-29\n**System**: UI\n');
  await write('production/qa/bugs/nested/BUG-0005.md', '**Severity**: s2-major\n**Status**: In Progress\n**Reported**: 2024-03-02\n**System**: Combat\n');
  await write('production/qa/bugs/BUG-0006-extra.md', '**Status**:\n**Status**: Closed\n**Severity**: S3\n');
  await write('production/qa/bugs/BUG-0007.MD', '**Status**: CLOSED!\n');
  await write('production/qa/bugs/bug-triage-2024.md', '**Severity**: S1\n**Status**: Open\n');
  return data;
}

