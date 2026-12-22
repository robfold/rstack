# Completion record format

Use this format for the manual coverage review in step 5. Take the current Big revision from the work record and the artifact revision from the output you inspected.

Top-level fields:

- `big`: `id`, positive integer `revision`, nonempty list of `criteria` IDs.
- `minis`: nonempty list of objects with `id`, `revision`, `criteria`, `parent_id`, `parent_revision`, and `checks`.
- `big_checks`: independent aggregate checks covering all Big criteria.

Each entry in a Mini's `criteria` is an object naming the criterion and the Big criterion it serves: `{"id": "MINI-AC-01", "parent": "BIG-AC-01"}`. A Big criterion counts as covered only when some Mini criterion pointing at it has a check that actually passed, so a failed or unevidenced check leaves its parent uncovered. The pre-0.7 shape — a bare list of Mini criterion IDs plus a separate `parent_criteria` list — does not record the required mapping. It let one Mini claim several Big criteria while passing a single check of its own.

Each check contains `criterion`, the exact spec `revision`, `result` (`pass` to satisfy completion), `method`, `evidence` (path or URL), and `artifact_revision` (commit, file digest, or other immutable output revision).

Read every evidence entry. A path, sample record, or fictional observation alone cannot establish a pass. If a source revision has changed, distinguish the observations that still apply from those needing a new check.

Keep working checkpoints using the checkpoint template even when a completion record cannot yet pass. Preserve prior records when inputs change; do not rewrite history to make an old result appear current.
