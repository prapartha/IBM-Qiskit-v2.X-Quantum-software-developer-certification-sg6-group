# OpenQASM + Runtime REST: study sheet (exam domain 8, 6%, about 4 questions)

Built 5 Dec 2026 from the five syllabus links. Every page was read, and every
Qiskit claim marked ✔ was run on local Qiskit 2.3.1. The IBM pages now
reference `qiskit[all]~=2.6.2`. The local checks do not establish the
exam's exact patch version or compatibility across all 2.x releases.

Budget: about 2 h total. Use this sheet to revise, and use the pages only to
look things up.

---

## 1. PhotonQ "Syntax" (10 min): a warm-up only

**What you learn:** declarations, gate calls and measurements end in `;`;
formatting between tokens is flexible; `//` comments end at the newline; identifiers are
case-sensitive (`q_a` ≠ `q_A`). Its one example is a complete **OpenQASM 2**
program (`OPENQASM 2.0;`, `include "qelib1.inc";`, `qreg`, `creg`,
`measure q[0] -> c[0];`).

**Trap:** PhotonQ says identifiers must start with a *lowercase* letter, so
`Q` and `_Q` are invalid. That is the **OpenQASM 2** rule. The OpenQASM 3 spec
allows any letter, an underscore, or certain Unicode characters. If a question
asks "valid identifier in OpenQASM 3", `_Q` is valid.

**Skip:** the rest of the page. It has nothing on OpenQASM 3, and nothing on
Qiskit.

---

## 2. OpenQASM 3 "Types and Casting" (35 min): the heaviest page

### Declarations
| Type | Syntax | Notes |
|---|---|---|
| qubit | `qubit q;` `qubit[3] q;` | starts in an **undefined** state; global; can't be declared inside `gate`/`def` |
| physical qubit | `$0`, `$1` | **never declared**; global; can't be aliased or used in `gate` bodies |
| old style | `qreg q[3];` `creg c[3];` | kept only for backward compatibility (qreg "will be removed") |
| bit | `bit b;` `bit[4] c = "0101";` | `bit` ≠ `bit[1]`: `bit` takes 0/1/true/false, `bit[1]` takes `"0"`/`"1"` |
| bool | `bool f = true;` | `bool` and a single `bit` are implicitly interchangeable |
| int / uint | `int[16] x;` `uint[8] n;` | no width = machine width; unsized types are **distinct** for casting |
| float | `float[64] x;` | IEEE 754; `float[64]` = double |
| angle | `angle[n] a;` | stored value 1 means **2π/2ⁿ**; MSB = π; values wrap mod 2π |
| complex | `complex[float[64]] z = 1 + 2im;` | `real()`, `imag()` |
| duration / stretch | `duration d = 100ns;` | units `ns us ms s dt`; `stretch` is a non-negative, compiler-resolved duration |
| const | `const int[8] N = 4;` | must be initialized; can't be reassigned; register sizes must be const |
| array | `array[int[32], 5] a = {0,1,2,3,4};` | global only; **no** bit, qubit or stretch base types; up to 7 dims |

**Rules to practise**
- **One declaration per statement:** `int x, y, z;` is invalid for every type.
- **Sizes must be compile-time constants:** `uint n = 32; qubit[n] q;` is invalid.
- Built-in constants: `pi`/`π`, `tau`/`τ` (= 2π), `euler`/`ℇ`.
- **Aliasing:** `let a = q[1:3];`. **Concatenation:** `q1 ++ q2`. For registers both return references, not copies.
- **Ranges include the end:** `q[0:2]` is q[0], q[1], q[2]. Step: `a:step:b`. Negative indices are allowed.
- Bit-slicing a classical value: `bit[1] lsb = myInt[0];`.

### Casting table (verified verbatim, row = FROM, column = TO)

| from \ to | bool | int | uint | float | angle | bit | duration | qubit |
|---|---|---|---|---|---|---|---|---|
| **bool** | – | ✔ | ✔ | ✔ | ✗ | ✔ | ✗ | ✗ |
| **int** | ✔ | – | ✔ | ✔ | ✗ | ✔ | ✗ | ✗ |
| **uint** | ✔ | ✔ | – | ✔ | ✗ | ✔ | ✗ | ✗ |
| **float** | ✔ | ✔ | ✔ | – | ✔ | **✗** | ✗ | ✗ |
| **angle** | ✔ | **✗** | **✗** | **✗** | – | ✔ | ✗ | ✗ |
| **bit** | ✔ | ✔ | ✔ | **✗** | ✔ | – | ✗ | ✗ |
| **duration** | ✗ | ✗ | ✗ | ✗\* | ✗ | ✗ | – | ✗ |
| **qubit** | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | – |

\* Duration → float only by division: `a / 1ns`.

**How to remember it**
- `qubit` and `duration` cast to nothing.
- Among the other types in the table, `angle` can go to `bool` and equal-width `bit[n]`.
  Converting between angle precisions is also supported. Float → angle works, but angle → float does not.
- **Float and bit don't cast to each other, in either direction.**
- **Width must match** for int[n]↔bit[m], uint[n]↔bit[m], angle[n]↔bit[m] (n == m).
  Between bit registers of different widths you must slice. Bit ↔ int uses little-endian
  two's complement.
- Anything → bool means `val != 0`. Float → int drops the fraction.
  Float → angle rounds to the nearest representable value, with ties going to even.
- An out-of-range cast is implementation-specific, and the vendor must document it.

---

## 3. IBM "OpenQASM 3 and the Qiskit SDK" (15 min)

| Direction | Function | Takes / returns |
|---|---|---|
| import from file | `qiskit.qasm3.load(filename)` | → `QuantumCircuit` |
| import from string | `qiskit.qasm3.loads(program)` | → `QuantumCircuit` |
| export to string | `qiskit.qasm3.dumps(qc)` | → `str` |
| export to file | `qiskit.qasm3.dump(qc, f)` | writes to an open file |

**Memory hook:** the **s** means **string**. `load`/`dump` work on a file.

- ✔ **Import needs an extra package:** `pip install qiskit-qasm3-import`.
  Without it, `qasm3.loads` raises `MissingOptionalLibraryError`. Export
  (`dumps`/`dump`) needs nothing extra.
- The page calls these tools "exploratory"; they will keep evolving.
- ✔ In this example, `measure_all()` adds the barrier and the classical register
  named **`meas`** to the circuit; the exporter just prints what is already there:
  ```
  OPENQASM 3.0;
  include "stdgates.inc";
  bit[2] meas;
  qubit[2] q;
  h q[0];
  cx q[0], q[1];
  barrier q[0], q[1];
  meas[0] = measure q[0];
  meas[1] = measure q[1];
  ```
- ✔ `if_test` circuits export to version 3 as `if (c[0]) { ... }`. Exporting the same
  circuit with `qasm2.dumps` raises `QASM2ExportError`.
- The page's import example shows what version 3 can express: `input float[64]`, `let`,
  custom `gate`, `ctrl @ inv @` modifiers, `while`, `if`, `reset`, and mid-circuit measurement.

---

## 4. IBM "OpenQASM 2 and the Qiskit SDK" (25 min)

| Function | Signature (✔ checked on 2.3.1) |
|---|---|
| `qasm2.load` | `(filename, *, include_path=('.',), include_input_directory='append', custom_instructions=(), custom_classical=(), strict=False)` |
| `qasm2.loads` | `(string, *, include_path=('.',), custom_instructions=(), custom_classical=(), strict=False)` |
| `qasm2.dump` | `(circuit, filename_or_stream)` |
| `qasm2.dumps` | `(circuit)` → `str` |

- ✔ `qc.qasm()` no longer exists. Use `qasm2.dumps(qc)`.
- `"qelib1.inc"` = the standard gates from the original OpenQASM 2 paper, mapped to
  Qiskit circuit-library gates. ✔ Without the include, even `h` is "not defined".
- **`CustomInstruction(name, num_params, num_qubits, constructor, builtin=False)`**
  links a gate name to a Qiskit gate class. Its constructor takes the *parameters*,
  not the qubits.
  - `builtin=True` lets the program use the gate with **no `gate` definition**.
  - A `gate` statement whose name matches but whose param/qubit counts differ raises `QASM2ParseError`.
- **`CustomClassical(name, num_params, callable)`** adds classical functions
  usable inside gate arguments, e.g. `math.atan2`. It's a Qiskit extension, not
  part of OpenQASM 2.
- **Strict mode** (✔ checked):
  - The default is relaxed: it accepts a missing `OPENQASM 2.0;` header, extra `;` and trailing commas.
  - `strict=True` follows the spec to the letter. A missing header raises `QASM2ParseError`
    ("the first statement must be 'OPENQASM 2.0;'").
- **The legacy-exporter trap** (✔ reproduced):
  - Qiskit's exporter still assumes a bigger `qelib1.inc` than the real one.
  - So `qasm2.dumps` of a circuit with `rxx` writes `rxx(0.5) q[0],q[1];` with no
    definition, and **`qasm2.loads` of that output fails**.
  - Fix: `qasm2.loads(s, custom_instructions=qasm2.LEGACY_CUSTOM_INSTRUCTIONS)`.
- `QuantumCircuit.from_qasm_str` / `from_qasm_file` still exist (version 2) but
  aren't on this page.

### Version 2 vs version 3

| | OpenQASM 2 | OpenQASM 3 |
|---|---|---|
| header | `OPENQASM 2.0;` | `OPENQASM 3.0;` |
| standard include | `qelib1.inc` | `stdgates.inc` |
| registers | `qreg q[2]; creg c[2];` | `qubit[2] q; bit[2] c;` |
| measure | `measure q[0] -> c[0];` | `c[0] = measure q[0];` |
| control flow | `if (creg == int)` only | `if/else`, `for`, `while`, `switch` |
| classical types | none (just creg) | int, uint, float, angle, bool, complex, duration… |
| subroutines / modifiers / timing | no | `def`, `ctrl @`, `inv @`, `pow @`, `delay`, `stretch` |
| identifiers | must start lowercase | letter, `_`, or Unicode |

---

## 5. Qiskit Runtime REST API (25 min)

You don't need to send anything. Learn the shape of the workflow.

**Base URL:** `https://quantum.cloud.ibm.com/api/v1/...`
(eu-de: `https://eu-de.quantum.cloud.ibm.com/api/v1/...`)

**Authentication, two steps**
1. Swap an API key for a bearer token:
   `POST https://iam.cloud.ibm.com/identity/token`, form body
   `grant_type=urn:ibm:params:oauth:grant-type:apikey&apikey=...`.
   The token lasts **at most 1 hour** (`expires_in: 3600`).
2. For the authenticated QPU job request shown below, send:
   `Authorization: Bearer <token>`, `Service-CRN: <instance CRN>`,
   `IBM-API-Version: YYYY-MM-DD`.

**Endpoints to recognize**
| Action | Call |
|---|---|
| submit job | `POST /v1/jobs` (the only one that **creates** work) |
| job details / status | `GET /v1/jobs/{id}` |
| results | `GET /v1/jobs/{id}/results` |
| list jobs | `GET /v1/jobs` (filters: `pending`, `backend`, `session_id`, `tags`; max 200) |
| cancel | **`POST /v1/jobs/{id}/cancel`** (POST, not DELETE) |
| delete | `DELETE /v1/jobs/{id}` (only once the job has finished) |
| metrics / logs | `GET /v1/jobs/{id}/metrics`, `/logs` |
| session | `POST /v1/sessions` (`mode`: `batch` or `dedicated`; default `max_ttl` 28800 s) |
| close session | `DELETE /v1/sessions/{id}/close` (queued jobs won't run; running ones finish) |
| backends | `GET /v1/backends`, `/{id}/configuration`, `/properties`, `/status` |

**Job body (from the docs example)**
```json
{
  "program_id": "estimator",
  "backend": "ibm_brisbane",
  "params": {
    "pubs": [["OPENQASM 3.0; include \"stdgates.inc\"; bit[1] c; x $0; c[0] = measure $0;", "Z"]],
    "options": {"dynamical_decoupling": {"enable": true}},
    "version": 2
  }
}
```
- `program_id` is `"sampler"` or `"estimator"`.
- **Circuits travel as OpenQASM 3 strings** inside `pubs` in this example.
  `$0` names a physical qubit; it does not prove the circuit is valid for the backend.
  The instructions and qubits they act on must also be supported by that target.
- An estimator PUB pairs a circuit with an observable (`"Z"`). Options mirror the
  Python primitives' options.
- Status values: `Queued`, `Running`, `Completed`, `Cancelled`,
  `Cancelled - Ran too long`, `Failed`.
- Rate limit: 5 job submissions per minute per user. HTTP 409 = usage exceeds the
  instance limit.

**Why this sits with OpenQASM:** REST has no Python objects, so the circuit
*must* be serialized. That's the reason `qasm3.dumps` matters in practice.

---

## Self-check (answer from memory, then verify above)
1. Which function imports OpenQASM 3 *text*, and what must be installed first?
2. Write the version 3 form of `creg c[2]; measure q[1] -> c[1];`.
3. Is `float[64] f = 1.0; bit[64] b = bit[64](f);` legal?
4. Is `angle[8] a = pi; float[64] f = float[64](a);` legal?
5. What does stored value 3 in an `angle[4]` represent?
6. `qasm2.dumps` of a circuit containing `rxx` won't re-import. Why, and what's the fix?
7. Which three identity, instance and version headers appear in the QPU job example? Which HTTP method cancels a job?
8. Valid in OpenQASM 3: `int a, b;`? `bit[2] c = "01";`? `_q`?

<details><summary>Answers</summary>

1. `qasm3.loads`; `pip install qiskit-qasm3-import`.
2. `bit[2] c; c[1] = measure q[1];`
3. No: float → bit is forbidden.
4. No: angle → float is forbidden.
5. 3 · 2π/16 = 3π/8.
6. The exporter assumes a legacy `qelib1.inc` with `rxx`, but the real one doesn't have it. Pass `custom_instructions=qasm2.LEGACY_CUSTOM_INSTRUCTIONS`.
7. Authorization (Bearer), Service-CRN, IBM-API-Version; cancel uses POST `/jobs/{id}/cancel`.
8. No (one declaration per statement); yes; yes.
</details>

Then do `drills/GAP_DRILLS.md` items 1–8, timed at 79 s each.
