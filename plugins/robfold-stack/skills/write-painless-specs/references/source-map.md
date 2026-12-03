# Source map and method boundary

This file is the skill's traceability index. It paraphrases the sources; it is not a copy of the articles and does not replace them. The official links below were read and verified on 2026-08-26.

Use the identifiers below when checking the convention. Include them in user-facing output only when the user asks where the method came from.

## Source authority and retrieval state

- Joel on Software's four official articles are the authority for J1–J4. The linked sample specification is primary supporting evidence for J2.
- Cucumber's official documentation is the authority for B1–B3.
- This skill package stores no full copy of those pages. `source-map.md` is a derived digest; `convention.md` is the local execution contract. A separate owner-local archive may exist outside the package.
- Ordinary spec drafting reads the two local files and must not imply that the official pages or a separate archive were fetched in that run.
- A provenance audit or a change to J1–J4 or B1–B3 requires rereading the relevant official pages and inspecting any available artifact route or source archive. If those sources are unavailable, report that source fidelity is based on the last verified digest.
- If an official source conflicts with this digest, the official source wins. Correct the digest rather than reinterpreting the source.

## Joel Spolsky: Painless Functional Specifications

### J1 — Part 1: Why Bother?

Source: [Part 1: Why Bother?](https://www.joelonsoftware.com/2000/10/02/painless-functional-specifications-part-1-why-bother/)

- Design behavior in human language before code creates sunk cost.
- Use the spec as one shared explanation for customers, product, engineering, QA, marketing, and documentation.
- Resolve product decisions in the spec or flag them visibly; unanswered material decisions make implementation and scheduling unreliable.
- Joel frames a spec as especially important for non-trivial work, which he describes as more than about a week of coding or more than one programmer.

### J2 — Part 2: What's a Spec?

Source: [Part 2: What's a Spec?](https://www.joelonsoftware.com/2000/10/03/painless-functional-specifications-part-2-whats-a-spec/)

- A functional specification describes product behavior from the user's perspective; a technical specification describes internal implementation.
- Every spec identifies its completeness status and one accountable author or owner.
- Use vivid scenarios for representative audiences.
- State nongoals early to expose scope decisions.
- Give the overview before the details.
- Specify decisions, screens or states, errors, and edge cases in enough detail to guide implementation.
- Flag open issues and discuss alternatives where useful. Clear every issue that affects a slice before that slice is implemented.
- Separate audience-specific side notes such as technical, testing, marketing, or documentation notes.
- Keep the spec current as decisions change and make revisions easy to find.

Joel's linked sample is [What Time Is It?](https://www.joelonsoftware.com/articles/WhatTimeIsIt.html).

### S1 — Linked sample: What Time Is It?

Source: [WhatTimeIsIt.com Functional Specification](https://www.joelonsoftware.com/whattimeisit/)

Part 2 explicitly asks readers to inspect this sample before explaining its conventions. The sample provides concrete primary evidence for the article's structure:

- a named author, update date, and explicit incompleteness disclaimer;
- an overview that limits the document to user-visible behavior rather than algorithms or final visual design;
- vivid fictional scenarios, explicit non-goals, and a big-picture flowchart;
- screen-by-screen behavior with exact states, messages, limits, and error branches;
- visibly separated technical notes and open issues.

Use S1 as an example of the J2 principles, not as a universal template or current security guidance.

### J3 — Part 3: But... How?

Source: [Part 3: But... How?](https://www.joelonsoftware.com/2000/10/04/painless-functional-specifications-part-3-but-how/)

- One person owns the product design and the spec for a bounded area.
- The owner gathers requirements and coordinates engineering, testing, marketing, documentation, localization, and other affected readers.
- Spec ownership requires clear writing, technical understanding, user empathy, UI judgment, and diplomacy; it is not merely authority over implementers.
- Challenge and consensus improve the design. The spec owner should persuade and revise when engineers or testers expose a better answer.

The article's Microsoft staffing ratios and job-title advice are historical context, not universal product requirements.

### J4 — Part 4: Tips

Source: [Part 4: Tips](https://www.joelonsoftware.com/2000/10/15/painless-functional-specifications-part-4-tips/)

- Write to be read. A correct document that nobody can finish does not align the team.
- Make examples vivid and specific. Appropriate personality or humor can help, but clarity and audience safety come first.
- Write for a brain to execute: motivate the reader with the big picture before details and jargon.
- Prefer simple words, short sentences, short paragraphs, lists, tables, whitespace, and useful visuals.
- Reread and rewrite until each sentence is easy to understand.
- Avoid rigid universal templates. Use only the sections that help this product and audience.

## BDD and skill extensions

These practices complement Joel's method but do not come from the four articles.

| Identifier | Practice | Source or status |
| --- | --- | --- |
| B1 | Organize discovery as Story, Rules, Examples, and Questions. | [Cucumber Example Mapping](https://cucumber.io/docs/bdd/example-mapping/) |
| B2 | Use concrete examples to build shared understanding of behavior. | [Cucumber BDD](https://cucumber.io/docs/bdd/) |
| B3 | Use concise Given/When/Then when it clarifies context, action, and outcome. | [Writing better Gherkin](https://cucumber.io/docs/bdd/better-gherkin/) and [Gherkin Reference](https://cucumber.io/docs/gherkin/reference/) |
| X1 | Map critical behavior to unit, integration, system, or manual evidence. | Painless Spec extension; not a Joel or Cucumber requirement. |
| X2 | Treat only explicit input as product evidence and never invent missing policy. | Painless Spec safety extension. |
| X3 | Split oversized work into small end-to-end behavioral slices. | Painless Spec delivery extension. |
| X4 | Leave legal, security, financial, production-write, destructive, and external-communication approvals with the accountable decision owner. | Painless Spec safety extension. |

## Attribution rules

- Say **Joel-derived** only for J1–J4.
- Say **BDD-derived** only for B1–B3.
- Say **Painless Spec extension** for X1–X4.
- Product rules always come from the user's evidence, never from a writing method.
- If a source and this skill differ, preserve the source distinction. Do not rewrite history to make the methods appear identical.
