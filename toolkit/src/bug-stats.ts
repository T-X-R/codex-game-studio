import { lstat, readFile, readdir, realpath } from 'node:fs/promises';
import { basename, relative, resolve, sep } from 'node:path';
import { StudioError } from './contract.js';
import { safePath } from './files.js';

interface Bug {
  id: string; path: string; severity: string | null; priority: string | null; state: 'OPEN' | 'CLOSED';
  status: string; reported: string | null; ageDays: number | null; system: string; title: string;
}
const compare = (a: string, b: string) => Buffer.compare(Buffer.from(a), Buffer.from(b));
const lower = (text: string) => text.replace(/[A-Z]/g, letter => letter.toLowerCase());
const trim = (text: string) => text.replace(/^[ \t]+|[ \t]+$/g, '');
const clean = (text = '') => trim(text.replaceAll('\t', ' ')) || '-';
// Preserve the source's day arithmetic, including future and noncalendar Reported values.
function days(date: string) {
  let [year, month, day] = date.split('-').map(Number) as [number, number, number];
  if (month <= 2) { year--; month += 12; }
  return 365 * year + Math.trunc(year / 4) - Math.trunc(year / 100) + Math.trunc(year / 400)
    + Math.trunc((153 * (month - 3) + 2) / 5) + day;
}
function localToday() {
  const date = new Date();
  return `${String(date.getFullYear()).padStart(4, '0')}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}
function parseBug(path: string, text: string, today: string): Bug {
  const fields = new Map<string, string>();
  let fenced = false;
  for (const raw of text.split('\n')) {
    const line = raw.replace(/\r$/, '');
    if (/^[ \t]*(```|~~~)/.test(line)) { fenced = !fenced; continue; }
    if (fenced) continue;
    const normalized = line.replace(/^[ \t]+/, '').replace(/^> /, '').replace(/^- /, '').replaceAll('*', '');
    const match = /^(ID|Title|Severity|Priority|Status|Reported|System):(.*)$/i.exec(normalized);
    if (match && !fields.has(lower(match[1]!))) fields.set(lower(match[1]!), trim(match[2]!));
  }
  const level = (field: string, pattern: RegExp) => {
    const value = fields.get(field) ?? '';
    return value.startsWith('[') ? null : value.match(pattern)?.[0].toUpperCase() ?? null;
  };
  const id = fields.get('id')?.match(/^[A-Za-z]+-[0-9]+/)?.[0].toUpperCase() ?? basename(path).replace(/\.md$/, '');
  const status = clean(fields.get('status'));
  const reported = fields.get('reported')?.match(/[0-9]{4}-[0-9]{2}-[0-9]{2}/)?.[0] ?? null;
  return { id, path, severity: level('severity', /[Ss][1-4]/), priority: level('priority', /[Pp][1-4]/),
    state: /^(closed|verified fixed)([^a-z]|$)/.test(lower(fields.get('status') ?? '')) ? 'CLOSED' : 'OPEN',
    status, reported, ageDays: reported === null ? null : days(today) - days(reported),
    system: clean(fields.get('system')), title: clean(fields.get('title')) };
}

/** Read source-compatible bug observations; status policy remains with the consuming workflow. */
export async function readBugStats(project: string, directories: string[] = [], today = localToday()) {
  if (!/^[0-9]{4}-[01][0-9]-[0-3][0-9]$/.test(today)) throw new StudioError('INVALID_ARGUMENT', '--today must have the source YYYY-MM-DD shape');
  const root = await realpath(project), paths = new Set<string>(), missingPaths = new Set<string>();
  if (!(await lstat(root)).isDirectory()) throw new StudioError('INVALID_ARGUMENT', 'Bug statistics project root must be a directory');
  const locate = (path: string) => path ? safePath(root, path) : Promise.resolve(root);
  const visit = async (path: string, recursive: boolean): Promise<void> => {
    const absolute = await locate(path);
    let entry;
    try { entry = await lstat(absolute); }
    catch (error) {
      if (['ENOENT', 'ENOTDIR'].includes((error as NodeJS.ErrnoException).code ?? '')) { missingPaths.add(path); return; }
      throw error;
    }
    if (entry.isFile()) { if (/^bug-[0-9].*\.md$/i.test(basename(path))) paths.add(path); return; }
    if (!entry.isDirectory()) return;
    for (const child of await readdir(absolute, { withFileTypes: true })) {
      const next = path ? `${path}/${child.name}` : child.name;
      if (child.isDirectory() && recursive) await visit(next, true);
      else if (child.isFile() && /^bug-[0-9].*\.md$/i.test(child.name)) paths.add(next);
    }
  };
  for (const directory of directories.length ? directories : ['production/qa/bugs']) {
    if (!directory) throw new StudioError('INVALID_ARGUMENT', 'Bug search paths must be nonempty');
    const path = relative(root, resolve(root, directory)).split(sep).join('/');
    await visit(path, directories.length > 0);
  }
  const bugs: Bug[] = [];
  for (const path of [...paths].sort(compare)) bugs.push(parseBug(path, await readFile(await safePath(root, path), 'utf8'), today));
  const counts = { bugs: bugs.length, open: 0, closed: 0, openBySeverity: { S1: 0, S2: 0, S3: 0, S4: 0, unrated: 0 } };
  const statuses = new Map<string, number>(), systems = new Map<string, { system: string; open: number; highSeverity: number }>();
  let oldestOpen: { id: string; ageDays: number } | null = null;
  for (const bug of bugs) {
    statuses.set(bug.status, (statuses.get(bug.status) ?? 0) + 1);
    if (bug.state === 'CLOSED') { counts.closed++; continue; }
    counts.open++;
    counts.openBySeverity[(bug.severity ?? 'unrated') as keyof typeof counts.openBySeverity]++;
    const system = systems.get(bug.system) ?? { system: bug.system, open: 0, highSeverity: 0 };
    system.open++; if (bug.severity === 'S1' || bug.severity === 'S2') system.highSeverity++;
    systems.set(bug.system, system);
    if (bug.ageDays !== null && (oldestOpen === null || bug.ageDays > oldestOpen.ageDays)) oldestOpen = { id: bug.id, ageDays: bug.ageDays };
  }
  return { project: root, qualityAssessed: false, today,
    scope: directories.length ? directories.join(',') : 'production/qa/bugs/BUG-*.md',
    openRule: 'status other than Closed or Verified Fixed', counts,
    statuses: [...statuses].sort(([a], [b]) => compare(a, b)).map(([status, count]) => ({ status, count })),
    systems: [...systems.values()].sort((a, b) => b.open - a.open || compare(a.system, b.system)),
    oldestOpen, bugs, missingPaths: [...missingPaths].sort(compare) };
}
