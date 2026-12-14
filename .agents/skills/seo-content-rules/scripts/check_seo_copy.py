#!/usr/bin/env python3
"""
Automated linter for the seo-content-rules skill (configured for TheNexTools).

Checks Markdown/MDX files against editorial, heading, formatting, metadata,
link, image alt-text, and banned-language rules.

Usage:
    python3 .agents/skills/seo-content-rules/scripts/check_seo_copy.py <path> [<path> ...]
    python3 .agents/skills/seo-content-rules/scripts/check_seo_copy.py apps/website/public/llms.txt
    python3 .agents/skills/seo-content-rules/scripts/check_seo_copy.py --strict apps/website/public/
"""

from __future__ import annotations

import argparse
import datetime
import re
import sys
from dataclasses import dataclass
from pathlib import Path

BANNED_WORDS = [
    r"\bleverage[sd]?\b",
    r"\bleveraging\b",
    r"\butiliz(e[sd]?|ing|ation)\b",
    r"\brobust(ness|ly)?\b",
    r"\bcutting[- ]edge\b",
    r"\bdelv(e[sd]?|ing)\b",
    r"\bfoster(s|ed|ing)?\b",
    r"\bvibrant(ly)?\b",
    r"\bseamless(ly)?\b",
    r"\bgame[- ]changer\b",
    r"\bstreamline[sd]?\b",
    r"\bbest[- ]in[- ]class\b",
]

BANNED_PHRASES = [
    "in today's digital landscape",
    "in the ever-evolving world of",
    "but here's the thing",
    "the reality is",
    "at the end of the day",
    "in conclusion",
]

GENERIC_ANCHORS = {
    "click here",
    "here",
    "read more",
    "learn more",
    "more info",
    "this link",
    "link",
    "website",
}

BAD_ALT_PREFIXES = (
    "image of ",
    "picture of ",
    "photo of ",
    "photograph of ",
    "graphic of ",
    "illustration of ",
)

ALLOWED_PROPER_WORDS = {
    "SEO", "GEO", "PDF", "PDFs", "HTML", "CSS", "URL", "URLs", "API", "AI",
    "FAQ", "FAQs", "TheNexTools", "NexData", "NexPDF", "NexImage", "NexCompress",
    "NexConvert", "NexRedact", "NexStrip", "WebAssembly", "Wasm", "Tesseract",
    "EXIF", "JPEG", "JPG", "PNG", "WebP", "ZIP", "AES", "OCR", "GPS", "PWA",
    "Canvas", "IndexedDB", "WebMCP", "APFS", "HFS", "NTFS", "FAT32", "exFAT",
    "ext4", "BitLocker", "FileVault", "TRIM", "SSD", "SSDs", "HDD", "HDDs",
    "NVMe", "RAW", "macOS", "Windows", "Linux", "Apple", "Silicon",
    "English", "Oxford", "Google", "H1", "H2", "H3", "H4", "H5", "H6",
    "Cs", "6", "MCP", "Model", "Context", "Protocol", "GDPR", "FAQPage",
}


@dataclass
class Issue:
    severity: str  # ERROR or WARN
    line: int
    rule: str
    message: str


def split_frontmatter(text: str) -> tuple[dict[str, str], str, int]:
    """Return (frontmatter_dict, body_text, body_start_line_1based)."""
    if not text.startswith("---\n") and not text.startswith("---\r\n"):
        return {}, text, 1

    lines = text.splitlines()
    end_idx = None
    for idx in range(1, len(lines)):
        if lines[idx].strip() == "---":
            end_idx = idx
            break
    if end_idx is None:
        return {}, text, 1

    fm_lines = lines[1:end_idx]
    fm: dict[str, str] = {}
    current_key: str | None = None
    for raw in fm_lines:
        m = re.match(r"^([A-Za-z0-9_-]+):\s*(.*)$", raw)
        if m:
            current_key = m.group(1)
            val = m.group(2).strip()
            if (val.startswith('"') and val.endswith('"')) or (
                val.startswith("'") and val.endswith("'")
            ):
                val = val[1:-1]
            fm[current_key] = val
        elif current_key and raw.startswith(("  ", "\t")):
            extra = raw.strip()
            if extra and extra != ">-":
                fm[current_key] = (fm[current_key] + " " + extra).strip()

    body = "\n".join(lines[end_idx + 1 :])
    return fm, body, end_idx + 2


def strip_inline_code(line: str) -> str:
    return re.sub(r"`[^`]*`", "", line)


def first_prose_paragraph(body: str) -> str:
    in_code = False
    para: list[str] = []
    for line in body.splitlines():
        stripped = line.strip()
        if stripped.startswith("```"):
            in_code = not in_code
            continue
        if in_code:
            continue
        if not stripped:
            if para:
                break
            continue
        if stripped.startswith(("#", "-", "*", ">", "|", "<", "!")) or re.match(
            r"^\d+\.\s", stripped
        ):
            if para:
                break
            continue
        para.append(stripped)
    return " ".join(para)


def is_likely_mixed_case_heading(heading_text: str) -> bool:
    """Flag headings that look like Title Case rather than sentence case."""
    cleaned = re.sub(r"`[^`]*`", "", heading_text)
    cleaned = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", cleaned)
    tokens = re.findall(r"[A-Za-z][A-Za-z0-9'-]*", cleaned)
    if len(tokens) < 4:
        return False
    suspicious = 0
    checked = 0
    small_words = {"and", "or", "for", "of", "in", "on", "to", "with", "the", "a", "an", "by", "at", "from"}
    for tok in tokens[1:]:
        if tok in ALLOWED_PROPER_WORDS or tok.isupper():
            continue
        if tok.lower() in small_words:
            continue
        checked += 1
        if tok[0].isupper() and any(ch.islower() for ch in tok[1:]):
            suspicious += 1
    return checked >= 3 and suspicious >= max(2, int(checked * 0.6))


def check_file(path: Path, own_domain: str = "thenextools.com") -> list[Issue]:
    text = path.read_text(encoding="utf-8")
    fm, body, body_start = split_frontmatter(text)
    issues: list[Issue] = []

    if fm:
        title = fm.get("title", "").strip()
        desc = fm.get("description", "").strip()
        if "title" in fm and not title:
            issues.append(Issue("ERROR", 1, "metadata-title", "Frontmatter title is empty."))
        elif title:
            if title.endswith((".", ":")):
                issues.append(
                    Issue("ERROR", 1, "heading-punctuation", f"H1 title ends with '{title[-1]}': '{title}'.")
                )
            if is_likely_mixed_case_heading(title):
                issues.append(
                    Issue(
                        "WARN",
                        1,
                        "heading-sentence-case",
                        f"H1 title may use Title Case instead of sentence case: '{title}'.",
                    )
                )
        if "description" in fm:
            desc_len = len(desc)
            if desc_len < 100 or desc_len > 155:
                issues.append(
                    Issue(
                        "WARN",
                        1,
                        "metadata-description-length",
                        f"Meta description is {desc_len} chars (target: 100-155 characters).",
                    )
                )
            intro = first_prose_paragraph(body)
            if desc and intro and desc.lower() in intro.lower():
                issues.append(
                    Issue(
                        "WARN",
                        1,
                        "metadata-description-duplicate",
                        "Meta description appears to repeat the opening paragraph verbatim.",
                    )
                )

    lines = body.splitlines()
    in_code = False
    h1_count = 1 if fm.get("title") else 0
    prev_heading_level = 1 if fm.get("title") else 0

    list_blocks: list[tuple[int, int, str]] = []
    in_list = False
    list_start = 0
    list_count = 0
    list_prev_line = ""
    last_nonempty_line = ""

    current_year = datetime.date.today().year
    old_stat_cutoff = current_year - 2

    for idx, raw_line in enumerate(lines):
        lineno = body_start + idx
        stripped = raw_line.strip()

        if stripped.startswith("```"):
            in_code = not in_code
            continue
        if in_code:
            continue

        is_list_item = bool(re.match(r"^\s*(?:[-*+]|\d+\.)\s+\S", raw_line))
        if is_list_item:
            if not in_list:
                in_list = True
                list_start = lineno
                list_count = 1
                list_prev_line = last_nonempty_line
            else:
                list_count += 1
        else:
            if in_list and stripped == "":
                list_blocks.append((list_start, list_count, list_prev_line))
                in_list = False
                list_count = 0
            elif in_list and not raw_line.startswith(("  ", "\t")):
                list_blocks.append((list_start, list_count, list_prev_line))
                in_list = False
                list_count = 0

        if stripped and not is_list_item:
            last_nonempty_line = stripped

        headings_on_line: list[tuple[int, str]] = []
        hm = re.match(r"^(#{1,6})\s+(.+?)\s*$", raw_line)
        if hm:
            headings_on_line.append((len(hm.group(1)), hm.group(2).strip()))
        for h_lvl, h_inner in re.findall(r"<h([1-6])\b[^>]*>(.*?)</h\1>", raw_line, flags=re.IGNORECASE):
            clean_inner = re.sub(r"<[^>]+>", "", h_inner).strip()
            if clean_inner:
                headings_on_line.append((int(h_lvl), clean_inner))

        for level, htext in headings_on_line:
            if level == 1:
                h1_count += 1
                if h1_count > 1:
                    issues.append(
                        Issue(
                            "ERROR",
                            lineno,
                            "heading-single-h1",
                            "More than 1 H1 on the page.",
                        )
                    )
            if level >= 5:
                issues.append(
                    Issue(
                        "ERROR",
                        lineno,
                        "heading-no-h5-plus",
                        f"Avoid H{level} headings; stay within H1-H4.",
                    )
                )
            if prev_heading_level and level > prev_heading_level + 1:
                issues.append(
                    Issue(
                        "ERROR",
                        lineno,
                        "heading-hierarchy",
                        f"Skipped heading level from H{prev_heading_level} to H{level}: '{htext}'.",
                    )
                )
            if htext.endswith((".", ":")):
                issues.append(
                    Issue(
                        "ERROR",
                        lineno,
                        "heading-punctuation",
                        f"Heading ends with '{htext[-1]}': '{htext}'.",
                    )
                )
            if is_likely_mixed_case_heading(htext):
                issues.append(
                    Issue(
                        "WARN",
                        lineno,
                        "heading-sentence-case",
                        f"Heading may use Title Case instead of sentence case: '{htext}'.",
                    )
                )
            prev_heading_level = level

        prose_line = strip_inline_code(raw_line)

        if "—" in prose_line or "&mdash;" in prose_line or "&#8212;" in prose_line:
            issues.append(
                Issue(
                    "ERROR",
                    lineno,
                    "no-em-dash",
                    "Em dash is banned; use commas, parentheses, colons, hyphens, or separate sentences.",
                )
            )

        for pat in BANNED_WORDS:
            m = re.search(pat, prose_line, flags=re.IGNORECASE)
            if m:
                issues.append(
                    Issue(
                        "ERROR",
                        lineno,
                        "banned-word",
                        f"Avoid corporate/AI word '{m.group(0)}'.",
                    )
                )

        lower_line = prose_line.lower()
        for phrase in BANNED_PHRASES:
            if phrase in lower_line:
                issues.append(
                    Issue(
                        "ERROR",
                        lineno,
                        "banned-phrase",
                        f"Avoid filler phrase '{phrase}'.",
                    )
                )

        if (
            not stripped.startswith(("|", "<tr", "<td", "<th", "<li", "<h1", "<h2", "<h3", "<h4", "<h5", "<h6", "#"))
            and not is_list_item
        ):
            bold_spans = re.findall(r"\*\*[^*]+\*\*", prose_line) + re.findall(
                r"<(?:strong|b)\b[^>]*>.*?</(?:strong|b)>", prose_line, flags=re.IGNORECASE
            )
            if bold_spans:
                issues.append(
                    Issue(
                        "ERROR",
                        lineno,
                        "no-bold-in-paragraph",
                        f"Found {len(bold_spans)} bold span(s) in a paragraph; strictly no bolds in paragraphs.",
                    )
                )

        for alt, _src in re.findall(r"!\[([^\]]*)\]\(([^)]+)\)", raw_line):
            alt_clean = alt.strip()
            if not alt_clean:
                issues.append(Issue("ERROR", lineno, "image-alt-empty", "Image has empty alt text."))
            elif alt_clean.lower().startswith(BAD_ALT_PREFIXES):
                issues.append(
                    Issue(
                        "ERROR",
                        lineno,
                        "image-alt-prefix",
                        f"Alt text should not start with 'image of'/'picture of': '{alt_clean}'.",
                    )
                )

        for alt in re.findall(r'<img\b[^>]*\balt=["\']([^"\']*)["\']', raw_line, flags=re.IGNORECASE):
            alt_clean = alt.strip()
            if not alt_clean:
                issues.append(Issue("ERROR", lineno, "image-alt-empty", "HTML <img> has empty alt text."))
            elif alt_clean.lower().startswith(BAD_ALT_PREFIXES):
                issues.append(
                    Issue(
                        "ERROR",
                        lineno,
                        "image-alt-prefix",
                        f"HTML <img> alt text should not start with 'image of'/'picture of': '{alt_clean}'.",
                    )
                )

        for anchor, href in re.findall(r"(?<!!)\[([^\]]+)\]\(([^)]+)\)", raw_line):
            anchor_norm = re.sub(r"\s+", " ", anchor.strip().lower())
            if anchor_norm in GENERIC_ANCHORS:
                issues.append(
                    Issue(
                        "ERROR",
                        lineno,
                        "link-generic-anchor",
                        f"Use descriptive anchor text instead of '{anchor}'.",
                    )
                )
            if href.startswith(("http://", "https://")) and own_domain not in href:
                issues.append(
                    Issue(
                        "WARN",
                        lineno,
                        "external-link-nofollow",
                        f"External Markdown link to {href} should use rel=\"nofollow\".",
                    )
                )

        for tag, inner in re.findall(r"(<a\b[^>]*>)(.*?)</a>", raw_line, flags=re.IGNORECASE):
            anchor_text = re.sub(r"<[^>]+>", "", inner).strip()
            anchor_norm = re.sub(r"\s+", " ", anchor_text.lower())
            if anchor_norm in GENERIC_ANCHORS:
                issues.append(
                    Issue(
                        "ERROR",
                        lineno,
                        "link-generic-anchor",
                        f"Use descriptive anchor text instead of '{anchor_text}'.",
                    )
                )

        for tag in re.findall(r"<a\b[^>]*>", raw_line, flags=re.IGNORECASE):
            href_m = re.search(r'href=["\'](https?://[^"\']+)["\']', tag, flags=re.IGNORECASE)
            if href_m and own_domain not in href_m.group(1):
                if "nofollow" not in tag.lower():
                    issues.append(
                        Issue(
                            "ERROR",
                            lineno,
                            "external-link-nofollow",
                            f"Third-party link missing rel=\"nofollow\": {href_m.group(1)}",
                        )
                    )

        if re.search(r"(\d+%|\bmarket\b|\bsurvey\b|\breport\b|\bstatistic)", prose_line, re.IGNORECASE):
            for ym in re.findall(r"(?<![₹$,\d])(20\d{2})\b", prose_line):
                yr = int(ym)
                if 2000 <= yr < old_stat_cutoff:
                    issues.append(
                        Issue(
                            "WARN",
                            lineno,
                            "stat-recency",
                            f"Possible stat/market data from {yr}.",
                        )
                    )

    if in_list:
        list_blocks.append((list_start, list_count, list_prev_line))

    for start_line, count, prev_line in list_blocks:
        if count == 1:
            issues.append(
                Issue(
                    "ERROR",
                    start_line,
                    "list-no-single-item",
                    "Do not create a 1-item list; integrate it into prose or add parallel items.",
                )
            )
        prev_clean = re.sub(r"<[^>]+>", "", prev_line).strip()
        if prev_clean and not prev_line.startswith("#") and not prev_clean.endswith(":"):
            issues.append(
                Issue(
                    "WARN",
                    start_line,
                    "list-colon-leadin",
                    f"Introduce every list with a sentence ending in a colon (previous line: '{prev_line[:60]}').",
                )
            )

    if h1_count == 0:
        issues.append(Issue("ERROR", 1, "heading-missing-h1", "Page has no H1 heading or frontmatter title."))

    return issues


def collect_files(paths: list[str]) -> list[Path]:
    result: list[Path] = []
    for raw in paths:
        p = Path(raw)
        if p.is_dir():
            result.extend(sorted(p.rglob("*.md")))
            result.extend(sorted(p.rglob("*.mdx")))
        elif p.is_file():
            result.append(p)
    return result


def main() -> int:
    parser = argparse.ArgumentParser(description="Lint Markdown/MDX files against seo-content-rules.")
    parser.add_argument("paths", nargs="+", help="Files or directories to check.")
    parser.add_argument(
        "--domain",
        default="thenextools.com",
        help="Own domain exempt from third-party nofollow checks (default: thenextools.com).",
    )
    parser.add_argument(
        "--strict",
        action="store_true",
        help="Exit non-zero on WARN as well as ERROR.",
    )
    args = parser.parse_args()

    files = collect_files(args.paths)
    if not files:
        print("No Markdown files found.", file=sys.stderr)
        return 1

    total_errors = 0
    total_warns = 0

    for fp in files:
        issues = check_file(fp, own_domain=args.domain)
        if not issues:
            continue
        print(f"\n{fp}")
        for iss in issues:
            if iss.severity == "ERROR":
                total_errors += 1
            else:
                total_warns += 1
            print(f"  L{iss.line:<4} [{iss.severity:<5}] ({iss.rule}) {iss.message}")

    print(f"\nChecked {len(files)} file(s): {total_errors} error(s), {total_warns} warning(s).")
    if total_errors > 0 or (args.strict and total_warns > 0):
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
