import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import { resolve } from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { appendBlock } from './attach.js';
import { readConfig } from './config.js';
import { StudioError } from './contract.js';
import { canonicalRoot, hash, readText, safePath } from './files.js';
import { applyInstall, describePlan, loadManifest, planInstall } from './install.js';
import { metadata } from './metadata.js';
import { inspectRuntime, npmPath, runtimeLocation, type RuntimePointer } from './runtime.js';
import { compareVersions, readUpgradeArchive } from './upgrade-archive.js';

const execute = promisify(execFile);

/** Prepare a complete file diff without staging, network access or project writes. */
export async function prepareUpgrade(projectInput: string, version: string, archiveInput: string, offline = false) {
  compareVersions(version, version);
  const project = await canonicalRoot(projectInput);
  const runtime = await inspectRuntime(project);
  if (runtime.state === 'installing') throw new StudioError('INSTALL_LOCKED', 'Wait for installation or recover it after its writer exits', 4);
  if (!runtime.expectedVersion) throw new StudioError('NEEDS_INPUT', 'Attach this project before upgrading it', 4);
  const { manifest, content } = await loadManifest(project);
  if (content === null || manifest.version !== runtime.expectedVersion) throw new StudioError('INVALID_INSTALLATION', 'Installation ownership and the runtime pin must agree before upgrading', 4);
  if (compareVersions(version, runtime.expectedVersion) < 0) throw new StudioError('UNSUPPORTED_MIGRATION', 'Toolkit downgrades are not supported; preserve the current installation', 4);
  const config = await readConfig(await safePath(project, 'project.yaml'));
  if (config.schema_version !== undefined && config.schema_version !== 1) throw new StudioError('UNSUPPORTED_MIGRATION', 'Only project configuration schema 1 is supported; no schema rollback is inferred', 4);
  const archive = resolve(archiveInput);
  const archiveBytes = await readFile(archive);
  const archiveHash = hash(archiveBytes);
  const bundle = readUpgradeArchive(archiveBytes, version);
  const location = await runtimeLocation(project, runtime.expectedVersion);
  if (version === runtime.expectedVersion) {
    const oldHash = location.pointer?.archiveHash ?? await readFile(await safePath(project, '.game-studio/runtime.tgz')).then(hash, error => {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') return null;
      throw error;
    });
    if (oldHash && oldHash !== archiveHash) throw new StudioError('FILE_CONFLICT', 'The same toolkit version cannot be replaced with a different archive', 4);
  }
  const reuse = runtime.state === 'ready' && location.pointer?.version === version && location.pointer.archiveHash === archiveHash;
  const pointer: RuntimePointer = reuse ? location.pointer! : { schemaVersion: 1, version, directory: `runtimes/${randomUUID()}`, archiveHash };
  const relativeRoot = `.game-studio/${pointer.directory}`;
  const packageText = (await readText(await safePath(project, '.game-studio/package.json')))!;
  const packageValue = JSON.parse(packageText);
  packageValue.dependencies[metadata.name] = version;
  const files: Record<string, string> = {
    // First install the guarded launcher; subsequent changes are hidden behind the journal.
    '.game-studio/run.cjs': bundle.launcher,
    ...bundle.integration,
    '.game-studio/package.json': `${JSON.stringify(packageValue, null, 2)}\n`,
    '.game-studio/runtime.json': `${JSON.stringify(pointer, null, 2)}\n`,
  };
  const merges: Record<string, string> = {};
  for (const [path, block, start, end] of [
    ['AGENTS.md', bundle.agents, '<!-- game-studio:start -->', '<!-- game-studio:end -->'],
    ['.gitignore', bundle.ignores, '# game-studio:start', '# game-studio:end'],
  ] as const) {
    if (!block.startsWith(start) || !block.endsWith(end)) throw new StudioError('INVALID_ARCHIVE', `Invalid managed marker template for ${path}`, 4);
    const before = await readText(await safePath(project, path));
    files[path] = appendBlock(before, block, start, end);
    if (before !== null) merges[path] = before;
  }
  const retired = Object.keys(manifest.files).filter(path =>
    (path.startsWith('.agents/skills/game-studio-') || path.startsWith('.codex/agents/game-studio-')) && !Object.hasOwn(files, path));
  const plan = await planInstall(project, files, version, merges, retired);
  return { project, version, fromVersion: runtime.expectedVersion, archive, archiveHash, archiveBytes, bundle,
    relativeRoot, pointer, reuse, offline, plan };
}

type PreparedUpgrade = Awaited<ReturnType<typeof prepareUpgrade>>;

/** Stage an independent generation. Never install npm dependencies into the live runtime. */
export async function stageUpgrade(prepared: PreparedUpgrade) {
  if (prepared.reuse) return;
  const { project, relativeRoot, archiveBytes, version } = prepared;
  const root = await safePath(project, relativeRoot);
  await mkdir(await safePath(project, '.game-studio/runtimes'), { recursive: true });
  await mkdir(root, { mode: 0o700 }); // Exclusive UUID directory; only our created directory may be removed.
  try {
    await writeFile(await safePath(project, `${relativeRoot}/runtime.tgz`), archiveBytes, { flag: 'wx' });
    const pinned = { name: 'game-studio-project-runtime', private: true, dependencies: { [metadata.name]: version } };
    const staging = { ...pinned, dependencies: { [metadata.name]: 'file:runtime.tgz' } };
    await writeFile(await safePath(project, `${relativeRoot}/package.json`), `${JSON.stringify(staging, null, 2)}\n`, { flag: 'wx' });
    const args = [await npmPath(), 'install', '--ignore-scripts', '--no-audit', '--no-fund', '--engine-strict', ...(prepared.offline ? ['--offline'] : [])];
    await execute(process.execPath, args, { cwd: root, timeout: 120_000, maxBuffer: 2 * 1024 * 1024,
      env: { ...process.env, npm_config_ignore_scripts: 'true' } });
    // Verify the staged toolkit's bytes, not just the version claimed by package.json.
    for (const [path, expected] of prepared.bundle.files) {
      const installed = await safePath(project, `${relativeRoot}/node_modules/${metadata.name}/${path.slice('package/'.length)}`);
      if (!(await readFile(installed)).equals(expected)) throw new StudioError('RUNTIME_MISMATCH', `Staged toolkit differs from its archive: ${path}`, 4);
    }
    const lockPath = await safePath(project, `${relativeRoot}/package-lock.json`);
    const lock = JSON.parse((await readText(lockPath))!);
    if (lock.lockfileVersion !== 3 || !lock.packages?.[`node_modules/${metadata.name}`] || lock.packages[`node_modules/${metadata.name}`].version !== version) throw new StudioError('RUNTIME_MISMATCH', 'npm did not produce the expected exact toolkit lock', 4);
    lock.packages[''].dependencies = pinned.dependencies;
    lock.packages[`node_modules/${metadata.name}`].resolved = 'file:runtime.tgz';
    await writeFile(await safePath(project, `${relativeRoot}/package.json`), `${JSON.stringify(pinned, null, 2)}\n`);
    await writeFile(lockPath, `${JSON.stringify(lock, null, 2)}\n`);
    const entry = await safePath(project, `${relativeRoot}/node_modules/${metadata.name}/dist/cli.js`);
    const probe = await execute(process.execPath, [entry, 'version', '--json'], { cwd: root, timeout: 30_000, maxBuffer: 1024 * 1024 });
    const reported = JSON.parse(probe.stdout);
    if (reported.schemaVersion !== 1 || reported.command !== 'version' || reported.status !== 'ok' ||
        reported.data?.name !== metadata.name || reported.data?.version !== version) {
      throw new StudioError('RUNTIME_MISMATCH', 'Staged CLI did not report the expected version contract', 4);
    }
  } catch (error) {
    await rm(root, { recursive: true, force: true });
    if (error instanceof StudioError) throw error;
    throw new StudioError('UPGRADE_STAGE_FAILED', `Could not prepare the target runtime; the active installation is unchanged: ${(error as Error).message.slice(0, 1000)}`, 3);
  }
}

export async function upgradeProject(project: string, version: string, archive: string, dryRun = false, offline = false) {
  const prepared = await prepareUpgrade(project, version, archive, offline);
  const result = { ...describePlan(prepared.plan), fromVersion: prepared.fromVersion, archive: prepared.archive,
    archiveHash: prepared.archiveHash, runtimeDirectory: prepared.relativeRoot, dryRun,
    preparation: prepared.reuse ? null : { writes: [prepared.relativeRoot], network: !offline,
      processes: ['npm install --ignore-scripts --no-audit --no-fund --engine-strict' + (offline ? ' --offline' : ''),
        'node <staged toolkit>/dist/cli.js version --json'] },
    retained: ['Previous runtime generations and legacy dependencies', 'Installation rollback backups', 'Game files and unrelated configuration'] };
  if (dryRun || prepared.plan.changes.length === 0) return result;
  await stageUpgrade(prepared);
  try { await applyInstall(prepared.plan); }
  catch (error) {
    // Keep generations referenced by a journal or a committed pointer, including a lock-release failure.
    const active = await readText(await safePath(prepared.project, '.game-studio/runtime.json'));
    const committedPointer = prepared.plan.changes.find(change => change.path === '.game-studio/runtime.json')?.after;
    if (!prepared.reuse && active !== committedPointer && await readText(await safePath(prepared.project, '.game-studio/transaction.json')) === null) {
      await rm(await safePath(prepared.project, prepared.relativeRoot), { recursive: true, force: true });
    }
    throw error;
  }
  if ((await inspectRuntime(prepared.project)).state !== 'ready') throw new StudioError('RUNTIME_MISMATCH', 'Upgrade activation did not resolve the staged runtime; preserve backups and inspect the installation', 4);
  return result;
}
