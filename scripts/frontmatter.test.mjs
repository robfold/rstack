import assert from "node:assert/strict";
import test from "node:test";
import { readFrontmatter } from "./frontmatter.mjs";

function skill(description) {
  return `---\nname: demo\n${description}\n---\n# Demo\n`;
}

test("quoted and folded descriptions survive YAML decoding and CRLF", () => {
  assert.equal(readFrontmatter(skill('description: "use when: reviewing"')).description, "use when: reviewing");
  const folded = skill("description: >-\n  review a\n  pull request").replaceAll("\n", "\r\n");
  assert.equal(readFrontmatter(folded).description, "review a pull request");
});

test("invalid YAML, duplicate keys and non-string metadata fail", () => {
  for (const field of ["description: use when: reviewing", "description: ok\ndescription: again", "description: []", "description: '   '", "description: ok\nname: other"]) {
    assert.throws(() => readFrontmatter(skill(field)), field);
  }
});
