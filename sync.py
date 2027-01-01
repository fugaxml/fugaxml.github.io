"""Builds docs/ and mkdocs.yml from the documentation of FugaxML.

    python sync.py [path to the fugaxml repository, default ../ruststreams]

The documentation is written in the fugaxml repository, next to the code;
this site is a copy arranged for reading. Run this after the documentation
changes, then commit. What it does:

- the README is cut at its `##` sections into the pages of SECTIONS below;
- the guides, the design decisions and the example pages of docs/examples
  are copied as they are;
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
          "foundation-tabular.md": "docs/foundation-tabular.md", "decisions.md": "docs/DECISIONS.md",
          "foundation-forecasting.md": "docs/foundation-forecasting.md", "foundation-checkpoints.md": "docs/foundation-checkpoints.md",
          "foundation-automl.md": "docs/foundation-automl.md", "evaluation-protocols.md": "docs/evaluation-protocols.md", "capabilities.md": "docs/capabilities.md",
          "multi-label.md": "docs/multi-label.md", "changelog.md": "CHANGELOG.md",
          "streaming-kafka.md": "docs/streaming-kafka.md", "javascript.md": "docs/javascript.md", "playground.md": "docs/playground.md",
          "stability.md": "docs/stability.md", "memory.md": "docs/memory.md", "reproducibility.md": "docs/reproducibility.md"}
# The Python API reference (docs/api, written from the docstrings): one page per module.
API = sorted(name for name in os.listdir(os.path.join(SOURCE, "docs", "api")) if name.endswith(".md") and name != "README.md")
COPIED["api/index.md"] = "docs/api/README.md"
COPIED.update({f"api/{name}": f"docs/api/{name}" for name in API})
# The example pages of docs/examples (written with their real output by its run.py), by menu section.
TUTORIALS = ["binary-classification", "multiclass-classification", "multi-label", "regression", "concept-drift", "anomaly-detection", "clustering"]
RECIPES = ["reading-data", "datasets", "pipelines", "model-evaluation", "probabilities-and-intervals", "data-sources", "feature-engineering", "adapters", "deep-learning", "monitoring", "anomaly-alerts", "saving-loading", "checkpoints", "model-selection", "numpy-arrays", "sensors-at-different-rates", "irregular-readings", "migrating-from-river", "migrating-from-capymoa"]
COPIED.update({f"getting-started/{name}.md": f"docs/examples/{name}.md" for name in TUTORIALS})
COPIED.update({f"recipes/{name}.md": f"docs/examples/{name}.md" for name in RECIPES})
NAV = """nav:
  - Introduction:
      - index.md
      - quick-start.md
      - Getting started:
""" + "".join(f"          - getting-started/{name}.md\n" for name in TUTORIALS) + """      - included.md
  - Recipes:
""" + "".join(f"      - recipes/{name}.md\n" for name in RECIPES) + """      - python.md
      - rust.md
      - javascript.md
  - Playground: playground.md
  - Foundation models:
      - foundation.md
      - foundation-custom-models.md
      - foundation-tabular.md
      - foundation-forecasting.md
      - foundation-checkpoints.md
      - foundation-automl.md
      - evaluation-protocols.md
      - capabilities.md
      - streaming-kafka.md
      - multi-label.md
  - API reference:
      - api/index.md
""" + "".join(f"      - api/{name}\n" for name in API) + """  - Benchmarks: benchmarks.md
  - Project:
      - stability.md
      - memory.md
      - reproducibility.md
      - building.md
      - changelog.md
      - decisions.md
      - reports.md
      - about.md
"""
# The colours of the logo: a dark slate (#1B1F2A) with ember orange (#FF5F3D) and amber (#FFB238).
# Links on a white page use a darker orange, which is readable there (contrast 5 to 1).
BRAND = """:root, [data-md-color-scheme="default"] {
  --md-primary-fg-color: #FF5F3D;
  --md-primary-fg-color--light: #FFB238;
  --md-primary-fg-color--dark: #C4401C;
  --md-primary-bg-color: #1B1F2A;
  --md-primary-bg-color--light: #1B1F2AB3;
  --md-accent-fg-color: #FF5F3D;
  --md-accent-fg-color--transparent: #FF5F3D1A;
  --md-typeset-a-color: #C4401C;
}
[data-md-color-scheme="slate"] {
  --md-hue: 225;
  --md-default-bg-color: #1B1F2A;
  --md-primary-fg-color: #FF5F3D;
  --md-primary-fg-color--light: #FFB238;
  --md-primary-fg-color--dark: #C4401C;
  --md-primary-bg-color: #1B1F2A;
  --md-primary-bg-color--light: #1B1F2AB3;
  --md-accent-fg-color: #FFB238;
  --md-accent-fg-color--transparent: #FFB2381A;
  --md-typeset-a-color: #FFB238;
}
/* The header is the gradient of the logo, with dark text; the tabs are a dark strip under it. */
.md-header { background: linear-gradient(90deg, #FF5F3D, #FFB238); color: #1B1F2A; }
.md-tabs { background: #1B1F2A; color: #F2F4F8; }
.md-tabs__link { color: #F2F4F8; opacity: .8; }
.md-tabs__item--active .md-tabs__link, .md-tabs__link:hover { color: #FFB238; opacity: 1; }
.md-search__form { background: #1B1F2A26; }
.md-search__input, .md-search__input::placeholder, .md-search__icon { color: #1B1F2A; }
.md-nav__link--active, .md-nav__item .md-nav__link--active { color: #C4401C; }
[data-md-color-scheme="slate"] .md-nav__link--active, [data-md-color-scheme="slate"] .md-nav__item .md-nav__link--active { color: #FFB238; }
/* One logo for each colour scheme of the site (not of the system). */
[data-md-color-scheme="slate"] img[src$="#only-light"], [data-md-color-scheme="default"] img[src$="#only-dark"] { display: none; }
"""
NEXT = """
## Where to go next

| If you want to | Read |
|---|---|
| Train and evaluate a first model | [Quick start](quick-start.md) |
| Classify | [Binary](getting-started/binary-classification.md) and [multiclass](getting-started/multiclass-classification.md) classification |
| Predict several labels at once | [Several labels per instance](getting-started/multi-label.md) |
| Predict a number | [Regression](getting-started/regression.md) |
| Handle data that changes | [Concept drift](getting-started/concept-drift.md) |
| Find unusual instances | [Anomaly detection](getting-started/anomaly-detection.md) |
| Group instances | [Clustering](getting-started/clustering.md) |
| Read your own data | [Reading data](recipes/reading-data.md) |
| Measure a model | [Evaluating models](recipes/model-evaluation.md) |
| Keep a trained model | [Saving and loading](recipes/saving-loading.md) |
| Let the library pick the model | [Choosing a model automatically](recipes/model-selection.md) |
| Go as fast as possible | [Whole arrays at once](recipes/numpy-arrays.md) |
| Classify windows of sensors at different rates | [Sensors at different rates](recipes/sensors-at-different-rates.md) |
| Forecast readings that arrive at irregular times | [Readings at irregular times](recipes/irregular-readings.md) |
| See which algorithms exist | [What's included](included.md) |
| Use it from Python or NumPy | [Python usage](python.md) |
| Use it from Rust | [Rust usage](rust.md) |
| Use a pretrained model on a stream | [Foundation models](foundation.md) |
| Plug in a pretrained model of your own | [Using your own model](foundation-custom-models.md) |
| Use TabPFN or TabICL on a stream | [Tabular models](foundation-tabular.md) |
| Forecast a series as it arrives | [Forecasting](foundation-forecasting.md) |
| Stop a learner and continue later | [Saving and resuming](foundation-checkpoints.md) |
| Let the stream choose the foundation model setup | [AutoML for foundation models](foundation-automl.md) |
| Evaluate in blocks or with late labels | [Evaluation protocols](evaluation-protocols.md) |
| Consume readings and labels from Kafka, with recovery | [Readings and labels from Kafka](streaming-kafka.md) |
| Predict several labels per instance | [Multi-label classification](multi-label.md) |
| Know how fast it is | [Benchmarks](benchmarks.md) |
| Know why it is built this way | [Design decisions](decisions.md) |
"""


# What search engines show: the title and the description of the home page, and for every other
# page a description made of its first paragraph.
HOME_TITLE = "Online machine learning for data streams in Python and Rust"  # the site adds " - FugaxML"
DESCRIPTION = ("FugaxML is a fast online machine learning library for data streams, with a Rust core and a Python API: "
               "Hoeffding trees, adaptive random forests, concept drift detection, anomaly detection, AutoML and foundation models.")


def described(text, page):
    """`text` with a front matter that gives the page its description (and the home page its title)."""
    if page == "index.md":
        return f'---\ntitle: "{HOME_TITLE}"\ndescription: "{DESCRIPTION}"\n---\n\n' + text
    paragraph = []
    for line, outside in lines_outside_code(text):
        prose = outside and line.strip() and not re.match(r"\s*([#|<>!-]|\d+\.|Date:)", line)
        if prose:
            paragraph.append(line.strip())
        elif paragraph:
            break
    plain = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", " ".join(paragraph)).replace("`", "").replace("*", "").replace('"', "'")
    if len(plain) > 160:
        plain = plain[:157].rsplit(" ", 1)[0].rstrip(" .,;:") + "..."
    return f'---\ndescription: "{plain}"\n---\n\n' + text if plain else text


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
        rows.append(f"| {name[:10]} | [{heading}](reports/{name}) | {contents.get(name, '')} |")
# The README picks its logo by the colour scheme of the system; the site has its own switch.
pages["index.md"], found = re.subn(
    r"<picture>.*?</picture>",
    '<img alt="FugaxML" src="assets/logo.svg#only-light" width="420">'
    '<img alt="FugaxML" src="assets/logo-dark.svg#only-dark" width="420">',
    pages["index.md"], flags=re.S)
assert found == 1, "the logo of the README was not found"

pages["reports.md"] = f"""# Reports

Measurements and comparisons made while building FugaxML, newest first. Each
report says what was run, on what, and what came out; its scripts and raw
results are in [`docs/reports`]({GITHUB}/tree/main/docs/reports) of the
repository.

| Date | Report | Contents |
|---|---|---|
""" + "\n".join(rows) + "\n"
sources["reports.md"] = "docs/reports/README.md"

# -- links -----------------------------------------------------------------------------
by_source = {path: page for page, path in sources.items() if path != "README.md" and not page.endswith("index.md")}
by_source["docs/reports/README.md"] = "reports.md"
# The playground is a page of its own, shown in a frame by playground.md: its files are copied as they are, with the
# JavaScript package it loads (built before this script runs: crates/fugaxml-wasm/build.sh "$PWD/docs/playground/pkg").
PLAYGROUND = os.path.join(SOURCE, "docs", "playground")
if not os.path.exists(os.path.join(PLAYGROUND, "pkg", "web", "fugaxml_wasm_bg.wasm")):
    sys.exit("docs/playground/pkg is not built: run crates/fugaxml-wasm/build.sh \"$PWD/docs/playground/pkg\" in the fugaxml repository")
by_source["docs/playground/app.html"] = "playground/app.html"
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

    # A label may be broken over two lines.
    return re.sub(r"(\[[^\]\n]*(?:\n[^\]\n]*)?\])\(([^)#\s]*)(#[^)\s]*)?\)", link, text)


shutil.rmtree(OUT, ignore_errors=True)
for page, text in pages.items():
    target = os.path.join(OUT, page)
    os.makedirs(os.path.dirname(target), exist_ok=True)
    # Text written here (the reports index, the table of the home page) already has site links.
    text = text if page == "reports.md" else rewrite(text, page) + (NEXT if page == "index.md" else "")
    open(target, "w", encoding="utf-8").write(described(text, page))
# Of the package, only what a browser loads.
shutil.copytree(PLAYGROUND, os.path.join(OUT, "playground"), ignore=shutil.ignore_patterns("node", "*.cjs", "*.mjs", "*.d.ts", "package.json", "LICENSE", "README.md"))
os.makedirs(os.path.join(OUT, "assets"))
for asset in ("icon.svg", "logo.svg", "logo-dark.svg"):
    shutil.copy(os.path.join(SOURCE, "docs", "assets", asset), os.path.join(OUT, "assets", asset))
os.makedirs(os.path.join(OUT, "stylesheets"))
open(os.path.join(OUT, "stylesheets", "brand.css"), "w", encoding="utf-8").write(BRAND)

open(os.path.join(HERE, "mkdocs.yml"), "w", encoding="utf-8").write(f"""# Written by sync.py; edit it there.
site_name: FugaxML
site_url: https://fugaxml.github.io/
site_description: "{DESCRIPTION}"
repo_url: {GITHUB}
repo_name: fugaxml
edit_uri: ""
theme:
  name: material
  variant: classic
  language: en
  logo: assets/icon.svg
  favicon: assets/icon.svg
  font:
    text: Fira Sans
    code: Fira Code
  palette:
    - media: "(prefers-color-scheme: light)"
      scheme: default
      primary: custom
      accent: custom
      toggle: {{icon: material/brightness-7, name: Switch to dark mode}}
    - media: "(prefers-color-scheme: dark)"
      scheme: slate
      primary: custom
      accent: custom
      toggle: {{icon: material/brightness-4, name: Switch to light mode}}
  features: [content.code.copy, navigation.tabs, navigation.instant, navigation.indexes, navigation.top]
extra_css: [stylesheets/brand.css]
markdown_extensions:
  - admonition
  - attr_list
  - footnotes
  - tables
  - md_in_html
  - toc: {{permalink: true, toc_depth: "1-3"}}
  - pymdownx.details
  - pymdownx.highlight: {{pygments_lang_class: true}}
  - pymdownx.inlinehilite
  - pymdownx.superfences
validation:
  nav: {{omitted_files: ignore}}
  links: {{anchors: warn}}
{NAV}""")
print(f"{len(pages)} pages, {len(rows)} reports")
