"""Offline compatibility checks for APIs referenced by the practice bank."""

from __future__ import annotations

import math

import qiskit
from qiskit import QuantumCircuit, qasm2, qasm3
from qiskit.circuit import Parameter, ParameterVector
from qiskit.primitives import StatevectorEstimator, StatevectorSampler
from qiskit.quantum_info import Operator, PauliList, SparsePauliOp, Statevector, state_fidelity
from qiskit.transpiler import CouplingMap, Target
from qiskit.transpiler.preset_passmanagers import generate_preset_pass_manager


def check_circuits() -> None:
    theta = Parameter("theta")
    params = ParameterVector("p", 2)
    circuit = QuantumCircuit(2, 2)
    circuit.h(0)
    circuit.cx(0, 1)
    circuit.rz(theta, 1)
    assert circuit.assign_parameters({theta: 0.2}).num_parameters == 0
    assert len(params) == 2
    assert circuit.depth() >= 2
    assert circuit.count_ops()["h"] == 1
    assert circuit.copy_empty_like().num_qubits == 2
    assert circuit.to_instruction().num_qubits == 2
    assert circuit.inverse().num_qubits == 2
    assert circuit.repeat(2).num_qubits == 2

    dynamic = QuantumCircuit(2, 1)
    dynamic.h(0)
    dynamic.measure(0, 0)
    with dynamic.if_test((dynamic.clbits[0], True)):
        dynamic.x(1)
    assert dynamic.num_clbits == 1


def check_quantum_info() -> None:
    bell = QuantumCircuit(2)
    bell.h(0)
    bell.cx(0, 1)
    state = Statevector.from_instruction(bell)
    assert math.isclose(state.probabilities_dict()["00"], 0.5, abs_tol=1e-12)
    assert math.isclose(state.probabilities_dict()["11"], 0.5, abs_tol=1e-12)
    assert math.isclose(state_fidelity(state, state), 1.0, abs_tol=1e-12)
    assert Operator(QuantumCircuit(1).compose(QuantumCircuit(1))).dim == (2, 2)
    assert len(PauliList(["X", "Z"])) == 2
    observable = SparsePauliOp.from_list([("ZZ", 0.75), ("XX", -0.25)])
    assert observable.num_qubits == 2


def check_transpilation() -> None:
    coupling = CouplingMap.from_line(3)
    circuit = QuantumCircuit(3)
    circuit.h(0)
    circuit.cx(0, 2)
    pm = generate_preset_pass_manager(optimization_level=1, coupling_map=coupling, basis_gates=["rz", "sx", "x", "cx"])
    isa = pm.run(circuit)
    assert isa.num_qubits == 3
    assert isinstance(Target(num_qubits=2), Target)


def check_serialization() -> None:
    circuit = QuantumCircuit(2, 2)
    circuit.h(0)
    circuit.cx(0, 1)
    circuit.measure([0, 1], [0, 1])
    qasm2_text = qasm2.dumps(circuit)
    assert qasm2.loads(qasm2_text).num_qubits == 2
    qasm3_text = qasm3.dumps(circuit)
    assert qasm3_text.startswith("OPENQASM 3")
    assert 'include "stdgates.inc";' in qasm3_text


def check_local_primitives() -> None:
    measured = QuantumCircuit(1, 1)
    measured.h(0)
    measured.measure(0, 0)
    sampler_result = StatevectorSampler(seed=7).run([measured], shots=32).result()[0]
    assert sum(sampler_result.data.c.get_counts().values()) == 32

    circuit = QuantumCircuit(1)
    circuit.h(0)
    observable = SparsePauliOp("Z")
    estimator_result = StatevectorEstimator().run([(circuit, observable)]).result()[0]
    assert abs(float(estimator_result.data.evs)) < 1e-12


def check_runtime_imports() -> None:
    # Imports only: this deliberately never creates a service or submits a job.
    from qiskit_ibm_runtime import Batch, EstimatorV2, QiskitRuntimeService, SamplerV2, Session
    from qiskit_ibm_runtime.options import EstimatorOptions, SamplerOptions

    assert all((Batch, EstimatorV2, QiskitRuntimeService, SamplerV2, Session, EstimatorOptions, SamplerOptions))


if __name__ == "__main__":
    check_circuits()
    check_quantum_info()
    check_transpilation()
    check_serialization()
    check_local_primitives()
    check_runtime_imports()
    print(f"Offline Qiskit compatibility checks passed on qiskit {qiskit.__version__}")

