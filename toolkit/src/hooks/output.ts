import { StudioError } from '../contract.js';
import type { HookEventName } from './input.js';

export interface HookFeedback { context?: string; warning?: string; deny?: string }
export interface HookOutput {
  systemMessage?: string;
  hookSpecificOutput?: { hookEventName: HookEventName; additionalContext?: string;
    permissionDecision?: 'deny'; permissionDecisionReason?: string };
}

function bounded(value: string, limit: number): string {
  return value.length <= limit ? value : `${value.slice(0, limit)}\n[game-studio context truncated]`;
}

export function hookOutput(event: HookEventName, feedback: HookFeedback): HookOutput {
  const result: HookOutput = {};
  if (feedback.warning) result.systemMessage = bounded(feedback.warning, 4096);
  if (feedback.context) {
    if (!['SessionStart', 'SubagentStart', 'PreToolUse', 'PostToolUse'].includes(event)) {
      throw new StudioError('INVALID_HOOK_OUTPUT', `Additional context is not supported by this adapter for ${event}`);
    }
    result.hookSpecificOutput = { hookEventName: event, additionalContext: bounded(feedback.context, 8192) };
  }
  if (feedback.deny !== undefined) {
    if (event !== 'PreToolUse' || !feedback.deny.trim()) {
      throw new StudioError('INVALID_HOOK_OUTPUT', 'Only PreToolUse can deny an operation, with a nonempty reason');
    }
    result.hookSpecificOutput = { ...result.hookSpecificOutput, hookEventName: event,
      permissionDecision: 'deny', permissionDecisionReason: bounded(feedback.deny, 4096) };
  }
  // No automatic allow, input rewrite, permission escalation, or Stop continuation.
  return result;
}
