import type { Dirent } from 'node:fs';
import { lstat, readdir, realpath } from 'node:fs/promises';
import { StudioError } from './contract.js';
import { readText, safePath } from './files.js';

function realDate(value: string): boolean {
  if (!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number) as [number, number, number];
  const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  const last = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month - 1];
  return last !== undefined && day > 0 && day <= last;
}
function requireDate(value: string): string {
  if (!realDate(value)) throw new StudioError('INVALID_ARGUMENT', `Expected a real YYYY-MM-DD date: ${value}`);
  return value;
}
function days(value: string): number {
  let [year, month, day] = value.split('-').map(Number) as [number, number, number];
  if (month <= 2) { year--; month += 12; }
  // Preserve the upstream integer arithmetic rather than local-time/DST math.
  return 365 * year + Math.trunc(year / 4) - Math.trunc(year / 100) + Math.trunc(year / 400)
    + Math.trunc((153 * (month - 3) + 2) / 5) + day;
}
function localToday(): string {
  const today = new Date();
  return `${String(today.getFullYear()).padStart(4, '0')}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
}
export function planDays(start: string, end: string) {
  requireDate(start); requireDate(end);
  return { start, end, days: days(end) - days(start), qualityAssessed: false };
}

// Decimal fractions avoid binary rounding at half-up boundaries. Signed inputs
// are used internally for pre-start dates and reversed sprint durations.
function percentage(part: string, whole: string, places: number): string | null {
  const decimal = (value: string) => {
    const pieces = value.split('.');
    return { integer: BigInt(value.replace('.', '') || '0'), scale: 10n ** BigInt(pieces[1]?.length ?? 0) };
  };
  const p = decimal(part), w = decimal(whole);
  if (w.integer === 0n) return null;
  const scale = 10n ** BigInt(places);
  let numerator = p.integer * w.scale * 100n * scale, denominator = w.integer * p.scale;
  const negative = (numerator < 0n) !== (denominator < 0n);
  if (numerator < 0n) numerator = -numerator;
  if (denominator < 0n) denominator = -denominator;
  const rounded = (2n * numerator + denominator) / (2n * denominator);
  const sign = negative && rounded !== 0n ? '-' : '';
  return sign + (rounded / scale).toString() + (places ? '.' + (rounded % scale).toString().padStart(places, '0') : '');
}
export function planPercentage(part: string, whole: string, places = '0') {
  // A lone dot is accepted as zero by the source numeric lexer.
  if (![part, whole].every(value => /^[0-9]*\.?[0-9]*$/.test(value) && value !== '') || !/^[0-9]$/.test(places)) {
    throw new StudioError('INVALID_ARGUMENT', 'PART and WHOLE must be nonnegative decimal numbers; --places takes 0–9.');
  }
  const value = percentage(part, whole, Number(places));
  return { part, whole, places: Number(places), value, reason: value === null ? 'zero denominator' : null, qualityAssessed: false };
}
async function projectRoot(input: string) {
  const root = await realpath(input);
  if (!(await lstat(root)).isDirectory()) throw new StudioError('INVALID_ARGUMENT', 'Planning project must be a directory.');
  return root;
}
export async function findSprint(input: string, selection: string) {
  const root = await projectRoot(input);
  const wanted = selection.toLowerCase().replace(/^sprint-/, '').replace(/^sprint/, '');
  if (wanted !== 'latest' && !/^[0-9]+$/.test(wanted)) throw new StudioError('INVALID_ARGUMENT', 'Sprint must be a number (3, 03, 003, sprint-3) or latest.');
  let entries: Dirent[];
  try { entries = await readdir(await safePath(root, 'production/sprints'), { withFileTypes: true }); }
  catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
    entries = [];
  }
  const files = entries.filter(entry => entry.isFile() && /^sprint-[0-9]+\.md$/.test(entry.name))
    .map(entry => ({ path: `production/sprints/${entry.name}`, number: BigInt(entry.name.slice(7, -3)) }))
    .sort((a, b) => a.number < b.number ? -1 : a.number > b.number ? 1 : Buffer.compare(Buffer.from(a.path), Buffer.from(b.path)));
  const number = wanted === 'latest' ? files.at(-1)?.number : BigInt(wanted);
  const matches = files.filter(file => file.number === number);
  if (!matches.length) throw new StudioError('ASSESSMENT_INCOMPLETE', `No sprint plan found for ${selection} in production/sprints/.`, 3);
  if (matches.length > 1) throw new StudioError('SPRINT_AMBIGUOUS', `Sprint ${number} has multiple files: ${matches.map(file => file.path).join(', ')}`, 4);
  return { project: root, selection, number: number!.toString(), path: matches[0]!.path,
    selectionRule: wanted === 'latest' ? 'highest sprint number (not modification time)' : 'matching sprint number', qualityAssessed: false };
}

// This is the original helper's line observation, not a general YAML parser or
// a sprint validator. Keep its field overwrite, inline comment and list rules.
function scalar(line: string): string {
  const value = line.replace(/^[^:]*:[\t ]*/, '');
  if (value.startsWith('"') || value.startsWith("'")) {
    const end = value.indexOf(value[0]!, 1);
    return value.slice(1, end < 0 ? undefined : end);
  }
  return value.replace(/[\t ]+#.*$/, '').replace(/[\t ]+$/, '');
}
export async function readPlanProgress(input: string, today = localToday()) {
  requireDate(today);
  const root = await projectRoot(input), path = 'production/sprint-status.yaml';
  const absolute = await safePath(root, path), text = await readText(absolute);
  if (text === null) throw new StudioError('ASSESSMENT_INCOMPLETE', `No ${path}.`, 3);
  const fields: Record<string, string> = {}, stories: { status: string; priority: string }[] = [];
  let inStories = false;
  for (const line of text.split(/\r?\n/)) {
    const field = /^(sprint|start|end|updated):/.exec(line);
    if (field) fields[field[1]!] = scalar(line);
    if (/^stories:/.test(line)) { inStories = true; continue; }
    if (/^[^\t #-]/.test(line)) inStories = false;
    if (!inStories) continue;
    if (/^[\t ]*- /.test(line)) stories.push({ status: '', priority: '' });
    const current = stories.at(-1), key = /^[\t ]*(?:- )?(status|priority):/.exec(line);
    if (current && key) current[key[1] as 'status' | 'priority'] = scalar(line);
  }
  const start = realDate(fields.start ?? '') ? fields.start! : null;
  const end = realDate(fields.end ?? '') ? fields.end! : null;
  const updated = realDate(fields.updated ?? '') ? fields.updated! : null;
  const daysTotal = start && end ? days(end) - days(start) : null;
  const daysElapsed = start && end ? days(today) - days(start) : null;
  const daysLeft = start && end ? days(end) - days(today) : null;
  const roundedPercent = (part: number, whole: number) => {
    const value = percentage(String(part), String(whole), 0);
    return value === null ? null : Number(value);
  };
  const timePercent = daysTotal === null ? null : roundedPercent(daysElapsed!, daysTotal);
  const names = ['backlog', 'ready-for-dev', 'in-progress', 'review', 'done', 'blocked'];
  const statuses = Object.fromEntries(names.map(name => [name, stories.filter(story => story.status === name).length]));
  statuses.other = stories.filter(story => !names.includes(story.status)).length;
  const done = statuses.done!, donePercent = roundedPercent(done, stories.length);
  const gap = timePercent === null || donePercent === null ? null : timePercent - donePercent;
  const band = gap === null ? { name: null, rule: 'no dates or no stories' } : gap <= 10 ? { name: 'On Track', rule: 'gap <= 10' }
    : gap <= 25 ? { name: 'At Risk', rule: '10 < gap <= 25' } : { name: 'Behind', rule: 'gap > 25' };
  return { project: root, path, qualityAssessed: false, parser: 'source-compatible line observations',
    sprint: fields.sprint || null, start, end, today, daysTotal, daysElapsed, daysLeft, timePercent,
    stories: stories.length, done, statuses, donePercent, gap, matchedBand: band,
    mustHave: stories.filter(story => story.priority === 'must-have').length,
    mustHaveDone: stories.filter(story => story.priority === 'must-have' && story.status === 'done').length,
    timeLeftPercent: timePercent === null ? null : 100 - timePercent,
    updatedDaysAgo: updated === null ? null : days(today) - days(updated) };
}
