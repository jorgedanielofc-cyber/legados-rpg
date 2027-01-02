"""Monta o Criador e a Campanha a partir das partes desta pasta."""
import os
F=os.path.dirname(os.path.abspath(__file__))+'/'; R=F+'../'
L=lambda n:open(F+n).read()
JS=['elementos','j1','j2','n1','n2','n3','recorte','icones','j3','j5','j6','kl1','kl2','kl3','j9','legado']
# ===== o Gerador de Nomes: a página, e o mesmo sorteio no Criador e na Forja =====
import json as _j,unicodedata as _u
_sa=lambda s:''.join(c for c in _u.normalize('NFD',s) if not _u.combining(c)).lower()
_ex=sorted({_sa(x['n'].split(',')[0]) for x in _j.load(open(R+'mapa/dados.json'))['P']}|{_sa(x['n'].split(',')[0]) for x in _j.load(open(R+'criador/dados.json')) if x['c']=='deus'})
NOMES=L('nomes/nomes.js').replace('/*EXISTE*/[]',_j.dumps(_ex,ensure_ascii=False,separators=(',',':')))
os.makedirs(R+'nomes',exist_ok=True); open(R+'nomes/index.html','w').write(L('nomes/pagina.html').replace('/*NOMES*/',NOMES))
_f=open(R+'forja/index.html').read(); _a=_f.index('/*NOMES*/')+9; _b=_f.index('/*FIMNOMES*/'); open(R+'forja/index.html','w').write(_f[:_a]+NOMES+_f[_b:])

def faz(k,js,css,antes=''):
    s=L(k+'-cabeca.html')+'<style>\n'+css+'</style>\n<style id="cel">\n'+L('cel.css')+'</style>\n<style id="cssf">\n'+L('folha.css')+'</style>\n'+L(k+'-corpo.html')+antes+'<script>\n'+NOMES+''.join(L(x+'.js') for x in js).replace('/*CEU*/',CEU if 'ceu' in js else '')+'</script>\n'+L(k+'-fim.html')
    open(R+k+'/index.html','w').write(s.rstrip('\n')+'\n')
faz('criador',JS+['j4'],L('ficha.css')+L('novo.css')+L('kl.css'))
# o céu da Campanha usa as contas do próprio Calendário
_c=open(R+'calendario/index.html').read(); CEU=_c[_c.index('/* ---------- conferência'):_c.index('const dataTx=')]
faz('campanha',JS+['j7','j8','j10','ceu','carroca','presentes','j4'],L('ficha.css')+L('novo.css')+L('kl.css')+L('camp.css'),'<script>window.CAMP=1</script>\n')

# ===== o Gerador de Tesouros usa os mesmos desenhos e as mesmas melhorias da ficha =====
n3=L('n3.js'); ml=n3[n3.index('const PRML'):n3.index('const mls=')]
t=L('tesouro/pagina.html').replace('/*PARTES*/',L('icones.js')+ml+L('tesouro/textos.js')+L('tesouro/corpo.js'))
open(R+'tesouro/index.html','w').write(t)

# ===== o Ateliê de Tokens usa os desenhos dos ícones como emblemas =====
ic=L('icones.js'); ic=ic[:ic.index('/* cor de cada')]+ic[ic.index('const lista='):ic.index('/* o que a pessoa criou')]
t=L('tokens/pagina.html').replace('/*PARTES*/',ic+L('tokens/bordas.js')+L('tokens/corpo.js'))
os.makedirs(R+'tokens',exist_ok=True); open(R+'tokens/index.html','w').write(t)

# ===== a Consulta junta os livros dos outros =====
import subprocess,sys
subprocess.run([sys.executable,F+'consulta/dados.py',R],check=True)
subprocess.run([sys.executable,F+'roleta/maldicoes.py',R],check=True)

_q=open(R+'consulta/index.html').read(); _a=_q.index('/*ELS*/')+7; _b=_q.index('/*FIMELS*/'); open(R+'consulta/index.html','w').write(_q[:_a]+L('elementos.js')+_q[_b:])

# ===== em todas as páginas: o modo escuro, com a mesma escolha para o site inteiro =====
import re
CEDO='<!--tema--><script>try{if(localStorage.getItem("legados-tema")==="escuro")document.documentElement.classList.add("escuro")}catch{}</script><style>.tema{flex:none;display:grid;place-items:center;width:44px;height:44px;min-height:44px;margin:0;padding:0;border:1.5px solid color-mix(in srgb,currentColor 48%%,transparent);border-radius:8px;background:none;color:inherit;cursor:pointer}.tema:hover{background:color-mix(in srgb,currentColor 16%%,transparent)}.inicio~.tema~h1{margin-right:auto}@media print{.tema{display:none!important}}</style>%s<!--/tema-->'
BOTAO='<!--bt--><button class="tema" type="button" aria-label="Modo escuro" title="Modo claro ou escuro"><svg viewBox="0 0 24 24" width="23" height="23" aria-hidden="true"><path d="M20 14.300A8.300 8.300 0 0 1 9.700 4 8.300 8.300 0 1 0 20 14.300Z" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linejoin="round"/></svg></button><script>(()=>{const b=document.currentScript.previousElementSibling,r=document.documentElement,p=()=>b.setAttribute("aria-pressed",String(r.classList.contains("escuro")));p();b.onclick=()=>{const e=r.classList.toggle("escuro");p();try{localStorage.setItem("legados-tema",e?"escuro":"claro")}catch{}};addEventListener("storage",e=>{if(e.key==="legados-tema"){r.classList.toggle("escuro",e.newValue==="escuro");p()}})})()</script><!--/bt-->'
for k in ['','criador/','campanha/','roleta/','painel/','forja/','escudo/','estrada/','mapa/','calendario/','tesouro/','tokens/','consulta/','nomes/']:
    a=R+k+'index.html'; s=open(a).read(); s=re.sub('<!--(tema|bt)-->.*?<!--/\\1-->','',s,flags=re.S)
    css=F+'escuro/'+(k[:-1] or 'inicio')+'.css'; css='<style>\n'+open(css).read()+'</style>' if os.path.exists(css) else ''
    s=s.replace('</head>',CEDO%css+'</head>',1)
    if k: i=s.index('</a>',s.index('<a class="inicio"'))+4
    else: i=s.index('<div class="capa">')+len('<div class="capa">')
    s=s[:i]+BOTAO+s[i:]; open(a,'w').write(s)
