# Source and Blueprint Audit

Verified: 2026-07-20

## Live certification

Primary source: [IBM certification page](https://www.ibm.com/training/certification/ibm-certified-quantum-computation-using-qiskit-v2x-developer-associate-C9008400)

- Credential: IBM Certified Quantum Computation using Qiskit v2.X Developer - Associate
- Credential code: C9008400
- Required exam: C1000-179, Fundamentals of Quantum Computing Using Qiskit v2.X Developer
- Status: Live
- Questions: 68
- Passing requirement: 47 correct
- Time: 90 minutes
- Language: English
- Delivery/registration: Pearson VUE

The former Qiskit v0.2X certification C0010300/C1000-112 was withdrawn on
2025-09-30 and must not be used as the blueprint for this simulator.

## Published blueprint

| Section | Weight | Practice allocation |
| --- | ---: | ---: |
| Perform quantum operations | 16% | 11 |
| Visualize circuits, measurements, and states | 11% | 8 |
| Create quantum circuits | 18% | 12 |
| Run quantum circuits | 15% | 10 |
| Use the Sampler primitive | 12% | 8 |
| Use the Estimator primitive | 12% | 8 |
| Retrieve and analyze results | 10% | 7 |
| Operate with OpenQASM | 6% | 4 |
| **Total** | **100%** | **68** |

The integer allocation is the nearest practical distribution totaling 68. IBM
publishes percentages, not an exact per-form integer count, so the real exam can
vary by approximately one question in a section.

## Authoritative technical sources

- [Qiskit SDK API](https://quantum.cloud.ibm.com/docs/en/api/qiskit)
- [Quantum information API](https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info)
- [Circuit library](https://quantum.cloud.ibm.com/docs/en/api/qiskit/circuit_library)
- [Transpilation guide](https://quantum.cloud.ibm.com/docs/en/guides/transpile)
- [Qiskit Runtime primitives](https://quantum.cloud.ibm.com/docs/en/guides/qiskit-runtime-primitives)
- [V2 primitive migration and PUB formats](https://quantum.cloud.ibm.com/docs/en/guides/v2-primitives)
- [Execution modes](https://quantum.cloud.ibm.com/docs/en/guides/execution-modes)
- [Choosing an execution mode](https://quantum.cloud.ibm.com/docs/en/guides/choose-execution-mode)
- [Local statevector primitives](https://quantum.cloud.ibm.com/docs/en/guides/simulate-with-qiskit-sdk-primitives)
- [Estimator noise management](https://quantum.cloud.ibm.com/docs/en/guides/estimator-noise-management)
- [Monitor and retrieve jobs](https://quantum.cloud.ibm.com/docs/en/guides/monitor-job)
- [OpenQASM 2 API](https://quantum.cloud.ibm.com/docs/en/api/qiskit/qasm2)
- [OpenQASM 3 interoperation](https://quantum.cloud.ibm.com/docs/en/guides/interoperate-qiskit-qasm3)
- [OpenQASM 3 feature table](https://quantum.cloud.ibm.com/docs/en/guides/qasm-feature-table)
- [Qiskit Runtime REST API](https://quantum.cloud.ibm.com/docs/en/api/qiskit-runtime-rest)
- [IBM certification policies](https://www.ibm.com/training/terms)
- [IBM certification FAQ](https://www.ibm.com/training/credentials/faq)

## Integrity boundary

IBM states that certification test content is proprietary and confidential and
prohibits using actual test questions or answers as preparation material. This
project therefore excludes dump sites, recalled questions, and repositories that
claim to reproduce the real exam. Community resources may be consulted only to
identify missing public-objective coverage; no question text is copied.

## Pearson-style scope

Pearson VUE is the official delivery vendor, but its live test-driver layout can
change and is proprietary. This simulator reproduces the important interaction
constraints disclosed for computer-based testing: a fixed timer, one question at
a time, answer selection, previous/next navigation, review flags, an item review
screen, explicit final submission, and a score report. It intentionally avoids
Pearson trademarks, logos, and claims of pixel-perfect equivalence.

