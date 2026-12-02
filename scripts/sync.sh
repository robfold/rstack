#!/usr/bin/env bash
# Copy every skill listed in sources.json from its pinned commit into plugins/<plugin>/skills/.
# Idempotent: each vendored skill folder is replaced wholesale. Skills written in this
# repo (rob-mode) are never touched because they are not listed in sources.json.
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
cache="${RSTACK_CACHE:-$root/.cache/src}"
mkdir -p "$cache"

node -e '
const s = require(process.argv[1]).sources;
for (const x of s) console.log([x.repo, x.commit, x.skills.join(","), x.plugin, (x.root_files || []).join(",") || "-"].join(" "));
' "$root/sources.json" | while read -r repo commit skills plugin rootfiles; do
  dir="$cache/${repo#*/}"
  if [ ! -d "$dir/.git" ]; then
    git clone -q "https://github.com/$repo.git" "$dir"
  fi
  git -C "$dir" fetch -q origin "$commit" 2>/dev/null || git -C "$dir" fetch -q origin
  git -C "$dir" checkout -q --detach "$commit"
  IFS=, read -ra list <<<"$skills"
  for sk in "${list[@]}"; do
    src="$dir/skills/$sk"
    [ -f "$src/SKILL.md" ] || { echo "missing: $repo skills/$sk" >&2; exit 1; }
    rm -rf "$root/plugins/$plugin/skills/$sk"
    cp -R "$src" "$root/plugins/$plugin/skills/$sk"
    cp "$dir/LICENSE" "$root/plugins/$plugin/skills/$sk/LICENSE"  # keep each source notice
    # Build leftovers can carry the author's machine paths; never ship them.
    find "$root/plugins/$plugin/skills/$sk" \( -name __pycache__ -o -name '*.pyc' -o -name .DS_Store \) -prune -exec rm -rf {} +
    echo "synced $plugin/$sk  <- $repo@${commit:0:7}"
  done
  # Files a skill links to at its source repo root (../../X) land at the plugin root.
  if [ "$rootfiles" != "-" ]; then
    IFS=, read -ra rf <<<"$rootfiles"
    for f in "${rf[@]}"; do cp "$dir/$f" "$root/plugins/$plugin/$f"; echo "synced $plugin/$f  <- $repo@${commit:0:7}"; done
  fi
done

node "$root/scripts/filter-references.mjs"
