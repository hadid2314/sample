# Original night-horror bed: low drone, heartbeat that speeds up, booms on cuts, risers, a dead silence near the end. No samples.
import math, random, struct, wave, sys
R=24000; D=float(sys.argv[2]); cuts=[float(x) for x in sys.argv[3:]]; N=int(R*D); a=[0.0]*N; random.seed(3)
def add(t0,dur,f):
    s=int(t0*R)
    for i in range(int(dur*R)):
        if 0<=s+i<N: a[s+i]+=f(i/R)
hush=cuts[12]-.6
for f0,g in ((41.2,.16),(43.6,.10),(82.4,.05),(123.5,.025)):
    add(0,hush,lambda t,f0=f0,g=g: g*math.sin(2*math.pi*f0*t)*(.75+.25*math.sin(t*.9+f0))*min(1,t/1.5)*min(1,(hush-t)/.15))
t=.4
while t<cuts[13]:
    bpm=56 if t<cuts[3] else 72 if t<cuts[4] else 96 if t<cuts[6] else 132 if t<cuts[8] else 84 if t<cuts[11] else 110 if t<cuts[12] else 50
    for off,g in ((0,.6),(.17,.4)): add(t+off,.2,lambda x,g=g: g*math.sin(2*math.pi*(62-80*x)*x)*math.exp(-x*22))
    t+=60/bpm
def boom(c,g=1):
    add(c,1.4,lambda x: g*(.6*math.sin(2*math.pi*(52-14*x)*x)*math.exp(-x*3.2)+.18*random.uniform(-1,1)*math.exp(-x*16)))
def rise(c,d=1.4):
    last=[0.0]
    def f(x):
        last[0]+=(random.uniform(-1,1)-last[0])*(.01+.3*(x/d)**2); return .45*last[0]*(x/d)**3+.07*math.sin(2*math.pi*(200+500*x/d)*x)*(x/d)**3
    add(c-d,d,f)
boom(.05,.8)
for i,c in enumerate(cuts[1:],1):
    if i in (4,5,6,8): rise(c); boom(c-.1)
    elif i==12: boom(c,.5)
    else: boom(c-.1,.45)
# flat high tone under "would you know it was me", stings when the words land
add(cuts[12],cuts[13]-cuts[12],lambda x: .035*math.sin(2*math.pi*1760*x)*min(1,x/1.0))
boom(cuts[4]+2.9,1.1); boom(cuts[5]+3.0,1.1); boom(cuts[13],1.0)
w=wave.open(sys.argv[1],'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R)
w.writeframes(b''.join(struct.pack('<h',int(max(-1,min(1,v))*32767)) for v in a)); w.close()
