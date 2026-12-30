# Gap drills: C1000-179 syllabus objectives the bank barely covers

OpenQASM 3 types, bypassing built-in mitigation and doing your own, and parameterized circuits. **Separate from the protected mocks.** Original items. Answers are in `GAP_DRILLS_KEY.md`; open it only after answering. 79 seconds per item is exam pace.

Verified on 2026-10-07 with qiskit 2.3.1, qiskit-ibm-runtime 0.46.1, qiskit-aer 0.17.2; all 10 spec quotes found on the live page. Layout seed 2. Regenerate with `python drills/gap_drills.py --check-spec`.


## 1. Operate with OpenQASM (choose ONE)

Which line does `qasm3.dumps` emit to declare the qubits of this circuit?


```python
qc = QuantumCircuit(3)
qc.h(0)
print(qasm3.dumps(qc))
```

- **A.** `qreg q[3];`
- **B.** `qubit q[3];`
- **C.** `bit[3] q;`
- **D.** `qubit[3] q;`

## 2. Operate with OpenQASM (choose ONE)

`QuantumCircuit(2, 2)` with both qubits measured is exported with `qasm3.dumps`. How is the classical register declared?


```python
qc = QuantumCircuit(2, 2)
qc.measure([0, 1], [0, 1])
```

- **A.** `bool[2] c;`
- **B.** `creg c[2];`
- **C.** `bit[2] c;`
- **D.** `int[2] c;`

## 3. Operate with OpenQASM (choose ONE)

In OpenQASM 3, what does the stored value 1 of an `angle[8]` represent?

- **A.** One radian.
- **B.** An angle of 2π/2^8.
- **C.** An angle of 2π/8.
- **D.** An angle of π/8.

## 4. Operate with OpenQASM (choose ONE)

A program contains `const int a;` and later `a = 2;`. Which is true?

- **A.** It is valid; `a` becomes 2.
- **B.** It is valid only inside a `def` subroutine.
- **C.** It is valid; `a` is 0 until assigned.
- **D.** It is invalid: a `const` must be initialized and cannot be assigned later.

## 5. Operate with OpenQASM (choose TWO)

Which TWO casts does the OpenQASM 3 specification allow only when the bit widths match (n == m)?

- **A.** `bit[n]` to `int[m]`
- **B.** `angle[n]` to `bit[m]`
- **C.** `bool` to `bit[n]`
- **D.** `int[n]` to `bool`
- **E.** `float[n]` to `int[m]`

## 6. Operate with OpenQASM (choose ONE)

Which statement about the OpenQASM 3 `stretch` type is true?

- **A.** It is a sub-type of `duration` whose non-negative length can grow to satisfy timing constraints.
- **B.** It is a fixed timing literal such as `100ns`.
- **C.** It is a quantum register type.
- **D.** It is an alias for `float[64]`.

## 7. Operate with OpenQASM (choose ONE)

In OpenQASM 3, the declaration `int x, y, z;` is:

- **A.** Allowed only for `bit` and `int`.
- **B.** Allowed, declaring three ints.
- **C.** Allowed if all three are initialized.
- **D.** Not allowed: declarations must be made one variable at a time.

## 8. Operate with OpenQASM (choose ONE)

What is the status of the `qreg` keyword in OpenQASM 3?

- **A.** Kept for backwards compatibility and scheduled to be removed.
- **B.** A syntax error in every OpenQASM 3 parser.
- **C.** Required for every quantum register.
- **D.** A classical register type.

## 9. Use the sampler primitive (choose ONE)

Which name is NOT an option field of Qiskit Runtime's `SamplerOptions` (the V2 Sampler)?

- **A.** `twirling`
- **B.** `resilience_level`
- **C.** `dynamical_decoupling`
- **D.** `default_shots`

## 10. Use the sampler primitive (choose TWO)

You want raw results from a V2 Sampler so you can apply your own mitigation. Which TWO settings turn off its built-in gate twirling and dynamical decoupling?

- **A.** `sampler.options.twirling.enable = False`
- **B.** `sampler.options.resilience_level = 0`
- **C.** `sampler.options.twirling.enable_gates = False`
- **D.** `sampler.options.dynamical_decoupling.enable = False`
- **E.** `sampler.options.mitigation = False`

## 11. Use the sampler primitive (choose ONE)

You built your own readout calibration matrix `A`, where column i is the measured distribution after preparing basis state i, and measured the noisy distribution `p`. Which expression gives the mitigated distribution?


```python
# A[j, i] = P(measure j | prepared i);  p = A @ p_ideal
```

- **A.** `A.T @ p`
- **B.** `A @ p`
- **C.** `p / np.diag(A)`
- **D.** `np.linalg.solve(A, p)`

## 12. Use the estimator primitive (choose ONE)

For Qiskit Runtime's V2 Estimator, what does `resilience_level = 0` do?

- **A.** Applies zero-noise extrapolation.
- **B.** It is rejected; the minimum level is 1.
- **C.** Applies no error mitigation.
- **D.** Mitigates readout errors only.

## 13. Use the estimator primitive (choose ONE)

What is the default `resilience_level` of the V2 Estimator, and what does that level mitigate?

- **A.** 1: readout errors.
- **B.** 2: gate errors via extrapolation.
- **C.** There is no default; it must always be set.
- **D.** 0: nothing.

## 14. Create quantum circuits (choose ONE)

Parameter `b` is used first and `a` second. What does `qc.assign_parameters([1.0, 2.0])` bind?


```python
a, b = Parameter("a"), Parameter("b")
qc = QuantumCircuit(1)
qc.rx(b, 0)
qc.ry(a, 0)
bound = qc.assign_parameters([1.0, 2.0])
```

- **A.** a = 1.0 and b = 2.0
- **B.** b = 1.0 and a = 2.0
- **C.** Both parameters are set to 1.0.
- **D.** It raises an error: a list is not accepted.

## 15. Create quantum circuits (choose ONE)

`pv = ParameterVector("θ", 3)` and all three elements are used in a circuit. What is `pv[1].name`?


```python
pv = ParameterVector("θ", 3)
```

- **A.** `pv[1]`
- **B.** `θ[1]`
- **C.** `θ1`
- **D.** `θ_1`
