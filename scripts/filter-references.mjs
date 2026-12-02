// Keep links to the pinned repositories and other public companion projects.
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";

const root = new URL("../", import.meta.url);
const { sources, linked } = JSON.parse(readFileSync(new URL("sources.json", root), "utf8"));
const publicRepos = new Set([...sources, ...linked].map(({ repo }) => repo.toLowerCase()));
publicRepos.add("robfold/decision-questionnaire");

for (const source of sources) {
  for (const skill of source.skills) {
    const dir = new URL(`plugins/${source.plugin}/skills/${skill}/`, root);
    const refs = new URL("references/", dir);
    if (existsSync(refs)) {
      for (const name of readdirSync(refs).filter((name) => /^sources.*\.md$/.test(name))) {
        const path = new URL(name, refs);
        const before = readFileSync(path, "utf8");
        const after = before.split("\n").filter((line) => {
          const links = line.matchAll(/github\.com\/(robfold\/[\w.-]+)/gi);
          return Array.from(links).every(([, repo]) => publicRepos.has(repo.toLowerCase()));
        }).join("\n");
        if (before !== after) writeFileSync(path, after);
      }
    }
    // Keep the skill name when an instruction also gives its unavailable repo.
    for (const name of readdirSync(dir).filter((name) => /^SKILL(?:\.ko)?\.md$/.test(name))) {
      const path = new URL(name, dir);
      const before = readFileSync(path, "utf8");
      const after = before
        .replace(/(`\$[\w-]+`) from (robfold\/[\w-]+)/gi, (text, skillName, repo) =>
          publicRepos.has(repo.toLowerCase()) ? text : skillName)
        .replace(/(robfold\/[\w-]+)의 (`\$[\w-]+`)/gi, (text, repo, skillName) =>
          publicRepos.has(repo.toLowerCase()) ? text : skillName);
      if (before !== after) writeFileSync(path, after);
    }
  }
}
