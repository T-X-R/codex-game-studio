import { access, lstat, open, readFile, readdir, realpath, stat } from 'node:fs/promises';
import { constants } from 'node:fs';
import { basename, delimiter, resolve } from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { readSettings } from './config.js';
import { StudioError } from './contract.js';
import { excludedCodeDirectories, resolveEngineRow } from './engine.js';
import { safePath } from './files.js';

interface Options { engine?: string; category?: string; budget?: string[]; maxDim?: string | number; sampleRates?: string; nameRegex?: string; files?: boolean }
interface RootObservation { value: string | null; source: string; state: string; reason?: string }
export interface FileTool { executable: string | null; describe(path: string): Promise<{ description: string | null; reason?: string }> }
interface Fact { path: string; category: string; type: string; bytes: number | null; dimensions: string | null; sampleRate: number | null }
interface Row { kind: string; path: string; [key: string]: string | number | null }
interface Check { name: string; state: 'ran' | 'not_run' | 'not_checkable'; detail: string }
const categories = ['art', 'audio', 'vfx', 'shaders', 'data'];
const lower = (text: string) => text.replace(/[A-Z]/g, char => char.toLowerCase());
const compare = (a: string, b: string) => Buffer.compare(Buffer.from(a), Buffer.from(b));
const extension = (path: string) => lower(/\.([^.]*)$/.exec(basename(path))?.[1] ?? '');
const texture = /^(png|jpg|jpeg|webp|tga|bmp|exr|hdr|dds|ktx|ktx2)$/;
const audio = /^(ogg|wav|mp3|flac|opus|m4a|aac|aif|aiff)$/;
const typeOf = (ext: string) => texture.test(ext) ? 'texture' : audio.test(ext) ? 'audio' : /^(json|yaml|yml)$/.test(ext) ? 'data' : 'other';
const execute = promisify(execFile);

async function fileTool(): Promise<FileTool> {
  let executable: string | null = null;
  for (const directory of (process.env.PATH ?? '').split(delimiter)) {
    const path = resolve(directory, process.platform === 'win32' ? 'file.exe' : 'file');
    try { await access(path, constants.X_OK); if ((await stat(path)).isFile()) { executable = path; break; } }
    catch (error) { if (!['ENOENT', 'ENOTDIR', 'EACCES'].includes((error as NodeJS.ErrnoException).code ?? '')) throw error; }
  }
  return { executable, describe: async path => {
    if (!executable) return { description: null, reason: 'file is not installed' };
    try { return { description: (await execute(executable, ['-b', path], { timeout: 10_000, maxBuffer: 128 * 1024, env: { ...process.env, LC_ALL: 'C' } })).stdout.trimEnd() }; }
    catch (error) { return { description: null, reason: `file could not read sample rate: ${(error as Error).message.slice(0, 400)}` }; }
  } };
}
function namingPattern(pattern: string) {
  const classes: Record<string, string> = { alnum: 'A-Za-z0-9', alpha: 'A-Za-z', blank: ' \\t', cntrl: '\\x00-\\x1f\\x7f',
    digit: '0-9', graph: '\\x21-\\x7e', lower: 'a-z', print: '\\x20-\\x7e', punct: '\\x21-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\x7e',
    space: ' \\t\\r\\n\\v\\f', upper: 'A-Z', xdigit: 'A-Fa-f0-9' };
  if (/\(\?/.test(pattern)) throw new StudioError('INVALID_ARGUMENT', '--name-regex requires POSIX ERE, not lookaround or special groups');
  const bytes = Buffer.from(pattern).toString('latin1');
  let source = '';
  for (let index = 0; index < bytes.length; index++) {
    const char = bytes[index]!, next = bytes[index + 1];
    if (char !== '\\' || next === undefined) { source += char; continue; }
    // Preserve paired backslashes; ERE has no JavaScript shorthand classes or backreferences.
    if (/[A-Za-z0-9]/.test(next) && !'tnrfv'.includes(next)) throw new StudioError('INVALID_ARGUMENT', 'Use POSIX bracket classes instead of shorthand escapes or backreferences');
    source += char + next; index++;
  }
  source = source.replace(/\[([.=])(.*?)\1\]/g, (_, _kind: string, element: string) => {
    if (element.length !== 1 || element.charCodeAt(0) > 127) throw new StudioError('INVALID_ARGUMENT', 'Only single-character C-locale collating elements are supported');
    return /[\\\]\[\^-]/.test(element) ? `\\${element}` : element;
  });
  const translated = source.replace(/\[:([a-z]+):\]/g, (_, name: string) => {
    if (!classes[name]) throw new StudioError('INVALID_ARGUMENT', `Unsupported POSIX class: ${name}`);
    return classes[name];
  });
  try { return new RegExp(translated); }
  catch { throw new StudioError('INVALID_ARGUMENT', 'Invalid --name-regex expression'); }
}
function optionsFor(options: Options) {
  const budgets = new Map<string, number>();
  for (const budget of options.budget ?? []) {
    const match = /^([A-Za-z0-9]+)=([0-9]+)([KkMm]?)$/.exec(budget);
    if (!match) throw new StudioError('INVALID_ARGUMENT', '--budget requires KEY=BYTES with optional K or M suffix');
    const name = lower(match[1]!), key = name === 'all' ? name : `${['texture', 'audio', 'data', 'other'].includes(name) ? 'type' : 'ext'}:${name}`;
    const bytes = Number(match[2]) * ({ k: 1024, m: 1048576 }[lower(match[3]!)] ?? 1);
    if (!Number.isSafeInteger(bytes) || budgets.has(key)) throw new StudioError('INVALID_ARGUMENT', `Invalid or duplicate budget: ${budget}`);
    budgets.set(key, bytes);
  }
  const maxDim = options.maxDim === undefined ? 0 : Number(options.maxDim);
  if (options.maxDim !== undefined && (!/^[0-9]+$/.test(String(options.maxDim)) || !Number.isSafeInteger(maxDim) || maxDim < 1)) throw new StudioError('INVALID_ARGUMENT', '--max-dim requires a positive whole number');
  const rates = options.sampleRates ?? '';
  if (rates && (!/^[0-9]+(?:,[0-9]+)*$/.test(rates) || rates.split(',').some(value => !Number.isSafeInteger(Number(value))))) throw new StudioError('INVALID_ARGUMENT', '--sample-rates requires comma-separated whole Hz values');
  return { budgets, maxDim, rates: new Set(rates ? rates.split(',').map(Number) : []), name: options.nameRegex ? namingPattern(options.nameRegex) : null };
}
function nameBreaks(name: string) {
  const dot = name.lastIndexOf('.'), parts = dot < 0 ? [name, ''] : [name.slice(0, dot), name.slice(dot + 1)];
  const breaks = new Set<string>();
  for (const [index, part] of parts.entries()) for (const char of Buffer.from(part).toString('latin1')) {
    if ((index === 0 ? /[a-z0-9_]/ : /[a-z0-9]/).test(char)) continue;
    breaks.add(/[A-Z]/.test(char) ? 'uppercase' : char === ' ' ? 'space' : char === '-' ? 'hyphen' : char === '.' ? 'dot' : 'other');
  }
  return [...breaks].join(',');
}
async function pngDimensions(path: string) {
  const file = await open(path, 'r');
  try {
    const bytes = Buffer.alloc(24), { bytesRead } = await file.read(bytes, 0, 24, 0);
    if (bytesRead < 24) return { reason: 'too short to hold a PNG header' };
    if (!bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) return { reason: 'no PNG signature' };
    if (bytes.toString('ascii', 12, 16) !== 'IHDR') return { reason: 'no IHDR chunk after the signature' };
    return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
  } finally { await file.close(); }
}
const powerOfTwo = (value: number) => value > 0 && Number.isInteger(Math.log2(value));

/** Source-compatible measurements. No asset is written, executed, converted or judged compliant. */
export async function scanAssets(project: string, options: Options = {}, suppliedTool?: FileTool) {
  const parsed = optionsFor(options), root = await realpath(project);
  if (!(await lstat(root)).isDirectory()) throw new StudioError('INVALID_ARGUMENT', 'Asset scan root must be a directory');
  const { settings, warnings } = await readSettings(root, ['engine.name', 'engine.code_root', 'engine.test_root']);
  if (options.engine) {
    const key = lower(options.engine), name = key.startsWith('unreal') ? 'Unreal' : { godot: 'Godot', unity: 'Unity', web: 'Web' }[key];
    if (!name) throw new StudioError('INVALID_ARGUMENT', '--engine requires godot, unity, unreal or web');
    settings['engine.name'] = { value: name, source: 'flag' };
  }
  const layout = await resolveEngineRow(root, settings) as unknown as { engine: { value: string | null; source: string }; code_root: RootObservation; asset_root: RootObservation };
  const engine = lower(layout.engine.value ?? ''), category = lower(options.category ?? '');
  if (engine === 'godot' && category && !categories.includes(category)) throw new StudioError('INVALID_ARGUMENT', 'Godot category must be art, audio, vfx, shaders or data');
  const checks: Check[] = [], observations: Row[] = [], facts: Fact[] = [];
  const result = { project: root, qualityAssessed: false, engine: { name: engine || null, source: layout.engine.source },
    assetRoot: layout.asset_root, codeRoot: layout.code_root, category: category || null, scanned: 0, outsideScope: engine === 'godot' ? 0 : null,
    excluded: [] as { kind: string; count: number }[], categories: [] as { name: string; count: number }[], checks,
    hits: {} as Record<string, number | null>, observations, ...(options.files ? { files: facts } : {}), warnings,
    audioTool: null as { executable: string | null; state: 'available' | 'missing' } | null,
    exitCode: 0, reason: null as string | null };
  if (!['godot', 'unity', 'unreal', 'web'].includes(engine)) { result.exitCode = 3; result.reason = 'No supported asset engine is configured'; return result; }
  if (layout.asset_root.state !== 'available' || !layout.asset_root.value) {
    result.exitCode = layout.asset_root.state === 'missing' ? 4 : 3;
    result.reason = layout.asset_root.reason ?? 'Asset root is unavailable'; return result;
  }
  const assetRoot = layout.asset_root.value;
  const walk = async (path: string, skipTop: string[] = []): Promise<string[]> => {
    const found: string[] = [];
    for (const entry of await readdir(path ? await safePath(root, path) : root, { withFileTypes: true })) {
      if (!path && skipTop.includes(entry.name)) continue;
      const next = path ? `${path}/${entry.name}` : entry.name;
      if (entry.isDirectory()) found.push(...await walk(next));
      else if (entry.isFile()) found.push(next);
    }
    return found.sort(compare);
  };
  const all = await walk(assetRoot), existing = new Set<string>(), kept: string[] = [];
  const excluded = new Map((engine === 'godot' ? ['.import', '.uid', '.gitkeep'] : engine === 'unity' ? ['.meta', '.cs', '.asmdef', '.gitkeep'] : engine === 'unreal' ? ['not .uasset or .umap', '.gitkeep'] : ['.gitkeep']).map(key => [key, 0]));
  const categoryCounts = new Map<string, number>();
  const categoryOf = (path: string) => path.slice(assetRoot.length + 1).split('/').length > 1 ? path.slice(assetRoot.length + 1).split('/')[0]! : '-';
  for (const path of all) {
    const ext = extension(path), name = basename(path), cat = categoryOf(path);
    if (engine === 'godot' && ext !== 'import') existing.add(path);
    const reason = name === '.gitkeep' ? '.gitkeep' : engine === 'godot' && ['import', 'uid'].includes(ext) ? `.${ext}`
      : engine === 'unity' && ['meta', 'cs', 'asmdef'].includes(ext) ? `.${ext}` : engine === 'unreal' && !['uasset', 'umap'].includes(ext) ? 'not .uasset or .umap' : null;
    if (reason) { excluded.set(reason, (excluded.get(reason) ?? 0) + 1); continue; }
    if (engine === 'godot' && !categories.includes(cat)) { result.outsideScope!++; continue; }
    if (category && lower(cat) !== category) continue;
    kept.push(path); categoryCounts.set(cat, (categoryCounts.get(cat) ?? 0) + 1);
  }
  result.scanned = kept.length;
  result.excluded = [...excluded].map(([kind, count]) => ({ kind, count }));
  result.categories = (engine === 'godot' ? categories : [...categoryCounts.keys()].sort(compare)).map(name => ({ name, count: categoryCounts.get(name) ?? 0 }));
  const tool = suppliedTool ?? await fileTool();
  result.audioTool = { executable: tool.executable, state: tool.executable ? 'available' : 'missing' };
  const noData = kept.length ? null : `no assets under ${assetRoot}`, unreal = 'asset files do not keep their source format, dimensions or sample rate';
  const check = (name: string, disabled: string | null, detail: string) => checks.push({ name, state: disabled ? 'not_run' : 'ran', detail: disabled ?? detail });
  check('naming', noData ?? (parsed.name || engine === 'godot' ? null : `no naming rule for ${engine}; pass the art bible's rule with --name-regex`), parsed.name ? `name_regex ${options.nameRegex}` : 'lowercase_underscore');
  if (engine === 'godot' && !parsed.name) for (const [name, cat, explanation] of [['art_pattern', 'art', 'the category and size values are not defined and the examples disagree'], ['audio_pattern', 'audio', 'the category values are not defined and the name may hold any number of words']]) {
    checks.push({ name: name!, state: noData ? 'not_run' : 'not_checkable', detail: noData ?? `${categoryCounts.get(cat!) ?? 0} files under assets/${cat}; ${explanation}` });
  }
  check('pot', noData ?? (engine === 'unreal' ? unreal : null), 'PNG width and height from the IHDR bytes');
  check('size', noData ?? (parsed.budgets.size ? null : 'no --budget flag given'), (options.budget ?? []).join(' '));
  check('dim', noData ?? (!parsed.maxDim ? 'no --max-dim flag given' : engine === 'unreal' ? unreal : null), `--max-dim ${parsed.maxDim}`);
  check('rate', noData ?? (engine === 'unreal' ? unreal : !tool.executable ? 'file is not installed' : null), parsed.rates.size ? `file -b; allowed ${options.sampleRates}` : 'file -b; no --sample-rates flag given, none compared');
  let corpus: string[] = [], codeFiles = 0;
  if (engine === 'godot' && layout.code_root.state === 'available' && layout.code_root.value) {
    codeFiles = (await walk(layout.code_root.value === '.' ? '' : layout.code_root.value, layout.code_root.value === '.' ? [...excludedCodeDirectories, '.godot'] : [])).filter(path => /\.(gd|cs|gdshader)$/.test(path)).length;
    if (codeFiles) corpus = (await walk('', ['.godot', '.git', '.claude', '.codex', '.agents', '.game-studio', 'toolkit', 'studio', 'node_modules', 'dist']))
      .filter(path => /\.(gd|cs|gdshader|gdshaderinc|tscn|tres)$/.test(path) || basename(path) === 'project.godot');
  }
  const noCode = codeFiles ? null : layout.code_root.state !== 'available' ? layout.code_root.reason ?? 'code root is unavailable' : `no source files under ${layout.code_root.value}/`;
  check('orphans', noData ?? (engine === 'web' ? `no reference syntax is defined for ${engine}` : engine !== 'godot' ? 'references live in scenes, prefabs and other assets, not in code' : noCode), `${corpus.length} files searched for res:// paths`);
  check('missing', engine !== 'godot' ? `no reference syntax is defined for ${engine}` : noCode, `${corpus.length} files searched for res:// paths`);
  check('data', 'JSON and YAML validity and schemas are not checked here', '');
  check('format', 'file formats are not checked here: the skill does not say how to tell a UI or 3D texture', '');
  check('last_modified', 'not read: the source helper does not measure modification time', '');
  const ran = (name: string) => checks.some(item => item.name === name && item.state === 'ran');
  const rows = new Map<string, Row[]>();
  const add = (row: Row) => { const group = rows.get(row.kind) ?? []; group.push(row); rows.set(row.kind, group); };
  for (const path of kept) {
    const absolute = await safePath(root, path), ext = extension(path), type = typeOf(ext);
    const fact: Fact = { path, category: categoryOf(path), type, bytes: (await lstat(absolute)).size, dimensions: null, sampleRate: null };
    if (ran('naming')) {
      const detail = parsed.name ? parsed.name.test(Buffer.from(basename(path)).toString('latin1')) ? '' : `does not match ${options.nameRegex}` : nameBreaks(basename(path));
      if (detail) add({ kind: 'NAMING', path, rule: parsed.name ? 'name_regex' : 'lowercase_underscore', detail });
    }
    if (type === 'texture' && engine !== 'unreal') {
      let dimensions;
      try { dimensions = ext === 'png' ? await pngDimensions(absolute) : { reason: `only PNG headers are read, not ${ext}` }; }
      catch (error) { dimensions = { reason: `PNG header could not be read: ${(error as Error).message}` }; }
      if (dimensions.reason) add({ kind: 'NOTREAD', path, measurement: 'dims', reason: dimensions.reason });
      else {
        const width = dimensions.width!, height = dimensions.height!; fact.dimensions = `${width}x${height}`;
        const wp = powerOfTwo(width), hp = powerOfTwo(height);
        if (!wp || !hp) add({ kind: 'POT', path, dimensions: fact.dimensions, axis: !wp && !hp ? 'both' : !wp ? 'width' : 'height' });
        if (parsed.maxDim && (width > parsed.maxDim || height > parsed.maxDim)) add({ kind: 'DIM', path, dimensions: fact.dimensions, maximum: parsed.maxDim });
      }
    }
    if (type === 'audio' && engine !== 'unreal') {
      const measured = tool.executable ? await tool.describe(absolute) : { description: null, reason: 'file is not installed' };
      const hz = /([0-9]+) Hz/.exec(measured.description ?? ''), khz = /([0-9]+(?:\.[0-9]+)?) kHz/.exec(measured.description ?? '');
      fact.sampleRate = hz ? Number(hz[1]) : khz ? Math.floor(Number(khz[1]) * 1000 + 0.5) : null;
      if (fact.sampleRate === null) add({ kind: 'NOTREAD', path, measurement: 'rate', reason: measured.reason ?? 'file reports no sample rate' });
      else if (parsed.rates.size && !parsed.rates.has(fact.sampleRate)) add({ kind: 'RATE', path, hz: fact.sampleRate, allowed: options.sampleRates! });
    }
    const key = [`ext:${ext}`, `type:${type}`, 'all'].find(key => parsed.budgets.has(key));
    if (key && fact.bytes! > parsed.budgets.get(key)!) add({ kind: 'SIZE', path, bytes: fact.bytes, budget: parsed.budgets.get(key)!, overage: fact.bytes! - parsed.budgets.get(key)!, key });
    facts.push(fact);
  }
  const references = new Map<string, { location: string; count: number; other: boolean }>(), dynamic = new Map<string, { mode: string; location: string }>();
  for (const path of corpus) for (const [line, raw] of (await readFile(await safePath(root, path), 'utf8')).split('\n').entries()) {
    let rest = raw.replace(/\r$/, ''), index;
    while ((index = rest.indexOf('res://')) >= 0) {
      const previous = rest[index - 1], tail = rest.slice(index + 6);
      let token;
      if (previous === '"' || previous === "'") { const end = tail.indexOf(previous); token = end >= 0 ? tail.slice(0, end) : tail; }
      else token = tail.split(/[ \t"'(){},;<>\]\[]/, 1)[0]!.replace(/[.:!?]+$/, '');
      rest = tail.slice(token.length);
      if (!token.startsWith(`${assetRoot}/`)) continue;
      const location = `${path}:${line + 1}`;
      if (token.endsWith('/') || /[%*?]/.test(token)) {
        if (!dynamic.has(token)) dynamic.set(token, { mode: token.endsWith('/') ? 'prefix' : 'pattern', location });
      } else {
        const value = references.get(token) ?? { location, count: 0, other: false };
        value.count++; value.other ||= token !== path; references.set(token, value);
      }
    }
  }
  if (ran('orphans')) for (const fact of facts) {
    if (!references.get(fact.path)?.other && ![...dynamic].some(([prefix, value]) => value.mode === 'prefix' && fact.path.startsWith(prefix))) add({ kind: 'ORPHAN', path: fact.path, bytes: fact.bytes });
  }
  const inCategory = (path: string) => !category || lower(path.slice(assetRoot.length + 1).split('/')[0]!) === category;
  if (ran('missing')) for (const [path, value] of [...references].sort(([a], [b]) => compare(a, b))) {
    if (!existing.has(path) && inCategory(path)) add({ kind: 'MISSING', path, location: value.location, references: value.count });
  }
  if (ran('orphans') || ran('missing')) for (const [path, value] of [...dynamic].sort(([a], [b]) => compare(a, b))) {
    if (inCategory(path)) add({ kind: 'DYNAMIC', path, mode: value.mode, location: value.location, covered: value.mode === 'prefix' ? kept.filter(file => file.startsWith(path)).length : null });
  }
  for (const kind of ['NAMING', 'POT', 'SIZE', 'DIM', 'RATE', 'NOTREAD', 'ORPHAN', 'MISSING', 'DYNAMIC']) observations.push(...rows.get(kind) ?? []);
  for (const [name, kind, assessed] of [['naming', 'NAMING', ran('naming')], ['pot', 'POT', ran('pot')], ['size', 'SIZE', ran('size')], ['dim', 'DIM', ran('dim')],
    ['rate', 'RATE', ran('rate') && parsed.rates.size > 0], ['notread', 'NOTREAD', ran('pot') || ran('rate')], ['orphan', 'ORPHAN', ran('orphans')], ['missing', 'MISSING', ran('missing')]] as const) result.hits[name] = assessed ? rows.get(kind)?.length ?? 0 : null;
  return result;
}
