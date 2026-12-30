from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector
def _p1(h,c,t,x):
    q=QuantumCircuit(3); q.h(h); q.cx(c,t); q.x(x); q.cz(0,1); return q
P1=[_p1(2,2,0,1),_p1(0,0,2,1),_p1(2,0,2,1),_p1(2,2,0,0)]
P3=[{"100":489,"111":511},{"001":489,"111":511},{"000":489,"011":511},{"100":489,"011":511}]
def c2():
    q=QuantumCircuit(2,1); q.h(0); q.measure(0,0)
    with q.if_test((q.clbits[0],1)) as e: q.x(1)
    with e: q.h(1)
    return q
def target4(): return Statevector([0,-1/2**.5,1/2**.5,0])
def target5(): return Statevector([0,0,1/2**.5,1j/2**.5])
def target8(): return Statevector([1/2**.5,0,0,-1/2**.5])
def render(out):
    import matplotlib; matplotlib.use("Agg"); import matplotlib.pyplot as plt, os
    from qiskit.visualization import plot_histogram, plot_state_qsphere, plot_bloch_multivector, plot_state_city
    os.makedirs(out,exist_ok=True)
    def s(f,n,d=110): f.savefig(os.path.join(out,n+".png"),dpi=d,bbox_inches="tight",facecolor="white"); plt.close(f)
    for i,c in enumerate(P1): s(c.draw("mpl",style="bw"),f"p1_{i}")
    s(c2().draw("mpl",style="bw"),"p2",130)
    for i,c in enumerate(P3): s(plot_histogram(c,figsize=(4,3)),f"p3_{i}",80)
    s(plot_state_qsphere(target4(),figsize=(6,6)),"p4",80)
    s(plot_bloch_multivector(target5()),"p5",80)
    s(plot_state_city(target8(),figsize=(12,5)),"p8",85)
    f,a=plt.subplots(figsize=(5,3)); P={0:(0,1),1:(1,1),2:(2,1),3:(1,0),4:(2,0)}
    for u,v in [(0,1),(1,2),(1,3),(3,4)]: a.plot(*zip(P[u],P[v]),color="#444",lw=3,zorder=1)
    for k,(x,y) in P.items(): a.scatter(x,y,s=900,color="#0f62fe",zorder=2); a.text(x,y,str(k),color="white",ha="center",va="center",fontsize=15,zorder=3)
    a.set_xlim(-.4,2.4); a.set_ylim(-.4,1.4); a.set_aspect("equal"); a.axis("off"); s(f,"p6")
    f,a=plt.subplots(figsize=(5,3.6))
    for r in range(4):
        for c in range(3): a.add_patch(plt.Rectangle((c,-r),.9,.9,fc="#a6c8ff",ec="#0f62fe")); a.text(c+.45,-r+.45,f"evs[{r},{c}]",ha="center",va="center",fontsize=10)
    a.set_xlim(-.1,3.1); a.set_ylim(-3.1,1); a.axis("off"); a.set_title("result[0].data.evs",fontsize=12); s(f,"p7")
if __name__=="__main__":
    import sys; render(sys.argv[1]); print("rendered")
