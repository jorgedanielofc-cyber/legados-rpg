# maldicoes.txt -> roleta/maldicoes.json
import json,sys,os
F=os.path.dirname(os.path.abspath(__file__))+'/'; R=sys.argv[1]
Q={'1':'Uma pessoa','2':'Duas pessoas','T':'O grupo todo'};U={'C':'Uma cena','D':'Um dia','S':'Até o fim da sessão'}
TP={'Grupo':'Companheiros','Mesa':'Jogador','Mundo':'Mundo em volta'}
o=[];l=''
for x in open(F+'maldicoes.txt'):
    x=x.strip()
    if not x or x[0]=='#': continue
    if x[0]=='@': l=x[1:]; continue
    n,t,q,u,d,k=x.split('|'); o.append(dict(c='mald',n='Maldição '+n,l=l,g=TP.get(t,t),d=d,f=[['Cai em',Q[q]],['Dura',U[u]]],x=[['Como quebrar',k]]))
ns=[a['n'] for a in o]; assert len(ns)==len(set(ns)),'maldição repetida'
json.dump(o,open(R+'roleta/maldicoes.json','w'),ensure_ascii=False,separators=(',',':'))
