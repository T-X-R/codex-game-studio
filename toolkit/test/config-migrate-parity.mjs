// Opt-in retained Bash comparison; not part of portable core tests.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtemp, mkdir, readFile, writeFile, cp } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { parse } from 'yaml';
import { planConfigMigration } from '../dist/config-migrate.js';
import { applyInstall } from '../dist/install.js';
const source = fileURLToPath(new URL('../../.claude/scripts/migrate-v1-config.sh', import.meta.url));
const evidence = await mkdtemp(join(tmpdir(), 'studio-config-migrate-parity-'));
const tp = '.claude/docs/technical-preferences.md', report = 'production/migration-report.md';
const checks = [];
async function write(root, path, text) { await mkdir(dirname(join(root, path)), { recursive: true }); await writeFile(join(root, path), text); }
async function pair(name, files) {
  const sourceRoot = join(evidence, name, 'source'), nativeRoot = join(evidence, name, 'native');
  await mkdir(sourceRoot, { recursive: true }); await mkdir(nativeRoot, { recursive: true });
  for (const [path, text] of Object.entries(files)) { await write(sourceRoot, path, text); await write(nativeRoot, path, text); }
  await mkdir(join(sourceRoot, '.claude/scripts'), { recursive: true });
  await cp(source, join(sourceRoot, '.claude/scripts/migrate-v1-config.sh'));
  return { sourceRoot, nativeRoot };
}
function bash(root, ...args) { return spawnSync('bash', [join(root, '.claude/scripts/migrate-v1-config.sh'), ...args], { encoding: 'utf8', env: { ...process.env, LC_ALL: 'C' } }); }
async function check(name, run) {
  try { const detail = await run(); checks.push({ name, result: 'PASS', ...detail }); }
  catch (error) { checks.push({ name, result: 'FAIL', error: error.message }); }
}
function values(text) { const config = parse(text); delete config.framework; return config; }
function preservedKeys(text) { return [...text.matchAll(/^\| `([^`]+)` \|/gm)].map(match => match[1]).sort(); }
const rich = `## Engine & Language
- **Engine**: Unity 6000.3.23f1
- **Language**: C#
- **Rendering**: URP
- **Physics**: PhysX
## Input & Platform
- **Target Platforms**: Windows (desktop, handheld), Web
- **Primary Input**: Keyboard and mouse
- **Gamepad Support**: Yes
- **Touch Support**: No
## Naming Conventions
- **Classes**: PascalCase
- **Variables**: camelCase
- **Constants**: UPPER_CASE
- **Signals/Events**: PastTense
- **Files**: PascalCase
- **Scenes/Prefabs**: PascalCase
## Performance Budgets
- **Target Framerate**: 60FPS
- **Frame Budget**: 16.67ms
- **Draw Calls**: 1000
- **Memory Ceiling**: 2048MB
## Testing
- **Framework**: NUnit
- **Minimum Coverage**: 75%
## Engine Specialists
- **Language/Code Specialist**: unity-specialist (C#)
- **Shader Specialist**: shader-programmer (shader work)
- **UI Specialist**: ui-programmer
- **Additional Specialists**: qa-tester (unit, integration), performance-analyst
## Forbidden Patterns
Keep original custom rules.
## Custom production notes
Keep these notes too.
`;
const scenarios = {
  complete: { [tp]: rich, 'production/stage.txt': ' Systems Design \r\n', 'production/review-mode.txt': 'none\r\n' },
  'absent-stage-review': { [tp]: '## Testing\n- **Framework**: gdUnit4\n' },
  'partial-and-prose': { [tp]: `## Engine & Language\n- **Engine**: Godot\n- **Language**: GDScript\n## Performance Budgets\n- **Target Framerate**: 30 on console;\n  60 on PC\n- **Memory Ceiling**: 1024MB\n## Engine Specialists\n- **Language/Code Specialist**: first-specialist (Blueprint) or second-specialist (C++)\n` },
  'short-naming-aliases': { [tp]: '## Naming Conventions\n- **Signals**: past_tense\n- **Scenes**: snake_case\n' },
  'quoted-preferences': { [tp]: '## Testing\n- **Framework**: Runner "custom" \\ pinned\n' },
  'unknown-stage-review': { 'production/stage.txt': 'Alpha (draft)\n', 'production/review-mode.txt': 'custom-review\n' },
};
for (const [name, files] of Object.entries(scenarios)) await check(`migration-${name}`, async () => {
  const { sourceRoot, nativeRoot } = await pair(name, files);
  const preview = bash(sourceRoot, '--dry-run'); assert.equal(preview.status, 0, preview.stderr);
  const current = await planConfigMigration(nativeRoot); assert.equal(current.action, 'migrate');
  for (const root of [sourceRoot, nativeRoot]) await assert.rejects(readFile(join(root, 'project.yaml')), { code: 'ENOENT' });
  const old = bash(sourceRoot); assert.equal(old.status, 0, old.stderr);
  await applyInstall(current.plan);
  const oldYaml = await readFile(join(sourceRoot, 'project.yaml'), 'utf8'), newYaml = await readFile(join(nativeRoot, 'project.yaml'), 'utf8');
  assert.deepEqual(values(newYaml), values(oldYaml));
  const oldReport = await readFile(join(sourceRoot, report), 'utf8'), newReport = await readFile(join(nativeRoot, report), 'utf8');
  assert.deepEqual(preservedKeys(newReport), preservedKeys(oldReport));
  for (const [path, text] of Object.entries(files)) {
    assert.equal(await readFile(join(nativeRoot, path), 'utf8'), text);
    assert.equal(await readFile(join(sourceRoot, path), 'utf8'), text);
  }
  if (files['production/stage.txt'] || files['production/review-mode.txt']) {
    const oldFinal = bash(sourceRoot, '--finalize'); assert.equal(oldFinal.status, 0, oldFinal.stderr);
    const finalize = await planConfigMigration(nativeRoot, { finalize: true }); assert.equal(finalize.action, 'finalize');
    await applyInstall(finalize.plan);
    for (const path of ['production/stage.txt', 'production/review-mode.txt']) if (files[path]) {
      for (const root of [sourceRoot, nativeRoot]) await assert.rejects(readFile(join(root, path)), { code: 'ENOENT' });
    }
    if (files[tp]) assert.equal(await readFile(join(nativeRoot, tp), 'utf8'), files[tp]);
  }
  return { settings: preservedKeys(newReport).length, sourceExit: 0, native: 'migrate' };
});
for (const [name, files] of Object.entries({
  'no-legacy': {},
  'fresh-template': { [tp]: '## Engine & Language\n- **Engine**: [TO BE CONFIGURED]\n## Testing\n- **Required Tests**: Balance formulas, gameplay\n' },
  'yaml-only': { 'project.yaml': '{}\n' },
  'agreeing-mirrors': { 'project.yaml': 'project:\n  stage: Technical Setup\nmodes:\n  review_mode: solo\n', 'production/stage.txt': 'Technical Setup\n', 'production/review-mode.txt': 'none\n' },
})) await check(`noop-${name}`, async () => {
  const { sourceRoot, nativeRoot } = await pair(name, files), old = bash(sourceRoot, '--dry-run');
  assert.equal(old.status, 0, old.stderr); assert.match(old.stdout, /Nothing to do/);
  const result = await planConfigMigration(nativeRoot); assert.equal(result.action, 'noop'); assert.equal(result.plan.changes.length, 0);
  return { sourceExit: 0, native: 'noop' };
});
for (const [name, yaml, previousReport] of [['disagreeing-values', 'project:\n  stage: Polish\n', false], ['already-migrated', 'project:\n  stage: Production\n', true]]) await check(`conflict-${name}`, async () => {
  const files = { 'project.yaml': yaml, 'production/stage.txt': 'Production\n', ...(previousReport ? { [report]: 'previous report\n' } : {}) };
  const { sourceRoot, nativeRoot } = await pair(name, files), old = bash(sourceRoot, '--dry-run');
  assert.equal(old.status, 3); await assert.rejects(planConfigMigration(nativeRoot), { code: 'MIGRATION_CONFLICT', exitCode: 4 });
  for (const [path, text] of Object.entries(files)) assert.equal(await readFile(join(nativeRoot, path), 'utf8'), text);
  return { sourceExit: 3, nativeExit: 4, note: 'Normalized to toolkit conflict exit code' };
});
await check('finalize-mismatch-no-delete', async () => {
  const files = { 'project.yaml': 'project:\n  stage: Production\nmodes:\n  review_mode: full\n', 'production/stage.txt': 'Production\n', 'production/review-mode.txt': 'none\n' };
  const { sourceRoot, nativeRoot } = await pair('finalize-mismatch', files);
  assert.equal(bash(sourceRoot, '--finalize').status, 4);
  await assert.rejects(planConfigMigration(nativeRoot, { finalize: true }), { code: 'MIGRATION_CONFLICT', exitCode: 4 });
  for (const [path, text] of Object.entries(files)) assert.equal(await readFile(join(nativeRoot, path), 'utf8'), text);
  return { sourceExit: 4, nativeExit: 4 };
});
const result = {
  node: process.version, platform: process.platform, sourceHash: createHash('sha256').update(await readFile(source)).digest('hex'),
  comparisons: checks.length, result: checks.every(row => row.result === 'PASS') ? 'PASS' : 'FAIL', checks,
  intentionalDifferences: [
    'framework.version uses actual Codex toolkit metadata; YAML formatting and report wording are native',
    'Whole parsed YAML paths/all mapped values replace prefix grep; malformed current YAML is refused',
    'Unknown enums safely quoted with _migration_warning; numeric coverage range/integer and draw-call integer checks',
    'Malformed UTF-8/multiline legacy files are preserved and reported, not silently truncated',
    'Comment/fenced examples and ambiguous duplicate preference keys are not real configuration',
    'Canonical preferences can migrate; rival canonical/legacy values conflict explicitly',
    'Existing report is protected; grouped guarded writes/cleanup use transaction rollback and backups',
    'Unresolved legacy specialist identities reported instead of claiming native role availability',
    'Source coexistence refusal exit3 maps to toolkit conflict exit4; empty/unverifiable finalize values are refused',
  ],
  scope: 'Source normal-input parsed-value/report-key/no-op/conflict/finalize parity; corrected defects tested separately. No live adoption or cross-platform acceptance claim.',
};
await writeFile(join(evidence, 'report.json'), JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify({ evidence, ...result }));
if (result.result !== 'PASS') process.exitCode = 1;
