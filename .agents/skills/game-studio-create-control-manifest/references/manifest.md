# Control Manifest

> **Engine**: [name + version]
> **Last Updated**: [date]
> **Manifest Version**: [date]
> **ADRs Covered**: [ADR-NNNN, ADR-MMMM, ...]
> **Status**: [Active from Accepted ADRs | Provisional from explicitly selected Proposed ADRs] — regenerate with `$game-studio-create-control-manifest update` when ADRs change

`Manifest Version` is the date this manifest was generated. Stories embed it when
they are written, and `$game-studio-story-readiness` compares a story's version with this one
to find stories written against old rules. It always equals `Last Updated`: the
same date, for different readers.

This manifest is a programmer's quick reference taken from the [Accepted | explicitly selected Proposed] ADRs, the
technical preferences and the engine reference docs. For the reason behind a rule,
read its ADR.

---

## Foundation Layer Rules

*Applies to: scene management, event architecture, save/load, engine start-up*

### Required Patterns
- **[rule]** — source: [ADR-NNNN]

### Forbidden Approaches
- **Never [anti-pattern]** — [brief reason] — source: [ADR-NNNN]

### Performance Guardrails
- **[system]**: max [N]ms/frame — source: [ADR-NNNN]

### Engine API Constraints
- [version-specific constraint or verification requirement] — source: [ADR/reference]

---

## Core Layer Rules

*Applies to: core gameplay loop, main player systems, physics, collision*

### Required Patterns
- [actual rule and source, or None recorded]

### Forbidden Approaches
- [actual rule/reason/source, or None recorded]

### Performance Guardrails
- [actual system budget/unit/source, or None recorded]

### Engine API Constraints
- [version-specific constraint or verification requirement] — source: [ADR/reference]

---

## Feature Layer Rules

*Applies to: secondary mechanics, AI systems, secondary features*

### Required Patterns
- [actual rule and source, or None recorded]

### Forbidden Approaches
- [actual rule/reason/source, or None recorded]

### Performance Guardrails
- [actual system budget/unit/source, or None recorded]

### Engine API Constraints
- [version-specific constraint or verification requirement] — source: [ADR/reference]

---

## Presentation Layer Rules

*Applies to: rendering, audio, UI, VFX, shaders, animations*

### Required Patterns
- [actual rule and source, or None recorded]

### Forbidden Approaches
- [actual rule/reason/source, or None recorded]

### Performance Guardrails
- [actual system budget/unit/source, or None recorded]

### Engine API Constraints
- [version-specific constraint or verification requirement] — source: [ADR/reference]

---

## Global Rules (All Layers)

### Naming Conventions
| Element | Convention | Example | Source |
|---------|-----------|---------|--------|
| Classes | [convention] | [example] | [`naming.classes` in project.yaml, or technical-preferences.md] |
| Variables | [convention] | [example] | [`naming.variables` in project.yaml, or technical-preferences.md] |
| Signals/Events | [convention] | [example] | [`naming.signals` in project.yaml, or technical-preferences.md] |
| Files | [convention] | [example] | [`naming.files` in project.yaml, or technical-preferences.md] |
| Constants | [convention] | [example] | [`naming.constants` in project.yaml, or technical-preferences.md] |

### Performance Budgets
| Target | Value | Source |
|--------|-------|--------|
| Framerate | [value] | [`performance.target_framerate` in project.yaml, or technical-preferences.md] |
| Frame budget | [value] | [`performance.frame_budget_ms` in project.yaml, or technical-preferences.md] |
| Draw calls | [value] | [`performance.draw_call_limit` in project.yaml, or technical-preferences.md] |
| Memory ceiling | [value] | [`performance.memory_ceiling_mb` in project.yaml, or technical-preferences.md] |

### Approved Libraries / Addons
- [library] — approved for [purpose] — source: technical-preferences.md

### Forbidden APIs ([engine version])
Separate confirmed deprecated/forbidden APIs from unverified APIs requiring
verification before use; unknown is not a deprecation claim. Scope each to the
applicable renderer/dimension/module and actual pinned version:
- `[api name]` — [confirmed deprecated/forbidden reason, or verification required] — [scope]
- Source: `docs/engine-reference/[engine]/deprecated-apis.md`

### Cross-Cutting Constraints
- [constraint that applies in every layer] — source: [ADR-NNNN, preference key or engine-reference file]

## Unresolved and Excluded Inputs

- [each excluded ADR with actual status; missing categories/references; applicability
  questions; Proposed exception and review limitations, or None]
