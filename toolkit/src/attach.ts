import { readFile, readdir } from 'node:fs/promises';
import { basename } from 'node:path';
import { stringify } from 'yaml';
import { StudioError } from './contract.js';
import { canonicalRoot, readText, safePath } from './files.js';
import { planInstall } from './install.js';
import { metadata } from './metadata.js';
import { runtimeFiles, inspectRuntime } from './runtime.js';
import { resourceFiles, resourcePath } from './resources.js';
import { readConfig } from './config.js';
import { exists } from './project.js';
import { planConfigMigration } from './config-migrate.js';

export function appendBlock(before: string | null, block: string, start: string, end: string) {
  if (before?.includes(start)) {
    if (before.split(start).length !== 2 || before.split(end).length !== 2 || before.indexOf(end) < before.indexOf(start)) {
      throw new StudioError('FILE_CONFLICT', 'Malformed or duplicate managed integration markers', 4);
    }
    return before.slice(0, before.indexOf(start)) + block + before.slice(before.indexOf(end) + end.length);
  }
  if (before?.includes(end)) throw new StudioError('FILE_CONFLICT', 'Unmatched integration marker', 4);
  return `${before ?? ''}${before && !before.endsWith('\n') ? '\n' : ''}${before ? '\n' : ''}${block}\n`;
}

export async function planAttach(rootInput: string, options: { initialize?: boolean; engine?: string } = {}) {
  const root = await canonicalRoot(rootInput);
  const engines: Record<string, string> = { web: 'Web', godot: 'Godot', unity: 'Unity', unreal: 'Unreal' };
  const engine = options.engine ? engines[options.engine.toLowerCase()] : undefined;
  if (options.engine && !engine) throw new StudioError('INVALID_ARGUMENT', 'Engine must be web, godot, unity, or unreal');
  if (options.initialize) {
    let entries: string[] = [];
    try { entries = await readdir(root); }
    catch (error) { if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error; }
    if (entries.some(entry => !['.git', '.gitignore', 'AGENTS.md'].includes(entry))) {
      throw new StudioError('FILE_CONFLICT', 'init requires a fresh directory; use attach for an existing game', 4);
    }
    if (!engine) throw new StudioError('NEEDS_INPUT', 'Choose --engine web, godot, unity, or unreal', 4);
  }
  await readConfig(await safePath(root, 'project.yaml'));
  if (!options.initialize && await exists(root) && !await exists(await safePath(root, 'project.yaml'))) {
    const migration = await planConfigMigration(root);
    if (migration.action === 'migrate') {
      throw new StudioError('MIGRATION_REQUIRED', 'Legacy settings need explicit migration before attachment. Preview game-studio config migrate --project <directory> --dry-run, then apply the reviewed conversion.', 4);
    }
  }
  const runtime = await inspectRuntime(root);
  if (runtime.expectedVersion && runtime.expectedVersion !== metadata.version) {
    throw new StudioError('UNSUPPORTED_MIGRATION', 'This project pins a different toolkit version. Attach cannot silently upgrade it; use its matching archive.', 4);
  }
  const files = await runtimeFiles();
  const pointer = (await readFile(await resourcePath('studio/codex/AGENTS.md.template'), 'utf8')).trimEnd();
  const ignores = (await readFile(await resourcePath('studio/codex/gitignore.template'), 'utf8')).trimEnd();
  const merges: Record<string, string> = {};
  for (const [path, block, start, end] of [
    ['AGENTS.md', pointer, '<!-- game-studio:start -->', '<!-- game-studio:end -->'],
    ['.gitignore', ignores, '# game-studio:start', '# game-studio:end'],
  ] as const) {
    const before = await readText(await safePath(root, path));
    files[path] = appendBlock(before, block, start, end);
    if (before !== null) merges[path] = before;
  }
  for (const prefix of ['.agents/skills', '.codex/agents']) {
    try { await resourcePath(prefix); }
    catch (error) { if (error instanceof StudioError && error.code === 'RESOURCE_MISSING') continue; throw error; }
    for (const [path, content] of Object.entries(await resourceFiles(prefix))) files[`${prefix}/${path}`] = content;
  }
  const plan = await planInstall(root, files, metadata.version, merges);
  if (await readText(await safePath(root, 'project.yaml')) === null) {
    // Project configuration belongs to the game; detach must retain it.
    plan.changes.unshift({ path: 'project.yaml', before: null, after: stringify({ schema_version: 1,
      project: { name: basename(root), ...(options.initialize ? { stage: 'Concept' } : {}) },
      ...(engine ? { engine: { name: engine } } : {}), modes: { automation: 'guided', rigor: 'minimal' } }) });
  }
  return plan;
}
