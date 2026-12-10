# Reports

Measurements and comparisons made while building FugaxML, newest first. Each
report says what was run, on what, and what came out; its scripts and raw
results are in [`docs/reports`](https://github.com/joseEnrique/fugaxml/tree/main/docs/reports) of the
repository.

| Date | Report | Contents |
|---|---|---|
| 2026-12-10 | [Tabular foundation models as online in-context learners](reports/2026-12-10-foundation-tabular.md) | Tabular foundation models (TabICL, TabPFN v2) as online in-context learners on Electricity, Covertype and SEA, against a Hoeffding Tree and an Adaptive Random Forest: accuracy, context choices, drift detection, time. |
| 2026-12-09 | [Foundation learners on real time series](reports/2026-12-09-foundation-real-data.md) | Foundation models on five real datasets of the UCR archive, three seeds: stationary streams and an injected label swap, against an Adaptive Random Forest on the raw series. |
| 2026-12-09 | [Foundation models on GPU: validation](reports/2026-12-09-foundation-gpu.md) | Foundation models on GPU (RTX 4060 and RTX 2070): parity with CPU for embeddings, accuracy and checkpoints; latency of embedding and of training steps. |
| 2026-12-09 | [Forgetting mitigation and drift actions](reports/2026-12-09-foundation-forgetting.md) | Foundation models: prioritised replay, distillation and Elastic Weight Consolidation against forgetting; one set of adapter weights per concept on a recurring stream; a label-free drift signal from the embeddings. Synthetic streams and UCR datasets. |
| 2026-12-09 | [Foundation models: online LoRA, replay and drift-aware adaptation](reports/2026-12-09-foundation-adaptation.md) | Foundation models: online LoRA, replay buffers and drift-aware adaptation policies on the same streams; forgetting with and without replay. |
| 2026-12-08 | [Foundation models: online transfer learning with a frozen Chronos encoder](reports/2026-12-08-foundation.md) | Foundation models: Chronos-T5 on Candle checked against PyTorch, online transfer learning on four drifting streams, embedding latency against PyTorch. |
| 2026-11-30 | [AutoML block (`automl`): online model selection as in `capymoa.automl`](reports/2026-11-30-automl.md) | AutoML (AutoClass, BanditClassifier, SuccessiveHalvingClassifier): experiments from the CapyMOA notebook repeated with both libraries. |
| 2026-11-30 | [automl2: AdaptiveModelSelection (our own online selector) and AutoML for regression](reports/2026-11-30-automl-adaptive.md) | AdaptiveModelSelection (own drift-aware selector that evaluates every candidate and can vote) and AutoML for regression (SuccessiveHalving, Bandit, AdaptiveModelSelection); compared with CapyMOA's three methods and with the best single candidate. |
| 2026-11-29 | [reg2: SOKNLBT, SOKNL, ShrubsRegressor](reports/2026-11-29-regressors.md) | SOKNLBT, SOKNL and ShrubsRegressor against CapyMOA. |
| 2026-11-29 | [synthetic stream generators and drift streams (agent `gen`)](reports/2026-11-29-generators.md) | Synthetic stream generators (14) and drifting streams: statistical equivalence with CapyMOA. |
| 2026-11-29 | [Stream clustering (CapyMOA's `capymoa.cluster`): CluStream, DenStream, ClusTree](reports/2026-11-29-cluster.md) | Clustering: CluStream (with and without k-means), DenStream+DBSCAN, ClusTree. Comparison with CapyMOA (SSQ, purity, ARI, number of clusters). |
| 2026-11-29 | [gradient-based tree learners of CapyMOA](reports/2026-11-29-boosting.md) | StochasticGradientTree (classification and regression) and StreamingGradientBoosted (classification and regression) against CapyMOA. |
| 2026-11-29 | [Cases below CapyMOA: investigation](reports/2026-11-29-below-capymoa.md) | Investigation of the cases where we were below CapyMOA, and its outcome. |
| 2026-11-28 | [tree-based regressors](reports/2026-11-28-regtree.md) | Regression trees: FIMTDD, ORTO, ARFFIMTDD, regression forest. |
| 2026-11-28 | [WeightedkNN, SAMkNN, CSMOTE](reports/2026-11-28-knn.md) | WeightedkNN, SAMkNN, CSMOTE. |
| 2026-11-28 | [REPORT — drift detectors (sandbox `detectors`)](reports/2026-11-28-detectors.md) | Drift detectors: SEED, OPTWIN, STUDD and data-based detectors (KS, PSI, MMD, ...). Comparison with CapyMOA per detector. |
| 2026-11-28 | [REPORT — anomaly detectors (sandbox `anomaly`)](reports/2026-11-28-anomaly.md) | Anomaly detectors (8 forests/projections). AUC against CapyMOA with 5 seeds, score scale, use of the label, speed. |
| 2026-11-28 | [2026-11-28-anomaly-tables.md](reports/2026-11-28-anomaly-tables.md) | Full tables of the anomaly comparison. |
