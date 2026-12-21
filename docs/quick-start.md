---
description: "A data stream arrives one instance at a time. For each one the model first predicts, then learns from it:"
---

# Quick start

## 1. Your first model

A data stream arrives one instance at a time. For each one the model first
predicts, then learns from it:

```python
from fugaxml.stream.generator import SEA
from fugaxml.classifier import HoeffdingTree

stream = SEA()                                  # synthetic stream, no files needed
model = HoeffdingTree(stream.get_schema())

correct = 0
for _ in range(10_000):
    instance = stream.next_instance()
    if model.predict(instance) == instance.y_index:   # test first...
        correct += 1
    model.train(instance)                             # ...then learn
print(f"accuracy: {correct / 10_000:.1%}")            # about 86 %
```

## 2. Evaluate a model in one call

`prequential_evaluation` runs the same test-then-train loop for you (in Rust,
so it is much faster) and collects the metrics:

```python
from fugaxml.classifier import AdaptiveRandomForestClassifier
from fugaxml.evaluation import prequential_evaluation

stream = SEA()
forest = AdaptiveRandomForestClassifier(stream.get_schema(), ensemble_size=30)
results = prequential_evaluation(stream, forest, max_instances=20_000, window_size=5_000)

print(results.cumulative.accuracy())   # in percent, e.g. 88.7
print(results.cumulative.kappa())
print(results.wallclock())             # seconds
```

## 3. Use your own data

```python
from fugaxml.stream import stream_from_file, NumpyStream
from fugaxml.classifier import HoeffdingTree
from fugaxml.evaluation import prequential_evaluation

stream = stream_from_file("my_data.csv")      # or .arff; the last column is the class
# or from NumPy arrays:
# stream = NumpyStream(X, y)

model = HoeffdingTree(stream.get_schema())
results = prequential_evaluation(stream, model)
```

## 4. Detect a change in the data (concept drift)

```python
import numpy as np
from fugaxml.drift.detectors import ADWIN

detector = ADWIN()
data = np.concatenate([np.random.normal(0, 1, 1000), np.random.normal(3, 1, 1000)])
for i, x in enumerate(data):
    detector.add_element(x)
    if detector.detected_change():
        print(f"change detected at {i}")      # shortly after 1000
```

Longer examples with their output, one per task (classification, regression,
several labels per instance, drift, anomalies, clustering, reading data,
evaluation, saving, model selection, whole arrays, sensors at different
rates, readings at irregular times), are in
[docs/examples](https://github.com/joseEnrique/fugaxml/tree/main/docs/examples)
and on the [website](https://fugaxml.github.io/).

Every algorithm follows the same pattern: classifiers in `fugaxml.classifier`,
regressors in `fugaxml.regressor`, anomaly detectors in `fugaxml.anomaly`,
and so on (full list below).
