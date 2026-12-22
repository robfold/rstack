# Architecture Decision Convention

## Purpose

An architecture decision record preserves why one significant choice was reasonable under the concerns, constraints, and knowledge available at the time. It is not a complete system description, meeting transcript, requirements document, or inventory of every implementation choice.

This convention uses:

- Michael Nygard's small, repository-local records with context, decision, status, and consequences;
- ISO/IEC/IEEE 42010's connection between stakeholder concerns, architecture decisions, affected elements, rationale, and rejected alternatives;
- MADR's explicit decision drivers, considered options, outcome, and confirmation;
- SEI ATAM's quality-attribute trade-offs, reduced here to an ATAM-lite check for consequential work.

## Qualification test

Write an ADR when at least one condition is true and the rationale would otherwise be lost:

- The choice is expensive or risky to reverse.
- It changes a system boundary, source of truth, durable dependency, public interface, security or privacy posture, data ownership, deployment surface, or migration strategy.
- It materially trades one quality attribute for another.
- It departs from an established project or platform default.
- The same decision is likely to be challenged or repeated by future maintainers.
- A future reader would find the choice surprising without its context: a deliberate deviation someone would "fix", or a constraint the code does not show (a contract, a compliance rule, a partner limit).

Do not write an ADR for routine refactors, narrow visual changes, variable names, ordinary dependency patches, isolated test placement, or choices already covered by an accepted ADR without new trade-offs. Use the smallest durable surface that closes the uncertainty: issue, pull request, commit, design note, or runbook.

## Evidence model

Separate the input before writing:

| Class | Meaning | Treatment |
|---|---|---|
| Confirmed fact | Directly supported by code, measurements, approved records, or explicit stakeholder evidence | State it and link the source when possible |
| Inference | A conclusion drawn from confirmed facts | Label it as an inference and explain the reasoning |
| Unknown | A material fact not established by available evidence | Keep it visible; do not replace it with a plausible value |

Never invent requirements, metrics, costs, incidents, approvals, alternatives, implementation state, or operational outcomes. A direction may be accepted while its expected quantitative effects remain unproven; say both.

## Status lifecycle

- `Proposed`: ready for review but not binding. Use this by default when acceptance evidence is absent.
- `Accepted`: the authorized decision. Link approval evidence when the repository supports it.
- `Rejected`: considered and intentionally not adopted.
- `Superseded`: replaced by a later decision. Link the replacement.
- `Deprecated`: still historical but no longer recommended, when the repository distinguishes it from supersession.

Do not rewrite an implemented accepted ADR to make history look cleaner. Create a new ADR, mark the old one `Superseded by ...`, and link the old record from the new one. Clarifications that do not change the decision may update the existing ADR, but preserve the original meaning and history.

## Default record

Follow local conventions first. When none exist, use only sections that contain information. The minimal record is one paragraph under the title: the context, the decision, and why. Use it when the other sections would only repeat that paragraph; the value is in recording that the decision was made and why. Otherwise use this default:

```markdown
# ADR-NNNN: <decision in a short active phrase>

Date: YYYY-MM-DD
Status: Proposed | Accepted | Rejected | Superseded

## Context and concerns

## Decision drivers

## Considered options

## Decision

## Consequences

## Confirmation

## Review trigger

## Links
```

### Context and concerns

Describe the forces at play in value-neutral language. Include relevant stakeholder concerns, constraints, current state, and the decision that must be made. Do not defend a preferred answer here.

### Decision drivers

List the criteria that distinguish viable options. Drivers may include security, privacy, availability, latency, operability, cost, maintainability, reversibility, data residency, time, team capability, or an explicit business constraint. Do not manufacture a driver to make one option win.

### Considered options

Record only options that were genuinely considered or are unavoidable comparators such as maintaining the current state. Compare them against the same drivers. If only one option is currently known, keep the record `Proposed` or state why no meaningful alternative exists.

### Decision

Use active language: `We will ...`. State the chosen option, scope, and reason in a quotable paragraph. Do not hide unapproved implementation details inside the decision.

### Consequences

Record positive, negative, and neutral consequences. Include new obligations, constraints, risks, migration work, and follow-ups. Expected effects without measurements remain hypotheses.

### Confirmation

State how conformance or implementation will be verified: a repository path, test, architecture check, deployment evidence, metric, review, or linked approval. Confirmation is evidence of following the decision, not proof that every predicted benefit occurred.

### Review trigger

Name observable conditions that make reconsideration rational: a threshold breach, new legal or security constraint, repeated incident, cost boundary, dependency end-of-life, changed scale, or an alternative becoming materially cheaper. Avoid calendar-only reviews unless time itself changes the decision.

## ATAM-lite

Use this only when the decision affects multiple quality attributes or carries R2/R3-like risk. Do not perform a ceremonial full ATAM exercise.

1. Name the relevant business or operational driver.
2. Convert it into one or more concrete quality-attribute concerns.
3. Compare each real option against those concerns.
4. Record risks, sensitivity points, and trade-off points.
5. Preserve unknowns instead of assigning invented scores.

Examples of trade-offs include availability versus cost, security versus convenience, latency versus consistency, delivery speed versus reversibility, and operational simplicity versus specialized capability.

## Compact example

```markdown
# ADR-0004: Use the framework-native queue for initial background jobs

Date: 2026-08-09
Status: Accepted

## Context and concerns

The service needs email and report jobs. Current volume is low, the application already has a relational database, and the team has no separate cache-server operating requirement.

## Decision drivers

- Minimize additional infrastructure.
- Preserve retries and observable failed jobs.
- Keep a path to a higher-throughput queue if measured demand changes.

## Considered options

- Framework-native database-backed queue.
- A dedicated queue backed by a separate in-memory datastore.

## Decision

We will use the framework-native database-backed queue for the initial workload because it meets the confirmed requirements without adding another production service.

## Consequences

Operations stay simpler. Queue load shares database capacity, and some specialized queue features remain unavailable. Throughput superiority is not claimed.

## Confirmation

Deployment configuration and job tests show that the application uses the chosen adapter and exposes failed jobs.

## Review trigger

Reconsider when measured queue latency breaches the service objective, database contention is attributed to queue load, or a required feature is unavailable.
```

The example is complete because the context, alternatives, decision, consequences, confirmation, and review trigger are established. It does not invent a throughput threshold, monthly cost, or approval identity.

## Review checklist

- Is this decision significant enough for an ADR?
- Does the record contain one decision?
- Are confirmed facts, inferences, and unknowns distinguishable?
- Is `Accepted` supported by acceptance evidence?
- Are the options real and compared against the same decision drivers?
- Are positive, negative, and neutral consequences visible?
- Are affected elements, confirmation evidence, and a review trigger present when relevant?
- Does a changed implemented decision use a new ADR and supersession links?
- Does the path, number, title, status, and wording match the repository's existing convention?
- Are there placeholders, unsupported claims, or duplicated material that belongs in another document?

## Sources

- Michael Nygard, `Documenting Architecture Decisions`
- ISO/IEC/IEEE 42010, `Architecture description`
- Markdown Architectural Decision Records (MADR)
- CMU Software Engineering Institute, `The Architecture Tradeoff Analysis Method`
- Martin Fowler, `Architecture Decision Record`
