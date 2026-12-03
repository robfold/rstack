#!/usr/bin/env python3
"""Validate the local provenance contract for write-painless-specs."""

import argparse
import re
import sys
import urllib.request
from pathlib import Path


REQUIRED_URLS = {
    "Joel Part 1": "https://www.joelonsoftware.com/2000/10/02/painless-functional-specifications-part-1-why-bother/",
    "Joel Part 2": "https://www.joelonsoftware.com/2000/10/03/painless-functional-specifications-part-2-whats-a-spec/",
    "Joel Part 3": "https://www.joelonsoftware.com/2000/10/04/painless-functional-specifications-part-3-but-how/",
    "Joel Part 4": "https://www.joelonsoftware.com/2000/10/15/painless-functional-specifications-part-4-tips/",
    "Joel sample spec": "https://www.joelonsoftware.com/whattimeisit/",
    "Cucumber Example Mapping": "https://cucumber.io/docs/bdd/example-mapping/",
    "Cucumber BDD": "https://cucumber.io/docs/bdd/",
    "Cucumber better Gherkin": "https://cucumber.io/docs/bdd/better-gherkin/",
    "Cucumber Gherkin reference": "https://cucumber.io/docs/gherkin/reference/",
}

EXPECTED_TAGS = {
    "J1", "J2", "J3", "J4",
    "B1", "B2", "B3",
    "X1", "X2", "X3", "X4",
}


def validate(root: Path) -> list[str]:
    errors = []
    skill_path = root / "SKILL.md"
    source_path = root / "references" / "source-map.md"
    convention_path = root / "references" / "convention.md"

    for path in (skill_path, source_path, convention_path):
        if not path.is_file():
            errors.append(f"Missing required file: {path.relative_to(root)}")
    if errors:
        return errors

    skill = skill_path.read_text(encoding="utf-8")
    source = source_path.read_text(encoding="utf-8")
    convention = convention_path.read_text(encoding="utf-8")

    source_position = skill.find("references/source-map.md")
    convention_position = skill.find("references/convention.md")
    if source_position < 0 or convention_position < 0 or source_position > convention_position:
        errors.append("SKILL.md must require source-map.md before convention.md")

    for label, url in REQUIRED_URLS.items():
        if url not in source:
            errors.append(f"Missing official URL for {label}: {url}")

    declared = set(re.findall(r"^###\s+([JBX]\d)\b", source, re.MULTILINE))
    declared.update(re.findall(r"^\|\s*([JBX]\d)\s*\|", source, re.MULTILINE))
    missing_tags = EXPECTED_TAGS - declared
    if missing_tags:
        errors.append(f"Missing source tag definitions: {', '.join(sorted(missing_tags))}")

    used = set()
    for group in re.findall(r"\[((?:[JBX]\d)(?:,\s*[JBX]\d)*)\]", convention):
        used.update(part.strip() for part in group.split(","))
    unknown = used - declared
    if unknown:
        errors.append(f"Convention uses undefined source tags: {', '.join(sorted(unknown))}")

    return errors


def check_links() -> list[str]:
    errors = []
    for label, url in REQUIRED_URLS.items():
        request = urllib.request.Request(url, headers={"User-Agent": "write-painless-specs provenance check"})
        try:
            with urllib.request.urlopen(request, timeout=15) as response:
                if response.status >= 400:
                    errors.append(f"{label} returned HTTP {response.status}: {url}")
        except Exception as error:
            errors.append(f"{label} could not be verified: {error}")
    return errors


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parents[1])
    parser.add_argument("--check-links", action="store_true")
    args = parser.parse_args()

    errors = validate(args.root)
    if args.check_links:
        errors.extend(check_links())

    if errors:
        for error in errors:
            print(f"ERROR: {error}")
        return 1

    print("OK: provenance contract is consistent")
    return 0


if __name__ == "__main__":
    sys.exit(main())
