"""Builds docs/ and mkdocs.yml from the documentation of FugaxML.

    python sync.py [path to the fugaxml repository, default ../ruststreams]

The documentation is written in the fugaxml repository, next to the code;
this site is a copy arranged for reading. Run this after the documentation
changes, then commit. What it does:

- the README is cut at its `##` sections into the pages of SECTIONS below;
- the guides and the design decisions are copied as they are;
- every dated report is copied, and one page lists them all (reports are
  not in the menu);
- links between copied pages stay inside the site, links to anything else
  in the repository (scripts, result files) point to GitHub.
"""
import os
import re
import shutil
import sys

SOURCE = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else "../ruststreams")
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "docs")
GITHUB = "https://github.com/joseEnrique/fugaxml"

# page -> (title, the README sections it is made of). A README section that
# is in no page is left out of the site ("Foundation models" is a summary of
# its guide).
SECTIONS = {
    "index.md": (None, ["", "Installation"]),
    "quick-start.md": ("Quick start", ["Quick start"]),
    "included.md": ("What's included", ["What's included"]),
    "python.md": ("Python usage", ["More Python usage", "Usage with NumPy arrays"]),
    "rust.md": ("Rust usage", ["Usage from Rust"]),
    "building.md": ("Building from source", ["Building from source", "Commands", "Structure"]),
    "benchmarks.md": ("Benchmarks", ["Results"]),
    "about.md": ("Acknowledgements and licence", ["Acknowledgements", "License"]),
}
COPIED = {"foundation.md": "docs/foundation.md", "foundation-custom-models.md": "docs/foundation-custom-models.md",
          "foundation-tabular.md": "docs/foundation-tabular.md",
          "decisions.md": "docs/DECISIONS.md"}
NAV = """nav:
  - Home: index.md
  - Getting started:
      - Quick start: quick-start.md
      - What's included: included.md
  - User guide:
      - Python usage: python.md
      - Rust usage: rust.md
      - Building from source: building.md
  - Foundation models:
      - Guide: foundation.md
      - Using your own model: foundation-custom-models.md
      - Tabular models: foundation-tabular.md
  - Benchmarks: benchmarks.md
  - Project:
      - Design decisions: decisions.md
      - Reports: reports/index.md
      - Acknowledgements and licence: about.md
"""
NEXT = """
## Where to go next

| If you want to | Read |
|---|---|
| Train and evaluate a first model | [Quick start](quick-start.md) |
| See which algorithms exist | [What's included](included.md) |
| Use it from Python or NumPy | [Python usage](python.md) |
| Use it from Rust | [Rust usage](rust.md) |
| Use a pretrained model on a stream | [Foundation models](foundation.md) |
| Plug in a pretrained model of your own | [Using your own model](foundation-custom-models.md) |
| Use TabPFN or TabICL on a stream | [Tabular models](foundation-tabular.md) |
| Know how fast it is | [Benchmarks](benchmarks.md) |
| Know why it is built this way | [Design decisions](decisions.md) |
"""


def read(path):
    return open(os.path.join(SOURCE, path), encoding="utf-8").read()


def lines_outside_code(text):
    """(line, is it outside a fenced code block) for each line."""
    fenced = False
    for line in text.split("\n"):
        if line.lstrip().startswith("```"):
            fenced = not fenced
            yield line, False
        else:
            yield line, not fenced


def slug(heading):
    return re.sub(r"\s+", "-", re.sub(r"[^\w\s-]", "", heading.lower()).strip())


def title(text, fallback):
    for line, outside in lines_outside_code(text):
        if outside and line.startswith("# "):
            return line[2:].strip()
    return fallback


# -- the README, by section ------------------------------------------------------------
parts, name = {"": []}, ""
for line, outside in lines_outside_code(read("README.md")):
    if outside and line.startswith("## "):
        name = line[3:].strip()
        parts[name] = []
    else:
        # One level up: a section becomes a page (or a part of one).
        parts[name].append(line[1:] if outside and line.startswith("###") else line)

pages, sources = {}, {}  # page -> text; page -> its file in the repository
for page, (heading, names) in SECTIONS.items():
    chunks = []
    for i, n in enumerate(names):
        body = "\n".join(parts.pop(n)).strip("\n")
        # The first section gives the page its title; the others keep theirs one level down.
        chunks.append(body if not n or (heading and i == 0) else f"## {n}\n\n{body}")
    pages[page] = (f"# {heading}\n\n" if heading else "") + "\n\n".join(chunks) + "\n"
    sources[page] = "README.md"
print("README sections left out:", ", ".join(parts) or "none")

for page, path in COPIED.items():
    pages[page], sources[page] = read(path), path

# -- reports ---------------------------------------------------------------------------
contents = dict(re.findall(r"^\| `([^`]+)` \| (.*) \|$", read("docs/reports/README.md"), re.M))
rows = []
for name in sorted(os.listdir(os.path.join(SOURCE, "docs", "reports")), reverse=True):
    if re.fullmatch(r"\d{4}-\d\d-\d\d-.+\.md", name):
        page = f"reports/{name}"
        pages[page], sources[page] = read(f"docs/reports/{name}"), f"docs/reports/{name}"
        # Working titles such as "REPORT — sandbox `knn`: WeightedkNN, ..." lose their prefix.
        heading = re.sub(r"^REPORT\b[^:]*:\s*", "", title(pages[page], name))
        heading = re.sub(r"\s*\(\d{4}-\d\d-\d\d\)$", "", heading)
        rows.append(f"| {name[:10]} | [{heading}]({name}) | {contents.get(name, '')} |")
pages["reports/index.md"] = f"""# Reports

Measurements and comparisons made while building FugaxML, newest first. Each
report says what was run, on what, and what came out; its scripts and raw
results are in [`docs/reports`]({GITHUB}/tree/main/docs/reports) of the
repository.

| Date | Report | Contents |
|---|---|---|
""" + "\n".join(rows) + "\n"
sources["reports/index.md"] = "docs/reports/README.md"

# -- links -----------------------------------------------------------------------------
by_source = {path: page for page, path in sources.items() if path != "README.md" and not page.endswith("index.md")}
by_source["docs/reports/README.md"] = "reports/index.md"
anchors = {}  # heading slug -> page, for the pages cut from the README
tops = {slug(names[0]): page for page, (heading, names) in SECTIONS.items() if heading}  # sections that became a page title
for page, text in pages.items():
    if sources[page] == "README.md":
        for line, outside in lines_outside_code(text):
            if outside and line.startswith("#"):
                anchors.setdefault(slug(line.lstrip("#")), page)


def rewrite(text, page):
    here, source = os.path.dirname(page) or ".", sources[page]

    def link(match):
        label, target, anchor = match.group(1), match.group(2), match.group(3) or ""
        if not target:  # a link to a heading of the same file, which may now be another page
            if source != "README.md":
                return match.group(0)
            if anchor[1:] in tops:
                return f"{label}({os.path.relpath(tops[anchor[1:]], here)})"
            other = anchors.get(anchor[1:])
            if not other or other == page:
                return match.group(0)
            return f"{label}({os.path.relpath(other, here)}{anchor})"
        if target.startswith(GITHUB + "/blob/main/"):
            inside = target[len(GITHUB + "/blob/main/"):]
        elif re.match(r"[a-z]+:", target):
            return match.group(0)
        else:
            inside = os.path.normpath(os.path.join(os.path.dirname(source), target))
        if inside in by_source:
            return f"{label}({os.path.relpath(by_source[inside], here)}{anchor})"
        kind = "tree" if os.path.isdir(os.path.join(SOURCE, inside)) else "blob"
        return f"{label}({GITHUB}/{kind}/main/{inside}{anchor})"

    return re.sub(r"(\[[^\]\n]*\])\(([^)#\s]*)(#[^)\s]*)?\)", link, text)


shutil.rmtree(OUT, ignore_errors=True)
for page, text in pages.items():
    target = os.path.join(OUT, page)
    os.makedirs(os.path.dirname(target), exist_ok=True)
    # Text written here (the reports index, the table of the home page) already has site links.
    text = text if page == "reports/index.md" else rewrite(text, page) + (NEXT if page == "index.md" else "")
    open(target, "w", encoding="utf-8").write(text)
os.makedirs(os.path.join(OUT, "assets"))
shutil.copy(os.path.join(SOURCE, "docs", "assets", "icon.svg"), os.path.join(OUT, "assets", "icon.svg"))

open(os.path.join(HERE, "mkdocs.yml"), "w", encoding="utf-8").write(f"""# Written by sync.py; edit it there.
site_name: FugaxML
site_url: https://fugaxml.github.io/
site_description: Fast online machine learning for data streams. A Rust core with a Python API.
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
  features: [navigation.tabs, navigation.sections, navigation.top, toc.follow, content.code.copy, search.highlight]
markdown_extensions:
  - tables
  - admonition
  - md_in_html
  - toc: {{permalink: true}}
  - pymdownx.highlight
  - pymdownx.superfences
validation:
  nav: {{omitted_files: ignore}}
  links: {{anchors: warn}}
{NAV}""")
print(f"{len(pages)} pages, {len(rows)} reports")
