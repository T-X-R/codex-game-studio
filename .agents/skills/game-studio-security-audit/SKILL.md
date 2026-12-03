---
name: game-studio-security-audit
description: Audit game save handling, network authority, input validation, exposed data, cheat vectors and dependencies, then produce a scoped remediation report. Use before release or after security-sensitive changes; this is a code audit, not penetration testing or automatic remediation.
---

# Audit game security

## 1. Resolve scope and actual inputs

Accept `full` (default), `network`, `save`, `input` or `quick`. Full covers all six
categories; the three named modes cover their category; quick covers high-severity
checks for iterative re-audit. State the limited scope; a quick pass does not replace
an unassessed full audit. No automatic director gate, code fix or deployment occurs.

Read `node .game-studio/run.cjs config get --json` for effective automation,
always-ask policy, workflow, engine/name/version/language and platform scope, with
provenance. Workflow changes only the release-gate handoff, not audit rigor.
Use project `docs/technical-preferences.md` only for absent/empty engine, language
or target-platform fields; placeholders are not configured values. It cannot
supply multiplayer/online flags. Never choose Godot because its patterns are listed. Missing/unconfirmed engine
identity leaves every grep-based category NOT ASSESSED; categories 5/6 can still
use actual project/dependency evidence.

Read `node .game-studio/run.cjs config get engine_row --json` for actual code/asset
roots and states. Honor effective overrides, exclusions and ambiguity; do not
substitute src for invalid/unresolved roots. Enumerate relevant regular source,
data, configuration and dependency inputs, with actual file counts and access gaps.
Unresolved code root makes code categories NOT ASSESSED. An empty or insufficient
implemented surface cannot prove security; name the missing systems, not an arbitrary
minimum file count. Two files alone are not proof the requested game surface exists.

When either platform.multiplayer or platform.online is absent/empty, ask the actual
online/multiplayer scope before dependent assessment. Do not treat missing as false.
If unanswered or the actual interaction mode precludes asking, still inspect network
surfaces and mark `NOT ASSESSED — multiplayer scope unconfirmed`; conservatively
apply the multiplayer severity rule and state that assumption. Only explicit false
for both flags (including a recorded same-scope answer) permits the named network
skip. Do not mutate settings merely to perform an audit.

## 2. Assign the actual auditor

Read [all category checks](references/categories.md) and the
[fixed brief](references/brief.md). Use actual game-studio-security-engineer
delegation when available; this workflow explicitly calls for that role. Fill only
the brief's factual slots and copy applicable category text without suggesting
findings or severities. Pass resolved roots, applicable source/version evidence,
scope, permissions and limitations; do not include an opinion about game type.

The auditor performs read-only review and returns the full report text. The
coordinator owns the authorized final report write. Do not permit exploit execution,
dependency installs, code fixes, invented independent reviews or secret disclosure.
If the role cannot actually be invoked, explain why, perform the same scoped review
here and attribute the actual auditor. No silent self-review substitution or extra
director gate is implied by full review mode.

## 3. Review every applicable category

The category reference preserves the engine-specific pattern floor and all source
checks. Verify APIs against the project's actual pinned/versioned references before
trusting a zero-match result. Pattern matches require code/context review; neither
an empty grep nor a keyword alone proves safety or vulnerability.

Unity/Unreal save patterns remain NOT SOURCEABLE until an actual sourced serialization
module supplies them; do not invent API names from memory or call that category
reviewed by another means. Read a file for another category if relevant and report
its findings, while retaining the unsourced category gap. Unsupported engines or
unconfirmed pattern sets also remain explicit gaps. Categories 5/6 use actual
judgment/manifests rather than requiring a guessed engine grep list.

Collect all findings, named skips, unassessed categories and dependency evidence
before producing the report. Classify against the fixed severity table and actual
status. Accepted Risk requires an explicit owner decision and rationale; silence,
team size or single-player status never lowers severity or accepts a risk.

## 4. Report, save and hand off

Follow the [report and recommendation contract](references/report.md). Present the
executive summary and CRITICAL/HIGH findings conversationally; keep complete details
in the report. Target `production/security/security-audit-[date]-[scope].md`, using
the actual date/scope and preserving other scoped reports and unrelated content.

Reuse actual authorization to write this scoped report under guided execution.
Collaborative mode retains the agreed draft/write review; if authorization is absent,
ask about the concrete report before writing. Read-only or declined save writes
nothing, including directories. Confirm the saved path before saying it was written.
The summary and handoff must say unsaved when applicable.

At standard/full workflow, the Polish-to-Release gate requires the applicable report
with no open CRITICAL/HIGH findings; minimal does not read this report but does not
waive the audit's recommendation. Recommend a quick re-audit after fixes and the
installed gate-check release workflow when appropriate. No stage mutation, gate
approval or launch follows automatically. Use actual available workflow names, and
identify missing capabilities rather than claiming to invoke them.
