(function (root) {
  "use strict";

  // Question bank for IBM C1000-179 practice.
  // Original content written from the published exam objectives and official
  // Qiskit documentation. Code-snippet questions were verified by executing
  // them against Qiskit locally. No exam-dump or third-party practice
  // material was used.

  const CERT_DATA = {
  "verifiedOn": "2026-07-20",
  "exam": {
    "code": "C1000-179",
    "name": "Fundamentals of Quantum Computing Using Qiskit v2.X Developer",
    "credential": "IBM Certified Quantum Computation using Qiskit v2.X Developer - Associate",
    "questions": 68,
    "minutes": 90,
    "passingCorrect": 47
  },
  "domains": [
    {
      "id": "operations",
      "name": "Perform quantum operations",
      "weight": 16,
      "count": 11,
      "objectives": [
        "Define Pauli operators",
        "Apply quantum operations"
      ],
      "apis": [
        "Pauli",
        "SparsePauliOp",
        "Statevector",
        "Operator",
        "QuantumCircuit gate methods"
      ],
      "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info"
    },
    {
      "id": "visualize",
      "name": "Visualize circuits, measurements, and states",
      "weight": 11,
      "count": 8,
      "objectives": [
        "Visualize circuits",
        "Visualize measurements",
        "Visualize states"
      ],
      "apis": [
        "QuantumCircuit.draw",
        "plot_histogram",
        "plot_distribution",
        "plot_bloch_multivector",
        "plot_state_city"
      ],
      "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/visualization"
    },
    {
      "id": "create",
      "name": "Create quantum circuits",
      "weight": 18,
      "count": 12,
      "objectives": [
        "Dynamic circuits",
        "Parameterized circuits",
        "Transpilation and optimization",
        "Basic circuits"
      ],
      "apis": [
        "QuantumCircuit",
        "Parameter",
        "assign_parameters",
        "if_test",
        "generate_preset_pass_manager",
        "Target"
      ],
      "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit"
    },
    {
      "id": "run",
      "name": "Run quantum circuits",
      "weight": 15,
      "count": 10,
      "objectives": [
        "Job, batch, and session modes",
        "Runtime V2 primitives",
        "PUB broadcasting",
        "ISA preparation"
      ],
      "apis": [
        "QiskitRuntimeService",
        "Batch",
        "Session",
        "SamplerV2",
        "EstimatorV2"
      ],
      "source": "https://quantum.cloud.ibm.com/docs/en/guides/execution-modes"
    },
    {
      "id": "sampler",
      "name": "Use the Sampler primitive",
      "weight": 12,
      "count": 8,
      "objectives": [
        "Sampler options",
        "Dynamical decoupling",
        "Sampling theory and V2 results"
      ],
      "apis": [
        "SamplerV2",
        "StatevectorSampler",
        "SamplerOptions",
        "BitArray"
      ],
      "source": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives"
    },
    {
      "id": "estimator",
      "name": "Use the Estimator primitive",
      "weight": 12,
      "count": 8,
      "objectives": [
        "Estimator options",
        "Resilience levels",
        "Expectation values and precision"
      ],
      "apis": [
        "EstimatorV2",
        "StatevectorEstimator",
        "EstimatorOptions",
        "SparsePauliOp"
      ],
      "source": "https://quantum.cloud.ibm.com/docs/en/guides/estimator-noise-management"
    },
    {
      "id": "results",
      "name": "Retrieve and analyze results",
      "weight": 10,
      "count": 7,
      "objectives": [
        "Retrieve previous Runtime jobs",
        "Monitor and cancel jobs",
        "Interpret V2 results"
      ],
      "apis": [
        "job_id",
        "status",
        "result",
        "cancel",
        "QiskitRuntimeService.job",
        "QiskitRuntimeService.jobs"
      ],
      "source": "https://quantum.cloud.ibm.com/docs/en/guides/monitor-job"
    },
    {
      "id": "qasm",
      "name": "Operate with OpenQASM",
      "weight": 6,
      "count": 4,
      "objectives": [
        "OpenQASM 3 types and semantics",
        "QASM 2/3 interoperation",
        "Runtime REST concepts"
      ],
      "apis": [
        "qiskit.qasm2",
        "qiskit.qasm3",
        "load",
        "loads",
        "dump",
        "dumps",
        "IAM bearer token",
        "POST /api/v1/jobs",
        "program_id"
      ],
      "source": "https://quantum.cloud.ibm.com/docs/en/guides/interoperate-qiskit-qasm3"
    }
  ],
  "diagnostic": [
    {
      "prompt": "Which matrix represents the Pauli-X operator?",
      "options": [
        "[[1, 0], [0, 1]]",
        "[[0, 1], [1, 0]]",
        "[[1, 0], [0, -1]]",
        "[[0, -i], [i, 0]]"
      ],
      "answer": 1,
      "explanation": "Pauli X exchanges the |0> and |1> amplitudes.",
      "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info",
      "code": "",
      "id": "D-operations-1",
      "domain": "operations"
    },
    {
      "prompt": "What state results when Y acts on |0>?",
      "options": [
        "i|1>",
        "-i|1>",
        "|1>",
        "-|1>"
      ],
      "answer": 0,
      "explanation": "The Pauli-Y matrix maps |0> to i|1>.",
      "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info",
      "code": "",
      "id": "D-operations-2",
      "domain": "operations"
    },
    {
      "prompt": "Which operation implements exp(-i theta X tensor X / 2) on two qubits?",
      "options": [
        "SwapGate(theta)",
        "RXXGate(theta)",
        "CXGate(theta)",
        "RZZGate(theta)"
      ],
      "answer": 1,
      "explanation": "RXXGate is the two-qubit XX-interaction rotation.",
      "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info",
      "code": "",
      "id": "D-operations-3",
      "domain": "operations"
    },
    {
      "prompt": "For a controlled-Z gate, which computational basis state acquires a minus sign?",
      "options": [
        "|00>",
        "|11>",
        "|01>",
        "|10>"
      ],
      "answer": 1,
      "explanation": "CZ is diagonal with entries 1, 1, 1, -1.",
      "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info",
      "code": "",
      "id": "D-operations-4",
      "domain": "operations"
    },
    {
      "prompt": "Which draw argument controls line wrapping for a wide circuit?",
      "options": [
        "shots",
        "layout",
        "fold",
        "scale"
      ],
      "answer": 2,
      "explanation": "The fold parameter sets the maximum output width before wrapping.",
      "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/visualization",
      "code": "",
      "id": "D-visualize-1",
      "domain": "visualize"
    },
    {
      "prompt": "A Sampler result contains counts keyed by bitstrings. Which visualization accepts that dictionary directly?",
      "options": [
        "plot_bloch_multivector",
        "plot_gate_map",
        "plot_histogram",
        "plot_state_paulivec"
      ],
      "answer": 2,
      "explanation": "plot_histogram accepts counts dictionaries directly.",
      "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/visualization",
      "code": "",
      "id": "D-visualize-2",
      "domain": "visualize"
    },
    {
      "prompt": "Which state visualization uses separate 3D bars for real and imaginary density-matrix components?",
      "options": [
        "plot_state_qsphere",
        "plot_bloch_vector",
        "plot_histogram",
        "plot_state_city"
      ],
      "answer": 3,
      "explanation": "The city plot renders real and imaginary components as 3D bar charts.",
      "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/visualization",
      "code": "",
      "id": "D-visualize-3",
      "domain": "visualize"
    },
    {
      "prompt": "What is normally returned by qc.draw('mpl') in a notebook?",
      "options": [
        "A transpiled circuit",
        "A Statevector",
        "A counts dictionary",
        "A Matplotlib Figure"
      ],
      "answer": 3,
      "explanation": "The Matplotlib drawer returns a Figure object and may also display it.",
      "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/visualization",
      "code": "",
      "id": "D-visualize-4",
      "domain": "visualize"
    },
    {
      "prompt": "Which method repeats a circuit's instruction sequence an integer number of times?",
      "options": [
        "compose_empty",
        "for_loop only",
        "power_counts",
        "repeat"
      ],
      "answer": 3,
      "explanation": "QuantumCircuit.repeat creates a circuit containing repeated copies.",
      "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit",
      "code": "",
      "id": "D-create-1",
      "domain": "create"
    },
    {
      "prompt": "Which context-manager method creates a dynamic branch controlled by a classical condition?",
      "options": [
        "compose",
        "for_loop",
        "if_test",
        "box"
      ],
      "answer": 2,
      "explanation": "QuantumCircuit.if_test builds an if/else control-flow operation.",
      "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit",
      "code": "",
      "id": "D-create-2",
      "domain": "create"
    },
    {
      "prompt": "Which method expands composite instructions into lower-level definitions for inspection?",
      "options": [
        "reverse_bits",
        "control",
        "decompose",
        "measure_active"
      ],
      "answer": 2,
      "explanation": "decompose replaces instructions that have definitions with those definitions.",
      "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit",
      "code": "",
      "id": "D-create-3",
      "domain": "create"
    },
    {
      "prompt": "Which statement defines an ISA circuit for Runtime V2?",
      "options": [
        "It was simulated locally",
        "It contains no parameters",
        "It has exactly one classical register",
        "It uses only target-supported instructions and obeys connectivity"
      ],
      "answer": 3,
      "explanation": "Runtime V2 expects circuits already transformed for the backend ISA.",
      "source": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives",
      "code": "",
      "id": "D-create-4",
      "domain": "create"
    },
    {
      "prompt": "Which mode suits several independent jobs whose inputs are all ready?",
      "options": [
        "Statevector",
        "Session",
        "Job per circuit only",
        "Batch"
      ],
      "answer": 3,
      "explanation": "Batch schedules independent multi-job workloads together and parallelizes classical preparation.",
      "source": "https://quantum.cloud.ibm.com/docs/en/guides/execution-modes",
      "code": "",
      "id": "D-run-1",
      "domain": "run"
    },
    {
      "prompt": "What does Session.close() do?",
      "options": [
        "Cancels all pending jobs",
        "Logs out the service",
        "Stops accepting new jobs while existing jobs may finish",
        "Deletes results"
      ],
      "answer": 2,
      "explanation": "close ends new submission acceptance; cancel is used to cancel pending session jobs.",
      "source": "https://quantum.cloud.ibm.com/docs/en/guides/execution-modes",
      "code": "",
      "id": "D-run-2",
      "domain": "run"
    },
    {
      "prompt": "Which statement about calibrations during a batch is correct?",
      "options": [
        "Calibration jobs may occur between batch jobs",
        "Calibrations are permanently disabled",
        "A batch always has exclusive backend access",
        "Batch results ignore calibration data"
      ],
      "answer": 0,
      "explanation": "Unlike a session, a batch is not guaranteed exclusive access and calibration can intervene.",
      "source": "https://quantum.cloud.ibm.com/docs/en/guides/execution-modes",
      "code": "",
      "id": "D-run-3",
      "domain": "run"
    },
    {
      "prompt": "Which Runtime primitive computes expectation values rather than sampled bitstrings?",
      "options": [
        "Batch",
        "EstimatorV2",
        "SamplerV2",
        "QiskitRuntimeService"
      ],
      "answer": 1,
      "explanation": "Estimator evaluates observables; Sampler returns samples.",
      "source": "https://quantum.cloud.ibm.com/docs/en/guides/qiskit-runtime-primitives",
      "code": "",
      "id": "D-run-4",
      "domain": "run"
    },
    {
      "prompt": "Which Runtime option can randomize supported gates to tailor coherent noise?",
      "options": [
        "QASM dumping",
        "Gate twirling",
        "Circuit drawing",
        "Layout display"
      ],
      "answer": 1,
      "explanation": "Gate twirling is a Runtime noise-suppression/randomization option.",
      "source": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives",
      "code": "",
      "id": "D-sampler-1",
      "domain": "sampler"
    },
    {
      "prompt": "What determines the width of each sampled bitstring for a register?",
      "options": [
        "The session TTL",
        "The number of Pauli terms",
        "The number of bits in that classical register",
        "The optimization level"
      ],
      "answer": 2,
      "explanation": "Each classical register contributes its declared number of output bits.",
      "source": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives",
      "code": "",
      "id": "D-sampler-2",
      "domain": "sampler"
    },
    {
      "prompt": "What is the core output of SamplerV2?",
      "options": [
        "Backend calibration tables",
        "A transpiled circuit",
        "Per-shot classical bitstrings",
        "Observable expectation values"
      ],
      "answer": 2,
      "explanation": "SamplerV2 samples classical output registers.",
      "source": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives",
      "code": "",
      "id": "D-sampler-3",
      "domain": "sampler"
    },
    {
      "prompt": "Which run call submits two already measured circuits at 128 shots each?",
      "options": [
        "sampler.run([c1, c2], shots=128)",
        "sampler.run(c1 + c2, precision=128)",
        "sampler.sample(observables=[c1,c2])",
        "sampler.run([(c1,'ZZ'),(c2,'ZZ')])"
      ],
      "answer": 0,
      "explanation": "The run-level shots value applies to both circuit PUBs.",
      "source": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives",
      "code": "",
      "id": "D-sampler-4",
      "domain": "sampler"
    },
    {
      "prompt": "Which mitigation family estimates a zero-noise value from deliberately varied noise factors?",
      "options": [
        "Dynamical decoupling",
        "Readout plotting",
        "Zero-noise extrapolation",
        "Layout routing"
      ],
      "answer": 2,
      "explanation": "ZNE fits results obtained at amplified noise factors and extrapolates toward zero noise.",
      "source": "https://quantum.cloud.ibm.com/docs/en/guides/estimator-noise-management",
      "code": "",
      "id": "D-estimator-1",
      "domain": "estimator"
    },
    {
      "prompt": "Which setting provides a simple preset for Runtime Estimator error mitigation?",
      "options": [
        "number_to_keep",
        "initial_state",
        "resilience_level",
        "fold"
      ],
      "answer": 2,
      "explanation": "Estimator resilience levels configure bundles of mitigation behavior.",
      "source": "https://quantum.cloud.ibm.com/docs/en/guides/estimator-noise-management",
      "code": "",
      "id": "D-estimator-2",
      "domain": "estimator"
    },
    {
      "prompt": "What additional uncertainty field accompanies evs in EstimatorV2 result data?",
      "options": [
        "counts",
        "memory_slots",
        "quasi_dists",
        "stds"
      ],
      "answer": 3,
      "explanation": "V2 Estimator exposes standard errors as data.stds.",
      "source": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives",
      "code": "",
      "id": "D-estimator-3",
      "domain": "estimator"
    },
    {
      "prompt": "Can an Estimator PUB contain multiple observables for one parameterized circuit?",
      "options": [
        "Yes",
        "Only in OpenQASM 2",
        "No, exactly one observable per job",
        "Only after measure_all"
      ],
      "answer": 0,
      "explanation": "V2 broadcasting supports arrays of observables and parameter sets.",
      "source": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives",
      "code": "",
      "id": "D-estimator-4",
      "domain": "estimator"
    },
    {
      "prompt": "Where can workloads also be monitored without Python?",
      "options": [
        "The OpenQASM include file",
        "The IBM Quantum Platform Workloads page",
        "The PauliList object",
        "A circuit's Matplotlib figure"
      ],
      "answer": 1,
      "explanation": "The platform dashboard displays workload IDs and statuses.",
      "source": "https://quantum.cloud.ibm.com/docs/en/guides/monitor-job",
      "code": "",
      "id": "D-results-1",
      "domain": "results"
    },
    {
      "prompt": "Which call finds recent jobs when the exact ID is unknown?",
      "options": [
        "backend.results_all()",
        "service.job(None)",
        "SamplerV2.history()",
        "service.jobs(created_after=...)"
      ],
      "answer": 3,
      "explanation": "service.jobs accepts filters including creation time.",
      "source": "https://quantum.cloud.ibm.com/docs/en/guides/monitor-job",
      "code": "",
      "id": "D-results-2",
      "domain": "results"
    },
    {
      "prompt": "What does service.jobs(limit=10) request?",
      "options": [
        "A job with ID 10",
        "Up to ten jobs matching the filters",
        "Ten additional submissions",
        "Ten shots"
      ],
      "answer": 1,
      "explanation": "limit bounds the number of listed historical jobs.",
      "source": "https://quantum.cloud.ibm.com/docs/en/guides/monitor-job",
      "code": "",
      "id": "D-results-3",
      "domain": "results"
    },
    {
      "prompt": "When is job.cancel() most likely to succeed?",
      "options": [
        "While the job is still cancelable, commonly queued",
        "After results are permanently deleted",
        "Before the job is submitted",
        "Only after it is done"
      ],
      "answer": 0,
      "explanation": "Cancellation depends on lifecycle state and is generally useful before execution completes.",
      "source": "https://quantum.cloud.ibm.com/docs/en/guides/monitor-job",
      "code": "",
      "id": "D-results-4",
      "domain": "results"
    },
    {
      "prompt": "Why is OpenQASM 3 more suitable than OpenQASM 2 for dynamic circuits?",
      "options": [
        "It removes measurement",
        "It includes richer classical types and control flow",
        "It is a plotting format",
        "It only supports one qubit"
      ],
      "answer": 1,
      "explanation": "OpenQASM 3 was designed with classical computation and dynamic control semantics.",
      "source": "https://quantum.cloud.ibm.com/docs/en/guides/interoperate-qiskit-qasm3",
      "code": "",
      "id": "D-qasm-1",
      "domain": "qasm"
    },
    {
      "prompt": "What credential is sent in the Authorization header of a Qiskit Runtime REST request after IBM Cloud IAM authentication?",
      "options": [
        "A temporary IAM bearer token",
        "The permanent IBM Cloud API key itself",
        "The Runtime job ID",
        "The backend name"
      ],
      "answer": 0,
      "explanation": "IAM exchanges the API key for a temporary bearer token, which is then supplied in the Authorization header.",
      "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit-runtime-rest",
      "code": "",
      "id": "D-qasm-2",
      "domain": "qasm"
    },
    {
      "prompt": "In OpenQASM 3, which declaration creates two classical bits?",
      "options": [
        "classical c = 2;",
        "qubit[2] c;",
        "creg c[2];",
        "bit[2] c;"
      ],
      "answer": 3,
      "explanation": "OpenQASM 3 uses the bit type; creg is OpenQASM 2 syntax.",
      "source": "https://quantum.cloud.ibm.com/docs/en/guides/interoperate-qiskit-qasm3",
      "code": "",
      "id": "D-qasm-3",
      "domain": "qasm"
    },
    {
      "prompt": "Which OpenQASM 3 statement declares two qubits?",
      "options": [
        "qubit[2] q;",
        "qreg q[2];",
        "qbits q = 2;",
        "bit[2] q;"
      ],
      "answer": 0,
      "explanation": "OpenQASM 3 uses typed qubit declarations.",
      "source": "https://quantum.cloud.ibm.com/docs/en/guides/interoperate-qiskit-qasm3",
      "code": "",
      "id": "D-qasm-4",
      "domain": "qasm"
    }
  ],
  "mocks": [
    [
      {
        "id": "code-operations-1-mA",
        "domain": "operations",
        "prompt": "What is the single measured bitstring produced by this circuit?",
        "code": "from qiskit import QuantumCircuit\nfrom qiskit.primitives import StatevectorSampler\n\nqc = QuantumCircuit(3)\nqc.x(0)\nqc.measure_all()\ncounts = StatevectorSampler().run([qc], shots=100).result()[0].data.meas.get_counts()\nprint(list(counts.keys()))",
        "options": [
          "['001']",
          "['010']",
          "['111']",
          "['100']"
        ],
        "answer": 0,
        "explanation": "Qiskit is little-endian: qubit 0 is the RIGHTMOST character of the bitstring, so X on qubit 0 gives '001'.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info"
      },
      {
        "id": "code-operations-4-mA",
        "domain": "operations",
        "prompt": "What probability dictionary does this Bell-state circuit print?",
        "code": "from qiskit import QuantumCircuit\nfrom qiskit.quantum_info import Statevector\n\nqc = QuantumCircuit(2)\nqc.h(0)\nqc.cx(0, 1)\nprobs = Statevector(qc).probabilities_dict()\nprint({k: round(v, 2) for k, v in probs.items()})",
        "options": [
          "{'00': 0.5, '11': 0.5}",
          "{'00': 1.0}",
          "{'00': 0.25, '01': 0.25, '10': 0.25, '11': 0.25}",
          "{'01': 0.5, '10': 0.5}"
        ],
        "answer": 0,
        "explanation": "H then CX on |00> gives the Bell state (|00>+|11>)/sqrt(2); each outcome has probability 0.5.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info"
      },
      {
        "id": "code-operations-7-mA",
        "domain": "operations",
        "prompt": "What is the expectation value printed here?",
        "code": "from qiskit.quantum_info import Statevector, SparsePauliOp\nsv = Statevector.from_label(\"0\")\nprint(round(sv.expectation_value(SparsePauliOp(\"Z\")).real, 3))",
        "options": [
          "1.0",
          "0.5",
          "-1.0",
          "0.0"
        ],
        "answer": 0,
        "explanation": "|0> is the +1 eigenstate of Z, so <Z> = +1.0. (|1> would give -1.0.)",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info"
      },
      {
        "id": "code-operations-10-mA",
        "domain": "operations",
        "prompt": "How many terms does the simplified operator have?",
        "code": "from qiskit.quantum_info import SparsePauliOp\nop = SparsePauliOp.from_list([(\"XX\", 1), (\"XX\", 2), (\"YY\", 1)])\nprint(len(op.simplify()))",
        "options": [
          "1",
          "3",
          "2",
          "4"
        ],
        "answer": 2,
        "explanation": "simplify() combines identical Pauli terms: the two XX terms merge into one with coefficient 3, leaving XX and YY = 2 terms.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info"
      },
      {
        "prompt": "What is the action of SWAP on the computational basis state |01>, using Qiskit's displayed q1q0 ordering?",
        "options": [
          "It remains |01>",
          "It becomes (|01>+|10>)/sqrt(2)",
          "It becomes |11>",
          "It becomes |10>"
        ],
        "answer": 3,
        "explanation": "SWAP exchanges the states of its two qubits.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info",
        "code": "",
        "id": "A-operations-5",
        "domain": "operations"
      },
      {
        "prompt": "Which Qiskit object efficiently represents a weighted sum such as 0.5*ZI - 0.25*XX?",
        "options": [
          "SparsePauliOp",
          "Statevector",
          "CouplingMap",
          "ClassicalRegister"
        ],
        "answer": 0,
        "explanation": "SparsePauliOp represents linear combinations of Pauli strings and is commonly used for observables.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info",
        "code": "",
        "id": "A-operations-6",
        "domain": "operations"
      },
      {
        "prompt": "For a controlled-Z gate, which computational basis state acquires a minus sign?",
        "options": [
          "|01>",
          "|10>",
          "|00>",
          "|11>"
        ],
        "answer": 3,
        "explanation": "CZ is diagonal with entries 1, 1, 1, -1.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info",
        "code": "",
        "id": "A-operations-7",
        "domain": "operations"
      },
      {
        "prompt": "What probability does Statevector([1/sqrt(2), 0, 0, 1/sqrt(2)]) assign to outcome '11'?",
        "options": [
          "1/2",
          "0",
          "1",
          "1/4"
        ],
        "answer": 0,
        "explanation": "Measurement probability is the squared magnitude of the |11> amplitude.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info",
        "code": "",
        "id": "A-operations-8",
        "domain": "operations"
      },
      {
        "prompt": "In Qiskit's Pauli-label convention, which label applies Z to qubit 1 and X to qubit 0?",
        "options": [
          "ZX",
          "XZ",
          "IX",
          "ZI"
        ],
        "answer": 0,
        "explanation": "Pauli labels use the same little-endian display convention: the rightmost character acts on qubit 0.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info",
        "code": "",
        "id": "A-operations-9",
        "domain": "operations"
      },
      {
        "prompt": "Which operation changes relative phase without changing computational-basis measurement probabilities?",
        "options": [
          "Z",
          "X",
          "reset",
          "SWAP"
        ],
        "answer": 0,
        "explanation": "Z changes the sign of the |1> amplitude but does not exchange basis populations.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info",
        "code": "",
        "id": "A-operations-10",
        "domain": "operations"
      },
      {
        "prompt": "What is <Z> for the state |1>?",
        "options": [
          "-1",
          "+1",
          "i",
          "0"
        ],
        "answer": 0,
        "explanation": "|1> is the -1 eigenstate of Pauli Z.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info",
        "code": "",
        "id": "A-operations-11",
        "domain": "operations"
      },
      {
        "id": "code-visualize-3-mA",
        "domain": "visualize",
        "prompt": "Which function shows one Bloch sphere per qubit?",
        "code": "from qiskit.visualization import ???\nplot_fn(Statevector(qc))",
        "options": [
          "plot_histogram",
          "plot_state_city",
          "plot_bloch_multivector",
          "plot_state_hinton"
        ],
        "answer": 2,
        "explanation": "plot_bloch_multivector draws a Bloch sphere for each qubit's reduced state. plot_state_city shows density-matrix bars; plot_histogram shows measurement counts.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/visualization"
      },
      {
        "prompt": "Which optional package is commonly required by qc.draw('mpl')?",
        "options": [
          "sympy",
          "pandas",
          "networkx",
          "pylatexenc"
        ],
        "answer": 3,
        "explanation": "The Matplotlib circuit drawer uses pylatexenc for gate labels.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/visualization",
        "code": "",
        "id": "A-visualize-2",
        "domain": "visualize"
      },
      {
        "prompt": "Which function plots raw measurement counts such as {'00': 510, '11': 514}?",
        "options": [
          "array_to_latex",
          "plot_bloch_vector",
          "plot_histogram",
          "plot_state_city"
        ],
        "answer": 2,
        "explanation": "plot_histogram accepts a count dictionary or list of count dictionaries.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/visualization",
        "code": "",
        "id": "A-visualize-3",
        "domain": "visualize"
      },
      {
        "prompt": "Which function normalizes input distributions before plotting probabilities?",
        "options": [
          "plot_state_hinton",
          "plot_histogram",
          "plot_distribution",
          "plot_gate_map"
        ],
        "answer": 2,
        "explanation": "plot_distribution displays normalized outcome probabilities.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/visualization",
        "code": "",
        "id": "A-visualize-4",
        "domain": "visualize"
      },
      {
        "prompt": "Which visualization shows each qubit's reduced state on a Bloch sphere?",
        "options": [
          "plot_coupling_map",
          "plot_histogram",
          "plot_state_city",
          "plot_bloch_multivector"
        ],
        "answer": 3,
        "explanation": "plot_bloch_multivector draws one Bloch sphere per qubit.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/visualization",
        "code": "",
        "id": "A-visualize-5",
        "domain": "visualize"
      },
      {
        "prompt": "Which state visualization uses separate 3D bars for real and imaginary density-matrix components?",
        "options": [
          "plot_state_qsphere",
          "plot_bloch_vector",
          "plot_state_city",
          "plot_histogram"
        ],
        "answer": 2,
        "explanation": "The city plot renders real and imaginary components as 3D bar charts.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/visualization",
        "code": "",
        "id": "A-visualize-6",
        "domain": "visualize"
      },
      {
        "prompt": "Which visualization emphasizes basis-state probabilities and phase on a sphere?",
        "options": [
          "plot_distribution",
          "plot_state_hinton",
          "plot_state_qsphere",
          "qc.draw"
        ],
        "answer": 2,
        "explanation": "The Q-sphere maps basis states and phases onto a sphere.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/visualization",
        "code": "",
        "id": "A-visualize-7",
        "domain": "visualize"
      },
      {
        "prompt": "Which helper displays a NumPy array as formatted LaTeX in a notebook?",
        "options": [
          "plot_state_latex",
          "matrix_to_text",
          "latex_drawer",
          "array_to_latex"
        ],
        "answer": 3,
        "explanation": "array_to_latex formats an array for notebook display.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/visualization",
        "code": "",
        "id": "A-visualize-8",
        "domain": "visualize"
      },
      {
        "id": "code-create-3-mA",
        "domain": "create",
        "prompt": "What is the name of the classical register created here?",
        "code": "from qiskit import QuantumCircuit\nqc = QuantumCircuit(2)\nqc.h(0)\nqc.measure_all()\nprint([r.name for r in qc.cregs])",
        "options": [
          "['measure']",
          "['creg']",
          "['c']",
          "['meas']"
        ],
        "answer": 3,
        "explanation": "measure_all() appends a barrier and a new classical register named 'meas'. This name is what you index in SamplerV2 results: result[0].data.meas.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit"
      },
      {
        "id": "code-create-7-mA",
        "domain": "create",
        "prompt": "With optimization_level=0, what does count_ops() print?",
        "code": "from qiskit import QuantumCircuit, transpile\nqc = QuantumCircuit(1)\nqc.h(0)\nqc.h(0)\nt = transpile(qc, basis_gates=[\"u\", \"cx\"], optimization_level=0)\nprint(dict(t.count_ops()))",
        "options": [
          "{'h': 2}",
          "{}",
          "{'u': 2}",
          "{'u': 1}"
        ],
        "answer": 2,
        "explanation": "optimization_level=0 performs NO optimization — it only translates to the basis, so the two H gates become two u gates instead of cancelling. Levels 1 and above cancel them to an empty circuit.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/transpile"
      },
      {
        "id": "code-create-9-mA",
        "domain": "create",
        "prompt": "How many qubits does the composed circuit have?",
        "code": "from qiskit import QuantumCircuit\na = QuantumCircuit(2); a.h(0)\nb = QuantumCircuit(2); b.cx(0, 1)\nprint(a.compose(b).num_qubits)",
        "options": [
          "It raises an error",
          "2",
          "4",
          "1"
        ],
        "answer": 1,
        "explanation": "compose() overlays the second circuit onto the first on the same qubits; it does not concatenate registers. Use tensor() to widen.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit"
      },
      {
        "id": "code-create-12-mA",
        "domain": "create",
        "prompt": "What is the effect of `barrier()` here?",
        "code": "from qiskit import QuantumCircuit\nqc = QuantumCircuit(1)\nqc.h(0)\nqc.barrier()\nqc.h(0)",
        "options": [
          "It measures the qubit and stores the outcome in an implicit classical bit",
          "It resets the qubit back to the |0> state before the next gate is applied",
          "It has no effect on transpilation and exists purely to improve the drawing",
          "It prevents the transpiler from optimising across it, so the two H gates are not cancelled"
        ],
        "answer": 3,
        "explanation": "A barrier is a transpiler directive: optimisation passes do not commute or cancel gates across it. It is not a physical operation.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/transpile"
      },
      {
        "prompt": "Which context-manager method creates a dynamic branch controlled by a classical condition?",
        "options": [
          "box",
          "if_test",
          "compose",
          "for_loop"
        ],
        "answer": 1,
        "explanation": "QuantumCircuit.if_test builds an if/else control-flow operation.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit",
        "code": "",
        "id": "A-create-5",
        "domain": "create"
      },
      {
        "prompt": "Which control-flow construct repeats while a runtime classical condition remains true?",
        "options": [
          "delay",
          "switch",
          "while_loop",
          "repeat"
        ],
        "answer": 2,
        "explanation": "while_loop expresses condition-controlled runtime iteration.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit",
        "code": "",
        "id": "A-create-6",
        "domain": "create"
      },
      {
        "prompt": "Which construct repeats a circuit block over a known iterable of index values?",
        "options": [
          "if_test",
          "measure_all",
          "control",
          "for_loop"
        ],
        "answer": 3,
        "explanation": "for_loop represents a counted control-flow loop.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit",
        "code": "",
        "id": "A-create-7",
        "domain": "create"
      },
      {
        "prompt": "What is the main purpose of transpilation for hardware?",
        "options": [
          "Rewrite a circuit to the target ISA and connectivity",
          "Add random measurements",
          "Convert Python to C++",
          "Calculate an exact statevector"
        ],
        "answer": 0,
        "explanation": "Transpilation maps and optimizes a circuit for a backend Target.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/transpile",
        "code": "",
        "id": "A-create-8",
        "domain": "create"
      },
      {
        "prompt": "Which function creates a staged preset transpilation pipeline for a backend?",
        "options": [
          "build_runtime",
          "make_transpiler",
          "generate_preset_pass_manager",
          "compile_qasm"
        ],
        "answer": 2,
        "explanation": "generate_preset_pass_manager returns a StagedPassManager for a chosen optimization level and target.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/transpile",
        "code": "",
        "id": "A-create-9",
        "domain": "create"
      },
      {
        "prompt": "What hardware restriction is represented by a CouplingMap?",
        "options": [
          "User account quota",
          "Available classical memory",
          "Allowed two-qubit interactions",
          "Maximum shot count"
        ],
        "answer": 2,
        "explanation": "A coupling map describes directed or undirected qubit connectivity.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/transpile",
        "code": "",
        "id": "A-create-10",
        "domain": "create"
      },
      {
        "prompt": "Which preset optimization level generally performs the most expensive optimization search?",
        "options": [
          "3",
          "1",
          "2",
          "0"
        ],
        "answer": 0,
        "explanation": "Level 3 applies the heaviest preset optimization effort.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/transpile",
        "code": "",
        "id": "A-create-11",
        "domain": "create"
      },
      {
        "prompt": "Which method adds an Instruction object to selected qubits and classical bits?",
        "options": [
          "add_result",
          "append",
          "attach_backend",
          "insert_qasm"
        ],
        "answer": 1,
        "explanation": "QuantumCircuit.append applies an instruction to the specified arguments.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit",
        "code": "",
        "id": "A-create-12",
        "domain": "create"
      },
      {
        "id": "code-run-2-mA",
        "domain": "run",
        "prompt": "Why does this fail when `backend` is a real QPU?",
        "code": "from qiskit import QuantumCircuit\nfrom qiskit_ibm_runtime import SamplerV2 as Sampler\n\nqc = QuantumCircuit(2)\nqc.h(0); qc.cx(0, 1); qc.measure_all()\n\nsampler = Sampler(mode=backend)\njob = sampler.run([qc])",
        "options": [
          "SamplerV2 requires an observable to be supplied alongside every circuit",
          "The circuit is not an ISA circuit — it must be transpiled to the backend target first",
          "The circuit must be converted to OpenQASM 3 text before it is submitted",
          "measure_all() conflicts with SamplerV2 and must be replaced by measure()"
        ],
        "answer": 1,
        "explanation": "Runtime primitives accept only ISA (Instruction Set Architecture) circuits: transpiled to the backend's basis gates and coupling map. Use generate_preset_pass_manager(backend=backend) and run the circuit through it first.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/primitives"
      },
      {
        "id": "code-run-5-mA",
        "domain": "run",
        "prompt": "What shape does the Estimator result take for this PUB?",
        "code": "import numpy as np\n# ansatz has 1 parameter; 5 parameter values supplied\nparams = np.linspace(0, 1, 5).reshape(5, 1)\npub = (ansatz, observable, params)\n# result[0].data.evs.shape == ???",
        "options": [
          "(5,)",
          "(1, 5)",
          "(5, 1)",
          "(1,)"
        ],
        "answer": 0,
        "explanation": "PUB broadcasting: 5 parameter sets against 1 observable broadcast to shape (5,), one expectation value per parameter set.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/primitive-input-output"
      },
      {
        "prompt": "Which execution mode is recommended for a single primitive request?",
        "options": [
          "Job mode",
          "Dedicated mode only",
          "Session mode",
          "Batch mode"
        ],
        "answer": 0,
        "explanation": "IBM recommends job mode for a single request.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/choose-execution-mode",
        "code": "",
        "id": "A-run-3",
        "domain": "run"
      },
      {
        "prompt": "Which mode suits several independent jobs whose inputs are all ready?",
        "options": [
          "Session",
          "Statevector",
          "Batch",
          "Job per circuit only"
        ],
        "answer": 2,
        "explanation": "Batch schedules independent multi-job workloads together and parallelizes classical preparation.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/execution-modes",
        "code": "",
        "id": "A-run-4",
        "domain": "run"
      },
      {
        "prompt": "Which mode suits an iterative variational algorithm where later inputs depend on earlier results?",
        "options": [
          "OpenQASM export",
          "Batch",
          "Session",
          "One giant Sampler PUB only"
        ],
        "answer": 2,
        "explanation": "Sessions provide a dedicated window for iterative workloads with classical feedback.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/execution-modes",
        "code": "",
        "id": "A-run-5",
        "domain": "run"
      },
      {
        "prompt": "Can an IBM Quantum Open Plan user submit session jobs?",
        "options": [
          "Only through OpenQASM 2",
          "No",
          "Only with Sampler",
          "Yes, without limits"
        ],
        "answer": 1,
        "explanation": "IBM documents that Open Plan users cannot submit sessions.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/execution-modes",
        "code": "",
        "id": "A-run-6",
        "domain": "run"
      },
      {
        "prompt": "What is a primitive unified bloc (PUB)?",
        "options": [
          "A transpiler plugin",
          "A saved API token",
          "A backend calibration",
          "A unit combining a circuit with its broadcastable execution data"
        ],
        "answer": 3,
        "explanation": "Each V2 primitive request is expressed as one or more PUBs.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives",
        "code": "",
        "id": "A-run-7",
        "domain": "run"
      },
      {
        "prompt": "How is job mode selected when constructing a Runtime primitive?",
        "options": [
          "Set shots to one",
          "Use the backend as the primitive mode",
          "Call service.jobs()",
          "Open a Batch context"
        ],
        "answer": 1,
        "explanation": "Passing a backend as mode creates ordinary job-mode submissions.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/execution-modes",
        "code": "",
        "id": "A-run-8",
        "domain": "run"
      },
      {
        "prompt": "What does local testing mode do with batch/session scheduling semantics?",
        "options": [
          "Consumes Open Plan time",
          "Rejects all context managers",
          "Reserves a QPU",
          "Accepts the syntax but ignores scheduling"
        ],
        "answer": 3,
        "explanation": "There is no cloud scheduling locally, so execution modes are ignored.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/execution-modes",
        "code": "",
        "id": "A-run-9",
        "domain": "run"
      },
      {
        "prompt": "Which Runtime primitive computes expectation values rather than sampled bitstrings?",
        "options": [
          "EstimatorV2",
          "Batch",
          "QiskitRuntimeService",
          "SamplerV2"
        ],
        "answer": 0,
        "explanation": "Estimator evaluates observables; Sampler returns samples.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/qiskit-runtime-primitives",
        "code": "",
        "id": "A-run-10",
        "domain": "run"
      },
      {
        "id": "code-sampler-2-mA",
        "domain": "sampler",
        "prompt": "What type and shape does the SamplerV2 per-register data have?",
        "code": "from qiskit import QuantumCircuit\nfrom qiskit.primitives import StatevectorSampler\n\nqc = QuantumCircuit(2)\nqc.h(0); qc.cx(0, 1); qc.measure_all()\nba = StatevectorSampler().run([qc], shots=128).result()[0].data.meas\nprint(type(ba).__name__, ba.num_shots, ba.num_bits)",
        "options": [
          "Counts 128 2",
          "BitArray 2 128",
          "QuasiDistribution 128 2",
          "BitArray 128 2"
        ],
        "answer": 3,
        "explanation": "SamplerV2 returns per-register data as a BitArray, exposing num_shots and num_bits. It is not the V1 Counts/QuasiDistribution object.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/primitive-input-output"
      },
      {
        "id": "code-sampler-5-mA",
        "domain": "sampler",
        "prompt": "What does `get_bitstrings()` return?",
        "code": "from qiskit import QuantumCircuit\nfrom qiskit.primitives import StatevectorSampler\nqc = QuantumCircuit(1); qc.x(0); qc.measure_all()\nba = StatevectorSampler().run([qc], shots=4).result()[0].data.meas\nprint(ba.get_bitstrings())",
        "options": [
          "['0001']",
          "[1, 1, 1, 1]",
          "['1', '1', '1', '1']",
          "{'1': 4}"
        ],
        "answer": 2,
        "explanation": "get_bitstrings() returns the per-shot outcomes as a list of strings (one entry per shot), whereas get_counts() aggregates them into a dictionary.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/primitive-input-output"
      },
      {
        "prompt": "Which class is the local statevector-based reference implementation of the V2 Sampler interface?",
        "options": [
          "StatevectorSampler",
          "StatevectorEstimator",
          "BackendV1",
          "BasicAer"
        ],
        "answer": 0,
        "explanation": "StatevectorSampler evolves states exactly but returns stochastic finite-shot samples.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/simulate-with-qiskit-sdk-primitives",
        "code": "",
        "id": "A-sampler-3",
        "domain": "sampler"
      },
      {
        "prompt": "What is the Sampler V2 PUB tuple order?",
        "options": [
          "(backend, circuit, token)",
          "(shots, circuit, result)",
          "(circuit, parameter_values, shots)",
          "(circuit, observables, precision)"
        ],
        "answer": 2,
        "explanation": "Parameter values and shots are optional elements following the circuit.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives",
        "code": "",
        "id": "A-sampler-4",
        "domain": "sampler"
      },
      {
        "prompt": "If shots are specified in a Sampler PUB and also as a run default, which takes precedence for that PUB?",
        "options": [
          "The smaller value",
          "The PUB value",
          "The run default",
          "The backend default always"
        ],
        "answer": 1,
        "explanation": "Per-PUB shots override the run-level value for that PUB.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives",
        "code": "",
        "id": "A-sampler-5",
        "domain": "sampler"
      },
      {
        "prompt": "Which result method commonly converts a Sampler BitArray register to a count dictionary?",
        "options": [
          "get_counts",
          "to_operator",
          "expectation_value",
          "apply_layout"
        ],
        "answer": 0,
        "explanation": "BitArray.get_counts aggregates bitstrings into counts.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives",
        "code": "",
        "id": "A-sampler-6",
        "domain": "sampler"
      },
      {
        "prompt": "How are separate classical output registers represented in SamplerV2 results?",
        "options": [
          "They are always merged into one unnamed array",
          "As backend properties",
          "As Pauli labels",
          "As named fields in PubResult.data"
        ],
        "answer": 3,
        "explanation": "V2 preserves the program's output register names.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives",
        "code": "",
        "id": "A-sampler-7",
        "domain": "sampler"
      },
      {
        "prompt": "Which option path enables dynamical decoupling for a Runtime Sampler?",
        "options": [
          "sampler.options.resilience_level = 3 only",
          "sampler.options.dynamical_decoupling.enable = True",
          "sampler.enable_dd()",
          "backend.dynamical_decoupling = shots"
        ],
        "answer": 1,
        "explanation": "Dynamical-decoupling settings live under the primitive options.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives",
        "code": "",
        "id": "A-sampler-8",
        "domain": "sampler"
      },
      {
        "id": "code-estimator-3-mA",
        "domain": "estimator",
        "prompt": "Why must `apply_layout` be called here?",
        "code": "isa_circuit = pm.run(circuit)\nisa_observable = observable.apply_layout(isa_circuit.layout)\njob = estimator.run([(isa_circuit, isa_observable)])",
        "options": [
          "Transpilation remaps virtual qubits to physical ones, so the observable must be mapped to match",
          "It is an optional cosmetic step affecting only how results are plotted",
          "It converts the observable from a SparsePauliOp into a plain Pauli object",
          "It reduces the number of Pauli terms in the observable to save QPU time"
        ],
        "answer": 0,
        "explanation": "The transpiler routes virtual qubits onto physical qubits. The observable was defined on virtual qubits, so it must be re-expressed on the physical layout or the expectation value will be computed on the wrong qubits.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/primitive-input-output"
      },
      {
        "id": "code-estimator-6-mA",
        "domain": "estimator",
        "prompt": "Which option enables Twirled Readout Error eXtinction?",
        "code": "from qiskit_ibm_runtime.options import EstimatorOptions\noptions = EstimatorOptions()\n???",
        "options": [
          "options.resilience_level = 3",
          "options.resilience.zne_mitigation = True",
          "options.twirling.enable_measure = True",
          "options.resilience.measure_mitigation = True"
        ],
        "answer": 3,
        "explanation": "TREX is enabled by resilience.measure_mitigation. zne_mitigation switches on zero-noise extrapolation, a different technique.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/primitives"
      },
      {
        "prompt": "What is the Estimator V2 PUB tuple order?",
        "options": [
          "(observable, backend, token)",
          "(precision, circuit, shots)",
          "(circuit, parameter_values, shots)",
          "(circuit, observables, parameter_values, precision)"
        ],
        "answer": 3,
        "explanation": "Observables are required; parameter values and precision are optional.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives",
        "code": "",
        "id": "A-estimator-3",
        "domain": "estimator"
      },
      {
        "prompt": "Where are expectation values stored in a Runtime Estimator PubResult?",
        "options": [
          "pub_result.layout",
          "pub_result.qasm",
          "pub_result.data.get_counts()",
          "pub_result.data.evs"
        ],
        "answer": 3,
        "explanation": "Estimator V2 result data exposes evs and stds.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives",
        "code": "",
        "id": "A-estimator-4",
        "domain": "estimator"
      },
      {
        "prompt": "What does the precision argument request?",
        "options": [
          "A target precision for expectation estimates",
          "The number of observables",
          "An exact shot count in every case",
          "A fixed transpiler depth"
        ],
        "answer": 0,
        "explanation": "Estimator translates target precision into the sampling effort required by its implementation.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives",
        "code": "",
        "id": "A-estimator-5",
        "domain": "estimator"
      },
      {
        "prompt": "Which local class implements the V2 Estimator interface using statevector methods?",
        "options": [
          "QasmQobj",
          "StatevectorSampler",
          "StatevectorEstimator",
          "RuntimeJobV2"
        ],
        "answer": 2,
        "explanation": "StatevectorEstimator is the local reference implementation.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/simulate-with-qiskit-sdk-primitives",
        "code": "",
        "id": "A-estimator-6",
        "domain": "estimator"
      },
      {
        "prompt": "Why should an observable be transformed with the transpiled circuit's layout?",
        "options": [
          "To convert it into a circuit",
          "To align Pauli positions with physical qubits",
          "To add shot noise",
          "To enable measurements"
        ],
        "answer": 1,
        "explanation": "Layout changes qubit positions; the observable must follow the same mapping.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/transpile",
        "code": "",
        "id": "A-estimator-7",
        "domain": "estimator"
      },
      {
        "prompt": "Which setting provides a simple preset for Runtime Estimator error mitigation?",
        "options": [
          "initial_state",
          "fold",
          "resilience_level",
          "number_to_keep"
        ],
        "answer": 2,
        "explanation": "Estimator resilience levels configure bundles of mitigation behavior.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/estimator-noise-management",
        "code": "",
        "id": "A-estimator-8",
        "domain": "estimator"
      },
      {
        "id": "code-results-2-mA",
        "domain": "results",
        "prompt": "Which call lists previous jobs filtered by backend and tag, without using QPU time?",
        "code": "from qiskit_ibm_runtime import QiskitRuntimeService\nservice = QiskitRuntimeService()\njobs = ???",
        "options": [
          "service.jobs(backend_name=\"ibm_torino\", job_tags=[\"exp1\"])",
          "service.list_jobs(backend=\"ibm_torino\")",
          "service.backend(\"ibm_torino\").jobs(tags=[\"exp1\"])",
          "service.job(backend_name=\"ibm_torino\")"
        ],
        "answer": 0,
        "explanation": "service.jobs() lists jobs with filters such as backend_name, job_tags, and creation dates. Metadata queries consume no QPU time.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/monitor-job"
      },
      {
        "prompt": "Which method checks a job's current lifecycle state without waiting for final results?",
        "options": [
          "job.wait_forever()",
          "job.count_ops()",
          "job.status()",
          "job.result()"
        ],
        "answer": 2,
        "explanation": "status reports states such as queued, running, done, or failed.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/monitor-job",
        "code": "",
        "id": "A-results-2",
        "domain": "results"
      },
      {
        "prompt": "What does job.result() normally do if the job has not completed?",
        "options": [
          "Cancels the job",
          "Blocks until completion or failure",
          "Creates a new submission",
          "Returns an empty count dictionary immediately"
        ],
        "answer": 1,
        "explanation": "result is a blocking retrieval call.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/monitor-job",
        "code": "",
        "id": "A-results-3",
        "domain": "results"
      },
      {
        "prompt": "How do you reconstruct a known prior job from its ID?",
        "options": [
          "backend.job(saved_id)",
          "service.job(saved_id)",
          "service.jobs(saved_id)[1]",
          "RuntimeJobV2(saved_id) directly"
        ],
        "answer": 1,
        "explanation": "QiskitRuntimeService.job retrieves one job by ID.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/monitor-job",
        "code": "",
        "id": "A-results-4",
        "domain": "results"
      },
      {
        "prompt": "Which service method lists multiple past jobs and supports filters?",
        "options": [
          "service.jobs",
          "service.results",
          "service.counts",
          "service.history_plot"
        ],
        "answer": 0,
        "explanation": "service.jobs can filter by backend, dates, state, and other properties.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/monitor-job",
        "code": "",
        "id": "A-results-5",
        "domain": "results"
      },
      {
        "prompt": "When is job.cancel() most likely to succeed?",
        "options": [
          "After results are permanently deleted",
          "Only after it is done",
          "Before the job is submitted",
          "While the job is still cancelable, commonly queued"
        ],
        "answer": 3,
        "explanation": "Cancellation depends on lifecycle state and is generally useful before execution completes.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/monitor-job",
        "code": "",
        "id": "A-results-6",
        "domain": "results"
      },
      {
        "prompt": "Where can workloads also be monitored without Python?",
        "options": [
          "The OpenQASM include file",
          "The PauliList object",
          "The IBM Quantum Platform Workloads page",
          "A circuit's Matplotlib figure"
        ],
        "answer": 2,
        "explanation": "The platform dashboard displays workload IDs and statuses.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/monitor-job",
        "code": "",
        "id": "A-results-7",
        "domain": "results"
      },
      {
        "id": "code-qasm-1-mA",
        "domain": "qasm",
        "prompt": "Which OpenQASM version does this program use, and why?",
        "code": "OPENQASM 3.0;\ninclude \"stdgates.inc\";\nqubit[2] q;\nbit[2] c;\nh q[0];\ncx q[0], q[1];",
        "options": [
          "OpenQASM 2 — the h and cx gates are defined only in the version 2 library",
          "OpenQASM 3 — it declares registers with qubit[2]/bit[2] and includes stdgates.inc",
          "OpenQASM 2 — any program containing an include statement must be version 2",
          "OpenQASM 3 — because the cx gate does not exist in version 2 of the language"
        ],
        "answer": 1,
        "explanation": "OpenQASM 3 uses qubit[n]/bit[n] declarations and includes 'stdgates.inc'. OpenQASM 2 uses qreg q[2]; / creg c[2]; and includes 'qelib1.inc'.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qasm3"
      },
      {
        "prompt": "Which function exports a QuantumCircuit to an OpenQASM 2 string?",
        "options": [
          "qiskit.qasm2.dumps",
          "qiskit.qasm2.loads",
          "circuit.to_json",
          "qiskit.qasm2.dump"
        ],
        "answer": 0,
        "explanation": "dumps returns a string; dump writes to a stream or file.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qasm2",
        "code": "",
        "id": "A-qasm-2",
        "domain": "qasm"
      },
      {
        "prompt": "Which HTTP method and endpoint submit a Qiskit Runtime primitive job through the REST API?",
        "options": [
          "GET /api/v1/jobs",
          "POST /api/v1/jobs",
          "POST /api/v1/sessions",
          "PATCH /api/v1/backends"
        ],
        "answer": 1,
        "explanation": "The Runtime REST API submits a primitive job by sending a POST request to /api/v1/jobs.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit-runtime-rest",
        "code": "",
        "id": "A-qasm-3",
        "domain": "qasm"
      },
      {
        "prompt": "In OpenQASM 3, which declaration creates two classical bits?",
        "options": [
          "bit[2] c;",
          "creg c[2];",
          "qubit[2] c;",
          "classical c = 2;"
        ],
        "answer": 0,
        "explanation": "OpenQASM 3 uses the bit type; creg is OpenQASM 2 syntax.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/interoperate-qiskit-qasm3",
        "code": "",
        "id": "A-qasm-4",
        "domain": "qasm"
      }
    ],
    [
      {
        "id": "code-operations-2-mB",
        "domain": "operations",
        "prompt": "What does `str(op.paulis[0])` print?",
        "code": "from qiskit.quantum_info import SparsePauliOp\n\nop = SparsePauliOp.from_sparse_list([(\"Z\", [0], 1.0)], num_qubits=3)\nprint(str(op.paulis[0]))",
        "options": [
          "IZI",
          "ZII",
          "Z",
          "IIZ"
        ],
        "answer": 3,
        "explanation": "from_sparse_list places Z on qubit 0. In the Pauli label the leftmost character is the highest-index qubit, so qubit 0 appears at the right: 'IIZ'.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info"
      },
      {
        "id": "code-operations-5-mB",
        "domain": "operations",
        "prompt": "Which statement about this code is correct?",
        "code": "from qiskit.quantum_info import Statevector\nsv = Statevector.from_label(\"01\")\nprint(sv.probabilities_dict())",
        "options": [
          "It raises an error because '01' is not a valid label",
          "It prints {'01': 0.5, '10': 0.5}",
          "It prints {'01': 1.0} — a deterministic basis state",
          "It prints {'10': 1.0} because of little-endian ordering"
        ],
        "answer": 2,
        "explanation": "Statevector.from_label builds the basis state named by the label directly, so the probability dictionary is {'01': 1.0}.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info"
      },
      {
        "id": "code-operations-8-mB",
        "domain": "operations",
        "prompt": "What does evolving |00> by this circuit produce?",
        "code": "from qiskit import QuantumCircuit\nfrom qiskit.quantum_info import Statevector\nqc = QuantumCircuit(2)\nqc.x(1)\nprint(Statevector.from_label(\"00\").evolve(qc).probabilities_dict())",
        "options": [
          "{'00': 1.0}",
          "{'10': 1.0}",
          "{'01': 1.0}",
          "{'11': 1.0}"
        ],
        "answer": 1,
        "explanation": "X on qubit 1 flips the LEFT character (qubit 1 is the higher index), giving '10'.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info"
      },
      {
        "prompt": "Ignoring global phase, RX(pi) maps |0> to which state?",
        "options": [
          "|+>",
          "|->",
          "|1>",
          "|0>"
        ],
        "answer": 2,
        "explanation": "RX(pi)|0> = -i|1>; the -i factor is a global phase.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info",
        "code": "",
        "id": "B-operations-4",
        "domain": "operations"
      },
      {
        "prompt": "Which single-qubit gate applies phase i to |1> while leaving |0> unchanged?",
        "options": [
          "X",
          "H",
          "S",
          "SX"
        ],
        "answer": 2,
        "explanation": "The S gate has matrix diag(1, i), so it applies the required relative phase.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info",
        "code": "",
        "id": "B-operations-5",
        "domain": "operations"
      },
      {
        "prompt": "What is T squared equal to?",
        "options": [
          "Y",
          "X",
          "H",
          "S"
        ],
        "answer": 3,
        "explanation": "T is a pi/4 phase gate, so applying it twice gives the pi/2 phase gate S.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info",
        "code": "",
        "id": "B-operations-6",
        "domain": "operations"
      },
      {
        "prompt": "Which gate flips a target only when two control qubits are both 1?",
        "options": [
          "CX",
          "CCX",
          "CSWAP",
          "CZ"
        ],
        "answer": 1,
        "explanation": "CCX is the Toffoli gate with two controls and one X target.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit",
        "code": "",
        "id": "B-operations-7",
        "domain": "operations"
      },
      {
        "prompt": "Which circuit method applies an X gate controlled by every qubit in a supplied control list?",
        "options": [
          "qc.mcx",
          "qc.crx",
          "qc.cx",
          "qc.swap"
        ],
        "answer": 0,
        "explanation": "QuantumCircuit.mcx applies a multi-controlled X operation.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit",
        "code": "",
        "id": "B-operations-8",
        "domain": "operations"
      },
      {
        "prompt": "Which common gate is its own inverse?",
        "options": [
          "H",
          "S",
          "T",
          "RX(pi/3)"
        ],
        "answer": 0,
        "explanation": "H squared is the identity.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info",
        "code": "",
        "id": "B-operations-9",
        "domain": "operations"
      },
      {
        "prompt": "Two unitary matrices differ only by an overall factor exp(i*theta). How do they act on observable quantum states?",
        "options": [
          "They are equivalent only for |0>",
          "They are physically equivalent",
          "Only one is unitary",
          "They always give opposite measurements"
        ],
        "answer": 1,
        "explanation": "A global phase has no observable effect.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info",
        "code": "",
        "id": "B-operations-10",
        "domain": "operations"
      },
      {
        "prompt": "Which class represents an ordered collection of Pauli operators without coefficients?",
        "options": [
          "DensityMatrix",
          "SparsePauliOp",
          "PauliList",
          "Operator"
        ],
        "answer": 2,
        "explanation": "PauliList stores a list of Pauli operators; SparsePauliOp adds coefficients for linear combinations.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info",
        "code": "",
        "id": "B-operations-11",
        "domain": "operations"
      },
      {
        "id": "code-visualize-1-mB",
        "domain": "visualize",
        "prompt": "Which function produces a 3D bar chart of the real and imaginary parts of a density matrix?",
        "code": "from qiskit.visualization import ???",
        "options": [
          "plot_state_qsphere",
          "plot_bloch_multivector",
          "plot_state_city",
          "plot_histogram"
        ],
        "answer": 2,
        "explanation": "plot_state_city draws two 3D bar charts (real and imaginary components). plot_bloch_multivector shows one Bloch sphere per qubit; plot_state_qsphere encodes amplitude and phase on a single sphere.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/visualization"
      },
      {
        "id": "code-visualize-4-mB",
        "domain": "visualize",
        "prompt": "What is the difference between plot_histogram and plot_distribution?",
        "code": "from qiskit.visualization import plot_histogram, plot_distribution",
        "options": [
          "plot_histogram supports only single-qubit results; plot_distribution many",
          "They are identical aliases and the choice makes no visual difference",
          "plot_histogram is intended for raw counts; plot_distribution is for probability/quasi-probability distributions",
          "plot_distribution renders a Bloch sphere while plot_histogram renders bars"
        ],
        "answer": 2,
        "explanation": "plot_histogram plots integer counts, while plot_distribution plots normalised probabilities or quasi-probabilities.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/visualization"
      },
      {
        "prompt": "How can a circuit drawing be written directly to a file?",
        "options": [
          "Pass shots=0",
          "Use Statevector.dump",
          "Pass filename= to draw",
          "Call qc.save()"
        ],
        "answer": 2,
        "explanation": "QuantumCircuit.draw accepts a filename for supported output modes.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/visualization",
        "code": "",
        "id": "B-visualize-3",
        "domain": "visualize"
      },
      {
        "prompt": "In plot_histogram, what does number_to_keep do?",
        "options": [
          "Changes the shot count",
          "Normalizes amplitudes",
          "Selects the number of qubits",
          "Limits displayed outcomes and groups the rest"
        ],
        "answer": 3,
        "explanation": "Less frequent outcomes beyond the limit are grouped into a rest bar.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/visualization",
        "code": "",
        "id": "B-visualize-4",
        "domain": "visualize"
      },
      {
        "prompt": "When comparing two count dictionaries with plot_histogram, how should legend labels be supplied?",
        "options": [
          "As one string",
          "As circuit metadata",
          "As a list matching the datasets",
          "They are inferred from register names"
        ],
        "answer": 2,
        "explanation": "A list of labels identifies each plotted dataset.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/visualization",
        "code": "",
        "id": "B-visualize-5",
        "domain": "visualize"
      },
      {
        "prompt": "Which input does plot_bloch_vector expect?",
        "options": [
          "A count dictionary",
          "An OpenQASM string",
          "A three-component Bloch vector",
          "A QuantumCircuit only"
        ],
        "answer": 2,
        "explanation": "plot_bloch_vector draws a single vector from Cartesian or spherical coordinates.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/visualization",
        "code": "",
        "id": "B-visualize-6",
        "domain": "visualize"
      },
      {
        "prompt": "Which plot represents density-matrix values by square area and color?",
        "options": [
          "plot_state_hinton",
          "plot_bloch_multivector",
          "plot_histogram",
          "plot_state_qsphere"
        ],
        "answer": 0,
        "explanation": "A Hinton diagram uses square size and color to encode matrix entries.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/visualization",
        "code": "",
        "id": "B-visualize-7",
        "domain": "visualize"
      },
      {
        "prompt": "What is normally returned by qc.draw('mpl') in a notebook?",
        "options": [
          "A Statevector",
          "A Matplotlib Figure",
          "A counts dictionary",
          "A transpiled circuit"
        ],
        "answer": 1,
        "explanation": "The Matplotlib drawer returns a Figure object and may also display it.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/visualization",
        "code": "",
        "id": "B-visualize-8",
        "domain": "visualize"
      },
      {
        "id": "code-create-1-mB",
        "domain": "create",
        "prompt": "What are the depth and size of this circuit?",
        "code": "from qiskit import QuantumCircuit\nqc = QuantumCircuit(2)\nqc.h(0)\nqc.cx(0, 1)\nqc.h(0)\nprint(qc.depth(), qc.size())",
        "options": [
          "3 3",
          "2 3",
          "3 4",
          "2 2"
        ],
        "answer": 0,
        "explanation": "depth() is the longest path through the circuit (h -> cx -> h = 3). size() counts the total operations (3).",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit"
      },
      {
        "id": "code-create-4-mB",
        "domain": "create",
        "prompt": "What does `count_ops()` return after this transpilation?",
        "code": "from qiskit import QuantumCircuit, transpile\nqc = QuantumCircuit(1)\nqc.h(0)\nqc.h(0)\nt = transpile(qc, basis_gates=[\"u\", \"cx\"], optimization_level=3)\nprint(dict(t.count_ops()))",
        "options": [
          "{'h': 2}",
          "{}",
          "{'u': 1}",
          "{'u': 2}"
        ],
        "answer": 1,
        "explanation": "Two consecutive H gates are the identity. optimization_level=3 cancels them entirely, leaving an empty circuit.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/transpile"
      },
      {
        "id": "code-create-8-mB",
        "domain": "create",
        "prompt": "Which operation appears in `count_ops()` for the conditional block?",
        "code": "from qiskit import QuantumCircuit\nqc = QuantumCircuit(2, 1)\nqc.h(0)\nqc.measure(0, 0)\nwith qc.if_test((qc.clbits[0], 1)):\n    qc.x(1)\nprint(dict(qc.count_ops()))",
        "options": [
          "{'h': 1, 'measure': 1, 'if_test': 1}",
          "{'h': 1, 'measure': 1, 'c_if': 1}",
          "{'h': 1, 'measure': 1, 'x': 1}",
          "{'h': 1, 'measure': 1, 'if_else': 1}"
        ],
        "answer": 3,
        "explanation": "The if_test context manager inserts a single IfElseOp instruction named 'if_else' that contains the conditional body; the inner x gate is not counted at the top level.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit"
      },
      {
        "id": "code-create-10-mB",
        "domain": "create",
        "prompt": "What gate sequence does the inverted circuit contain?",
        "code": "from qiskit import QuantumCircuit\nqc = QuantumCircuit(1)\nqc.s(0)\nprint(list(qc.inverse().count_ops().keys()))",
        "options": [
          "['sinv']",
          "['sdg']",
          "['s']",
          "['t']"
        ],
        "answer": 1,
        "explanation": "The inverse of the S gate is S-dagger, named 'sdg' in Qiskit.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit"
      },
      {
        "id": "code-create-13-mB",
        "domain": "create",
        "prompt": "How many parameters remain unbound?",
        "code": "from qiskit import QuantumCircuit\nfrom qiskit.circuit import ParameterVector\ntheta = ParameterVector(\"θ\", 3)\nqc = QuantumCircuit(1)\nfor t in theta:\n    qc.ry(t, 0)\nprint(len(qc.assign_parameters({theta[0]: 0.1}).parameters))",
        "options": [
          "0",
          "2",
          "3",
          "1"
        ],
        "answer": 1,
        "explanation": "A ParameterVector of length 3 gives 3 parameters; binding one leaves 2 unbound. Partial binding is allowed.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit"
      },
      {
        "prompt": "What does qc.assign_parameters({theta: 0.2}) do by default?",
        "options": [
          "Runs the circuit",
          "Returns a bound circuit without changing qc",
          "Transpiles for hardware",
          "Always modifies qc in place"
        ],
        "answer": 1,
        "explanation": "Unless inplace=True is supplied, assign_parameters returns a new circuit.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit",
        "code": "",
        "id": "B-create-6",
        "domain": "create"
      },
      {
        "prompt": "Which method expands composite instructions into lower-level definitions for inspection?",
        "options": [
          "control",
          "measure_active",
          "reverse_bits",
          "decompose"
        ],
        "answer": 3,
        "explanation": "decompose replaces instructions that have definitions with those definitions.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit",
        "code": "",
        "id": "B-create-7",
        "domain": "create"
      },
      {
        "prompt": "What does QuantumCircuit.depth() report?",
        "options": [
          "The statevector dimension",
          "The length of the critical dependency path",
          "Only the count of CX gates",
          "The number of qubits"
        ],
        "answer": 1,
        "explanation": "Circuit depth is the maximum number of dependent instruction layers.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit",
        "code": "",
        "id": "B-create-8",
        "domain": "create"
      },
      {
        "prompt": "Which method returns a mapping from operation names to their occurrence counts?",
        "options": [
          "count_ops",
          "gate_histogram",
          "operations",
          "num_ops"
        ],
        "answer": 0,
        "explanation": "count_ops returns an ordered mapping of instruction names and counts.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit",
        "code": "",
        "id": "B-create-9",
        "domain": "create"
      },
      {
        "prompt": "Which transpiler input specifies the gate names into which a circuit should be translated?",
        "options": [
          "memory_slots",
          "seed_simulator",
          "shots",
          "basis_gates"
        ],
        "answer": 3,
        "explanation": "basis_gates identifies the target instruction basis when no full Target is supplied.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/transpile",
        "code": "",
        "id": "B-create-10",
        "domain": "create"
      },
      {
        "prompt": "What does initial_layout influence?",
        "options": [
          "The classical register names",
          "The initial mapping of virtual to physical qubits",
          "The number of shots",
          "The circuit's global phase"
        ],
        "answer": 1,
        "explanation": "initial_layout supplies or guides the starting placement.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/transpile",
        "code": "",
        "id": "B-create-11",
        "domain": "create"
      },
      {
        "prompt": "Which method returns a structurally empty circuit with compatible registers and metadata?",
        "options": [
          "reset_all",
          "clear",
          "copy_empty_like",
          "new_target"
        ],
        "answer": 2,
        "explanation": "copy_empty_like creates an empty circuit patterned after the source circuit.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit",
        "code": "",
        "id": "B-create-12",
        "domain": "create"
      },
      {
        "id": "code-run-3-mB",
        "domain": "run",
        "prompt": "What is the difference between these two execution modes?",
        "code": "# A\nwith Batch(backend=backend) as batch:\n    sampler = Sampler(mode=batch)\n\n# B\nwith Session(backend=backend) as session:\n    sampler = Sampler(mode=session)",
        "options": [
          "Session always targets a local simulator; Batch always targets hardware",
          "They are aliases for one execution mode and differ only in the class name",
          "Batch may be used only with Sampler, and Session only with Estimator",
          "Batch submits independent jobs together for parallel processing; Session reserves the QPU for iterative, dependent jobs"
        ],
        "answer": 3,
        "explanation": "Batch groups independent jobs so they are processed efficiently together. Session is for workloads where each job depends on the previous result (for example a variational loop) and holds the QPU across iterations.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/execution-modes"
      },
      {
        "id": "code-run-6-mB",
        "domain": "run",
        "prompt": "Which statement about `shots` is correct for SamplerV2?",
        "code": "sampler = Sampler(mode=backend)\nsampler.options.default_shots = 1024\njob = sampler.run([qc], shots=4096)",
        "options": [
          "The two values are added together, giving a total of 5120 shots overall",
          "The per-run shots argument (4096) overrides default_shots for this job",
          "Supplying both a default and a per-run value raises a ValueError",
          "The default_shots option always wins, so only 1024 shots are executed"
        ],
        "answer": 1,
        "explanation": "The shots given to run() takes precedence over options.default_shots for that submission. default_shots applies only when run() does not specify shots.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/primitive-input-output"
      },
      {
        "prompt": "What is a defining property of an active session?",
        "options": [
          "Jobs may run on different backends",
          "All inputs must be known initially",
          "No QPU usage accounting",
          "Dedicated access to the backend"
        ],
        "answer": 3,
        "explanation": "A session provides an exclusive active window on one system.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/execution-modes",
        "code": "",
        "id": "B-run-3",
        "domain": "run"
      },
      {
        "prompt": "Which statement about session usage is accurate?",
        "options": [
          "Interactive idle time can count while the QPU remains committed",
          "Queue time always counts",
          "Sessions are free on Open Plan",
          "Only measurement shots count"
        ],
        "answer": 0,
        "explanation": "Session usage can include committed wall-clock time and interactive TTL waits.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/execution-modes",
        "code": "",
        "id": "B-run-4",
        "domain": "run"
      },
      {
        "prompt": "Which context manager groups independent Runtime jobs into one workload?",
        "options": [
          "Session.cancel",
          "Batch",
          "PassManager",
          "StatevectorSampler"
        ],
        "answer": 1,
        "explanation": "The Batch context groups independently executable jobs.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/execution-modes",
        "code": "",
        "id": "B-run-5",
        "domain": "run"
      },
      {
        "prompt": "What does Session.close() do?",
        "options": [
          "Stops accepting new jobs while existing jobs may finish",
          "Cancels all pending jobs",
          "Deletes results",
          "Logs out the service"
        ],
        "answer": 0,
        "explanation": "close ends new submission acceptance; cancel is used to cancel pending session jobs.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/execution-modes",
        "code": "",
        "id": "B-run-6",
        "domain": "run"
      },
      {
        "prompt": "What does Session.cancel() do?",
        "options": [
          "Only closes local plots",
          "Changes the backend",
          "Retrieves completed results",
          "Cancels pending session jobs"
        ],
        "answer": 3,
        "explanation": "Session.cancel cancels outstanding pending jobs in the session.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/execution-modes",
        "code": "",
        "id": "B-run-7",
        "domain": "run"
      },
      {
        "prompt": "Where does a Runtime primitive get the hardware instruction and topology constraints used for ISA validation?",
        "options": [
          "The Matplotlib figure",
          "The IBMid string",
          "The count dictionary",
          "The backend Target"
        ],
        "answer": 3,
        "explanation": "Backend Target data describes supported instructions, qubits, and properties.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/transpile",
        "code": "",
        "id": "B-run-8",
        "domain": "run"
      },
      {
        "prompt": "Which pattern updates several V2 primitive options at once?",
        "options": [
          "service.update_circuit(...) ",
          "primitive.options.update(...) ",
          "backend.options = shots",
          "primitive.set_options_v1(...) only"
        ],
        "answer": 1,
        "explanation": "V2 options dataclasses expose update for bulk changes.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives",
        "code": "",
        "id": "B-run-9",
        "domain": "run"
      },
      {
        "prompt": "Which operation retrieves a previously submitted Runtime job by its saved identifier?",
        "options": [
          "service.backend(job_id)",
          "SamplerV2(job_id)",
          "service.job(job_id)",
          "qasm3.loads(job_id)"
        ],
        "answer": 2,
        "explanation": "QiskitRuntimeService.job reconstructs a prior Runtime job from its ID.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/monitor-job",
        "code": "",
        "id": "B-run-10",
        "domain": "run"
      },
      {
        "id": "code-sampler-3-mB",
        "domain": "sampler",
        "prompt": "What happens when this runs?",
        "code": "from qiskit import QuantumCircuit\nfrom qiskit.primitives import StatevectorSampler\n\nqc = QuantumCircuit(1)\nqc.h(0)                      # note: no measurement\nresult = StatevectorSampler().run([qc], shots=10).result()",
        "options": [
          "It returns approximately balanced counts such as {'0': 5, '1': 5}",
          "It raises a ValueError immediately and no result object is produced",
          "It warns and produces an empty data container, because the circuit has no classical registers",
          "It automatically inserts measurements on every qubit and samples them"
        ],
        "answer": 2,
        "explanation": "The Sampler samples classical registers. With no measurement there is nothing to sample: Qiskit emits a UserWarning and the result data is empty. Sampler does NOT add measurements for you.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/primitive-input-output"
      },
      {
        "prompt": "How does SamplerV2 differ from deprecated V1 Sampler output?",
        "options": [
          "V2 returns only unitaries",
          "V2 requires OpenQASM 2",
          "V2 returns per-shot bitstrings instead of quasi-distributions",
          "V2 cannot use parameters"
        ],
        "answer": 2,
        "explanation": "V2 focuses on measurement samples and named classical data.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives",
        "code": "",
        "id": "B-sampler-2",
        "domain": "sampler"
      },
      {
        "prompt": "Which run call submits two already measured circuits at 128 shots each?",
        "options": [
          "sampler.sample(observables=[c1,c2])",
          "sampler.run([(c1,'ZZ'),(c2,'ZZ')])",
          "sampler.run([c1, c2], shots=128)",
          "sampler.run(c1 + c2, precision=128)"
        ],
        "answer": 2,
        "explanation": "The run-level shots value applies to both circuit PUBs.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives",
        "code": "",
        "id": "B-sampler-3",
        "domain": "sampler"
      },
      {
        "prompt": "Which PUB gives circuit c exactly 500 shots and no parameter values?",
        "options": [
          "(c, 500, None)",
          "(c, 'shots=500')",
          "(500, c)",
          "(c, None, 500)"
        ],
        "answer": 3,
        "explanation": "None is the placeholder for absent parameter values before the shots field.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives",
        "code": "",
        "id": "B-sampler-4",
        "domain": "sampler"
      },
      {
        "prompt": "Which Runtime option can randomize supported gates to tailor coherent noise?",
        "options": [
          "Gate twirling",
          "Circuit drawing",
          "QASM dumping",
          "Layout display"
        ],
        "answer": 0,
        "explanation": "Gate twirling is a Runtime noise-suppression/randomization option.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives",
        "code": "",
        "id": "B-sampler-5",
        "domain": "sampler"
      },
      {
        "prompt": "Where is a dynamical-decoupling sequence type such as XpXm configured?",
        "options": [
          "service.jobs.sequence",
          "sampler.options.dynamical_decoupling.sequence_type",
          "circuit.shots.sequence",
          "PauliList.sequence"
        ],
        "answer": 1,
        "explanation": "The sequence type is part of the DD options group.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives",
        "code": "",
        "id": "B-sampler-6",
        "domain": "sampler"
      },
      {
        "prompt": "How do you access the first submitted PUB's Sampler result?",
        "options": [
          "sampler.results.first_gate",
          "job[1].counts",
          "job.result()[0]",
          "service.result(0)"
        ],
        "answer": 2,
        "explanation": "PrimitiveResult is indexed by PUB.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives",
        "code": "",
        "id": "B-sampler-7",
        "domain": "sampler"
      },
      {
        "prompt": "A circuit has no classical output registers. What is the best correction before using Sampler?",
        "options": [
          "Call inverse()",
          "Set resilience level 2",
          "Add measurement operations and classical bits",
          "Add a ZZ observable"
        ],
        "answer": 2,
        "explanation": "Sampling requires classical measurement outputs.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/qiskit-runtime-primitives",
        "code": "",
        "id": "B-sampler-8",
        "domain": "sampler"
      },
      {
        "id": "code-estimator-1-mB",
        "domain": "estimator",
        "prompt": "What value is printed?",
        "code": "from qiskit import QuantumCircuit\nfrom qiskit.quantum_info import SparsePauliOp\nfrom qiskit.primitives import StatevectorEstimator\n\nqc = QuantumCircuit(1)\nqc.h(0)\nobs = SparsePauliOp(\"X\")\nprint(round(float(StatevectorEstimator().run([(qc, obs)]).result()[0].data.evs), 3))",
        "options": [
          "0.0",
          "-1.0",
          "1.0",
          "0.5"
        ],
        "answer": 2,
        "explanation": "H|0> = |+>, which is the +1 eigenstate of X, so <X> = 1.0. Estimator returns expectation values, not counts.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/primitive-input-output"
      },
      {
        "id": "code-estimator-4-mB",
        "domain": "estimator",
        "prompt": "What does the `precision` argument control?",
        "code": "job = estimator.run([(isa_circuit, isa_obs)], precision=0.01)",
        "options": [
          "The target standard error of the expectation value; smaller precision means more shots",
          "The floating-point data type used for the array returned in the result",
          "The number of decimal places used when the result value is printed",
          "The convergence tolerance applied by the classical optimiser in training"
        ],
        "answer": 0,
        "explanation": "EstimatorV2 is specified in terms of target precision (standard error) rather than shots. Requesting smaller precision causes the primitive to use more shots.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/primitive-input-output"
      },
      {
        "prompt": "What result shape follows from observables shaped (3,1) and parameter sets shaped (1,5)?",
        "options": [
          "(3,1)",
          "(3,5)",
          "(1,5)",
          "(15,15)"
        ],
        "answer": 1,
        "explanation": "NumPy broadcasting produces the outer combination shape (3,5).",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives",
        "code": "",
        "id": "B-estimator-3",
        "domain": "estimator"
      },
      {
        "prompt": "Which option enables ZNE directly in current Runtime Estimator configuration?",
        "options": [
          "estimator.options.resilience.zne_mitigation = True",
          "service.enable_plot_zne()",
          "estimator.options.shots.zne = 2",
          "circuit.zne()"
        ],
        "answer": 0,
        "explanation": "Individual mitigation techniques can be controlled under resilience options.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/estimator-noise-management",
        "code": "",
        "id": "B-estimator-4",
        "domain": "estimator"
      },
      {
        "prompt": "What does resilience_level=0 signify as a preset?",
        "options": [
          "Return zero expectation values",
          "Turn off preset error mitigation",
          "Use zero shots",
          "Use maximum mitigation"
        ],
        "answer": 1,
        "explanation": "Level 0 disables the resilience preset, though explicit custom options can override components.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/estimator-noise-management",
        "code": "",
        "id": "B-estimator-5",
        "domain": "estimator"
      },
      {
        "prompt": "Which technique mitigates measurement errors for Estimator without changing the ideal observable?",
        "options": [
          "QASM import",
          "Circuit drawing",
          "Wire reversal",
          "TREX/measurement mitigation"
        ],
        "answer": 3,
        "explanation": "Measurement mitigation addresses readout errors in expectation estimation.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/estimator-noise-management",
        "code": "",
        "id": "B-estimator-6",
        "domain": "estimator"
      },
      {
        "prompt": "Which run call applies precision 0.05 to every supplied Estimator PUB?",
        "options": [
          "estimator.run(pubs, shots='0.05')",
          "estimator.run(pubs, precision=0.05)",
          "estimator.precision(pubs)",
          "service.run_estimator(0.05)"
        ],
        "answer": 1,
        "explanation": "The V2 run method accepts a run-level precision argument.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives",
        "code": "",
        "id": "B-estimator-7",
        "domain": "estimator"
      },
      {
        "prompt": "What theoretical quantity is returned for observable Z and state |+> in an ideal Estimator?",
        "options": [
          "-1",
          "0",
          "1/2",
          "+1"
        ],
        "answer": 1,
        "explanation": "The |+> state has equal Z-basis populations, so <Z>=0.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info",
        "code": "",
        "id": "B-estimator-8",
        "domain": "estimator"
      },
      {
        "id": "code-results-3-mB",
        "domain": "results",
        "prompt": "What is the effect of calling cancel() on a job still in the queue?",
        "code": "job = service.job(JOB_ID)\njob.cancel()",
        "options": [
          "It permanently deletes the job record and its metadata from the platform",
          "It guarantees that exactly zero usage is reported under all circumstances",
          "It pauses the job in place so that it can be resumed again at a later time",
          "It stops the job before execution, though any usage already incurred is still reported"
        ],
        "answer": 3,
        "explanation": "Cancelling while queued prevents execution, but IBM documents that a cancelled job still reports usage already incurred, including preparation overhead. Verify on the Workloads page.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/monitor-job"
      },
      {
        "prompt": "Which call finds recent jobs when the exact ID is unknown?",
        "options": [
          "service.job(None)",
          "SamplerV2.history()",
          "service.jobs(created_after=...)",
          "backend.results_all()"
        ],
        "answer": 2,
        "explanation": "service.jobs accepts filters including creation time.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/monitor-job",
        "code": "",
        "id": "B-results-2",
        "domain": "results"
      },
      {
        "prompt": "A job reports a failed status. What should be inspected before resubmitting?",
        "options": [
          "Its error information and logs/metadata",
          "Only the circuit drawing color",
          "The browser zoom",
          "The IBM logo"
        ],
        "answer": 0,
        "explanation": "Diagnosing the failure avoids unnecessary duplicate submissions.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/monitor-job",
        "code": "",
        "id": "B-results-3",
        "domain": "results"
      },
      {
        "prompt": "What is returned by job.backend()?",
        "options": [
          "The user's token",
          "The transpiler source code",
          "The final counts",
          "The backend associated with the workload"
        ],
        "answer": 3,
        "explanation": "Runtime job metadata includes the execution backend.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/monitor-job",
        "code": "",
        "id": "B-results-4",
        "domain": "results"
      },
      {
        "prompt": "Which V2 result access pattern selects the second submitted PUB?",
        "options": [
          "job.result()[1]",
          "job[0].result",
          "job.result().pub(2) only",
          "service.jobs()[2].counts"
        ],
        "answer": 0,
        "explanation": "Python indexing is zero-based, so index 1 selects the second PubResult.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives",
        "code": "",
        "id": "B-results-5",
        "domain": "results"
      },
      {
        "prompt": "Where are standard errors found for an Estimator PubResult?",
        "options": [
          "pub_result.data.meas",
          "pub_result.layout",
          "pub_result.data.stds",
          "pub_result.status"
        ],
        "answer": 2,
        "explanation": "Estimator V2 data contains evs and stds.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives",
        "code": "",
        "id": "B-results-6",
        "domain": "results"
      },
      {
        "prompt": "Which Sampler result expression yields counts for a register named c?",
        "options": [
          "pub_result.data.c.get_counts()",
          "pub_result.status.counts",
          "pub_result.circuit.count_ops()",
          "pub_result.data.evs"
        ],
        "answer": 0,
        "explanation": "Sampler output fields use the classical register name and expose BitArray methods.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives",
        "code": "",
        "id": "B-results-7",
        "domain": "results"
      },
      {
        "id": "code-qasm-2-mB",
        "domain": "qasm",
        "prompt": "Which module round-trips a circuit through OpenQASM 3?",
        "code": "from qiskit import qasm2, qasm3\nfrom qiskit import QuantumCircuit\nqc = QuantumCircuit(1); qc.h(0)\ntext = ???(qc)",
        "options": [
          "qasm3.export",
          "qasm2.dumps",
          "qc.qasm3()",
          "qasm3.dumps"
        ],
        "answer": 3,
        "explanation": "qasm3.dumps(circuit) serialises to an OpenQASM 3 string; qasm3.loads parses one back. The qasm2 module is the OpenQASM 2 equivalent.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qasm3"
      },
      {
        "prompt": "Which pair contains the valid program_id values for primitive jobs submitted through the Qiskit Runtime REST API?",
        "options": [
          "runtime_sampler and runtime_estimator",
          "qasm2 and qasm3",
          "job and session",
          "sampler and estimator"
        ],
        "answer": 3,
        "explanation": "Runtime REST primitive-job payloads identify the program with program_id set to sampler or estimator.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit-runtime-rest",
        "code": "",
        "id": "B-qasm-2",
        "domain": "qasm"
      },
      {
        "prompt": "What optional package is currently needed for the established qiskit.qasm3.loads importer?",
        "options": [
          "qiskit-qasm3-import",
          "qiskit-aer only",
          "pylatexenc",
          "graphviz"
        ],
        "answer": 0,
        "explanation": "The documented importer requires the qasm3-import extra/package.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/interoperate-qiskit-qasm3",
        "code": "",
        "id": "B-qasm-3",
        "domain": "qasm"
      },
      {
        "prompt": "Why is OpenQASM 3 more suitable than OpenQASM 2 for dynamic circuits?",
        "options": [
          "It only supports one qubit",
          "It includes richer classical types and control flow",
          "It is a plotting format",
          "It removes measurement"
        ],
        "answer": 1,
        "explanation": "OpenQASM 3 was designed with classical computation and dynamic control semantics.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/interoperate-qiskit-qasm3",
        "code": "",
        "id": "B-qasm-4",
        "domain": "qasm"
      }
    ],
    [
      {
        "id": "code-operations-3-mC",
        "domain": "operations",
        "prompt": "What is printed when two Paulis are composed?",
        "code": "from qiskit.quantum_info import Pauli\nprint(str(Pauli(\"X\") @ Pauli(\"Y\")))",
        "options": [
          "-iZ",
          "iZ",
          "Y",
          "Z"
        ],
        "answer": 1,
        "explanation": "XY = iZ. Pauli composition tracks the phase, so the label includes the leading 'i'.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info"
      },
      {
        "id": "code-operations-6-mC",
        "domain": "operations",
        "prompt": "What is the value of `n`?",
        "code": "from qiskit.quantum_info import SparsePauliOp\nop = SparsePauliOp.from_list([(\"XZ\", 1), (\"YY\", 2)])\nn = op.num_qubits\nprint(n)",
        "options": [
          "1",
          "It raises an error",
          "4",
          "2"
        ],
        "answer": 3,
        "explanation": "Each Pauli label has two characters, so the operator acts on 2 qubits. The number of terms (2) is separate from the number of qubits.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info"
      },
      {
        "id": "code-operations-9-mC",
        "domain": "operations",
        "prompt": "Do these two Paulis commute?",
        "code": "from qiskit.quantum_info import Pauli\nprint(Pauli(\"XX\").commutes(Pauli(\"ZZ\")))",
        "options": [
          "True",
          "False",
          "None",
          "It raises an error"
        ],
        "answer": 0,
        "explanation": "XX and ZZ commute: each single-qubit pair anticommutes, and two anticommutations multiply to give overall commutation.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info"
      },
      {
        "prompt": "Which gate implements diag(1, exp(i*theta))?",
        "options": [
          "RX(theta)",
          "RY(theta)",
          "HGate(theta)",
          "PhaseGate(theta)"
        ],
        "answer": 3,
        "explanation": "The phase gate changes only the phase of the |1> component.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info",
        "code": "",
        "id": "C-operations-4",
        "domain": "operations"
      },
      {
        "prompt": "Which operation implements exp(-i theta X tensor X / 2) on two qubits?",
        "options": [
          "RZZGate(theta)",
          "CXGate(theta)",
          "RXXGate(theta)",
          "SwapGate(theta)"
        ],
        "answer": 2,
        "explanation": "RXXGate is the two-qubit XX-interaction rotation.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info",
        "code": "",
        "id": "C-operations-5",
        "domain": "operations"
      },
      {
        "prompt": "What does reset do to a qubit in an ideal circuit model?",
        "options": [
          "Returns it to |1>",
          "Measures it without changing it",
          "Applies the identity",
          "Returns it to |0>"
        ],
        "answer": 3,
        "explanation": "Reset prepares the qubit in |0>, irrespective of its prior state.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit",
        "code": "",
        "id": "C-operations-6",
        "domain": "operations"
      },
      {
        "prompt": "After measuring |+> in the computational basis, what ideal outcome distribution is expected?",
        "options": [
          "Only 0",
          "Only 1",
          "No classical outcome",
          "0 and 1 equally likely"
        ],
        "answer": 3,
        "explanation": "|+> has equal-magnitude |0> and |1> amplitudes.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info",
        "code": "",
        "id": "C-operations-7",
        "domain": "operations"
      },
      {
        "prompt": "Which density matrix represents the pure state |0>?",
        "options": [
          "[[0,0],[0,1]]",
          "[[0.5,0],[0,0.5]]",
          "[[1,0],[0,0]]",
          "[[0,1],[1,0]]"
        ],
        "answer": 2,
        "explanation": "The projector |0><0| has a 1 in the upper-left entry.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info",
        "code": "",
        "id": "C-operations-8",
        "domain": "operations"
      },
      {
        "prompt": "For two identical pure states, what is their state fidelity?",
        "options": [
          "1",
          "1/2",
          "It is undefined",
          "0"
        ],
        "answer": 0,
        "explanation": "Identical normalized states have unit fidelity.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info",
        "code": "",
        "id": "C-operations-9",
        "domain": "operations"
      },
      {
        "prompt": "In SparsePauliOp.from_list([('ZZ', 0.75)]), what does 0.75 represent?",
        "options": [
          "A qubit index",
          "A shot count",
          "A probability that must sum to one",
          "The Pauli term's coefficient"
        ],
        "answer": 3,
        "explanation": "SparsePauliOp pairs each Pauli label with a complex coefficient.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info",
        "code": "",
        "id": "C-operations-10",
        "domain": "operations"
      },
      {
        "prompt": "Which operation entangles |+0> into (|00>+|11>)/sqrt(2)?",
        "options": [
          "Z on qubit 0",
          "SWAP",
          "H on qubit 1",
          "CX with qubit 0 controlling qubit 1"
        ],
        "answer": 3,
        "explanation": "CX correlates the target with the superposed control.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit",
        "code": "",
        "id": "C-operations-11",
        "domain": "operations"
      },
      {
        "id": "code-visualize-2-mC",
        "domain": "visualize",
        "prompt": "What does the `fold` argument control here?",
        "code": "qc.draw(\"mpl\", fold=-1)",
        "options": [
          "The colour scheme applied to the gate boxes in the rendered image",
          "The number of times the circuit body is repeated before drawing",
          "The maximum number of qubit wires shown before the rest are hidden",
          "The column width at which the drawing wraps to a new line; -1 disables wrapping"
        ],
        "answer": 3,
        "explanation": "fold sets the wrap width for circuit drawings. fold=-1 disables folding so a wide circuit is drawn on a single line.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/visualization"
      },
      {
        "prompt": "Which output mode returns LaTeX source rather than rendering an image?",
        "options": [
          "text_latex",
          "mpl_source",
          "raw",
          "latex_source"
        ],
        "answer": 3,
        "explanation": "output='latex_source' returns the generated LaTeX document source.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/visualization",
        "code": "",
        "id": "C-visualize-2",
        "domain": "visualize"
      },
      {
        "prompt": "Which function is best for comparing probability distributions whose values do not already sum to the same shot count?",
        "options": [
          "plot_state_city",
          "plot_distribution",
          "plot_bloch_vector",
          "plot_histogram"
        ],
        "answer": 1,
        "explanation": "plot_distribution normalizes each input to probabilities.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/visualization",
        "code": "",
        "id": "C-visualize-3",
        "domain": "visualize"
      },
      {
        "prompt": "A Sampler result contains counts keyed by bitstrings. Which visualization accepts that dictionary directly?",
        "options": [
          "plot_bloch_multivector",
          "plot_state_paulivec",
          "plot_histogram",
          "plot_gate_map"
        ],
        "answer": 2,
        "explanation": "plot_histogram accepts counts dictionaries directly.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/visualization",
        "code": "",
        "id": "C-visualize-4",
        "domain": "visualize"
      },
      {
        "prompt": "Which call draws the Bloch vector [0, 0, -1]?",
        "options": [
          "plot_histogram([0,0,-1])",
          "plot_state_city([0,0,-1])",
          "qc.draw([0,0,-1])",
          "plot_bloch_vector([0,0,-1])"
        ],
        "answer": 3,
        "explanation": "plot_bloch_vector takes a length-three vector.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/visualization",
        "code": "",
        "id": "C-visualize-5",
        "domain": "visualize"
      },
      {
        "prompt": "Which state plot displays expectation values of Pauli-basis components?",
        "options": [
          "plot_state_paulivec",
          "plot_histogram",
          "plot_circuit_layout",
          "plot_distribution"
        ],
        "answer": 0,
        "explanation": "plot_state_paulivec visualizes the state in the Pauli basis.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/visualization",
        "code": "",
        "id": "C-visualize-6",
        "domain": "visualize"
      },
      {
        "prompt": "Which state object's draw method can dispatch to representations such as 'bloch' or 'city'?",
        "options": [
          "Parameter.draw",
          "Statevector.draw",
          "CouplingMap.draw_state",
          "ClassicalRegister.draw"
        ],
        "answer": 1,
        "explanation": "Quantum state classes expose draw methods that use state-visualization backends.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/visualization",
        "code": "",
        "id": "C-visualize-7",
        "domain": "visualize"
      },
      {
        "prompt": "Why might a circuit's Matplotlib drawing fail while qc.draw('text') succeeds?",
        "options": [
          "Text mode executes fewer gates",
          "The circuit has measurements",
          "Matplotlib requires a QPU",
          "The optional visualization dependencies are missing"
        ],
        "answer": 3,
        "explanation": "Matplotlib drawing needs optional packages; text drawing does not require them.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/visualization",
        "code": "",
        "id": "C-visualize-8",
        "domain": "visualize"
      },
      {
        "id": "code-create-2-mC",
        "domain": "create",
        "prompt": "After running this, what is printed?",
        "code": "from qiskit import QuantumCircuit\nfrom qiskit.circuit import Parameter\nimport numpy as np\n\nt = Parameter(\"t\")\nqc = QuantumCircuit(1)\nqc.rx(t, 0)\nbound = qc.assign_parameters({t: np.pi})\nprint(len(qc.parameters), len(bound.parameters))",
        "options": [
          "0 0",
          "0 1",
          "1 0",
          "1 1"
        ],
        "answer": 2,
        "explanation": "assign_parameters returns a NEW circuit by default; the original still has its unbound parameter. So the original has 1 and the bound copy has 0.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit"
      },
      {
        "id": "code-create-5-mC",
        "domain": "create",
        "prompt": "Which optimization_level does `generate_preset_pass_manager` use when it is not specified?",
        "code": "from qiskit.transpiler import generate_preset_pass_manager\npm = generate_preset_pass_manager(basis_gates=[\"u\", \"cx\"])",
        "options": [
          "2",
          "0",
          "1",
          "3"
        ],
        "answer": 0,
        "explanation": "In Qiskit 2.x generate_preset_pass_manager defaults to optimization_level=2, a medium-effort level. Level 0 performs no optimization, level 1 does light peephole work, and level 3 is the heaviest.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/transpile"
      },
      {
        "id": "code-create-6-mC",
        "domain": "create",
        "prompt": "What does this dynamic-circuit fragment do?",
        "code": "from qiskit import QuantumCircuit\nqc = QuantumCircuit(2, 1)\nqc.h(0)\nqc.measure(0, 0)\nwith qc.if_test((qc.clbits[0], 1)):\n    qc.x(1)",
        "options": [
          "Applies X to qubit 1 unconditionally once the measurement has completed",
          "Applies X to qubit 1 only when the measurement of qubit 0 returned 1",
          "Raises an error, because if_test accepts a ClassicalRegister but not a clbit",
          "Applies X to qubit 1 only when the measurement of qubit 0 returned 0"
        ],
        "answer": 1,
        "explanation": "if_test opens a conditional block executed when the classical condition holds — here, when clbit 0 equals 1. This is real-time classical feedforward.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit"
      },
      {
        "id": "code-create-11-mC",
        "domain": "create",
        "prompt": "What does this print after repeating the circuit?",
        "code": "from qiskit import QuantumCircuit\nqc = QuantumCircuit(1)\nqc.x(0)\nprint(qc.repeat(3).decompose().count_ops()[\"x\"])",
        "options": [
          "0",
          "3",
          "1",
          "6"
        ],
        "answer": 1,
        "explanation": "repeat(3) concatenates three copies, so after decomposing the wrapper there are 3 X gates.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit"
      },
      {
        "prompt": "Which method prepares specified amplitudes and may add state-preparation decomposition gates?",
        "options": [
          "initialize",
          "delay",
          "barrier",
          "measure"
        ],
        "answer": 0,
        "explanation": "initialize resets target qubits and prepares the requested state.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit",
        "code": "",
        "id": "C-create-5",
        "domain": "create"
      },
      {
        "prompt": "Which instruction represents waiting for a duration on selected qubits?",
        "options": [
          "barrier",
          "pause_job",
          "delay",
          "idle"
        ],
        "answer": 2,
        "explanation": "Delay is a scheduled-time instruction, distinct from a barrier.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit",
        "code": "",
        "id": "C-create-6",
        "domain": "create"
      },
      {
        "prompt": "What does a backend Target describe?",
        "options": [
          "Supported instructions and their qubit-specific properties",
          "A result distribution",
          "Only the user quota",
          "An OpenQASM source file"
        ],
        "answer": 0,
        "explanation": "Target is the transpiler's detailed model of backend capabilities.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/transpile",
        "code": "",
        "id": "C-create-7",
        "domain": "create"
      },
      {
        "prompt": "Why must an observable often use observable.apply_layout(isa_circuit.layout) before Estimator execution?",
        "options": [
          "To normalize coefficients",
          "To add measurements",
          "To map its virtual Pauli positions to the circuit's physical layout",
          "To select shots"
        ],
        "answer": 2,
        "explanation": "The observable must refer to the same physical-qubit positions as the ISA circuit.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/transpile",
        "code": "",
        "id": "C-create-8",
        "domain": "create"
      },
      {
        "prompt": "Which statement defines an ISA circuit for Runtime V2?",
        "options": [
          "It uses only target-supported instructions and obeys connectivity",
          "It has exactly one classical register",
          "It contains no parameters",
          "It was simulated locally"
        ],
        "answer": 0,
        "explanation": "Runtime V2 expects circuits already transformed for the backend ISA.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives",
        "code": "",
        "id": "C-create-9",
        "domain": "create"
      },
      {
        "prompt": "Which method adds a classical condition to a block in modern dynamic-circuit construction?",
        "options": [
          "branch",
          "if_test",
          "set_condition",
          "c_if on every modern block"
        ],
        "answer": 1,
        "explanation": "if_test is the structured modern API for conditional circuit blocks.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit",
        "code": "",
        "id": "C-create-10",
        "domain": "create"
      },
      {
        "prompt": "Which method returns a new circuit whose bit indexing is reversed?",
        "options": [
          "reverse_ops",
          "swap",
          "inverse",
          "reverse_bits"
        ],
        "answer": 3,
        "explanation": "QuantumCircuit.reverse_bits returns a new circuit with reversed bit indices. For display-only reversal, use qc.draw(reverse_bits=True).",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit",
        "code": "",
        "id": "C-create-11",
        "domain": "create"
      },
      {
        "prompt": "Which transpilation output property records virtual-to-physical placement?",
        "options": [
          "layout",
          "global_phase only",
          "shots",
          "metadata counts"
        ],
        "answer": 0,
        "explanation": "A transpiled circuit's layout records placement and routing information.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/transpile",
        "code": "",
        "id": "C-create-12",
        "domain": "create"
      },
      {
        "id": "code-run-1-mC",
        "domain": "run",
        "prompt": "A PUB for EstimatorV2 is being built. Which tuple ordering is correct?",
        "code": "# ansatz: parameterised QuantumCircuit\n# observable: SparsePauliOp\n# values: parameter values\npub = ???\njob = estimator.run([pub])",
        "options": [
          "(ansatz, observable, values)",
          "(values, ansatz, observable)",
          "(observable, ansatz, values)",
          "(ansatz, values, observable)"
        ],
        "answer": 0,
        "explanation": "An Estimator PUB is (circuit, observables, parameter_values[, precision]). The circuit always comes first, then the observables, then the parameter values.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/primitive-input-output"
      },
      {
        "id": "code-run-4-mC",
        "domain": "run",
        "prompt": "Which pass manager call produces an ISA circuit for a given backend?",
        "code": "from qiskit.transpiler import generate_preset_pass_manager\npm = ???\nisa = pm.run(circuit)",
        "options": [
          "generate_preset_pass_manager(optimization_level=2, backend=backend)",
          "generate_preset_pass_manager(optimization_level=2)",
          "generate_preset_pass_manager(backend=backend, isa=True)",
          "generate_preset_pass_manager(target=None, backend=backend)"
        ],
        "answer": 0,
        "explanation": "Passing backend= gives the pass manager the target (basis gates, coupling map, instruction durations) it needs to emit an ISA circuit. Without a backend or target there is nothing to map onto.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/transpile"
      },
      {
        "prompt": "Before Runtime Estimator execution, what must be done after transpiling a circuit with layout changes?",
        "options": [
          "Remove all parameters",
          "Measure all qubits",
          "Convert the circuit to QASM 2",
          "Apply the circuit layout to the observable"
        ],
        "answer": 3,
        "explanation": "Circuit and observable qubit positions must agree after layout.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/transpile",
        "code": "",
        "id": "C-run-3",
        "domain": "run"
      },
      {
        "prompt": "Where are descriptive tags for a Runtime primitive job configured?",
        "options": [
          "The Pauli coefficients",
          "The coupling map",
          "The circuit global phase",
          "The primitive environment options"
        ],
        "answer": 3,
        "explanation": "Runtime environment options include job tags used for workload organization.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/qiskit-runtime-primitives",
        "code": "",
        "id": "C-run-4",
        "domain": "run"
      },
      {
        "prompt": "How are V2 primitive results grouped?",
        "options": [
          "One global count dictionary for every job",
          "One result per physical qubit",
          "One result per gate",
          "One PubResult per input PUB"
        ],
        "answer": 3,
        "explanation": "Each submitted PUB corresponds to an indexed PubResult.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives",
        "code": "",
        "id": "C-run-5",
        "domain": "run"
      },
      {
        "prompt": "What happens to execution-mode priority in a local simulator?",
        "options": [
          "It fails unless credentials exist",
          "It has no scheduling effect",
          "It reserves five CPU cores",
          "It creates an IBM session"
        ],
        "answer": 1,
        "explanation": "Local testing supports mode syntax but has no remote queue or priority.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/execution-modes",
        "code": "",
        "id": "C-run-6",
        "domain": "run"
      },
      {
        "prompt": "Why can a batch be preferable to many independent serial jobs?",
        "options": [
          "It removes the need for ISA circuits",
          "It always lowers the first queue time",
          "It parallelizes classical preparation and schedules the workload together",
          "It guarantees zero QPU noise"
        ],
        "answer": 2,
        "explanation": "Batch improves multi-job throughput without changing hardware correctness requirements.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/choose-execution-mode",
        "code": "",
        "id": "C-run-7",
        "domain": "run"
      },
      {
        "prompt": "Which statement about calibrations during a batch is correct?",
        "options": [
          "Batch results ignore calibration data",
          "Calibrations are permanently disabled",
          "Calibration jobs may occur between batch jobs",
          "A batch always has exclusive backend access"
        ],
        "answer": 2,
        "explanation": "Unlike a session, a batch is not guaranteed exclusive access and calibration can intervene.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/execution-modes",
        "code": "",
        "id": "C-run-8",
        "domain": "run"
      },
      {
        "prompt": "What can happen when a workload reaches its maximum TTL?",
        "options": [
          "All prior results are deleted",
          "The TTL automatically doubles",
          "The backend becomes a simulator",
          "Remaining queued workload jobs can fail or be canceled"
        ],
        "answer": 3,
        "explanation": "Maximum TTL bounds batch/session workload lifetime.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/execution-modes",
        "code": "",
        "id": "C-run-9",
        "domain": "run"
      },
      {
        "prompt": "Which mode is generally least complex for a small one-request experiment?",
        "options": [
          "Session",
          "Dedicated session",
          "Batch",
          "Job"
        ],
        "answer": 3,
        "explanation": "Job mode is the direct single-request execution path.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/choose-execution-mode",
        "code": "",
        "id": "C-run-10",
        "domain": "run"
      },
      {
        "id": "code-sampler-1-mC",
        "domain": "sampler",
        "prompt": "Which expression correctly retrieves the counts dictionary?",
        "code": "from qiskit import QuantumCircuit\nfrom qiskit.primitives import StatevectorSampler\n\nqc = QuantumCircuit(2)\nqc.h(0); qc.cx(0, 1)\nqc.measure_all()\nresult = StatevectorSampler().run([qc], shots=128).result()",
        "options": [
          "result[0].data.get_counts()",
          "result[0].data.meas.get_counts()",
          "result[0].get_counts()",
          "result.quasi_dists[0]"
        ],
        "answer": 1,
        "explanation": "SamplerV2 results are indexed per PUB, then by the classical register name. measure_all() creates a register called 'meas', so the path is result[0].data.meas.get_counts().",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/primitive-input-output"
      },
      {
        "id": "code-sampler-4-mC",
        "domain": "sampler",
        "prompt": "How are results accessed when the circuit has two named classical registers?",
        "code": "from qiskit import QuantumCircuit, QuantumRegister, ClassicalRegister\nqr = QuantumRegister(2)\nalpha = ClassicalRegister(1, \"alpha\")\nbeta = ClassicalRegister(1, \"beta\")\nqc = QuantumCircuit(qr, alpha, beta)\nqc.measure(0, alpha[0]); qc.measure(1, beta[0])\nresult = sampler.run([qc]).result()",
        "options": [
          "result[0].data.meas holds both registers merged into a single BitArray",
          "Multiple classical registers are not supported by SamplerV2 at all",
          "result[0].data.alpha and result[0].data.beta, one BitArray per register",
          "result[0].data is one flat BitArray of 2 bits covering both registers"
        ],
        "answer": 2,
        "explanation": "SamplerV2 exposes one BitArray per classical register, keyed by the register's name. This is why measure_all()'s register name 'meas' matters.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/primitive-input-output"
      },
      {
        "prompt": "Which setting helps make local StatevectorSampler sampling reproducible?",
        "options": [
          "A backend CRN",
          "A simulator seed/default seed option",
          "A resilience level",
          "A session TTL"
        ],
        "answer": 1,
        "explanation": "A fixed random seed controls local sampling randomness.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/simulate-with-qiskit-sdk-primitives",
        "code": "",
        "id": "C-sampler-3",
        "domain": "sampler"
      },
      {
        "prompt": "For a classical register named meas, where are its sampled bits found in the first result?",
        "options": [
          "job.backend().meas",
          "result[0].data.meas",
          "result[0].evs",
          "result.meas[1].observable"
        ],
        "answer": 1,
        "explanation": "Sampler data fields follow classical register names.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives",
        "code": "",
        "id": "C-sampler-4",
        "domain": "sampler"
      },
      {
        "prompt": "Which operation returns a count mapping while retaining the Sampler result for other analyses?",
        "options": [
          "sampler.count_ops()",
          "result.to_qasm()",
          "result[0].data.meas.get_counts()",
          "result[0].data.evs"
        ],
        "answer": 2,
        "explanation": "get_counts aggregates the sampled BitArray.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives",
        "code": "",
        "id": "C-sampler-5",
        "domain": "sampler"
      },
      {
        "prompt": "Why is SamplerV2 better suited than V1 for dynamic-circuit output?",
        "options": [
          "It returns only statevectors",
          "It preserves per-shot, register-separated classical data",
          "It removes classical control",
          "It converts all branches to observables"
        ],
        "answer": 1,
        "explanation": "V2's output model supports richer classical program results.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives",
        "code": "",
        "id": "C-sampler-6",
        "domain": "sampler"
      },
      {
        "prompt": "What determines the width of each sampled bitstring for a register?",
        "options": [
          "The session TTL",
          "The optimization level",
          "The number of Pauli terms",
          "The number of bits in that classical register"
        ],
        "answer": 3,
        "explanation": "Each classical register contributes its declared number of output bits.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives",
        "code": "",
        "id": "C-sampler-7",
        "domain": "sampler"
      },
      {
        "prompt": "Which options class documents Runtime Sampler-specific settings?",
        "options": [
          "StatevectorOptions",
          "TranspileLayout",
          "SamplerOptions",
          "EstimatorOptions"
        ],
        "answer": 2,
        "explanation": "SamplerOptions defines the V2 Runtime Sampler configuration surface.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/qiskit-runtime-primitives",
        "code": "",
        "id": "C-sampler-8",
        "domain": "sampler"
      },
      {
        "id": "code-estimator-2-mC",
        "domain": "estimator",
        "prompt": "Which attribute holds the expectation values in an EstimatorV2 result?",
        "code": "result = estimator.run([(isa_circuit, isa_observable)]).result()\nvalue = ???",
        "options": [
          "result[0].values",
          "result[0].data.meas.get_counts()",
          "result.quasi_dists[0]",
          "result[0].data.evs"
        ],
        "answer": 3,
        "explanation": "EstimatorV2 exposes expectation values at result[0].data.evs, with standard errors at result[0].data.stds. The .values attribute belongs to the older V1 interface.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/primitive-input-output"
      },
      {
        "id": "code-estimator-5-mC",
        "domain": "estimator",
        "prompt": "What is the shape of `evs` for this PUB?",
        "code": "# one circuit, three observables, no parameters\npub = (isa_circuit, [obs_a, obs_b, obs_c])\n# result[0].data.evs.shape == ???",
        "options": [
          "(3, 1)",
          "(3,)",
          "(1,)",
          "(1, 3)"
        ],
        "answer": 1,
        "explanation": "Three observables against a single circuit broadcast to shape (3,) — one expectation value per observable.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/primitive-input-output"
      },
      {
        "prompt": "What is the main effect of lowering an Estimator target precision value from 0.1 to 0.01?",
        "options": [
          "It reduces the circuit width",
          "It generally requires more sampling effort",
          "It disables observables",
          "It selects batch mode"
        ],
        "answer": 1,
        "explanation": "A smaller target error requires more statistical information.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives",
        "code": "",
        "id": "C-estimator-3",
        "domain": "estimator"
      },
      {
        "prompt": "Can an Estimator PUB contain multiple observables for one parameterized circuit?",
        "options": [
          "Only in OpenQASM 2",
          "No, exactly one observable per job",
          "Yes",
          "Only after measure_all"
        ],
        "answer": 2,
        "explanation": "V2 broadcasting supports arrays of observables and parameter sets.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives",
        "code": "",
        "id": "C-estimator-4",
        "domain": "estimator"
      },
      {
        "prompt": "Which statement about custom resilience settings is correct?",
        "options": [
          "They apply only to Sampler",
          "They remove the need for ISA circuits",
          "They are ignored when a level is set",
          "They can override behavior implied by a resilience level"
        ],
        "answer": 3,
        "explanation": "Explicit technique settings can override level presets.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/estimator-noise-management",
        "code": "",
        "id": "C-estimator-5",
        "domain": "estimator"
      },
      {
        "prompt": "Which mitigation family estimates a zero-noise value from deliberately varied noise factors?",
        "options": [
          "Zero-noise extrapolation",
          "Layout routing",
          "Readout plotting",
          "Dynamical decoupling"
        ],
        "answer": 0,
        "explanation": "ZNE fits results obtained at amplified noise factors and extrapolates toward zero noise.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/estimator-noise-management",
        "code": "",
        "id": "C-estimator-6",
        "domain": "estimator"
      },
      {
        "prompt": "Which option can suppress idle-time errors for both Runtime primitives?",
        "options": [
          "plot_state_city",
          "Dynamical decoupling",
          "reverse_bits",
          "OpenQASM strict mode"
        ],
        "answer": 1,
        "explanation": "Dynamical decoupling inserts pulse-equivalent gate sequences into idle periods.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/estimator-noise-management",
        "code": "",
        "id": "C-estimator-7",
        "domain": "estimator"
      },
      {
        "prompt": "Why is an Estimator result not generally a probability distribution?",
        "options": [
          "It reports observable expectation values",
          "It has no quantum circuit",
          "It cannot use shots",
          "It always returns integers"
        ],
        "answer": 0,
        "explanation": "Expectation values summarize weighted measurement outcomes and may range between observable eigenvalue bounds.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/qiskit-runtime-primitives",
        "code": "",
        "id": "C-estimator-8",
        "domain": "estimator"
      },
      {
        "id": "code-results-1-mC",
        "domain": "results",
        "prompt": "Which call retrieves a previously submitted job without re-running it?",
        "code": "from qiskit_ibm_runtime import QiskitRuntimeService\nservice = QiskitRuntimeService()\njob = ???",
        "options": [
          "service.backend(\"JOB_ID\")",
          "service.retrieve(\"JOB_ID\")",
          "service.job(\"JOB_ID\")",
          "service.jobs(\"JOB_ID\")"
        ],
        "answer": 2,
        "explanation": "service.job(job_id) fetches one job by ID and consumes no QPU time. service.jobs() lists many jobs with filters; service.backend() returns a backend.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/monitor-job"
      },
      {
        "id": "code-results-4-mC",
        "domain": "results",
        "prompt": "Which attribute reports a job's estimated QPU usage before it runs?",
        "code": "job = sampler.run([isa_circuit])\nprint(job.job_id())\nprint(???)",
        "options": [
          "job.usage_estimation",
          "job.result().usage",
          "job.metrics.shots",
          "job.backend().usage"
        ],
        "answer": 0,
        "explanation": "job.usage_estimation exposes the platform's pre-run usage forecast. Checking it immediately after submission is the moment to cancel if the number looks wrong.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/monitor-job"
      },
      {
        "prompt": "Which action requests cancellation of a queued individual job?",
        "options": [
          "job.close()",
          "job.stop_backend()",
          "job.cancel()",
          "service.delete_account()"
        ],
        "answer": 2,
        "explanation": "RuntimeJob cancel requests cancellation when the job state permits it.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/monitor-job",
        "code": "",
        "id": "C-results-3",
        "domain": "results"
      },
      {
        "prompt": "What does service.jobs(limit=10) request?",
        "options": [
          "Ten shots",
          "Ten additional submissions",
          "A job with ID 10",
          "Up to ten jobs matching the filters"
        ],
        "answer": 3,
        "explanation": "limit bounds the number of listed historical jobs.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/monitor-job",
        "code": "",
        "id": "C-results-4",
        "domain": "results"
      },
      {
        "prompt": "How should a long-running workflow persist results beyond a notebook session?",
        "options": [
          "Rerun every cell after restart",
          "Save job IDs and serialize needed result data locally",
          "Store the API key inside outputs",
          "Keep only a Matplotlib window open"
        ],
        "answer": 1,
        "explanation": "Persistent identifiers and local result serialization make workflows restartable.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/monitor-job",
        "code": "",
        "id": "C-results-5",
        "domain": "results"
      },
      {
        "prompt": "What does a successful cancellation prevent when done before execution?",
        "options": [
          "Unneeded hardware execution",
          "All future account access",
          "Viewing the job record",
          "Circuit transpilation forever"
        ],
        "answer": 0,
        "explanation": "Canceling a still-pending job can avoid unnecessary QPU use.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/monitor-job",
        "code": "",
        "id": "C-results-6",
        "domain": "results"
      },
      {
        "prompt": "Which first-level index maps a PrimitiveResult to its input?",
        "options": [
          "The physical qubit number",
          "The shot number",
          "The PUB's position in the submitted list",
          "The optimization level"
        ],
        "answer": 2,
        "explanation": "Primitive results preserve PUB ordering for indexing.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives",
        "code": "",
        "id": "C-results-7",
        "domain": "results"
      },
      {
        "id": "code-qasm-3-mC",
        "domain": "qasm",
        "prompt": "Which OpenQASM 2 program is valid?",
        "code": "# choose the valid OpenQASM 2 source",
        "options": [
          "OPENQASM 2.0; qubit[2] q; bit[2] c; h q[0];",
          "OPENQASM 3.0; include \"qelib1.inc\"; qreg q[2]; creg c[2]; h q[0];",
          "OPENQASM 2.0; include \"qelib1.inc\"; qreg q[2]; creg c[2]; h q[0];",
          "OPENQASM 2.0; include \"stdgates.inc\"; qubit[2] q; bit[2] c; h q[0];"
        ],
        "answer": 2,
        "explanation": "OpenQASM 2 uses qreg/creg declarations and includes 'qelib1.inc'. The qubit[]/bit[] syntax with 'stdgates.inc' belongs to OpenQASM 3.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qasm3"
      },
      {
        "prompt": "Which declaration includes the OpenQASM 3 standard gate library?",
        "options": [
          "import qiskit;",
          "using gates::*;",
          "include \"qelib1.inc\"; only",
          "include \"stdgates.inc\";"
        ],
        "answer": 3,
        "explanation": "stdgates.inc is the OpenQASM 3 standard gate include.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/interoperate-qiskit-qasm3",
        "code": "",
        "id": "C-qasm-2",
        "domain": "qasm"
      },
      {
        "prompt": "In hardware-oriented OpenQASM 3, what does an identifier such as $5 denote?",
        "options": [
          "Five shots",
          "A parameter worth five dollars",
          "Physical qubit 5",
          "Classical bit 5 only"
        ],
        "answer": 2,
        "explanation": "Dollar-prefixed qubit identifiers refer to hardware qubits.",
        "source": "https://quantum.cloud.ibm.com/docs/en/guides/interoperate-qiskit-qasm3",
        "code": "",
        "id": "C-qasm-3",
        "domain": "qasm"
      },
      {
        "prompt": "Which headers are required by many Qiskit Runtime REST requests after obtaining an IAM bearer token?",
        "options": [
          "Only Content-Length",
          "Cookie, Plot-Style, and Backend-Depth",
          "Authorization, Service-CRN, and IBM-API-Version",
          "Shots, Coupling-Map, and QASM-Version"
        ],
        "answer": 2,
        "explanation": "Runtime REST requests use an Authorization bearer token, the instance Service-CRN, and an IBM-API-Version header.",
        "source": "https://quantum.cloud.ibm.com/docs/en/api/qiskit-runtime-rest",
        "code": "",
        "id": "C-qasm-4",
        "domain": "qasm"
      }
    ]
  ],
  "sources": {
    "api": "https://quantum.cloud.ibm.com/docs/en/api/qiskit",
    "qi": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info",
    "circuit": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit",
    "visual": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/visualization",
    "transpile": "https://quantum.cloud.ibm.com/docs/en/guides/transpile",
    "primitives": "https://quantum.cloud.ibm.com/docs/en/guides/qiskit-runtime-primitives",
    "v2": "https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives",
    "modes": "https://quantum.cloud.ibm.com/docs/en/guides/execution-modes",
    "chooseMode": "https://quantum.cloud.ibm.com/docs/en/guides/choose-execution-mode",
    "local": "https://quantum.cloud.ibm.com/docs/en/guides/simulate-with-qiskit-sdk-primitives",
    "estimator": "https://quantum.cloud.ibm.com/docs/en/guides/estimator-noise-management",
    "monitor": "https://quantum.cloud.ibm.com/docs/en/guides/monitor-job",
    "qasm2": "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qasm2",
    "qasm3": "https://quantum.cloud.ibm.com/docs/en/guides/interoperate-qiskit-qasm3",
    "rest": "https://quantum.cloud.ibm.com/docs/en/api/qiskit-runtime-rest"
  }
};

  root.CERT_DATA = CERT_DATA;
  if (typeof module !== "undefined" && module.exports) module.exports = CERT_DATA;
})(typeof window !== "undefined" ? window : globalThis);
