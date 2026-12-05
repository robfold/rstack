import { parseDocument } from "yaml";

export function readFrontmatter(markdown) {
  const match = /^(?:\uFEFF)?---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(markdown);
  if (!match) throw new Error("missing YAML frontmatter");

  const document = parseDocument(match[1], { strict: true, uniqueKeys: true });
  if (document.errors.length) throw document.errors[0];
  const fields = document.toJS();
  for (const key of ["name", "description"]) {
    if (typeof fields?.[key] !== "string" || !fields[key].trim()) {
      throw new Error(`frontmatter ${key} must be a nonempty string`);
    }
  }
  return fields;
}
