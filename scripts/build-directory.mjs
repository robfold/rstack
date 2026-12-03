// Build the two local marketplace plugins from source plus reviewed text overlays.
import { chmodSync, copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, renameSync, rmSync } from "node:fs";
import { basename, dirname, extname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

export const root = fileURLToPath(new URL("../", import.meta.url));
const textExtensions = new Set([".md", ".txt", ".json", ".yaml", ".yml"]);
export const imageExtensions = new Set([".png", ".jpg", ".jpeg", ".gif", ".webp"]);

export function allowedFile(path) {
  const extension = extname(path).toLowerCase();
  return basename(path) === "LICENSE" || textExtensions.has(extension) || imageExtensions.has(extension);
}

export function* files(dir, prefix = "") {
  for (const entry of readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name, "en"))) {
    const path = join(prefix, entry.name);
    if (entry.isDirectory()) yield* files(join(dir, entry.name), path);
    else if (entry.isFile()) yield path;
    else throw new Error(`Expected regular file or directory: ${join(dir, entry.name)}`);
  }
}

function ships(path) {
  return allowedFile(path) && !path.split("/").some(part => part === "scripts" || part === "tests")
    && !/^skills\/[^/]+\/agents\/openai\.yaml$/.test(path);
}

export function buildDirectory(repo, out) {
  const catalog = JSON.parse(readFileSync(join(repo, ".claude-plugin/marketplace.json"), "utf8"));
  const local = catalog.plugins.filter(entry => typeof entry.source === "string");
  if (!local.length) throw new Error("Marketplace has no local plugins");
  let omitted = 0;
  for (const { name, source } of local) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name) || source !== `./plugins/${name}`) {
      throw new Error(`Local entry must match its plugin folder: ${name}`);
    }
    const plugin = join(repo, source);
    const overlays = join(repo, "directory-overlays", name);
    const manifest = JSON.parse(readFileSync(join(plugin, ".claude-plugin/plugin.json"), "utf8"));
    if (manifest.name !== name) throw new Error(`Manifest name mismatch: ${name}`);
    const selected = new Map();
    for (const path of files(plugin)) {
      if (ships(path)) selected.set(path, join(plugin, path));
      else omitted++;
    }
    if (!selected.has("LICENSE")) selected.set("LICENSE", join(repo, "LICENSE"));
    for (const path of files(overlays)) {
      if (!ships(path) || extname(path) !== ".md" || !existsSync(join(plugin, path))) {
        throw new Error(`Expected an overlay for an existing Markdown document: ${name}/${path}`);
      }
      selected.set(path, join(overlays, path));
    }
    for (const [path, input] of selected) {
      const target = join(out, name, path);
      mkdirSync(dirname(target), { recursive: true });
      copyFileSync(input, target);
      chmodSync(target, 0o644);
    }
  }
  return omitted;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const parent = join(root, "dist");
  mkdirSync(parent, { recursive: true });
  const staged = mkdtempSync(join(parent, ".directory-"));
  try {
    const omitted = buildDirectory(root, staged);
    const destination = join(parent, "directory");
    rmSync(destination, { recursive: true, force: true });
    renameSync(staged, destination);
    console.log(`Built ${relative(root, destination)}; omitted ${omitted} source files.`);
  } finally {
    rmSync(staged, { recursive: true, force: true });
  }
}
