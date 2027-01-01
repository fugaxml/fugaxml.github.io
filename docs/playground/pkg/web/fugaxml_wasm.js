/* @ts-self-types="./fugaxml_wasm.d.ts" */

/**
 * An online anomaly detector: higher scores are more anomalous.
 * `new AnomalyDetector(name, schema, params)`; the target of the schema is not used.
 */
export class AnomalyDetector {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        AnomalyDetectorFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_anomalydetector_free(ptr, 0);
    }
    /**
     * @param {Float64Array | number[]} x
     */
    learn(x) {
        const ptr0 = passArrayF64ToWasm0(x, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.anomalydetector_learn(this.__wbg_ptr, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * @returns {number}
     */
    get modelBytes() {
        const ret = wasm.anomalydetector_modelBytes(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @returns {string}
     */
    get name() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.anomalydetector_name(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {AnomalyDetectorName} name
     * @param {Schema} schema
     * @param {Params} [params]
     */
    constructor(name, schema, params) {
        _assertClass(schema, Schema);
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.anomalydetector_new(ptr0, len0, schema.__wbg_ptr, isLikeNone(params) ? 0 : addToExternrefTable0(params));
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        this.__wbg_ptr = ret[0];
        AnomalyDetectorFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    reset() {
        wasm.anomalydetector_reset(this.__wbg_ptr);
    }
    /**
     * The score of `x`, then learning from it.
     * @param {Float64Array | number[]} x
     * @returns {number}
     */
    scoreThenLearn(x) {
        const ptr0 = passArrayF64ToWasm0(x, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.anomalydetector_scoreThenLearn(this.__wbg_ptr, ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0];
    }
    /**
     * @param {Float64Array | number[]} x
     * @returns {number}
     */
    score(x) {
        const ptr0 = passArrayF64ToWasm0(x, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.anomalydetector_score(this.__wbg_ptr, ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0];
    }
}
if (Symbol.dispose) AnomalyDetector.prototype[Symbol.dispose] = AnomalyDetector.prototype.free;

/**
 * An online classifier. `new Classifier(name, schema, params)`.
 */
export class Classifier {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        ClassifierFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_classifier_free(ptr, 0);
    }
    /**
     * Learns one instance: its features and the index of its class.
     * @param {Float64Array | number[]} x
     * @param {number} y
     * @param {number | null} [weight]
     */
    learn(x, y, weight) {
        const val2 = +y;
        const val3 = +(isLikeNone(weight) ? 0 : weight);
        const ptr0 = passArrayF64ToWasm0(x, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.classifier_learn(this.__wbg_ptr, ptr0, len0, val2, !isLikeNone(weight), val3);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Approximate bytes of the model.
     * @returns {number}
     */
    get modelBytes() {
        const ret = wasm.classifier_modelBytes(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @returns {string}
     */
    get name() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.classifier_name(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {ClassifierName} name
     * @param {Schema} schema
     * @param {Params} [params]
     */
    constructor(name, schema, params) {
        _assertClass(schema, Schema);
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.classifier_new(ptr0, len0, schema.__wbg_ptr, isLikeNone(params) ? 0 : addToExternrefTable0(params));
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        this.__wbg_ptr = ret[0];
        ClassifierFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * The probability of each class.
     * @param {Float64Array | number[]} x
     * @returns {Float64Array}
     */
    predictProba(x) {
        const ptr0 = passArrayF64ToWasm0(x, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.classifier_predictProba(this.__wbg_ptr, ptr0, len0);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        var v2 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v2;
    }
    /**
     * The index of the most probable class.
     * @param {Float64Array | number[]} x
     * @returns {number}
     */
    predict(x) {
        const ptr0 = passArrayF64ToWasm0(x, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.classifier_predict(this.__wbg_ptr, ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0] >>> 0;
    }
    /**
     * Forgets what it learned; the parameters stay.
     */
    reset() {
        wasm.classifier_reset(this.__wbg_ptr);
    }
}
if (Symbol.dispose) Classifier.prototype[Symbol.dispose] = Classifier.prototype.free;

/**
 * An online clusterer of instances without labels. `new Clusterer(name, schema, params)`;
 * the target of the schema is not used, and a nominal feature counts as the number of its category.
 */
export class Clusterer {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        ClustererFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_clusterer_free(ptr, 0);
    }
    /**
     * Instances learned.
     * @returns {number}
     */
    get instances() {
        const ret = wasm.clusterer_instances(this.__wbg_ptr);
        return ret;
    }
    /**
     * Learns one instance; every value must be a finite number.
     * @param {Float64Array | number[]} x
     */
    learn(x) {
        const ptr0 = passArrayF64ToWasm0(x, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.clusterer_learn(this.__wbg_ptr, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * The clusters of the offline step over the micro-clusters; undefined for an algorithm without one.
     * @returns {Clusters | undefined}
     */
    macroClusters() {
        const ret = wasm.clusterer_macroClusters(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return takeFromExternrefTable0(ret[0]);
    }
    /**
     * The micro-clusters now: empty until the algorithm has seen enough instances.
     * @returns {Clusters}
     */
    microClusters() {
        const ret = wasm.clusterer_microClusters(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return takeFromExternrefTable0(ret[0]);
    }
    /**
     * @returns {number}
     */
    get modelBytes() {
        const ret = wasm.clusterer_modelBytes(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @returns {string}
     */
    get name() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.clusterer_name(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {ClustererName} name
     * @param {Schema} schema
     * @param {Params} [params]
     */
    constructor(name, schema, params) {
        _assertClass(schema, Schema);
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.clusterer_new(ptr0, len0, schema.__wbg_ptr, isLikeNone(params) ? 0 : addToExternrefTable0(params));
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        this.__wbg_ptr = ret[0];
        ClustererFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    reset() {
        wasm.clusterer_reset(this.__wbg_ptr);
    }
}
if (Symbol.dispose) Clusterer.prototype[Symbol.dispose] = Clusterer.prototype.free;

/**
 * A drift detector over a stream of numbers (usually 0 for a right
 * prediction and 1 for a wrong one). `new DriftDetector(name, params)`.
 */
export class DriftDetector {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        DriftDetectorFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_driftdetector_free(ptr, 0);
    }
    /**
     * The current estimate of the mean of the values.
     * @returns {number}
     */
    get estimation() {
        const ret = wasm.driftdetector_estimation(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {string}
     */
    get name() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.driftdetector_name(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {DriftDetectorName} name
     * @param {Params} [params]
     */
    constructor(name, params) {
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.driftdetector_new(ptr0, len0, isLikeNone(params) ? 0 : addToExternrefTable0(params));
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        this.__wbg_ptr = ret[0];
        DriftDetectorFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    reset() {
        wasm.driftdetector_reset(this.__wbg_ptr);
    }
    /**
     * Takes one value; true if a drift is signalled at it.
     * @param {number} value
     * @returns {boolean}
     */
    update(value) {
        const ret = wasm.driftdetector_update(this.__wbg_ptr, value);
        return ret !== 0;
    }
}
if (Symbol.dispose) DriftDetector.prototype[Symbol.dispose] = DriftDetector.prototype.free;

/**
 * Test-then-train over a stream, a slice at a time: each instance is
 * predicted, scored, and then learned. Call `run(n)` again and again; in
 * between, a page can draw `metrics()` and `windows()`.
 *
 * `Prequential.classification(stream, classifier, windowSize, detector)`,
 * `.regression(stream, regressor, windowSize)`, `.anomaly(stream, detector,
 * windowSize, anomalyClass)` and `.clustering(stream, clusterer,
 * windowSize)`: the stream and the learner are consumed. With a drift
 * `detector`, it is fed 1 for each wrong prediction and 0 for each right
 * one, and `drifts()` holds the instances at which it signalled.
 */
export class Prequential {
    static __wrap(ptr) {
        const obj = Object.create(Prequential.prototype);
        obj.__wbg_ptr = ptr;
        PrequentialFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        PrequentialFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_prequential_free(ptr, 0);
    }
    /**
     * Evaluates an anomaly detector on a stream with classes: each
     * instance is scored and then learned, and the scores are compared
     * with whether the instance was of the class `anomalyClass` (its
     * index; the last class by default). The labels are never shown to the
     * detector. Every score is kept until the end, 12 bytes an instance.
     * @param {Stream} stream
     * @param {AnomalyDetector} detector
     * @param {number | null} [window_size]
     * @param {number | null} [anomaly_class]
     * @returns {Prequential}
     */
    static anomaly(stream, detector, window_size, anomaly_class) {
        const val3 = +(isLikeNone(window_size) ? Number.MAX_SAFE_INTEGER : (window_size) >>> 0);
        const val4 = +(isLikeNone(anomaly_class) ? Number.MAX_SAFE_INTEGER : (anomaly_class) >>> 0);
        let ptr0, ptr1;
        try {
            _assertClass(stream, Stream);
            ptr0 = stream.__destroy_into_raw();
            _assertClass(detector, AnomalyDetector);
            ptr1 = detector.__destroy_into_raw();
        } catch (e) {
            if (ptr1) wasm.__wbg_anomalydetector_free(ptr1, 1);
            if (ptr0) wasm.__wbg_stream_free(ptr0, 1);
            throw e;
        }
        const ret = wasm.prequential_anomaly(ptr0, ptr1, val3, val4);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return Prequential.__wrap(ret[0]);
    }
    /**
     * Evaluates a classifier.
     * @param {Stream} stream
     * @param {Classifier} classifier
     * @param {number | null} [window_size]
     * @param {DriftDetector | null} [detector]
     * @returns {Prequential}
     */
    static classification(stream, classifier, window_size, detector) {
        const val4 = +(isLikeNone(window_size) ? Number.MAX_SAFE_INTEGER : (window_size) >>> 0);
        let ptr0, ptr1, ptr2 = 0;
        try {
            _assertClass(stream, Stream);
            ptr0 = stream.__destroy_into_raw();
            _assertClass(classifier, Classifier);
            ptr1 = classifier.__destroy_into_raw();
            if (!isLikeNone(detector)) {
                _assertClass(detector, DriftDetector);
                ptr2 = detector.__destroy_into_raw();
            }
        } catch (e) {
            if (ptr2) wasm.__wbg_driftdetector_free(ptr2, 1);
            if (ptr1) wasm.__wbg_classifier_free(ptr1, 1);
            if (ptr0) wasm.__wbg_stream_free(ptr0, 1);
            throw e;
        }
        const ret = wasm.prequential_classification(ptr0, ptr1, val4, ptr2);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return Prequential.__wrap(ret[0]);
    }
    /**
     * Evaluates a clusterer: each window of instances is learned, and then
     * measured against the micro-clusters at its end (`metrics()`). An
     * instance with a missing value is neither learned nor measured.
     * @param {Stream} stream
     * @param {Clusterer} clusterer
     * @param {number | null} [window_size]
     * @returns {Prequential}
     */
    static clustering(stream, clusterer, window_size) {
        const val3 = +(isLikeNone(window_size) ? Number.MAX_SAFE_INTEGER : (window_size) >>> 0);
        let ptr0, ptr1;
        try {
            _assertClass(stream, Stream);
            ptr0 = stream.__destroy_into_raw();
            _assertClass(clusterer, Clusterer);
            ptr1 = clusterer.__destroy_into_raw();
        } catch (e) {
            if (ptr1) wasm.__wbg_clusterer_free(ptr1, 1);
            if (ptr0) wasm.__wbg_stream_free(ptr0, 1);
            throw e;
        }
        const ret = wasm.prequential_clustering(ptr0, ptr1, val3);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return Prequential.__wrap(ret[0]);
    }
    /**
     * The instances (counted from 1) at which the detector signalled a drift.
     * @returns {Float64Array}
     */
    drifts() {
        const ret = wasm.prequential_drifts(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * Instances processed so far.
     * @returns {number}
     */
    get instances() {
        const ret = wasm.prequential_instances(this.__wbg_ptr);
        return ret;
    }
    /**
     * Over everything so far. Classification: `accuracy`, `kappa`,
     * `kappaTemporal`, `kappaM`, `macroF1`, `macroPrecision` and
     * `macroRecall`, all in percent as in the Python API. Regression:
     * `mae`, `rmse`, `r2`. Anomaly detection: `auc` (0 to 1) and
     * `anomalies`. Clustering: `microClusters`, `macroClusters`, `ssq` and
     * `purity` over the windows completed. A metric that is not defined
     * yet is null.
     * @returns {ClassificationMetrics | RegressionMetrics | AnomalyMetrics | ClusteringMetrics}
     */
    metrics() {
        const ret = wasm.prequential_metrics(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return takeFromExternrefTable0(ret[0]);
    }
    /**
     * Approximate bytes of the model now.
     * @returns {number}
     */
    get modelBytes() {
        const ret = wasm.prequential_modelBytes(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * Evaluates a regressor.
     * @param {Stream} stream
     * @param {Regressor} regressor
     * @param {number | null} [window_size]
     * @returns {Prequential}
     */
    static regression(stream, regressor, window_size) {
        const val3 = +(isLikeNone(window_size) ? Number.MAX_SAFE_INTEGER : (window_size) >>> 0);
        let ptr0, ptr1;
        try {
            _assertClass(stream, Stream);
            ptr0 = stream.__destroy_into_raw();
            _assertClass(regressor, Regressor);
            ptr1 = regressor.__destroy_into_raw();
        } catch (e) {
            if (ptr1) wasm.__wbg_regressor_free(ptr1, 1);
            if (ptr0) wasm.__wbg_stream_free(ptr0, 1);
            throw e;
        }
        const ret = wasm.prequential_regression(ptr0, ptr1, val3);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return Prequential.__wrap(ret[0]);
    }
    /**
     * Processes up to `n` instances and returns how many it did: fewer
     * than `n` (0 in the end) when the stream has no more.
     * @param {number} n
     * @returns {number}
     */
    run(n) {
        const ret = wasm.prequential_run(this.__wbg_ptr, n);
        return ret >>> 0;
    }
    /**
     * One value for each window of `windowSize` instances completed: the
     * accuracy in percent (classification), the RMSE (regression), the AUC
     * (anomaly detection) or the mean squared distance to the nearest
     * micro-cluster (clustering) inside it; NaN where it is not defined.
     * @returns {Float64Array}
     */
    windows() {
        const ret = wasm.prequential_windows(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
}
if (Symbol.dispose) Prequential.prototype[Symbol.dispose] = Prequential.prototype.free;

/**
 * An online regressor. `new Regressor(name, schema, params)`.
 */
export class Regressor {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        RegressorFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_regressor_free(ptr, 0);
    }
    /**
     * @param {Float64Array | number[]} x
     * @param {number} y
     * @param {number | null} [weight]
     */
    learn(x, y, weight) {
        const val2 = +y;
        const val3 = +(isLikeNone(weight) ? 0 : weight);
        const ptr0 = passArrayF64ToWasm0(x, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.regressor_learn(this.__wbg_ptr, ptr0, len0, val2, !isLikeNone(weight), val3);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * @returns {number}
     */
    get modelBytes() {
        const ret = wasm.regressor_modelBytes(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @returns {string}
     */
    get name() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.regressor_name(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {RegressorName} name
     * @param {Schema} schema
     * @param {Params} [params]
     */
    constructor(name, schema, params) {
        _assertClass(schema, Schema);
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.regressor_new(ptr0, len0, schema.__wbg_ptr, isLikeNone(params) ? 0 : addToExternrefTable0(params));
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        this.__wbg_ptr = ret[0];
        RegressorFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @param {Float64Array | number[]} x
     * @returns {number}
     */
    predict(x) {
        const ptr0 = passArrayF64ToWasm0(x, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.regressor_predict(this.__wbg_ptr, ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0];
    }
    reset() {
        wasm.regressor_reset(this.__wbg_ptr);
    }
}
if (Symbol.dispose) Regressor.prototype[Symbol.dispose] = Regressor.prototype.free;

/**
 * The columns of a stream: features (numeric, or nominal with their
 * categories) and the target (classes, or a number).
 */
export class Schema {
    static __wrap(ptr) {
        const obj = Object.create(Schema.prototype);
        obj.__wbg_ptr = ptr;
        SchemaFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        SchemaFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_schema_free(ptr, 0);
    }
    /**
     * The categories of feature `index`; empty for a numeric one.
     * @param {number} index
     * @returns {string[]}
     */
    categoriesOf(index) {
        const ret = wasm.schema_categoriesOf(this.__wbg_ptr, index);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]);
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * The index of a class label, or of a number given as the index.
     * @param {string | number} label
     * @returns {number}
     */
    classIndex(label) {
        const ret = wasm.schema_classIndex(this.__wbg_ptr, label);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0] >>> 0;
    }
    /**
     * The class labels; undefined for a regression schema.
     * @returns {string[] | undefined}
     */
    get classNames() {
        const ret = wasm.schema_classNames(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getArrayJsValueFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        }
        return v1;
    }
    /**
     * A classification schema. `features`: an array of names (numeric
     * columns) or of `{name, categories}` (nominal ones); `classes`: the
     * class labels.
     * @param {Feature[]} features
     * @param {string[]} classes
     * @returns {Schema}
     */
    static classification(features, classes) {
        const ptr0 = passArrayJsValueToWasm0(classes, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.schema_classification(features, ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return Schema.__wrap(ret[0]);
    }
    /**
     * A row of numbers and category names as the numbers a learner takes:
     * a category becomes its index; null, undefined, an empty string and a
     * category the schema does not declare become NaN (a missing value).
     * @param {(number | string | null | undefined)[]} row
     * @returns {Float64Array}
     */
    encode(row) {
        const ptr0 = passArrayJsValueToWasm0(row, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.schema_encode(this.__wbg_ptr, ptr0, len0);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        var v2 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v2;
    }
    /**
     * @returns {string[]}
     */
    get featureNames() {
        const ret = wasm.schema_featureNames(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]);
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @returns {boolean}
     */
    get isRegression() {
        const ret = wasm.schema_isRegression(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @returns {number}
     */
    get nFeatures() {
        const ret = wasm.schema_nFeatures(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * A regression schema (the target is a number).
     * @param {Feature[]} features
     * @returns {Schema}
     */
    static regression(features) {
        const ret = wasm.schema_regression(features);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return Schema.__wrap(ret[0]);
    }
}
if (Symbol.dispose) Schema.prototype[Symbol.dispose] = Schema.prototype.free;

/**
 * A stream of instances: a synthetic generator, two streams joined by a
 * concept drift, or rows of your own.
 */
export class Stream {
    static __wrap(ptr) {
        const obj = Object.create(Stream.prototype);
        obj.__wbg_ptr = ptr;
        StreamFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        StreamFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_stream_free(ptr, 0);
    }
    /**
     * `before` until around instance `position`, then `after`: instance
     * `t` comes from `after` with probability `1 / (1 + exp(-4 (t - position) / width))`.
     * A `width` of 0 changes at once. Both streams are consumed: they
     * cannot be used afterwards. They must have the same columns.
     * @param {Stream} before
     * @param {Stream} after
     * @param {number} position
     * @param {number} width
     * @param {number | null} [seed]
     * @returns {Stream}
     */
    static drift(before, after, position, width, seed) {
        const val3 = +position;
        const val4 = +width;
        const val5 = +(isLikeNone(seed) ? 0 : seed);
        let ptr0, ptr1;
        try {
            _assertClass(before, Stream);
            ptr0 = before.__destroy_into_raw();
            _assertClass(after, Stream);
            ptr1 = after.__destroy_into_raw();
        } catch (e) {
            if (ptr1) wasm.__wbg_stream_free(ptr1, 1);
            if (ptr0) wasm.__wbg_stream_free(ptr0, 1);
            throw e;
        }
        const ret = wasm.stream_drift(ptr0, ptr1, val3, val4, !isLikeNone(seed), val5);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return Stream.__wrap(ret[0]);
    }
    /**
     * A stream over rows of your own, already as numbers (see
     * `Schema.encode`): `x` holds the rows one after another, `y` the class
     * index or the target of each.
     * @param {Schema} schema
     * @param {Float64Array | number[]} x
     * @param {Float64Array | number[]} y
     * @returns {Stream}
     */
    static fromArrays(schema, x, y) {
        _assertClass(schema, Schema);
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passArrayF64ToWasm0(x, wasm.__wbindgen_malloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passArrayF64ToWasm0(y, wasm.__wbindgen_malloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 8, 8); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 8, 8); }
            throw e;
        }
        const ret = wasm.stream_fromArrays(schema.__wbg_ptr, ptr0, len0, ptr1, len1);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return Stream.__wrap(ret[0]);
    }
    /**
     * A stream over the text of a CSV file with a header line. The target
     * is the column named `target` (the last one if not given). A column
     * is numeric when every value of it is a number or empty; otherwise it
     * is nominal, with its values sorted as categories. A target that is
     * not numeric, or `classification: true`, makes it a classification
     * stream. Empty values and `?` are missing values in a feature; a row
     * without target is an error.
     * @param {string} text
     * @param {string | null} [target]
     * @param {boolean | null} [classification]
     * @param {string | null} [delimiter]
     * @returns {Stream}
     */
    static fromCsv(text, target, classification, delimiter) {
        let ptr0, len0, ptr1, len1, ptr2, len2;
        try {
            ptr0 = passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = isLikeNone(target) ? 0 : passStringToWasm0(target, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
            ptr2 = isLikeNone(delimiter) ? 0 : passStringToWasm0(delimiter, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len2 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 1, 1); }
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.stream_fromCsv(ptr0, len0, ptr1, len1, isLikeNone(classification) ? 0xFFFFFF : classification ? 1 : 0, ptr2, len2);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return Stream.__wrap(ret[0]);
    }
    /**
     * A synthetic stream: a name of `catalog().generators` and its parameters.
     * @param {GeneratorName} name
     * @param {Params} [params]
     * @returns {Stream}
     */
    static generator(name, params) {
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.stream_generator(ptr0, len0, isLikeNone(params) ? 0 : addToExternrefTable0(params));
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return Stream.__wrap(ret[0]);
    }
    /**
     * Up to `n` instances: `{x, y, n}` where `x` is a Float64Array with the
     * rows one after another and `y` one with the class index or target of
     * each. `n` is smaller than asked at the end of rows in memory.
     * @param {number} n
     * @returns {Batch}
     */
    next(n) {
        const ret = wasm.stream_next(this.__wbg_ptr, n);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return takeFromExternrefTable0(ret[0]);
    }
    /**
     * `stream` with one class made rare: an instance of the class with
     * index `classIndex` is kept with probability `keep`, the others
     * always. For anomaly detection on a stream with classes. The stream
     * given is consumed.
     * @param {Stream} stream
     * @param {number} class_index
     * @param {number} keep
     * @param {number | null} [seed]
     * @returns {Stream}
     */
    static rare(stream, class_index, keep, seed) {
        const val2 = +class_index;
        const val3 = +keep;
        const val4 = +(isLikeNone(seed) ? 0 : seed);
        _assertClass(stream, Stream);
        var ptr0 = stream.__destroy_into_raw();
        const ret = wasm.stream_rare(ptr0, val2, val3, !isLikeNone(seed), val4);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return Stream.__wrap(ret[0]);
    }
    /**
     * Back to the first instance: the same sequence again.
     */
    restart() {
        wasm.stream_restart(this.__wbg_ptr);
    }
    /**
     * @returns {Schema}
     */
    get schema() {
        const ret = wasm.stream_schema(this.__wbg_ptr);
        return Schema.__wrap(ret);
    }
    /**
     * `stream` seen through a transform (a name of `catalog().transforms`):
     * each row updates the transform and comes out changed, so a learner
     * predicts and learns from the same representation. `OneHotEncoder`
     * changes the columns (`column=category`, all numeric): build the
     * learner with the `schema` of the new stream. The stream given is
     * consumed; call it again on the result for a second transform.
     * @param {Stream} stream
     * @param {TransformName} name
     * @param {Params} [params]
     * @returns {Stream}
     */
    static transformed(stream, name, params) {
        let ptr0, ptr1, len1;
        try {
            _assertClass(stream, Stream);
            ptr0 = stream.__destroy_into_raw();
            ptr1 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) wasm.__wbg_stream_free(ptr0, 1);
            throw e;
        }
        const ret = wasm.stream_transformed(ptr0, ptr1, len1, isLikeNone(params) ? 0 : addToExternrefTable0(params));
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return Stream.__wrap(ret[0]);
    }
}
if (Symbol.dispose) Stream.prototype[Symbol.dispose] = Stream.prototype.free;

/**
 * The names that can be built: `classifiers`, `regressors`, `anomalyDetectors`, `clusterers`, `driftDetectors`, `transforms`, `generators`.
 * @returns {Catalog}
 */
export function catalog() {
    const ret = wasm.catalog();
    if (ret[2]) {
        throw takeFromExternrefTable0(ret[1]);
    }
    return takeFromExternrefTable0(ret[0]);
}

/**
 * The parameters of a name of `catalog()` with their default values. `NoChange` and `StochasticGradientTree` are
 * a classifier and a regressor: both have the same parameters.
 * @param {string} name
 * @returns {Params}
 */
export function defaults(name) {
    const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.defaults(ptr0, len0);
    if (ret[2]) {
        throw takeFromExternrefTable0(ret[1]);
    }
    return takeFromExternrefTable0(ret[0]);
}

/**
 * The version of the library.
 * @returns {string}
 */
export function version() {
    let deferred1_0;
    let deferred1_1;
    try {
        const ret = wasm.version();
        deferred1_0 = ret[0];
        deferred1_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
    }
}
function __wbg_get_imports() {
    const import0 = {
        __proto__: null,
        __wbg_Error_208446807d0d1e30: function(arg0, arg1) {
            const ret = Error(getStringFromWasm0(arg0, arg1));
            return ret;
        },
        __wbg___wbindgen_is_null_c22311b1cc228e3a: function(arg0) {
            const ret = arg0 === null;
            return ret;
        },
        __wbg___wbindgen_is_undefined_be5b34249ff1fc15: function(arg0) {
            const ret = arg0 === undefined;
            return ret;
        },
        __wbg___wbindgen_number_get_934b640d0889af78: function(arg0, arg1) {
            const obj = arg1;
            const ret = typeof(obj) === 'number' ? obj : undefined;
            getDataViewMemory0().setFloat64((arg0 >>> 0) + 8 * 1, isLikeNone(ret) ? 0 : ret, true);
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 0, !isLikeNone(ret), true);
        },
        __wbg___wbindgen_string_get_7ce8eee7fd327545: function(arg0, arg1) {
            const obj = arg1;
            const ret = typeof(obj) === 'string' ? obj : undefined;
            var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            var len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 1, len1, true);
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 0, ptr1, true);
        },
        __wbg___wbindgen_throw_4c88d8bf264fd984: function(arg0, arg1) {
            throw new Error(getStringFromWasm0(arg0, arg1));
        },
        __wbg_new_cd4348290afae586: function() {
            const ret = new Object();
            return ret;
        },
        __wbg_new_from_slice_aaf85a9746711968: function(arg0, arg1) {
            const ret = new Float64Array(getArrayF64FromWasm0(arg0, arg1));
            return ret;
        },
        __wbg_parse_c3f72b5a24f83c01: function() { return handleError(function (arg0, arg1) {
            const ret = JSON.parse(getStringFromWasm0(arg0, arg1));
            return ret;
        }, arguments); },
        __wbg_set_2793479888329cb6: function() { return handleError(function (arg0, arg1, arg2) {
            const ret = Reflect.set(arg0, arg1, arg2);
            return ret;
        }, arguments); },
        __wbg_stringify_0a0fbf2ef722380a: function() { return handleError(function (arg0) {
            const ret = JSON.stringify(arg0);
            return ret;
        }, arguments); },
        __wbindgen_generic_0000000000000001: function(arg0) {
            // Cast intrinsic for `F64 -> Externref`.
            const ret = arg0;
            return ret;
        },
        __wbindgen_generic_0000000000000002: function(arg0, arg1) {
            // Cast intrinsic for `Ref(String) -> Externref`.
            const ret = getStringFromWasm0(arg0, arg1);
            return ret;
        },
        __wbindgen_init_externref_table: function() {
            const table = wasm.__wbindgen_externrefs;
            table.set(0, undefined);
            table.set(1024, undefined);
            table.set(1025, null);
            table.set(1026, true);
            table.set(1027, false);
        },
    };
    return {
        __proto__: null,
        "./fugaxml_wasm_bg.js": import0,
    };
}

const AnomalyDetectorFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_anomalydetector_free(ptr, 1));
const ClassifierFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_classifier_free(ptr, 1));
const ClustererFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_clusterer_free(ptr, 1));
const DriftDetectorFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_driftdetector_free(ptr, 1));
const PrequentialFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_prequential_free(ptr, 1));
const RegressorFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_regressor_free(ptr, 1));
const SchemaFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_schema_free(ptr, 1));
const StreamFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_stream_free(ptr, 1));

function addToExternrefTable0(obj) {
    const idx = wasm.__externref_table_alloc();
    wasm.__wbindgen_externrefs.set(idx, obj);
    return idx;
}

function _assertClass(instance, klass) {
    if (!(instance instanceof klass)) {
        throw new Error(`expected instance of ${klass.name}`);
    }
}

function getArrayF64FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getFloat64ArrayMemory0().subarray(ptr / 8, ptr / 8 + len);
}

function getArrayJsValueFromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    const mem = getDataViewMemory0();
    const result = [];
    for (let i = ptr; i < ptr + 4 * len; i += 4) {
        result.push(wasm.__wbindgen_externrefs.get(mem.getUint32(i, true)));
    }
    wasm.__externref_drop_slice(ptr, len);
    return result;
}

let cachedDataViewMemory0 = null;
function getDataViewMemory0() {
    if (cachedDataViewMemory0 === null || cachedDataViewMemory0.buffer.detached === true || (cachedDataViewMemory0.buffer.detached === undefined && cachedDataViewMemory0.buffer !== wasm.memory.buffer)) {
        cachedDataViewMemory0 = new DataView(wasm.memory.buffer);
    }
    return cachedDataViewMemory0;
}

let cachedFloat64ArrayMemory0 = null;
function getFloat64ArrayMemory0() {
    if (cachedFloat64ArrayMemory0 === null || cachedFloat64ArrayMemory0.byteLength === 0) {
        cachedFloat64ArrayMemory0 = new Float64Array(wasm.memory.buffer);
    }
    return cachedFloat64ArrayMemory0;
}

function getStringFromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return decodeText(getUint8ArrayMemory0().subarray(ptr, ptr + len));
}

let cachedUint8ArrayMemory0 = null;
function getUint8ArrayMemory0() {
    if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) {
        cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
    }
    return cachedUint8ArrayMemory0;
}

function handleError(f, args) {
    try {
        return f.apply(this, args);
    } catch (e) {
        const idx = addToExternrefTable0(e);
        wasm.__wbindgen_exn_store(idx);
    }
}

function isLikeNone(x) {
    return x === undefined || x === null;
}

function passArrayF64ToWasm0(arg, malloc) {
    const ptr = malloc(arg.length * 8, 8) >>> 0;
    getFloat64ArrayMemory0().set(arg, ptr / 8);
    WASM_VECTOR_LEN = arg.length;
    return ptr;
}

function passArrayJsValueToWasm0(array, malloc) {
    const ptr = malloc(array.length * 4, 4) >>> 0;
    for (let i = 0; i < array.length; i++) {
        const add = addToExternrefTable0(array[i]);
        getDataViewMemory0().setUint32(ptr + 4 * i, add, true);
    }
    WASM_VECTOR_LEN = array.length;
    return ptr;
}

function passStringToWasm0(arg, malloc, realloc) {
    if (realloc === undefined) {
        const buf = cachedTextEncoder.encode(arg);
        const ptr = malloc(buf.length, 1) >>> 0;
        getUint8ArrayMemory0().subarray(ptr, ptr + buf.length).set(buf);
        WASM_VECTOR_LEN = buf.length;
        return ptr;
    }

    let len = arg.length;
    let ptr = malloc(len, 1) >>> 0;

    const mem = getUint8ArrayMemory0();

    let offset = 0;

    for (; offset < len; offset++) {
        const code = arg.charCodeAt(offset);
        if (code > 0x7F) break;
        mem[ptr + offset] = code;
    }
    if (offset !== len) {
        if (offset !== 0) {
            arg = arg.slice(offset);
        }
        ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;
        const view = getUint8ArrayMemory0().subarray(ptr + offset, ptr + len);
        const ret = cachedTextEncoder.encodeInto(arg, view);

        offset += ret.written;
        ptr = realloc(ptr, len, offset, 1) >>> 0;
    }

    WASM_VECTOR_LEN = offset;
    return ptr;
}

function takeFromExternrefTable0(idx) {
    const value = wasm.__wbindgen_externrefs.get(idx);
    wasm.__externref_table_dealloc(idx);
    return value;
}

let cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true });
cachedTextDecoder.decode();
const MAX_SAFARI_DECODE_BYTES = 2146435072;
let numBytesDecoded = 0;
function decodeText(bytes) {
    numBytesDecoded += bytes.length;
    if (numBytesDecoded >= MAX_SAFARI_DECODE_BYTES) {
        cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true });
        cachedTextDecoder.decode();
        numBytesDecoded = bytes.length;
    }
    return cachedTextDecoder.decode(bytes);
}

const cachedTextEncoder = new TextEncoder();

if (!('encodeInto' in cachedTextEncoder)) {
    cachedTextEncoder.encodeInto = function (arg, view) {
        const buf = cachedTextEncoder.encode(arg);
        view.set(buf);
        return {
            read: arg.length,
            written: buf.length
        };
    };
}

let WASM_VECTOR_LEN = 0;

let wasmModule, wasmInstance, wasm;
function __wbg_finalize_init(instance, module) {
    wasmInstance = instance;
    wasm = instance.exports;
    wasmModule = module;
    cachedDataViewMemory0 = null;
    cachedFloat64ArrayMemory0 = null;
    cachedUint8ArrayMemory0 = null;
    wasm.__wbindgen_start();
    return wasm;
}

async function __wbg_load(module, imports) {
    if (typeof Response === 'function' && module instanceof Response) {
        if (!module.ok) {
            throw new Error(`failed to fetch Wasm: ${module.status} ${module.statusText} fetching '${module.url}'`);
        }

        if (typeof WebAssembly.instantiateStreaming === 'function') {
            try {
                return await WebAssembly.instantiateStreaming(module, imports);
            } catch (e) {
                const validResponse = expectedResponseType(module.type);

                if (validResponse && module.headers.get('Content-Type') !== 'application/wasm') {
                    console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e);

                } else { throw e; }
            }
        }

        const bytes = await module.arrayBuffer();
        return await WebAssembly.instantiate(bytes, imports);
    } else {
        const instance = await WebAssembly.instantiate(module, imports);

        if (instance instanceof WebAssembly.Instance) {
            return { instance, module };
        } else {
            return instance;
        }
    }

    function expectedResponseType(type) {
        switch (type) {
            case 'basic': case 'cors': case 'default': return true;
        }
        return false;
    }
}

function initSync(module) {
    if (wasm !== undefined) return wasm;


    if (module !== undefined) {
        if (Object.getPrototypeOf(module) === Object.prototype) {
            ({module} = module)
        } else {
            console.warn('using deprecated parameters for `initSync()`; pass a single object instead')
        }
    }

    const imports = __wbg_get_imports();
    if (!(module instanceof WebAssembly.Module)) {
        module = new WebAssembly.Module(module);
    }
    const instance = new WebAssembly.Instance(module, imports);
    return __wbg_finalize_init(instance, module);
}

let __wbg_init_promise;
async function __wbg_init(module_or_path) {
    if (wasm !== undefined) return wasm;
    if (__wbg_init_promise === undefined) {
        __wbg_init_promise = __wbg_init_once(module_or_path);
        __wbg_init_promise.catch(() => { __wbg_init_promise = undefined; });
    }
    return __wbg_init_promise;
}

async function __wbg_init_once(module_or_path) {

    if (module_or_path !== undefined) {
        if (Object.getPrototypeOf(module_or_path) === Object.prototype) {
            ({module_or_path} = module_or_path)
        } else {
            console.warn('using deprecated parameters for the initialization function; pass a single object instead')
        }
    }

    if (module_or_path === undefined) {
        module_or_path = new URL('fugaxml_wasm_bg.wasm', import.meta.url);
    }
    const imports = __wbg_get_imports();

    if (typeof module_or_path === 'string' || (typeof Request === 'function' && module_or_path instanceof Request) || (typeof URL === 'function' && module_or_path instanceof URL)) {
        module_or_path = fetch(module_or_path);
    }

    const { instance, module } = await __wbg_load(await module_or_path, imports);

    return __wbg_finalize_init(instance, module);
}

export { initSync, __wbg_init as default };
