# Rust usage

```rust
use std::sync::Arc;
use fugaxml::{data, Classifier, HoeffdingTree, HoeffdingTreeConfig, Persist, PrequentialEvaluator};

let d = data::read_arff("benchmarks/data/sea.arff")?;
let mut tree = HoeffdingTree::new(Arc::new(d.schema.clone()), HoeffdingTreeConfig::default())?;
let mut eval = PrequentialEvaluator::new(d.schema.n_classes(), 10_000);
eval.process(&mut tree, &d.x, &d.y, None)?;
println!("{:.4} {:.0} inst/s", eval.cumulative().accuracy(), eval.instances_per_second());

let mut proba = vec![0.0; d.schema.n_classes()];
tree.predict_proba_into(d.row(0), &mut proba);     // no memory allocations
tree.learn(d.row(0), d.y[0] as usize, 1.0);

tree.save("tree.fxm")?;
let restored = HoeffdingTree::load("tree.fxm")?;
```
