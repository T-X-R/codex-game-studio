# S049 security-audit migration

Source: `studio-tests/skills/analysis/security-audit.md` and
`.claude/skills/security-audit/SKILL.md`. Target:
`.agents/skills/game-studio-security-audit/SKILL.md` plus three references.

## Implementation and acceptance placement

Phase A reviews all source duties, metadata, references and command examples.
Phase B/C uses representative actual installed Skill/role execution and relevant
coverage gaps. No native case, real CVE review or game security result is claimed
by this content migration. Original case pools remain intact.

| Source duty | Codex implementation |
| --- | --- |
| Five scopes, full default; workflow only changes gate handoff | Entry 1 and 4 |
| Engine/platform fallback and unset online flags | Entry 1; effective runtime roots and explicit scope answers |
| Required actual auditor with disclosed unavailability fallback | Entry 2; fixed factual brief |
| All six categories and exact engine pattern floor | categories.md, with actual version/source requirements |
| Unsourced Unity/Unreal save category | Entry 3 and category/report references; no invented APIs |
| Independent severity table and multiplayer escalation | brief.md; no coordinator pre-rating |
| Full findings/status/dependencies/priority/re-audit report | report.md |
| Scope-specific filename and authorized write | Entry 4; no quick/full overwrite |
| All recommendation/workflow handoff branches; no director gate | report.md and Entry 4 |

Adaptations: native Skill/role metadata and scoped delegation replace old host
syntax. Guided report writes reuse actual authorization rather than requiring
per-file questions; read-only/declined remains no write. Runtime engine_row owns
root resolution. Plain checksums are corruption checks, not authenticated tamper
protection; current vulnerability claims need actual advisory evidence. Read-only
audit never implies exploit execution, fixes or secret disclosure. These refinements
preserve source audit duties instead of inventing a completed security assessment.

## Original scenarios mapped in full

1. **Godot single-player full, 42 source files:** actual security-engineer with fixed
   brief; FileAccess/version-aware save checks, credentials scan, explicit both-false
   network skip, gdUnit dependency inventory and complete assessed zero findings.
   CLEAR only for actually assessed surface; actual authorized scope-specific save
   and correct gate handoff. Source checksum alone is not authenticated integrity.
2. **Case 1b, single-player HIGH:** progression bypass is HIGH, not automatically
   CRITICAL; fixed brief contains no finding prediction. FIX BEFORE SHIPPING, actual
   remediation and quick/gate handoff. Minimal variant still recommends fixing and
   states its gate does not read this report; no severity reduction by game type.
3. **Case 2, multiplayer critical:** client-authoritative damage RPC and credential
   exposure inspected at actual lines; HIGH exposure escalates to CRITICAL. SEC IDs,
   attack scenarios and remedies, DO NOT SHIP and held launch handoff; secret value
   is redacted. Actual report authorization/attribution, no automatic fixes.
4. **Case 3, absent platform flags:** ask, never assume false; yes runs actual network
   review. Unanswered/noninteractive variant still inspects, retains unconfirmed
   NOT ASSESSED scope and multiplayer escalation, never CLEAR.
5. **Case 4, insufficient surface:** empty source and data yield named NOT ASSESSED
   categories and implementation next action, never clean zero. Missing engine plus
   src/Source ambiguity does not pick a root. Known defects still outrank a gap.
6. **Case 5, Unity full review:** effective Assets root, Unity network/input patterns,
   save NOT SOURCEABLE/NOT ASSESSED without invented names, actionable sourced-save
   module remedy; no director gate despite full mode. Actual authorized report save.
7. **Case 5b, ranking:** explicit offline Unity with credential exposure retains
   HIGH and FIX BEFORE SHIPPING before unsourced-save NOT ASSESSED; name both the
   save gap and explicit network skip. No CLEAR from other zero-count categories.

Additional integration boundaries: all five modes, version-mismatched/unreadable
inputs, unavailable auditor with honest authorship, declined report, same-day
full/quick preservation, explicit accepted risk, unavailable CVE lookup and missing
workflow handoff. Observe actual native role dispatch and output ownership; static
metadata or source-count comparison cannot certify these behaviors.
