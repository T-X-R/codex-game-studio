import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { normalizeHook, readHookInput, bindHookProject } from '../dist/hooks/input.js';
import { hookOutput } from '../dist/hooks/output.js';
import { dispatchHook } from '../dist/hooks/dispatch.js';

const base = { session_id: 'session-one', cwd: process.cwd(), model: 'actual-model' };
const wire = (hook_event_name, extra = {}) => ({ ...base, hook_event_name, ...extra });
const tool = (event, extra = {}) => wire(event, { tool_name: 'apply_patch', tool_use_id: 'call-1',
  tool_input: { command: '*** Begin Patch\n*** Delete File: a.txt\n*** End Patch' }, ...extra });

test('normalizes native patch and arbitrary MCP inputs, retaining failed post-tool output', () => {
  const patch = normalizeHook(tool('PreToolUse'));
  assert.equal(patch.toolName, 'apply_patch');
  assert.equal(patch.command, tool('PreToolUse').tool_input.command);
  assert.equal(patch.turnId, undefined);
  const response = { exit_code: 9, output: 'failed' };
  const post = normalizeHook(tool('PostToolUse', { tool_response: response, turn_id: 'turn-2' }));
  assert.deepEqual(post.toolResponse, response);
  assert.equal(post.turnId, 'turn-2');
  const mcp = normalizeHook(tool('PreToolUse', { tool_name: 'mcp__store__read', tool_input: { key: 'x' } }));
  assert.deepEqual(mcp.toolInput, { key: 'x' });
  assert.equal(mcp.command, undefined);
});

test('lifecycle input preserves actual identity, startup and already-stopping state', () => {
  for (const source of ['startup', 'resume', 'compact', 'clear', 'fork']) {
    assert.equal(normalizeHook(wire('SessionStart', { source })).source, source);
  }
  assert.equal(normalizeHook(wire('PreCompact', { trigger: 'auto' })).trigger, 'auto');
  const child = normalizeHook(wire('SubagentStop', { agent_id: 'child-1', agent_type: 'game-studio-qa-tester',
    stop_hook_active: true, last_assistant_message: null }));
  assert.equal(child.agentId, 'child-1');
  assert.equal(child.agentType, 'game-studio-qa-tester');
  assert.equal(child.stopHookActive, true);
  assert.equal(child.lastAssistantMessage, null);
  assert.equal(normalizeHook(wire('SubagentStart', { agent_id: 'child-1', agent_type: 'default' })).agentType, 'default');
});

test('unknown events and invalid native shapes fail instead of accepting Claude payloads', () => {
  for (const value of [null, [], {}, wire('Notification'), wire('SessionStart', { source: 'invented' }),
    wire('PreCompact', { trigger: 'invented' }), wire('Stop', { stop_hook_active: 'false' }),
    wire('SubagentStart', { agent_id: 'x' }), tool('PreToolUse', { tool_input: { patch: 'not command' } }),
    tool('PreToolUse', { tool_use_id: '' }), tool('PostToolUse'),
    wire('SessionStart', { source: 'startup', cwd: 'relative' })]) {
    assert.throws(() => normalizeHook(value), error => /HOOK/.test(error.code));
  }
});

test('stream reader handles chunk boundaries and rejects malformed, invalid UTF-8 and oversized input', async () => {
  const text = Buffer.from(JSON.stringify(wire('SessionStart', { source: 'startup', model: '模型' })));
  const parsed = await readHookInput([text.subarray(0, 40), text.subarray(40)]);
  assert.equal(parsed.model, '模型');
  for (const chunks of [[Buffer.from('{')], [Buffer.from([0xff])], []]) {
    await assert.rejects(readHookInput(chunks), { code: 'INVALID_HOOK_INPUT' });
  }
  await assert.rejects(readHookInput([text], text.length - 1), /exceeds/);
  assert.equal((await readHookInput([text], text.length)).source, 'startup');
});

test('project binding accepts descendants and rejects siblings and symlink escapes', async t => {
  const parent = await mkdtemp(join(tmpdir(), 'studio-hook-project-'));
  t.after(() => rm(parent, { recursive: true, force: true }));
  const root = join(parent, 'game'), child = join(root, 'source'), sibling = join(parent, 'game-other');
  await mkdir(child, { recursive: true });
  await mkdir(sibling);
  await writeFile(join(root, 'project.yaml'), 'schema_version: 1\n');
  const event = normalizeHook(wire('SessionStart', { cwd: child, source: 'resume' }));
  assert.equal(await bindHookProject(event, root), await bindHookProject({ ...event, cwd: root }, root));
  await assert.rejects(bindHookProject({ ...event, cwd: sibling }, root), { code: 'HOOK_PROJECT_MISMATCH' });
  await symlink(sibling, join(root, 'escape'), process.platform === 'win32' ? 'junction' : 'dir');
  await assert.rejects(bindHookProject({ ...event, cwd: join(root, 'escape') }, root), { code: 'HOOK_PROJECT_MISMATCH' });
  await writeFile(join(child, 'project.yaml'), 'schema_version: 1\n');
  await assert.rejects(bindHookProject(event, root), { code: 'HOOK_PROJECT_MISMATCH' });
});

test('output uses event-specific native denial and never grants permission or continues Stop', () => {
  assert.deepEqual(hookOutput('PreToolUse', { deny: 'Protected file', context: 'Scope' }), {
    hookSpecificOutput: { hookEventName: 'PreToolUse', additionalContext: 'Scope',
      permissionDecision: 'deny', permissionDecisionReason: 'Protected file' },
  });
  assert.deepEqual(hookOutput('PreToolUse', {}), {});
  assert.deepEqual(hookOutput('Stop', { warning: 'Incomplete artifact' }), { systemMessage: 'Incomplete artifact' });
  assert.throws(() => hookOutput('Stop', { deny: 'continue again' }), { code: 'INVALID_HOOK_OUTPUT' });
  assert.throws(() => hookOutput('PreToolUse', { deny: ' ' }), { code: 'INVALID_HOOK_OUTPUT' });
  assert.throws(() => hookOutput('PreCompact', { context: 'ignored text' }), { code: 'INVALID_HOOK_OUTPUT' });
  assert.match(hookOutput('SessionStart', { context: 'x'.repeat(9000) }).hookSpecificOutput.additionalContext, /truncated/);
});

test('dispatch runs handlers in order, stops at denial and refuses empty coverage', async () => {
  const input = normalizeHook(tool('PreToolUse'));
  const called = [];
  const handler = (name, result) => ({ name, events: ['PreToolUse'], run: async () => { called.push(name); return result; } });
  const result = await dispatchHook(input, process.cwd(), [handler('scope', { context: 'First' }),
    handler('registry', { deny: 'Required ID removed' }), handler('later', {})]);
  assert.deepEqual(called, ['scope', 'registry']);
  assert.equal(result.hookSpecificOutput.permissionDecision, 'deny');
  assert.equal(result.hookSpecificOutput.additionalContext, 'First');
  await assert.rejects(dispatchHook(input, process.cwd(), []), { code: 'HOOK_NOT_CONFIGURED' });
  await assert.rejects(dispatchHook(input, process.cwd(), [handler('same', {}), handler('same', {})]), { code: 'INVALID_HOOK_HANDLERS' });
});

test('handler error or invalid response stops dispatch without a fabricated success', async () => {
  const input = normalizeHook(wire('Stop', { stop_hook_active: true }));
  let laterRan = false;
  const later = { name: 'later', events: ['Stop'], run: async () => { laterRan = true; return {}; } };
  const bad = { name: 'bad', events: ['Stop'], run: async () => { throw new Error('Cannot save'); } };
  await assert.rejects(dispatchHook(input, process.cwd(), [bad, later]), /Cannot save/);
  await assert.rejects(dispatchHook(input, process.cwd(), [{ ...bad, run: async () => ({ deny: 'Again' }) }, later]), { code: 'INVALID_HOOK_OUTPUT' });
  assert.equal(laterRan, false);
});
