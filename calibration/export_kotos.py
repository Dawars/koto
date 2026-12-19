"""Turn the fits into docs/kotos.json for the chooser."""
from fit_each import *
LABEL = {'ref':('First video: Rhone Valley Rogues','Koto tunings 101'),'y44s0GHRFks':('Leo Konno, “Ryu”','concert performance'),'TMJA-cwsvxU':('鹿野竜靖, “Gaku”','concert performance'),'pmtP5S43JW0':('T. Miwa, “Sakura”',''),'tfJVnklPTHw':('T. Miwa, “Kaze ni Kike”',''),'qSYQPFxqDBw':('Temi Ohira, “Sakura Sakura”',''),'qOGoKR64xtA':('Kazushi Okimasa, “To Zanarkand”',''),'nQH4jZq6FTc':('Yoshiaki Okawa, “Tenkyu”',''),
 'Juq8Wq57ALQ':('TASCAM studio session','good microphones'),'QFbX-8CKY3Y':('Tuning helper, hirajoshi','clean single notes'),'wAU3iHjaMIY':('Tuning helper, low string 1','clean single notes'),'1PNl_ePC3bY':('Kyoiku Geijutsu-sha tuning lesson',''),'AmljZH7OrZg':('Hitori Koto, beginner Sakura',''),'uOuk1SsvWug':('Kotorika tuning video','')}
LINKED = ['y44s0GHRFks','TMJA-cwsvxU','pmtP5S43JW0','tfJVnklPTHw','qSYQPFxqDBw','qOGoKR64xtA','nQH4jZq6FTc']
if __name__ == '__main__':
    E = json.load(open('fit_each.json')); r3 = lambda p: {k: float(f'{v:.3g}') for k, v in p.items()}
    out = [dict(id='shared', group='Standard', label='Average of four kotos', params=r3(SHARED), room=.55, tone=None, about='Fitted to four recordings at once and tested on three others.')]
    A = json.load(open('notes.json'))
    for k in LINKED+[q for q in LABEL if q not in LINKED]:
        if k not in E: continue
        d = first_video() if k == 'ref' else prep([k]); c, res = compare(d, *simulate(E[k]['params']), detail=True); v = res[k]; weak = E[k]['notes'] < 12
        out.append(dict(id=k, group='Your links' if k in LINKED else 'Other videos', label=LABEL[k][0]+(' (rough)' if weak else ''), params=r3(E[k]['params']), room=float(v[3]), tone=[round(float(v[4][1]), 2), round(float(v[4][2]), 2)], about=f"Fitted to {E[k]['notes']} clean notes from youtube.com/watch?v={'hLRsKmGXdaA' if k == 'ref' else k}. Includes that recording's room level and microphone tone."+(' Few clean notes, so this one is rough.' if weak else ''))); print(k, E[k]['notes'], out[-1]['room'], out[-1]['tone'])
    json.dump(out, open('../docs/kotos.json', 'w'), ensure_ascii=False, indent=1); print(len(out), 'kotos')
