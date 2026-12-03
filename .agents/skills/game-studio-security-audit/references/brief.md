# Fixed, non-leading auditor brief

Fill only factual slots. Copy the selected category checks/patterns from
[categories](categories.md), with verified version references in the factual source
slot. An unresolved source is a named gap, not a guessed path or severity hint.

```text
Run a security audit for game-studio-security-audit.
Scope: {full | network | save | input | quick}
Engine: {actual engine/version}, language {actual language}
platform.multiplayer: {true | false | unset}; platform.online: {true | false | unset}
Scope answer: {actual answer and provenance | not answered | not needed}
Code root: {resolved root or unresolved, actual state/reason}
Also scan: {actual data/configuration/dependency inputs or none}
Version sources: {verified project reference paths and scope, or gaps}
Input inventory: {actual source/config file counts, missing/unreadable inputs}
Categories to run:
{complete applicable category checks and this engine's pattern row}
NOT SOURCEABLE: {categories or none}; report each NOT ASSESSED, never reviewed/safe/passed.
Skipped, with reason: {categories and factual reason, or none}
Report: production/security/security-audit-{date}-{scope}.md
Return the complete report text. The coordinator handles its authorized save.
Allowed actions: read-only scoped code/manifest/reference/advisory review. No code
changes, installs, exploit execution, publication, commits or other agents' writes.
Redact credential values; findings cite paths/lines without reproducing secrets.

Severity (rate findings yourself):
- CRITICAL: Remote code execution, data breach, or trivially exploitable cheat
  that breaks multiplayer integrity.
- HIGH: Save tampering that bypasses progression, credential exposure, or
  server-side authority bypass.
- MEDIUM: Client-side cheat enablement, information disclosure, or input validation
  gap with limited impact.
- LOW: Defense-in-depth improvement with no direct exploit.
Nothing in this brief suggests a finding or severity. Single-player never lowers
the table. Multiplayer or unconfirmed scope raises HIGH to CRITICAL; state where
that adjustment applies.

Use SEC-NNN findings grouped by severity, with category, file:line, description,
attack scenario, remediation, effort and Open / Accepted Risk / Out of Scope.
State actual coverage, named skips/gaps, explicit accepted-risk owner/rationale,
dependency name/version/source/advisory evidence, prioritized remedies and re-audit
triggers. Use DO NOT SHIP, then FIX BEFORE SHIPPING, then NOT ASSESSED, then CLEAR
TO SHIP precedence; missing coverage cannot hide an open CRITICAL/HIGH finding.
```

No free-form pre-rating is appended. If delegation is unavailable, record the
reason and use the same scope/category/severity contract for the disclosed local
review. A child's statement is not evidence of a scan it could not perform.
