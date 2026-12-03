# robfold-stack

Rob's skill stack for Claude Opus in Claude Code includes 15 skills, the `rob-mode` router, and two subagents. The router sets the rules and points each situation to one skill. For example, `make-it-fail` handles debugging and testing, and `show-the-proof` helps show the evidence in a pull request.

The worker, `rob-agent`, follows the router's rules. The read-only reviewer, `rob-judge`, sees the change and the criteria for judging it. The author's verdict stays out of that review.

## Install

```text
/plugin marketplace add robfold/rstack
/plugin install robfold-stack@robfold
```

## Example

```text
/robfold-stack:rob-mode A CSV export drops the last row. Create a failing test, fix the bug, and show the test result.
```
