# Release checklist sections and applicable items

Start with 'Release Checklist: [Version] -- [Platform]' and the actual generated
date. Apply evidence.md scoping first. Use status/evidence for every retained item;
mark N/A only with the applicability reason. Required/recommended policy comes
from the effective workflow and actual release gate, not the count of checkboxes.

## Codebase Health

Report source denominator, TODO count (top five locations if many), all FIXME/HACK
findings and severity, or the precise NOT ASSESSED source-root/scan reason.

## Build Verification

- Clean build succeeds on all target platforms.
- No compiler warnings under the project's zero-warning policy.
- All assets are included and load correctly.
- Build size is within its stated budget.
- Build version is correct.
- Build is reproducible from the identified tagged commit.

A planned tag or build config is not proof. An internal/unreleased build with no
applicable release tag must have that scope explained rather than a false tick.

## Quality Gates

- Open-bug counts/status evidence; zero open S1 at every workflow tier.
- Full only: zero open S2 and S3, no exceptions; lower tiers list them as risks.
- Critical-path features tested and QA sign-off according to effective policy.
- Performance: target FPS on minimum hardware, memory and load-time budgets,
  and no memory leaks over extended play.
- No regression from the previous build.
- Soak test of at least four hours where the scoped policy requires it.

Missing test output is an explicit line; missing budgets/hardware/play observations
are unknown, not assumed values or a reason to label the project fully tested.

## Content Complete

- Placeholders replaced by final assets.
- Content TODO/FIXME resolved or documented.
- Player text proofread and localization-ready/externalized.
- Audio mix finalized and approved.
- Credits complete and accurate.

## Device requirements

The argument selects device blocks; it never selects certification. all means all
in-scope device blocks, not every storefront regime. Explain actual out-of-scope
blocks and missing platform information. Mobile store rows deliberately stay in
the mobile block because the config has no mobile cert_tier.

### PC

- Minimum/recommended specifications verified and documented.
- Keyboard/mouse fully functional.
- Declared controller support tested (Xbox, PlayStation, generic as applicable).
- Resolution scaling checked (1080p, 1440p, 4K, ultrawide as targeted).
- Windowed/borderless/fullscreen behavior works.
- Graphics settings persist correctly.

### Console

- Platform-specific controller prompts.
- Suspend/resume.
- User switching.
- Connectivity loss handling.
- Full storage handling.

### Mobile

- App-store guidelines compliance.
- Justified/documented device permissions.
- Accurate linked privacy policy and data-safety/nutrition disclosures.
- Touch controls across target screen sizes.
- Acceptable stated battery budget.
- Background pause/resume/termination behavior.
- Push-notification permission handling.
- In-app purchase flow when applicable.
- App size within applicable store limits.

## Certification: choose exactly one regime

Branch on the effective platform.cert_tier, never a device argument or storefront
guess. Use current official/authorized requirements when assessing compliance;
do not fabricate requirement IDs, proprietary access or certification results.

### none

Emit no certification section; state:
Certification: omitted — cert_tier is 'none' (internal build, alpha or jam release).
This explicit decision is different from unknown. Omit external-store requirements
that do not apply to an internal release, explaining their scope separately.

### itch

- Build size within itch.io upload limits.
- Page complete with cover art, screenshots and description.
- Honest age/content tags.
- Downloadable versus browser delivery decided and tested.
- Correct Butler channels for uploaded platforms.

### steam

- Steamworks SDK integration tested.
- Depot build uploaded and installs from a fresh account.
- Achievements and cloud saves functional.
- Steam Deck compatibility if targeted.
- Steam common-content rules reviewed.

Retain store page, system requirements and actual depot/status verification in
Store / Distribution. Do not add console or itch certification rows.

### console

- Applicable TRC/TCR/Lotcheck requirements individually tracked.
- First-party submission prepared.
- Achievements/trophies integration tested.
- Parental controls respected.
- Save-data corruption/full storage/user switching rules met.
- Applicable ESRB/PEGI/regional ratings obtained.

### Unset or unreadable

Ask about the applicable certification scope. Without an answer emit
'Certification: NOT ASSESSED — cert tier unknown' and its reason. Do not treat
this as none or emit every regime. A failed configuration read remains explicit.

## Store / Distribution

- Complete/proofread short description, long description and feature list.
- PC system requirements where applicable.
- Current screenshots meeting each platform's resolution requirements.
- Current trailers, key art and capsule images.
- Applicable age ratings obtained/configured (ESRB, PEGI and required regions).
- Legal notices, EULA, privacy policy and third-party license attributions.
- Correct pricing for intended regions.

## Launch Readiness

- Analytics/telemetry verified receiving data.
- Crash reporting configured and dashboard accessible.
- Day-one patch prepared and tested if needed.
- On-call schedule for the first 72 hours.
- Community announcements drafted.
- Press/influencer keys prepared for authorized distribution.
- Support briefing on known issues/FAQ.
- Documented rollback plan for critical post-launch issues.

## Go / No-Go and sign-offs

NOT READY for any known required blocker; otherwise NOT ASSESSED for an applicable
unknown; otherwise READY. Preserve all unknowns even when a blocker wins. State
the assessment scope, specific resolution items/timing if grounded, risks and next
owners. A checklist's READY does not equal a formal phase-gate PASS or authorize
publication. List actual/pending QA Lead, Technical Director, Producer and Creative
Director sign-offs according to scope/tier; these are not agent invocations.
