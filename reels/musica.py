# Música original por síntesis: base con aire de cumbia a 100 pulsos por minuto. Sin muestras de terceros.
import sys,json,wave,numpy as np
SR=48000;m=json.load(open(sys.argv[1]));seed=int(sys.argv[3]);rng=np.random.default_rng(seed)
T=m['total'];N=int(T*SR);L=np.zeros(N+SR);R=np.zeros(N+SR);B=.6
def add(x,t,g=1,p=0):
    i=int(t*SR)
    if i<0 or i>=N:return
    x=x[:len(L)-i];L[i:i+len(x)]+=x*g*np.sqrt((1-p)/2)*1.414;R[i:i+len(x)]+=x*g*np.sqrt((1+p)/2)*1.414
tt=lambda d:np.arange(int(d*SR))/SR
hz=lambda n:440*2**((n-69)/12)
def hp(x,a=.86):
    y=np.diff(x,prepend=0);return np.diff(y,prepend=0)*a
def kick():
    t=tt(.3);return np.sin(2*np.pi*(48*t+62*(1-np.exp(-t*32))/32*2))*np.exp(-t*13)
def scr(d):
    t=tt(d);return hp(rng.normal(size=len(t)))*np.exp(-t*22/d*.12)*np.minimum(1,t*400)*(.55+.45*np.sign(np.sin(2*np.pi*95*t)))
def conga(f):
    t=tt(.22);return np.sin(2*np.pi*(f*t+f*.02*(1-np.exp(-t*50))))*np.exp(-t*20)+.1*rng.normal(size=len(t))*np.exp(-t*160)
def bass(n,d):
    t=tt(d);f=hz(n);x=np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)+.12*np.sin(6*np.pi*f*t);return np.tanh(x*1.2)*np.exp(-t*3)*np.minimum(1,t*300)*np.minimum(1,(d-t)*60)
def mar(n,d=.6):
    t=tt(d);f=hz(n);return (np.sin(2*np.pi*f*t)*np.exp(-t*7)+.3*np.sin(2*np.pi*f*3.93*t)*np.exp(-t*22)+.1*np.sin(2*np.pi*f*9.2*t)*np.exp(-t*50))*np.minimum(1,t*900)
prog=[[(0,'m'),(5,'m'),(7,'M'),(0,'m')],[(0,'M'),(7,'M'),(9,'m'),(5,'M')],[(9,'m'),(5,'M'),(0,'M'),(7,'M')]][seed%3]
root=57+[0,-2,3,1,-4,2,0,-1][seed-1];ch={'m':(0,3,7),'M':(0,4,7)}
mel=[[rng.integers(0,3),rng.integers(0,2)] for _ in range(8)]
end=m['endAt'];bar=0
while bar*4*B<T:
    t0=bar*4*B;r,q=prog[bar%4];n=root+r;n-=12 if r>6 else 0
    intro=bar==0
    for b in range(4):
        t=t0+b*B
        if not intro or b%2==0:add(kick(),t,.62 if b%2==0 else .34)
        add(scr(.16),t,.075,.3);add(scr(.07),t+B/2,.055,.3);add(scr(.07),t+B*.75,.05,.3)
        add(conga(205),t+B/2,.2,-.35)
        if b%2:add(conga(280),t+B*.75,.17,-.35)
        for k,i in enumerate(ch[q]):add(mar(n+12+i,.35),t+B/2,.105,-.15+.15*k)
    if not intro:
        for b,i,d in((0,0,.8),(2,ch[q][2],.5),(3,ch[q][1],.5)):add(bass(n-24+i,d),t0+b*B,.42)
    if bar%2==1 or bar>3:
        for j,(a,o) in enumerate(mel[(bar%2)*4:(bar%2)*4+4]):
            if (j+bar)%4!=2:add(mar(n+24+ch[q][a]-12*o,.7),t0+j*B+(B/2 if j%2 else 0),.16,.25)
    bar+=1
for k,t in m['cues']:
    if k=='whoosh':
        x=tt(.34);y=np.convolve(rng.normal(size=len(x)),np.ones(9)/9,'same');add(y*np.sin(np.pi*x/.34)**2,t-.14,.2)
    if k=='pop':
        x=tt(.09);add(np.sin(2*np.pi*(420*x+3800*x*x))*np.exp(-x*42),t,.3)
    if k=='tap':
        x=tt(.05);add(np.sin(2*np.pi*1500*x)*np.exp(-x*130)+.4*rng.normal(size=len(x))*np.exp(-x*260),t,.42)
    if k=='ding':
        for i,f in enumerate((1318.5,1976)):x=tt(.5);add(np.sin(2*np.pi*f*x)*np.exp(-x*9),t+i*.08,.13)
S=np.stack([L,R],1)[:N];d=int(.012*SR)
f=np.minimum(1,(np.arange(N)[::-1])/(1.1*SR))[:,None];S=np.tanh(S*f*1.25);S*=.84/np.abs(S).max()
w=wave.open(sys.argv[2],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((S*32767).astype('<i2').tobytes());w.close()
