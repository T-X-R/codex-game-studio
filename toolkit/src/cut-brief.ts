import { StudioError } from './contract.js';
import { planDays } from './plan-math.js';

export type Row = string[];
export type CutOperation =
  | { op: 'cut'; number: number; reason: string }
  | { op: 'mark'; number: number }
  | { op: 'back'; item: string; state: 'built' | 'not_yet' }
  | { op: 'dates'; target: string; freeze: string; what: string }
  | { op: 'polish' | 'tick' | 'drop'; row: string };
export function invalid(message: string): never { throw new StudioError('INVALID_ARGUMENT', message); }
export function date(value: string): string { planDays(value, value); return value; }
export function today(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}
export function linesOf(text: string) { const lines = text.split(/\r?\n/); if (lines.at(-1) === '') lines.pop(); return lines; }
export function visibleLines(lines: string[]) {
  let comment = false;
  return lines.map(line => {
    if (comment) { if (line.includes('-->')) comment = false; return ''; }
    if (/^[\t ]*<!--/.test(line)) { comment = !line.includes('-->'); return ''; }
    return line;
  });
}
export const clean = (text: string) => text.replaceAll('\t', ' ').trimEnd();
export const gameName = (text: string) => text.replace(/[\t ]*\*\([^)]*\)\*[\t ]*$/, '');
export function parseBrief(text: string) {
  const lines = linesOf(text), eol = text.includes('\r\n') ? '\r\n' : '\n';
  const features: { number: number; item: string; mark: 'built' | 'not_yet'; line: number; raw: boolean }[] = [];
  const heads = new Map<string, number>(), ends = new Map<string, number>(), last = new Map<string, number>();
  const placeholders = new Map<number, string>(), cuts = new Map<string, number>();
  const rows: Row[] = [];
  let section = '', comment = false, title = '', datesLine = -1;
  for (const [index, line] of lines.entries()) {
    if (comment) { if (line.includes('-->')) comment = false; if (section) ends.set(section, index); continue; }
    if (/^[\t ]*<!--/.test(line)) { comment = !line.includes('-->'); if (section) ends.set(section, index); continue; }
    if (!title && line.startsWith('# Game Brief:')) { title = clean(line.replace(/^# Game Brief: */, '')); rows.push(['title', title]); continue; }
    if (line.startsWith('## ')) {
      const name = line.replace(/^## +/, '');
      section = /^(Features|MVP)([^A-Za-z]|$)/.test(name) ? 'feature'
        : /^Out of scope([^A-Za-z]|$)/.test(name) ? 'out'
          : /^Keep([^A-Za-z]|$)/.test(name) ? 'keep' : /^Avoid([^A-Za-z]|$)/.test(name) ? 'avoid' : '';
      if (section) { heads.set(section, index); ends.set(section, index); }
      continue;
    }
    if (/^---[\t ]*$/.test(line)) { section = ''; continue; }
    if (line.startsWith('**Dates:**')) { datesLine = index; rows.push(['date-line', line]); continue; }
    if (!section || !line.trim()) continue;
    ends.set(section, index);
    if (/^[-*] \[.\][\t ]*$|^[-*][\t ]*$/.test(line)) {
      placeholders.set(index, section);
      if (section !== 'feature' && /^[-*] /.test(line) && clean(line.slice(2))) rows.push([section, clean(line.slice(2))]);
      continue;
    }
    if (section === 'feature') {
      if (/^[-*] \[-\]/.test(line)) continue;
      const marked = /^[-*] \[([xX ])\] (.*)$/.exec(line);
      const raw = /^[-*] (.*)$|^[0-9]+\. +(.*)$/.exec(line);
      const item = clean(marked?.[2] ?? raw?.[1] ?? raw?.[2] ?? '');
      if (!item) continue;
      const feature = { number: features.length + 1, item, mark: marked && marked[1] !== ' ' ? 'built' as const : 'not_yet' as const, line: index, raw: !marked };
      features.push(feature); last.set(section, index);
      rows.push(['feature', String(feature.number), feature.mark, item]);
    } else if (/^[-*] /.test(line)) {
      const item = clean(line.slice(2));
      last.set(section, index);
      if (section === 'out' && item.startsWith('[-] ')) {
        cuts.set(clean(item.slice(4).split(' · cut: ')[0]!), index); rows.push(['cut', item.slice(4)]);
      } else if (item) rows.push([section, item]);
    }
  }
  return { lines, eol, title, datesLine, features, heads, ends, last, placeholders, cuts, rows };
}

export function editBrief(text: string, ops: CutOperation[], on: string) {
  const parsed = parseBrief(text), { lines, eol, features } = parsed;
  const cut = new Map<number, string>(), mark = new Set<number>(), back: Extract<CutOperation, { op: 'back' }>[] = [];
  let dates: Extract<CutOperation, { op: 'dates' }> | undefined;
  for (const op of ops) {
    if (op.op === 'cut') { if (cut.has(op.number)) invalid(`Item ${op.number} is cut twice`); cut.set(op.number, op.reason); }
    if (op.op === 'mark') mark.add(op.number);
    if (op.op === 'back') { if (back.some(entry => entry.item === op.item)) invalid(`Item restored twice: ${op.item}`); back.push(op); }
    if (op.op === 'dates') dates = op;
  }
  for (const number of [...cut.keys(), ...mark]) if (number < 1 || number > features.length) invalid(`No Features item ${number}; list has ${features.length}`);
  for (const number of mark) if (cut.has(number)) invalid(`Item ${number} is both cut and marked`);
  if (cut.size && !parsed.heads.has('out')) invalid('No Out of scope section');
  if (back.length && !parsed.heads.has('feature')) invalid('No Features section');
  for (const entry of back) if (!parsed.cuts.has(entry.item)) invalid(`No cut row in Out of scope for: ${entry.item}`);
  if (dates) {
    date(dates.target); date(dates.freeze);
    if (dates.freeze >= dates.target || dates.target <= on) invalid('Freeze must precede target; target must be after today');
  }
  const rows: Row[] = [], mapping: Row[] = [], dropped = new Set<number>(), cutLines: string[] = [], backLines: string[] = [];
  let removed = 0;
  for (const feature of features) {
    const { number, item, line } = feature;
    if (cut.has(number)) {
      removed++; dropped.add(line);
      cutLines.push(`- [-] ${item} · cut: ${cut.get(number)} (${on})${feature.mark === 'built' ? ' · was built' : ''}`);
      rows.push(['cut', String(number), item]); mapping.push(['cut', String(number), item, cut.get(number)!]);
    } else {
      if (removed) mapping.push(['num', String(number), String(number - removed)]);
      if (mark.has(number)) {
        rows.push(['marked', String(number), item]);
        if (feature.mark !== 'built') lines[line] = feature.raw ? `- [x] ${item}` : lines[line]!.replace(/^([-*] )\[ \]/, '$1[x]');
      }
    }
  }
  for (const [index, entry] of back.entries()) {
    dropped.add(parsed.cuts.get(entry.item)!);
    backLines.push(`- [${entry.state === 'built' ? 'x' : ' '}] ${entry.item}`);
    const number = String(features.length - removed + index + 1);
    rows.push(['back', number, entry.item]); mapping.push(['back', entry.item, number]);
  }
  const outPosition = parsed.last.get('out') ?? parsed.ends.get('out');
  const featurePosition = parsed.last.get('feature') ?? parsed.ends.get('feature');
  const dateLine = dates ? `**Dates:** target ${dates.target} (${dates.what}) · freeze ${dates.freeze}` : null;
  if (dateLine) rows.push(['dates', dateLine]);
  const output: string[] = [];
  for (const [index, line] of lines.entries()) {
    if (index === parsed.datesLine && dateLine) output.push(dateLine);
    else if (!dropped.has(index) && !(cut.size && parsed.placeholders.get(index) === 'out') && !(back.length && parsed.placeholders.get(index) === 'feature')) output.push(line);
    if (index === outPosition) output.push(...cutLines);
    if (index === featurePosition) output.push(...backLines);
  }
  if (dateLine && parsed.datesLine < 0) { if (lines.at(-1)?.trim()) output.push(''); output.push(dateLine); }
  return { after: output.join(eol) + eol, rows, mapping };
}

export const stripField = (line: string) => line.replace(/^[\t ]+/, '').replace(/^> /, '').replace(/^- /, '').replaceAll('*', '');
export function storyFacts(text: string) {
  const lines = linesOf(text), visible = visibleLines(lines);
  const statusLine = visible.findIndex(line => stripField(line).startsWith('Status:'));
  const requirementLine = visible.findIndex(line => stripField(line).startsWith('Requirement:'));
  return { lines, statusLine, requirementLine, status: statusLine < 0 ? '' : stripField(lines[statusLine]!).slice(7).trim() };
}
export function editStory(text: string, mapping: Row[], path: string, on: string) {
  const facts = storyFacts(text), { lines, statusLine, requirementLine } = facts;
  if (requirementLine < 0) return null;
  const line = lines[requirementLine]!, match = /Brief MVP feature ([0-9]+)/.exec(line);
  const status = (value: string) => { if (statusLine >= 0) lines[statusLine] = lines[statusLine]!.replace(/(Status[^:]*:[*\t ]*).*/, (_, prefix: string) => prefix + (prefix.endsWith(' ') ? '' : ' ') + value); };
  let row: Row;
  if (match) {
    const map = mapping.find(entry => ['cut', 'num'].includes(entry[0]!) && entry[1] === match[1]);
    if (!map) return null;
    if (map[0] === 'cut') {
      lines[requirementLine] = line.replace(match[0], () => `Brief Out of scope: ${map[2]}`);
      if (statusLine >= 0 && !/^(complete|done)([^a-z]|$)/i.test(facts.status)) {
        status(`Blocked — BLOCKED: cut by game-studio-cut ${on}: ${map[3]}`); row = ['story', 'blocked', path, `feature ${map[1]}`];
      } else row = ['story', 'moved', path, `feature ${map[1]}, its status kept`];
    } else { lines[requirementLine] = line.replace(match[0], () => `Brief MVP feature ${map[2]}`); row = ['story', 'renumbered', path, `feature ${map[1]} -> ${map[2]}`]; }
  } else {
    const marker = 'Brief Out of scope: ', position = line.indexOf(marker);
    if (position < 0) return null;
    const tail = line.slice(position + marker.length);
    const wrapped = line.slice(0, position).endsWith('`');
    const map = mapping.filter(entry => entry[0] === 'back' && tail.startsWith(entry[1]!) &&
      (wrapped ? /^`(?:\s|$)/.test(tail.slice(entry[1]!.length)) : tail.slice(entry[1]!.length).trim() === ''))
      .sort((a, b) => b[1]!.length - a[1]!.length)[0];
    if (!map) return null;
    const item = map[1]!;
    lines[requirementLine] = line.slice(0, position) + `Brief MVP feature ${map[2]}` + line.slice(position + marker.length + item.length);
    if (/^blocked/i.test(facts.status)) status('Ready');
    row = ['story', 'back', path, `feature ${map[2]}`];
  }
  return { after: lines.join(text.includes('\r\n') ? '\r\n' : '\n') + (text.includes('\r\n') ? '\r\n' : '\n'), row };
}

export function editPolish(text: string | null, title: string, ops: CutOperation[], on: string) {
  const lines = text ? linesOf(text) : [`# Polish list: ${gameName(title)}`, `<!-- game-studio-cut ${on}. Tick [x] when done. Each row says where it came from. -->`];
  const visible = visibleLines(lines);
  const actualTitle = visible.find(line => line.startsWith('# Polish list: '))?.slice(15) ?? '';
  if (gameName(actualTitle) !== gameName(title)) throw new StudioError('FILE_CONFLICT', `Polish list belongs to another game: ${actualTitle}`, 4);
  const open = new Map<string, number>(), ticked = new Map<string, number>(), dropped = new Set<number>(), rows: Row[] = [];
  for (const [index, line] of lines.entries()) {
    lines[index] = line.replace(/^<!-- (?:\/cut|game-studio-cut) [0-9-]+\./, `<!-- game-studio-cut ${on}.`);
    if (/^- \[ \] /.test(visible[index]!)) open.set(line.slice(6), index);
    if (/^- \[[xX]\] /.test(visible[index]!)) ticked.set(line.slice(6), index);
  }
  for (const op of ops) {
    if (!('row' in op)) continue;
    const row = op.row;
    if (op.op === 'polish') {
      if (!/ · from: [^ ]/.test(row)) invalid(`Polish row requires · from: <source>: ${row}`);
      if (open.has(row) || ticked.has(row)) rows.push(['polish', 'same', row]);
      else { open.set(row, lines.length); lines.push(`- [ ] ${row}`); rows.push(['polish', 'added', row]); }
    } else if (op.op === 'tick') {
      if (open.has(row)) { const index = open.get(row)!; lines[index] = `- [x] ${row}`; ticked.set(row, index); open.delete(row); rows.push(['polish', 'ticked', row]); }
      else if (ticked.has(row)) rows.push(['polish', 'same', row]);
      else invalid(`No polish row to tick: ${row}`);
    } else {
      const index = open.get(row) ?? ticked.get(row);
      if (index === undefined) invalid(`No polish row to drop: ${row}`);
      dropped.add(index); open.delete(row); ticked.delete(row); rows.push(['polish', 'dropped', row]);
    }
  }
  const eol = text?.includes('\r\n') ? '\r\n' : '\n';
  return { after: lines.filter((_, index) => !dropped.has(index)).join(eol) + eol, rows };
}
