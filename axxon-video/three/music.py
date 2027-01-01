# Original score: bouncy comedy plucks, then drone + racing heartbeat for the scare, then gentle and bright. No samples.
import math, random, struct, wave, sys
R=24000; D=float(sys.argv[2]); c=[float(x) for x in sys.argv[3:]]; N=int(R*D); a=[0.0]*N; random.seed(5)
def add(t0,dur,f):
    s=int(t0*R)
    for i in range(int(dur*R)):
        if 0<=s+i<N: a[s+i]+=f(i/R)
hz=lambda m:440*2**((m-69)/12)
def pluck(t,m,g=.12,d=.3): add(t,d,lambda x,f=hz(m): g*(math.sin(2*math.pi*f*x)+.35*math.sin(6*math.pi*f*x))*math.exp(-x*12))
def boom(t,g=.7): add(t,1.4,lambda x: g*(math.sin(2*math.pi*(55-15*x)*x)*math.exp(-x*3.2)+.3*random.uniform(-1,1)*math.exp(-x*18)))
def drone(t0,t1,g=.13):
    for f in (41.2,43.6,87.3): add(t0,t1-t0,lambda x,f=f,L=t1-t0: g*math.sin(2*math.pi*f*x)*min(1,x/.6)*min(1,(L-x)/.2))
def beat(t0,t1,bpm,g=.55):
    t=t0
    while t<t1:
        for off,k in ((0,1),(.17,.65)): add(t+off,.2,lambda x,k=k: g*k*math.sin(2*math.pi*(62-80*x)*x)*math.exp(-x*22))
        t+=60/bpm
drone(0,c[1]-.2); beat(.4,c[1]-.4,70); boom(c[0]+2.6,.9)
def bounce(t0,t1):
    t=t0;b=0
    while t<t1:
        pluck(t,[36,43,38,43][b%4],.2,.35); pluck(t+.25,[60,64,67,64,62,65,69,65][b%8],.08); t+=.5;b+=1
bounce(c[1],c[7]-.1)
drone(c[7],c[9]); beat(c[7]+.5,c[8],80); boom(c[7]+3.5,.4)
add(c[8],1.5,lambda x: .25*math.sin(2*math.pi*(300+500*x)*x)*(x/1.5)**3)
boom(c[8]+1.5,1.0)
drone(c[9],c[11],.16); beat(c[9],c[11]-.2,150,.65); boom(c[9]); add(c[9],c[11]-c[9],lambda x,L=c[11]-c[9]: .03*math.sin(2*math.pi*(880+8*math.sin(x*30))*x)*min(1,x)*min(1,(L-x)/.3))
bounce(c[11],D-.3)
for i in range(1,len(c)):
    add(c[i]-.18,.2,lambda x: .1*random.uniform(-1,1)*math.sin(math.pi*x/.2))
w=wave.open(sys.argv[1],'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R)
w.writeframes(b''.join(struct.pack('<h',int(max(-1,min(1,v))*32767)) for v in a)); w.close()
