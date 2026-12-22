---
title: "Online machine learning for data streams in Python and Rust"
description: "FugaxML is a fast online machine learning library for data streams, with a Rust core and a Python API: Hoeffding trees, adaptive random forests, concept drift detection, anomaly detection, AutoML and foundation models."
---

<h1 align="center">
  <img alt="FugaxML" src="assets/logo.svg#only-light" width="420"><img alt="FugaxML" src="assets/logo-dark.svg#only-dark" width="420">
</h1>

<p align="center">
  <b>Fast online machine learning for data streams.</b><br>
  A Rust core with a Python API: every instance is seen once and gone.
</p>

<p align="center">
  <a href="https://github.com/joseEnrique/fugaxml/blob/main/LICENSE"><img alt="License: GPL-3.0-or-later" src="https://img.shields.io/badge/license-GPL--3.0--or--later-blue"></a>
  <a href="https://pypi.org/project/fugaxml/"><img alt="PyPI" src="https://img.shields.io/pypi/v/fugaxml"></a>
  <a href="https://crates.io/crates/fugaxml"><img alt="crates.io" src="https://img.shields.io/crates/v/fugaxml"></a>
  <img alt="Python 3.9+" src="https://img.shields.io/badge/python-3.9%2B-blue">
  <img alt="Rust 1.80+" src="https://img.shields.io/badge/rust-1.80%2B-orange">
</p>

*Fugax* is Latin for "fleeting": in stream learning each instance passes
once, the model learns from it, and it is gone.

## Installation

```bash
pip install fugaxml
```

Python 3.9 or newer, on Linux, macOS and Windows. No Java and no compiler
needed. Optional: `pip install pandas matplotlib` for per-window tables and
plots. From Rust: `cargo add fugaxml`.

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
