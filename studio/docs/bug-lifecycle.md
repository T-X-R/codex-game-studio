# Game bug identity, classification and lifecycle

Shared by game-studio-bug-report, game-studio-bug-triage and game-studio-hotfix.
These are game-defect impact/urgency labels, not the security-audit severity scale.
Use actual project-approved coding standards for compatible detail; surface a
conflicting custom ladder rather than silently changing the machine-readable S/P IDs.

## Severity and priority are separate

| Severity | Impact |
| --- | --- |
| S1-Critical | Crash, data loss or complete feature failure; the game/player cannot proceed past it |
| S2-High | Major feature broken or significantly wrong, but the game remains playable |
| S3-Medium | Degraded feature/minor wrong behavior with a workaround |
| S4-Low | Cosmetic/visual glitch or typo without gameplay impact |

| Priority | Urgency |
| --- | --- |
| P1-Fix this sprint | Blocks QA/release or regressed from the last sprint |
| P2-Fix soon | Resolve before the next major milestone |
| P3-Backlog | Useful fix without active blocking impact |
| P4-Won't fix / Deferred | Explicit accepted risk or approved out-of-product scope |

Severity recommendations use observed impact; priority/accepted risk is a team
decision. Preserve valid source labels P4-Won't fix and P4-Won't fix / Deferred.
A proposed P4 remains P4 candidate until the user accepts that disposition. Age,
missing assignment or a generated report cannot itself mean risk was accepted.

## Numeric identity and allocation

For verify, close and hotfix lookup, enumerate production/qa/bugs/BUG-*.md and match
the numeric part immediately after BUG-, ignoring leading zeros and any trailing
slug. BUG-042-save-corruption.md and request BUG-0042 denote number 42. No match
is BLOCKED with the requested ID and search location. Multiple matching records or
conflicting header IDs are ambiguous: resolve them, never choose one and overwrite it.

New reports use highest existing numeric ID plus one, at least four-digit padding,
or BUG-0001 if no records exist. A batch receives consecutive unique IDs; gaps are
not reused. Name all destinations in the write scope and serialize allocation/
creation within a run. Recheck conflicts before creating; never overwrite a bug
another writer created in the meantime. Report the collision and allocate again
within scope. A legacy record keeps its existing path on update.

## Status and evidence

| Event | Top-level Status | Evidence rule |
| --- | --- | --- |
| Filed | Open | Reported observation or explicitly labeled potential code finding |
| Implemented/merged fix | Fixed — Pending Verification | Actual fix record, not proof the bug is gone |
| All applicable verification passes | Verified Fixed | Actual applicable test/manual verification per the verification contract; retain unavailable automated evidence |
| Bug remains | Open | Preserve verification verdict STILL PRESENT and failing observation |
| Verification unavailable/unplayed | Cannot Verify | Preserve CANNOT VERIFY and exact missing evidence |
| Explicit closure after Verified Fixed | Closed | Append closure record and retain original verification attribution |

Keep the header status current; nested historical Fix/Closure records do not replace
it. Retain previous evidence and failed attempts. Verified by records successful
verification honestly: actual test file(s)/command/build, or supplied reporter name
(or user if no name), manual, build [exact supplied value]. For failure/unknown,
record the verification outcome/reason, never copy a passed Verified by line as
current proof. An old successful record remains historical, not current approval.

`node .game-studio/run.cjs bug stats --json` observes primary BUG files and reports
original statuses, missingPaths, unrated fields and counts. Its current open rule
is every status except Closed or Verified Fixed. Fixed — Pending Verification,
Cannot Verify and Open all remain in open counts. A report can be verified but not
yet formally closed; state that distinction. The helper does not read consolidated
bugs.md or QA-plan tables and does not establish gameplay correctness.

## Ownership and external scope

Reporting/triage do not fix game code, close unverified bugs, publish upstream
issues or silently modify sprint tracking. A vendor/engine/plugin finding may have
an upstream issue draft under Notes; this workflow never files/comments/issues/PRs
in that external repository. The user submits it. Reporter/Closed by use a name the
user supplied or an explicit unknown/user marker, never a session email/account ID.

Guided scope reuses actual authorization for document writes and status updates.
Read-only tasks stay read-only; declining a proposed save writes nothing. Accepting
P4, closing a bug, altering scope and publishing/deploying remain substantive
choices within their actual authorization, not implied by a request to inspect code.
