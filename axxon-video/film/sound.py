# Original score: low drone, heartbeats, risers and impacts on each cut. No samples.
import math, random, struct, wave, sys
R=44100; D=22.0; N=int(R*D); a=[0.0]*N; random.seed(7)
def add(t0,dur,f):
    s=int(t0*R)
    for i in range(int(dur*R)):
        if 0<=s+i<N: a[s+i]+=f(i/R)
for n in (55,82.4,110): add(0,D,lambda t,n=n: .045*math.sin(2*math.pi*n*t)*min(1,t/1.5)*min(1,(D-t)/1.5))
k=0.0
while k<15:
    for off,g in ((.07,.6),(.26,.38)):
        add(k+off,.22,lambda t,g=g: g*math.sin(2*math.pi*(70-90*t)*t)*math.exp(-t*20))
    k+=.92
for c in (3.4,7.2,10.8,15,18.4):
    last=[0.0]
    def rise(t,last=last):
        last[0]+=(random.uniform(-1,1)-last[0])*(.02+.25*t/.7); return .5*last[0]*(t/.7)**3
    add(c-.7,.7,rise)
    add(c,1.2,lambda t: .65*math.sin(2*math.pi*(60-18*t)*t)*math.exp(-t*4)+.12*random.uniform(-1,1)*math.exp(-t*18))
for i,n in enumerate((440,554.4,659.3,880)): add(15.3+i*.28,3,lambda t,n=n: .07*math.sin(2*math.pi*n*t)*math.exp(-t*1.6))
for n in (220,277.2,329.6,440): add(18.4,3.6,lambda t,n=n: .075*math.sin(2*math.pi*n*t)*min(1,t/.1)*math.exp(-t*.7))
p=max(map(abs,a))
w=wave.open(sys.argv[1],'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R)
w.writeframes(b''.join(struct.pack('<h',int(v/p*.89*32767)) for v in a)); w.close()
