# Codex Hook adapter

Implementation is in progress. The input, output and dispatch modules are present;
production policies, an installed launcher/configuration and host acceptance are
still pending. These modules alone do not configure or protect a game project.

The wire contract follows the [official Codex Hooks documentation](https://learn.chatgpt.com/docs/hooks),
checked on 2026-12-03, and the retained CLI fixture observations. The supported
adapter events are SessionStart, PreToolUse, PostToolUse, SubagentStart,
SubagentStop, PreCompact and Stop. Unsupported events fail explicitly.

`readHookInput` reads bounded UTF-8 JSON. `normalizeHook` retains actual session,
tool and child identities and failed tool results. `bindHookProject` requires the
event's real working directory to belong to the installed project, including its
subdirectories. It does not validate tool target paths; the individual guards own
that work.

`dispatchHook` invokes matching handlers serially in their supplied order. Missing
handlers, invalid replies and exceptions fail; they never become an empty success.
A denial stops later handlers. `hookOutput` emits native event-specific responses,
with bounded context and warnings. It never grants permission, rewrites input or
requests another Stop turn. Post-operation feedback cannot undo a tool operation.

No configuration or trust state is changed by this implementation. Production
launcher failure handling, handler side-effect ownership, patch reconstruction,
command guards, lifecycle persistence and installed-host tests remain required
before T16/T17 can be accepted. The existing two authorized fixture Hooks do not
authorize trusting a new production Hook.

Focused adapter tests cover chunked/malformed/oversized input, failed post-tool
results, actual identities, workspace and symlink boundaries, response restrictions,
handler order, denial and failure propagation. They are module tests, not proof of
native execution or file protection.
