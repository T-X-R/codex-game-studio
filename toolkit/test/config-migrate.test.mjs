import assert from 'node:assert/strict';
import test from 'node:test';
import { mkdtemp, mkdir, readFile, writeFile, rm, readdir, symlink, link } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { parse } from 'yaml';
import { planConfigMigration } from '../dist/config-migrate.js';
import { applyInstall } from '../dist/install.js';

const tp = '.claude/docs/technical-preferences.md';
const full = `# Technical preferences
## Engine & Language
- **Engine**: Godot 4.6.1
- **Language**: GDScript
- **Rendering**: Forward+
- **Physics**: Jolt
## Input & Platform
- **Target Platforms**: PC (Windows, Linux), Web
- **Primary Input**: Keyboard & Mouse
- **Gamepad Support**: Yes
- **Touch Support**: No
## Naming Conventions
- **Classes**: PascalCase
- **Variables**: snake_case
- **Constants**: UPPER_CASE
- **Signals/Events**: past_tense
- **Files**: snake_case
- **Scenes/Prefabs**: snake_case
## Performance Budgets
- **Target Framerate**: 60 fps
- **Frame Budget**: 16.67ms
- **Draw Calls**: 1000
- **Memory Ceiling**: 1024MB
## Testing
- **Framework**: gdUnit4
- **Minimum Coverage**: 80%
## Engine Specialists
- **Language/Code Specialist**: godot-gdscript-specialist (GDScript)
- **Shader Specialist**: godot-shader-specialist
- **UI Specialist**: ui-programmer
- **Additional Specialists**: economy-designer (balance, tuning), qa-tester (coverage)
## Forbidden Patterns
Never erase these rules.
## Custom build notes
Keep custom notes.
`;
async function fixture(t, files = {}) {
  const root = await mkdtemp(join(tmpdir(), 'studio-config-migrate-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const write = async (path, bytes) => { await mkdir(dirname(join(root, path)), { recursive: true }); await writeFile(join(root, path), bytes); };
  for (const [path, bytes] of Object.entries(files)) await write(path, bytes);
  return { root, write };
}
const read = (root, path) => readFile(join(root, path), 'utf8');
const absent = (root, path) => assert.rejects(read(root, path), { code: 'ENOENT' });
const effects = result => result.plan.changes.filter(change => change.before !== change.after);

test('fenced comment examples cannot hide following real preferences or invent mappings', async t => {
  const { root } = await fixture(t, { [tp]: '````md\n<!-- example\n```\n## Engine & Language\n- **Engine**: Fake 9\n````\n## Engine & Language\n- **Engine**: Godot 4.6.1\n' });
  const result = await planConfigMigration(root);
  assert.equal(result.action, 'migrate');
  assert.equal(result.preserved.find(entry => entry.key === 'engine.name').value, 'Godot');
  assert.equal(result.preserved.find(entry => entry.key === 'engine.version').value, '4.6.1');
});

test('complete migration plans without writes, maps every family and retains all originals', async t => {
  const originals = { [tp]: full, 'production/stage.txt': '  Systems Design \r\n', 'production/review-mode.txt': ' none\r\n' };
  const { root } = await fixture(t, originals);
  const result = await planConfigMigration(root);
  assert.equal(result.action, 'migrate');
  assert.deepEqual(effects(result).map(change => change.path), ['project.yaml', 'production/migration-report.md']);
  await absent(root, 'project.yaml'); await absent(root, 'production/migration-report.md'); await absent(root, '.game-studio');
  const values = parse(effects(result)[0].after);
  assert.equal(values.schema_version, 1);
  assert.deepEqual(values.project, { stage: 'Systems Design' });
  assert.deepEqual(values.modes, { review_mode: 'solo' });
  assert.deepEqual(values.engine, { name: 'Godot', version: '4.6.1', language: 'GDScript', rendering: 'Forward+', physics: 'Jolt' });
  assert.deepEqual(values.platform, { targets: ['PC (Windows, Linux)', 'Web'], primary_input: 'Keyboard & Mouse', gamepad_support: 'Yes', touch_support: 'No' });
  assert.deepEqual(values.naming, { classes: 'PascalCase', variables: 'snake_case', constants: 'UPPER_CASE', signals: 'past_tense', files: 'snake_case', scenes: 'snake_case' });
  assert.deepEqual(values.performance, { target_framerate: 60, frame_budget_ms: 16.67, draw_call_limit: 1000, memory_ceiling_mb: 1024 });
  assert.deepEqual(values.testing, { framework: 'gdUnit4' }); assert.deepEqual(values.qa, { coverage_minimum: 80 });
  assert.deepEqual(values.specialists, { code: 'godot-gdscript-specialist', shader: 'godot-shader-specialist', ui: 'ui-programmer', additional: ['economy-designer', 'qa-tester'] });
  assert.ok(result.warnings.some(value => value.includes('none renamed to solo')));
  assert.ok(result.warnings.some(value => value.includes('Codex role availability is unresolved')));
  assert.ok(result.manualReview.some(value => value.includes('Custom build notes')));
  for (const entry of result.preserved.filter(entry => entry.value !== null)) assert.ok(result.report.includes(`\`${entry.key}\``), entry.key);
  for (const section of ['Source files detected', 'Values preserved', 'Defaults applied', 'Warnings', 'Manual review']) assert.ok(result.report.includes(`## ${section}`));
  await applyInstall(result.plan);
  assert.deepEqual(parse(await read(root, 'project.yaml')), values);
  assert.equal(await read(root, 'production/migration-report.md'), result.report);
  for (const [path, content] of Object.entries(originals)) assert.equal(await read(root, path), content);
  await assert.rejects(planConfigMigration(root), { code: 'MIGRATION_CONFLICT' });
  const finalization = await planConfigMigration(root, { finalize: true });
  assert.equal(finalization.action, 'finalize');
  assert.deepEqual(effects(finalization).map(change => change.path), ['production/stage.txt', 'production/review-mode.txt']);
  await applyInstall(finalization.plan);
  await absent(root, 'production/stage.txt'); await absent(root, 'production/review-mode.txt');
  assert.equal(await read(root, tp), full); assert.equal(await read(root, 'production/migration-report.md'), result.report);
  assert.equal((await planConfigMigration(root, { finalize: true })).action, 'noop');
});

test('absent stage/review are omitted; unknown string values are safely quoted and reported', async t => {
  const { root } = await fixture(t, { [tp]: '## Testing\n- **Framework**: NUnit "custom" \\ runner\n' });
  const result = await planConfigMigration(root), yaml = effects(result)[0].after, values = parse(yaml);
  assert.equal(values.project, undefined); assert.equal(values.modes, undefined);
  assert.equal(values.testing.framework, 'NUnit "custom" \\ runner');
  assert.match(result.report, /review_mode.*deliberately not written/);
  assert.match(result.report, /rigor.*not written/);
  const custom = await fixture(t, { 'production/stage.txt': 'Alpha "draft" #1\\test\n', 'production/review-mode.txt': 'custom: "review" #3\n' });
  const output = await planConfigMigration(custom.root);
  const converted = parse(effects(output)[0].after);
  assert.equal(converted.project.stage, 'Alpha "draft" #1\\test');
  assert.equal(converted.modes.review_mode, 'custom: "review" #3');
  assert.match(effects(output)[0].after, /_migration_warning/);
  await applyInstall(output.plan);
  await applyInstall((await planConfigMigration(custom.root, { finalize: true })).plan);
  await absent(custom.root, 'production/stage.txt');
});

test('wrapped prose, short aliases, partial nulls and numeric limitations stay visible', async t => {
  const preferences = `## Engine & Language
- **Engine**: Godot
- **Language**: GDScript
## Naming Conventions
- **Signals**: past_tense
- **Scenes**: snake_case
## Performance Budgets
- **Target Framerate**: 30 FPS on console;
  60 FPS on PC (not one number).
- **Frame Budget**: 16.67ms
- **Draw Calls**: 2.5
## Testing
- **Minimum Coverage**: 101%
## Engine Specialists
- **Language/Code Specialist**: a-specialist (Blueprint) or b-specialist (C++)
`;
  const { root } = await fixture(t, { [tp]: preferences });
  const result = await planConfigMigration(root), values = parse(effects(result)[0].after);
  assert.equal(values.engine.version, null); assert.equal(values.engine.rendering, null);
  assert.equal(values.naming.signals, 'past_tense'); assert.equal(values.naming.scenes, 'snake_case');
  assert.deepEqual(values.performance, { target_framerate: null, frame_budget_ms: 16.67, draw_call_limit: null, memory_ceiling_mb: null });
  assert.equal(values.qa, undefined); assert.equal(values.specialists.code, 'a-specialist');
  assert.equal(values.specialists.shader, null);
  assert.ok(result.unmigrated.some(entry => entry.value.includes('30 FPS on console; 60 FPS on PC')));
  assert.ok(result.manualReview.some(value => value.includes('alternative candidates')));
  assert.ok(result.warnings.some(value => value.includes('engine.version written as null')));
  const preservedTable = result.report.split('## Values preserved')[1].split('## Defaults applied')[0];
  assert.doesNotMatch(preservedTable, /performance.target_framerate|qa.coverage_minimum/);
});

test('Required Tests-only template, comment examples and empty project are genuine no-ops', async t => {
  for (const project of [false, true]) {
    const { root } = await fixture(t, { ...(project ? { 'project.yaml': '{}\n' } : {}), [tp]: '## Engine & Language\n- **Engine**: [TO BE CONFIGURED]\n## Testing\n- **Required Tests**: Balance formulas, gameplay\n<!--\n- **Framework**: Fake\n-->\n' });
    const result = await planConfigMigration(root);
    assert.equal(result.action, 'noop'); assert.equal(result.plan.changes.length, 0);
    await absent(root, 'production/migration-report.md'); await absent(root, '.game-studio');
  }
  const { root } = await fixture(t, { 'project.yaml': '' });
  assert.equal((await planConfigMigration(root)).action, 'noop');
  assert.equal(await read(root, 'project.yaml'), '');
});

test('exact YAML paths distinguish mirrors, collisions, comments, malformed YAML and prior reports', async t => {
  const { root, write } = await fixture(t, { 'project.yaml': 'project:\n  stage: Production\nmodes:\n  review_mode: solo\n', 'production/stage.txt': 'Production\n', 'production/review-mode.txt': 'none\n' });
  assert.equal((await planConfigMigration(root)).action, 'noop');
  await write('production/migration-report.md', 'existing report');
  await assert.rejects(planConfigMigration(root), { code: 'MIGRATION_CONFLICT' });
  await rm(join(root, 'production/migration-report.md'));
  for (const yaml of ['project:\n  stage: ProductionLater\n', 'other:\n  stage: Production\n', '# stage: Production\nproject: {}\n']) {
    await write('project.yaml', yaml);
    await assert.rejects(planConfigMigration(root), { code: 'MIGRATION_CONFLICT' });
    await assert.rejects(planConfigMigration(root, { finalize: true }), { code: 'MIGRATION_CONFLICT' });
    assert.equal(await read(root, 'production/stage.txt'), 'Production\n');
  }
  await write('project.yaml', 'project: [unclosed');
  await assert.rejects(planConfigMigration(root), { code: 'INVALID_CONFIG' });
});

test('coexistence checks all migrated values and canonical/legacy preferences cannot silently diverge', async t => {
  const configured = '## Engine & Language\n- **Engine**: Godot 4.6.1\n- **Language**: GDScript\n';
  const { root, write } = await fixture(t, { [tp]: configured, 'docs/technical-preferences.md': configured });
  const result = await planConfigMigration(root);
  assert.ok(result.warnings.some(value => value.includes('Both technical-preferences')));
  await applyInstall(result.plan);
  const values = parse(await read(root, 'project.yaml'));
  assert.equal(values.engine.language, 'GDScript');
  await write('docs/technical-preferences.md', configured.replace('GDScript', 'C#'));
  await assert.rejects(planConfigMigration(root), { code: 'MIGRATION_CONFLICT' });
  await assert.rejects(planConfigMigration(root, { finalize: true }), { code: 'MIGRATION_CONFLICT' });
  await rm(join(root, 'docs/technical-preferences.md')); await rm(join(root, 'production/migration-report.md'));
  await write('project.yaml', 'engine:\n  name: Godot\n  version: "4.6.1"\n  language: C#\n');
  await assert.rejects(planConfigMigration(root), { code: 'MIGRATION_CONFLICT' });
  const onlyCanonical = await fixture(t, { 'docs/technical-preferences.md': configured });
  assert.equal((await planConfigMigration(onlyCanonical.root)).action, 'migrate');
});

test('malformed legacy inputs warn and preserve bytes while other files migrate; finalize cannot delete them', async t => {
  const raw = Buffer.from([0xff, 0xfe]);
  const { root } = await fixture(t, { [tp]: raw, 'production/stage.txt': 'Production\nextra content\n', 'production/review-mode.txt': 'full\n' });
  const result = await planConfigMigration(root);
  assert.equal(result.unmigrated.length, 2);
  const yaml = parse(effects(result)[0].after);
  assert.equal(yaml.project, undefined); assert.equal(yaml.modes.review_mode, 'full');
  await applyInstall(result.plan);
  assert.deepEqual(await readFile(join(root, tp)), raw);
  assert.equal(await read(root, 'production/stage.txt'), 'Production\nextra content\n');
  await assert.rejects(planConfigMigration(root, { finalize: true }), { code: 'MIGRATION_CONFLICT' });
  assert.equal(await read(root, 'production/review-mode.txt'), 'full\n');
});

test('source edits, new destination files and changed finalize configuration invalidate the complete plan', async t => {
  const { root, write } = await fixture(t, { 'production/stage.txt': 'Production\n', 'production/review-mode.txt': 'full\n' });
  const migration = await planConfigMigration(root);
  await write('production/stage.txt', 'Polish\n');
  await assert.rejects(applyInstall(migration.plan), { code: 'FILE_CONFLICT' });
  await absent(root, 'project.yaml'); await absent(root, 'production/migration-report.md');
  const next = await planConfigMigration(root);
  await write('production/migration-report.md', 'concurrent report');
  await assert.rejects(applyInstall(next.plan), { code: 'FILE_CONFLICT' });
  await absent(root, 'project.yaml'); assert.equal(await read(root, 'production/migration-report.md'), 'concurrent report');
  await rm(join(root, 'production/migration-report.md'));
  await applyInstall((await planConfigMigration(root)).plan);
  const finalize = await planConfigMigration(root, { finalize: true });
  await write('project.yaml', 'project:\n  stage: Production\nmodes:\n  review_mode: full\n');
  await assert.rejects(applyInstall(finalize.plan), { code: 'FILE_CONFLICT' });
  assert.equal(await read(root, 'production/stage.txt'), 'Polish\n');
  assert.equal(await read(root, 'production/review-mode.txt'), 'full\n');
});

test('existing report, symlinks, hardlinks and malformed current config cannot be overwritten', async t => {
  const { root, write } = await fixture(t, { 'production/stage.txt': 'Production\n', 'production/migration-report.md': 'valuable old report' });
  await assert.rejects(planConfigMigration(root), { code: 'MIGRATION_CONFLICT' });
  await absent(root, 'project.yaml'); assert.equal(await read(root, 'production/migration-report.md'), 'valuable old report');
  await rm(join(root, 'production/migration-report.md'));
  await write('external.md', '## Testing\n- **Framework**: NUnit\n');
  await mkdir(dirname(join(root, tp)), { recursive: true });
  await symlink(join(root, 'external.md'), join(root, tp), 'file');
  await assert.rejects(planConfigMigration(root), { code: 'UNSAFE_PATH' });
  await rm(join(root, tp)); await link(join(root, 'external.md'), join(root, tp));
  await assert.rejects(planConfigMigration(root), { code: 'MIGRATION_CONFLICT' });
  await rm(join(root, tp)); await write('project.yaml', Buffer.from([0xff]));
  await assert.rejects(planConfigMigration(root), { code: 'INVALID_CONFIG' });
});

test('finalize requires a real config and protects all files when one value mismatches or is empty', async t => {
  const { root, write } = await fixture(t, { 'production/stage.txt': 'Production\n', 'production/review-mode.txt': 'none\n' });
  await assert.rejects(planConfigMigration(root, { finalize: true }), { code: 'MIGRATION_CONFLICT' });
  await write('project.yaml', 'project:\n  stage: Production\nmodes:\n  review_mode: full\n');
  await assert.rejects(planConfigMigration(root, { finalize: true }), { code: 'MIGRATION_CONFLICT' });
  assert.equal(await read(root, 'production/stage.txt'), 'Production\n');
  await write('production/review-mode.txt', '\n');
  await assert.rejects(planConfigMigration(root, { finalize: true }), { code: 'MIGRATION_CONFLICT' });
  assert.deepEqual((await readdir(join(root, 'production'))).sort(), ['review-mode.txt', 'stage.txt']);
});

test('failure creating the report rolls back the new configuration and preserves all legacy bytes', async t => {
  const { root } = await fixture(t, { 'production/stage.txt': 'Production\n', [tp]: full });
  const script = `
    import assert from 'node:assert/strict';
    import fs from 'node:fs';
    import {syncBuiltinESMExports} from 'node:module';
    import {planConfigMigration} from ${JSON.stringify(new URL('../dist/config-migrate.js', import.meta.url).href)};
    import {applyInstall} from ${JSON.stringify(new URL('../dist/install.js', import.meta.url).href)};
    const result = await planConfigMigration(process.env.MIGRATION_TEST_ROOT);
    const original = fs.promises.rename;
    fs.promises.rename = async (from, to) => {
      if (to.endsWith('/production/migration-report.md')) throw Object.assign(new Error('Injected report rename failure'), {code:'EIO'});
      return original(from, to);
    };
    syncBuiltinESMExports();
    await assert.rejects(applyInstall(result.plan), {code:'EIO'});
  `;
  const run = spawnSync(process.execPath, ['--input-type=module', '-e', script], { encoding: 'utf8', env: { ...process.env, MIGRATION_TEST_ROOT: root } });
  assert.equal(run.status, 0, run.stdout + run.stderr);
  await absent(root, 'project.yaml'); await absent(root, 'production/migration-report.md');
  await absent(root, '.game-studio/transaction.json'); await absent(root, '.game-studio/install.lock');
  assert.equal(await read(root, 'production/stage.txt'), 'Production\n');
  assert.equal(await read(root, tp), full);
});
