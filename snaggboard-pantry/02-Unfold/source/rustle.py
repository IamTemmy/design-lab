import numpy as np
from scipy import signal
from scipy.io import wavfile
rate=44100
rng=np.random.default_rng(778)
for opening,duration in [(True,1.08),(False,.86)]:
 n=round(rate*duration)
 time=np.arange(n)/rate
 u=time/duration
 def band(y,a,b):
  return signal.sosfilt(signal.butter(2,[a,b],fs=rate,btype='bandpass',output='sos'),y)
 def bell(c,w):
  return np.exp(-((u-c)/w)**2)
 # Bursts as folds buckle or spring out. Opening ends with a wider sheet flutter.
 if opening:
  env=.36*bell(.08,.052)+.77*bell(.23,.086)+.44*bell(.37,.045)+bell(.49,.08)+.73*bell(.68,.07)+.39*bell(.83,.08)
  rub=bell(.3,.2)*.46+bell(.71,.18)+.44*bell(.905,.045)
 else:
  env=.46*bell(.12,.07)+.8*bell(.31,.08)+.67*bell(.47,.06)+bell(.62,.1)+.76*bell(.8,.062)+.3*bell(.91,.032)
  rub=bell(.22,.18)+.6*bell(.53,.24)+.28*bell(.8,.1)
 y=np.zeros(n)
 for k in range(645):
  j=rng.integers(0,n)
  if rng.random()>env[j]+.045:continue
  # Each little snap excites a different set of damped paper resonances.
  size=rng.random()**3
  length=.001+size*.009
  t=time[:min(n-j,int(rate*length*5))]
  freq=rng.uniform(1400,5200)*(1-.62*size)
  pulse=band(rng.normal(size=len(t)),freq*.42,freq*2.8)
  pulse+=.24*np.sin(2*np.pi*freq*t)*np.exp(-t/length*2)
  y[j:j+len(t)]+=pulse*np.exp(-t/length)*(1-np.exp(-t/.00013))*(.16+.84*size)*rng.uniform(.1,1.1)*(.15+.82*env[j])
 x=rng.normal(size=n)
 coarse=np.interp(time,np.arange(0,1.2,.006),rng.uniform(.2,1.3,len(np.arange(0,1.2,.006))))
 y+=coarse*(rub*(.84*band(x,160,1100)+.18*band(x,800,3800))+env*.12*band(x,1200,7200))
 y+=.76*band(y,390,2200)
 y=np.tanh(1.4*y)*np.minimum(1,u*45)*np.minimum(1,(1-u)*16)
 wavfile.write('../dist/'+('open' if opening else 'crumple')+'.wav',rate,(y*18400).astype('int16'))
 print(np.max(abs(y)),np.mean(y*y)**.5)
