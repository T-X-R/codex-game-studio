import { gunzipSync } from 'node:zlib';
import { StudioError } from './contract.js';
import { metadata } from './metadata.js';

const invalid = (message: string): never => { throw new StudioError('INVALID_ARCHIVE', message, 4); };
const decode = (bytes: Buffer) => {
  try { return new TextDecoder('utf-8', { fatal: true }).decode(bytes); }
  catch { return invalid('Expected UTF-8 archive text'); }
};

/** Read a bounded npm tarball without extracting it or executing package code. */
export function readUpgradeArchive(compressed: Buffer, expectedVersion: string) {
  let tar: Buffer;
  try { tar = gunzipSync(compressed, { maxOutputLength: 128 * 1024 * 1024 }); }
  catch { return invalid('Expected a valid gzip npm archive under 128 MiB uncompressed'); }
  const files = new Map<string, Buffer>();
  const paths = new Set<string>();
  let extended: Record<string, string> = {};
  let longName: string | undefined;
  let end = false;
  for (let offset = 0; offset + 512 <= tar.length;) {
    const header = tar.subarray(offset, offset + 512);
    if (header.every(byte => byte === 0)) {
      if (!tar.subarray(offset).every(byte => byte === 0)) invalid('Nonzero data after the archive terminator');
      end = true; break;
    }
    const field = (start: number, length: number) => decode(header.subarray(start, start + length)).replace(/\0.*$/s, '');
    const octal = (start: number, length: number) => {
      const value = field(start, length).trim();
      if (!/^[0-7]+$/.test(value)) return invalid('Unsupported tar numeric field');
      const number = Number.parseInt(value, 8);
      if (!Number.isSafeInteger(number)) return invalid('Tar size exceeds the supported range');
      return number;
    };
    let checksum = 0;
    for (let i = 0; i < 512; i++) checksum += i >= 148 && i < 156 ? 32 : header[i]!;
    if (checksum !== octal(148, 8)) invalid('Invalid tar header checksum');
    const type = field(156, 1);
    const sizeText = extended.size;
    if (sizeText !== undefined && !/^\d+$/.test(sizeText)) invalid('Invalid extended tar size');
    const size = sizeText === undefined ? octal(124, 12) : Number(sizeText);
    if (!Number.isSafeInteger(size) || size < 0 || offset + 512 + size > tar.length) invalid('Truncated tar entry');
    const body = tar.subarray(offset + 512, offset + 512 + size);
    offset += 512 + Math.ceil(size / 512) * 512;
    if (type === 'x') {
      extended = {};
      for (let i = 0; i < body.length;) {
        const space = body.indexOf(32, i);
        const countText = decode(body.subarray(i, space));
        const count = Number(countText);
        if (space <= i || !/^\d+$/.test(countText) || !Number.isSafeInteger(count) || count <= space - i + 1 || i + count > body.length || body[i + count - 1] !== 10) invalid('Invalid extended tar record');
        const record = decode(body.subarray(space + 1, i + count - 1));
        const equal = record.indexOf('=');
        if (equal < 1 || record.startsWith('GNU.sparse.')) invalid('Unsupported extended tar record');
        extended[record.slice(0, equal)] = record.slice(equal + 1);
        i += count;
      }
      continue;
    }
    if (type === 'L') { longName = decode(body).replace(/\0.*$/s, ''); continue; }
    if (!['', '0', '5'].includes(type)) invalid('Only regular files and directories are accepted in an upgrade archive');
    const prefix = field(345, 155);
    let path = extended.path ?? longName ?? `${prefix ? `${prefix}/` : ''}${field(0, 100)}`;
    extended = {}; longName = undefined;
    if (type === '5') path = path.replace(/\/$/, '');
    if ((path === 'package' && type !== '5') || (path !== 'package' && !path.startsWith('package/')) || /[\\:\0]/.test(path) || path.split('/').some(part => !part || part === '.' || part === '..')) invalid('Unsafe path in upgrade archive');
    if (paths.has(path)) invalid(`Duplicate archive path: ${path}`);
    paths.add(path);
    if (type !== '5') files.set(path, Buffer.from(body));
  }
  if (!end || Object.keys(extended).length || longName !== undefined) invalid('Incomplete npm archive');
  const text = (path: string) => {
    const bytes = files.get(`package/${path}`);
    if (!bytes) return invalid(`Archive is missing ${path}`);
    try { return decode(bytes); } catch { return invalid(`Expected UTF-8 text in ${path}`); }
  };
  let pkg;
  try { pkg = JSON.parse(text('package.json')); } catch { return invalid('Malformed archive package.json'); }
  if (!pkg || typeof pkg !== 'object' || pkg.name !== metadata.name || pkg.version !== expectedVersion) invalid('Archive name/version does not match the exact requested toolkit');
  if (pkg.gameStudio?.installationSchema !== 1) invalid('Target archive does not declare supported gameStudio.installationSchema 1');
  if (!files.has('package/dist/cli.js')) invalid('Archive has no executable toolkit entrypoint');
  const integration: Record<string, string> = {};
  for (const prefix of ['.agents/skills/', '.codex/agents/']) {
    const sourcePrefix = `package/resources/${prefix}`;
    for (const path of files.keys()) {
      if (path.startsWith(sourcePrefix)) integration[path.slice('package/resources/'.length)] = text(path.slice('package/'.length));
    }
    if (!Object.keys(integration).some(path => path.startsWith(prefix))) invalid(`Archive has no ${prefix} content`);
  }
  return { files, integration, launcher: text('resources/studio/codex/run.cjs.template'),
    agents: text('resources/studio/codex/AGENTS.md.template').trimEnd(),
    ignores: text('resources/studio/codex/gitignore.template').trimEnd() };
}

/** Exact supported version pins; reject ranges and downgrade ordering ambiguity. */
export function compareVersions(left: string, right: string): number {
  const parse = (value: string) => {
    const match = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?$/.exec(value);
    if (!match || match[4]?.split('.').some(part => /^\d+$/.test(part) && part.length > 1 && part.startsWith('0'))) throw new StudioError('INVALID_ARGUMENT', 'Use an exact semantic version without a range or build suffix');
    return { numbers: match.slice(1, 4).map(value => BigInt(value!)), prerelease: match[4]?.split('.') };
  };
  const a = parse(left), b = parse(right);
  for (let i = 0; i < 3; i++) if (a.numbers[i] !== b.numbers[i]) return a.numbers[i]! > b.numbers[i]! ? 1 : -1;
  if (!a.prerelease || !b.prerelease) return !a.prerelease && !b.prerelease ? 0 : a.prerelease ? -1 : 1;
  for (let i = 0; i < Math.max(a.prerelease.length, b.prerelease.length); i++) {
    const x = a.prerelease[i], y = b.prerelease[i];
    if (x === y) continue;
    if (x === undefined || y === undefined) return x === undefined ? -1 : 1;
    const xn = /^\d+$/.test(x), yn = /^\d+$/.test(y);
    if (xn && yn) return BigInt(x) > BigInt(y) ? 1 : -1;
    if (xn !== yn) return xn ? -1 : 1;
    return x > y ? 1 : -1;
  }
  return 0;
}
