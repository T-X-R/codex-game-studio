import { lstat, readFile, readdir, realpath } from 'node:fs/promises';
import { extname, relative, resolve, sep } from 'node:path';
import { readSettings } from './config.js';
import { StudioError } from './contract.js';
import { excludedCodeDirectories, resolveEngineRow } from './engine.js';
import { safePath } from './files.js';

interface Options { paths?: string[]; long?: string | number; exclude?: string[] }
interface CodeRoot { value: unknown; state: string; source: string; reason?: string }
type Observation = { kind: 'MARK' | 'DEBUG' | 'PLACEHOLDER'; value: string; path: string; line: number }
  | { kind: 'LONG'; path: string; lines: number };
const extensions = new Set(['.gd', '.cs', '.cpp', '.cc', '.c', '.h', '.hpp', '.rs', '.py', '.js', '.ts', '.lua', '.java', '.kt']);
const compare = (a: string, b: string) => Buffer.compare(Buffer.from(a), Buffer.from(b));
const lower = (text: string) => text.replace(/[A-Z]/g, letter => letter.toLowerCase());
const characterClasses: Record<string, string> = {
  alnum: 'A-Za-z0-9', alpha: 'A-Za-z', blank: '\\x09\\x20', cntrl: '\\x00-\\x1f\\x7f',
  digit: '0-9', graph: '\\x21-\\x7e', lower: 'a-z', print: '\\x20-\\x7e',
  punct: '\\x21-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\x7e', space: '\\x09-\\x0d\\x20',
  upper: 'A-Z', xdigit: 'A-Fa-f0-9',
};
function exclusion(pattern: string) {
  // Preserve the shell helper's byte-oriented glob-to-ERE conversion, including bracket expressions.
  let regex = '^', inClass = false;
  const bytes = Buffer.from(pattern).toString('latin1');
  for (let i = 0; i < bytes.length; i++) {
    const char = bytes[i]!;
    if (inClass && bytes.startsWith('[:', i)) {
      const end = bytes.indexOf(':]', i + 2), name = bytes.slice(i + 2, end);
      if (end < 0 || !Object.hasOwn(characterClasses, name)) throw new StudioError('INVALID_ARGUMENT', `Invalid exclusion character class: ${pattern}`);
      regex += characterClasses[name]; i = end + 1; continue;
    }
    if (char === '[') inClass = true;
    if (char === ']') inClass = false;
    regex += char === '*' ? '.*' : char === '?' ? '.' : '\\.+()^$|{}'.includes(char) ? `\\${char}` : char;
  }
  try { return new RegExp(`${regex}$`); }
  catch { throw new StudioError('INVALID_ARGUMENT', `Invalid exclusion pattern: ${pattern}`); }
}
function debugCall(line: string, extension: string) {
  const bounded = (pattern: string) => new RegExp(`(^|[^A-Za-z0-9_.])(${pattern})\\(`).exec(line)?.[2];
  switch (extension) {
    case '.gd': return bounded('print_rich|print_debug|printraw|printt|prints|print');
    case '.cs': return /Debug\.Log[A-Za-z]*\(/.exec(line)?.[0].slice(0, -1) ?? bounded('print');
    case '.c': case '.cc': case '.cpp': case '.h': case '.hpp':
      return /UE_LOG\(|AddOnScreenDebugMessage\(/.exec(line)?.[0].slice(0, -1) ?? bounded('printf');
    case '.js': case '.ts': return /console\.(log|debug)\(/.exec(line)?.[0].slice(0, -1)
      ?? /(^|[^A-Za-z0-9_])(debugger)([^A-Za-z0-9_]|$)/.exec(line)?.[2];
    case '.py': case '.lua': return bounded('print');
    case '.rs': return /(eprintln|println|dbg)!\(/.exec(line)?.[0].slice(0, -1);
    case '.java': case '.kt': return /System\.out\.print[a-z]*\(/.exec(line)?.[0].slice(0, -1) ?? bounded('println');
    default: return undefined;
  }
}

/** Read code markers, not release blockers or semantic code quality. */
export async function readCodeMarkers(project: string, options: Options = {}) {
  const threshold = String(options.long ?? 500), long = Number(threshold);
  if (!/^[0-9]+$/.test(threshold) || !Number.isSafeInteger(long)) throw new StudioError('INVALID_ARGUMENT', '--long requires a nonnegative safe whole number');
  const exclude = options.exclude ?? [], patterns = exclude.filter(Boolean).map(exclusion);
  const root = await realpath(project);
  if (!(await lstat(root)).isDirectory()) throw new StudioError('INVALID_ARGUMENT', 'Marker scan project root must be a directory');
  const counts = { scannedFiles: 0, scannedLines: 0, todo: 0, fixme: 0, hack: 0, debug: 0, placeholder: 0, longFiles: 0 };
  const result = { project: root, qualityAssessed: false, assessed: true, reason: null as string | null,
    scope: [] as string[], codeRoot: null as CodeRoot | null, longThreshold: long, exclude, warnings: [] as string[],
    counts, files: [] as string[], missingPaths: [] as string[], observations: [] as Observation[] };
  let paths = options.paths ?? [], prune = false;
  if (!paths.length) {
    const { settings, warnings } = await readSettings(root, ['engine.name', 'engine.code_root', 'engine.test_root']);
    result.warnings = warnings;
    result.codeRoot = (await resolveEngineRow(root, settings) as unknown as { code_root: CodeRoot }).code_root;
    if (!['available', 'missing'].includes(result.codeRoot.state) || typeof result.codeRoot.value !== 'string') {
      result.assessed = false; result.reason = result.codeRoot.reason ?? 'Game code root is unset; configure the engine or pass an explicit path';
      return result;
    }
    paths = [result.codeRoot.value]; prune = result.codeRoot.value === '.';
  }
  result.scope = paths;
  const selected = new Set<string>(), missing = new Set<string>();
  const visit = async (path: string): Promise<void> => {
    const absolute = path ? await safePath(root, path) : root;
    let entry;
    try { entry = await lstat(absolute); }
    catch (error) {
      if (['ENOENT', 'ENOTDIR'].includes((error as NodeJS.ErrnoException).code ?? '')) { missing.add(path); return; }
      throw error;
    }
    if (entry.isFile()) { if (extensions.has(extname(path))) selected.add(path); return; }
    if (!entry.isDirectory()) return;
    for (const child of await readdir(absolute, { withFileTypes: true })) {
      if (!path && prune && excludedCodeDirectories.includes(child.name)) continue;
      const next = path ? `${path}/${child.name}` : child.name;
      if (child.isDirectory()) await visit(next);
      else if (child.isFile() && extensions.has(extname(child.name))) selected.add(next);
    }
  };
  for (const input of paths) {
    if (!input) throw new StudioError('INVALID_ARGUMENT', 'Marker scan paths must be nonempty');
    await visit(relative(root, resolve(root, input)).split(sep).join('/'));
  }
  result.files = [...selected].sort(compare).filter(path => !patterns.some(pattern => pattern.test(Buffer.from(path).toString('latin1'))));
  result.missingPaths = [...missing].sort(compare);
  counts.scannedFiles = result.files.length;
  for (const path of result.files) {
    const text = await readFile(await safePath(root, path), 'utf8');
    const lines = text ? text.split('\n') : [];
    if (text.endsWith('\n')) lines.pop();
    counts.scannedLines += lines.length;
    for (const [index, raw] of lines.entries()) {
      const line = raw.replace(/\r$/, ''), number = index + 1;
      for (const match of line.matchAll(/(?<![A-Za-z0-9_])(TODO|FIXME|HACK)(?![A-Za-z0-9_])/g)) {
        const value = match[1]!; counts[lower(value) as 'todo' | 'fixme' | 'hack']++;
        result.observations.push({ kind: 'MARK', value, path, line: number });
      }
      const call = debugCall(line, extname(path));
      if (call) { counts.debug++; result.observations.push({ kind: 'DEBUG', value: call, path, line: number }); }
      const placeholder = /placeholder|temp_|wip_/.exec(lower(line))?.[0];
      if (placeholder) { counts.placeholder++; result.observations.push({ kind: 'PLACEHOLDER', value: placeholder, path, line: number }); }
    }
    if (lines.length > long) { counts.longFiles++; result.observations.push({ kind: 'LONG', path, lines: lines.length }); }
  }
  return result;
}
