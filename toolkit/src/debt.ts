import { readFile, realpath } from 'node:fs/promises';
import { StudioError } from './contract.js';
import { safePath } from './files.js';
import { planDays } from './plan-math.js';

const columns = ['ID', 'Category', 'Description', 'Files', 'Effort', 'Impact', 'Priority', 'Status', 'Added', 'Sprint'];
const categories = ['Architecture', 'Code Quality', 'Test', 'Documentation', 'Dependency', 'Performance'];
const impacts = ['Low', 'Med', 'High', 'Critical'], efforts = ['S', 'M', 'L', 'XL'];
const unjudged = (value: string) => ['', '-', '--', '–', '—'].includes(value);
const invalid = (message: string): never => { throw new StudioError('INVALID_ARGUMENT', message); };
const byteOrder = (a: string, b: string) => Buffer.compare(Buffer.from(a), Buffer.from(b));
const normalizePath = (value: string) => value.replaceAll('`', '').trim().replace(/^\.\//, '');
function category(value: string) {
  const key = value.trim().toLowerCase().replace(/ debt$/, '');
  return categories.find(name => name.toLowerCase() === key) ?? (value.trim() || '-');
}
function date(value: string) { planDays(value, value); return value; }
function localToday() {
  const now = new Date();
  return `${String(now.getFullYear()).padStart(4, '0')}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}
function assessment(impact: string, effort: string, strict: boolean) {
  const i = impacts.findIndex(value => value.toLowerCase() === impact.toLowerCase().replace(/^medium$/, 'med')) + 1;
  const e = efforts.indexOf(effort.toUpperCase()) + 1;
  const reasons: string[] = [];
  for (const [name, raw, number] of [['impact', impact, i], ['effort', effort, e]] as const) {
    if (unjudged(raw)) reasons.push(`${name} not judged`);
    else if (!number) {
      if (strict) invalid(`Unrecognised ${name}: ${raw}`);
      reasons.push(`${name} unrecognised: ${raw}`);
    }
  }
  const reason = reasons.length === 2 && unjudged(impact) && unjudged(effort) ? 'impact and effort not judged' : reasons.join('; ') || null;
  const tenths = reason === null ? Math.floor((20 * i + e) / (2 * e)) : null;
  return { impact: i ? impacts[i - 1]! : unjudged(impact) ? null : impact,
    effort: e ? efforts[e - 1]! : unjudged(effort) ? null : effort,
    value: tenths === null ? null : (tenths / 10).toFixed(1), fraction: reason === null ? `${i}/${e}` : null, reason };
}
export function scoreDebtPair(impact: string, effort: string) {
  return { ...assessment(impact, effort, true), qualityAssessed: false };
}

type State = 'OPEN' | 'RESOLVED' | 'ACCEPTED' | 'OTHER';
interface Item {
  id: string; line: number; raw: string; category: string; description: string; files: string;
  effort: string; impact: string; priority: string; status: string; added: string; sprint: string;
  state: State; addedDate: string | null; resolvedDate: string | null;
}
interface Diagnostic { code: string; line?: number; id?: string; lines?: number[]; cells?: number; expected?: number; field?: string; value?: string }
function cells(line: string) {
  const content = line.trim().replace(/^\|/, '').replace(/(?<!\\)\|$/, ''), result: string[] = [];
  let cell = '';
  for (let index = 0; index < content.length; index++) {
    const char = content[index]!;
    if (char === '\\' && content[index + 1] === '|') { cell += '|'; index++; }
    else if (char === '|') { result.push(cell.trim()); cell = ''; }
    else cell += char;
  }
  result.push(cell.trim()); return result;
}
export function parseDebtRegister(text: string) {
  const items: Item[] = [], diagnostics: Diagnostic[] = [], ids = new Map<string, number[]>();
  const sourceLines = text.replace(/^\uFEFF/, '').split(/\r?\n/);
  let header: string[] = [], assumedCanonicalColumns = false, fence = '', comment = false;
  for (const [index, raw] of sourceLines.entries()) {
    const delimiter = /^ {0,3}(`{3,}|~{3,})/.exec(raw)?.[1];
    if (fence) { if (delimiter && delimiter[0] === fence[0] && delimiter.length >= fence.length && raw.trim() === delimiter) fence = ''; continue; }
    if (delimiter && !comment) { fence = delimiter; continue; }
    let original = '', position = 0;
    while (position < raw.length) {
      if (comment) {
        const end = raw.indexOf('-->', position);
        if (end < 0) break;
        position = end + 3; comment = false;
      } else {
        const start = raw.indexOf('<!--', position);
        if (start < 0) { original += raw.slice(position); break; }
        original += raw.slice(position, start); position = start + 4; comment = true;
      }
    }
    if (!/^\s*\|/.test(original)) continue;
    const values = cells(original);
    if (values.every(value => /^:?-+:?$/.test(value))) continue;
    if (values.some(value => value.toLowerCase() === 'id') && !values.some(value => /^TD-[0-9]+$/.test(value))) { header = values.map(value => value.toLowerCase()); continue; }
    if (!header.length && /^TD-[0-9]+$/.test(values[0] ?? '')) {
      header = columns.map(name => name.toLowerCase()); assumedCanonicalColumns = true;
      diagnostics.push({ code: 'ASSUMED_CANONICAL_COLUMNS', line: index + 1 });
    }
    const id = values[header.indexOf('id')] ?? '';
    if (!/^TD-[0-9]+$/.test(id)) continue;
    if (values.length !== header.length) { diagnostics.push({ code: 'MALFORMED', line: index + 1, cells: values.length, expected: header.length, id }); continue; }
    const get = (name: string) => values[header.indexOf(name)] ?? '';
    const status = get('status');
    const state: State = /^open([^a-z]|$)/i.test(status) ? 'OPEN' : /^resolved([^a-z]|$)/i.test(status) ? 'RESOLVED' : /^accepted([^a-z]|$)/i.test(status) ? 'ACCEPTED' : 'OTHER';
    const firstDate = (value: string, field: string) => {
      const found = /[0-9]{4}-[0-9]{2}-[0-9]{2}/.exec(value)?.[0];
      if (!found) return null;
      try { return date(found); }
      catch { diagnostics.push({ code: 'INVALID_DATE', line: index + 1, id, field, value: found }); return null; }
    };
    items.push({ id, line: index + 1, raw: sourceLines[index]!, category: category(get('category')), description: get('description'), files: get('files'),
      effort: get('effort'), impact: get('impact'), priority: get('priority'), status, added: get('added'), sprint: get('sprint'), state,
      addedDate: firstDate(get('added'), 'added'), resolvedDate: state === 'RESOLVED' ? firstDate(status, 'resolved') : null });
    const lines = ids.get(id) ?? []; lines.push(index + 1); ids.set(id, lines);
  }
  for (const [id, lines] of ids) if (lines.length > 1) diagnostics.push({ code: 'DUPLICATE_ID', id, lines });
  return { columns: header.flatMap(name => columns.find(column => column.toLowerCase() === name) ?? []), assumedCanonicalColumns, items, diagnostics,
    counts: { items: items.length, malformed: diagnostics.filter(item => item.code === 'MALFORMED').length, duplicateIds: diagnostics.filter(item => item.code === 'DUPLICATE_ID').length } };
}
async function register(input: string, path = 'docs/tech-debt-register.md') {
  const project = await realpath(input);
  let source: string;
  try { source = new TextDecoder('utf-8', { fatal: true }).decode(await readFile(await safePath(project, path))); }
  catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') throw new StudioError('ASSESSMENT_INCOMPLETE', `No debt register: ${path}`, 3);
    if (error instanceof TypeError) invalid(`Invalid UTF-8 debt register: ${path}`);
    throw error;
  }
  return { project, path, ...parseDebtRegister(source), qualityAssessed: false };
}
export async function scoreDebtRegister(input: string, path?: string) {
  const observed = await register(input, path);
  let rank = 0;
  const items = observed.items.map(item => ({ ...item, score: assessment(item.impact, item.effort, false) }))
    .sort((a, b) => {
      if (a.score.value === null || b.score.value === null) return a.score.value === b.score.value ? a.line - b.line : a.score.value === null ? 1 : -1;
      return Number(b.score.value) - Number(a.score.value) || byteOrder(a.addedDate ?? '9999-99-99', b.addedDate ?? '9999-99-99') || a.line - b.line;
    }).map(item => ({ ...item, rank: item.state === 'OPEN' && item.score.value !== null ? ++rank : null }));
  return { ...observed, items, scored: items.filter(item => item.score.value !== null).length, notScored: items.filter(item => item.score.value === null).length, openRanked: rank };
}
type Buckets = Record<'S' | 'M' | 'L' | 'XL' | 'unjudged' | 'unrecognized', number>;
const buckets = (): Buckets => ({ S: 0, M: 0, L: 0, XL: 0, unjudged: 0, unrecognized: 0 });
export async function debtStats(input: string, options: { register?: string; today?: string; since?: string; until?: string; olderThan?: string } = {}) {
  const on = date(options.today ?? localToday()), since = options.since === undefined ? null : date(options.since);
  if (options.until !== undefined && since === null) invalid('--until requires --since');
  const until = since === null ? null : date(options.until ?? on);
  if (since !== null && until !== null && since > until) invalid('--since must not follow --until');
  if (options.olderThan !== undefined && (!/^[0-9]+$/.test(options.olderThan) || !Number.isSafeInteger(Number(options.olderThan)))) invalid('--older-than requires nonnegative whole days');
  const threshold = options.olderThan === undefined ? null : Number(options.olderThan);
  const observed = await register(input, options.register), totals = { open: 0, resolved: 0, accepted: 0, other: 0 };
  const extras = [...new Set(observed.items.map(item => item.category).filter(name => !categories.includes(name)))].sort(byteOrder);
  const categoryRows = [...categories, ...extras].map(name => ({ category: name, open: 0, effort: buckets() })), effortOpen = buckets();
  for (const item of observed.items) {
    totals[item.state.toLowerCase() as keyof typeof totals]++;
    if (item.state !== 'OPEN') continue;
    const entry = categoryRows.find(row => row.category === item.category)!;
    const bucket = unjudged(item.effort) ? 'unjudged' : efforts.includes(item.effort.toUpperCase()) ? item.effort.toUpperCase() as keyof Buckets : 'unrecognized';
    entry.open++; entry.effort[bucket]++; effortOpen[bucket]++;
  }
  const openItems = observed.items.filter(item => item.state === 'OPEN').map(item => {
    const ageDays = item.addedDate === null ? null : planDays(item.addedDate, on).days;
    return { ...item, ageDays, older: threshold === null || ageDays === null ? null : ageDays > threshold };
  });
  const within = (value: string | null) => value !== null && since !== null && until !== null && value >= since && value <= until;
  const added = observed.items.filter(item => within(item.addedDate)).length, resolved = observed.items.filter(item => within(item.resolvedDate)).length;
  return { ...observed, today: on, totals, window: since === null ? null : { since, until, added, resolved, net: added - resolved },
    undated: { added: observed.items.filter(item => item.addedDate === null).length, resolved: observed.items.filter(item => item.state === 'RESOLVED' && item.resolvedDate === null).length },
    olderThan: threshold, olderCount: threshold === null ? null : openItems.filter(item => item.older).length, categories: categoryRows, effortOpen, openItems };
}
export async function matchDebt(input: string, file: string, selectedCategory?: string, path?: string) {
  const wanted = normalizePath(file); if (!wanted) invalid('--file requires a nonempty path');
  const selected = selectedCategory === undefined ? null : category(selectedCategory), observed = await register(input, path);
  const matches = observed.items.filter(item => item.state === 'OPEN' && (selected === null || item.category === selected) && item.files.split(',').some(path => normalizePath(path) === wanted));
  return { ...observed, filter: { file: wanted, category: selected }, matches };
}
