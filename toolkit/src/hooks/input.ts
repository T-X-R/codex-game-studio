import { realpath } from 'node:fs/promises';
import { isAbsolute, relative, sep } from 'node:path';
import { StudioError } from '../contract.js';
import { resolveProject } from '../project.js';

export const hookEvents = ['SessionStart', 'PreToolUse', 'PostToolUse', 'SubagentStart',
  'SubagentStop', 'PreCompact', 'Stop'] as const;
export type HookEventName = typeof hookEvents[number];
export interface HookInput {
  event: HookEventName;
  sessionId: string;
  cwd: string;
  turnId?: string;
  model?: string;
  source?: string;
  trigger?: string;
  toolName?: string;
  toolUseId?: string;
  toolInput?: unknown;
  toolResponse?: unknown;
  command?: string;
  agentId?: string;
  agentType?: string;
  stopHookActive?: boolean;
  lastAssistantMessage?: string | null;
}

const invalid = (message: string): never => { throw new StudioError('INVALID_HOOK_INPUT', message); };
function object(value: unknown): Record<string, unknown> {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return invalid('Expected a hook JSON object');
  return value as Record<string, unknown>;
}
function string(input: Record<string, unknown>, field: string): string {
  const value = input[field];
  if (typeof value !== 'string' || !value.trim() || value.includes('\0')) return invalid(`Missing or invalid ${field}`);
  return value;
}

/** Normalize the documented wire format, not Claude tool aliases or transcript contents. */
export function normalizeHook(value: unknown): HookInput {
  const input = object(value);
  const event = string(input, 'hook_event_name') as HookEventName;
  if (!hookEvents.includes(event)) throw new StudioError('UNSUPPORTED_HOOK_EVENT', `Unsupported hook event: ${event}`, 3);
  const result: HookInput = { event, sessionId: string(input, 'session_id'), cwd: string(input, 'cwd') };
  if (!isAbsolute(result.cwd)) return invalid('Hook cwd must be absolute');
  for (const [key, target] of [['turn_id', 'turnId'], ['model', 'model']] as const) {
    if (input[key] !== undefined) result[target] = string(input, key);
  }
  if (event === 'SessionStart') {
    result.source = string(input, 'source');
    if (!['startup', 'resume', 'clear', 'compact', 'fork'].includes(result.source)) return invalid('Unknown session start source');
  }
  if (event === 'PreCompact') {
    result.trigger = string(input, 'trigger');
    if (!['manual', 'auto'].includes(result.trigger)) return invalid('Unknown compaction trigger');
  }
  if (event === 'PreToolUse' || event === 'PostToolUse') {
    result.toolName = string(input, 'tool_name');
    result.toolUseId = string(input, 'tool_use_id');
    if (!Object.hasOwn(input, 'tool_input')) return invalid('Missing tool_input');
    result.toolInput = input.tool_input;
    if (result.toolName === 'Bash' || result.toolName === 'apply_patch') {
      result.command = string(object(input.tool_input), 'command');
    }
    if (event === 'PostToolUse') {
      if (!Object.hasOwn(input, 'tool_response')) return invalid('Missing tool_response');
      // Keep failed/opaque results intact. The adapter cannot infer process success.
      result.toolResponse = input.tool_response;
    }
  }
  if (event === 'SubagentStart' || event === 'SubagentStop') {
    result.agentId = string(input, 'agent_id');
    result.agentType = string(input, 'agent_type');
  }
  if (event === 'Stop' || event === 'SubagentStop') {
    if (typeof input.stop_hook_active !== 'boolean') return invalid('Missing or invalid stop_hook_active');
    result.stopHookActive = input.stop_hook_active;
    if (input.last_assistant_message !== undefined) {
      if (input.last_assistant_message !== null && typeof input.last_assistant_message !== 'string') return invalid('Invalid last_assistant_message');
      result.lastAssistantMessage = input.last_assistant_message as string | null;
    }
  }
  return result;
}

/** Bound bytes before parsing; malformed UTF-8 must not silently change proposed edits. */
export async function readHookInput(input: AsyncIterable<Uint8Array>, limit = 1024 * 1024): Promise<HookInput> {
  const chunks: Buffer[] = [];
  let bytes = 0;
  for await (const chunk of input) {
    bytes += chunk.byteLength;
    if (bytes > limit) return invalid(`Hook input exceeds ${limit} bytes`);
    chunks.push(Buffer.from(chunk));
  }
  let value: unknown;
  try { value = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(Buffer.concat(chunks))); }
  catch { return invalid('Hook input is not valid UTF-8 JSON'); }
  return normalizeHook(value);
}

/** Bind an installed launcher to its workspace, including legitimate subdirectory sessions. */
export async function bindHookProject(input: HookInput, project: string): Promise<string> {
  const root = await realpath(project);
  const cwd = await realpath(input.cwd);
  const path = relative(root, cwd);
  if (isAbsolute(path) || path === '..' || path.startsWith(`..${sep}`)) {
    throw new StudioError('HOOK_PROJECT_MISMATCH', 'Hook cwd is outside its installed project', 4);
  }
  if (await resolveProject(undefined, cwd) !== root) {
    throw new StudioError('HOOK_PROJECT_MISMATCH', 'Hook cwd belongs to a different nested project', 4);
  }
  return root;
}
