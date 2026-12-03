# Rollback, patch evidence and deployment sign-offs

Read actual release-manager guidance for each platform; do not infer live rollback
support from a platform label. The rollback record includes gold-master identity,
per-platform steps/constraints or approved fallback, trigger conditions and actual
owner, player communication, open S1 risk acceptance or pending acceptance, and
verification state of the procedure. A written plan is not an executed rollback test.

Use the full patch record below. Every approval starts unchecked until that owner
actually approves the identified final candidate. Record existing owner evidence
without re-requesting identical settled decisions. The producer timing and release
manager platform-submission confirmations are pre-deploy responsibilities, not
extra director gate spawns in this preparation workflow. No build/tag/date/threshold
is fabricated merely to fill a placeholder; unresolved values are explicitly pending.

```markdown
# Day-One Patch: [Game Name] v[version]

**Date prepared**: [date]
**Target release**: [launch date or "day of launch"]
**Base build**: [gold master tag or commit]
**Patch build**: [patch tag or commit]

---

## Patch Notes (Internal)

### Bugs Fixed
| BUG-ID | Severity | Description | Fix summary |
|--------|----------|-------------|-------------|
| BUG-NNNN | S[1-4] | [description] | [one-line fix] |

### Deferred to 1.1
| BUG-ID | Severity | Description | Reason deferred |
|--------|----------|-------------|-----------------|
| BUG-NNNN | S[1-4] | [description] | [reason] |

---

## QA Sign-Off

**QA scope**: [Targeted smoke / Broader regression]
**Verdict**: [PASS / PASS WITH WARNINGS / FAIL / NOT ASSESSED]
**QA lead**: [actual game-studio-qa-lead assessment reference]
**Date**: [date]
**Warnings (if any)**: [list or "None"]
**Not assessed (if any)**: [what could not be checked, and why — or "None"]

---

## Rollback Plan

See: `production/releases/rollback-plan-[version].md`

**Trigger condition**: If [N] or more S1 bugs are reported within [X] hours of launch, execute rollback.
**Rollback owner**: [user / producer]

---

## Approvals Required Before Deploy

- [ ] lead-programmer: all fixes reviewed
- [ ] qa-lead: actual PASS or PASS WITH WARNINGS confirmed, warnings retained
- [ ] producer: deployment timing approved
- [ ] release-manager: platform submission confirmed

---

## Player-Facing Patch Notes

[Draft for community-manager to review before publishing]

[list player-facing changes in plain language]
```

Partial records may retain FAIL or NOT ASSESSED and remaining work. The original
source template omitted FAIL despite its workflow having a failure branch; this
record preserves that actual outcome. PASS WITH WARNINGS is an allowed patch result,
so its approval row preserves those warnings rather than silently requiring a
contradictory PASS-only label. For team-QA evidence, retain its actual assessment
and the patch lead's derived verdict separately; never map process COMPLETE to PASS.

Required player-facing output is a verified draft for community-manager review,
not proof of publication. Use the installed patch-notes workflow and retain its
artifact/result in the patch record. Declining the required output leaves it pending.
