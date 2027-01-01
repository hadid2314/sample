# Original score: bouncy plucks for the funny part, drone and racing heart for the scare, bounce again to finish.
# args: out dur then each line's start; lines 3..(n-5) count as the scary stretch. No samples.
import math, random, struct, wave, sys
R=24000; D=float(sys.argv[2]); c=[float(x) for x in sys.argv[3:]]; N=int(R*D); a=[0.0]*N; random.seed(5)
def add(t0,dur,f):
    s=int(t0*R)
    for i in range(int(dur*R)):
        if 0<=s+i<N: a[s+i]+=f(i/R)
hz=lambda m:440*2**((m-69)/12)
def pluck(t,m,g=.12,d=.3): add(t,d,lambda x,f=hz(m): g*(math.sin(2*math.pi*f*x)+.35*math.sin(6*math.pi*f*x))*math.exp(-x*12))
def boom(t,g=.8): add(t,1.4,lambda x: g*(math.sin(2*math.pi*(55-15*x)*x)*math.exp(-x*3.2)+.3*random.uniform(-1,1)*math.exp(-x*18)))
def drone(t0,t1):
    for f in (41.2,43.6,87.3): add(t0,t1-t0,lambda x,f=f,L=t1-t0: .14*math.sin(2*math.pi*f*x)*min(1,x/.6)*min(1,(L-x)/.2))
def beat(t0,t1,bpm):
    t=t0
    while t<t1:
        for off,k in ((0,1),(.17,.65)): add(t+off,.2,lambda x,k=k: .55*k*math.sin(2*math.pi*(62-80*x)*x)*math.exp(-x*22))
        t+=60/bpm
def bounce(t0,t1):
    t=t0;b=0
    while t<t1:
        pluck(t,[36,43,38,43][b%4],.2,.35); pluck(t+.25,[60,64,67,64,62,65,69,65][b%8],.08); t+=.5;b+=1
s0=c[3]; s1=c[max(4,len(c)-6)]
boom(.05,.7); drone(0,c[1]); beat(.3,c[1]-.2,90); bounce(c[1],s0-.1)
boom(s0); drone(s0,s1); beat(s0,s1-.2,140); bounce(s1,D-.3)
for t in c[1:]: add(t-.18,.2,lambda x: .1*random.uniform(-1,1)*math.sin(math.pi*x/.2))
w=wave.open(sys.argv[1],'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R)
w.writeframes(b''.join(struct.pack('<h',int(max(-1,min(1,v))*32767)) for v in a)); w.close()
