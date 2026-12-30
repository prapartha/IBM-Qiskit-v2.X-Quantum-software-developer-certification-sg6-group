# Multi-select drills: C1000-179

Practice for the "choose two/three" format, which the timed mocks do not contain. **Separate from the protected mocks.** Original items; no exam content. Answers are in `MULTISELECT_DRILLS_KEY.md`: do not open it until you have committed to answers.

Time yourself: 79 seconds per item is exam pace.

Verified by execution on 2026-09-25 with qiskit 2.3.1, qiskit-ibm-runtime 0.46.1. Layout seed 6. Regenerate with `python drills/multiselect_drills.py`.


## 1. Perform quantum operations

Consider `p` below. Which TWO statements are true?


```python
p = Pauli("XYZ")
```

- **A.** `p == Pauli("ZYX")`.
- **B.** `p.to_matrix()` has shape (8, 8).
- **C.** `p[0]` equals `Pauli("X")`.
- **D.** `p[0]` equals `Pauli("Z")`: qubit 0 is acted on by Z.
- **E.** `p.phase` is 3, a phase of -i.

## 2. Perform quantum operations

Which TWO pairs commute, i.e. `Pauli(a).commutes(Pauli(b))` is True?

- **A.** `ZZZ` and `XXI`
- **B.** `XI` and `ZI`
- **C.** `XZ` and `ZZ`
- **D.** `IY` and `IX`
- **E.** `XY` and `YX`

## 3. Perform quantum operations

Consider `op` below. Which TWO statements are true?


```python
op = SparsePauliOp.from_list([("XI", 1), ("XI", 2), ("ZZ", 3)])
```

- **A.** After `op.simplify()`, the coefficient of `XI` is 2.
- **B.** `len(op.simplify())` is 2.
- **C.** `len(op)` is 3 before simplification.
- **D.** `op.dim` is (2, 2).
- **E.** `op.num_qubits` is 3.

## 4. Create quantum circuits

After the code below, which TWO statements are true?


```python
qc = QuantumCircuit(2)
qc.h(0)
qc.cx(0, 1)
qc.measure_all()
```

- **A.** `qc.num_clbits` is 2.
- **B.** `qc.num_qubits` is 4 after `measure_all()`.
- **C.** `qc.count_ops()["measure"]` is 1.
- **D.** The classical register it creates is named `meas`.
- **E.** `measure_all()` inserts no barrier by default.

## 5. Create quantum circuits

Consider the circuit below. Which TWO statements are true?


```python
theta = Parameter("θ")
qc = QuantumCircuit(1)
qc.rx(theta, 0)
qc.ry(theta, 0)
```

- **A.** `qc.assign_parameters({theta: 0.5})` returns a new bound circuit and leaves `qc` parameterized.
- **B.** `qc.num_parameters` is 2.
- **C.** `assign_parameters` binds in place by default.
- **D.** `qc.num_parameters` is 1.
- **E.** `qc.parameters` is a Python `list`.

## 6. Use the Sampler primitive

With the Bell circuit from item 4 (including `measure_all()`), which TWO statements about `res` are true?


```python
res = StatevectorSampler().run([qc], shots=100).result()
```

- **A.** `res.quasi_dists` is available on the V2 result.
- **B.** `res[0].data.c.get_counts()` works for this circuit.
- **C.** `res[0].data.meas.num_shots` is 100.
- **D.** `res[0].data.meas.get_counts()` returns a `dict`.
- **E.** `sum(res[0].data.meas.get_counts().values())` is 1.

## 7. Use the Estimator primitive

With a Bell circuit WITHOUT measurements, which TWO statements are true?


```python
obs = [SparsePauliOp("ZZ"), SparsePauliOp("XX")]
res = StatevectorEstimator().run([(qc, obs)]).result()
```

- **A.** `res[0].data.stds` does not exist.
- **B.** The circuit must contain measurements for Estimator to run.
- **C.** Both expectation values equal 1 to numerical precision.
- **D.** `res[0].data.evs` is a Python `float`.
- **E.** `res[0].data.evs.shape` is (2,).

## 8. Run quantum circuits

A 2-qubit Bell circuit is transpiled for a 5-qubit fake backend. Which TWO statements are true?


```python
backend = FakeManilaV2()
pm = generate_preset_pass_manager(optimization_level=1, backend=backend)
isa = pm.run(qc)
```

- **A.** `isa.layout` is `None`.
- **B.** `SparsePauliOp("ZZ").apply_layout(isa.layout).num_qubits` equals `backend.num_qubits`.
- **C.** `isa.num_qubits` is still 2.
- **D.** `isa.num_qubits` equals `backend.num_qubits`.
- **E.** `"h"` appears in `isa.count_ops()`.

## 9. Visualize circuits, measurements, and states

For the Bell circuit (no measurements), which THREE statements are true?

- **A.** `plot_distribution` is not part of `qiskit.visualization`.
- **B.** `plot_histogram({"00": 5, "11": 5})` returns a matplotlib `Figure`.
- **C.** `str(qc.draw(output="text"))` contains the gate label `H`.
- **D.** `plot_histogram` only accepts a `Statevector`.
- **E.** `qc.draw(output="text")` returns a `TextDrawing` object.

## 10. Retrieve and analyze results

For a local Sampler job, which TWO statements are true?


```python
job = StatevectorSampler().run([qc])
res = job.result()
```

- **A.** `job.done()` returns `True` after `job.result()` has returned.
- **B.** `res.metadata` is `None`.
- **C.** `job.job_id()` returns a `str`.
- **D.** `job.job_id` is an attribute holding an `int`.
- **E.** `job.result()` returns a plain `dict`.

## 11. Operate with OpenQASM

For the Bell circuit, which TWO statements are true?

- **A.** `qasm3.dumps(qc)` contains `OPENQASM 3.0`.
- **B.** `qasm2.dumps(qc)` contains `qubit[`.
- **C.** `qasm2.loads` accepts an OpenQASM 3 program.
- **D.** `qasm2.dumps(qc)` contains `qreg`.
- **E.** `qasm3.dumps(qc)` contains `qreg`.

## 12. Retrieve and analyze results

An X gate is applied to qubit 0 of a 3-qubit circuit. Which TWO statements are true?


```python
qc = QuantumCircuit(3)
qc.x(0)
```

- **A.** Sampling after `measure_all()` gives the single outcome `100`.
- **B.** Sampling after `measure_all()` gives the single outcome `001`.
- **C.** `Statevector(qc).probabilities_dict()` has a key `"100"`.
- **D.** The amplitude at index 4 of `Statevector(qc)` is 1.
- **E.** `Statevector(qc)` equals `Statevector.from_label("001")`.

## 13. Perform quantum operations

An H gate is applied to qubit 0 of a 2-qubit circuit. Which TWO statements are true?


```python
qc = QuantumCircuit(2)
qc.h(0)
U = Operator(qc)
```

- **A.** `U.equiv(Operator.from_label("HI"))` is True.
- **B.** `U.is_unitary()` is False.
- **C.** `U.num_qubits` is 1.
- **D.** `U.equiv(Operator.from_label("IH"))` is True.
- **E.** `U.dim` is (4, 4).

## 14. Use the Estimator primitive

One RY(θ) circuit, observable Z, two parameter sets. Which TWO statements are true?


```python
qc.ry(theta, 0)
res = StatevectorEstimator().run(
    [(qc, SparsePauliOp("Z"), [[0.0], [math.pi]])]).result()
```

- **A.** `res[0].data.evs.shape` is (2,).
- **B.** Parameter values must be passed as a dict.
- **C.** At θ = π the value is +1.
- **D.** `res[0].data.evs.shape` is (1,).
- **E.** At θ = π the value is -1 to numerical precision.
