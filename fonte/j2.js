/* ===== contas ===== */
/* o que muda número fixo na ficha; o resto das habilidades aparece como texto */
const faixas=(n,...l)=>l.filter(x=>n>=x).length;
const semPesada=(c,n)=>c.arm?.t!=='pesada'&&c.m('def',1+faixas(c.p.niv,10,20),n);
const BON={
 'Reservatório Arcano':(c,n)=>c.m('pm',4,n),'Bruto e Organizado':(c,n)=>c.m('carga',4,n),'Versatilidade':(c,n)=>c.m('pp',2,n),'Pequeno e Ágil':(c,n)=>c.m('desl',4,n),
 'Casca de Madeira':semPesada,'Armadura de Escamas':semPesada,'Couraça de Escamas':semPesada,'Casco Reforçado':semPesada,'Couro Espesso':semPesada,'Armadura Viva':(c,n)=>c.m('def',2+faixas(c.p.niv,10,20),n),
 'Raptor':(c,n)=>c.m('desl',2,n),'Chifrudo':(c,n)=>c.m('def',1,n),
 'Força da Terra':(c,n)=>{c.m('carga',2,n);c.m('pv',8,n)},'Vigilância Solitária':(c,n)=>c.m('pas',5,n),'Renome':(c,n)=>c.m('din',1000,n),'Covardia do Sobrevivente':(c,n)=>c.m('desl',4,n),
 'Acervo de Conhecimento':(c,n)=>c.m('pp',6,n),'Cargueiro Implacável':(c,n)=>{c.m('carga',4,n);c.m('vest',1,n)},'Logística Impecável':(c,n)=>c.m('carga',Math.max(c.a.int,c.a.men),n),
 'Tecido de Éter':(c,n)=>!c.arm&&c.conj&&c.m('def',c.a[c.conj],n),'Vigor Olímpico':(c,n)=>c.m('desl',2,n),'Vitalidade Absoluta':(c,n)=>c.m('pv',2*c.p.niv,n),'Adaptação Defensiva':(c,n)=>c.arm&&c.m('def',/Todas/.test(c.cl?.ad||'')?2:1,n),
 'Reserva de Mana':(c,n)=>c.m('pm',3+faixas(c.p.niv,5,10,15,20),n),'Cabeça no Lugar':(c,n)=>c.m('san',5,n),'Iniciação Mágica':(c,n)=>c.m('mag',2,n),
 'Agraciada pela Mana':(c,n)=>c.m('lim',1,n),'Base de Granito':(c,n)=>{c.m('def',2,n);c.m('desl',-4,n)},'Muralha Humana':(c,n)=>c.m('pv',20,n),'Voto de Silêncio':(c,n)=>c.m('dt',3,n),
 'Passo do Patrulheiro':(c,n)=>c.m('desl',4,n),'Sentidos Incomparáveis':(c,n)=>c.m('pas',5,n),'Adaptabilidade Arcana':(c,n)=>c.m('lim',1,n),'Inserção Mágica':(c,n)=>{c.m('pm',4,n);c.m('mag',2,n)},'Bênção':(c,n)=>c.m('pv',15,n),'Caçada do Juramento':(c,n)=>c.m('desl',4,n),
 'Guarda Alta':(c,n)=>c.m('def',2,n),'Senso de Combate':(c,n)=>c.m('desl',4,n),'Costume da Armadura':(c,n)=>c.m('def',1,n),'Velocista':(c,n)=>c.m('desl',4,n),
 'Estilo Defensivo':(c,n)=>c.m('def',1,n),'Aprendizado':(c,n)=>c.m('mag',1,n),'Complexidade':(c,n)=>c.m('dt',1,n),'Ligeireza':(c,n)=>c.m('desl',4,n),'Olhos Profanos':(c,n)=>c.m('pas',4,n),
 'Compartimento de Carga':(c,n)=>c.m('carga',6,n),'Pernas Hidráulicas':(c,n)=>c.m('desl',4,n),'Placas Blindadas':(c,n)=>c.m('def',2,n),'Reator Secundário':(c,n)=>c.m('pm',Math.max(1,Math.floor(c.p.niv/2)),n),'Núcleo de Pistão (Força)':(c,n)=>c.m('carga',4,n),'Núcleo Giroscópico (Agilidade)':(c,n)=>c.m('desl',2,n),
 'Vigília':(c,n,x)=>c.m('pas',x.de.includes('Inquisidor')?0:10,n),'Lince':(c,n)=>c.m('pas',5,n),'Pele de Gárgula':(c,n)=>c.m('def',2,n),'Escudo Retrátil':(c,n)=>c.m('def',2,n),'Doutrina do Protetor':(c,n)=>c.esc&&c.m('def',2,n),'Formação de Falange':(c,n)=>c.esc&&c.m('def',1,n),'Figurino Impecável':(c,n)=>c.vst>1&&c.m('def',1,n),
 'Ponta dos Pés':(c,n)=>c.m('desl',2,n),'Frevo':(c,n)=>c.m('desl',2,n),'Massa do Behemoth':(c,n)=>c.m('pv',2*c.p.niv,n)};
const BPER={'Olhos Independentes':['Percepção',2],'Covardia do Sobrevivente':['Furtividade',2],'Fascínio Inato':['Sedução',2],'Fisicalidade Liberta':['Acrobacia',2],'Olhar Examinador':['Investigação',2],'Processador Tático':['Iniciativa',5],'Percepção Acelerada':['Iniciativa',5],'Vigília':['Iniciativa',5]};
const VEST={'Capa de Seda-Sombra':{Furtividade:2},'Bandana Colorida':{'Apresentação':2},'Bandana Criminosa':{'Intimidação':2},'Capa Leve':{Acrobacia:2},'Capa Pesada':{Atletismo:2},'Capuz Simbólico':{Empenho:2},'Luvas Silenciosas':{Ladinagem:2},'Máscara Misteriosa':{'Persuasão':2},'Máscara Ritualística':{'Intuição':2},'Óculos Periféricos':{'Percepção':2},'Veste de Circo':{Acrobacia:1,'Persuasão':1,'Apresentação':1}};
const DEFNUA={'Defesa sem Armadura':a=>12+a.vig+a.agi,'Defesa Desarmada':a=>12+a.vig+Math.max(a.for,a.agi),'Corpo Monstruoso':a=>12+a.vig+Math.max(a.for,a.agi)};
/* textos das criações da mesa: pega sozinho os bônus fixos escritos do jeito dos livros */
/* uma versão da mesa feita a partir do livro continua contando como a do livro onde o texto não mudou */
const bn=o=>o?.base||o?.n||'';
const mudou=(o,x)=>{if(o.l!=='CASA')return false;const b=o.base&&L0.find(y=>y.c===o.c&&y.n===o.base);return!b||![...(b.h?.map?b.h:[]),...(b.fe||[]),...(b.po||[])].some(y=>y.n===x.n&&y.d===x.d)};
const RXCASA=[[/\+(\d+) PV m[áa]xim/i,'pv'],[/\+(\d+) PM m[áa]xim/i,'pm'],[/deslocamento base aumenta em \+(\d+)/i,'desl'],[/\+(\d+) (?:permanente )?na defesa|defesa aumenta em \+(\d+)/i,'def'],[/\+(\d+) espaços/i,'carga'],[/Limite de PM aumenta em \+(\d+)/i,'lim'],[/DT Geral aumenta em \+(\d+)/i,'dt'],[/\+(\d+) Pontos de Perícia/i,'pp'],[/\+(\d+) (?:em|na) (?:sua )?Percepção Passiva/i,'pas'],[/\+(\d+) de Sanidade/i,'san'],[/Percepção Passiva aumenta em \+(\d+)/i,'pas'],[/(?:aprende) (uma) magia/i,'mag'],[/resistência numérica (\d+) (?:a |contra )?(?:todos os )?danos? físicos?/i,'rn']];

/* escolhas que a raça, a classe e a origem pedem */
const EL4=['Flamejante','Gélido','Ácido','Elétrico'];
const daHab=(cl,n)=>opcoes(cl.fe.find(f=>f.n===n)?.d||'');
const conta1=(cl,i,niv)=>N(cl.tb[niv-1]?.[1+i],0,0);
const CHOC={
 Bruxo:(c,n)=>[{k:'presente',t:'Presentes do Patrono',q:faixas(n,2,5,8,11,14,17,20),l:daHab(c,'Presente do Patrono')}],
 'Caçador':(c,n)=>[{k:'inimigo',t:'Inimigo Favorito',q:vezesTab(c,n),l:daHab(c,'Inimigo Favorito')}],
 Feiticeiro:(c,n)=>[{k:'ascensao',t:'Ascensão, tipo de dano',q:1+faixas(n,10,20),l:EL4.map(x=>({n:x,d:'Resistência natural a esse dano e +1d ao causar dano desse tipo, uma vez por turno.'}))}],
 Guerreiro:(c,n)=>[{k:'estilo',t:'Estilos de Combate',q:vezesTab(c,n),l:daHab(c,'Estilo de Combate')}],
 Paladino:(c)=>[{k:'juramento',t:'Juramento',q:1,l:daHab(c,'Juramento')}],
 Pistoleiro:(c,n)=>[{k:'pistola',t:'Armas de pistoleiro conhecidas',q:conta1(c,1,n),l:todos('pistola').map(x=>({n:x.n,d:`Dano: ${x.f[0][1]}. ${x.d}`}))}],
 Astromante:(c,n)=>[{k:'constelacao',t:'Constelações',q:conta1(c,2,n),l:c.fe.filter(f=>/^(O|A) /.test(f.n))}],
 Cartomante:(c,n)=>[{k:'arcano',t:'Arcanos Maiores',q:conta1(c,2,n),l:c.fe.filter(f=>/^(0|[IVX]+) – /.test(f.n))}],
 Ciborgue:(c,n)=>[{k:'nucleo',t:'Núcleo',q:1,l:daHab(c,'Núcleo').filter(o=>o.n.startsWith('Núcleo'))},{k:'implante',t:'Implantes iniciais',q:2,l:c.po.filter(x=>x.d.startsWith('Implante')),po:1}],
 'Dançarino':(c)=>[{k:'danca',t:'Estilo de dança',q:1,l:daHab(c,'Estilo')}],
 Espiritualista:(c,n)=>[{k:'yokai',t:'Yokais',q:conta1(c,2,n),l:c.fe.filter(f=>/\((Cabeça|Braços|Pernas|Tronco)\)$/.test(f.n))}],
 Penitente:(c,n)=>[{k:'eixo',t:'Eixos',q:conta1(c,1,n),l:eixos(c)}],
};
const vezesTab=(c,n)=>c.tb.slice(0,n).filter(t=>/\+1/.test(t[t.length-1])).length;
function eixos(c){const t=c.fe.find(f=>f.n==='Balança da Alma')?.d||'',r=[];for(const l of t.split('\n')){const m=l.match(/^→ (\p{L}+[–-]\p{L}+)\.?\s*(.*)$/u);if(m)r.push({n:m[1],d:m[2]});else if(l.startsWith('➤')&&r.length)r[r.length-1].d+=(r[r.length-1].d?'\n':'')+l}return r}
const PECADOS=['Orgulho','Inveja','Ira','Luxúria','Preguiça','Gula','Ganância'];
const doTexto=(d)=>[...d.matchAll(/(\p{Lu}\p{L}+) \(([^)]+)\)/gu)].map(m=>({n:m[1],d:m[2][0].toUpperCase()+m[2].slice(1)+'.'}));
function escolhasRaca(r){
 if(!r)return[];const o=[],kits=todos('equip').filter(x=>x.g==='Kit').map(x=>({n:x.n,d:x.d}));
 const H=n=>r.h.find(x=>x.n.startsWith(n))?.d||'';
 if(/à escolha/.test(r.f.find(f=>f[0]==='Idiomas')?.[1]||''))o.push({k:'idioma',t:'Idioma à escolha',q:1,l:IDIOMAS.filter(n=>!dado(r,'Idiomas').includes(n)).map(n=>({n,d:''}))});
 const rb=bn(r);if(rb==='Triácicos')o.push({k:'linhagem',t:'Linhagem Antiga',q:1,l:doTexto(H('Linhagem'))});
 if(rb==='Ursarios')o.push({k:'pelagem',t:'Pelagem',q:1,l:doTexto(H('Pelagem'))});
 if(rb==='Demônios')o.push({k:'pecado',t:'Pecado de origem',q:1,l:PECADOS.map(n=>({n,d:''}))});
 if(rb==='Humanos')o.push({k:'kits',t:'Treino em kits, Adaptação Cultural',q:2,l:kits});
 for(const x of r.h)if(/elemento|tipo de dano|herança/i.test(x.n+x.d)&&/[Ee]scolh/.test(x.d)&&!o.some(y=>y.k==='elemento')&&/Flamejante/.test(x.d)){const l=['Flamejante','Gélido','Ácido','Elétrico','Trovejante','Radiante','Necrótico','Psíquico','Místico','Venenoso'].filter(e=>x.d.includes(e));if(l.length>1)o.push({k:'elemento',t:x.n,q:1,l:l.map(n=>({n,d:''}))})}
 if(rb==='Autômatos'){const x=r.h.find(x=>/[Kk]it/.test(x.d)&&/escolh/i.test(x.d));if(x)o.push({k:'kits',t:x.n+', treino em kit',q:/dois|2/.test(x.d)?2:1,l:kits})}
 return o.map(x=>({...x,k:'r:'+r.n+':'+x.k,de:r.n}))}
let IDIOMAS=['Comum'];
/* poderes e talentos que pedem uma escolha na hora de pegar. MAISOP soma vagas a uma escolha que a classe já tem */
const MAISOP={Batalhador:['Guerreiro','estilo'],'Segundo Estilo':['Dançarino','danca'],'Núcleo Híbrido':['Ciborgue','nucleo']};
const TMAG=['Flamejante','Gélido','Ácido','Elétrico','Trovejante','Radiante','Necrótico','Psíquico','Místico','Venenoso'];
const diz=(l,f)=>l.map(n=>({n,d:f(n)})),texPo=(k,n)=>L0.find(x=>x.c==='classe'&&x.n===k)?.po.find(x=>x.n===n)?.d||'',
 minhas=(p,f,d)=>p.mg.map(n=>acha('magia',n)).filter(o=>o&&f(o)).map(o=>({n:o.n,d})),
 eixoPe=(p,i)=>{const k=L0.find(x=>x.c==='classe'&&x.n==='Penitente'),t=k?eixos(k):[],m=p.op['c:Penitente:eixo']||[];return t.filter(x=>!m.some(Boolean)||m.includes(x.n)).map(x=>({n:x.n.split(/[–-]/)[i],d:(x.d.split('\n').find(l=>l.startsWith(i?'➤ Virtude':'➤ Pecado'))||'').replace(/^➤ \S+ /,'')}))};
const POE={
 'Defesa de Aço':()=>['tipos de dano',2,diz(TMAG,n=>`Em Fúria, você tem resistência natural a dano ${n}.`)],
 'Novo Arsenal':()=>['flechas novas',3,[...texPo('Caçador','Novo Arsenal').matchAll(/^→ (Flecha [^.\n]+)\. ([^\n]+)/gm)].map(m=>({n:m[1],d:m[2]}))],
 'Adaptação':()=>['características',3,opcoes(texPo('Druida','Adaptação'))],
 'Aptidão Elemental':()=>['tipo de dano',1,diz(EL4,n=>`Resistência natural a dano ${n} e +1d na primeira vez, em cada turno, que causar esse dano.`)],
 'Afinidade Planar':()=>['tipo de dano',1,diz(['Flamejante','Gélido','Elétrico','Ácido','Radiante','Necrótico'],n=>`Suas invocações têm resistência natural a dano ${n}.`)],
 'Montaria Exótica':()=>['criatura',1,opcoes(texPo('Cavaleiro','Montaria Exótica'))],
 'Especialização Elemental':()=>['elemento',1,diz(['Fogo','Água','Terra','Ar','Luz','Trevas'],n=>`Suas magias que aplicam acúmulos de ${n} causam +1d de dano.`)],
 'Runa Mestra':()=>['runa',1,[...(L0.find(x=>x.c==='classe'&&x.n==='Escultor')?.fe||[]).map(f=>f.d).join('\n').matchAll(/^➤ (\p{L}+ \([^)]+\)): Passivo: (.*?) Quebra:/gmu)].map(m=>({n:m[1],d:'Passivo permanente: '+m[2]}))],
 'Pecado Capital':p=>['Pecado',1,eixoPe(p,0)],
 'Virtude Cardinal':p=>['Virtude',1,eixoPe(p,1)],
 'Divisão Arcana':p=>['magias',2,minhas(p,o=>/^uma criatura/i.test(dado(o,'Alvo ou área')),'Pode atingir um alvo a mais dentro do alcance.')],
 'Magia de Assinatura':p=>['magia',1,minhas(p,o=>dado(o,'Ação')==='●●','Uma vez por cena, custa só ● e menos 1 PM.')],
 'Ressonância Destrutiva':()=>['tipo de dano',1,diz(TMAG,n=>`Uma vez por turno, o dano ${n} que você causa aumenta em +1d.`)],
 'Vigor Especial':()=>['tipo de dano',1,diz(TMAG,n=>`Resistência natural a dano ${n}.`)],
 'Espírito Inquebrantável':()=>['teste resistido',1,diz(['Atletismo','Reflexo','Fortitude','Lucidez','Vontade','Presença'],n=>`Vantagem em testes resistidos de ${n}.`)],
 'Canalização Perfeita':p=>['magias',2,minhas(p,()=>true,'Recebe um Adicional Comum à sua escolha, sem gastar PM.')],
 'Magia Favorita':p=>['magia',1,minhas(p,o=>!/●●●|↩/.test(dado(o,'Ação')),'Uma vez por turno, o custo de ação cai em uma categoria.')],
 'Faz-Tudo':()=>['kits',2,todos('equip').filter(x=>x.g==='Kit').map(x=>({n:x.n,d:x.d}))],
 Poliglota:()=>['idiomas',3,diz(IDIOMAS.filter(n=>n!=='Comum'),()=>'')],
};
const nomeCod=cod=>cod.split(':').slice(1).join(':');
function escolhasPoder(p,c,l){const q={};for(const v of vagas(p)){const cod=naVaga(p,v);if(cod&&!cod.startsWith('h:')){const n=nomeCod(cod);q[n]=(q[n]||0)+1}}
 for(const n in q){const m=MAISOP[n];if(m){const e=l.find(x=>x.k.endsWith(':'+m[1])&&x.k.startsWith('c:'));if(e)e.q+=q[n];else{const k=L0.find(x=>x.c==='classe'&&x.n===m[0]),b=k&&CHOC[m[0]](k,1).find(x=>x.k===m[1]);if(b)l.push({...b,k:'pw:'+n,q:q[n],de:n})}continue}
  if(!POE[n])continue;const[t,x,o]=POE[n](p),tq=Math.min(x*q[n],o.length);if(tq)l.push({k:'pw:'+n,t:`${n}, ${t}`,q:tq,l:o,de:n})}}
function escolhas(p){
 const c=acha('classe',p.classe),r=acha('raca',p.raca),o=acha('origem',p.origem),l=[...escolhasRaca(r)];
 if(c)l.push(...(CHOC[bn(c)]?.(c,p.niv)||[]).filter(x=>x.q>0).map(x=>({...x,k:'c:'+c.n+':'+x.k,de:c.n})));escolhasPoder(p,c,l);
 const irr=vagas(p).filter(v=>/:Irradiação$/.test(naVaga(p,v))).length;if(irr)l.push({k:'c:irradiacao',t:'Irradiação, resultados',q:2*irr,fx:1,de:'Irradiação',l:opcoes(L0.find(x=>x.n==='Feiticeiro')?.po.find(x=>x.n==='Irradiação')?.d||'').map(x=>({n:'Deturpação '+x.n,d:x.d}))});
 const poP=(k,n)=>opcoes(L0.find(x=>x.c==='classe'&&x.n===k)?.po.find(x=>x.n===n)?.d||'');if(vagas(p).some(v=>/:Herança Desperta$/.test(naVaga(p,v))))l.push({k:'c:heranca',t:'Herança Desperta, origem do sangue',q:1,de:'Herança Desperta',l:poP('Feiticeiro','Herança Desperta')});if(vagas(p).some(v=>/:Engenharia Adaptativa$/.test(naVaga(p,v))))l.push({k:'c:adaptativa',t:'Engenharia Adaptativa, modificação do Autômato',q:1,de:'Engenharia Adaptativa',l:poP('Engenheiro','Engenharia Adaptativa')});
 if(o&&/\(conforme|a sua escolha/.test(o.ti||''))l.push({k:'o:'+o.n+':oficio',t:/conforme/.test(o.ti)?'Kit de Artesão da sua guilda':'Especialidade do Kit de Artesão',q:1,livre:/conforme/.test(o.ti)?'Alquimia, Ferraria, Culinária…':'Costura, Carpintaria, Joalheria…',de:o.n});
 return l}

/* vagas de poder e de talento */
const NOLIVRE='+',deusC=n=>n.split(',')[0],deus1=p=>deusC(p.deus),talDe=n=>todos('talento').filter(x=>x.g==='Divino'&&x.u===deusC(n)),deTal=p=>talDe(p.deus);
/* Pontos de Devoção: a divindade do personagem e as outras com quem ele tem pontos. 3 e 6 pontos liberam talento */
const devocoes=p=>[...(p.deus?[{d:p.deus,n:p.pd,m:true}]:[]),...(p.dv||[])],vagaDv=(x,i)=>x.m?'div'+i:`dv${i}:${deusC(x.d)}`;
function vagas(p){
 const v=[],r=bn(acha('raca',p.raca)),c=acha('classe',p.classe);
 if(r==='Humanos')v.push({k:'humano',t:'Talento Inato',s:'geral'});if(r==='Esqueletos')v.push({k:'esqueleto',t:'Corpo Reanimado',s:'geral'});if(r==='Orcs'&&/Todas/i.test(p.tc.ar??c?.ar??''))v.push({k:'orc',t:'Talento Primal',s:'geral'});
 for(const n of NPOD)if(n<=p.niv)v.push({k:String(n),t:'Nível '+n,s:'classe'});
 for(const x of devocoes(p))if(x.n>=3&&talDe(x.d).length)for(const i of x.n>=6?[1,2]:[1])v.push({k:vagaDv(x,i),t:`${x.m?'':deusC(x.d)+', '}${i*3} PD`,s:'divino',u:deusC(x.d)});
 p.ex.forEach((x,i)=>v.push({k:'x'+i,t:'Extra',s:'livre',i}));return v}
const naVaga=(p,v)=>v.s==='livre'?(p.ex[v.i]===NOLIVRE?'':p.ex[v.i]):p.po[v.k]||'';
function poder(p,cod){if(!cod)return null;const[t,...r]=cod.split(':'),n=r.join(':');
 if(t==='h'){const x=p.hb.find(y=>y.id===n);return x?{n:x.n,d:x.d||'',de:'Poder próprio',hid:x.id,b:x.b,sb:true}:null}
 if(t==='t'){const x=acha('talento',n);return x?{n,d:x.d,de:x.g==='Divino'?'Talento de '+x.u:'Talento Geral',casa:x.l==='CASA'}:null}
 const c=acha('classe',t),x=c?.po.find(y=>y.n===n);return x?{n,d:x.d,de:'Poder de '+c.n,casa:mudou(c,x)}:null}
const usados=p=>new Set([...vagas(p).map(v=>naVaga(p,v)),...escolhas(p).filter(e=>e.po).flatMap(e=>(p.op[e.k]||[]).map(n=>p.classe+':'+n))].filter(Boolean));
const repete=x=>/(?:escolher|adquirir) (?:este|esta) (?:poder|talento|habilidade) (?:novamente|mais de uma vez|uma segunda vez|até)|adquiri-lo novamente/.test(x.d);

/* tudo o que o personagem tem, já com o que a pessoa editou */
const chEd=(de,n)=>de+'|'+n;
function comEd(p,x){const k=x.hid?'hb:'+x.hid:chEd(x.de,x.n),e=x.hid?null:p.ed[k];return{...x,k,n0:x.n,d0:x.d,n:e?.n||x.n,d:e?.d??x.d,b:x.hid?x.b:e?.b,sb:x.hid?true:!!e?.sb,off:!!e?.off,mex:!!e}}
function tenho(p){
 const l=[],r=acha('raca',p.raca),c=acha('classe',p.classe),o=acha('origem',p.origem),es=escolhas(p),vs=vagas(p),pos=new Set;
 for(const x of r?.h||[])l.push({n:x.n,d:x.d,de:r.n,g:'raca',casa:mudou(r,x)});
 if(o)l.push({n:o.h.n,d:o.h.d,de:o.n,g:'origem',casa:o.l==='CASA'&&!(o.base&&acha('origem',o.base)?.h.n===o.h.n)});
 if(c){const esc=new Set(es.filter(e=>e.l&&!e.po).flatMap(e=>e.l.map(x=>x.n)));c.fe.filter(f=>!esc.has(f.n)).forEach((f,i)=>{if(i<2||p.niv>=2)l.push({n:f.n,d:f.d,de:c.n,g:'classe',casa:mudou(c,f)})})}
 for(const v of vs){const cod=naVaga(p,v),x=poder(p,cod);if(x){l.push({...x,g:'poder',v:v.t});if(x.hid)pos.add(x.hid)}}
 for(const e of es)for(const n of(p.op[e.k]||[]).filter(Boolean).slice(0,p.solto?99:e.q)){const x=e.l?.find(y=>y.n===n);l.push({n,d:x?.d||'',de:e.t,g:'escolha',casa:!!e.fx})}
 for(const x of p.hb)if(!pos.has(x.id))l.push({n:x.n,d:x.d||'',de:x.x||'Habilidade própria',g:'propria',hid:x.id,b:x.b});
 return l.map(x=>comEd(p,x))}

/* itens: o do livro, com o que foi mudado nesta ficha */
const dado=(o,k)=>o?.f?.find(f=>f[0]===k)?.[1]||'';
const mochila=i=>/^Mochila/.test(i.n);
function doItem(i){const o=acha('equip',i.n)||acha('pistola',i.n),e=i.ed;if(!e)return o;const b=o||{c:'equip',n:i.n,g:'Item de aventura',l:'',f:[],d:''},t={'Preço':e.pr!=null&&din(e.pr)+' pratas','Espaço':e.es!=null&&(e.es==='0.5'?'I/II':+e.es?din(+e.es):'Não ocupa'),Dano:e.da!=null&&(e.da||'—'),RN:e.rn!=null&&String(e.rn)},f=b.f.filter(x=>!t[x[0]]);for(const k in t)if(t[k])f.push([k,t[k]]);if(b.g==='Armadura ou escudo'&&contaMl(i,'Ajustada')){const k=f.findIndex(x=>x[0]==='Força necessária'),z=f.findIndex(x=>x[0]==='Desvantagem');if(+f[k]?.[1]>0)f[k]=[f[k][0],+f[k][1]>1?String(f[k][1]-1):'Nenhuma'];if(z>=0)f[z]=[f[z][0],'Não']}return{...b,g:e.g||b.g,pr:e.pr??b.pr??0,f,d:defesaNoTexto(e.d??b.d,e.am),am:e.am,ed:e}}
const defesaNoTexto=(d,A)=>!A?d:d.replace(/(→ Defesa: )[^\n]*/,(_,a)=>a+(A.esc!=null?`${sin(A.esc)} na defesa do portador.`:`${A.b}${A.agi?' + valor de Agilidade'+((A.mx??99)<99?` (Máximo: ${sin(A.mx)})`:''):''}.`));
const nomeItem=i=>i.ed?.n||(mochila(i)?`Mochila (+${Math.min(8,i.q)})`:i.n);
const espaco=(i,o)=>(o?.g==='Armadura ou escudo'&&armadura(o)?.esc!=null?contaMl(i,'Reforçada'):0)+espaco0(i,o),espaco0=(i,o)=>mochila(i)&&i.ed?.es==null?0:i.ed?.es!=null?+i.ed.es||0:({'I/II':.5}[dado(o,'Espaço')]??(N(dado(o,'Espaço'),0,0)));
const custo=i=>{const pr=doItem(i)?.pr??0,ml=mls(i).reduce((s,x)=>s+(x.pr||0),0);if(i.g)return ml+(mochila(i)?40*(i.q-1):0);return ml+pr*i.q};
function armadura(o){if(o?.g!=='Armadura ou escudo')return null;const rn=N(dado(o,'RN')),fn=N(dado(o,'Força necessária'),-9),A=o.am;if(A)return A.esc!=null?{esc:A.esc,rn,fn}:{b:A.b??10,agi:!!A.agi,mx:A.mx??99,t:A.agi?((A.mx??99)<99?'média':'leve'):'pesada',rn,fn};
 const m=o.d.match(/Defesa: (\+)?(\d+)( \+ valor de Agilidade)?/);if(!m)return null;return m[1]?{esc:+m[2],rn,fn}:{b:+m[2],agi:!!m[3],mx:/Máximo: \+3/.test(o.d)?3:99,t:m[3]?(/Máximo/.test(o.d)?'média':'leve'):'pesada',rn,fn}}
/* magia com o que foi mudado nesta ficha */
function magiaDe(p,n){const o=acha('magia',n)||{c:'magia',n,g:'',f:[],d:'',x:[]},e=p.ed['magia|'+n];if(!e)return{...o,n0:n};const ad=o.x?.find(x=>x[0]==='Adicionais');return{...o,n0:n,mex:true,n:e.n||n,d:e.d??o.d,f:e.f||o.f,x:e.x!=null?[...(e.x?[['Adicionais',e.x]]:[]),...(o.x||[]).filter(x=>x!==ad)]:o.x||[]}}

/* contas escritas: aceita número, nível, atributos, + − × ÷ e parênteses, sem executar código */
function valor(t,V){
 const s=limpa(String(t??'')).replace(/[−–]/g,'-').replace(/÷/g,'/').replace(/×/g,'*').replace(/,/g,'.'),k=s.match(/\d+(?:\.\d+)?|[a-z]+|[-+*/()]/g)||[];let i=0;
 const at=()=>{const x=k[i++];if(x==='-')return-at();if(x==='+')return at();if(x==='('){const v=ex();if(k[i]===')')i++;return v}if(x==null)return 0;return/^\d/.test(x)?+x:V[x]??0},
 te=()=>{let v=at();while(i<k.length&&['*','/','x'].includes(k[i])){const o=k[i++],b=at();v=o==='/'?b?v/b:0:v*b}return v},ex=()=>{let v=te();while(k[i]==='+'||k[i]==='-')v=k[i++]==='+'?v+te():v-te();return v};
 const v=ex();return Number.isFinite(v)?Math.max(-9999,Math.min(99999,Math.floor(v))):0}
const vars=(p,a)=>{const V={nivel:p.niv,dtp:Math.ceil(p.niv/2)};if(a)for(const[k,n]of AT)V[k]=V[limpa(n)]=a[k];return V};
const CHV=['pv','pm','lim','dt','def','rn','desl','pas','carga','san','pp','mag','vest','din','atq','dano'];

const perOrigem=(p,o)=>!o?[]:o.pe.length?o.pe:p.opl.filter(Boolean);
const perK=(p,n)=>p.px.find(x=>x.n===n)?.k||(n.startsWith('Ofício')?'int':PER[n])||'int';
function calculaB(p){
 const cl=acha('classe',p.classe),r=acha('raca',p.raca),o=acha('origem',p.origem),tds=tenho(p),tem=tds.filter(x=>!x.off),fora=tds.filter(x=>x.off),nm=new Set(tem.map(x=>x.n0)),L={};
 const m=(k,n,t)=>{if(n)(L[k]??=[]).push([t,n])},soma=k=>(L[k]||[]).reduce((s,x)=>s+x[1],0),usa=(n,g)=>tem.some(x=>x.n0===n&&!x.sb&&(!g||g(x)));
 const its=p.it.map(i=>({i,o:doItem(i)})),uso=its.filter(x=>x.i.u);
 const ef=[...tem.flatMap(x=>(x.b||[]).map(b=>[b[0],b[1],x.n])),...uso.flatMap(x=>(x.i.ed?.b||[]).map(b=>[b[0],b[1],nomeItem(x.i)])),...uso.flatMap(x=>mls(x.i).flatMap(y=>(y.b||[]).map(b=>[b[0],b[1],`${y.n}, ${nomeItem(x.i)}`,y.n==='Articulada'?armadura(x.o)?.fn??-9:-9]))),...p.bn.filter(x=>x.on).map(x=>[x.k,x.v,x.n])];
 const a={},al={},V0=vars(p);
 for(const[k]of AT){const l=[['Distribuído',p.at[k]??0]];if(p.mais.includes(k))l.push(['Bônus da criação',1]);for(const n of NAT)if(p.niv>=n&&p.sobe[n]?.includes(k))l.push(['Nível '+n,1]);if(k==='men'&&usa('Clareza Mental'))l.push(['Clareza Mental',1]);if(k==='agi'&&usa('Velocista'))l.push(['Velocista',1]);for(const e of ef)if(e[0]==='a_'+k){const v=valor(e[1],V0);if(v)l.push([e[2],v])}
  let s=l.reduce((x,y)=>x+y[1],0);const lm=p.solto||p.livre?s:Math.max(-4,Math.min(6,s));if(lm!==s)l.push([s>6?'Limite de +6':'Limite de −4',lm-s]);s=lm;if(p.fx['a_'+k]!=null){l.push(['Escrito à mão',p.fx['a_'+k]-s]);s=p.fx['a_'+k]}al[k]=l;a[k]=s}
 const V=vars(p,a),nuc=tem.find(x=>/^Núcleo .*\(/.test(x.n0))?.n0.match(/\((\p{L}+)\)/u)?.[1],cj=cl?.fe.find(f=>/^Conjura/.test(f.n));
 const conj=p.cb.conj||(cj?ATK[cj.d.match(/atributo (\p{L}+)/u)?.[1]]||null:cl?.conj||null);
 let ka=null;if(cl){const k=p.cb.dt?[p.cb.dt]:/Núcleo/.test(cl.dt)?[ATK[nuc]].filter(Boolean):cl.dt.split(' ou ').map(x=>ATK[x]).filter(Boolean);ka=k.sort((x,y)=>a[y]-a[x])[0]||null}
 const arms=uso.map(x=>({x,a:armadura(x.o)})).filter(x=>x.a),arv=arms.find(x=>x.a.b!=null),arm=arv?arv.a.mx<99&&contaMl(arv.x.i,'Delicada')?{...arv.a,mx:99}:arv.a:null,esc=arms.filter(x=>x.a.esc!=null);
 const vst=uso.filter(x=>x.o?.g==='Vestimenta'&&!/^(Veste Comum|Tatuagem)/.test(x.i.n)||armadura(x.o)?.b!=null).length,c={p,a,cl,conj,arm,esc:esc.length,vst,m,nm};
 if(cl){const b=[p.cb.pv0??cl.pv[0],p.cb.pv1??cl.pv[1],p.cb.pm0??cl.pm[0],p.cb.pm1??cl.pm[1]],vg=`${a.vig<0?'−':'+'} ${Math.abs(a.vig)} de Vigor`;m('pv',b[0]+a.vig,`Nível 1: ${b[0]} ${vg}`);if(p.niv>1)m('pv',(p.niv-1)*(b[1]+a.vig),`Níveis 2 a ${p.niv}: ${p.niv-1} × (${b[1]} ${vg})`);
  m('pm',b[2],'Nível 1');m('pm',(p.niv-1)*b[3],`Níveis 2 a ${p.niv}: ${p.niv-1} × ${b[3]}`);m('lim',cl.tb[p.niv-1][0],`Tabela de ${cl.n}, nível ${p.niv}`);
  m('dt',10,'Base');m('dt',Math.min(10,p.niv),'Nível, no máximo 10');if(ka)m('dt',a[ka],ATN[ka]);m('pp',10,'Todo personagem');m('pp',cl.pp,cl.n);
  const i=cl.ex.indexOf('Magias conhecidas');if(i>=0)m('mag',conta1(cl,i+1,p.niv),`Tabela de ${cl.n}`)}
 for(const n of[5,10,15,20])if(p.niv>=n)m('pp',10,'Nível '+n);m('pp',p.cap,'Capítulos concluídos');
 if(arm){m('def',arm.b,nomeItem(arv.x.i));if(arm.agi)m('def',Math.min(arm.mx,a.agi),arm.mx<99?`Agilidade, no máximo ${sin(arm.mx)}`:'Agilidade')}
 else{let b=['Defesa natural, 10 + Agilidade',10+a.agi];for(const k in DEFNUA)if(usa(k)){const v=DEFNUA[k](a);if(v>=b[1])b=[k,v]}m('def',b[1],b[0])}
 if(esc[0]){const e=esc.reduce((s,x)=>x.a.esc>s.a.esc?x:s);m('def',e.a.esc,nomeItem(e.x.i))}
 m('desl',N(p.tc.desl||dado(r,'Deslocamento'),10),r?r.n:'Padrão');m('san',20,'Todo personagem');m('vest',3,'Todo personagem');m('carga',8,'Base');m('carga',a.for,'Força');if(usa('Bolsa de Campanha'))m('carga',a.vig,'Vigor, Bolsa de Campanha');
 const moc=its.filter(x=>mochila(x.i)).sort((x,y)=>y.i.q-x.i.q)[0];if(moc)m('carga',Math.min(8,moc.i.q),'Mochila');
 m('din',(p.nd||p.niv)*250,p.nd&&p.nd!==p.niv?`Nível ${p.nd}, na criação × 250`:`Nível ${p.niv} × 250`);if(p.prx)m('din',p.prx,'Ganhos e gastos');if(arm?.rn)m('rn',arm.rn,nomeItem(arv.x.i));
 const deTexto=(t,n)=>{for(const[rx,k]of RXCASA){const z=t.match(rx);if(z&&!/enquanto|até o|se você|quando/i.test(t.slice(0,z.index+z[0].length).split(/[.\n]/).pop()))m(k,z[1]==='uma'?1:+(z[1]||z[2]),n)}};
 for(const x of tem){if(x.sb||x.hid)continue;if(!x.casa){if(Object.hasOwn(BON,x.n0))BON[x.n0](c,x.n,x)}else deTexto(x.d0,x.n)}
 for(const x of uso){if(x.i.ed?.sb)continue;if(x.o?.l==='CASA')deTexto(x.o.d,nomeItem(x.i));const n=x.i.n;if(n==='Botas Velozes')m('desl',2,nomeItem(x.i));if(n==='Veste Ártica'&&a.for<3)m('desl',-2,nomeItem(x.i));if(/^Tatuagem/.test(n))m('pm',1,nomeItem(x.i));if(n==='Veste de Couro'&&!arm?.rn)m('rn',1,nomeItem(x.i));if(n==='Veste Tecida em Mana')m('pm',1,nomeItem(x.i));if(n==='Colete Trançado'&&!['média','pesada'].includes(arm?.t))m('def',1,nomeItem(x.i));if(n==='Sobretudo Acolchoado')m('rn',2,nomeItem(x.i))}
 // perícias
 const ori=perOrigem(p,o),sun=bn(r)==='Sunflofis',nomes=[...new Set([...Object.keys(PER).filter(n=>n!=='Ofício'),...[...ori,...Object.keys(p.pe)].filter(n=>n.startsWith('Ofício (')),...(sun?['Ofício (Ferraria)']:[]),...p.px.map(x=>x.n)])].sort((x,y)=>x.localeCompare(y,'pt'));
 let gasto=p.tr.length;const per={};
 for(const n of nomes){const og=ori.includes(n)||n==='Ofício (Ferraria)'&&sun?2:0,cp=Math.min(5-og,p.pe[n]||0),t=og+cp;gasto+=cp;let k=p.ofa[n]||perK(p,n);if(k==='conj')k=conj||['int','men','car'].sort((x,y)=>a[y]-a[x])[0];
  const l=[[ATN[k],a[k]*(n==='Ofício (Ferraria)'&&sun?2:1)],[PAT[t],t*2]];
  for(const b in BPER)if(BPER[b][0]===n&&usa(b,x=>b!=='Vigília'||x.de.includes('Inquisidor')))l.push([b,BPER[b][1]]);
  for(const x of uso){const z=!x.i.ed?.sb&&VEST[x.i.n]?.[n];if(z&&!l.some(y=>y[0]===nomeItem(x.i)))l.push([nomeItem(x.i),z])}
  for(const e of ef)if(e[0]==='p_'+n||e[0]==='p_*'){const v=valor(e[1],V);if(v)l.push([e[2],v])}
  let v=l.reduce((s,x)=>s+x[1],0);const f=p.fx['p_'+n];if(f!=null){l.push(['Escrito à mão',f-v]);v=f}per[n]={og,t,k,l,v};L['p_'+n]=l}
 m('pas',10,'Base');m('pas',a.men,'Mente');m('pas',per['Percepção'].t*2,'Percepção, '+PAT[per['Percepção'].t]);
 for(const e of ef)if(CHV.includes(e[0])&&!(e[3]>a.for))m(e[0],valor(e[1],V),e[2]);
 const v={};for(const k of CHV){v[k]=soma(k);if(k==='pv'&&cl&&v.pv<1){m('pv',1-v.pv,'Mínimo de 1');v.pv=1}if(p.fx[k]!=null){(L[k]??=[]).push(['Escrito à mão',p.fx[k]-v[k]]);v[k]=p.fx[k]}}for(const[k]of AT)L['a_'+k]=al[k];
 const peso=its.reduce((s,x)=>s+espaco(x.i,x.o)*(mochila(x.i)?1:x.i.q)*(nm.has('Logística Impecável')&&['Poção','Elixir'].includes(x.o?.g)?0:1),0),gasta=p.it.reduce((s,i)=>s+custo(i),0);
 const cap=PATN.reduce((s,n,i)=>p.niv>=n?i:s,1);
 return{a,al,v,V,L,cl,r,o,tem,fora,nm,per,ori,gasto,cap,peso,gasta,saldo:v.din-gasta,arm,esc:esc.length,arv,uso,vst,conj,ka,rn:v.rn}}

/* treino com armas e armaduras, pelo texto da classe ou pelo que foi escrito na ficha */
const treinos=(p,c)=>({ar:p.tc.ar??c.cl?.ar??'',ad:p.tc.ad??c.cl?.ad??'',ki:p.tc.ki??c.cl?.ki??''});
function treinada(p,c,o,i){const t=treinos(p,c).ad,a=armadura(o);if(!a||!c.cl||i?.ed?.tr==='s'||o.l==='CASA')return true;if(i?.ed?.tr==='n')return false;if(['Adaptação Defensiva','Vontade da Guerra','Dança da Espada'].some(n=>c.nm.has(n))||/tod[ao]s/i.test(t))return true;
 if(a.b!=null)return a.t==='leve'?/Armadura/i.test(t):a.t==='média'?/Médias/i.test(t):/Pesadas/i.test(t);return /Escudos/i.test(t)||/Escudo Leve/i.test(t)&&/^Escudo Leve/.test(o.n)||limpa(t).includes(limpa(o.n))}
function treinoArma(p,c,o,i){const t=treinos(p,c).ar;if(!c.cl||!o||i?.ed?.tr==='s')return true;if(i?.ed?.tr==='n')return false;if(/todas as armas/i.test(t)||['Vontade da Guerra','Dança da Espada'].some(n=>c.nm.has(n))||c.nm.has('Talento Primal'))return true;if(o.c==='pistola'&&/Armas de Pistoleiro/i.test(t))return true;
 const n=limpa(o.n);if(p.tr.some(x=>limpa(x)===n)||limpa(t.replace(/\([^)]*\)/g,'')).split(/,|\be\b|&/).some(x=>x.trim()===n))return true;return !!o.s&&/Armas Simples/i.test(t)||o.g!=='Arma'&&o.c!=='pistola'||!acha('equip',o.n)&&o.c!=='pistola'||o.l==='CASA'}
const longe=o=>/Distância \(/.test(o.d)||/^(Arco|Besta)/.test(o.n)||o.c==='pistola';
const comMais=(d,n)=>!/^\d/.test(d)?d+(n&&d?` ${n<0?'−':'+'} ${Math.abs(n)}`:''):d.replace(/^([\dd +]+)/,s=>s.trim()+(n?` ${n<0?'−':'+'} ${Math.abs(n)}`:'')+' ').trim();
const multip=o=>+(o.d.match(/arma recebem? \+(\d)x no Dano Crítico/)?.[1]||0);
function ataques(p,c){if(c.forma)return ataquesF(c.forma);
 const l=[],at0=c.v.atq,da0=c.v.dano,faz=(x)=>{const e=x.e||{},per=e.pe||x.per,k=e.ak||x.k,P0=c.per[per],b=P0?P0.v-c.a[P0.k]+(c.a[k]??0):c.a[k]??0,da=e.da||x.d,tr=x.tr!==false,sa=x.sg??5;l.push({sa,sg:e.sg??sa,k:x.key,i:x.i,aq:x.aq,n:x.n,per,kk:k,mc:(e.mc||0)+(x.mmc||0),xc:(e.xc||0)+(x.xc||0),at:b+valor(e.at,c.V)+at0+(x.mat||0),d:comMais(da,(tr?c.a[k]??0:0)+valor(e.bd,c.V)+(da?da0+(x.mbd||0):0))+(da&&x.mda||''),tr,tx:x.tx||''})};
 for(const x of c.uso){const o=x.o;if(!o||!(o.g==='Arma'||o.c==='pistola'||dado(o,'Dano')&&dado(o,'Dano')!=='—'))continue;const lg=longe(o),fi=/Finesse/.test(o.d),k=lg?'agi':fi&&c.a.agi>c.a.for?'agi':'for';faz({n:nomeItem(x.i),e:x.i.ed,per:lg?'Pontaria':'Luta',k,d:dado(o,'Dano'),tr:treinoArma(p,c,o,x.i),i:x.i.id,mat:mls(x.i).reduce((s,y)=>s+valor(y.at,c.V),0),mbd:mls(x.i).reduce((s,y)=>s+valor(y.bd,c.V),0),mda:mls(x.i).map(y=>y.da?' + '+y.da:'').join(''),mmc:mls(x.i).reduce((s,y)=>s+(y.mc||0),0),xc:multip(o)+mls(x.i).reduce((s,y)=>s+(y.xc||0),0),sg:/consecutivos com esta arma é reduzida em 1/.test(o.d)?4:5})}
 const extra=(n,x)=>{const key='ataque|'+n,e=p.ed[key];if(!e?.off)faz({...x,n:e?.n||n,key,e})};
 for(const e of escolhas(p))if(e.k.endsWith(':pistola'))for(const n of(p.op[e.k]||[]).filter(Boolean).slice(0,e.q)){const o=acha('pistola',n);if(o&&!c.uso.some(x=>x.i.n===n))extra(n,{per:'Pontaria',k:'agi',d:dado(o,'Dano'),xc:multip(o)})}
 const b=bn(c.cl);if(b==='Pugilista'||b==='Monstruoso')extra(b==='Pugilista'?'Desarmado':'Garras e presas',{sg:0,per:'Luta',k:b==='Monstruoso'&&c.a.agi>c.a.for?'agi':'for',d:`${c.cl.tb[p.niv-1][2]} ${b==='Pugilista'?'Concussivo':'Cortante ou Perfurante'}`});
 for(const x of p.aq)faz({aq:x.id,n:x.n,per:x.pe,k:x.ak,d:x.da,e:{at:x.at,bd:x.bd,mc:x.mc,xc:x.xc,sg:x.sg},tx:x.d});
 return l}

/* requisito escrito no começo do poder */
function falta(p,c,x){
 const m=x.d.match(/^(?:Implante \([^)]*\)\. |[^.]{0,30}\. ){0,3}(?:Necessita|Requer) (?:de |do |possuir )?(.{3,140}?)\.(?: |$)/);if(!m)return'';const q=m[1];if(/^Rank|respirar|resistência natural|ataque básico/.test(q))return'';
 const nv=q.match(/nível (\d+)/);if(nv&&p.niv<+nv[1])return q;
 if(/Conjuração/.test(q))return c.conj?'':q;const tp=q.match(/criatura do tipo (\p{L}+)/u);if(tp)return !c.r||limpa(c.r.g).slice(0,5)===limpa(tp[1]).slice(0,5)?'':q;
 const kit=q.match(/^(?:um )?(Kit de [\p{L} ]+)/u);if(kit)return p.it.some(i=>i.n.startsWith(kit[1]))||(p.op[`r:${p.raca}:kits`]||[]).some(n=>n.startsWith(kit[1]))?'':q;
 const N0=[...c.nm],tem=n=>N0.some(y=>y===n||y.startsWith(n+':')||y.startsWith(n+' (')||y==='Yokai: '+n||y.startsWith('Yokai: '+n));
 const eixo=q.match(/^Eixo (.+)/);if(eixo)return tem(eixo[1])?'':q;const im=q.match(/implante de (Tronco|Cabeça|Braço|Pernas)/);if(im)return c.tem.some(y=>y.d0.startsWith(`Implante (${im[1]}`)&&y.n0!==x.n)?'':q;if(/implantes? de arma/.test(q)){const n=c.tem.filter(y=>/^Implante \(Braço/.test(y.d0)&&/arma implantada/.test(y.d0)&&(!/distância/.test(q)||/à distância|Distância/.test(y.d0))&&y.n0!==x.n).length;return n>=(/dois/.test(q)?2:1)?'':q}
 const f=/(duas )?habilidades? de (\p{Lu}[\p{L} ]+)/u.exec(q);if(f)return N0.filter(y=>y!==x.n&&(y.startsWith(f[2].trim()+':')||y.startsWith(f[2].trim()+' ')||y===f[2].trim())).length>=(f[1]?2:1)?'':q;
 const nomes=[...(c.cl?.fe||[]),...(c.cl?.po||[])].map(y=>y.n).concat(escolhas(p).flatMap(e=>(e.l||[]).map(y=>y.n))),ha=s=>nomes.some(n=>n===s||n.startsWith(s+' (')||n.startsWith(s+':')||n.startsWith('Yokai: '+s));
 if(ha(q))return tem(q)?'':q;const e=q.split(' e ').map(s=>s.trim());if(e.length>1&&e.every(ha))return e.every(tem)?'':q;
 const ok=q.split(/ ou |, /).map(s=>s.trim().replace(/^(?:o poder |de )/,'')).filter(ha);return ok.length?(ok.some(tem)?'':q):''}

/* ===== criaturas ===== */
const FIS=['Concussivo','Cortante','Perfurante'],MODELO={
 besta:{t:'Besta, animal do Druida ou companheiro',at:['for','agi','vig'],pts:6,tams:['Pequeno','Médio','Grande'],tip:'Bestial',cr:'Druida',h:[2,5,10,15,20]},
 familiar:{t:'Familiar do Bruxo',at:['for','agi','vig'],pts:6,tams:['Minúsculo'],tip:'Bestial',cr:'Druida',h:[2,5,10,15,20]},
 invoc:{t:'Invocação',at:['for','agi','vig','men'],pts:8,tams:['Minúsculo','Pequeno','Médio','Grande'],tip:'Elemental',cr:'Invocador',h:[2,5,10,15,20]},
 automato:{t:'Autômato do Engenheiro',fixo:{for:3,agi:1,vig:4,int:1,men:0,car:-2},tams:['Grande'],tip:'Artificial'},
 drone:{t:'Drone Autômato do Engenheiro',tams:['Pequeno'],tip:'Artificial'},
 torreta:{t:'Torreta de Campo do Engenheiro',fixo:{for:0,agi:4,vig:2,int:-3,men:0,car:-3},tams:['Pequeno'],tip:'Artificial'},
 corcel:{t:'Corcel do Cavaleiro',tams:['Grande'],tip:'Bestial'},
 morto:{t:'Morto-vivo reanimado',fixo:{for:2,agi:0,vig:2,int:-3,men:-2,car:-3},tams:['Pequeno','Médio','Grande'],tip:'Morta-Viva',dn:FIS,tx:["Natureza Morta: É imune a Envenenado, Doente, Sangramento, Exausto e Amedrontado e não precisa respirar, comer nem dormir. O dano Radiante contra ele aumenta em +1d.", "Característica Especial: Uma, definida pelo Mestre após a reanimação."]},
 abominacao:{t:'Abominação do Necromante',tams:['Grande'],tip:'Morta-Viva',dn:FIS,tx:["Pancada: ●. Se acertar, o alvo realiza um teste de Reflexo e, em caso de falha, fica Caído.", "Corpo Remendado: Recebe resistência numérica 3 contra danos físicos e duas Características Especiais, uma de cada corpo usado na costura."]},
 criado:{t:'Criado Pessoal do Aristocrata',tams:['Médio','Pequeno'],tip:'Simples',tx:["Serviço: Carrega até 100 moedas e um kit para você, sem que você precise de uma Algibeira.", "Mordomia: Seus descansos Ruins contam como Moderados.", "Assistência: Fora de combate, uma vez por cena, ele realiza a ação Ajudar em um teste seu de Atualidades, Diplomacia, Ofício ou Persuasão.", "Covarde: Ele nunca ataca. No início de um combate, afasta-se do perigo e só pode ser alvo de ataques se um inimigo terminar o deslocamento adjacente a ele."]},
 guarda:{t:'Guarda-Costas do Aristocrata',tams:['Médio','Grande','Pequeno'],tip:'Simples',dn:['Cortante','Concussivo'],tx:["Turno: Age no final do seu turno com ●● e possui sua própria ↩︎, que pode ser usada para cumprir uma Ordem.", "Limites: Não utiliza poderes, magias ou itens consumíveis. Seus testes resistidos usam o seu valor de Vigor."]},
 ursa:{t:'Grande Ursa do Astromante',tams:['Grande'],tip:'Celestial',dn:['Radiante'],tx:["Patada: ●. É o ataque básico dela.", "Guardiã: Inimigos adjacentes à Grande Ursa sofrem desvantagem em rolagens de ataque contra criaturas que não sejam ela."]},
 mula:{t:'Mula de Carga do Bolseiro',tams:['Grande'],tip:'Bestial',tx:["Carga: Leva até 20 espaços de itens.", "Viagem: Acompanha o ritmo do grupo a pé. Consome 1 unidade de comida por dia, ou nenhuma se o grupo marchar em ritmo Lento por áreas com pasto.", "Teimosa: Nunca entra em combate. No início de um combate, afasta-se do perigo; se sofrer dano, foge e só retorna ao fim da cena."]},
 elemental:{t:'Elemental Menor do Elementalista',tams:['Médio'],tip:'Elemental',dn:['Flamejante','Gélido','Ácido','Concussivo','Elétrico','Trovejante','Radiante','Necrótico'],tx:["Golpe Elemental: ●. Se acertar, aplica 1 acúmulo do elemento dele."]},
 guardiao:{t:'Guardião Rúnico do Escultor',tams:['Grande'],tip:'Artificial',dn:['Concussivo'],tx:["Punho de Pedra: ●. É o ataque básico dele.", "Corpo Rúnico: O Guardião recebe resistência numérica 3 contra danos físicos e o efeito passivo de uma Runa Menor sua à escolha, definida ao ser erguido."]},
 tinta:{t:'Espírito de Tinta do Pintor',tams:['Médio'],tip:'Artificial',dn:['Místico'],cor:['Vermelho','Azul','Amarelo'],tx:["Comando: Surge sob Retardo da Invocação, age no fim do seu turno e possui ●● por turno. Desfaz-se em uma poça de tinta ao chegar a 0 PV ou no fim da cena.", "Pincelada Viva: O Espírito conta como uma Pincelada da cor dele em um Círculo de 1 metro ao seu redor, que se move com ele e se mistura com as suas outras Pinceladas."]},
 livre:{t:'Criatura livre, tudo à mão',at:['for','agi','vig','int','men','car'],tams:['Minúsculo','Pequeno','Médio','Grande','Enorme','Colossal']}};
const TIPOCR=['Aberrante','Artificial','Bestial','Celestial','Dracônico','Elemental','Élfica','Gigante','Infernal','Morta-Viva','Silvestre','Simples'];
/* o que o elemento e a cor somam à criatura */
const NATEL={Flamejante:'Fogo: criaturas que o atacam corpo a corpo sofrem 2 de dano Flamejante.','Gélido':'Água: possui deslocamento de natação.','Ácido':'Terra: recebe resistência numérica 3 contra danos físicos.','Elétrico':'Ar: possui deslocamento de voo.',Radiante:'Luz: emite luz em Alcance Curto e enxerga criaturas Invisíveis.','Necrótico':'Trevas: enxerga na escuridão e recebe +2 em Furtividade.'};NATEL.Concussivo=NATEL['Ácido'];NATEL.Trovejante=NATEL['Elétrico'];
const CORTI={Vermelho:'Vermelho: o Golpe de Tinta causa +1d de dano.',Azul:'Azul: recebe +2 na Defesa e +2 × o seu nível em PV.',Amarelo:'Amarelo: seu deslocamento é de 14 metros, e o Golpe de Tinta deixa o alvo Deslumbrado até o fim do próximo turno dele.'};
const danoCr=x=>{const d=MODELO[x.t].dn;return d&&!d.includes(x.dt)?d[0]:x.dt||'Concussivo'},corCr=x=>MODELO[x.t].cor?(MODELO[x.t].cor.includes(x.cor)?x.cor:MODELO[x.t].cor[0]):'';
const fixasCr=x=>[...(MODELO[x.t].tx||[]),...(x.t==='elemental'?['Natureza, '+NATEL[danoCr(x)]]:[]),...(corCr(x)?['Cor, '+CORTI[corCr(x)]]:[])].map(l=>{const i=l.indexOf(': ');const d=l.slice(i+2);return{n:l.slice(0,i),d:d[0].toUpperCase()+d.slice(1)}});
const criaHb=t=>L0.find(o=>o.c==='classe'&&o.n===MODELO[t].cr)?.cr||[];
function criatura(p,c,x){
 const M=MODELO[x.t],a={for:0,agi:0,vig:0,int:0,men:0,car:0,...(M.fixo||{}),...x.a},n=p.niv,arc=c.per.Arcanismo.t*2,lu=c.per.Luta.t*2,po=c.per.Pontaria.t*2,tem=h=>x.hb.includes(h),nm=c.nm,r={a};
 let pv=10,def=10+a.agi,at=a.for,desl='10 metros',dano='';const ex=(c.L.desl||[]).slice(1).filter(y=>y[1]>0).reduce((s,y)=>s+y[1],0),dd=(q,d,k)=>`${q}d${d}${k?` ${k<0?'−':'+'} ${Math.abs(k)}`:''} ${danoCr(x)}`,ak=x.ak&&ATN[x.ak]?x.ak:a.agi>a.for?'agi':'for';
 if(x.t==='besta'||x.t==='familiar'){pv=8+2*n+c.a.men+6*a.vig+(tem('Vigor Selvagem')?10:0)+(nm.has('Ligação Animal')?20:0);if(x.t==='familiar')pv=Math.floor(pv/2);def=10+c.a.men+a.agi+(tem('Cascudo')?2:0);desl=`${12+ex+(tem('Veloz')?4:0)} metros, para dividir`;at=lu+(tem('Besta Mágica')?Math.max(c.a.men,a[ak]):a[ak]);dano=dd(1+faixas(n,6,12,18),ak==='for'?10:8,a[ak])}
 else if(x.t==='invoc'){pv=10+2*n+8*a.vig+(tem('Vigor Mágico')?12:0)-(tem('Vácuo de Mana')?10:0);def=10+arc+a.agi+(tem('Defensivo')?2:0)+(nm.has('Barreira Arcana')?2:0);desl=`${12+ex+(tem('Veloz')?8:0)} metros, para dividir`;const k=x.lg?(x.ak==='men'||!x.ak&&a.men>a.agi?'men':'agi'):ak;at=arc+a[k];dano=dd(1+faixas(n,5,10,15,20)+(tem('Atacante Poderoso')?1:0),x.lg?6:k==='for'?10:8,a[k])}
 else if(x.t==='automato'){pv=12+6*n+(nm.has('Energização')?10:0);def=14+arc+(nm.has('Energização')?2:0);at=lu+a.for;dano=dd(1,8,a.for);dano=''}
 else if(x.t==='drone'){pv=5+2*n;def=12+arc;desl='12 metros de voo';at=null}
 else if(x.t==='torreta'){pv=5+3*n;def=12+arc;desl='Não se move';at=arc+a.agi;dano=`1d6 Perfurante + ${1+faixas(n,6,12,18)}d6 Elétrico`}
 else if(x.t==='corcel'){pv=20+4*n+4*c.a.vig+(nm.has('Corcel Veterano')?2*n:0);def=10+c.a.vig+(nm.has('Corcel Veterano')?1:0);desl='14 metros';at=c.per.Luta.v;dano=dd(1+faixas(n,6,12,18),10,c.a.for);const bd=p.it.some(i=>i.n==='Barda Pesada'&&i.q>0)?4:p.it.some(i=>i.n==='Barda Leve'&&i.q>0)?2:0;def+=bd;if(bd===4)desl='12 metros'}
 else if(x.t==='criado'){pv=5+2*n;def=10+c.a.agi;at=null}
 else if(x.t==='guarda'){pv=10+4*n;def=12+c.a.car;at=c.per.Luta.v;dano=dd(1+faixas(n,6,12,18),8,c.a.car)}
 else if(x.t==='ursa'){pv=10+4*n+2*c.a.int;def=12+c.a.int;at=c.per.Arcanismo.v;dano=dd(1+faixas(n,6,12,18),10,c.a.int)}
 else if(x.t==='mula'){pv=10+2*n;def=11;at=null}
 else if(x.t==='elemental'){pv=8+3*n+2*c.a.men;def=12+c.a.men;at=c.per.Arcanismo.v;dano=dd(1+faixas(n,6,12,18),8,c.a.men)}
 else if(x.t==='guardiao'){pv=12+4*n+2*c.a.int;def=13+c.a.int;desl='8 metros';at=c.per.Arcanismo.v;dano=dd(1+faixas(n,6,12,18),10,c.a.int)}
 else if(x.t==='abominacao'){pv=20+8*n+(nm.has('Ossos Reforçados')?2*n:0);def=11+arc+(nm.has('Ossos Reforçados')?1:0);desl='8 metros';at=c.per.Arcanismo.v;dano=dd(2+faixas(n,5,10,15,20),8,4)}
 else if(x.t==='tinta'){const k=corCr(x);pv=5+4*n+(k==='Azul'?2*n:0);def=10+arc+(k==='Azul'?2:0);desl=k==='Amarelo'?'14 metros':'10 metros';at=c.per.Arcanismo.v;dano=dd(1+faixas(n,5,10,15,20)+(k==='Vermelho'?1:0),8,c.a.car)}
 else if(x.t==='morto'){pv=10+5*x.nv+(nm.has('Ossos Reforçados')?2*n:0);def=10+arc+(nm.has('Ossos Reforçados')?1:0);at=c.per.Arcanismo.v;dano=dd(1+faixas(n,5,10,15,20),8,2)}
 r.auto={pv:String(pv),def:String(def),at:at==null?'':sin(at),dano,desl};for(const k in r.auto)r[k]=x.fx[k]||r.auto[k];if(x.des&&!x.fx.desl)r.desl=x.des;
 r.pts=M.pts?M.at.reduce((s,k)=>s+(x.a[k]||0),0):0;r.hq=M.h?M.h[0]+faixas(n,...M.h.slice(1)):0;return r}
/* criaturas que a classe e os poderes pedem */
const CRPO=[['criado','Criado Pessoal','Criado Pessoal'],['guarda','Guarda-Costas','Guarda-Costas'],['ursa','Grande Ursa','Ursa Maior'],['mula','Mula de Carga','Mula de Carga'],['elemental','Elemental Menor','Elemental Menor'],['guardiao','Guardião Rúnico','Escultura Animada'],['abominacao','Abominação','Abominação'],['tinta','Espírito de Tinta','Ganha Vida']];
function crEspera(p,c){const l=[],b=bn(c.cl),n=p.niv;if(b==='Druida')l.push(['besta','Animal sintonizado',1+Math.floor((n-1)/2)]);if(b==='Invocador')l.push(['invoc','Invocação',2+Math.floor((n-1)/2)]);if(b==='Cavaleiro')l.push(['corcel','Corcel',1]);if(c.nm.has('Companheiro Animal'))l.push(['besta','Companheiro Animal',1]);if(c.nm.has('Familiar'))l.push(['familiar','Familiar',1]);if(c.nm.has('Autômato')&&b==='Engenheiro')l.push(['automato','Autômato',1]);if(c.nm.has('Drone Autômato'))l.push(['drone','Drone Autômato',1]);if(c.nm.has('Torreta de Campo'))l.push(['torreta','Torreta de Campo',1]);for(const[t,m,n0]of CRPO)if(c.nm.has(n0)&&!(n0==='Guarda-Costas'&&b==='Engenheiro'))l.push([t,m,1]);const j={};for(const[t,m,q]of l){j[t]??={t,m,q:0};j[t].q+=q}return Object.values(j)}

/* o que ainda falta decidir */
function pendencias(p,c){
 const l=[],add=(i,t)=>l.push([i,t]);
 if(!p.n)add(0,'Dar um nome');if(!p.raca)add(1,'Escolher a raça');if(!p.classe)add(2,'Escolher a classe');if(!p.origem)add(3,'Escolher a origem');
 if(!p.livre&&AT.some(([k])=>p.at[k]==null&&p.fx['a_'+k]==null))add(4,'Distribuir os atributos');if(p.mais.length<2&&!p.livre)add(4,'Marcar os dois +1 da criação');for(const n of NAT)if(p.niv>=n&&(p.sobe[n]||[]).length<2&&!p.livre)add(4,`Subir dois atributos do nível ${n}`);
 if(c.cl){const s=c.v.pp-c.gasto;if(s>0)add(5,`Gastar ${plural(s,'Ponto','Pontos')} de Perícia`);if(s<0)add(5,`Tirar ${plural(-s,'Ponto','Pontos')} de Perícia a mais`)}
 if(!p.solto){const q=Object.entries(c.per).filter(([n,x])=>x.t>Math.max(c.cap,x.og)).map(([n])=>n);if(q.length)add(5,`Acima do patamar do nível: ${q.slice(0,2).join(', ')}${q.length>2?` e mais ${q.length-2}`:''}`)}
 if(c.o&&!c.o.pe.length&&p.opl.filter(Boolean).length<2)add(5,'Escolher as perícias da origem');
 for(const e of escolhas(p)){const n=(p.op[e.k]||[]).filter(Boolean).length;if(n<e.q)add(6,`${e.t}: ${e.q-n===1?'falta 1':'faltam '+(e.q-n)}`);else if(n>e.q&&!p.solto)add(6,`${e.t}: ${n-e.q} a mais para o nível`)}
 const vz=vagas(p).filter(v=>v.s!=='livre'&&!poder(p,naVaga(p,v))).length;if(vz)add(6,vz===1?'Preencher 1 vaga de poder':`Preencher ${vz} vagas de poder`);
 for(const e of crEspera(p,c)){const n=p.cr.filter(x=>x.t===e.t).length;if(n<e.q)add(6,`${e.m}: ${e.q-n===1?'criar 1':'criar '+(e.q-n)}`)}
 const mg=c.v.mag-p.mg.length;if(mg>0)add(7,`Escolher ${plural(mg,'magia','magias')}`);if(mg<0&&!p.solto)add(7,`Tirar ${plural(-mg,'magia','magias')} a mais`);
 if(c.saldo<0)add(8,`Faltam ${plural(-c.saldo,'prata','pratas')}`);if(c.peso>c.v.carga)add(8,'Aliviar a carga');if(!p.it.length)add(8,'Separar o equipamento');
 if(!p.leg.n)add(9,'Criar o Item Legado');return l}

/* ===== criações da mesa ===== */
const linhas=t=>{t=String(t||'');if(t.startsWith('['))try{return JSON.parse(t).map(x=>({n:str(x?.n,90),d:str(x?.d,9000)})).filter(x=>x.n)}catch{}return t.split('\n').map(s=>s.trim().replace(/^[→•-]\s*/,'')).filter(Boolean).map(s=>{const i=s.indexOf(':');return i>1&&i<70?{n:s.slice(0,i).trim(),d:s.slice(i+1).trim()}:{n:s.slice(0,60),d:''}})};
const PERS=Object.keys(PER).filter(x=>x!=='Ofício'),CATIT=['Item de aventura','Arma','Vestimenta','Poção','Elixir','Foco','Kit','Armadura ou escudo','Item de classe','Animal','Veículo','Serviço'];
const CASA={
 raca:['Raça',[['n','Nome'],['g','Tipo de criatura'],['tam','Tamanho',['Médio','Pequeno','Minúsculo','Grande']],['des','Deslocamento em metros','n'],['idi','Idiomas'],['vid','Vive até'],['d','Descrição','a'],['h','Habilidades','l']]],
 classe:['Classe',[['n','Nome'],['g','Papel'],['dt','Atributo-chave',AT.map(x=>x[1])],['conj','Conjura magias?',['Não','Como Mago, 7 a 26','Como Bardo, 5 a 24','Como Amaldiçoado, 2 a 21']],['pvi','PV no nível 1, sem Vigor','n'],['pvs','PV por nível, sem Vigor','n'],['pmi','PM no nível 1','n'],['pms','PM por nível','n'],['pp','Pontos de Perícia','n'],['ar','Treino em armas'],['ad','Treino em armaduras'],['ki','Treino em kits'],['d','Descrição','a'],['rec','Recurso próprio por nível, como “Cargas de Vento: 1, 1, 2, 2, 3”','a'],['fe','Características','l'],['po','Poderes de classe','l']]],
 origem:['Origem',[['n','Nome'],['p1','Primeira perícia',PERS],['p2','Segunda perícia',PERS],['ti','Itens, separados por vírgula'],['d','Descrição','a'],['hn','Nome da habilidade'],['hd','O que a habilidade faz','a']]],
 talento:['Talento',[['n','Nome'],['u','De uma divindade? Vazio é Talento Geral'],['d','O que faz','a']]],
 magia:['Magia',[['n','Nome'],['ac','Ação',['●','●●','●●●','○','↩']],['cu','Custo'],['al','Alcance'],['av','Alvo ou área'],['du','Duração'],['te','Teste'],['d','O que faz','a'],['ad2','Adicionais, um por linha','a']]],
 equip:['Item',[['n','Nome'],['g','Categoria',CATIT],['pr','Preço em pratas','n'],['es','Espaços',['Não ocupa','I/II','1','2','3']],['da','Dano, se for arma'],['rn','RN, se for armadura'],['de','Defesa, como “14 + valor de Agilidade” ou “+2 na defesa”'],['d','O que faz','a']]],
 deus:['Divindade',[['n','Nome'],['g','Índole'],['do','Domínio'],['d','Quem é','a'],['si','Símbolo sagrado'],['ob','Obrigações','a']]]};
const FEM=['raca','classe','origem','magia','deus'];
const MAGCASA={'Como Mago, 7 a 26':'Mago','Como Bardo, 5 a 24':'Bardo','Como Amaldiçoado, 2 a 21':'Amaldiçoado'};
function monta(x){const v=x.v,b={c:x.c,l:'CASA',cid:x.id,n:v.n,d:v.d||'',base:v.base||''},B=v.base&&L0.find(o=>o.c===x.c&&o.n===v.base);
 if(x.c==='raca')return{...b,g:v.g||'Simples',f:[['Tamanho',v.tam||'Médio'],['Deslocamento',N(v.des,10)+' metros'],['Vive até',v.vid||'A definir'],['Idiomas',v.idi||'Comum']],h:linhas(v.h),cu:B?.cu||''};
 if(x.c==='classe'){const mg=!B&&MAGCASA[v.conj],m=B||L0.find(o=>o.c==='classe'&&o.n===(mg||'Mago')),rec=linhas(v.rec).map(r=>[r.n,r.d.split(/[,;]\s*/).map(s=>s.trim()).filter(Boolean)]).filter(r=>r[1].length);
  return{...b,g:v.g||'Classe da mesa',pe:B?.pe||'',f:B?[['Papel',v.g||B.f[0][1]],...B.f.slice(1)]:[['Papel',v.g||'Livre']],di:B?.di||'',cor:B?.cor||'#5d5470',pv:[N(v.pvi,8),N(v.pvs,5)],pm:[N(v.pmi,4),N(v.pms,3)],dt:v.dt||'Força',conj:mg?ATK[v.dt]:null,pp:N(v.pp,4),ar:v.ar||'Armas Simples',ad:v.ad||'Armaduras Leves',ki:v.ki||'Nenhum',ex:[...(B?B.ex:mg?['Magias conhecidas']:[]),...rec.map(r=>r[0])],tb:m.tb.map((t,i)=>[t[0],t[1],...(B?t.slice(2):mg?[t[2]]:[]),...rec.map(r=>r[1][Math.min(i,r[1].length-1)])]),fe:linhas(v.fe),po:linhas(v.po)}}
 if(x.c==='origem'){const its=String(v.ti||'').split(',').map(s=>s.trim()).filter(Boolean),h1=v.hn?{n:v.hn,d:v.hd||''}:linhas(v.h)[0];return{...b,pe:v.livre?[]:[v.p1||PERS[0],v.p2||PERS[1]],ti:v.ti||'',it:its.map(n=>[n,L0.find(o=>o.c==='equip'&&limpa(o.n)===limpa(n))?.n||'']),h:h1||{n:'Habilidade de origem',d:''}}}
 if(x.c==='talento')return{...b,g:v.u?'Divino':'Geral',...(v.u?{u:v.u.split(',')[0]}:{})};
 if(x.c==='magia')return{...b,g:v.ac||'●',f:[['Ação',v.ac||'●'],['Custo',v.cu||'1 PM'],['Alcance',v.al||'Alcance Curto'],['Alvo ou área',v.av],['Duração',v.du],['Teste',v.te]].filter(y=>y[1]),x:v.ad2?[['Adicionais',v.ad2]]:[]};
 if(x.c==='deus')return{...b,g:v.g||'',f:[['Domínio',v.do],['Índole',v.g]].filter(y=>y[1]),x:[['Símbolo sagrado',v.si],['Obrigações',v.ob]].filter(y=>y[1])};
 const f=[['Preço',N(v.pr)+' pratas'],['Espaço',v.es||'Não ocupa']];if(v.da)f.push(['Dano',v.da]);if(v.rn)f.push(['RN',v.rn]);return{...b,g:v.g||'Item de aventura',pr:N(v.pr),f,d:b.d+(v.de?`\n→ Defesa: ${v.de}.`:'')}}
/* leva uma opção do livro para o formulário, para a pessoa fazer a versão dela */
function versao(o){const F=k=>dado(o,k),J=l=>JSON.stringify(l.map(x=>({n:x.n,d:x.d}))),x=k=>o.x?.find(y=>y[0]===k)?.[1]||'',v={n:o.n+' da mesa',d:o.d||'',base:o.base||(o.l==='CASA'?'':o.n)};
 if(o.c==='raca')Object.assign(v,{g:o.g,tam:F('Tamanho'),des:String(N(F('Deslocamento'),10)),idi:F('Idiomas'),vid:F('Vive até'),h:J(o.h)});
 if(o.c==='classe')Object.assign(v,{g:F('Papel'),dt:o.dt,pvi:String(o.pv[0]),pvs:String(o.pv[1]),pmi:String(o.pm[0]),pms:String(o.pm[1]),pp:String(o.pp),ar:o.ar,ad:o.ad,ki:o.ki,fe:J(o.fe),po:J(o.po)});
 if(o.c==='origem')Object.assign(v,{p1:o.pe[0]||'',p2:o.pe[1]||'',livre:o.pe.length?'':'1',ti:o.it.map(y=>y[1]||y[0]).join(', '),hn:o.h.n,hd:o.h.d});
 if(o.c==='talento')v.u=o.u||'';if(o.c==='magia')Object.assign(v,{ac:F('Ação'),cu:F('Custo'),al:F('Alcance'),av:F('Alvo ou área'),du:F('Duração'),te:F('Teste'),ad2:x('Adicionais')});
 if(o.c==='deus')Object.assign(v,{g:o.g,do:F('Domínio'),si:x('Símbolo sagrado'),ob:x('Obrigações')});
 if(o.c==='equip')Object.assign(v,{g:o.g,pr:String(o.pr||0),es:F('Espaço')||'Não ocupa',da:F('Dano'),rn:/\d/.test(F('RN'))?F('RN'):'',de:(o.d.match(/Defesa: ([^\n]*?)\.?(?:\n|$)/)||[])[1]||'',d:o.d.replace(/\n?→ Defesa: [^\n]*/,'')});
 return v}
