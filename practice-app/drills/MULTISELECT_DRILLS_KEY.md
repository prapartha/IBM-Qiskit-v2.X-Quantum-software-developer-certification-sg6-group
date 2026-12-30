# Multi-select drills: answer key

Verified by execution on 2026-09-25 with qiskit 2.3.1, qiskit-ibm-runtime 0.46.1. Layout seed 6. Regenerate with `python drills/multiselect_drills.py`.

Every truth value below was computed by running the code, not written from memory.


## 1. Perform quantum operations: **BD**

- A (false): Reversing the label moves each operator to a different qubit.
- B (TRUE): Three qubits give a 2^3 x 2^3 matrix.
- C (false): X is the leftmost character, which is qubit 2.
- D (TRUE): Labels are little-endian: the rightmost character is qubit 0.
- E (false): A plain label carries phase 0.

## 2. Perform quantum operations: **AE**

- A (TRUE): Qubits 1 and 2 anticommute, qubit 0 commutes with I: even count.
- B (false): One anticommuting position (X vs Z on qubit 1).
- C (false): Only qubit 1 anticommutes: odd count.
- D (false): Y and X anticommute on qubit 0.
- E (TRUE): Both positions anticommute; two anticommutations commute overall.

## 3. Perform quantum operations: **BC**

- A (false): 1 + 2 = 3.
- B (TRUE): The two XI terms combine.
- C (TRUE): Duplicate labels are kept until `simplify()`.
- D (false): `dim` is (4, 4) for two qubits.
- E (false): Two-character labels: two qubits.

## 4. Create quantum circuits: **AD**

- A (TRUE): `measure_all` adds one classical bit per qubit.
- B (false): It adds classical bits, not qubits.
- C (false): One measurement per qubit: 2.
- D (TRUE): That name is why Sampler results use `data.meas`.
- E (false): The default call adds one barrier before the measurements; the method's only parameters are `inplace` and `add_bits`.

## 5. Create quantum circuits: **AD**

- A (TRUE): `inplace=False` is the default.
- B (false): Parameters are counted by identity, not by use.
- C (false): After the call above, `qc` still has its parameter.
- D (TRUE): The same Parameter object used twice is one parameter.
- E (false): It is a `ParameterView`, sorted, not a list.

## 6. Use the Sampler primitive: **CD**

- A (false): That is the V1 Sampler interface.
- B (false): There is no register named `c`; `measure_all` created `meas`.
- C (TRUE): Shots are recorded on the BitArray.
- D (TRUE): The register is named `meas`; `get_counts()` gives a dict.
- E (false): Counts sum to the number of shots, 100.

## 7. Use the Estimator primitive: **CE**

- A (false): Standard errors are returned as `stds`.
- B (false): This run succeeded with none; Estimator measures the observables.
- C (TRUE): The Bell state is a +1 eigenstate of ZZ and of XX.
- D (false): It is a NumPy array.
- E (TRUE): One expectation value per observable.

## 8. Run quantum circuits: **BD**

- A (false): Transpiling for a backend records a layout.
- B (TRUE): Observables must be laid out to match an ISA circuit for Estimator.
- C (false): The layout places the circuit on all five device qubits.
- D (TRUE): Layout maps the circuit onto the full device.
- E (false): H is not in this backend's basis; it is decomposed.

## 9. Visualize circuits, measurements, and states: **BCE**

- A (false): It exists; it is the histogram-style plot suited to quasi-probabilities and large shot counts.
- B (TRUE): It accepts counts dictionaries.
- C (TRUE): The text drawing labels the Hadamard box H.
- D (false): It was just called with a counts dict.
- E (TRUE): Not a str; `str()` it or print it to get text.

## 10. Retrieve and analyze results: **AC**

- A (TRUE): `result()` blocks until completion.
- B (false): Result metadata is a dictionary.
- C (TRUE): `job_id` is a method returning a string.
- D (false): It is a method; call it.
- E (false): It returns a `PrimitiveResult` indexed by PUB.

## 11. Operate with OpenQASM: **AD**

- A (TRUE): The header names the language version.
- B (false): That is OpenQASM 3 syntax.
- C (false): The OpenQASM 2 parser rejects an OpenQASM 3 program.
- D (TRUE): OpenQASM 2 declares registers with `qreg`.
- E (false): OpenQASM 3 uses `qubit[n]`.

## 12. Retrieve and analyze results: **BE**

- A (false): That would be qubit 2.
- B (TRUE): Qubit 0 is the rightmost bit.
- C (false): The only key is 001.
- D (false): Index 1 (binary 001) holds the amplitude.
- E (TRUE): Labels are little-endian too.

## 13. Perform quantum operations: **DE**

- A (false): That puts H on qubit 1.
- B (false): Every circuit of gates is unitary.
- C (false): The circuit has two qubits.
- D (TRUE): The rightmost label character acts on qubit 0.
- E (TRUE): Two qubits.

## 14. Use the Estimator primitive: **AE**

- A (TRUE): One value per parameter set; the observable broadcasts.
- B (false): This run used a nested list.
- C (false): +1 is θ = 0.
- D (false): Two parameter sets give two values.
- E (TRUE): RY(π)|0> = |1>, and <1|Z|1> = -1.

---
Correct-answer positions A-E: A 6, B 5, C 5, D 7, E 6
