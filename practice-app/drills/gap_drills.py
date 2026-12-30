"""Gap drills: the syllabus sub-objectives the practice bank barely covers.

A coverage check of questions.js against the Advocate syllabus PDF found:
  - "Structure types in OpenQASM 3 programs": no item mentions any OQ3 type
    keyword (16 qasm items scanned).
  - "Bypass runtime error mitigations and implement your own": options are
    touched, but no item tests disabling built-ins and mitigating yourself.
  - "Construct parameterized circuits": 3 items across four forms.

Every option has an expected truth value and a source:
  - "exec": a checker runs Qiskit locally; the script FAILS on disagreement.
  - "spec": a quote from the OpenQASM specification (openqasm.com, types
    page). `--check-spec` re-fetches the page and FAILS if a quote is gone.
  - "src":  the installed qiskit-ibm-runtime source/docstring; checked by
    reading it at run time.

Separate from the protected timed mocks. The app reads these items only through
export_practice_bank.py (adaptive practice).

Run:  python drills/gap_drills.py [--check-spec]
"""

import html
import inspect
import math
import random
import re
import sys
import urllib.request
from datetime import date
from pathlib import Path

import numpy as np
import qiskit
import qiskit_aer
import qiskit_ibm_runtime
from qiskit import QuantumCircuit, qasm3
from qiskit.circuit import Parameter, ParameterVector
from qiskit_aer import AerSimulator
from qiskit_aer.noise import NoiseModel, ReadoutError
from qiskit_ibm_runtime.options import EstimatorOptions, SamplerOptions
from qiskit_ibm_runtime.options import estimator_options as _est_mod

HERE = Path(__file__).resolve().parent
SPEC_URL = "https://openqasm.com/language/types.html"
ITEMS = []
SPEC_QUOTES = []


def item(domain, prompt, code, choose, options):
    """options: list of (text, expected, kind, check_or_quote, reason)."""
    ITEMS.append(dict(domain=domain, prompt=prompt, code=code, choose=choose,
                      options=options))
    for _t, _e, kind, payload, _r in options:
        if kind == "spec" and payload:
            SPEC_QUOTES.append(payload)


_EST_MODULE = re.sub(r"\s+", " ", inspect.getsource(_est_mod))
# Only the resilience_level docstring, so other fields' "Default:" lines
# cannot satisfy a check by accident.
_i = _EST_MODULE.find("resilience_level: UnsetType")
_j = _EST_MODULE.find("seed_estimator", _i)
EST_SRC = _EST_MODULE[_i:_j] if _i >= 0 and _j > _i else ""
assert EST_SRC, "resilience_level docstring not found in installed source"

# ---------------------------------------------------------------- OpenQASM 3
qc3 = QuantumCircuit(3)
qc3.h(0)
dump3 = qasm3.dumps(qc3)
# Exact line match: "bit[3] q;" is a substring of "qubit[3] q;".
lines3 = {ln.strip() for ln in dump3.splitlines()}

item("Operate with OpenQASM",
     "Which line does `qasm3.dumps` emit to declare the qubits of this circuit?",
     "qc = QuantumCircuit(3)\nqc.h(0)\nprint(qasm3.dumps(qc))", 1, [
         ("`qubit[3] q;`", True, "exec", lambda: "qubit[3] q;" in lines3,
          "OpenQASM 3 declares a register as `qubit[size] name;`."),
         ("`qreg q[3];`", False, "exec", lambda: "qreg q[3];" in lines3,
          "That is OpenQASM 2 syntax."),
         ("`qubit q[3];`", False, "exec", lambda: "qubit q[3];" in lines3,
          "The size goes on the type, not the name."),
         ("`bit[3] q;`", False, "exec", lambda: "bit[3] q;" in lines3,
          "`bit` is a classical type."),
     ])

qc3c = QuantumCircuit(2, 2)
qc3c.measure([0, 1], [0, 1])
dump3c = qasm3.dumps(qc3c)
lines3c = {ln.strip() for ln in dump3c.splitlines()}
item("Operate with OpenQASM",
     "`QuantumCircuit(2, 2)` with both qubits measured is exported with "
     "`qasm3.dumps`. How is the classical register declared?",
     "qc = QuantumCircuit(2, 2)\nqc.measure([0, 1], [0, 1])", 1, [
         ("`bit[2] c;`", True, "exec", lambda: "bit[2] c;" in lines3c,
          "Classical registers are `bit[n]` arrays in OpenQASM 3."),
         ("`creg c[2];`", False, "exec", lambda: "creg c[2];" in lines3c,
          "That is OpenQASM 2 syntax."),
         ("`int[2] c;`", False, "exec", lambda: "int[2] c;" in lines3c,
          "Measurement results go into bits, not integers."),
         ("`bool[2] c;`", False, "exec", lambda: "bool[2] c;" in lines3c,
          "`bool` is a scalar; registers of results are `bit[n]`."),
     ])

item("Operate with OpenQASM",
     "In OpenQASM 3, what does the stored value 1 of an `angle[8]` represent?",
     "", 1, [
         ("An angle of 2π/2^8.", True, "spec",
          "the value 1 represents an angle of",
          "angle[size] behaves like an unsigned integer in units of 2π/2^size."),
         ("One radian.", False, "spec", None,
          "Angles are stored in fractions of 2π, not radians."),
         ("An angle of π/8.", False, "spec", None,
          "The unit depends on 2^size, not on size."),
         ("An angle of 2π/8.", False, "spec", None,
          "The denominator is 2^8 = 256, not 8."),
     ])

item("Operate with OpenQASM",
     "A program contains `const int a;` and later `a = 2;`. Which is true?",
     "", 1, [
         ("It is invalid: a `const` must be initialized and cannot be assigned "
          "later.", True, "spec",
          "must be initialized, and may not be assigned to in subsequent statements",
          "`const` declares a compile-time constant."),
         ("It is valid; `a` becomes 2.", False, "spec", None,
          "Reassignment of a const is forbidden."),
         ("It is valid; `a` is 0 until assigned.", False, "spec", None,
          "A const must be initialized at declaration."),
         ("It is valid only inside a `def` subroutine.", False, "spec", None,
          "The rule does not depend on scope."),
     ])

item("Operate with OpenQASM",
     "Which TWO casts does the OpenQASM 3 specification allow only when the "
     "bit widths match (n == m)?",
     "", 2, [
         ("`bit[n]` to `int[m]`", True, "spec",
          "Casting to int[m] or uint[m] is done assuming a little endian 2",
          "Allowed only when n == m; otherwise explicit slicing is needed."),
         ("`angle[n]` to `bit[m]`", True, "spec",
          "Casting to bit[m] values is only allowed when n==m",
          "A direct copy of the bit pattern, so the widths must match."),
         ("`bool` to `bit[n]`", False, "spec",
          "convert a bool into a bit[n] value for any n",
          "Allowed for any n: only the low bit carries the Boolean."),
         ("`float[n]` to `int[m]`", False, "spec",
          "discarding the fractional part for integer-type targets",
          "Follows C99 conversion; no width-equality rule."),
         ("`int[n]` to `bool`", False, "spec",
          "Casting to bool values follows the convention val != 0",
          "Any width: the result is val != 0."),
     ])

item("Operate with OpenQASM",
     "Which statement about the OpenQASM 3 `stretch` type is true?", "", 1, [
         ("It is a sub-type of `duration` whose non-negative length can grow "
          "to satisfy timing constraints.", True, "spec",
          "types have variable non-negative duration that is permitted to grow",
          "Stretches are resolved at compile time to satisfy design intent."),
         ("It is a fixed timing literal such as `100ns`.", False, "spec", None,
          "Fixed timing is a `duration`."),
         ("It is a quantum register type.", False, "spec", None,
          "It is a classical timing type."),
         ("It is an alias for `float[64]`.", False, "spec", None,
          "It is a duration sub-type, not a float."),
     ])

item("Operate with OpenQASM",
     "In OpenQASM 3, the declaration `int x, y, z;` is:", "", 1, [
         ("Not allowed: declarations must be made one variable at a time.",
          True, "spec",
          "Comma seperated declaration/initialization ( int x, y, z ) is NOT allowed",
          "The specification forbids comma-separated declarations for any type."),
         ("Allowed, declaring three ints.", False, "spec", None,
          "Unlike C, this is forbidden."),
         ("Allowed only for `bit` and `int`.", False, "spec", None,
          "Forbidden for every type."),
         ("Allowed if all three are initialized.", False, "spec", None,
          "Initialization does not change the rule."),
     ])

item("Operate with OpenQASM",
     "What is the status of the `qreg` keyword in OpenQASM 3?", "", 1, [
         ("Kept for backwards compatibility and scheduled to be removed.", True,
          "spec", "is included for backwards compatibility and will be removed",
          "Use `qubit[n] name;` in OpenQASM 3."),
         ("Required for every quantum register.", False, "spec", None,
          "`qubit[n]` is the OpenQASM 3 form."),
         ("A syntax error in every OpenQASM 3 parser.", False, "spec", None,
          "It is still accepted for compatibility."),
         ("A classical register type.", False, "spec", None,
          "`qreg` declares qubits."),
     ])

# ------------------------------------------- Bypass mitigation, do it yourself
s_opts = SamplerOptions()


def _set_and_read(path):
    obj = SamplerOptions()
    *head, last = path.split(".")
    tgt = obj
    for h in head:
        if not hasattr(tgt, h):
            return False
        tgt = getattr(tgt, h)
    if not hasattr(tgt, last):
        return False
    setattr(tgt, last, False)
    return getattr(tgt, last) is False


item("Use the sampler primitive",
     "Which name is NOT an option field of Qiskit Runtime's `SamplerOptions` "
     "(the V2 Sampler)?", "", 1, [
         ("`resilience_level`", True, "exec",
          lambda: not hasattr(s_opts, "resilience_level"),
          "Resilience levels belong to the Estimator; the Sampler's mitigation "
          "controls are twirling and dynamical decoupling."),
         ("`twirling`", False, "exec", lambda: not hasattr(s_opts, "twirling"),
          "It exists."),
         ("`dynamical_decoupling`", False, "exec",
          lambda: not hasattr(s_opts, "dynamical_decoupling"), "It exists."),
         ("`default_shots`", False, "exec",
          lambda: not hasattr(s_opts, "default_shots"), "It exists."),
     ])

item("Use the sampler primitive",
     "You want raw results from a V2 Sampler so you can apply your own "
     "mitigation. Which TWO settings turn off its built-in gate twirling and "
     "dynamical decoupling?", "", 2, [
         ("`sampler.options.twirling.enable_gates = False`", True, "exec",
          lambda: _set_and_read("twirling.enable_gates"),
          "Gate twirling is controlled by `enable_gates`."),
         ("`sampler.options.dynamical_decoupling.enable = False`", True, "exec",
          lambda: _set_and_read("dynamical_decoupling.enable"),
          "Dynamical decoupling is controlled by `enable`."),
         ("`sampler.options.resilience_level = 0`", False, "exec",
          lambda: hasattr(s_opts, "resilience_level"),
          "The Sampler has no resilience level."),
         ("`sampler.options.twirling.enable = False`", False, "exec",
          lambda: hasattr(s_opts.twirling, "enable"),
          "No such field: the twirling fields are `enable_gates` and "
          "`enable_measure`."),
         ("`sampler.options.mitigation = False`", False, "exec",
          lambda: hasattr(s_opts, "mitigation"), "No such option."),
     ])

# Your own readout mitigation: A[j, i] = P(measure j | prepared i).
R = [[0.9, 0.1], [0.2, 0.8]]          # Aer ReadoutError: rows = prepared state
A = np.array(R).T                      # columns = prepared state
p_true = np.array([0.75, 0.25])        # RY(pi/3)|0>
p_noisy = A @ p_true
_nm = NoiseModel()
_nm.add_readout_error(ReadoutError(R), [0])
_qc = QuantumCircuit(1, 1)
_qc.ry(math.pi / 3, 0)
_qc.measure(0, 0)
_counts = AerSimulator(noise_model=_nm, seed_simulator=7).run(
    _qc, shots=200_000).result().get_counts()
aer_p0 = _counts.get("0", 0) / 200_000


def recovers(vec):
    return bool(np.allclose(vec, p_true, atol=1e-9))


item("Use the sampler primitive",
     "You built your own readout calibration matrix `A`, where column i is "
     "the measured distribution after preparing basis state i, and measured "
     "the noisy distribution `p`. Which expression gives the mitigated "
     "distribution?",
     "# A[j, i] = P(measure j | prepared i);  p = A @ p_ideal", 1, [
         ("`np.linalg.solve(A, p)`", True, "exec",
          lambda: recovers(np.linalg.solve(A, p_noisy))
          and abs(aer_p0 - p_noisy[0]) < 0.005,
          "Solve A·p_ideal = p. (Checked against an Aer run with this readout "
          "error.) On real data, inversion can give small negative "
          "probabilities."),
         ("`A @ p`", False, "exec", lambda: recovers(A @ p_noisy),
          "That applies the noise a second time."),
         ("`A.T @ p`", False, "exec", lambda: recovers(A.T @ p_noisy),
          "The transpose is not the inverse."),
         ("`p / np.diag(A)`", False, "exec", lambda: recovers(p_noisy / np.diag(A)),
          "Ignores the off-diagonal (cross-talk) terms."),
     ])

item("Use the estimator primitive",
     "For Qiskit Runtime's V2 Estimator, what does `resilience_level = 0` do?",
     "", 1, [
         ("Applies no error mitigation.", True, "src",
          lambda: "* 0: No mitigation." in EST_SRC,
          "Level 0 bypasses the built-in mitigation."),
         ("Mitigates readout errors only.", False, "src",
          lambda: "* 0: Minimal mitigation costs. Mitigate error associated "
                  "with readout errors." in EST_SRC,
          "That is level 1, the default."),
         ("Applies zero-noise extrapolation.", False, "src",
          lambda: "* 0: Medium" in EST_SRC,
          "Bias-reducing methods appear at level 2."),
         ("It is rejected; the minimum level is 1.", False, "exec",
          lambda: _rejects_level_zero(), "Level 0 is valid."),
     ])


def _rejects_level_zero():
    try:
        EstimatorOptions(resilience_level=0)
        return False
    except Exception:
        return True


item("Use the estimator primitive",
     "What is the default `resilience_level` of the V2 Estimator, and what "
     "does that level mitigate?", "", 1, [
         ("1: readout errors.", True, "src",
          lambda: "Default: 1." in EST_SRC and
          "* 1: Minimal mitigation costs. Mitigate error associated with readout errors."
          in EST_SRC,
          "The installed source documents level 1 as the default."),
         ("0: nothing.", False, "src", lambda: "Default: 0." in EST_SRC,
          "Level 0 must be requested explicitly."),
         ("2: gate errors via extrapolation.", False, "src",
          lambda: "Default: 2." in EST_SRC, "Level 2 is not the default."),
         ("There is no default; it must always be set.", False, "src",
          lambda: "Default: 1." not in EST_SRC, "The default is documented."),
     ])

# ------------------------------------------------------ Parameterized circuits
pa, pb = Parameter("a"), Parameter("b")
qcp = QuantumCircuit(1)
qcp.rx(pb, 0)
qcp.ry(pa, 0)
boundp = qcp.assign_parameters([1.0, 2.0])
rx_val = float(boundp.data[0].operation.params[0])
ry_val = float(boundp.data[1].operation.params[0])
item("Create quantum circuits",
     "Parameter `b` is used first and `a` second. What does "
     "`qc.assign_parameters([1.0, 2.0])` bind?",
     'a, b = Parameter("a"), Parameter("b")\nqc = QuantumCircuit(1)\n'
     "qc.rx(b, 0)\nqc.ry(a, 0)\nbound = qc.assign_parameters([1.0, 2.0])", 1, [
         ("a = 1.0 and b = 2.0", True, "exec",
          lambda: ry_val == 1.0 and rx_val == 2.0,
          "A list binds in the order of `qc.parameters`, which is sorted by name, "
          "not by order of use."),
         ("b = 1.0 and a = 2.0", False, "exec",
          lambda: rx_val == 1.0 and ry_val == 2.0,
          "Order of use does not decide; sorted order does."),
         ("It raises an error: a list is not accepted.", False, "exec",
          lambda: False, "The call above succeeded with a list."),
         ("Both parameters are set to 1.0.", False, "exec",
          lambda: rx_val == 1.0 and ry_val == 1.0, "Values bind one to one."),
     ])

pv = ParameterVector("θ", 3)
qcv = QuantumCircuit(1)
for k in range(3):
    qcv.rz(pv[k], 0)
item("Create quantum circuits",
     "`pv = ParameterVector(\"θ\", 3)` and all three elements are used in a "
     "circuit. What is `pv[1].name`?",
     'pv = ParameterVector("θ", 3)', 1, [
         ("`θ[1]`", True, "exec", lambda: pv[1].name == "θ[1]",
          "Elements are named with the vector name and an index."),
         ("`θ1`", False, "exec", lambda: pv[1].name == "θ1", "Brackets are included."),
         ("`θ_1`", False, "exec", lambda: pv[1].name == "θ_1", "No underscore."),
         ("`pv[1]`", False, "exec", lambda: pv[1].name == "pv[1]",
          "The Python variable name is irrelevant."),
     ])


# ------------------------------------------------------------------ machinery
def check_spec():
    raw = urllib.request.urlopen(urllib.request.Request(
        SPEC_URL, headers={"User-Agent": "Mozilla/5.0"}), timeout=30).read().decode("utf-8", "ignore")
    txt = re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", raw)))
    missing = [q for q in SPEC_QUOTES if q not in txt]
    return missing


def main():
    failures = []
    for n, it in enumerate(ITEMS, 1):
        n_true = 0
        for text, expected, kind, payload, _r in it["options"]:
            n_true += bool(expected)
            if kind in ("exec", "src"):
                got = bool(payload())
                if got != expected:
                    failures.append(f"item {n}: expected {expected}, got {got}: {text}")
        if n_true != it["choose"]:
            failures.append(f"item {n}: {n_true} true options, asks for {it['choose']}")
    spec_note = "spec quotes not re-checked this run (use --check-spec)"
    if "--check-spec" in sys.argv:
        missing = check_spec()
        if missing:
            failures += [f"spec quote not found on {SPEC_URL}: {q}" for q in missing]
        else:
            spec_note = f"all {len(SPEC_QUOTES)} spec quotes found on the live page"
    if failures:
        print("VERIFICATION FAILED")
        print("\n".join(failures))
        return 1

    letters = "ABCDE"
    for seed in range(1000):
        rng = random.Random(seed)
        laid = []
        for it in ITEMS:
            opts = list(it["options"])
            rng.shuffle(opts)
            laid.append(dict(it, options=opts))
        width = max(len(it["options"]) for it in laid)
        pc = [0] * width
        for it in laid:
            for i, o in enumerate(it["options"]):
                if o[1]:
                    pc[i] += 1
        if max(pc[:4]) - min(pc[:4]) <= 2:
            break

    header = (f"Verified on {date.today().isoformat()} with qiskit {qiskit.__version__}, "
              f"qiskit-ibm-runtime {qiskit_ibm_runtime.__version__}, qiskit-aer "
              f"{qiskit_aer.__version__}; {spec_note}. Layout seed {seed}. "
              "Regenerate with `python drills/gap_drills.py --check-spec`.\n")
    q = ["# Gap drills: C1000-179 syllabus objectives the bank barely covers\n",
         "OpenQASM 3 types, bypassing built-in mitigation and doing your own, and "
         "parameterized circuits. **Separate from the protected mocks.** Original "
         "items. Answers are in `GAP_DRILLS_KEY.md`; open it only after answering. "
         "79 seconds per item is exam pace.\n", header]
    k = ["# Gap drills: answer key\n", header,
         "Source per option: exec = checked by running Qiskit; spec = quoted from "
         f"the OpenQASM specification ({SPEC_URL}); src = read from the installed "
         "qiskit-ibm-runtime source.\n"]
    for n, it in enumerate(laid, 1):
        tag = "choose TWO" if it["choose"] == 2 else "choose ONE"
        q.append(f"\n## {n}. {it['domain']} ({tag})\n\n{it['prompt']}\n")
        if it["code"]:
            q.append(f"\n```python\n{it['code']}\n```\n")
        for i, o in enumerate(it["options"]):
            q.append(f"- **{letters[i]}.** {o[0]}")
        right = "".join(letters[i] for i, o in enumerate(it["options"]) if o[1])
        k.append(f"\n## {n}. {it['domain']}: **{right}**\n")
        for i, (text, truth, kind, payload, reason) in enumerate(it["options"]):
            quote = f' Spec: "{payload}"' if kind == "spec" and payload else ""
            k.append(f"- {letters[i]} ({'TRUE' if truth else 'false'}; {kind}): {reason}{quote}")
    (HERE / "GAP_DRILLS.md").write_text("\n".join(q) + "\n", encoding="utf-8")
    (HERE / "GAP_DRILLS_KEY.md").write_text("\n".join(k) + "\n", encoding="utf-8")
    print(f"PASS: {len(ITEMS)} items; {spec_note}; seed {seed}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
