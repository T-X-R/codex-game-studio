# Regression report and manifest fields

## Conversational status

Title Regression Suite Status; Mode; Existing registered tests; Test files scanned
(actual distinct files, with unresolved roots/unknown counts explicitly separate).

In audit include Critical Path Coverage table:
System | Total ACs or smoke paths | Covered | Partial | Missing | Exempt.
Give source/tier and exact non-exempt formula, such as fully covered/(total-exempt),
Partial separate. Zero paths, zero inventory or unknown scope means NOT ASSESSED,
not a percentage; all-exempt denominator means N/A. Count all actual rows exactly
once, retain missing source dimensions. Do not manufacture audit coverage in other modes.

Bug Regression Coverage table: Bug ID | System | Severity | Has Regression Test?.
Use YES/NO only from actual source mapping; unknown evidence remains named. Include
Bugs without regression tests count, not an assumed zero from inaccessible files.

Coverage Drift Indicators: new systems/stories/revised requirements without tests,
stale or quarantined references, actual age/change evidence. “None detected” only
for dimensions actually checked. Recommended New Regression Tests table:
Priority | System | Suggested Test File | Covers (BUG ID or AC/path ID).
Source formula/state-machine gaps are HIGH; preserve existing actual priorities for
other gaps rather than invent severity from urgency.

## tests/regression-suite.md

Preserve this complete contract:

```markdown
# Regression Suite Manifest
> Last Updated: <actual date>
> Total registered tests: <actual count>
> Coverage: <measured scope/rate or explicit NOT ASSESSED/N/A with source/date>

## How to run
<verified engine-specific command, runner/filter and prerequisites>

## Registered Regression Tests
### <System>
| Test File | Test Function (if known) | Covers | Added |
| --- | --- | --- | --- |
| <actual file> | <actual function or unknown> | <AC/BUG/path> | <actual date> |

## Known Gaps
| Priority | System | Suggested Path | Covers | Reason Not Yet Written |
| --- | --- | --- | --- | --- |
| <priority> | <system> | <suggested file> | <BUG/AC> | <observed gap> |

## Quarantined Tests
| Test File | Function | Reason | Quarantined Since |
| --- | --- | --- | --- |
| <actual existing quarantine or none established> | | | |
```

A path suggested for a missing test belongs in Known Gaps, never Registered Tests.
The run command comes from actual installed runner/project configuration; if no
verified command exists, mark it unresolved rather than writing a plausible CLI.
This Skill does not run it, so command presence is not execution evidence. Existing
quarantine is a manifest observation, not an instruction to silently disable tests.
Registered counts should distinguish retained unavailable/quarantined entries from
effective eligible coverage, without deleting history or inflating current coverage.

Update appends new entries/gaps using targeted edits. Audit refreshes the full
manifest while preserving deliberate test registrations, original Added dates and
quarantine/history; removal requires the owner's explicit scope. Neither mode writes
source test files or modifies runner/CI. A missing test path is preserved as stale/
missing evidence, not hidden to make the manifest clean.
