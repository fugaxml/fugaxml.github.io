---
description: "Streams, learners and evaluators, instance by instance or in one call:"
---

# Python usage

Streams, learners and evaluators, instance by instance or in one call:

```python
from fugaxml.stream import stream_from_file
from fugaxml.classifier import HoeffdingTree, AdaptiveRandomForestClassifier
from fugaxml.evaluation import prequential_evaluation
from fugaxml.evaluation.visualization import plot_windowed_results

stream = stream_from_file("benchmarks/data/rbf20.arff")     # .arff or .csv
schema = stream.get_schema()

ht = HoeffdingTree(schema, grace_period=200, confidence=1e-3)
arf = AdaptiveRandomForestClassifier(schema, ensemble_size=100, number_of_jobs=4)

r_ht = prequential_evaluation(stream, ht, window_size=10_000)
r_arf = prequential_evaluation(stream, arf, window_size=10_000)

print(r_arf.cumulative.accuracy(), r_arf.cumulative.kappa(), r_arf.wallclock())
print(r_arf.windowed.metrics_per_window()[["instances", "accuracy", "kappa_t"]])
plot_windowed_results(r_ht, r_arf, metric="accuracy", figure_name="accuracy")

# Instance by instance
stream.restart()
learner = HoeffdingTree(schema)
for instance in stream:
    prediction = learner.predict(instance)      # None until there is a vote
    learner.train(instance)
```

What is available: `Schema` (incl. `from_custom`), `Stream`, `NumpyStream`,
`ARFFStream`, `CSVStream`, `stream_from_file`; `Instance`/`LabeledInstance`;
`ClassificationEvaluator`, `ClassificationWindowedEvaluator`,
`PrequentialResults`, `prequential_evaluation`,
`prequential_evaluation_multiple_learners`, `write_to_file`;
`plot_windowed_results`; `ADWIN`. The metrics (accuracy, kappa, temporal
kappa, kappa M, micro, macro and per-class F1/precision/recall) use MOA's
definitions, names and order, as percentages.

With `optimise=True` (the default), a fugaxml classifier and an in-memory
stream, `prequential_evaluation` runs the whole loop in Rust. With
any other object that has `predict`/`train`, and with a subclass that
redefines one of them, it uses an equivalent Python loop.

Streams are loaded entirely into memory; MOA command-line configuration
strings and `minibatch_size` are not supported.

## Usage with NumPy arrays

```python
import numpy as np
import fugaxml as fx

X, y, info = fx.read_arff("benchmarks/data/rbf20.arff")   # C-contiguous float64, uint32
# fx.read_csv("data.csv", class_index=-1, nominal=None, delimiter=",")
model = fx.AdaptiveRandomForest(info["n_features"], info["n_classes"], info["categorical"],
                                n_models=100, n_jobs=4, seed=1)

# Full prequential loop inside Rust: predict -> metrics -> train, per sample.
r = model.prequential(X, y, window_size=10_000)
print(r["accuracy"], r["macro_f1"], r["log_loss"], r["instances_per_second"])

model.learn_one(X[0], int(y[0])); model.predict_one(X[0]); model.predict_proba_one(X[0])
model.predict(X[:1000]); model.predict_proba(X[:1000])

# Stream in chunks with a persistent evaluator (same result as a single call)
ev = fx.PrequentialEvaluator(n_classes=info["n_classes"], window_size=10_000)
tree = fx.HoeffdingTree(info["n_features"], info["n_classes"])
for i in range(0, len(y), 4096):
    ev.process(tree, X[i:i + 4096], y[i:i + 4096])

# Save and load (also pickle and copy.deepcopy)
tree.save("tree.fxm")
tree2 = fx.load("tree.fxm")
```

Inputs: `X` must be a `float64`, 2‑D, C‑contiguous `numpy.ndarray`; `y`, a
1‑D integer array of class indices. Categorical features: integer index
as `float`, with `categorical=[0, 4, 0, ...]` (0 = numeric, n =
cardinality). `NaN` = missing value. Any violation raises
`TypeError`/`ValueError` with the reason; there are no silent copies.
