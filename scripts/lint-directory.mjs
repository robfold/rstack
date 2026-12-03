// Check the files that the directory actually receives, including overlays.
import { readFileSync, statSync } from "node:fs";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { allowedFile, files, imageExtensions, root } from "./build-directory.mjs";

function looksLikeImage(bytes, extension) {
  if (extension === ".png") return bytes.subarray(0, 8).equals(Buffer.from("89504e470d0a1a0a", "hex"));
  if (extension === ".webp") return bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP";
  if (extension === ".gif") return ["GIF87a", "GIF89a"].includes(bytes.toString("ascii", 0, 6));
  return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
}

const rules = [
  ["environment access", /\b(?:process\s*\.\s*env|os\s*\.\s*(?:environ|getenv))\b|\$\{?[A-Z_][A-Z0-9_]*\b/],
  ["remote request", /\b(?:fetch\s*\(\s*|(?:curl|wget)\b[^\n]*?)['"`]?https?:\/\//i],
  ["download and execute", /\b(?:curl|wget)\b[^\n|]*\|\s*(?:sudo\s+)?(?:ba)?sh\b|\b(?:ba)?sh\s*<\s*\(/i],
  ["runtime skill command", /\$\{?(?:skill\b|[a-z][a-z0-9]*(?:-[a-z0-9]+)+)\b/],
];

export function lintDirectory(dir) {
  const errors = [];
  for (const path of files(dir)) {
    if (!allowedFile(path)) {
      errors.push(`${path}: unsupported file type`);
      continue;
    }
    const file = join(dir, path);
    if (statSync(file).mode & 0o111) errors.push(`${path}: executable file`);
    const bytes = readFileSync(file);
    const extension = extname(path).toLowerCase();
    if (imageExtensions.has(extension)) {
      if (!looksLikeImage(bytes, extension)) errors.push(`${path}: invalid image signature`);
      continue;
    }
    let text;
    try {
      text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    } catch {
      errors.push(`${path}: invalid UTF-8`);
      continue;
    }
    if (text.includes("\0") || text.startsWith("#!")) errors.push(`${path}: expected plain text`);
    const normalized = text.replace(/\\\r?\n/g, "");
    for (const [name, pattern] of rules) {
      if (pattern.test(normalized)) errors.push(`${path}: ${name}`);
    }
  }
  return errors;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const errors = lintDirectory(join(root, "dist/directory"));
  if (errors.length) {
    console.error(errors.join("\n"));
    process.exitCode = 1;
  } else console.log("Directory file and content checks passed.");
}
