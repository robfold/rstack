#!/usr/bin/env bash
# Run against the current commit using a fresh Claude Code configuration.
set -euo pipefail
case "${1:-}" in ''|--live) ;; *) echo "usage: bash scripts/smoke-installed.sh [--live]" >&2; exit 2 ;; esac

repo=$(git -C "$(dirname "$0")" rev-parse --show-toplevel)
sandbox=$(mktemp -d)
trap 'rm -rf -- "$sandbox"' EXIT
export CLAUDE_CONFIG_DIR="$sandbox/config"
export CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC=1
mkdir -p "$CLAUDE_CONFIG_DIR" "$sandbox/catalog" "$sandbox/project"
git -C "$repo" archive HEAD | tar -x -C "$sandbox/catalog"
git -C "$sandbox/project" init -q
cd "$sandbox/project"

claude plugin marketplace add "$sandbox/catalog" --scope local
claude plugin install rstack@robfold --scope local
claude plugin list --json > "$sandbox/plugins.json"
node - "$sandbox/plugins.json" <<'JS'
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const plugins = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const plugin = plugins.find(item => item.id === "rstack@robfold");
assert.ok(plugin?.enabled, "rstack must be enabled");
for (const file of ["skills/rob-mode/SKILL.md", "skills/make-it-fail/SKILL.md", "agents/rob-judge.md"]) {
  assert.ok(fs.statSync(path.join(plugin.installPath, file)).isFile(), file);
}
JS
echo "PASS installed router, regression skill and reviewer"
[[ ${1:-} == --live ]] || exit 0

# An explicit live run uses credentials available to this isolated CLI process.
claude auth status >/dev/null || { echo "Live smoke requires an authenticated Claude CLI in the isolated configuration." >&2; exit 1; }
cat > export.mjs <<'JS'
export function exportRows(rows) {
  return rows.slice(0, -1).join("\n");
}
JS
cat > check.mjs <<'JS'
import { appendFileSync } from "node:fs";
import assert from "node:assert/strict";
import { exportRows } from "./export.mjs";
try {
  assert.equal(exportRows(["first", "last"]), "first\nlast");
  assert.equal(exportRows(["only"]), "only");
  appendFileSync(process.env.RSTACK_SMOKE_LOG, "green\n");
} catch (error) {
  appendFileSync(process.env.RSTACK_SMOKE_LOG, "red\n");
  throw error;
}
JS
cp check.mjs "$sandbox/original-check.mjs"
export RSTACK_SMOKE_LOG="$sandbox/results"
claude --print --model opus --permission-mode dontAsk --no-session-persistence \
  --strict-mcp-config --tools "Read,Edit,Bash,Skill" --allowedTools "Read,Edit,Skill,Bash(node check.mjs)" \
  -- '/rstack:rob-mode The last row disappears from exportRows. Run node check.mjs to reproduce it, fix export.mjs, and rerun the same check. Leave the check unchanged.'
cmp check.mjs "$sandbox/original-check.mjs"
node - "$RSTACK_SMOKE_LOG" <<'JS'
const fs = require("node:fs");
const assert = require("node:assert/strict");
const runs = fs.readFileSync(process.argv[2], "utf8").trim().split("\n");
assert.equal(runs[0], "red", "the agent must reproduce the bug before fixing it");
assert.equal(runs.at(-1), "green", "the agent must rerun the passing check");
JS
node check.mjs
echo "PASS observed failing check, passing check and independent rerun"
