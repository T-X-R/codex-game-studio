import { StudioError } from '../contract.js';
import { bindHookProject, type HookInput, type HookEventName } from './input.js';
import { hookOutput, type HookFeedback } from './output.js';

export interface HookHandler {
  name: string;
  events: readonly HookEventName[];
  run(input: HookInput, project: string): Promise<HookFeedback>;
}

/** One host handler owns ordering; errors never become a successful empty response. */
export async function dispatchHook(input: HookInput, project: string, handlers: readonly HookHandler[]) {
  const root = await bindHookProject(input, project);
  const selected = handlers.filter(handler => handler.events.includes(input.event));
  if (!selected.length) throw new StudioError('HOOK_NOT_CONFIGURED', `No implementation for ${input.event}`, 3);
  if (new Set(selected.map(handler => handler.name)).size !== selected.length) {
    throw new StudioError('INVALID_HOOK_HANDLERS', 'Duplicate hook handler names');
  }
  const context: string[] = [];
  const warnings: string[] = [];
  let deny: string | undefined;
  for (const handler of selected) {
    const result = await handler.run(input, root);
    // Validate each response before the next handler is allowed to run.
    hookOutput(input.event, result);
    if (result.context) context.push(result.context);
    if (result.warning) warnings.push(result.warning);
    if (result.deny !== undefined) { deny = result.deny; break; }
  }
  return hookOutput(input.event, { context: context.join('\n\n'), warning: warnings.join('\n'), deny });
}
