// Fails when the plugin tree is inconsistent. Run: node scripts/check.mjs
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname, resolve } from "node:path";

const root = resolve(dirname(new URL(import.meta.url).pathname), "..");
const errors = [];
const sources = JSON.parse(readFileSync(join(root, "sources.json"), "utf8")).sources;
const own = { "robfold-stack": ["rob-mode"], "robfold-writing-ko": [] };
const allSkills = [];

for (const plugin of Object.keys(own)) {
const skillsDir = join(root, "plugins", plugin, "skills");
const vendored = new Set(sources.filter((s) => s.plugin === plugin).flatMap((s) => s.skills));
const skills = readdirSync(skillsDir, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
allSkills.push(...skills);
for (const name of skills) {
  const file = join(skillsDir, name, "SKILL.md");
  if (!existsSync(file)) { errors.push(`${name}: no SKILL.md`); continue; }
  const text = readFileSync(file, "utf8");
  const fm = text.match(/^---\n([\s\S]*?)\n---/);
  if (!fm) { errors.push(`${name}: no frontmatter`); continue; }
  const n = fm[1].match(/^name:\s*(.+)$/m)?.[1].trim();
  if (n !== name) errors.push(`${name}: frontmatter name is "${n}"`);
  if (!/^description:\s*\S/m.test(fm[1])) errors.push(`${name}: no description`);
  if (!vendored.has(name) && !own[plugin].includes(name)) errors.push(`${name}: not in sources.json and not an rstack skill`);
  if (vendored.has(name) && !existsSync(join(skillsDir, name, "LICENSE"))) errors.push(`${name}: source LICENSE missing`);
  for (const [, link] of text.matchAll(/\]\((\.{1,2}\/[^)#\s]+)/g)) {
    if (!existsSync(resolve(dirname(file), link))) errors.push(`${name}: broken link ${link}`);
  }
}
for (const v of vendored) if (!skills.includes(v)) errors.push(`${plugin}/${v}: listed in sources.json but not synced`);
if (plugin !== "robfold-stack") continue;

// Every skill the router names in bold must exist, and every bundled skill must be routed.
const router = readFileSync(join(skillsDir, "rob-mode/SKILL.md"), "utf8");
const named = new Set([...router.matchAll(/\*\*([a-z0-9-]+)\*\*/g)].map((m) => m[1]).filter((n) => n.includes("-") || skills.includes(n)));
for (const n of named) if (!skills.includes(n)) errors.push(`rob-mode routes to missing skill ${n}`);
for (const s of skills) if (s !== "rob-mode" && !named.has(s)) errors.push(`rob-mode never routes to ${s}`);
}
const dup = allSkills.filter((n, i) => allSkills.indexOf(n) !== i);
if (dup.length) errors.push(`skill name used twice: ${dup.join(", ")}`);
const market = JSON.parse(readFileSync(join(root, ".claude-plugin/marketplace.json"), "utf8"));
for (const l of JSON.parse(readFileSync(join(root, "sources.json"), "utf8")).linked ?? []) {
  const e = market.plugins.find((p) => p.source?.repo === l.repo);
  if (!e || e.source.sha !== l.commit) errors.push(`marketplace pin for ${l.repo} does not match sources.json`);
}

for (const a of readdirSync(join(root, "plugins/robfold-stack/agents"))) {
  const t = readFileSync(join(root, "plugins/robfold-stack/agents", a), "utf8");
  if (!/^name:\s*\S/m.test(t) || !/^description:\s*\S/m.test(t)) errors.push(`agent ${a}: name or description missing`);
  if (!/^model:\s*opus$/m.test(t)) errors.push(`agent ${a}: model is not opus`);
}

// Nothing that names the machine it was built on: build leftovers, or absolute home and temp paths
// in any file, text or binary. Walks the disk, so files git ignores are caught too.
const machinePath = /\/(Users|home)\/[A-Za-z0-9._-]+\/|\/private\/(tmp|var)\/|[A-Za-z]:\\Users\\/;
const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  e.name === ".git" || e.name === ".cache" ? [] : e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]);
for (const abs of walk(root)) {
  const f = abs.slice(root.length + 1);
  if (/(^|\/)(__pycache__|\.DS_Store)(\/|$)|\.pyc$/.test(f)) { errors.push(`build leftover: ${f}`); continue; }
  const m = readFileSync(abs).toString("latin1").match(machinePath);
  if (m) errors.push(`machine path in ${f}: ${m[0]}`);
}

if (errors.length) { console.error(errors.join("\n")); console.error(`FAIL ${errors.length}`); process.exit(1); }
console.log(`OK ${allSkills.length} skills, ${readdirSync(join(root, "plugins/robfold-stack/agents")).length} agents`);
