"""Copies the documentation of FugaxML into docs/ and writes mkdocs.yml.

    python sync.py [path to the fugaxml repository, default ../ruststreams]

The documentation is written in the fugaxml repository, next to the code;
this site is a copy. Run this after the documentation changes, then commit.
Links between copied pages stay inside the site; links to anything else in
the repository (scripts, result files) point to GitHub.
"""
import os
import re
import shutil
import sys

SOURCE = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else "../ruststreams")
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "docs")
GITHUB = "https://github.com/joseEnrique/fugaxml"

# page in the site -> file in the repository
pages = {"index.md": "README.md"}
for folder, _, files in os.walk(os.path.join(SOURCE, "docs")):
    for name in files:
        if name.endswith(".md"):
            path = os.path.relpath(os.path.join(folder, name), SOURCE)
            page = os.path.relpath(path, "docs")
            # MkDocs serves a folder's README.md as its index page.
            pages[page] = path
by_source = {source: page for page, source in pages.items()}


def rewrite(text: str, page: str, source: str) -> str:
    def link(match):
        target, anchor = match.group(2), match.group(3) or ""
        if target.startswith(GITHUB + "/blob/main/"):
            inside = target[len(GITHUB + "/blob/main/"):]
        elif re.match(r"[a-z]+:", target) or not target:
            return match.group(0)
        else:
            inside = os.path.normpath(os.path.join(os.path.dirname(source), target))
        if inside in by_source:
            target = os.path.relpath(by_source[inside], os.path.dirname(page) or ".")
        else:
            kind = "tree" if os.path.isdir(os.path.join(SOURCE, inside)) else "blob"
            target = f"{GITHUB}/{kind}/main/{inside}"
        return f"{match.group(1)}({target}{anchor})"

    return re.sub(r"(\[[^\]\n]*\])\(([^)#\s]*)(#[^)\s]*)?\)", link, text)


def title(path: str) -> str:
    for line in open(path, encoding="utf-8"):
        if line.startswith("# "):
            return line[2:].strip()
    return os.path.basename(path)


shutil.rmtree(OUT, ignore_errors=True)
for page, source in pages.items():
    target = os.path.join(OUT, page)
    os.makedirs(os.path.dirname(target), exist_ok=True)
    text = open(os.path.join(SOURCE, source), encoding="utf-8").read()
    open(target, "w", encoding="utf-8").write(rewrite(text, page, source))
os.makedirs(os.path.join(OUT, "assets"))
for asset in ("icon.svg", "logo.svg", "logo-dark.svg"):
    shutil.copy(os.path.join(SOURCE, "docs", "assets", asset), os.path.join(OUT, "assets", asset))

dated = sorted((p for p in pages if re.fullmatch(r"reports/\d{4}-\d\d-\d\d-[^/]+\.md", p)), reverse=True)
quote = lambda s: '"' + s.replace("\\", "\\\\").replace('"', '\\"') + '"'
reports = "".join(f"      - {quote(title(os.path.join(OUT, p)) + ' (' + p[8:18] + ')')}: {p}\n" for p in dated)
open(os.path.join(HERE, "mkdocs.yml"), "w", encoding="utf-8").write(f"""# Written by sync.py; edit it there.
site_name: FugaxML
site_description: Online machine learning with a Rust core and a Python API
repo_url: {GITHUB}
repo_name: fugaxml
edit_uri: ""
theme:
  name: material
  logo: assets/icon.svg
  favicon: assets/icon.svg
  palette:
    - media: "(prefers-color-scheme: light)"
      scheme: default
      toggle: {{icon: material/weather-night, name: Dark mode}}
    - media: "(prefers-color-scheme: dark)"
      scheme: slate
      toggle: {{icon: material/weather-sunny, name: Light mode}}
  features: [navigation.sections, navigation.top, content.code.copy, search.highlight]
markdown_extensions:
  - tables
  - admonition
  - md_in_html
  - toc: {{permalink: true}}
  - pymdownx.highlight
  - pymdownx.superfences
validation:
  nav: {{omitted_files: ignore}}
nav:
  - Home: index.md
  - Foundation models:
      - Guide: foundation.md
      - Using your own model: foundation-custom-models.md
  - Reports:
      - Overview: reports/README.md
{reports}  - Design decisions: DECISIONS.md
""")
print(f"{len(pages)} pages, {len(dated)} dated reports")
