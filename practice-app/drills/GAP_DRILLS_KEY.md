# Gap drills: answer key

Verified on 2026-10-07 with qiskit 2.3.1, qiskit-ibm-runtime 0.46.1, qiskit-aer 0.17.2; all 10 spec quotes found on the live page. Layout seed 2. Regenerate with `python drills/gap_drills.py --check-spec`.

Source per option: exec = checked by running Qiskit; spec = quoted from the OpenQASM specification (https://openqasm.com/language/types.html); src = read from the installed qiskit-ibm-runtime source.


## 1. Operate with OpenQASM: **D**

- A (false; exec): That is OpenQASM 2 syntax.
- B (false; exec): The size goes on the type, not the name.
- C (false; exec): `bit` is a classical type.
- D (TRUE; exec): OpenQASM 3 declares a register as `qubit[size] name;`.

## 2. Operate with OpenQASM: **C**

- A (false; exec): `bool` is a scalar; registers of results are `bit[n]`.
- B (false; exec): That is OpenQASM 2 syntax.
- C (TRUE; exec): Classical registers are `bit[n]` arrays in OpenQASM 3.
- D (false; exec): Measurement results go into bits, not integers.

## 3. Operate with OpenQASM: **B**

- A (false; spec): Angles are stored in fractions of 2π, not radians.
- B (TRUE; spec): angle[size] behaves like an unsigned integer in units of 2π/2^size. Spec: "the value 1 represents an angle of"
- C (false; spec): The denominator is 2^8 = 256, not 8.
- D (false; spec): The unit depends on 2^size, not on size.

## 4. Operate with OpenQASM: **D**

- A (false; spec): Reassignment of a const is forbidden.
- B (false; spec): The rule does not depend on scope.
- C (false; spec): A const must be initialized at declaration.
- D (TRUE; spec): `const` declares a compile-time constant. Spec: "must be initialized, and may not be assigned to in subsequent statements"

## 5. Operate with OpenQASM: **AB**

- A (TRUE; spec): Allowed only when n == m; otherwise explicit slicing is needed. Spec: "Casting to int[m] or uint[m] is done assuming a little endian 2"
- B (TRUE; spec): A direct copy of the bit pattern, so the widths must match. Spec: "Casting to bit[m] values is only allowed when n==m"
- C (false; spec): Allowed for any n: only the low bit carries the Boolean. Spec: "convert a bool into a bit[n] value for any n"
- D (false; spec): Any width: the result is val != 0. Spec: "Casting to bool values follows the convention val != 0"
- E (false; spec): Follows C99 conversion; no width-equality rule. Spec: "discarding the fractional part for integer-type targets"

## 6. Operate with OpenQASM: **A**

- A (TRUE; spec): Stretches are resolved at compile time to satisfy design intent. Spec: "types have variable non-negative duration that is permitted to grow"
- B (false; spec): Fixed timing is a `duration`.
- C (false; spec): It is a classical timing type.
- D (false; spec): It is a duration sub-type, not a float.

## 7. Operate with OpenQASM: **D**

- A (false; spec): Forbidden for every type.
- B (false; spec): Unlike C, this is forbidden.
- C (false; spec): Initialization does not change the rule.
- D (TRUE; spec): The specification forbids comma-separated declarations for any type. Spec: "Comma seperated declaration/initialization ( int x, y, z ) is NOT allowed"

## 8. Operate with OpenQASM: **A**

- A (TRUE; spec): Use `qubit[n] name;` in OpenQASM 3. Spec: "is included for backwards compatibility and will be removed"
- B (false; spec): It is still accepted for compatibility.
- C (false; spec): `qubit[n]` is the OpenQASM 3 form.
- D (false; spec): `qreg` declares qubits.

## 9. Use the sampler primitive: **B**

- A (false; exec): It exists.
- B (TRUE; exec): Resilience levels belong to the Estimator; the Sampler's mitigation controls are twirling and dynamical decoupling.
- C (false; exec): It exists.
- D (false; exec): It exists.

## 10. Use the sampler primitive: **CD**

- A (false; exec): No such field: the twirling fields are `enable_gates` and `enable_measure`.
- B (false; exec): The Sampler has no resilience level.
- C (TRUE; exec): Gate twirling is controlled by `enable_gates`.
- D (TRUE; exec): Dynamical decoupling is controlled by `enable`.
- E (false; exec): No such option.

## 11. Use the sampler primitive: **D**

- A (false; exec): The transpose is not the inverse.
- B (false; exec): That applies the noise a second time.
- C (false; exec): Ignores the off-diagonal (cross-talk) terms.
- D (TRUE; exec): Solve A·p_ideal = p. (Checked against an Aer run with this readout error.) On real data, inversion can give small negative probabilities.

## 12. Use the estimator primitive: **C**

- A (false; src): Bias-reducing methods appear at level 2.
- B (false; exec): Level 0 is valid.
- C (TRUE; src): Level 0 bypasses the built-in mitigation.
- D (false; src): That is level 1, the default.

## 13. Use the estimator primitive: **A**

- A (TRUE; src): The installed source documents level 1 as the default.
- B (false; src): Level 2 is not the default.
- C (false; src): The default is documented.
- D (false; src): Level 0 must be requested explicitly.

## 14. Create quantum circuits: **A**

- A (TRUE; exec): A list binds in the order of `qc.parameters`, which is sorted by name, not by order of use.
- B (false; exec): Order of use does not decide; sorted order does.
- C (false; exec): Values bind one to one.
- D (false; exec): The call above succeeded with a list.

## 15. Create quantum circuits: **B**

- A (false; exec): The Python variable name is irrelevant.
- B (TRUE; exec): Elements are named with the vector name and an index.
- C (false; exec): Brackets are included.
- D (false; exec): No underscore.
