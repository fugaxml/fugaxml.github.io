---
description: "Measured on 2026‑11‑27 on a 16-vCPU (QEMU), 7.7 GiB virtual machine, with fugaxml 0.1.0, CapyMOA 0.15.1 (OpenJDK 21) and River 0.27.0, all three on the same..."
---

# Benchmarks

<img alt="Wall time of the same models in River, CapyMOA and FugaxML" src="https://raw.githubusercontent.com/joseEnrique/fugaxml/main/docs/assets/times-river-capymoa.png" width="820">

Measured on 2026‑11‑27 on a 16-vCPU (QEMU), 7.7 GiB virtual machine,
with fugaxml 0.1.0, CapyMOA 0.15.1 (OpenJDK 21) and River 0.27.0, all three
on the same ARFF files and with the same configuration. Full table,
accuracy windows and raw data in
[`benchmarks/results/2026-11-27-cpu/`](https://github.com/joseEnrique/fugaxml/blob/main/benchmarks/results/2026-11-27-cpu/summary.md).

The comparison was repeated on 2026-12-22 on the same machine with fugaxml
0.6.0 and the same versions of the other two, with two protocols more
(blocks of 256 rows learned right after they are predicted, and learned
1,024 rows later, in separate tables), three repetitions of River and the
spread of every run:
[`benchmarks/results/2026-12-22/`](https://github.com/joseEnrique/fugaxml/blob/main/benchmarks/results/2026-12-22/summary.md).
It was run again on 2026-12-30 for 1.0.0, with the real datasets
(Electricity, Covertype, Airlines) as well:
[`docs/reports/2026-12-30-benchmarks.md`](reports/2026-12-30-benchmarks.md).
The figures and the chart below are those of 2026-11-27.

Prequential evaluation, medians. CapyMOA's time includes parsing the
ARFF (MOA reads it inside the loop), so the fair comparison is the
**end-to-end** one: fugaxml's reading + evaluation against CapyMOA's
time.

| Dataset (rows) | Model | Threads | Time fugaxml (end to end) | Time CapyMOA | Time River | fugaxml is N times faster than CapyMOA | fugaxml is N times faster than River | Accuracy fugaxml / CapyMOA / River |
|---|---|---:|---:|---:|---:|---:|---:|---|
| rbf20 (200k) | Naive Bayes | 1 | 0.52 s | 2.17 s | 21.8 s | 4.2 | 41.8 | 0.4375 / 0.4375 / 0.4375 |
| rbf20 (200k) | Hoeffding Tree | 1 | 0.55 s | 2.83 s | 15.5 s | 5.1 | 28.0 | 0.8607 / 0.8603 / 0.8508 |
| rbf20 (100k) | OzaBag (10 models) | 1 | 1.12 s | 5.79 s | 75.6 s | 5.2 | 67.5 | 0.9183 / 0.9186 / 0.9213 |
| rbf20 (100k) | ARF (100 trees) | 1 | 25.7 s | 114.3 s | 122.9 s | 4.4 | 4.8 | 0.9934 / 0.9878 / 0.9521 |
| rbf20 (100k) | ARF (100 trees) | 4 | 7.41 s | 65.9 s | – | 8.9 | – | 0.9934 / 0.9878 / – |
| sea (200k) | Naive Bayes | 1 | 0.10 s | 0.91 s | 14.8 s | 8.9 | 145 | 0.8368 / 0.8368 / 0.8368 |
| sea (200k) | Hoeffding Tree | 1 | 0.11 s | 1.02 s | 4.27 s | 9.1 | 38.1 | 0.8473 / 0.8472 / 0.8462 |
| sea (100k) | OzaBag (10 models) | 1 | 0.23 s | 0.82 s | 20.1 s | 3.6 | 87.6 | 0.8754 / 0.8751 / 0.8739 |
| sea (100k) | ARF (100 trees) | 1 | 6.94 s | 46.1 s | 56.9 s | 6.6 | 8.2 | 0.8929 / 0.8922 / 0.8919 |
| sea (100k) | ARF (100 trees) | 4 | 2.01 s | 29.6 s | – | 14.7 | – | 0.8929 / 0.8922 / – |
| mixed (200k) | Naive Bayes | 1 | 0.15 s | 0.40 s | 16.6 s | 2.6 | 110 | 0.7831 / 0.7831 / 0.7951 |
| mixed (200k) | Hoeffding Tree | 1 | 0.20 s | 0.49 s | 8.01 s | 2.5 | 40.8 | 0.9190 / 0.9062 / 0.9090 |

"N times faster" = the other library's time divided by fugaxml's: 4.2
means fugaxml takes 4.2 times less time. The River columns also use
end-to-end times (they include converting each row to a `dict`).

* **Speed**: 2.5 to 9.1 times faster than CapyMOA with one thread and
  8.9 to 14.7 with four threads on ARF. Counting only the evaluation loop
  (without data reading), the advantage on NB and HT rises to 8.7–46 times faster; on ARF it barely
  changes. The tightest case is single-threaded ARF (4.6 times faster), dominated by the
  evaluation of split candidates, which uses the same formulas as MOA.
* **Quality**: equal to or better than CapyMOA and River in every row except
  two, explained below.
  * Against CapyMOA: NB matches to four decimals; HT is equal or
    better (up to +0.013 on `mixed`); ARF is better (0.9934 versus 0.9878 on
    `rbf20`) because MOA gives every tree the same sequence of feature
    subspaces (`docs/DECISIONS.md`, item 3).
  * Missing values: for training, MOA discards the instances that lack the
    attribute of a split node, and predicts them with that node's counts.
    fugaxml averages the branches when predicting and uses them for training
    (`missing_split`, item 7). On `mixed` (5 % missing) the Hoeffding
    Tree goes from 0.9062 (MOA) to 0.9190, above River (0.9090).
  * OzaBag on `rbf20` (0.9183 versus 0.9186 for CapyMOA and 0.9213 for River):
    this is seed noise. With 40 seeds fugaxml gives 0.9204 ± 0.0036 and
    River, with 13, 0.9203 ± 0.0032 (`ozabag_seeds.json`).
  * NB on `mixed` against River (0.7831 versus 0.7951): River's `GaussianNB`
    treats nominal features as numeric. Declaring them
    numeric, fugaxml gives exactly 0.7951, with worse log loss (0.610
    versus 0.568); it is a schema choice, not a different model
    (item 8).
  * With `nb_zero_fallback=False` and `missing_split="stop"`, in the test with
    10 % missing values the Hoeffding Tree gives the same predictions as
    CapyMOA on 100 % of the instances.
* **Per-sample latency** (predict + train from Python, `rbf20`):
  Hoeffding Tree p50 1.2 µs / p99 1.3 µs (CapyMOA 12.7 / 23.3 µs; River
  67.5 / 77.7 µs); ARF (100 trees) p50 347 µs / p99 504 µs (CapyMOA 1,496 / 3,855 µs;
  River 1,182 / 1,515 µs).
* **Startup**: importing fugaxml is instantaneous; CapyMOA takes 1.30 s
  (JVM startup) and River 0.47 s.

## CPU and memory used

CPU = user + system seconds of all threads of the process, from the start
of data reading until the end of the evaluation (median). For
CapyMOA it includes the JVM's JIT and garbage-collection threads, which
live in the same process. "Busy cores" = CPU / wall-clock time. Max RSS
= peak resident memory of the whole process (interpreter, data,
runtime and model).

| Dataset | Model | Threads | CPU fugaxml | CPU CapyMOA | CPU River | fugaxml uses N times less CPU than CapyMOA | fugaxml uses N times less CPU than River | Busy cores (fugaxml / CapyMOA) | Max RSS fugaxml | Max RSS CapyMOA | Max RSS River |
|---|---|---:|---:|---:|---:|---:|---:|---|---:|---:|---:|
| rbf20 | Naive Bayes | 1 | 0.52 s | 3.52 s | 21.8 s | 6.7 | 41.8 | 1.00 / 1.62 | 133 MiB | 618 MiB | 407 MiB |
| rbf20 | Hoeffding Tree | 1 | 0.55 s | 4.40 s | 15.5 s | 8.0 | 28.0 | 1.00 / 1.56 | 134 MiB | 594 MiB | 412 MiB |
| rbf20 | OzaBag (10 models) | 1 | 1.12 s | 7.64 s | 75.6 s | 6.8 | 67.5 | 1.00 / 1.32 | 134 MiB | 614 MiB | 316 MiB |
| rbf20 | ARF (100 trees) | 1 | 25.7 s | 135.1 s | 122.9 s | 5.3 | 4.8 | 1.00 / 1.18 | 134 MiB | 1,162 MiB | 279 MiB |
| rbf20 | ARF (100 trees) | 4 | 27.5 s | 155.7 s | – | 5.7 | – | 3.71 / 2.36 | 160 MiB | 1,509 MiB | – |
| sea | Naive Bayes | 1 | 0.10 s | 1.98 s | 14.8 s | 19.3 | 145 | 1.00 / 2.18 | 46 MiB | 771 MiB | 197 MiB |
| sea | Hoeffding Tree | 1 | 0.11 s | 2.12 s | 4.27 s | 19.0 | 38.1 | 1.00 / 2.09 | 44 MiB | 818 MiB | 198 MiB |
| sea | OzaBag (10 models) | 1 | 0.23 s | 1.79 s | 20.1 s | 7.8 | 87.6 | 1.00 / 2.17 | 46 MiB | 767 MiB | 167 MiB |
| sea | ARF (100 trees) | 1 | 6.94 s | 55.7 s | 56.9 s | 8.0 | 8.2 | 1.00 / 1.21 | 88 MiB | 1,312 MiB | 188 MiB |
| sea | ARF (100 trees) | 4 | 7.39 s | 68.3 s | – | 9.2 | – | 3.67 / 2.31 | 144 MiB | 1,707 MiB | – |
| mixed | Naive Bayes | 1 | 0.15 s | 1.35 s | 16.6 s | 8.9 | 110 | 1.00 / 3.39 | 52 MiB | 639 MiB | 235 MiB |
| mixed | Hoeffding Tree | 1 | 0.20 s | 1.51 s | 8.01 s | 7.7 | 40.8 | 1.00 / 3.04 | 52 MiB | 616 MiB | 240 MiB |

* **CPU**: with one algorithm thread fugaxml uses between 5.3 and 19.3 times
  less CPU than CapyMOA and between 4.8 and 145 times less than River. The advantage
  in CPU is larger than in wall-clock time because the JVM uses extra threads: with
  "one thread" CapyMOA keeps 1.2 to 3.4 cores busy; fugaxml and River, 1.00.
* **With 4 threads on ARF** fugaxml keeps 3.7 cores busy and uses 7 % more
  total CPU than with one (27.5 s versus 25.7 s on `rbf20`) in exchange for
  taking 3.5 times less time; CapyMOA keeps 2.3 cores busy and uses 5.7–9.2 times more
  CPU than fugaxml.
* **Memory**: 44–134 MiB peak versus 594–1,312 MiB for CapyMOA and
  167–412 MiB for River, with one thread. Most of fugaxml's RSS is
  the loaded dataset itself; the 100-tree ARF model takes 34–48 MiB and
  a Hoeffding Tree less than 0.3 MiB. CapyMOA's RSS includes the JVM
  heap, whose maximum size the JVM chooses from the machine's RAM (it was not
  limited with `-Xmx`), and its warm-up evaluation: it is what it takes as
  used by default, not the minimum it could run with.

Limitations of these figures: a single machine (virtual and shared), synthetic
data, River with a single repetition, and seeds not comparable across
languages (ensembles are compared by means). Training and prediction
separately were measured only for the Hoeffding Tree, and in CapyMOA and River
by calling instance by instance from Python.
