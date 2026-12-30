"""Multi-select ("choose two/three") drills for C1000-179, verified by execution.

Separate from the three protected timed mocks in questions.js. The app reads
these items only through export_practice_bank.py (adaptive practice).

Every option carries an expected truth value. The script executes a checker
for each option and FAILS if any computed truth differs from the expected
value or if an item's number of true options differs from what it asks you to
choose. The answer key is therefore produced by running Qiskit, not written
from memory.

Run:  python drills/multiselect_drills.py
Writes: drills/MULTISELECT_DRILLS.md (questions only)
        drills/MULTISELECT_DRILLS_KEY.md (answers, per-option truth, reasons)
"""

import os

os.environ.setdefault("MPLBACKEND", "Agg")

import math
import random
import sys
from datetime import date
from pathlib import Path

import numpy as np
import matplotlib
import matplotlib.pyplot as plt
import qiskit
import qiskit_ibm_runtime
from qiskit import QuantumCircuit, qasm2, qasm3
from qiskit.circuit import Parameter
from qiskit.primitives import StatevectorEstimator, StatevectorSampler
from qiskit.quantum_info import Operator, Pauli, SparsePauliOp, Statevector
from qiskit.transpiler import generate_preset_pass_manager
from qiskit.visualization import plot_histogram
from qiskit_ibm_runtime.fake_provider import FakeManilaV2

HERE = Path(__file__).resolve().parent
ITEMS = []


def item(domain, prompt, code, choose, options):
    """options: list of (text, expected_bool, checker, reason)."""
    ITEMS.append(dict(domain=domain, prompt=prompt, code=code, choose=choose,
                      options=options))


def bell(measure=False):
    qc = QuantumCircuit(2)
    qc.h(0)
    qc.cx(0, 1)
    if measure:
        qc.measure_all()
    return qc


# 1 -- Perform quantum operations: Pauli label order
p = Pauli("XYZ")
item("Perform quantum operations",
     "Consider `p` below. Which TWO statements are true?",
     'p = Pauli("XYZ")', 2, [
         ('`p[0]` equals `Pauli("Z")`: qubit 0 is acted on by Z.', True,
          lambda: p[0] == Pauli("Z"),
          "Labels are little-endian: the rightmost character is qubit 0."),
         ('`p[0]` equals `Pauli("X")`.', False,
          lambda: p[0] == Pauli("X"),
          "X is the leftmost character, which is qubit 2."),
         ("`p.to_matrix()` has shape (8, 8).", True,
          lambda: p.to_matrix().shape == (8, 8),
          "Three qubits give a 2^3 x 2^3 matrix."),
         ('`p == Pauli("ZYX")`.', False,
          lambda: p == Pauli("ZYX"),
          "Reversing the label moves each operator to a different qubit."),
         ("`p.phase` is 3, a phase of -i.", False,
          lambda: p.phase == 3,
          "A plain label carries phase 0."),
     ])

# 2 -- Perform quantum operations: commutation
item("Perform quantum operations",
     "Which TWO pairs commute, i.e. `Pauli(a).commutes(Pauli(b))` is True?",
     "", 2, [
         ("`XY` and `YX`", True,
          lambda: Pauli("XY").commutes(Pauli("YX")),
          "Both positions anticommute; two anticommutations commute overall."),
         ("`XI` and `ZI`", False,
          lambda: Pauli("XI").commutes(Pauli("ZI")),
          "One anticommuting position (X vs Z on qubit 1)."),
         ("`ZZZ` and `XXI`", True,
          lambda: Pauli("ZZZ").commutes(Pauli("XXI")),
          "Qubits 1 and 2 anticommute, qubit 0 commutes with I: even count."),
         ("`XZ` and `ZZ`", False,
          lambda: Pauli("XZ").commutes(Pauli("ZZ")),
          "Only qubit 1 anticommutes: odd count."),
         ("`IY` and `IX`", False,
          lambda: Pauli("IY").commutes(Pauli("IX")),
          "Y and X anticommute on qubit 0."),
     ])

# 3 -- Perform quantum operations: SparsePauliOp
op = SparsePauliOp.from_list([("XI", 1), ("XI", 2), ("ZZ", 3)])
op_s = op.simplify()
op_s_coeffs = dict(zip(op_s.paulis.to_labels(), op_s.coeffs))
item("Perform quantum operations",
     "Consider `op` below. Which TWO statements are true?",
     'op = SparsePauliOp.from_list([("XI", 1), ("XI", 2), ("ZZ", 3)])', 2, [
         ("`len(op)` is 3 before simplification.", True,
          lambda: len(op) == 3,
          "Duplicate labels are kept until `simplify()`."),
         ("`len(op.simplify())` is 2.", True,
          lambda: len(op_s) == 2,
          "The two XI terms combine."),
         ("`op.num_qubits` is 3.", False,
          lambda: op.num_qubits == 3,
          "Two-character labels: two qubits."),
         ("After `op.simplify()`, the coefficient of `XI` is 2.", False,
          lambda: np.isclose(op_s_coeffs["XI"], 2),
          "1 + 2 = 3."),
         ("`op.dim` is (2, 2).", False,
          lambda: op.dim == (2, 2),
          "`dim` is (4, 4) for two qubits."),
     ])

# 4 -- Create quantum circuits: measure_all
qc4 = bell(measure=True)
ops4 = qc4.count_ops()
item("Create quantum circuits",
     "After the code below, which TWO statements are true?",
     "qc = QuantumCircuit(2)\nqc.h(0)\nqc.cx(0, 1)\nqc.measure_all()", 2, [
         ("`qc.num_clbits` is 2.", True,
          lambda: qc4.num_clbits == 2,
          "`measure_all` adds one classical bit per qubit."),
         ("The classical register it creates is named `meas`.", True,
          lambda: qc4.cregs[0].name == "meas",
          "That name is why Sampler results use `data.meas`."),
         ('`qc.count_ops()["measure"]` is 1.', False,
          lambda: ops4.get("measure") == 1,
          "One measurement per qubit: 2."),
         ("`measure_all()` inserts no barrier by default.", False,
          lambda: "barrier" not in ops4,
          "The default call adds one barrier before the measurements; the "
          "method's only parameters are `inplace` and `add_bits`."),
         ("`qc.num_qubits` is 4 after `measure_all()`.", False,
          lambda: qc4.num_qubits == 4,
          "It adds classical bits, not qubits."),
     ])

# 5 -- Create quantum circuits: parameters
theta5 = Parameter("θ")
qc5 = QuantumCircuit(1)
qc5.rx(theta5, 0)
qc5.ry(theta5, 0)
bound5 = qc5.assign_parameters({theta5: 0.5})
item("Create quantum circuits",
     "Consider the circuit below. Which TWO statements are true?",
     'theta = Parameter("θ")\nqc = QuantumCircuit(1)\nqc.rx(theta, 0)\nqc.ry(theta, 0)', 2, [
         ("`qc.num_parameters` is 1.", True,
          lambda: qc5.num_parameters == 1,
          "The same Parameter object used twice is one parameter."),
         ("`qc.num_parameters` is 2.", False,
          lambda: qc5.num_parameters == 2,
          "Parameters are counted by identity, not by use."),
         ("`qc.assign_parameters({theta: 0.5})` returns a new bound circuit and "
          "leaves `qc` parameterized.", True,
          lambda: bound5 is not qc5 and qc5.num_parameters == 1
          and bound5.num_parameters == 0,
          "`inplace=False` is the default."),
         ("`assign_parameters` binds in place by default.", False,
          lambda: qc5.num_parameters == 0,
          "After the call above, `qc` still has its parameter."),
         ("`qc.parameters` is a Python `list`.", False,
          lambda: isinstance(qc5.parameters, list),
          "It is a `ParameterView`, sorted, not a list."),
     ])

# 6 -- Use the Sampler primitive: V2 result shape
res6 = StatevectorSampler(seed=7).run([bell(measure=True)], shots=100).result()
counts6 = res6[0].data.meas.get_counts()
item("Use the Sampler primitive",
     "With the Bell circuit from item 4 (including `measure_all()`), which TWO "
     "statements about `res` are true?",
     "res = StatevectorSampler().run([qc], shots=100).result()", 2, [
         ("`res[0].data.meas.get_counts()` returns a `dict`.", True,
          lambda: isinstance(counts6, dict),
          "The register is named `meas`; `get_counts()` gives a dict."),
         ("`res[0].data.meas.num_shots` is 100.", True,
          lambda: res6[0].data.meas.num_shots == 100,
          "Shots are recorded on the BitArray."),
         ("`res[0].data.c.get_counts()` works for this circuit.", False,
          lambda: hasattr(res6[0].data, "c"),
          "There is no register named `c`; `measure_all` created `meas`."),
         ("`res.quasi_dists` is available on the V2 result.", False,
          lambda: hasattr(res6, "quasi_dists"),
          "That is the V1 Sampler interface."),
         ("`sum(res[0].data.meas.get_counts().values())` is 1.", False,
          lambda: sum(counts6.values()) == 1,
          "Counts sum to the number of shots, 100."),
     ])

# 7 -- Use the Estimator primitive: result shape
obs7 = [SparsePauliOp("ZZ"), SparsePauliOp("XX")]
res7 = StatevectorEstimator().run([(bell(), obs7)]).result()
item("Use the Estimator primitive",
     "With a Bell circuit WITHOUT measurements, which TWO statements are true?",
     'obs = [SparsePauliOp("ZZ"), SparsePauliOp("XX")]\n'
     "res = StatevectorEstimator().run([(qc, obs)]).result()", 2, [
         ("`res[0].data.evs.shape` is (2,).", True,
          lambda: res7[0].data.evs.shape == (2,),
          "One expectation value per observable."),
         ("Both expectation values equal 1 to numerical precision.", True,
          lambda: bool(np.allclose(res7[0].data.evs, 1.0)),
          "The Bell state is a +1 eigenstate of ZZ and of XX."),
         ("`res[0].data.evs` is a Python `float`.", False,
          lambda: isinstance(res7[0].data.evs, float),
          "It is a NumPy array."),
         ("The circuit must contain measurements for Estimator to run.", False,
          lambda: False,
          "This run succeeded with none; Estimator measures the observables."),
         ("`res[0].data.stds` does not exist.", False,
          lambda: not hasattr(res7[0].data, "stds"),
          "Standard errors are returned as `stds`."),
     ])

# 8 -- Run quantum circuits: ISA circuits and layouts
backend8 = FakeManilaV2()
pm8 = generate_preset_pass_manager(optimization_level=1, backend=backend8,
                                   seed_transpiler=42)
isa8 = pm8.run(bell())
item("Run quantum circuits",
     "A 2-qubit Bell circuit is transpiled for a 5-qubit fake backend. Which "
     "TWO statements are true?",
     "backend = FakeManilaV2()\n"
     "pm = generate_preset_pass_manager(optimization_level=1, backend=backend)\n"
     "isa = pm.run(qc)", 2, [
         ("`isa.num_qubits` equals `backend.num_qubits`.", True,
          lambda: isa8.num_qubits == backend8.num_qubits,
          "Layout maps the circuit onto the full device."),
         ('`SparsePauliOp("ZZ").apply_layout(isa.layout).num_qubits` equals '
          "`backend.num_qubits`.", True,
          lambda: SparsePauliOp("ZZ").apply_layout(isa8.layout).num_qubits
          == backend8.num_qubits,
          "Observables must be laid out to match an ISA circuit for Estimator."),
         ("`isa.layout` is `None`.", False,
          lambda: isa8.layout is None,
          "Transpiling for a backend records a layout."),
         ('`"h"` appears in `isa.count_ops()`.', False,
          lambda: "h" in isa8.count_ops(),
          "H is not in this backend's basis; it is decomposed."),
         ("`isa.num_qubits` is still 2.", False,
          lambda: isa8.num_qubits == 2,
          "The layout places the circuit on all five device qubits."),
     ])

# 9 -- Visualize: choose THREE
import qiskit.visualization as qvis

qc9 = bell()
txt9 = qc9.draw(output="text")
hist9 = plot_histogram({"00": 5, "11": 5})
item("Visualize circuits, measurements, and states",
     "For the Bell circuit (no measurements), which THREE statements are true?",
     "", 3, [
         ('`qc.draw(output="text")` returns a `TextDrawing` object.', True,
          lambda: type(txt9).__name__ == "TextDrawing",
          "Not a str; `str()` it or print it to get text."),
         ("`plot_distribution` is not part of `qiskit.visualization`.", False,
          lambda: not hasattr(qvis, "plot_distribution"),
          "It exists; it is the histogram-style plot suited to quasi-"
          "probabilities and large shot counts."),
         ('`str(qc.draw(output="text"))` contains the gate label `H`.', True,
          lambda: "H" in str(txt9),
          "The text drawing labels the Hadamard box H."),
         ('`plot_histogram({"00": 5, "11": 5})` returns a matplotlib `Figure`.',
          True, lambda: type(hist9).__name__ == "Figure",
          "It accepts counts dictionaries."),
         ("`plot_histogram` only accepts a `Statevector`.", False,
          lambda: False,
          "It was just called with a counts dict."),
     ])
plt.close("all")

# 10 -- Retrieve and analyze results: job object
job10 = StatevectorSampler(seed=7).run([bell(measure=True)])
res10 = job10.result()
item("Retrieve and analyze results",
     "For a local Sampler job, which TWO statements are true?",
     "job = StatevectorSampler().run([qc])\nres = job.result()", 2, [
         ("`job.job_id()` returns a `str`.", True,
          lambda: isinstance(job10.job_id(), str),
          "`job_id` is a method returning a string."),
         ("`job.done()` returns `True` after `job.result()` has returned.", True,
          lambda: job10.done() is True,
          "`result()` blocks until completion."),
         ("`job.result()` returns a plain `dict`.", False,
          lambda: isinstance(res10, dict),
          "It returns a `PrimitiveResult` indexed by PUB."),
         ("`job.job_id` is an attribute holding an `int`.", False,
          lambda: isinstance(job10.job_id, int),
          "It is a method; call it."),
         ("`res.metadata` is `None`.", False,
          lambda: res10.metadata is None,
          "Result metadata is a dictionary."),
     ])

# 11 -- OpenQASM
qc11 = bell()
q3_11 = qasm3.dumps(qc11)
q2_11 = qasm2.dumps(qc11)


def _qasm2_reads_qasm3():
    try:
        qasm2.loads(q3_11)
        return True
    except Exception:
        return False


item("Operate with OpenQASM",
     "For the Bell circuit, which TWO statements are true?", "", 2, [
         ("`qasm3.dumps(qc)` contains `OPENQASM 3.0`.", True,
          lambda: "OPENQASM 3.0" in q3_11,
          "The header names the language version."),
         ("`qasm2.dumps(qc)` contains `qreg`.", True,
          lambda: "qreg" in q2_11,
          "OpenQASM 2 declares registers with `qreg`."),
         ("`qasm3.dumps(qc)` contains `qreg`.", False,
          lambda: "qreg" in q3_11,
          "OpenQASM 3 uses `qubit[n]`."),
         ("`qasm2.dumps(qc)` contains `qubit[`.", False,
          lambda: "qubit[" in q2_11,
          "That is OpenQASM 3 syntax."),
         ("`qasm2.loads` accepts an OpenQASM 3 program.", False,
          _qasm2_reads_qasm3,
          "The OpenQASM 2 parser rejects an OpenQASM 3 program."),
     ])

# 12 -- Bit ordering
qc12 = QuantumCircuit(3)
qc12.x(0)
sv12 = Statevector(qc12)
qc12m = qc12.copy()
qc12m.measure_all()
counts12 = StatevectorSampler(seed=7).run([qc12m], shots=50).result()[0].data.meas.get_counts()
item("Retrieve and analyze results",
     "An X gate is applied to qubit 0 of a 3-qubit circuit. Which TWO "
     "statements are true?",
     "qc = QuantumCircuit(3)\nqc.x(0)", 2, [
         ("Sampling after `measure_all()` gives the single outcome `001`.", True,
          lambda: set(counts12) == {"001"},
          "Qubit 0 is the rightmost bit."),
         ("Sampling after `measure_all()` gives the single outcome `100`.", False,
          lambda: set(counts12) == {"100"},
          "That would be qubit 2."),
         ('`Statevector(qc)` equals `Statevector.from_label("001")`.', True,
          lambda: sv12.equiv(Statevector.from_label("001")),
          "Labels are little-endian too."),
         ('`Statevector(qc).probabilities_dict()` has a key `"100"`.', False,
          lambda: "100" in sv12.probabilities_dict(),
          "The only key is 001."),
         ("The amplitude at index 4 of `Statevector(qc)` is 1.", False,
          lambda: bool(np.isclose(sv12.data[4], 1)),
          "Index 1 (binary 001) holds the amplitude."),
     ])

# 13 -- Perform quantum operations: Operator
qc13 = QuantumCircuit(2)
qc13.h(0)
U13 = Operator(qc13)
item("Perform quantum operations",
     "An H gate is applied to qubit 0 of a 2-qubit circuit. Which TWO "
     "statements are true?",
     "qc = QuantumCircuit(2)\nqc.h(0)\nU = Operator(qc)", 2, [
         ("`U.dim` is (4, 4).", True,
          lambda: U13.dim == (4, 4),
          "Two qubits."),
         ('`U.equiv(Operator.from_label("IH"))` is True.', True,
          lambda: U13.equiv(Operator.from_label("IH")),
          "The rightmost label character acts on qubit 0."),
         ('`U.equiv(Operator.from_label("HI"))` is True.', False,
          lambda: U13.equiv(Operator.from_label("HI")),
          "That puts H on qubit 1."),
         ("`U.is_unitary()` is False.", False,
          lambda: U13.is_unitary() is False,
          "Every circuit of gates is unitary."),
         ("`U.num_qubits` is 1.", False,
          lambda: U13.num_qubits == 1,
          "The circuit has two qubits."),
     ])

# 14 -- Use the Estimator primitive: parameter sweep
theta14 = Parameter("θ")
qc14 = QuantumCircuit(1)
qc14.ry(theta14, 0)
res14 = StatevectorEstimator().run(
    [(qc14, SparsePauliOp("Z"), [[0.0], [math.pi]])]).result()
evs14 = res14[0].data.evs
item("Use the Estimator primitive",
     "One RY(θ) circuit, observable Z, two parameter sets. Which TWO "
     "statements are true?",
     'qc.ry(theta, 0)\nres = StatevectorEstimator().run(\n'
     '    [(qc, SparsePauliOp("Z"), [[0.0], [math.pi]])]).result()', 2, [
         ("`res[0].data.evs.shape` is (2,).", True,
          lambda: evs14.shape == (2,),
          "One value per parameter set; the observable broadcasts."),
         ("`res[0].data.evs.shape` is (1,).", False,
          lambda: evs14.shape == (1,),
          "Two parameter sets give two values."),
         ("At θ = π the value is -1 to numerical precision.", True,
          lambda: bool(np.isclose(evs14[1], -1.0)),
          "RY(π)|0> = |1>, and <1|Z|1> = -1."),
         ("At θ = π the value is +1.", False,
          lambda: bool(np.isclose(evs14[1], 1.0)),
          "+1 is θ = 0."),
         ("Parameter values must be passed as a dict.", False,
          lambda: False,
          "This run used a nested list."),
     ])


def shuffle_items(seed):
    rng = random.Random(seed)
    laid = []
    for it in ITEMS:
        opts = list(it["options"])
        rng.shuffle(opts)
        laid.append(dict(it, options=opts))
    return laid


def position_counts(laid):
    counts = [0] * 5
    for it in laid:
        for i, o in enumerate(it["options"]):
            if o[1]:
                counts[i] += 1
    return counts


def main():
    failures = []
    for n, it in enumerate(ITEMS, 1):
        truths = []
        for text, expected, check, _ in it["options"]:
            got = bool(check())
            truths.append(got)
            if got != expected:
                failures.append(f"item {n}: expected {expected}, got {got}: {text}")
        if sum(truths) != it["choose"]:
            failures.append(f"item {n}: {sum(truths)} true options, asks for {it['choose']}")
    if failures:
        print("VERIFICATION FAILED")
        print("\n".join(failures))
        return 1

    # Deterministic layout: the first seed whose correct-answer positions are
    # spread within 2 of each other across A-E.
    for seed in range(1000):
        laid = shuffle_items(seed)
        pc = position_counts(laid)
        if max(pc) - min(pc) <= 2:
            break
    letters = "ABCDE"

    header = (
        f"Verified by execution on {date.today().isoformat()} with qiskit "
        f"{qiskit.__version__}, qiskit-ibm-runtime {qiskit_ibm_runtime.__version__}. "
        f"Layout seed {seed}. Regenerate with `python drills/multiselect_drills.py`.\n")

    q = ["# Multi-select drills: C1000-179\n",
         "Practice for the \"choose two/three\" format, which the timed mocks do "
         "not contain. **Separate from the protected mocks.** Original items; no "
         "exam content. Answers are in `MULTISELECT_DRILLS_KEY.md`: do not open "
         "it until you have committed to answers.\n",
         "Time yourself: 79 seconds per item is exam pace.\n", header]
    k = ["# Multi-select drills: answer key\n", header,
         "Every truth value below was computed by running the code, not written "
         "from memory.\n"]
    for n, it in enumerate(laid, 1):
        q.append(f"\n## {n}. {it['domain']}\n\n{it['prompt']}\n")
        if it["code"]:
            q.append(f"\n```python\n{it['code']}\n```\n")
        for i, (text, *_rest) in enumerate(it["options"]):
            q.append(f"- **{letters[i]}.** {text}")
        right = "".join(letters[i] for i, o in enumerate(it["options"]) if o[1])
        k.append(f"\n## {n}. {it['domain']}: **{right}**\n")
        for i, (text, truth, _c, reason) in enumerate(it["options"]):
            k.append(f"- {letters[i]} ({'TRUE' if truth else 'false'}): {reason}")

    pc = position_counts(laid)
    k.append("\n---\nCorrect-answer positions A-E: " + ", ".join(
        f"{letters[i]} {pc[i]}" for i in range(5)))
    (HERE / "MULTISELECT_DRILLS.md").write_text("\n".join(q) + "\n", encoding="utf-8")
    (HERE / "MULTISELECT_DRILLS_KEY.md").write_text("\n".join(k) + "\n", encoding="utf-8")
    n_opts = sum(len(it["options"]) for it in ITEMS)
    print(f"PASS: {len(ITEMS)} items, {n_opts} options verified by execution; "
          f"positions {pc}; seed {seed}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
