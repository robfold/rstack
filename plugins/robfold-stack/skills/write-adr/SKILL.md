---
name: write-adr
description: Use when a technical or product choice may need an architecture decision record (ADR), decision log, superseding decision, or durable rationale because it is costly to reverse, crosses system boundaries, changes a lasting dependency, or is likely to be debated again.
---

# Write ADR

## Core principle

Record one significant decision as a context-bound, evidence-backed choice. Do not turn every implementation detail into architecture.

Before drafting, read [references/convention.md](references/convention.md) completely.

## Workflow

Follow **Locate → Qualify → Frame → Compare → Record → Verify**:

1. **Locate:** Read repository instructions, current architecture evidence, and the repository's existing convention for decision records.
2. **Qualify:** Write an ADR only when the choice is expensive to reverse, cross-cutting, a lasting dependency or boundary, a meaningful departure from defaults, or likely to be debated again. **Do not write an ADR** for routine implementation details; name the proportionate issue, pull-request, commit, or design-note surface instead.
3. **Frame:** Separate confirmed facts, inferences, and unknowns. Identify stakeholder concerns, constraints, decision drivers, affected elements, and the decision owner.
4. **Compare:** Include only considered options supported by the source material. Use ATAM-lite quality-attribute trade-offs only for consequential decisions.
5. **Record:** Follow the repository's path, numbering, template, and status vocabulary. Keep one decision per ADR. Default to `Proposed` unless acceptance evidence is explicit.
6. **Verify:** Check placeholders, links, status evidence, consequences, confirmation, review trigger, supersession history, and the exact saved path.

## Guardrails

- Never invent requirements, metrics, costs, incidents, approvals, alternatives, or implementation state.
- Never convert a stakeholder preference into acceptance evidence.
- Preserve implemented, accepted history. When the decision changes, create a new ADR and link it from the old record as `Superseded`.
- Record positive, negative, and neutral consequences when they are material; do not write a sales pitch for the chosen option.
- Mark unresolved facts as unknowns or open questions. If an unknown blocks the decision, keep the ADR `Proposed`.
- Draft by default. Change files, commit, publish, or update external systems only when the user's request and the active permission rules authorize it.
