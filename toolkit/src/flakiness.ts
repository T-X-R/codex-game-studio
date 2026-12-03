import { lstat, readFile, readdir, realpath } from 'node:fs/promises';
import { StudioError } from './contract.js';
import { hash, safePath } from './files.js';

type Format = 'junit' | 'nunit' | 'unreal' | 'text';
type Outcome = 'P' | 'F' | 'S';
type Tier = 'none' | 'no-result' | 'always-fail' | 'suspected' | 'high' | 'moderate' | 'low' | 'below-low';
interface Observation { id: string; outcome: Outcome }
interface Tag { name: string; attributes: Record<string, string>; closing: boolean; selfClosing: boolean }
interface Parsed { results: Observation[]; noId: number; unrecognized: { value: string; count: number }[] }
export interface FlakinessOptions { format?: string; runs?: boolean; all?: boolean }
const compare = (a: string, b: string) => Buffer.compare(Buffer.from(a), Buffer.from(b));
const malformed = (reason: string): never => { throw new StudioError('INVALID_RESULT_FILE', reason, 3); };

function decode(value: string): string {
  return value.replace(/&([^;\s]*);|&/g, (whole, entity: string | undefined) => {
    const named: Record<string, string> = { lt: '<', gt: '>', amp: '&', quot: '"', apos: "'" };
    if (entity && Object.hasOwn(named, entity)) return named[entity]!;
    if (entity && /^#(?:[0-9]+|x[0-9a-fA-F]+)$/.test(entity)) {
      const code = entity.startsWith('#x') ? Number.parseInt(entity.slice(2), 16) : Number(entity.slice(1));
      if (code === 9 || code === 10 || code === 13 || (code >= 32 && code <= 0xd7ff) ||
        (code >= 0xe000 && code <= 0xfffd) || (code >= 0x10000 && code <= 0x10ffff)) return String.fromCodePoint(code);
    }
    return malformed(`Unsupported or invalid XML entity: ${whole}`);
  });
}

// A small result-file XML reader: validate nesting before accepting any observation.
// DTDs are deliberately unsupported; this reader never resolves external entities.
function xmlTags(text: string): Tag[] {
  text = text.replace(/^\uFEFF/, '');
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/.test(text)) malformed('Invalid XML character');
  const tags: Tag[] = [], stack: string[] = [];
  let position = 0, roots = 0;
  while (position < text.length) {
    const opening = text.indexOf('<', position);
    const body = text.slice(position, opening < 0 ? text.length : opening);
    if (!stack.length && body.trim()) malformed('Text outside the XML root');
    if (body.includes(']]>')) malformed('CDATA terminator outside CDATA');
    decode(body);
    if (opening < 0) break;
    position = opening;
    if (text.startsWith('<!--', position)) {
      const end = text.indexOf('-->', position + 4);
      if (end < 0 || text.slice(position + 4, end).includes('--')) malformed('Malformed XML comment');
      position = end + 3; continue;
    }
    if (text.startsWith('<![CDATA[', position)) {
      const end = text.indexOf(']]>', position + 9);
      if (end < 0 || !stack.length) malformed('Malformed XML CDATA');
      position = end + 3; continue;
    }
    if (text.startsWith('<?', position)) {
      const end = text.indexOf('?>', position + 2);
      if (end < 0) malformed('Unterminated XML processing instruction');
      position = end + 2; continue;
    }
    if (text.startsWith('<!', position)) malformed('XML declarations/DTDs are not supported in test results');
    let quote = '', end = position + 1;
    for (; end < text.length; end++) {
      const char = text[end]!;
      if (quote) { if (char === quote) quote = ''; }
      else if (char === '"' || char === "'") quote = char;
      else if (char === '>') break;
    }
    if (end === text.length) malformed('Unterminated XML tag');
    const raw = text.slice(position + 1, end);
    const match = /^(\/)?([A-Za-z_][\w.:-]*)([\s\S]*)$/.exec(raw);
    if (!match) malformed('Malformed XML tag');
    const name = match![2]!, closing = !!match![1];
    let tail = match![3]!;
    const selfClosing = !closing && tail.endsWith('/');
    if (selfClosing) tail = tail.slice(0, -1);
    const attributes: Record<string, string> = Object.create(null);
    if (closing) {
      if (tail.trim() || stack.pop() !== name) malformed(`Mismatched closing XML tag: ${name}`);
    } else {
      while (tail.trim()) {
        const attribute = /^\s+([A-Za-z_][\w.:-]*)\s*=\s*(["'])([\s\S]*?)\2/.exec(tail);
        if (!attribute || Object.hasOwn(attributes, attribute[1]!) || attribute[3]!.includes('<')) malformed(`Malformed attributes on ${name}`);
        attributes[attribute![1]!] = decode(attribute![3]!).trim();
        tail = tail.slice(attribute![0].length);
      }
      if (!stack.length && ++roots > 1) malformed('Multiple XML root elements');
      if (!selfClosing) stack.push(name);
    }
    tags.push({ name, attributes, closing, selfClosing });
    position = end + 1;
  }
  if (stack.length || roots !== 1) malformed('Incomplete XML document');
  return tags;
}

function parse(text: string, format: Format, tags?: Tag[]): Parsed {
  const results: Observation[] = [], unknown = new Map<string, number>();
  let noId = 0;
  const record = (id: string, outcome: Outcome) => {
    id = id.trim().replaceAll('\t', ' ');
    if (id) results.push({ id, outcome }); else noId++;
  };
  const unrecognized = (value: string) => unknown.set(value || '(none)', (unknown.get(value || '(none)') ?? 0) + 1);
  if (format === 'junit' || format === 'nunit') {
    let current: Observation | null = null;
    for (const tag of tags ?? xmlTags(text)) {
      const attrs = tag.attributes;
      if (format === 'nunit') {
        if (!tag.closing && tag.name === 'test-case') {
          const value = attrs.result ?? '';
          if (!['Passed', 'Failed', 'Inconclusive', 'Skipped'].includes(value)) unrecognized(value);
          record(attrs.fullname || attrs.name || '', value === 'Passed' ? 'P' : value === 'Failed' ? 'F' : 'S');
        }
      } else if (tag.name === 'testcase') {
        if (tag.closing) {
          if (current) record(current.id, current.outcome);
          current = null;
        } else {
          if (current) malformed('Nested JUnit testcase elements');
          const id = attrs.name ? (attrs.classname ? `${attrs.classname}.${attrs.name}` : attrs.name) : '';
          current = { id, outcome: 'P' };
          if (tag.selfClosing) { record(id, 'P'); current = null; }
        }
      } else if (current && !tag.closing) {
        if (tag.name === 'failure' || tag.name === 'error') current.outcome = 'F';
        else if (tag.name === 'skipped' && current.outcome !== 'F') current.outcome = 'S';
      }
    }
  } else {
    for (const raw of text.split(/\r?\n/)) {
      if (format === 'unreal') {
        const match = /Test Completed\. Result=\{([^}]+)\}([\s\S]*)/.exec(raw);
        if (!match) continue;
        const value = match[1]!;
        const id = /\bPath=\{([^}]*)\}/.exec(match[2]!)?.[1] || /\bName=\{([^}]*)\}/.exec(match[2]!)?.[1] || '';
        if (!['Success', 'Fail'].includes(value)) unrecognized(value);
        record(id, value === 'Success' ? 'P' : value === 'Fail' ? 'F' : 'S');
      } else {
        const line = raw.replace(/\x1b\[[0-9;]*m/g, '');
        const markers = [...line.matchAll(/\b(?:PASSED|FAILED)\b|Test passed|Test failed/g)];
        if (markers.length !== 1) continue;
        const marker = markers[0]!;
        const id = (line.slice(0, marker.index) + ' ' + line.slice(marker.index + marker[0].length))
          .replace(/^\s*[0-9]{4}-[0-9]{2}-[0-9]{2}[T ][0-9:.]+Z?\s*/, '')
          .split(/\s+/).filter(word => !/^\(?[0-9][0-9.]*(ms|s)\)?$/.test(word)).join(' ')
          .replace(/^[ \[\]():>|*,\-]+|[ \[\]():>|*,\-]+$/g, '');
        record(id, marker[0] === 'PASSED' || marker[0] === 'Test passed' ? 'P' : 'F');
      }
    }
  }
  return { results, noId, unrecognized: [...unknown].map(([value, count]) => ({ value, count })) };
}

function classify(pass: number, fail: number): { tier: Tier; rule: string } {
  const n = pass + fail;
  if (!n) return { tier: 'no-result', rule: 'only skipped results' };
  if (!fail) return { tier: 'none', rule: 'no fail in the counted results' };
  if (!pass) return { tier: 'always-fail', rule: 'no pass in the counted results' };
  if (n < 3) return { tier: 'suspected', rule: 'mixed outcomes, fewer than 3 results' };
  if (fail * 100 > 25 * n) return { tier: 'high', rule: 'fail_pct > 25' };
  if (fail * 100 >= 5 * n) return { tier: 'moderate', rule: '5 <= fail_pct <= 25' };
  if (fail * 100 >= n) return { tier: 'low', rule: '1 <= fail_pct < 5' };
  return { tier: 'below-low', rule: '0 < fail_pct < 1' };
}

/** Raw observations only: source revision and independent-run identity require external evidence. */
export async function readFlakinessStats(project: string, files: string[] = [], options: FlakinessOptions = {}) {
  const requested = options.format ?? 'auto';
  if (!['auto', 'junit', 'nunit', 'unreal', 'text'].includes(requested)) throw new StudioError('INVALID_ARGUMENT', '--format must be auto, junit, nunit, unreal or text');
  const root = await realpath(project);
  if (!(await lstat(root)).isDirectory()) throw new StudioError('INVALID_ARGUMENT', 'Flakiness project root must be a directory');
  const paths = [...files], scan: { path: string; present: boolean }[] = [];
  const visit = async (path: string): Promise<void> => {
    const absolute = await safePath(root, path), info = await lstat(absolute);
    if (info.isFile()) { if (/\.(xml|log|txt)$/.test(path)) paths.push(path); return; }
    if (info.isDirectory()) for (const entry of await readdir(absolute)) await visit(`${path}/${entry}`);
  };
  if (!files.length) {
    for (const path of ['test-results', 'reports', 'Saved/Logs']) {
      const absolute = await safePath(root, path);
      let present = false;
      try { present = (await lstat(absolute)).isDirectory(); }
      catch (error) { if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error; }
      scan.push({ path, present });
      if (present) await visit(path);
    }
    paths.sort(compare);
  }
  if (!paths.length) throw new StudioError('NO_RESULT_FILES', 'No result files under test-results/, reports/ or Saved/Logs/; provide result paths', 3);
  const tests = new Map<string, { id: string; pass: number; fail: number; skip: number; pattern: string }>();
  const runs: { index: number; path: string; format: Format; results: number; pass: number; fail: number; skip: number; noId: number }[] = [];
  const duplicates: { path: string; id: string; occurrences: number }[] = [];
  const duplicateFiles: { path: string; sameContentAs: string }[] = [], contents = new Map<string, string>();
  const unrecognized: { path: string; format: Format; value: string; count: number }[] = [];
  for (const path of paths) {
    const absolute = await safePath(root, path);
    let text: string;
    try {
      if (!(await lstat(absolute)).isFile()) throw new StudioError('INVALID_ARGUMENT', `Result path is not a regular file: ${path}`);
      text = new TextDecoder('utf-8', { fatal: true }).decode(await readFile(absolute));
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') throw new StudioError('RESULT_FILE_MISSING', `Missing result file: ${path}`, 3);
      if (error instanceof TypeError) throw new StudioError('INVALID_RESULT_FILE', `Invalid UTF-8 result file: ${path}`, 3);
      throw error;
    }
    const fingerprint = hash(text), previous = contents.get(fingerprint);
    if (previous !== undefined) duplicateFiles.push({ path, sameContentAs: previous }); else contents.set(fingerprint, path);
    // Comments/CDATA do not determine the format. Actual XML is parsed and validated below.
    const detectable = text.replace(/<!--[\s\S]*?(?:-->|$)|<!\[CDATA\[[\s\S]*?(?:\]\]>|$)/g, '');
    let format: Format = requested as Format;
    if (requested === 'auto') format = /<test-case(?:\s|\/?>)|<test-run(?:\s|>)/.test(detectable) ? 'nunit'
      : /<testcase(?:\s|\/?>)|<testsuites?(?:\s|>)/.test(detectable) ? 'junit'
        : detectable.includes('Test Completed. Result={') ? 'unreal' : 'text';
    let parsed: Parsed;
    try { parsed = parse(requested === 'auto' && format === 'text' ? detectable : text, format); }
    catch (error) {
      if (error instanceof StudioError) throw new StudioError(error.code, `${path}: ${error.message}`, error.exitCode);
      throw error;
    }
    const run = { index: runs.length + 1, path, format, results: parsed.results.length, pass: 0, fail: 0, skip: 0, noId: parsed.noId };
    const occurrences = new Map<string, number>();
    for (const observation of parsed.results) {
      const row = tests.get(observation.id) ?? { id: observation.id, pass: 0, fail: 0, skip: 0, pattern: '' };
      const key = observation.outcome === 'P' ? 'pass' : observation.outcome === 'F' ? 'fail' : 'skip';
      row[key]++; run[key]++; row.pattern += observation.outcome; tests.set(row.id, row);
      occurrences.set(row.id, (occurrences.get(row.id) ?? 0) + 1);
    }
    for (const [id, count] of occurrences) if (count > 1) duplicates.push({ path, id, occurrences: count });
    unrecognized.push(...parsed.unrecognized.map(item => ({ path, format, ...item })));
    runs.push(run);
  }
  const rows = [...tests.values()].map(row => ({ ...row, countedRuns: row.pass + row.fail,
    failPercent: row.pass + row.fail ? Math.floor(row.fail * 1000 / (row.pass + row.fail)) / 10 : null,
    mixedOutcomes: row.pass > 0 && row.fail > 0, ...classify(row.pass, row.fail) }));
  rows.sort((a, b) => {
    if (!a.countedRuns || !b.countedRuns) return (a.countedRuns ? -1 : b.countedRuns ? 1 : compare(a.id, b.id));
    return b.fail * a.countedRuns - a.fail * b.countedRuns || compare(a.id, b.id);
  });
  const tiers: Record<Tier, number> = { none: 0, 'no-result': 0, 'always-fail': 0, suspected: 0, high: 0, moderate: 0, low: 0, 'below-low': 0 };
  for (const row of rows) tiers[row.tier]++;
  const runsAnalysed = runs.filter(run => run.results > 0).length;
  const warnings = ['Counts describe result occurrences; code revision and independent run identity have not been verified.'];
  if (runsAnalysed < 5) warnings.push('Fewer than 5 files with recognized results; inspect each test sample size.');
  if (duplicates.length) warnings.push('Repeated test IDs within a file may be retries or multiple runs; do not treat them as independent runs without evidence.');
  if (duplicateFiles.length) warnings.push('Identical result file contents may be copied artifacts; verify run identity before interpreting rates.');
  return { project: root, qualityAssessed: false, independenceAssessed: false, scan,
    exitCode: runsAnalysed === 0 ? 3 : 0,
    reason: runsAnalysed === 0 ? 'Files were read but contained no recognized named test results' : null,
    counts: { filesRead: runs.length, runsAnalysed, tests: rows.length, clean: tiers.none,
      mixedOutcomes: rows.filter(row => row.mixedOutcomes).length, alwaysFail: tiers['always-fail'], noResult: tiers['no-result'],
      noId: runs.reduce((sum, run) => sum + run.noId, 0) }, tiers,
    runs: options.runs ? runs : [], tests: options.all ? rows : rows.filter(row => row.fail || row.skip),
    duplicates, duplicateFiles, unrecognized, warnings };
}
