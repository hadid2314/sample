# Soft original cartoon bed: plucked bass and bell arpeggio, a whoosh at each scene change. No samples.
import math, random, struct, wave, sys
R=24000; D=float(sys.argv[2]); cuts=[float(x) for x in sys.argv[3:]][1:]; N=int(R*D); a=[0.0]*N; random.seed(7)
def add(t0,dur,f):
    s=int(t0*R)
    for i in range(int(dur*R)):
        if 0<=s+i<N: a[s+i]+=f(i/R)
roots=[50,46,43,45]; hz=lambda m:440*2**((m-69)/12); b=0; t=0.0
while t<D:
    r=roots[(b//8)%4]
    if b%2==0: add(t,.45,lambda x,f=hz(r-12): .22*math.sin(2*math.pi*f*x)*math.exp(-x*7))
    n=hz(r+12+[0,7,12,15,12,7,10,7][b%8]); add(t,.35,lambda x,f=n: .07*(math.sin(2*math.pi*f*x)+.3*math.sin(4*math.pi*f*x))*math.exp(-x*9))
    t+=.3; b+=1
for c in cuts:
    last=[0.0]
    def sw(x,last=last):
        last[0]+=(random.uniform(-1,1)-last[0])*(.05+.5*x/.3); return .3*last[0]*math.sin(math.pi*x/.32)
    add(c-.35,.32,sw); add(c-.2,.25,lambda x: .18*math.sin(2*math.pi*(300+900*x)*x)*math.exp(-x*12))
w=wave.open(sys.argv[1],'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R)
w.writeframes(b''.join(struct.pack('<h',int(max(-1,min(1,v))*32767)) for v in a)); w.close()
