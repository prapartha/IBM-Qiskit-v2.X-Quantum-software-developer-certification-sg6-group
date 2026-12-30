"""Recompute every key from running code, without reading `key` until the comparison."""
import math, numpy as np, inspect
from qiskit import QuantumCircuit, transpile, qasm3
from qiskit.circuit import Parameter
from qiskit.quantum_info import Statevector, SparsePauliOp, DensityMatrix, partial_trace
from qiskit.primitives import StatevectorSampler, StatevectorEstimator, BackendEstimatorV2
from qiskit.providers import JobStatus
from qiskit.providers.jobstatus import JOB_FINAL_STATES
from bank import Q
from pics import P1, P3, target4, target5
B={q["id"]:q for q in Q}; got={}
def frag(s,base=None):
    ns={"QuantumCircuit":QuantumCircuit}
    if base: exec(base,ns)
    exec(s[5:],ns); return ns["qc"]
def ops(c): return [(i.operation.name,tuple(c.find_bit(b).index for b in i.qubits)) for i in c.data]
def run(code):
    ns={}; exec("\n".join(l for l in code.splitlines() if ".draw(" not in l and "plot_" not in l),ns); return ns
qc=run(B["p1"]["code"])["qc"]; got["p1"]=[i for i,c in enumerate(P1) if ops(c)==ops(qc)]
def cond(c):
    o=c.data[2].operation if len(c.data)>2 else None
    return (o.condition[1], [[x.operation.name for x in b.data] for b in o.blocks], len(c.data))
base="qc = QuantumCircuit(2, 1); qc.h(0); qc.measure(0, 0)"
got["p2"]=[i for i,o in enumerate(B["p2"]["opts"]) if cond(frag(o,base))==(1,[["x"],["h"]],3)]
keys=set(run(B["p3"]["code"])["counts"]); got["p3"]=[i for i,s in enumerate(P3) if set(s)==keys]
got["p4"]=[i for i,o in enumerate(B["p4"]["opts"]) if Statevector(frag(o)).equiv(target4())]
got["p5"]=[i for i,o in enumerate(B["p5"]["opts"]) if Statevector(frag(o)).equiv(target5())]
r=[]
for i,(a,b) in enumerate([(0,1),(1,2),(0,2)]):
    c=QuantumCircuit(3); c.cx(a,b)
    t=transpile(c,coupling_map=[[x,y] for e in [(0,1),(1,2),(1,3),(3,4)] for x,y in (e,e[::-1])],basis_gates=["cx","swap","h","x"],initial_layout=[0,1,3],optimization_level=0)
    if t.count_ops().get("swap",0): r.append(i)
got["p6"]=r
c=QuantumCircuit(1); c.ry(Parameter("a"),0); c.rz(Parameter("b"),0); r=[]
for i,(o,p) in enumerate([((4,1),(3,2)),((4,),(3,2)),((3,1),(4,2)),((1,4),(3,2))]):
    try: s=StatevectorEstimator().run([(c,np.full(o,"Z",dtype=object).tolist(),np.zeros(p))]).result()[0].data.evs.shape
    except ValueError: s=None
    if s==(4,3): r.append(i)
got["p7"]=r
from pics import target8
vs=[np.array(v)/math.sqrt(2) for v in ([1,0,0,1],[1,0,0,-1],[0,1,-1,0],[1,0,0,1j])]
got["p8"]=[i for i,v in enumerate(vs) if Statevector(v).equiv(target8())]
th=Parameter("t"); r=[]
def fresh():
    q=QuantumCircuit(2,2); q.rx(th,0); q.measure([0,1],[0,1]); return q
for i,f in enumerate([lambda q:q.compose(QuantumCircuit(2,2).compose(QuantumCircuit(2,2))) if False else (lambda o:(o.h(0),q.compose(o)))(QuantumCircuit(2,2)),lambda q:q.measure_all(),lambda q:q.assign_parameters({th:1.0}),lambda q:q.remove_final_measurements(),lambda q:q.reverse_bits()]):
    q=fresh(); b=q.copy(); f(q)
    if q!=b: r.append(i)
got["m1"]=r
qc=QuantumCircuit(1); qc.rx(th,0); qc.measure_all(); sampler=StatevectorSampler(); r=[]
for i,o in enumerate(B["m2"]["opts"]):
    try: eval(o).result(); r.append(i)
    except Exception as e: print("  m2",i,type(e).__name__)
got["m2"]=r
from qiskit_ibm_runtime.options import SamplerOptions
got["m3"]=[i for i,o in enumerate(B["m3"]["opts"]) if hasattr(SamplerOptions(),o)]
got["m4"]=[i for i,o in enumerate(B["m4"]["opts"]) if JobStatus[o] in JOB_FINAL_STATES]
p=Statevector(run(B["n1"]["code"])["qc"].remove_final_measurements(inplace=False)).probabilities()[1]
got["n1"]=[i for i,o in enumerate(B["n1"]["opts"]) if abs(float(o)-p)<.005]
assert "math.ceil(1.0 / pub.precision**2)" in inspect.getsource(BackendEstimatorV2) and round(1/.02**2)==2500
got["n2"]=[i for i,o in enumerate(B["n2"]["opts"]) if int(o.replace(",",""))==round(1/.01**2)]
c=QuantumCircuit(2,2); c.x(0); c.measure(1,0); c.measure(0,1)
norm=lambda s:[l.strip() for l in s.splitlines() if l.strip()]
assert norm(qasm3.dumps(c))[2:]==norm(B["n3"]["code"])[4:] or sorted(norm(qasm3.dumps(c)))==sorted(norm(B["n3"]["code"])),qasm3.dumps(c)
k=list(StatevectorSampler().run([c],shots=50).result()[0].data.c.get_counts()); assert len(k)==1
got["n3"]=[i for i,o in enumerate(B["n3"]["opts"]) if o==k[0]]
p=Statevector(run("from qiskit import QuantumCircuit\n"+B["n4"]["code"])["qc"].remove_final_measurements(inplace=False)).probabilities()[1]
got["n4"]=[i for i,x in enumerate([0,.5,.85,1]) if abs(x-p)<.01]
bad=[k for k in B if got.get(k)!=B[k]["key"]]
print({k:got[k] for k in B}); print(len(B),"checked; mismatches:",bad); raise SystemExit(bool(bad))
