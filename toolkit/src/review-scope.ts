import { execFile } from 'node:child_process';
import type { Dirent } from 'node:fs';
import { lstat, readFile, readdir } from 'node:fs/promises';
import { promisify } from 'node:util';
import { StudioError } from './contract.js';
import { canonicalRoot, safePath } from './files.js';

const execute = promisify(execFile);
const governance = new Set(['game-concept.md', 'systems-index.md', 'game-pillars.md', 'gameplay-tags.md',
  'fixture-swap-ledger.md', 'entity-registry.md', 'sound-bible.md']);
const compare = (a: string, b: string) => Buffer.compare(Buffer.from(a), Buffer.from(b));
const glob = ':(glob)design/gdd/*.md';
type GitReader = (root: string, args: string[]) => Promise<string>;

// execFile collects complete UTF-8 output before decoding NUL-delimited paths.
// No shell, network operation, optional index refresh or external diff helpers.
const readGit: GitReader = async (root, args) => (await execute('git', [
  '--no-pager', '--no-optional-locks', '-c', 'core.fsmonitor=false', ...args,
], { cwd: root, encoding: 'utf8', timeout: 5000, maxBuffer: 4 * 1024 * 1024,
  env: { ...process.env, LC_ALL: 'C', GIT_TERMINAL_PROMPT: '0' }, windowsHide: true })).stdout;

function nulRecords(text: string): string[] {
  if (!text) return [];
  if (!text.endsWith('\0')) throw new Error('Incomplete NUL-delimited Git output.');
  const records = text.slice(0, -1).split('\0');
  if (records.some(record => !record)) throw new Error('Empty Git path record.');
  return records;
}
function statusPaths(text: string): string[] {
  const records = nulRecords(text), paths: string[] = [];
  for (let index = 0; index < records.length; index++) {
    const record = records[index]!;
    if (!/^[ MADRCU?!]{2} .+$/s.test(record)) throw new Error('Malformed Git status record.');
    paths.push(record.slice(3));
    if (/[RC]/.test(record.slice(0, 2)) && !records[++index]) throw new Error('Missing Git rename/copy source path.');
  }
  return paths;
}
function declaredDependencies(text: string): string[] {
  const dependencies = new Set<string>();
  let active = false;
  for (const line of text.split(/\r?\n/)) {
    // Preserve the source's second-level heading prefix and ASCII filename scan.
    if (line.startsWith('## ')) active = /^dependencies/.test(line.toLowerCase()
      .replace(/^##[\t ]+/, '').replace(/^[0-9]+[.)]?[\t ]*/, ''));
    if (active) for (const match of line.matchAll(/[A-Za-z0-9_-]+\.md/g)) dependencies.add(match[0]);
  }
  return [...dependencies].sort(compare);
}

export async function readReviewScope(input: string, git: GitReader = readGit) {
  const root = await canonicalRoot(input);
  if (!(await lstat(root)).isDirectory()) throw new StudioError('INVALID_ARGUMENT', 'Review scope project must be a directory.');
  const directory = await safePath(root, 'design/gdd');
  let entries: Dirent[];
  try { entries = await readdir(directory, { withFileTypes: true }); }
  catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
    entries = [];
  }
  // Like find -type f in the source, ignore links and nested directories.
  const documents = entries.filter(entry => entry.isFile() && entry.name.endsWith('.md'))
    .map(entry => `design/gdd/${entry.name}`).sort(compare);
  const reports = documents.filter(path => /^design\/gdd\/gdd-cross-review-.*\.md$/.test(path));
  const systemGdds = documents.filter(path => !reports.includes(path) && !governance.has(path.slice('design/gdd/'.length)));
  const priorReview = reports.at(-1) ?? null;
  const result = { project: root, qualityAssessed: false, systemGdds, priorReview,
    fullReviewRequired: priorReview === null, basis: 'full' as 'full' | 'git' | 'mtime' | 'unavailable',
    baselineCommit: null as string | null, changed: systemGdds as string[] | null,
    dependencies: [] as { source: string; target: string }[],
    warnings: [] as string[], reason: null as string | null, exitCode: 0 };
  // Full scope needs no dependency expansion, matching the source's early exit.
  if (!priorReview) return result;
  result.changed = null;
  let baseline = '';
  try { baseline = (await git(root, ['log', '-1', '--format=%H', '--no-show-signature', '--', priorReview])).trim(); }
  catch (error) {
    result.warnings.push(`Git review history unavailable; using file modification times: ${(error as Error).message}`);
  }
  try {
    if (baseline) {
      if (!/^(?:[a-f0-9]{40}|[a-f0-9]{64})$/.test(baseline)) throw new Error('Invalid Git baseline commit.');
      result.baselineCommit = baseline;
      const prefixText = await git(root, ['rev-parse', '--show-prefix']);
      // Remove only Git's output newline, preserving valid spaces/newlines in directories.
      const prefix = prefixText.replace(/\r?\n$/, '');
      const diff = nulRecords(await git(root, ['diff', '--no-ext-diff', '--no-textconv', '--name-only', '-z', '--relative', baseline, '--', glob]));
      const status = statusPaths(await git(root, ['status', '--porcelain=v1', '-z', '--untracked-files=all', '--', glob]));
      const changed = new Set([...diff, ...status.filter(path => path.startsWith(prefix)).map(path => path.slice(prefix.length))]);
      result.changed = systemGdds.filter(path => changed.has(path));
      result.basis = 'git';
    } else {
      result.basis = 'mtime';
      if (!result.warnings.length) result.warnings.push('Prior review has no reachable Git commit; using file modification times.');
      const reviewTime = (await lstat(await safePath(root, priorReview))).mtimeMs;
      const changed: string[] = [];
      for (const path of systemGdds) if ((await lstat(await safePath(root, path))).mtimeMs > reviewTime) changed.push(path);
      result.changed = changed;
    }
    for (const path of result.changed) {
      const absolute = await safePath(root, path);
      if (!(await lstat(absolute)).isFile()) throw new Error(`GDD is no longer a regular file: ${path}`);
      for (const target of declaredDependencies(await readFile(absolute, 'utf8'))) result.dependencies.push({ source: path, target });
    }
  } catch (error) {
    result.basis = 'unavailable'; result.changed = null; result.dependencies = []; result.exitCode = 3;
    result.reason = `Review scope could not be completely observed: ${(error as Error).message}`;
  }
  return result;
}
