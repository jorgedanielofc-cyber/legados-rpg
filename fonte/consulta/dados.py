"""Junta os livros em uma lista só para a Consulta, com cada habilidade e poder de classe em separado."""
import json,sys
R=sys.argv[1]; c=json.load(open(R+'campanha/dados.json')); e=json.load(open(R+'escudo/dados.json')); o=[]
def p(**k): o.append({a:b for a,b in k.items() if b})
for x in e:
    if x['c'] in('regra','pericia'): p(c=x['c'],n=x['n'],l=x.get('l'),g=x.get('g'),f=x.get('f'),d=x.get('d'),x=x.get('x'))
for x in c:
    k=x['c']
    if k in('cond','magia','talento','deus'): p(c=k,n=x['n'],l=x.get('l'),g=x.get('g'),f=x.get('f'),d=x.get('d'),x=x.get('x'),i=x.get('i'))
    elif k in('equip','pistola'): p(c='equip',n=x['n'],l=x.get('l'),g=x.get('g'),f=(x.get('f')or[])+([['Classe',x['cl']]] if x.get('cl') else []),d=x.get('d'),x=x.get('x'))
    elif k=='raca': p(c=k,n=x['n'],l=x.get('l'),g=x.get('g'),f=x.get('f'),d=x.get('d'),x=[[h['n'],h['d']] for h in x.get('h',[])]+[y for y in x.get('x',[]) if y[0]!='Habilidades'])
    elif k=='origem': p(c=k,n=x['n'],l=x.get('l'),f=[['Perícias',' & '.join(x['pe']) if isinstance(x.get('pe'),list) else x.get('pe')],['Itens',x.get('ti')]],d=x.get('d'),x=[[x['h']['n'],x['h']['d']]] if x.get('h') else None)
    elif k=='classe':
        nv={}
        for t in x['tb']:
            for n in str(t[1]).split(' & '): nv.setdefault(n.strip(),t[0])
        p(c=k,n=x['n'],l=x.get('l'),g=x.get('g'),f=x['f']+[['PV',f"{x['pv'][0]} no nível 1, +{x['pv'][1]} por nível"],['PM',f"{x['pm'][0]} no nível 1, +{x['pm'][1]} por nível"],['Armas',x.get('ar')],['Armaduras',x.get('ad')],['Kit',x.get('ki')]],d=x.get('d'),
          h=[h['n'] for h in x['fe']],o=[h['n'] for h in x['po']])
        for t,l in(('Habilidade',x['fe']),('Poder',x['po']),('Poder da criatura',x.get('cr',[]))):
            for h in l: p(c='poder',n=h['n'],l=x.get('l'),g=x['n'],f=[['Classe',x['n']],['Tipo',t],['Nível',str(nv[h['n']]) if t=='Habilidade' and h['n'] in nv else None]],d=h['d'])
for x in o:
    if 'f' in x: x['f']=[a for a in x['f'] if a[1]]
json.dump(o,open(R+'consulta/dados.json','w'),ensure_ascii=False,separators=(',',':'))
