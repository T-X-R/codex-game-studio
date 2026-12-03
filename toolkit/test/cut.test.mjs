import assert from 'node:assert/strict';
import test from 'node:test';
import { editBrief, editPolish, editStory } from '../dist/cut-brief.js';

const on = '2026-12-03';
const brief = '# Game Brief: Demo\n## Features\n- [ ] A\n- [ ] B\n## Out of scope\n- [-] C · cut: later (2026-12-01)\n';
const story = (requirement, status = 'Ready') =>
  `# Story\n> **Status**: ${status}\n**Requirement**: \`${requirement}\`\n\n## Acceptance Criteria\n- [ ] Preserve this criterion.\n`;

test('mark changes only the feature checkbox and is idempotent for already built features', () => {
  for (const checkbox of ['x', 'X']) {
    const text = `# Game Brief: Demo\n## Features\n- [${checkbox}] Inventory supports [ ] empty-slot icon\n## Out of scope\n-\n`;
    assert.equal(editBrief(text, [{ op: 'mark', number: 1 }], on).after, text);
  }
  const text = '# Game Brief: Demo\n## Features\n* [ ] Inventory supports [ ] empty-slot icon\n## Out of scope\n-\n';
  assert.equal(editBrief(text, [{ op: 'mark', number: 1 }], on).after,
    text.replace('* [ ] Inventory', '* [x] Inventory'));
});

test('cut and back share original feature numbering and synchronize each story without cascading renumbers', () => {
  const result = editBrief(brief, [
    { op: 'cut', number: 1, reason: 'scope' },
    { op: 'back', item: 'C', state: 'not_yet' },
  ], on);
  assert.equal(result.after,
    '# Game Brief: Demo\n## Features\n- [ ] B\n- [ ] C\n## Out of scope\n- [-] A · cut: scope (2026-12-03)\n');
  assert.deepEqual(result.mapping, [['cut', '1', 'A', 'scope'], ['num', '2', '1'], ['back', 'C', '2']]);
  const cut = editStory(story('Brief MVP feature 1'), result.mapping, 'a.md', on);
  assert.equal(cut.after, story('Brief Out of scope: A', `Blocked — BLOCKED: cut by game-studio-cut ${on}: scope`));
  const renumbered = editStory(story('Brief MVP feature 2', 'In Progress'), result.mapping, 'b.md', on);
  assert.equal(renumbered.after, story('Brief MVP feature 1', 'In Progress'));
  const restored = editStory(story('Brief Out of scope: C', 'Blocked — BLOCKED: cut by game-studio-cut'), result.mapping, 'c.md', on);
  assert.equal(restored.after, story('Brief MVP feature 2'));
  assert.equal(editStory(story('TR-combat-001'), result.mapping, 'unrelated.md', on), null);
});

test('cut preserves completed story status and records that a removed feature was built', () => {
  const text = '# Game Brief: Demo\n## Features\n- [x] A\n## Out of scope\n-\n';
  const result = editBrief(text, [{ op: 'cut', number: 1, reason: 'not shipping' }], on);
  assert.match(result.after, /- \[-\] A · cut: not shipping \(2026-12-03\) · was built\n$/);
  for (const status of ['Complete', 'Done']) {
    const moved = editStory(story('Brief MVP feature 1', status), result.mapping, 'done.md', on);
    assert.equal(moved.after, story('Brief Out of scope: A', status));
    assert.equal(moved.row[1], 'moved');
    const restored = editBrief(result.after, [{ op: 'back', item: 'A', state: 'built' }], on);
    assert.match(restored.after, /## Features\n- \[x\] A\n/);
    assert.equal(editStory(moved.after, restored.mapping, 'done.md', on).after, story('Brief MVP feature 1', status));
  }
});

test('feature text containing inline code survives cut and back with its story restored', () => {
  const item = 'Add `shop` and `inventory`';
  const text = `# Game Brief: Demo\n## Features\n- [ ] ${item}\n## Out of scope\n-\n`;
  const originalStory = story('Brief MVP feature 1');
  const cut = editBrief(text, [{ op: 'cut', number: 1, reason: 'later' }], on);
  const cutStory = editStory(originalStory, cut.mapping, 'shop.md', on);
  assert.ok(cutStory);
  const back = editBrief(cut.after, [{ op: 'back', item, state: 'not_yet' }], on);
  assert.match(back.after, /- \[ \] Add `shop` and `inventory`\n/);
  const restored = editStory(cutStory.after, back.mapping, 'shop.md', on);
  assert.ok(restored, 'restoration must match the complete item, not stop at its first backtick');
  assert.equal(restored.after, originalStory);
  assert.equal(editStory(story('Brief Out of scope: Add `shop`'), [['back', 'Add', '1']], 'other.md', on), null);
  assert.equal(editStory(story('Brief Out of scope: Add`shop`'), [['back', 'Add', '1']], 'other.md', on), null);
  const plain = 'Status: Blocked\nRequirement: Brief Out of scope: Add `shop`\n';
  assert.equal(editStory(plain, [['back', 'Add `shop`', '1']], 'plain.md', on).after,
    'Status: Ready\nRequirement: Brief MVP feature 1\n');
});

test('story edits ignore commented sample fields and preserve them verbatim', () => {
  const comment = '<!-- old example\n> **Status**: Ready\n**Requirement**: `Brief MVP feature 1`\n-->\n';
  const source = comment + story('Brief MVP feature 2', 'In Progress');
  const result = editStory(source, [['cut', '1', 'A', 'later'], ['num', '2', '1']], 'b.md', on);
  assert.ok(result);
  assert.equal(result.after, comment + story('Brief MVP feature 1', 'In Progress'));
  assert.equal(result.row[1], 'renumbered');
  assert.equal(editStory(comment, [['cut', '1', 'A', 'later']], 'example.md', on), null);
});

test('polish operations ignore commented example rows rather than claiming or editing them', () => {
  const row = 'brighten UI · from: playtest';
  const source = `# Polish list: Demo\n<!-- example\n- [ ] ${row}\n-->\n`;
  const added = editPolish(source, 'Demo', [{ op: 'polish', row }], on);
  assert.equal(added.after, source + `- [ ] ${row}\n`);
  assert.deepEqual(added.rows, [['polish', 'added', row]]);
  const ticked = editPolish(added.after, 'Demo', [{ op: 'tick', row }], on);
  assert.equal(ticked.after, source + `- [x] ${row}\n`);
  const dropped = editPolish(ticked.after, 'Demo', [{ op: 'drop', row }], on);
  assert.equal(dropped.after, source);
  for (const op of ['tick', 'drop']) {
    assert.throws(() => editPolish(source, 'Demo', [{ op, row }], on), { code: 'INVALID_ARGUMENT' });
  }
});

test('polish preserves unrelated rows and applies add, tick, drop and re-add in order', () => {
  const row = 'brighten UI · from: playtest';
  const source = '# Polish list: Demo\nNotes stay here.\n- [x] sound balance · from: QA\n';
  const result = editPolish(source, 'Demo *(guessed title)*', [
    { op: 'polish', row }, { op: 'polish', row }, { op: 'tick', row },
    { op: 'drop', row }, { op: 'polish', row },
  ], on);
  assert.equal(result.after, source + `- [ ] ${row}\n`);
  assert.deepEqual(result.rows.map(entry => entry[1]), ['added', 'same', 'ticked', 'dropped', 'added']);
  assert.throws(() => editPolish(source, 'Another game', [{ op: 'polish', row }], on), { code: 'FILE_CONFLICT' });
});

test('brief, story and polish edits retain CRLF and unrelated content', () => {
  const source = brief.replaceAll('\n', '\r\n');
  const cut = editBrief(source, [{ op: 'cut', number: 1, reason: 'scope' }], on);
  assert.equal(cut.after,
    '# Game Brief: Demo\r\n## Features\r\n- [ ] B\r\n## Out of scope\r\n- [-] C · cut: later (2026-12-01)\r\n- [-] A · cut: scope (2026-12-03)\r\n');
  const editedStory = editStory(story('Brief MVP feature 2').replaceAll('\n', '\r\n'), cut.mapping, 'b.md', on);
  assert.equal(editedStory.after, story('Brief MVP feature 1').replaceAll('\n', '\r\n'));
  const polish = editPolish('# Polish list: Demo\r\nNotes.\r\n', 'Demo', [{ op: 'polish', row: 'UI · from: QA' }], on);
  assert.equal(polish.after, '# Polish list: Demo\r\nNotes.\r\n- [ ] UI · from: QA\r\n');
  for (const text of [cut.after, editedStory.after, polish.after]) assert.doesNotMatch(text, /(?<!\r)\n/);
});

test('invalid brief or polish batches reject without mutating caller operations or leaking partial changes', () => {
  const batches = [
    [{ op: 'cut', number: 1, reason: 'later' }, { op: 'mark', number: 1 }],
    [{ op: 'cut', number: 1, reason: 'later' }, { op: 'cut', number: 1, reason: 'again' }],
    [{ op: 'mark', number: 3 }],
    [{ op: 'back', item: 'unknown', state: 'built' }],
    [{ op: 'dates', target: '2026-02-30', freeze: '2026-02-01', what: 'release' }],
  ];
  for (const batch of batches) {
    const ops = Object.freeze(batch.map(op => Object.freeze(op)));
    const before = JSON.stringify(ops);
    assert.throws(() => editBrief(brief, ops, on), { code: 'INVALID_ARGUMENT' });
    assert.equal(JSON.stringify(ops), before);
    assert.equal(editBrief(brief, [], on).after, brief);
  }
  const source = '# Polish list: Demo\n';
  const ops = Object.freeze([
    Object.freeze({ op: 'polish', row: 'UI · from: QA' }),
    Object.freeze({ op: 'tick', row: 'absent · from: QA' }),
  ]);
  assert.throws(() => editPolish(source, 'Demo', ops, on), { code: 'INVALID_ARGUMENT' });
  assert.equal(editPolish(source, 'Demo', [], on).after, source);
  assert.deepEqual(ops, [{ op: 'polish', row: 'UI · from: QA' }, { op: 'tick', row: 'absent · from: QA' }]);
});
