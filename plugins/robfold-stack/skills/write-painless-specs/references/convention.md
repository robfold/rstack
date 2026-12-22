# Painless specification convention

Read `source-map.md` first. Source tags such as `[J2]` and `[B1]` refer to that file.

## Inputs and evidence

Accept a free-form idea, request, workflow, ticket, existing spec, or revision decision. Treat explicit statements as product evidence. Treat unstated material behavior as unknown.

Capture four discovery fields before drafting `[B1]`:

- **Story:** Who needs what outcome, and why?
- **Rules:** Which stated constraints, policies, permissions, limits, and invariants govern behavior?
- **Examples:** Which stated or illustrative successes, failures, boundaries, and exceptions demonstrate a rule?
- **Questions:** Which missing facts, conflicts, approvals, or scope choices block a reliable decision?

An illustrative persona name or harmless situational detail may make a scenario vivid `[J2, J4]`. Label it as fictional when confusion is possible. Never let illustration create a role, permission, limit, default, or policy.

### Evidence boundary

- Make product Rules only from explicit evidence.
- Use examples to demonstrate rules, never to create policy.
- Keep unconfirmed behavior out of the normative flow and rules. Put it under Open issues or label it as a candidate decision.
- A deadline changes priority, not evidence.
- “Do not ask questions” changes delivery mode, not product authority. Record unknowns in the document.
- Separate writing-method provenance from product-rule provenance.

## Document control

Put a compact control block near the title `[J2, X2]`:

- **Status:** Use the supplied state. For a newly generated, unapproved spec, use `Draft — incomplete`.
- **Spec owner:** Name the one supplied owner. If none is supplied, use `Unassigned` and add owner assignment to Open issues.
- **Revision:** Include a version or date when supplied or when updating an existing spec.
- **Change summary:** For a revision, show the material delta so readers do not have to compare the whole document `[J2]`.

Status and ownership describe the document, not product behavior. Do not call a spec approved, complete, accepted, or implementation-ready without evidence.

## Five-stage workflow

### 1. Discover

Read the full input. Extract Story, Rules, Examples, and Questions. Identify the document state, one owner, affected audiences, explicit nongoals, contradictions, and oversized bundles. Distinguish user-visible needs from proposed implementation.

### 2. Explain

Start with the observable outcome and an overview that gives the reader a mental model `[J2, J4]`. Describe representative user scenarios before dense details. A scenario names an actor, context, trigger, and desired result; it is not merely an “As a…” sentence.

For solution-first requests, explain the user outcome first. Preserve a named technology only when it is a confirmed constraint, and place it in an audience-specific note.

### 3. Specify

State relevant scope and explicit nongoals. Walk through the user-visible flow from trigger to result. Record every material decision and important error case in enough detail to guide implementation `[J1, J2]`.

Pair important rules with concrete examples `[B2]`. Ordinary prose is often enough. Use Given/When/Then only when it makes preconditions, action, and outcome easier to verify `[B3]`:

```gherkin
Given a customer has no saved delivery address
When the customer confirms an order
Then checkout asks for a delivery address before placing the order
```

Gherkin is optional notation. Cucumber is not required.

### 4. Connect

When verification guidance adds value, map critical behavior to the lightest evidence that proves it `[X1]`:

- **Unit:** A local deterministic rule, calculation, validation, or state transition.
- **Integration:** Collaboration across a database, service, queue, API, or other boundary.
- **System:** A complete user journey through the real interface and its visible result.
- **Manual:** Judgment-heavy, visual, accessibility, hardware, or environment-specific behavior that automation cannot reliably prove.

This verification map is a Painless Spec extension. It is not part of Joel's four articles. Do not map every sentence or default to system tests.

Put technical, testing, marketing, or documentation notes in clearly marked side notes `[J2]`. They support the functional spec but do not become user-visible product rules.

### 5. Review

Review twice:

1. **Decision review:** Check evidence, contradictions, missing rules, open issues, nongoals, affected audiences, and whether each implementation slice is actually unblocked `[J1, J2, X2–X4]`.
2. **Reading review:** Check big-picture-first order, vivid scenarios, simple language, short paragraphs, useful visuals, and remove empty or ceremonial sections `[J4]`.

Rewrite any sentence that a product, design, engineering, or QA reader would have to decode.

## Adaptive document shape

Joel warns against universal templates `[J4]`. Use the smallest set of headings that makes this spec understandable. Preserve these contents when relevant; merge or rename headings freely:

- title, observable outcome, and document control;
- overview or context;
- representative user scenarios;
- scope and explicit nongoals;
- user-visible flow, rules, decisions, and examples;
- errors, edge cases, and recovery behavior;
- visibly flagged open issues;
- audience-specific side notes;
- optional verification map `[X1]`;
- revision delta for a living spec.

Do not emit empty headings. A short behavior change may need only a control block, outcome, one scenario, rules, open issues, and revision delta. A large product area should be split before the document becomes unreadable `[X3]`.

## Living-spec updates

Keep the document aligned with the best current understanding until functionality is complete `[J2]`.

When updating a spec:

1. Retain the existing owner and status unless new evidence changes them.
2. Apply only confirmed decisions.
3. Preserve unresolved issues that remain unresolved.
4. Add a concise old-versus-new delta or revision note.
5. Mark which previously blocked behavior is now unblocked.
6. Rerun both review passes.

## Failure handling

### Missing facts

Do not infer material limits, defaults, roles, timing, copy, retention, or permissions. Put each unknown under Open issues and state which behavior it blocks. An unspecified result limit does not become a convenient number such as 50.

### Contradictions

Stop specifying the affected behavior. Record both statements and the decision owner needed to resolve them. Continue only with unaffected behavior; never choose based on convenience or presumed intent.

### Oversized scope

Split the request into small end-to-end behavioral slices `[X3]`. List dependencies and propose the smallest valuable slice first. Do not present the whole bundle as one schedule-ready ticket.

### Open issues before implementation

An open issue may remain in an early draft `[J2]`. Do not call an affected slice implementation-ready until every material issue for that slice is resolved. Unaffected slices may proceed when their behavior is complete.

### High-risk decisions

Do not decide security, privacy, legal, financial, production-write, destructive, or external-communication approvals inside the spec `[X4]`. State the accountable owner, required evidence, and blocking decision.

## Style

- Be **user-centered:** describe what the user can do, see, understand, or recover from `[J2]`.
- Be **concrete:** use named states, triggers, results, and vivid but non-normative examples `[J2, J4]`.
- Be **simple:** prefer short sentences, short paragraphs, stable terms, lists, tables, whitespace, and useful visuals `[J4]`.
- Be **readable:** personality or gentle humor is welcome when suitable for the audience; never use it to trivialize sensitive subjects `[J4]`.
- Be **alive:** expose status, ownership, revisions, and open issues `[J2]`.

Avoid promotional language, unexplained jargon, implementation trivia in behavior sections, vague words such as “intuitive,” and unsupported precision.

## Method provenance on request

When the user asks whether the spec is Joel-based or asks how the skill decided, add a compact Method provenance section:

- list only the J1–J4 principles actually used;
- list B1–B3 and X1–X4 separately when used;
- state that all product rules came from the supplied evidence;
- link to the official source pages from `source-map.md`.
- state whether the official pages and any separate source archive were verified in the current run or whether the answer relies on the dated local digest.

Do not claim that Joel prescribed Given/When/Then, Example Mapping, verification levels, risk approvals, or behavioral slicing.

## Review checklist

- [ ] Does the control block show honest status, one owner, and revision information?
- [ ] Does the overview state a user-observable outcome before details?
- [ ] Do scenarios represent actual audiences and use cases without creating policy?
- [ ] Are scope and explicit nongoals visible?
- [ ] Are material rules, decisions, errors, and recovery behavior concrete?
- [ ] Are missing facts and contradictions preserved as Open issues?
- [ ] Is every implementation slice free of material issues that affect it?
- [ ] Are audience-specific notes separated from user-visible behavior?
- [ ] If present, is the verification map identified as a Painless Spec extension and proportionate?
- [ ] Does a revision show its delta and preserve unresolved issues?
- [ ] Could every intended reader understand the document in order without decoding jargon?
- [ ] Are source attributions accurate when provenance is requested?
- [ ] When provenance is requested, does the source state distinguish current verification from the local digest?
