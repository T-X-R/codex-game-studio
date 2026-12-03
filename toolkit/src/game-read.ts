import { readFile, realpath, stat } from 'node:fs/promises';
import { basename, dirname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { StudioError } from './contract.js';
import { safePath } from './files.js';

type Row = string[];
type Script = { name: string; text: string; path?: string; bytes: number; module: boolean };
const linesOf = (text: string): string[] => text ? text.split('\n').slice(0, text.endsWith('\n') ? -1 : undefined) : [];
const remote = (value: string) => /^(?:https?:|\/\/)/i.test(value);
const ignored = (value: string) => /^(?:#|data:|mailto:|javascript:)/i.test(value);
const cOrder = (a: string, b: string) => Buffer.compare(Buffer.from(a), Buffer.from(b));
function decode(bytes: Buffer, path: string) {
  try { return new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes); }
  catch { throw new StudioError('INVALID_ARGUMENT', `Invalid UTF-8 in ${path}; source was not evaluated`); }
}
async function fileKind(path: string) {
  try { return await stat(path); }
  catch (error) { if ((error as NodeJS.ErrnoException).code === 'ENOENT') return null; throw error; }
}
function minified(text: string) {
  const lines = linesOf(text), lengths = lines.map(line => Buffer.byteLength(line));
  if (lines.some(line => /__webpack_require__|webpackJsonp|parcelRequire|System\.register\(|^\/\/# sourceMappingURL=/.test(line))) return 'a bundler built it';
  const average = lengths.reduce((sum, length) => sum + length, 0) / lines.length;
  if (average > 300) return `minified: lines average ${Math.floor(average)} characters`;
  const longest = lengths.reduce((maximum, length) => Math.max(maximum, length), 0);
  return longest > 2000 && lines.length < 20 ? `minified: ${lines.length} lines, the longest ${longest} characters` : null;
}

/** Lexical source observations only: never evaluates a script or fetches a reference. */
export async function readGame(input: string, relativePath: string) {
  const project = await realpath(input);
  const selected = relativePath === '.' ? project : await safePath(project, relativePath.replace(/\/$/, ''));
  const selectedKind = await fileKind(selected);
  if (!selectedKind) throw new StudioError('ASSESSMENT_INCOMPLETE', `No game file or folder: ${relativePath}`, 3);
  const page = selectedKind.isDirectory() ? join(selected, 'index.html') : selected;
  const pageRelative = relative(project, page).split(sep).join('/');
  await safePath(project, pageRelative);
  if (!(await fileKind(page))?.isFile() || !/\.html?$/i.test(page)) {
    throw new StudioError('ASSESSMENT_INCOMPLETE', 'Choose an HTML file or a folder containing index.html', 3);
  }
  const html = decode(await readFile(page), pageRelative).replaceAll('\r', '');
  const base = dirname(page);
  const rows: Row[] = [['page', basename(page)]];
  const titles = [...html.replaceAll('\n', ' ').matchAll(/<title[^>]*>([^<]*)<\/title>/gi)];
  rows.push(['title', titles.at(-1)?.[1]?.replace(/^ +| +$/g, '') || 'none']);
  const warnings: string[] = [];
  const uninspected: { reference: string; askedBy: string; reason: string }[] = [];
  const network: string[] = [], missing: string[] = [];
  const note = (reference: string, askedBy: string, reason: string) => {
    if (uninspected.some(item => item.reference === reference && item.askedBy === askedBy && item.reason === reason)) return;
    uninspected.push({ reference, askedBy, reason }); warnings.push(`${reference} (${askedBy}): ${reason}`);
  };
  async function local(reference: string, askedBy: string) {
    // A leading URL slash means the served game folder, as in the retained helper,
    // not the host filesystem root. Parent references must still stay in the project.
    if (reference.includes('\\') || reference.includes(':')) { note(reference, askedBy, 'Unsupported local URL/path; not inspected'); return null; }
    const absolute = resolve(base, reference.replace(/^\/+/, ''));
    const path = relative(project, absolute).split(sep).join('/');
    if (!path || path === '..' || path.startsWith('../') || isAbsolute(path)) {
      note(reference, askedBy, 'Reference escapes the project or is not a file path; not inspected'); return null;
    }
    try { await safePath(project, path); }
    catch (error) {
      if (error instanceof StudioError && error.code === 'UNSAFE_PATH') { note(reference, askedBy, error.message); return null; }
      throw error;
    }
    return { absolute, kind: await fileKind(absolute) };
  }
  const inline: Script[] = [], external: Script[] = [], imported: Script[] = [];
  const importMaps: string[] = [];
  const externalRefs: string[] = [];
  // Handles adjacent and multiline tags rather than dropping every tag after the
  // first on a source line. This remains a lexical scanner, not a browser parser.
  for (const tag of html.matchAll(/<script\b([^>]*)>([\s\S]*?)(?:<\/script\s*>|$)/gi)) {
    const attributes = tag[1]!, body = tag[2]!;
    const src = /\bsrc\s*=\s*["']([^"']+)["']/i.exec(attributes)?.[1];
    if (src !== undefined) {
      if (!remote(src) && !ignored(src)) externalRefs.push(src.split(/[?#]/)[0]!.replace(/^\.\//, ''));
    } else {
      const text = `${body}\n`, name = `inline ${inline.length + 1}`;
      inline.push({ name, text, bytes: Buffer.byteLength(text), module: false });
      if (/importmap/i.test(attributes)) importMaps.push(text);
    }
  }
  for (const name of externalRefs) {
    const found = await local(name, 'the page');
    if (!found?.kind?.isFile()) continue;
    const bytes = await readFile(found.absolute);
    external.push({ name, path: found.absolute, text: decode(bytes, name), bytes: bytes.length, module: false });
  }
  // Retain one-level static relative imports from page-loaded scripts only.
  const imports: { name: string; askedBy: string }[] = [];
  for (const script of external) {
    for (const match of script.text.matchAll(/(?:import|from)[ \t]*["']([^"']+)["']/g)) {
      const value = match[1]!;
      if (/^\.\.?\//.test(value)) {
        const name = `${dirname(script.name).split(sep).join('/')}/${value}`.replaceAll('/./', '/').replace(/^\.\//, '');
        imports.push({ name, askedBy: script.name });
      } else if (remote(value)) network.push(`${value}\t${script.name}`);
      else note(value, script.name, 'Bare or non-relative import is outside the one-level source scan');
    }
  }
  for (const entry of imports) {
    const found = await local(entry.name, entry.askedBy);
    if (found && !found.kind?.isFile()) { missing.push(`missing\t${entry.name}\t${entry.askedBy}`); continue; }
    if (!found || external.some(script => script.name === entry.name) || imported.some(script => script.name === entry.name)) continue;
    const bytes = await readFile(found.absolute);
    imported.push({ name: entry.name, path: found.absolute, text: decode(bytes, entry.name), bytes: bytes.length, module: true });
  }
  inline.sort((a, b) => cOrder(`inline-${a.name.slice(7)}.js`, `inline-${b.name.slice(7)}.js`));
  const scripts = [...inline, ...external, ...imported];
  for (const script of scripts) {
    const length = String(linesOf(script.text).length);
    rows.push(script.path ? ['script', ...(script.module ? ['module'] : []), script.name, length, String(script.bytes)]
      : ['script', 'inline', script.name.slice(7), length]);
  }
  const readable: Script[] = [];
  for (const script of scripts) {
    const why = minified(script.text);
    if (why) rows.push(['minified', script.name, why]); else readable.push(script);
  }
  for (const match of html.matchAll(/(?:src|href)[ \t]*=[ \t]*["']([^"']+)["']/gi)) {
    const value = match[1]!;
    if (remote(value)) network.push(`${value}\tthe page`);
    else if (!ignored(value)) {
      const name = value.split(/[?#]/)[0]!.replace(/^\.\//, '');
      if (!name) continue;
      const found = await local(name, 'the page');
      if (found && !found.kind) missing.push(`missing\t${name}\tthe page`);
    }
  }
  for (const map of importMaps) for (const match of map.matchAll(/"((?:https?:)?\/\/[^"\n]+)"/g)) network.push(`${match[1]}\tthe import map`);
  for (const value of [...new Set(network)].sort(cOrder)) rows.push(['network', ...value.split('\t')]);
  for (const value of [...new Set(missing)].sort(cOrder)) rows.push(value.split('\t'));
  const first = new Map<string, string>(), codes = new Set<string>(), keys = new Set<string>(), states = new Set<string>();
  const todos: Row[] = [], tunes: Row[] = [];
  let useKey = false, random = 0, dateNow = 0, performanceNow = 0, storage = 0, indexed = 0, audioContext = 0, newAudio = 0;
  const events = ['keydown', 'keyup', 'pointerdown', 'mousedown', 'touchstart', 'click', 'gamepadconnected'];
  for (const script of readable) {
    for (const [index, line] of linesOf(script.text).entries()) {
      const where = `${script.name}:${index + 1}`;
      const observe = (kind: string, value: string, matches: boolean) => { const id = `${kind}\t${value}`; if (matches && !first.has(id)) first.set(id, where); };
      observe('server', 'fetch', /fetch\([ \t]*["'`](https?:|\/\/)/.test(line));
      observe('server', 'XMLHttpRequest', /\.open\([^,]*,[ \t]*["'`](https?:|\/\/)/.test(line));
      observe('server', 'WebSocket', /new WebSocket\(/.test(line));
      observe('server', 'EventSource', /new EventSource\([ \t]*["'`](https?:|\/\/)/.test(line));
      for (const name of ['requestAnimationFrame', 'setInterval', 'setTimeout']) observe('loop', name, line.includes(`${name}(`));
      for (const event of events) observe('input', event, line.includes(`"${event}"`) || line.includes(`'${event}'`));
      if (/\.key[^C]|\.key$/.test(line)) useKey = true;
      for (const match of line.matchAll(/(Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Shift(?:Left|Right)|Space|Enter|Escape|Tab)(?=[^A-Za-z0-9])/g)) codes.add(match[1]!);
      for (const match of line.matchAll(/===?[ \t]*["']([a-z]|enter|escape|arrow(?:up|down|left|right)| )["']/g)) keys.add(match[1] === ' ' ? 'space' : match[1]!);
      random += [...line.matchAll(/Math\.random\(/g)].length;
      dateNow += [...line.matchAll(/Date\.now\(/g)].length;
      performanceNow += [...line.matchAll(/performance\.now\(/g)].length;
      if (line.includes('localStorage')) storage++;
      if (line.includes('indexedDB')) indexed++;
      if (line.includes('AudioContext')) audioContext++;
      if (line.includes('new Audio(')) newAudio++;
      observe('other', 'Worker', /new Worker\(/.test(line));
      observe('other', 'SharedWorker', /new SharedWorker\(/.test(line));
      observe('other', 'serviceWorker', line.includes('serviceWorker'));
      for (const match of line.matchAll(/(?:state|scene|mode|screen|gameState)[ \t]*={1,3}[ \t]*["']([A-Za-z_-]+)["']/g)) {
        if (states.size < 20) states.add(match[1]!);
      }
      if (/TODO|FIXME|[Cc]oming [Ss]oon/.test(line) && todos.length < 10) todos.push(['todo', where, [...line.replace(/^[ \t]*/, '')].slice(0, 120).join('')]);
      const tune = /^(?:const|let|var)[ \t]+([A-Z][A-Z0-9_]{2,})[ \t]*=[ \t]*(-?[0-9.]+)[ \t]*[,;]/.exec(line);
      if (tune && tunes.length < 40) tunes.push(['tune', where, tune[1]!, tune[2]!]);
    }
  }
  for (const [key, where] of first) if (key.startsWith('server\t')) rows.push([...key.split('\t'), where]);
  const loops = [...first].filter(([key]) => key.startsWith('loop\t'));
  if (loops.length) for (const [key, where] of loops) rows.push([...key.split('\t'), where]); else rows.push(['loop', 'none']);
  const allKeys = [...codes, ...(useKey ? [...keys] : [])].join(' ') || '-';
  for (const [key, where] of first) if (key.startsWith('input\t')) rows.push([...key.split('\t'), where, /key(?:down|up)$/.test(key) ? allKeys : '-']);
  // With no readable code, absence of counts is intentional: unread code is not zero.
  if (readable.length) rows.push(['count', 'Math.random', String(random)], ['count', 'Date.now', String(dateNow)], ['count', 'performance.now', String(performanceNow)]);
  if (storage) rows.push(['save', 'localStorage', String(storage)]);
  if (indexed) rows.push(['save', 'indexedDB', String(indexed)]);
  if (audioContext) rows.push(['sound', 'AudioContext', String(audioContext)]);
  if (newAudio) rows.push(['sound', 'new Audio', String(newAudio)]);
  const audioLines = linesOf(html).filter(line => /<audio/i.test(line)).length;
  if (audioLines) rows.push(['sound', '<audio>', String(audioLines)]);
  for (const [key, where] of first) if (key.startsWith('other\t')) rows.push([...key.split('\t'), where]);
  if (/<iframe/i.test(html)) rows.push(['other', 'iframe', 'the page']);
  if (states.size) rows.push(['states', [...states].join(' ')]);
  rows.push(...todos, ...tunes);
  const linesRead = readable.reduce((sum, script) => sum + linesOf(script.text).length, 0);
  rows.push(['files', String(readable.length), String(linesRead)]);
  return { project, page: pageRelative, rows, warnings, uninspected, qualityAssessed: false,
    coverage: { scriptsFound: scripts.length, scriptsRead: readable.length, minifiedScripts: scripts.length - readable.length,
      linesRead, behaviorObserved: readable.length > 0, importDepth: 1,
      limitations: ['Lexical source observations, including comments/strings; not semantic feature or control validation.',
        'Inline and page-loaded external scripts are read, plus one level of static relative imports from those external scripts; inline imports, deeper dependencies, workers and frames are not traversed.',
        'No game execution, browser inspection, network retrieval or human-play assessment.'] } };
}
