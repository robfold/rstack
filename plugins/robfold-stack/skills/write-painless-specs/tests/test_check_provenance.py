import importlib.util
import tempfile
import unittest
from pathlib import Path


SKILL_ROOT = Path(__file__).resolve().parents[1]
MODULE_PATH = SKILL_ROOT / "scripts" / "check_provenance.py"
SPEC = importlib.util.spec_from_file_location("check_provenance", MODULE_PATH)
check_provenance = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(check_provenance)


class CheckProvenanceTest(unittest.TestCase):
    def test_current_skill_passes(self):
        self.assertEqual(check_provenance.validate(SKILL_ROOT), [])

    def test_unknown_source_tag_is_reported(self):
        with tempfile.TemporaryDirectory() as directory:
            root = self.make_fixture(Path(directory))
            convention = root / "references" / "convention.md"
            convention.write_text("Rule [J9]\n", encoding="utf-8")

            errors = check_provenance.validate(root)

            self.assertTrue(any("J9" in error for error in errors))

    def test_missing_official_url_is_reported(self):
        with tempfile.TemporaryDirectory() as directory:
            root = self.make_fixture(Path(directory))
            source_map = root / "references" / "source-map.md"
            source_map.write_text("### J1\n", encoding="utf-8")

            errors = check_provenance.validate(root)

            self.assertTrue(any("Part 1" in error for error in errors))

    def make_fixture(self, root):
        references = root / "references"
        references.mkdir()
        (root / "SKILL.md").write_text(
            "[source](references/source-map.md)\n"
            "[convention](references/convention.md)\n",
            encoding="utf-8",
        )
        (references / "source-map.md").write_text(
            "\n".join(check_provenance.REQUIRED_URLS.values())
            + "\n### J1\n### J2\n### J3\n### J4\n"
            + "\n".join(f"| {tag} | rule | source |" for tag in ("B1", "B2", "B3", "X1", "X2", "X3", "X4")),
            encoding="utf-8",
        )
        (references / "convention.md").write_text("Rule [J1, X2]\n", encoding="utf-8")
        return root


if __name__ == "__main__":
    unittest.main()
