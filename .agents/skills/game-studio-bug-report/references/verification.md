# Verify then close an existing bug

## Verification execution

Find the existing file by shared numeric lookup, read its reproduction/expected
result, current fix/build and any previous verification. No match: BLOCKED — no
such bug in production/qa/bugs/. Duplicate matching identities need resolution.

1. Inspect the root-cause code path for the described issue and identify what changed.
   Actually reproduce where tools/environment permit; code inspection alone is not
   executing the reproduction and never substitutes for play evidence.
2. Read effective commands.test and engine_row.test_root through the pinned toolkit.
   Find the actual related test(s). Run the configured command with its required
   flags/workdir, narrowed only using documented supported runner selection. Use
   the project's existing launcher where configured. Never synthesize a runner line
   from memory or drop required flags. Unknown root/command, missing coverage/runner,
   interrupted/incomplete run or zero/all-skipped execution means no useful test ran;
   name the reason and preserve failure output separately.
3. Search relevant code for recurrence of the causal pattern. Report actual findings,
   inspected scope and whether they reproduce this bug; a text match is not by itself
   proof the same bug occurs, and no matches do not prove runtime resolution.
4. If no related test completed, or Category is Visual or UI, obtain human play:
   "Did you play the reproduction steps in [actual bug file] on a build with the
   fix? Which build?" Options: No longer occurs / Still occurs / Not played yet.
   Reuse actual same-build answers already supplied; do not answer for the user.
   A child without a question interface returns the question/options to its caller
   and waits for the factual answer before a verdict. No answer or missing build is
   pending evidence, not assumed Not played yet or a passing result.

## Verdict and record update

- **VERIFIED FIXED**: every applicable check passes. A relevant completed test must
  pass; where manual play is required, the user reports No longer occurs on a named
  build. With no completed related test, that named-build play may establish manual
  verification; explicitly retain why the automated test did not run. UI/Visual needs
  that human observation even if logic tests passed.
- **STILL PRESENT**: the bug's actual related case fails or the user reports Still
  occurs; preserve disagreement with a passing test rather than letting it hide the
  reproduced failure. Reopen top-level Status: Open and record this verification
  verdict/reason. Do not briefly write a competing Still Present status then erase it.
- **CANNOT VERIFY**: Not played yet where required, or evidence cannot settle the
  bug. Identify exactly what did not run/what build/play is missing. An unrelated
  runner failure does not prove this specific bug still occurs; retain the failure
  and uncertainty separately. Ask for the named reproduction/evidence, then re-verify.

Present the proposed update to the actual legacy/current filename. Reuse authorized
verify/update scope in guided mode; otherwise ask about the concrete update and
respect collaborative review. Write Verified Fixed / Open / Cannot Verify in the
header, a verification record with checks/build/result and, only on successful
verification, `**Verified by**: [actual test files] — ran and passed` or
`**Verified by**: [supplied name or user], manual, build [X]`. Include both sources
when both apply. Keep prior successful/failed evidence identified as historical.
No changed-code-only pass and no email/account ID invented as verifier identity.

## Closure

Require current top-level Verified Fixed and its real verification record. Otherwise
stop without edits or a closure-write question; name verify as the next action.
Missing verification evidence in a purported Verified Fixed record is a gap to
resolve, not permission to invent a test. Show closure details/status change, reuse
an explicit close request under guided scope or ask when closure is not authorized.
Declining leaves Verified Fixed and appends nothing. Never close merely because
someone asked to triage or implement a fix.

Append this record, then set the header Status: Closed:

## Closure Record

**Closed**: [Actual date]  
**Resolution**: Fixed — [Supported one-line change]  
**Fix commit / PR**: [Known reference or unknown]  
**Verified by**: [Preserve actual successful verification attribution]  
**Closed by**: [Supplied user name, user, or unknown; no session account inference]  
**Regression test**: [Actual test path(s), or Manual verification]  
**Status**: Closed

Inspect production/qa/bug-triage-*.md for open-list references to this bug. Recommend
refreshing triage when found; do not silently edit old triage history. Report actual
updated/saved status separately from verification verdict and closure completion.
