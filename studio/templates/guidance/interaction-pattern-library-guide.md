> Authoring guidance for interaction-pattern-library.md. Load only the part covering the section currently being authored — not the whole file at once.

> Use this retained design catalog as authoring material, not as executed evidence.
> Example timings, sizes, platform margins and numerical budgets are proposed studio defaults until
> adopted for this project. The committed project accessibility requirements take
> precedence; resolve conflicts explicitly. Verify external standards/platform
> requirements and pinned-engine APIs before relying on them. A template or a
> chosen tier does not prove compliance, certification, implementation or user testing.

# Interaction Pattern Library — Guidance Index

The guidance for this template is split by major section so consumers can load
one part at a time. Read the file matching the section you are currently
authoring — never all three at once.

| Template Section | Guidance File |
|------------------|---------------|
| Standard Control Patterns (Button variants, Toggle, Slider, Dropdown / Select, List Item, Grid Item, Modal Dialog, Confirmation Dialog, Toast / Notification, Tooltip, Progress Bar, Input Field, Tab Bar, Scroll Container) | `studio/templates/guidance/interaction-pattern-library-guide-standard-controls.md` |
| Game-Specific UI Patterns (Inventory Slot, Ability / Skill Icon, Health / Resource Bar, Dialogue Box, Context Action Prompt, Damage Number) | `studio/templates/guidance/interaction-pattern-library-guide-game-specific.md` |
| Navigation Patterns + Feedback and Loading Patterns (Screen Push / Pop / Replace, Focus Management, Escape / Cancel, Loading State, Empty State, Error State) | `studio/templates/guidance/interaction-pattern-library-guide-navigation-feedback.md` |

Each guidance file contains the full reference specification for its patterns —
When to Use / When NOT to Use rationale, complete state tables with timing and
audio values, accessibility requirements, and engine implementation notes. Use
them as the worked-example source when filling the corresponding skeleton stubs
in the template. The Pattern Catalog Index, Animation Standards, Sound
Standards, and Open Questions sections remain in the template itself.
