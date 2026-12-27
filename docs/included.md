---
description: "The Python API is compatible with CapyMOA's: same classes, parameters and evaluation functions."
---

# What's included

The Python API is compatible with CapyMOA's: same classes, parameters and
evaluation functions.

| Task | Algorithms | Import from |
|---|---|---|
| **Classification**: trees | `HoeffdingTree`, `EFDT`, `HoeffdingAdaptiveTree`, `StochasticGradientTree` | `fugaxml.classifier` |
| **Classification**: ensembles | `AdaptiveRandomForestClassifier`, `StreamingRandomPatches`, `OnlineBagging`, `LeveragingBagging`, `OnlineAdwinBagging`, `OzaBoost`, `OnlineSmoothBoost`, `StreamingGradientBoostedTrees`, `DynamicWeightedMajority` | `fugaxml.classifier` |
| **Classification**: other | `NaiveBayes`, `KNN`, `WeightedkNN`, `SAMkNN`, `SGDClassifier`, `PassiveAggressiveClassifier`, `CSMOTE`, `MajorityClass`, `NoChange` | `fugaxml.classifier` |
| **Regression**: trees and ensembles | `FIMTDD`, `ORTO`, `ARFFIMTDD`, `AdaptiveRandomForestRegressor`, `SOKNL`, `SOKNLBT`, `ShrubsRegressor`, `StochasticGradientTree`, `StreamingGradientBoostedRegression` | `fugaxml.regressor` |
| **Regression**: other | `KNNRegressor`, `SGDRegressor`, `PassiveAggressiveRegressor`, `TargetMean`, `FadingTargetMean`, `NoChange` | `fugaxml.regressor` |
| **Concept drift** (on a model's errors) | `ADWIN`, `DDM`, `EDDM`, `RDDM`, `HDDMAverage`, `HDDMWeighted`, `PageHinkley`, `CUSUM`, `GeometricMovingAverage`, `EWMAChart`, `STEPD`, `SEED`, `OPTWIN`, `STUDD` | `fugaxml.drift.detectors` |
| **Data drift** (on the inputs) | `KolmogorovSmirnov`, `AndersonDarling`, `CramerVonMises`, `ChiSquare`, `PSI`, `Hellinger`, `JensenShannon`, `KLDivergence`, `Wasserstein`, `EnergyDistance`, `MMD`, `D3`, `BNDM` | `fugaxml.drift.detectors` |
| **Anomaly detection** | `HalfSpaceTrees`, `RobustRandomCutForest`, `StreamingIsolationForest`, `OnlineIsolationForest`, `IForestASD`, `AdaptiveIsolationForest`, `Loda`, `RSHash`, `StreamRHF` | `fugaxml.anomaly` |
| **Alerts from anomaly scores** | `ConformalScoreCalibrator`, `RollingQuantileCalibrator`, `GaussianTailCalibrator`, `AnomalyLikelihood`, `SPOTProbabilityCalibrator`, `StaticThreshold`, `QuantileThreshold`, `AdaptiveThreshold`, `DynamicThreshold`, `Hysteresis`, `ConsecutiveAnomalies`, `AlertCooldown`, `AnomalyPipeline` (the `\|` operator), `AnomalyEnsemble`, `DriftAdaptiveDetector`, `incident_metrics` | `fugaxml.alerts` |
| **Clustering** | `Clustream`, `Clustream_with_kmeans`, `Denstream_with_dbscan`, `ClusTree` | `fugaxml.cluster` |
| **AutoML** | `AutoClass`, `SuccessiveHalvingClassifier`, `BanditClassifier` | `fugaxml.automl` |
| **AutoML**: additional methods | `AdaptiveModelSelectionClassifier`, `SuccessiveHalvingRegressor`, `BanditRegressor`, `AdaptiveModelSelectionRegressor` | `fugaxml.automl` |
| **Synthetic streams** | `SEA`, `AgrawalGenerator`, `RandomRBFGenerator`, `RandomRBFGeneratorDrift`, `RandomTreeGenerator`, `HyperPlaneClassification`, `HyperPlaneRegression`, `LEDGenerator`, `LEDGeneratorDrift`, `WaveformGenerator`, `WaveformGeneratorDrift`, `STAGGERGenerator`, `SineGenerator`, `MixedGenerator` | `fugaxml.stream.generator` |
| **Drifting streams** | `DriftStream`, `AbruptDrift`, `GradualDrift`, `RecurrentConceptDriftStream` | `fugaxml.stream.drift` |
| **Data and evaluation** | `stream_from_file` (ARFF, CSV), `NumpyStream`, `prequential_evaluation`, `prequential_evaluation_multiple_learners`, `prequential_evaluation_anomaly`, classification / regression / anomaly / clustering evaluators | `fugaxml.stream`, `fugaxml.evaluation` |

Every model can be saved and loaded (`save` / `load`, or pickle).

## Three ways to use it

| API | For | Example |
|---|---|---|
| Python, high level | schemas, streams, learners and evaluators | `fugaxml.classifier.HoeffdingTree(schema)` |
| Python, NumPy arrays | maximum speed: whole arrays processed in Rust in one call | `fugaxml.HoeffdingTree(n_features, n_classes).prequential(X, y)` |
| Rust | Rust applications, no Python | `fugaxml::HoeffdingTree::new(...)` |

A part of the library also runs in browsers and Node.js, compiled to
WebAssembly: see [JavaScript and TypeScript](javascript.md)
and the [playground](https://fugaxml.github.io/playground/), where models
learn side by side in the page.

The algorithms follow MOA's reference implementations. Speed, memory and
accuracy are measured with the benchmarks in this repository (see
[Results](benchmarks.md)).

* Technical decisions and differences from MOA: [`docs/DECISIONS.md`](decisions.md)
* Benchmark methodology: [`benchmarks/README.md`](https://github.com/joseEnrique/fugaxml/blob/main/benchmarks/README.md)
* Raw results: [`benchmarks/results/`](https://github.com/joseEnrique/fugaxml/tree/main/benchmarks/results/)
