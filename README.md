# rstack

Rob's skill stack for **Claude Opus in Claude Code**.

Coding agents say "done" when it isn't, fix the wrong place, and ask open questions that stall the human. rstack is the set of skills I use to stop that: evidence behind every claim, a failing check before every fix, one decision at a time, and subagents only when they buy accuracy.

It is built for one model family. Opus leads. Subagents run on Opus, Sonnet, or Haiku as the job needs. A second opinion is a fresh Opus context that never saw your conclusion, not another vendor's model.

## Install

```bash
/plugin marketplace add robfold/rstack
/plugin install rstack@robfold
```

For example, in Claude Code:

```text
/rstack:rob-mode A CSV export drops the last row. Create a failing test, fix the bug, and show the test result.
```

The same marketplace carries everything robfold publishes:

| Plugin | What it is |
|---|---|
| `rstack` | The stack below: 15 skills, the `rob-mode` router, two subagents. |
| `rstack-writing-ko` | 10 Korean writing skills: `ste-ko`, `no-ai-slop-ko`, and the nonfiction (`nf-*`) and web-novel (`wn-*`) sets. |
| `scope-harisen` | Hooks that catch scope creep and send the agent back to the current mission. Installed from its own repository at a pinned commit. |

```bash
/plugin install rstack-writing-ko@robfold
/plugin install scope-harisen@robfold
```

Not bundled because they are not skills: [ctx-registry](https://github.com/robfold/ctx-registry) (an MCP server), [lane-desk](https://github.com/robfold/lane-desk) (a macOS app).

## What's inside

`rob-mode` is the router. It sets the rules and points each situation to one skill.

| Stage | Skills |
|---|---|
| Find out what is wanted | `poke-holes`, `term-keeper`, `poke-holes-with-terms` |
| Write it down | `write-painless-specs`, `write-user-stories`, `task-breakdown`, `write-adr` |
| Ask the one person who decides | `ask-the-decider` |
| Run it end to end | `do-the-thing`, `stop-the-train` |
| Debug and test | `make-it-fail` |
| Shape the code | `seam-check`, `hotspot-survey` |
| Prove it in the PR | `show-the-proof` |
| Worth building at all? | `prfaq-smoke-test` |

Two subagents ship with it. `rob-agent` is a worker that follows rob-mode. `rob-judge` is a read-only reviewer that gets the change and the bar, never the author's verdict.

## How it differs from pstack

[pstack](https://github.com/cursor/plugins/tree/main/pstack) is poteto's stack for Cursor, built around many models. rstack keeps one idea from it, a single mode skill that routes to the rest, and changes the rest for Opus in Claude Code:

- No model setup step. Model per role is fixed: `opus` for code and judgment, `sonnet` for read-only sweeps, `haiku` for testing whether a prompt works without help.
- Rules aimed at Opus's known habits: exploring too wide, spawning agents it does not need, adding scope, and writing long reports.
- Decisions go to the human as one multiple-choice question with a recommended option, through `AskUserQuestion`.

## Sources

Every bundled skill except `rob-mode` comes from its own robfold repository at a pinned commit. Sync filters related links to the public repositories listed for this bundle. `sources.json` lists them, along with the scope-harisen pin. Each skill folder keeps its source LICENSE. When a skill links to a file at its source repository root, `root_files` copies that file to the plugin root so the link still resolves.

```bash
./scripts/sync.sh        # copy pinned skills into plugins/<plugin>/skills/
npm ci --ignore-scripts
node scripts/check.mjs   # names, links, licenses, router coverage, duplicate names, and pins
```

To update a skill, bump its commit in `sources.json`, run both, and commit the result.

### Check the installed plugin

Run `bash scripts/smoke-installed.sh` from a checkout with Claude Code installed. It installs the committed marketplace in a temporary project and checks the installed router, regression skill and reviewer. Add `--live` to run the CSV regression with Opus and check the observed failing and passing runs. Live mode needs model credentials available to the isolated CLI process.

## License

MIT. See `LICENSE` and the LICENSE file inside each skill folder.
