---
description: "This project is inspired by CapyMOA and would not exist without it. We reproduce its Python API (schemas, streams, prequential_evaluation, model names and..."
---

# Acknowledgements and licence

This project is inspired by **[CapyMOA](https://capymoa.org)** and would not
exist without it. We reproduce its Python API (schemas, streams,
`prequential_evaluation`, model names and parameters) so that switching
between the two libraries only takes changing the imports, and its Python
code (BSD-3) is the basis of several of our modules. Its results have also
been the reference against which every algorithm here was measured. Thanks to
its authors and to the CapyMOA community.

Thanks as well to:

* **[MOA](https://moa.cms.waikato.ac.nz)** (Massive Online Analysis, University
  of Waikato), where many of the stream-learning algorithms reimplemented here
  were first implemented, and which remains the reference standard of the
  field.
* **[River](https://riverml.xyz)**, for showing that online learning in Python
  can be pleasant to use, and for serving as a point of comparison.
* The authors of the papers each algorithm is based on, cited in the
  documentation of each module and in [`docs/DECISIONS.md`](decisions.md).

This project is not affiliated with or endorsed by CapyMOA, MOA or River.

## License

GNU General Public License v3.0 or later (`GPL-3.0-or-later`); full text in
[`LICENSE`](https://github.com/joseEnrique/fugaxml/blob/main/LICENSE). Some parts port code from CapyMOA (BSD-3) and from the
`rrcf` package (MIT); their copyright notices are in
[`THIRD_PARTY_NOTICES`](https://github.com/joseEnrique/fugaxml/blob/main/THIRD_PARTY_NOTICES).
