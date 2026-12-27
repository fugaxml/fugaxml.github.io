---
description: "Releases: pushing a version tag (v) runs .github/workflows/wheels.yml, which builds the wheels for Linux (x86‑64 and aarch64, manylinux and musllinux)..."
---

# Building from source

```bash
# From the repository (requires Rust >= 1.80, a C linker and Python >= 3.9)
python -m venv .venv && . .venv/bin/activate
pip install maturin
maturin develop --release                # builds and installs `fugaxml` into the environment
pip install pandas matplotlib            # optional: per-window tables and plots

# Wheels and sdist
maturin build --release --out dist       # abi3 wheel (Python >= 3.9) for this platform
maturin sdist --out dist
pip install dist/fugaxml-*.whl
```

Releases: pushing a version tag (`v*`) runs `.github/workflows/wheels.yml`,
which builds the wheels for Linux (x86‑64 and aarch64, manylinux and
musllinux), macOS (x86‑64 and arm64) and Windows plus the sdist, and publishes
them to PyPI and the `fugaxml` crate to crates.io.

## Commands

```bash
# --- Rust ---------------------------------------------------------------
cargo build --release -p fugaxml                 # library + CLI (target/release/fugaxml)
cargo test  --release -p fugaxml                 # core tests
cargo run   --release -p fugaxml --example quickstart
cargo bench -p fugaxml                           # Criterion microbenchmarks
cargo bench -p fugaxml -- hoeffding_tree         # a single group

# --- CLI: data and reproducible experiments -------------------------------
target/release/fugaxml gen rbf --n 200000 --features 20 --classes 5 --centroids 50 \
    --concept-len 50000 --seed 1 --out benchmarks/data/rbf20.arff
target/release/fugaxml run --data benchmarks/data/rbf20.arff --model arf --trees 100 --jobs 4
target/release/fugaxml run --data benchmarks/data/rbf20.arff --model ht --mode latency
target/release/fugaxml help

# --- Python ---------------------------------------------------------------
maturin develop --release
pip install pytest pandas matplotlib
pytest python/tests                                  # array API, high-level API, Rust <-> Python
python python/examples/quickstart.py
python python/examples/capymoa_style.py

# --- Comparison with CapyMOA and River -------------------------------------
pip install psutil capymoa river                     # capymoa requires torch (CPU) and a JDK on PATH
python benchmarks/compare.py                         # full suite
python benchmarks/compare.py --quick                 # short version
```

## Structure

```
crates/fugaxml/        core (src/), tests (tests/), benches/, examples/, CLI (src/bin/)
crates/fugaxml-py/     PyO3 bindings (native module fugaxml._core)
crates/fugaxml-wasm/   WebAssembly bindings and the npm package (build.sh, npm/, test/)
python/fugaxml/        Python package: array API and high-level API
python/tests, python/examples
benchmarks/                run_one.py, compare.py, README.md, results/<tag>/
docs/DECISIONS.md
docs/playground/           the playground of the documentation
.github/workflows/wheels.yml
```
