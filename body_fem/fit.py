"""The lowest tones for the two numbers no source gives (extra air length of the holes, share of the fittings' weight at the ends), and for other readings of the photos and drawings."""
import sys; import numpy as np; from koto_fem import *
def row(name,mesh={},**k):
    r=solve({**P,**k},nev=26,nair=16,verbose=False,**mesh); s=[f'{f:.0f}'+('a' if a>.5 else '') for f,a in zip(r['f'][:15],r['air'])]; print(f'{name:40s}',' '.join(s),flush=True)
if __name__=='__main__':
    print('whole koto (Coaldrake 2020)  85a 100 157a 184 202 259 261 268 286 299 304 352 362 398 411 444 492')
    row('as it is')
    for d in (.032,.045): row(f'hole_delta {d}',hole_delta=d)
    for e in (0.,.4,.6): row(f'end_share {e}',end_share=e)
    row('bars half as high',brace_h=.0085); row('bars high, 3 cm',brace_h=.030); row('5 bars',braces=(.275,.581,.887,1.193,1.499))
    row('finer mesh',dict(hx=.025,ny=12,ncav=3,nsh=3))
