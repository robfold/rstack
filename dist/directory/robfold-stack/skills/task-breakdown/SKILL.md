---
name: task-breakdown
description: Use when a task feels overwhelming, vague, too large to start, repeatedly postponed, or when the user asks to break down, decompose, prioritize, estimate, make a checklist, or identify a first step.
---

# Task Breakdown

## Core principle

Reduce activation energy without replacing one intimidating task with a longer list. Show the smallest slice that creates momentum.

## Workflow

1. Identify the observable outcome. Label assumptions instead of inventing facts. Ask one question only when its answer changes safety, an irreversible choice, or the output; otherwise proceed.
2. Use the requested level. Default to level 3, or level 4 when the user is overwhelmed, stuck, anxious, burned out, or has executive-function difficulty.
3. Create 3-7 top-level steps and no more than 12 visible leaf actions. Write each leaf as one verb-led action with one outcome and an observable completion signal.
4. Use progressive disclosure: show the next useful slice and name later work as a future expansion point. Higher levels increase depth, not visible list length.
5. Put one low-friction action first. For levels 4-5 or an overwhelmed user, make it doable in five minutes and include a stopping rule.
6. Give estimates as ranges, not promises. Add priority only when requested or when order is not obvious.
7. Before responding, count every `- [ ]` line under `Checklist`, including nested items. If there are more than 12, collapse or move work to `Next expansion`. Do not count `Start now`.

## Breakdown levels

| Level | Target |
|---|---|
| 1 | 3-5 milestones; enough to see the route. |
| 2 | 4-6 concrete actions; leaves usually fit within 30-60 minutes. |
| 3 | 5-7 working steps; add only necessary subtasks and 15-30 minute leaves. |
| 4 | 5-7 low-friction steps; start within five minutes and keep leaves near 5-15 minutes. |
| 5 | Maximum guidance within the same visible cap; reduce the current slice to single physical or digital actions, then reveal the next slice. |

## Output contract

Respond in the user's language using Markdown:

1. `### Start now` — exactly one checkbox, its observable completion signal, and a stopping rule.
2. `### Checklist` — nested checkboxes in dependency order. Put optional estimate ranges and priorities at the end of each line.
3. `### Assumptions` — include only when assumptions were necessary.
4. `### Safety gate` — include only for consequential or high-risk work.
5. `Next expansion:` — include when progressive disclosure hides later work.

Example:

```markdown
### Start now
- [ ] Open a blank note and write the workshop outcome in one sentence. Done when the sentence names the audience and decision. Stop after five minutes.

### Checklist
- [ ] Confirm the outcome with the organizer. Done when they reply or corrections are listed. — 10-20 min · High
- [ ] Allocate time to opening, discussion, decision, and close. Done when the total equals 90 minutes. — 10-15 min

Next expansion: materials and rehearsal after the agenda is confirmed.
```

## Guardrails

- Do not save, send, deploy, purchase, delete, or change external state without explicit authorization.
- For legal, medical, financial, security, production, or irreversible work, stay plan-only until authoritative facts, target identity, rollback, and approval are verified. Separate preparation from execution and require explicit authorization before executing.
- Never place secrets, credentials, or sensitive personal data in the checklist.
- Do not add motivational filler, speculative requirements, exhaustive audits, or administrative steps that do not move the outcome.
- Do not break down an already obvious two-minute action. Recommend doing it now.
- Preserve genuine decisions as decision points; do not disguise uncertainty as a task.

## Final check

Confirm that the user can start without more planning, the visible caps hold, every leaf has an observable completion signal, assumptions and safety limits are explicit, and estimates do not imply false precision.
