"""Tira dos dados do Escudo só o que o Gerador de Tesouros usa."""
import json,os
R=os.path.dirname(os.path.abspath(__file__))+'/../../'
d=json.load(open(R+'escudo/dados.json')); c=json.load(open(R+'criador/dados.json')); r=[]
for x in d:
    if x['c']=='equip' and x['g']!='Serviço': r.append({'c':'equip','n':x['n'],'g':x['g'],**({'g2':x['g2']} if 'g2' in x else {}),'l':x['l'],'pr':x.get('pr',0),'f':x['f'],'d':x['d']})
    elif x['c']=='regra' and x.get('g')=='Material especial': r.append({'c':'mat','n':x['n'],'d':x['d']})
    elif x['c']=='deus': r.append({'c':'deus','n':x['n']})
    elif x['c']=='lugar': r.append({'c':'lugar','n':x['n'].split(',')[0]})
    elif x['c']=='magia': r.append({'c':'magia','n':x['n']})
r+=[{'c':'equip','n':x['n'],'g':'Arma de pistoleiro','l':x['l'],'pr':x['pr'],'f':x['f'],'d':x['d']} for x in c if x['c']=='pistola']
json.dump(r,open(R+'tesouro/dados.json','w'),ensure_ascii=False,separators=(',',':')); print(len(r))
