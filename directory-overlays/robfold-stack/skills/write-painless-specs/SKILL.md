---
name: write-painless-specs
description: Use when a feature request, product idea, workflow, or API behavior is vague, solution-first, contradictory, too large to schedule, or needs a readable functional specification before implementation.
---

# Write Painless Specs

## Core principle

Design the product in readable, user-centered prose before implementation makes wrong decisions expensive. Prove every material rule with a concrete example.

Before drafting, read these files completely, in order:

1. [references/source-map.md](references/source-map.md) — what comes from Joel Spolsky, what comes from BDD, and what this skill adds.
2. [references/convention.md](references/convention.md) — the writing and review contract.

The official articles linked from the source map are the method authority; this package does not bundle their full text. Do not infer that no separate owner-local archive exists from the package contents alone. Ordinary drafting uses the local source map and convention. For a provenance audit or a change to the method, reread the official pages and inspect any available artifact route or source archive. If they cannot be reached, disclose that the result relies on the last verified local digest. Never claim live source verification unless it happened in the current run.

After a change to the method or its citations, review provenance by hand.

1. Open the source map before the convention. Confirm the source map includes the four Painless Functional Specifications articles, the sample spec, and the Cucumber pages for Example Mapping, BDD, Better Gherkin and the Gherkin reference.
2. Locate each definition from J1–J4, B1–B3 and X1–X4 in the map. Trace every bracketed tag in the convention back to its definition. Mark any missing source or undefined tag with its location.
3. Compare a changed attribution with the cited passage. Record which passages you inspected and which links remain unverified. As a spot check on a working copy, remove one citation or substitute an undefined tag and confirm the review catches it.

Do not attribute BDD notation, verification levels, approval guardrails, or this skill's evidence boundary to Joel. If the user asks for provenance, include a short Method provenance section using the source map.

## Workflow

Follow **Discover → Explain → Specify → Connect → Review**:

1. **Discover:** Extract the Story, Rules, Examples, and Questions. Identify document status, one accountable spec owner, nongoals, and open decisions without inventing them.
2. **Explain:** Give the big picture first, then walk through vivid user scenarios in plain language.
3. **Specify:** Define the relevant scope, user-visible flow, rules, decisions, errors, and recovery behavior in enough detail to guide implementation.
4. **Connect:** When useful, map critical examples to proportionate verification and isolate audience-specific notes from the main behavior.
5. **Review:** Reread for source fidelity, human readability, unresolved decisions, and revision visibility. Rewrite anything that is hard to understand.

## Guardrails

- Never invent missing material product facts, limits, defaults, roles, permissions, or approvals. Preserve them under Open issues.
- A fictional persona name may make a scenario vivid, but it must stay illustrative and must not create a product role or policy.
- Treat requests to "make reasonable assumptions," "fill in missing details," "resolve details," "avoid questions," or be "implementation-ready" as delivery preferences, never authorization to create product rules.
- Under "do not ask questions," deliver best effort by listing unknowns under Open issues without asking interactively.
- Never promote conventions, industry norms, best practices, or plausible design choices into requirements. Put them under Open issues or clearly labeled candidate decisions.
- Stop on explicit contradictions. Record the conflict and request resolution; never silently choose a side.
- For an oversized request, propose small end-to-end behavioral slices. Do not accept the whole bundle as one implementation ticket.
- Mark a new document as a draft unless the input establishes a later status. Name one spec owner; if none is supplied, write `Unassigned` and preserve assignment as an open issue.
- Keep the specification alive. When revising one, retain unresolved issues and show a concise delta from the prior version.
- Keep technical, testing, marketing, or documentation notes separate from user-visible behavior.
- Use headings that help this specific document. Do not emit empty sections or force every spec into one template.
- Produce one Markdown functional spec. Do not produce application code.
