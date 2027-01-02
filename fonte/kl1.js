/* ===== a classe em jogo: barras, ícones, ligações com aliados e animações ===== */
const KL0=()=>({on:{},n:{},t:{},l:{},el:[],us:[],vi:[],cf:{},ca:{},de:{},tf:''}),HEX=/^#[0-9a-f]{6}$/i;
const certoItK=x=>{x=obj(x);const o={id:str(x.id,40)||id(),n:str(x.n,90)};if(!o.n)return null;if(x.x)o.x=str(x.x,1500);if(x.v)o.v=N(x.v,0,-999,99999);if(x.c)o.c=str(x.c,40);if(x.k)o.k=str(x.k,90);if(x.p)o.p=str(x.p,40);if(x.q)o.q=1;const e=chaves(x.e,(v,k)=>ELS[k]?N(v,0,0,99)||null:null,6);if(Object.keys(e).length)o.e=e;return o};
/* uma ligação: quem recebe (p, n), a outra ponta do Fio (q, m), a cor e os números que a pessoa precisa para usar */
const LIGK=['insp','lig','elo','fio','eng','runa','par','yok'];
const certoEl=x=>{x=obj(x);if(!LIGK.includes(x.t))return null;const o={i:str(x.i,40)||id(),t:x.t,p:str(x.p,40),n:str(x.n,80),c:HEX.test(x.c)?x.c:''};if(x.q)o.q=str(x.q,40);if(x.m)o.m=str(x.m,80);const y=chaves(x.x,v=>str(v,1200)||null,12);if(Object.keys(y).length)o.x=y;return o};
const certoUs=x=>{x=obj(x);return x.i&&x.l?{i:str(x.i,40),l:str(x.l,40),...(x.c?{c:1}:{})}:null};
function certoKl(k){k=obj(k);const id1=(v,a,b)=>chaves(k[v],y=>N(y,0,a,b),60);return{on:chaves(k.on,v=>v?1:null,40),n:chaves(k.n,v=>N(v,0,-999,9999)||null,60),t:chaves(k.t,v=>str(v,300)||null,40),l:chaves(k.l,v=>{const l=vet(v).slice(0,40).map(certoItK).filter(Boolean);return l.length?l:null},20),el:vet(k.el).slice(0,30).map(certoEl).filter(Boolean),us:vet(k.us).slice(-12).map(certoUs).filter(Boolean),vi:vet(k.vi).slice(-80).map(x=>str(x,40)).filter(Boolean),cf:id1('cf',0,1),ca:id1('ca',0,9),de:chaves(k.de,v=>['c','d','x'].includes(v)?v:null,60),tf:str(k.tf,40)}}
const kl=(p=P())=>({...KL0(),...jg(p).kl}),mkl=(f,sem)=>joga((j,p)=>{j.kl={...KL0(),...j.kl};f(j.kl,j,p)},sem);
const baseK=(c=K)=>c.cl?bn(c.cl):'',quantosK=(c,n)=>c.tem.filter(x=>x.n0===n).length,listaK=(k,n)=>k.l[n]||[];
/* paga o PM (com Limite e condições) e só então faz */
const pagaK=(pm,f)=>{const v=precoPM(pm);podeGastar(v,()=>umPasso(()=>{pagaPM(v);f()}))};

/* ===== desenhos ===== */
Object.assign(GL,{
 penta:'M12 1.800a10.200 10.200 0 1 0 .01 0M12 2.500 17.600 19.700 3 9.100H21L6.400 19.700z',
 presa:'M12 4a8 8 0 1 0 .01 0M12 1v5M12 18v5M1 12h5M18 12h5|M12 11.700c-2 0-3.100 1.700-2.900 3 .3 1.500 5.500 1.500 5.800 0 .2-1.300-.9-3-2.900-3zM9 9.100a1 1.200 0 1 0 .01 0zM12 8a1 1.200 0 1 0 .01 0zM15 9.100a1 1.200 0 1 0 .01 0z',
 raiva:'M9.500 2.500c.5 4-2 7-7 7M14.500 2.500c-.5 4 2 7 7 7M9.500 21.500c.5-4-2-7-7-7M14.500 21.500c-.5-4 2-7 7-7',
 paz:'M12 1.800c3.200 0 5.500.8 5.500 2S15.200 5.800 12 5.800 6.500 5 6.500 3.800s2.300-2 5.500-2zM12 9a3.600 3.600 0 1 0 .01 0M8.600 14.500C5 14 2.500 11.500 1.500 8c-1 7 2 12 7.500 13.500M15.400 14.500c3.600-.5 6.100-3 7.100-6.500 1 7-2 12-7.500 13.500M7.500 22c0-3.500 2-5.500 4.500-5.500s4.500 2 4.500 5.500',
 pinga:'M7 3.500C3 5 1.500 9.500 4 12.500c2 2.500 1 4 2.500 6 2 2.500 5 1 5.500-1.500.5-2.500 3-2 5-3.500 4-3 3-9-1-10.500-3.500-1.300-5.500-.8-9 .5z|M18 17.500a2 2 0 1 0 .01 0z'});
const RUNAS={Algiz:'M12 22V3M12 11 5 4M12 11l7-7',Uruz:'M6 22V4l12 6v12',Ansuz:'M8 22V3l9 5M8 10l9 5',Raidho:'M7 22V3l8 4.500-8 4.500 10 10',Sowilo:'M17 3 8 9l8 5-9 8',Isa:'M12 2v20',Dagaz:'M5 4v16L19 4v16z',Eihwaz:'M12 3v18M12 3l6 5M12 21l-6-5',Fehu:'M8 22V3M8 10l9-6M8 16l9-6',Gebo:'M5 4l14 16M19 4 5 20',Hagalaz:'M6 3v18M18 3v18M6 9l12 6',Jera:'M13 3.500 6 8.500l7 5M11 10.500l7 5-7 5',Laguz:'M9 22V3l8 7',Mannaz:'M5 22V3l14 10M19 22V3L5 13',Nauthiz:'M12 2v20M7 9l10 6',Othala:'M5 21 17 10l-5-6-5 6 12 11',Perthro:'M6 3v18M6 3l6 5 6-5M6 21l6-5 6 5',Thurisaz:'M8 2v20M8 7l8 5-8 5',Tiwaz:'M12 22V3M12 3 5 9M12 3l7 6',Wunjo:'M8 22V3l8 5-8 5'};
for(const r in RUNAS)GL['r-'+r]=RUNAS[r];
/* as constelações do Astromante: as linhas e as estrelas de cada uma */
const CONS={'O Bode':['Fogo','M50 88V46C50 20 16 16 16 40c0 13 14 15 18 5M50 46C50 20 84 16 84 40c0 13-14 15-18 5','50 88,50 46,16 40,84 40,34 45,66 45'],
 'O Tigre':['Fogo','M20 30 32 16l18 9 18-9 12 14 3 28-20 26H37L17 58zM50 25v15M34 38l10 7M66 38l-10 7M43 64l7 7 7-7','20 30,32 16,68 16,80 30,83 58,63 84,37 84,17 58,50 71'],
 'O Centauro':['Fogo','M18 82 82 18M56 18h26v26M26 46C38 34 50 28 62 30M54 74C66 62 72 50 70 38M24 62l14 14','18 82,82 18,56 18,82 44,26 46,54 74'],
 'O Búfalo':['Terra','M16 16c2 22 18 26 34 26s32-4 34-26M50 42c14 0 23 10 23 22S64 86 50 86 27 76 27 64s9-22 23-22','16 16,84 16,50 42,73 64,27 64,50 86'],
 'A Dama':['Terra','M50 30 26 86h48zM50 30 28 52M50 30l22 22M36 12l14 8 14-8M50 20v10','36 12,64 12,50 20,50 30,28 52,72 52,26 86,74 86'],
 'A Sereia':['Terra','M42 14v20c0 18 20 16 20 32 0 14-16 20-28 10M62 66c8 8 20 6 26-6M62 66c0 12 8 20 20 20','42 14,42 34,62 66,34 76,88 60,82 86'],
 'O Siamês':['Ar','M18 16c20 10 44 10 64 0M18 84c20-10 44-10 64 0M37 23v54M63 23v54','18 16,82 16,18 84,82 84,37 23,63 23,37 77,63 77'],
 'A Balança':['Ar','M50 14v66M30 84h40M18 28h64M18 28 6 54h24zM82 28 70 54h24z','50 14,18 28,82 28,6 54,30 54,70 54,94 54,50 80'],
 'A Fonte':['Ar','M10 42l16-14 16 14 16-14 16 14 16-14M10 70l16-14 16 14 16-14 16 14 16-14','10 42,42 42,74 42,90 28,10 70,42 70,74 70,90 56'],
 'O Ermitão':['Água','M80 64c0-32-28-46-48-32-18 13-8 42 14 40 18-2 18-26 2-26-10 0-12 12-3 14M80 64l14-12M76 72l16 8M14 82h62','80 64,32 32,46 72,94 52,92 80,14 82'],
 'A Serpente':['Água','M20 84C4 68 24 52 42 60c22 10 42 0 34-16-8-14-38 0-42-18-2-12 14-18 24-9M58 17l14-5M58 17l11 9','20 84,42 60,76 44,34 26,58 17'],
 'O Cardume':['Água','M20 14c20 20 20 52 0 72M80 14c-20 20-20 52 0 72M12 50h76','20 14,20 86,80 14,80 86,12 50,88 50,35 50,65 50'],
 'O Serpentário':['','M50 12v76M14 40c12-20 26-2 36 10s24 26 36 6','50 12,50 88,14 40,50 50,86 56']};
function desenhoCons(n){const e=CONS[n],s=document.createElementNS(SVGN,'svg');s.setAttribute('viewBox','0 0 100 100');s.setAttribute('aria-hidden','true');if(!e)return s;const a=(t,o)=>{const x=document.createElementNS(SVGN,t);for(const k in o)x.setAttribute(k,o[k]);s.append(x)};a('path',{d:e[1],fill:'none',stroke:'currentColor','stroke-width':5,'stroke-linecap':'round','stroke-linejoin':'round',opacity:.72});for(const q of e[2].split(',')){const[x,y]=q.split(' ');a('circle',{cx:x,cy:y,r:6.5,fill:'currentColor'})}return s}
/* as cartas: o número e um desenho leve */
const CARTAD={'0':'mochila',I:'vara',II:'livro',III:'flor',IV:'coroa',V:'chave',VI:'coracao',VII:'carruagem',VIII:'felino',IX:'lampiao',X:'roda',XI:'balanca',XII:'corda',XIII:'caveira',XIV:'calice',XV:'demonio',XVI:'raio',XVII:'estrela',XVIII:'lua',XIX:'sol',XX:'anjo',XXI:'orbe'},NAIPE={Copas:'calice',Espadas:'espada',Ouros:'moeda',Paus:'cajado'};
const maior=n=>/^(0|[IVX]+) – /.test(n),numCarta=n=>n.match(/^(0|[IVX]+) – /)?.[1]||({'Ás':'A',Dois:'2','Três':'3',Quatro:'4',Cinco:'5',Seis:'6',Sete:'7',Oito:'8',Nove:'9',Dez:'10',Valete:'V',Pajem:'P',Cavaleiro:'C',Rainha:'D',Rei:'R'}[n.split(' ')[0]]||'');
const nomeCarta=n=>n.replace(/^(0|[IVX]+) – /,'').replace(/\s*\(.*\)$/,'');
function cartaK(n,inv,cls=''){if(!n)return h('span',{className:'ktc cost '+cls,'aria-hidden':'true'},desenhoIco('estrela'));const np=Object.keys(NAIPE).find(x=>n.includes(x));return h('span',{className:'ktc '+(inv?'inv ':'')+(np?'n-'+limpa(np)+' ':'')+cls,'aria-hidden':'true'},h('i',{textContent:numCarta(n)}),desenhoIco(maior(n)?CARTAD[numCarta(n)]||'tarot':NAIPE[np]||'tarot'))}
/* um ícone pequeno: “e:Fogo”, “c:O Bode”, “q:Espada Longa”, “L:SS”, “m:” (tinta), “t:0 – O Louco” ou o nome de um desenho */
function icoK(k,cor,tit,q,cls=''){const a=k[1]===':'?k[0]:'',b=a?k.slice(2):k,s=h('span',{className:'ki '+(a?'ki-'+a+' ':'')+cls,title:tit||null,style:cor?'--kc:'+cor:null});
 if(a==='e')s.append(simbEl(b));else if(a==='c')s.append(desenhoCons(b));else if(a==='q'){const e=ico('equip',b);s.append(e.firstElementChild||e)}else if(a==='L')s.append(h('b',{textContent:b}));else if(a==='m')s.append(desenhoIco('pinga'));else if(a==='t')s.append(cartaK(b.replace(/\|i$/,''),/\|i$/.test(b)));else s.append(desenhoIco(b));
 if(q>1)s.append(h('sup',{textContent:q}));if(tit)s.append(h('span',{className:'soh',textContent:tit}));return s}

/* ===== recursos com barra ===== */
const SOMAC={Tralha:[['Tralha Extra',2]],'Prestígio máximo':[['Fama',2],['Título de Nobreza',1]],'Ímpeto':[['Fôlego de Bailarino',2],['Frevo',1]],Paradoxo:[['Âncora de Si',2]],Elos:[['Elos Ampliados',2]],Fios:[['Carretel Extra',2]],Mortos:[['Exército dos Mortos',1]]};
const maxK=(p,c,n,v)=>{const t=p.tc['r:'+n];return t!=null&&/^\d+$/.test(t)?+t:N(v,0,0,9999)+(SOMAC[n]||[]).reduce((s,[x,q])=>s+q*quantosK(c,x),0)},tabK=(p,c,n)=>maxK(p,c,n,recursos(p,c).find(x=>x[0]===n)?.[1]);
/* os que a tabela da classe não traz, mas o texto sim */
const EXTRAK={'Amaldiçoado':(c,n)=>['Reserva Miserável',10+5*faixas(n,5,10,15,20),true,'descanso'],'Clérigo':(c,n)=>['Penitência',n+5+7*quantosK(c,'Penitência Potencializada'),true,'descanso'],Druida:()=>['Cargas de Transformação',2,true,'descanso'],Engenheiro:c=>['Tensão',c.nm.has('Bateria Expandida')?10:6,false,'cena'],Feiticeiro:()=>['Domínio',2,true,'']};
const CORK={'Reserva Miserável':'#8c1f2f','Penitência':'#b0831a','Cargas de Transformação':'#3f7d36','Tensão':'#c7861a','Domínio':'#c2461a','Cargas de Reforço':'#b0831a',Gravuras:'#56707d','Prestígio':'#a8761b',Tralha:'#8a5a33',Paradoxo:'#3b7f94','Ímpeto':'#c13a78'},CURTOK={'Reserva Miserável':'Reserva','Cargas de Transformação':'Transf.','Cargas de Reforço':'Reforço'};
const PASSAK=/^(Tensão|Paradoxo)$/;
/* ganhar Tensão ou Paradoxo pode estourar; o resto para no máximo */
function ganhaK(n,q=1){const x=contClasse(P(),K).find(y=>y.n===n);if(!x)return false;const v=x.v+q,pv=agora().pvm;
 if(n==='Tensão'&&v>=x.m){mkl((k,j)=>{j.cx[n]=0;k.on.bateria=1},true);const d=Math.max(1,Math.floor(pv/4));anota('Bateria Arcana descarregou',`${x.m} de Tensão, ${d} de dano Real`);dano(d,{real:true});recado(`A Tensão chegou a ${x.m}: ${d} de dano Real, e a Bateria Arcana só volta no próximo descanso.`);return true}
 if(n==='Paradoxo'&&v>x.m){const d=Math.floor(3*P().niv/(K.nm.has('Linha Firme')?2:1));mkl((k,j)=>{j.cx[n]=0;k.n.gi=1;if(!j.cd.some(y=>y.n==='Rebobinado'))j.cd.push({n:'Rebobinado',q:1})},true);anota('Ruptura',`O Paradoxo passou de ${x.m}: ${d} de dano Real e Rebobinado`);dano(d,{real:true});recado(`Ruptura! ${d} de dano Real e Rebobinado até o fim do seu próximo turno.`);return true}
 mkl((k,j)=>{j.cx[n]=Math.min(x.m,v);if(q>0)k.n.gi=1});return true}
/* gasta um recurso da classe; devolve false e avisa quando falta */
function tiraK(n,q=1,sem){const x=contClasse(P(),K).find(y=>y.n===n);if(!x)return true;if(x.v<q){recado(`Faltam pontos: você tem ${x.v} de ${x.n}.`);return false}joga(j=>{j.cx[n]=x.v-q},sem);return true}
/* dano que o próprio Amaldiçoado paga sai primeiro da Reserva */
function custoPV(n,por){const r=contClasse(P(),K).find(y=>y.n==='Reserva Miserável'),u=Math.min(n,r?.v||0);umPasso(()=>{if(u)joga(j=>{j.cx[r.n]=r.v-u},true);if(u)anota(por||'Custo em PV',`${u} da Reserva Miserável`);if(n-u>0)dano(n-u,{real:true,custo:true});else{ult=null;desenha()}});if(u)recado(`${u} da Reserva Miserável${n-u?` e ${n-u} dos PV`:''}.`,true)}
function barraK(x,o={}){const i=h('input',{type:'text',inputMode:'numeric',placeholder:'1','aria-label':'Quanto mudar em '+x.n,'data-k':'ki-'+x.n,maxLength:6,autocomplete:'off'}),q=()=>i.value.trim()===''?1:Math.max(0,valor(i.value,{})),cor=CORK[x.n]||'#6a5a8a',sobe=()=>{const v=q();if(PASSAK.test(x.n))return ganhaK(x.n,v);contador(x,v)};
 return h('div',{className:'vital vkl',style:'--v:'+cor},h('div',{className:'vtop'},h('h3',{textContent:x.n}),h('button',{type:'button',className:'vnum','data-k':'kn-'+x.n,title:'Escrever o valor','aria-label':`${x.n}, ${x.v} de ${x.m}, escrever o valor`,onclick(){editaCont(x)}},h('b',{textContent:din(x.v)}),h('span',{textContent:' / '+din(x.m)}))),h('div',{className:'barv','aria-hidden':'true'},h('i',{style:`width:${x.m>0?Math.min(100,x.v/x.m*100):0}%`})),
  h('div',{className:'vbt'},bt('− '+(o.men||'Gastar'),'',()=>contador(x,-Math.min(x.v,q())),{'data-k':'km-'+x.n,disabled:x.v<1}),i,bt('+ '+(o.mai||'Repor'),'',sobe,{'data-k':'ka-'+x.n,disabled:!PASSAK.test(x.n)&&x.v>=x.m})),o.nota?h('p',{className:'fraca',textContent:o.nota}):'')}

/* ===== escolher alguém ===== */
const grupoK=()=>window.CAMP&&cp&&!mestre()?Object.entries(cp.gente).filter(([x])=>x!==cp.pid).map(([p,g])=>({p,n:g.n})).sort((a,b)=>a.n.localeCompare(b.n,'pt')):[];
const caraK=p=>{const g=p&&window.CAMP&&cp?.gente[p],im=g&&imgDe(p);return im?h('img',{src:im,alt:'',className:'kcara'}):h('span',{className:'kcara','aria-hidden':'true',style:g?'--gc:'+g.cor:null,textContent:(g?.n||'?')[0].toUpperCase()})};
/* l: nomes prontos; a pessoa também pode escrever qualquer nome */
function quemK(tit,l,f,o={}){const i=linha('',{maxLength:60,placeholder:o.ph||'Outro nome','data-k':'kq-n',onkeydown(e){if(e.key==='Enter'){e.preventDefault();vai2()}}}),vai2=()=>{const n=i.value.trim();if(!n)return i.focus();fecha();f({p:'',n})};
 janela(tit,o.txt?h('p',{textContent:o.txt}):'',l.length?h('div',{className:'kquem'},...l.map((x,z)=>h('button',{type:'button',className:'fino','data-k':'kq'+z,onclick(){fecha();f(x)}},x.ic||(x.p?caraK(x.p):''),h('span',{},h('b',{textContent:x.n}),x.s?h('small',{textContent:x.s}):'')))):'',h('div',{className:'fcx msgx'},i,bt('Usar este nome','cheio',vai2,{'data-k':'kq-ok'})))}
const aliadoK=(tit,f,o={})=>quemK(tit,[...grupoK(),...(o.eu?[{p:window.CAMP&&cp?cp.pid:'eu',n:P().n||'Você'}]:[]),...(o.mais||[])],f,o);
const inimigosK=()=>window.CAMP&&cp?cp.inim.filter(x=>x.tipo!=='aliado'&&x.ver!=='nao'&&!x.fim&&x.pva>0).map(x=>({p:x.id,n:x.n,ic:rostoI(x.n)})):[];
const alvoK=(tit,f)=>quemK(tit,inimigosK(),f,{ph:'Nome do alvo'});
/* uma lista curta para escolher: cartas, constelações, runas */
function pegaK(tit,l,f,txt1){janela(tit,txt1?h('p',{textContent:txt1}):'',l.length?h('div',{className:'kpega'},...l.map((x,z)=>h('button',{type:'button',className:'op',disabled:!!x.off,'data-k':'kp'+z,onclick(){fecha();f(x.v??x.n)}},x.ic||'',h('b',{textContent:x.t||x.n}),x.d?h('small',{textContent:x.d}):''))):h('p',{textContent:'Nada disponível agora.'}))}

/* ===== ligações: cada um publica as suas, e todos desenham a mesma coisa ===== */
const LIGN={insp:['musica','#8a3fa0','Inspirado por'],lig:['corrente','#b0831a','Ligado a'],elo:['mente','#b03a82','Elo Mental com'],fio:['carretel','#c0392b','Fio de'],eng:['engrenagem','#b06f12','Engenhoca de'],runa:['r-Algiz','#56707d','Runa de'],par:['pessoas','#8a5a33','Dupla com'],yok:['fantasma','#5a4fae','Yokai de']};
const ligaK=(t,x,o={})=>{const e={i:id(),t,p:x.p||'',n:x.n,...o};mkl(k=>{k.el=[...k.el,e]});return e},soltaK=i=>mkl(k=>{k.el=k.el.filter(x=>x.i!==i)}),meusK=t=>kl().el.filter(x=>x.t===t);
/* tudo o que os outros (e eu mesmo) ligaram em uma pessoa */
function emK(pid){if(!window.CAMP||!cp)return[];const u=new Set((cp.gente[pid]?.kl.u||[]).map(x=>x.l)),l=[];for(const[d,g]of Object.entries(cp.gente))for(const e of g.kl.e){if(e.p!==pid&&e.q!==pid)continue;if(e.t==='insp'&&u.has(e.i))continue;l.push({d,g,e})}return l}
const icoLig=({d,g,e},pid)=>{const L=LIGN[e.t],o=e.t==='fio'?(e.p===pid?e.m:e.n):'';return[e.t==='runa'?'r-'+(RUNAS[e.x?.r]?e.x.r:'Algiz'):L[0],e.t==='fio'?`Fio de ${g.n}${o?`, ligado a ${o}`:''}`:`${L[2]} ${g.n}`+(e.t==='eng'&&e.x?.e?`: ${e.x.e}`:''),e.c||L[1]]};
/* o dono da ligação descobre quando o aliado usou: gasta a Inspiração ou recebe a Tensão */
function colheK(){if(!window.CAMP||!cp||mestre()||!K)return;const k=kl();for(const[d,g]of Object.entries(cp.gente)){if(d===cp.pid)continue;for(const u of g.kl.u){if(k.vi.includes(u.i))continue;const e=k.el.find(x=>x.i===u.l);if(!e)continue;k.vi.push(u.i);semVolta=true;try{mkl(z=>{z.vi=[...z.vi,u.i].slice(-80);if(e.t==='insp')z.el=z.el.filter(x=>x.i!==e.i)},true)}finally{semVolta=false}
   if(e.t==='insp'){recado(`${g.n} usou a sua Inspiração.`);desenha()}
   if(e.t==='eng'){const pm=e.x?.q?N(e.x.pm,0,0,99):0;if(pm){const a=Math.min(pm,agora().pm);joga(j=>{j.pm+=a;j.pt+=a},true)}recado(`${g.n} ativou ${e.x?.e||'a sua engenhoca'}: +${u.c?2:1} de Tensão${pm?` e −${pm} PM`:''}.`);ganhaK('Tensão',u.c?2:1)}}}}
const usouK=(l,c)=>mkl(k=>{k.us=[...k.us,{i:id(),l,...(c?{c:1}:{})}].slice(-12)},true);
/* o que os aliados deixaram com você */
function secLigK(p,c){if(!window.CAMP||!cp||mestre())return'';const l=emK(cp.pid).filter(x=>x.d!==cp.pid);return l.length?secJ('lig','vida',...l.map(({d,g,e})=>{const[ic,tx1,cor]=icoLig({d,g,e},cp.pid),x=e.x||{},b=[],cx=[];
  if(e.t==='insp'){b.push(bt(`Somar ${x.d||'1d4'}`,'cheio',()=>{const f=N(String(x.d).split('d')[1],4,2,20),r=sorte(f);umPasso(()=>{usouK(e.i);px.s+=r;anota('Usou a Inspiração de '+g.n,`1d${f} deu ${r}`)});desenha();recado(`1d${f} deu ${r}. Já está somado no seu próximo d20.`)},{'data-k':'lg-'+e.i}));cx.push(h('p',{className:'fraca',textContent:`Toque antes de rolar: o ${x.d||'1d4'} entra no próximo teste ou ataque e a Inspiração acaba.`}))}
  else if(e.t==='lig')cx.push(h('p',{className:'fraca',textContent:`Enquanto estiver no alcance, o dano que você sofre cai pela metade, e a outra metade vai para ${g.n} como dano Real.`}));
  else if(e.t==='elo')cx.push(h('p',{className:'fraca',textContent:'Vocês se falam por pensamento, sem gastar ações.'}));
  else if(e.t==='fio')cx.push(h('p',{className:'fraca',textContent:'O Fio se move com você. Inimigos que o atravessam são enlaçados.'+(x.pt?` ${x.pt}.`:'')}));
  else if(e.t==='runa'&&x.d)cx.push(h('p',{className:'fraca',textContent:x.d}));else if(e.t==='par'&&x.d)cx.push(h('p',{className:'fraca',textContent:x.d}));else if(e.t==='yok'&&x.d)cx.push(...texto(x.d));
  else if(e.t==='eng'){const o=acha('magia',x.m),de=o?.d||x.d||'',pm=N(x.pm,0,0,99),nv=N(x.nv,1,1,30),dd=dadosDe(de,nv),atq=/Ataque/.test(dado(o,'Teste')),us=()=>{const go=()=>{umPasso(()=>{if(!+x.q)pagaPM(precoPM(pm));usouK(e.i);mostra({tipo:'uso',tit:x.e||x.m,selo:atq||!dado(o,'Teste')?'':`${dado(o,'Teste')}, DT ${x.dt}`,txt:+x.q?`${g.n} pagou ${pm} PM e recebeu a Tensão.`:`Gastou ${pm} PM. ${g.n} recebe a Tensão.`,acoes:[...(atq?[[`Atacar ${sin(N(x.at))}`,()=>rolaD20({tit:x.e||x.m,per:'Arcanismo',atq:true,cr:true,partes:[['de '+g.n,N(x.at)]],dano:dd.find(y=>!y.cura)?`${dd.find(y=>!y.cura).f} ${dd.find(y=>!y.cura).t}`:undefined})]]:[]),...dd.map(y=>[`Rolar ${y.f} ${y.t}`.trim(),()=>rolaDano(x.e||x.m,y.f+(y.t&&!y.cura?' '+y.t:''),{cura:y.cura})])]},[`Ativou ${x.e||x.m}`,`engenhoca de ${g.n}, ${x.m}`])});desenha()};+x.q?go():podeGastar(precoPM(pm),go)};
   b.push(bt(+x.q?'Ativar':`Ativar, ${pm} PM`,'cheio',us,{'data-k':'lg-'+e.i,disabled:!+x.q&&agora().pm<pm}));cx.push(h('p',{className:'fraca',textContent:`${x.m} · DT ${x.dt}${atq?` · ataque ${sin(N(x.at))}`:''}${+x.q?` · ${g.n} paga o PM`:''}. Só funciona na mesma cena que ${g.n}.`}),dobraJ('lge:'+e.i,[h('b',{textContent:'O que ela faz'})],()=>[o?ficos(o.f):'',...texto(de)]))}
  return h('div',{className:'klin2'},h('div',{className:'klin'},icoK(ic,cor),h('div',{},h('b',{textContent:e.t==='eng'?x.e||x.m:tx1}),e.t==='eng'?h('small',{textContent:'Engenhoca de '+g.n}):''),h('div',{className:'lin'},...b)),...cx)})):''}

/* ===== o que os outros veem no cartão ===== */
const certoKG=v=>{v=obj(v);return{b:vet(v.b).slice(0,4).map(x=>[str(x?.[0],30),numC(x?.[1]),numC(x?.[2]),HEX.test(x?.[3])?x[3]:'#6a5a8a']).filter(x=>x[0]),i:vet(v.i).slice(0,14).map(x=>[str(x?.[0],60),str(x?.[1],140),HEX.test(x?.[2])?x[2]:'#56656e',N(x?.[3],1,1,999)]).filter(x=>x[0]),c:vet(v.c).slice(0,8).map(x=>{x=obj(x);return{i:str(x.i,40),n:str(x.n,60)||'Criatura',v:numC(x.v),m:numC(x.m),d:numC(x.d),t:str(x.t,20),f:!!x.f,g:typeof x.g==='string'&&x.g.length<9000&&FIGURA.test(x.g)?x.g:''}}),e:vet(v.e).slice(0,30).map(certoEl).filter(Boolean),u:vet(v.u).slice(-12).map(certoUs).filter(Boolean)}};
function resumoK(p,c){const k=kl(p),b=contClasse(p,c).filter(x=>x.n!=='Gravuras').map(x=>[CURTOK[x.n]||x.n,x.v,x.m,CORK[x.n]||'#6a5a8a']),at=criasEm(p,c);return{b,i:iconesK(p,c,k),c:at.slice(0,8).map(x=>{const r=criatura(p,x.id===k.tf&&c.base?c.base:c,x),m=N(r.pv,0);return{i:x.id,n:x.n||MODELO[x.t].t.split(/ d[oa]s? |,/)[0],v:m-(jg(p).cr[x.id]||0),m,d:N(r.def,0),t:x.t,...(x.id===k.tf?{f:1}:{}),...(x.img?{g:mini(x.img,64)}:{})}}),e:k.el,u:k.us}}
const ICRIA={besta:'pata',familiar:'gato',invoc:'portal',automato:'robo',drone:'robo',torreta:'canhao',corcel:'cavalo',morto:'zumbi',abominacao:'mumia',criado:'humano',guarda:'escudo',ursa:'urso',mula:'cavalo',elemental:'espiral',guardiao:'golem',tinta:'pincel',livre:'pata'};
const fotoC=(img,t,cls='')=>img?h('img',{src:img,alt:'',className:'kfoto '+cls}):h('span',{className:'kfoto '+cls,'aria-hidden':'true'},desenhoIco(ICRIA[t]||'pata'));
/* barras, ícones e criaturas no cartão do grupo */
function cartaoKG(pid,g,tudo,bar){const k=g.kl,ic=[...k.i.map(x=>icoK(x[0],x[2],x[1],x[3])),...emK(pid).map(x=>{const[a,t,c]=icoLig(x,pid);return icoK(a,c,t)})];
 return[...(bar?k.b.map(([n,v,m,c])=>{const e=barrinha('b-kl',v,m,tudo?`${n} ${v}/${m}`:'');e.style.setProperty('--kc',c);return e}):[]),ic.length?h('span',{className:'gk'},...ic):'',...k.c.filter(x=>!x.f).map(x=>h('span',{className:'gcr'+(x.v<=0?' caida':''),title:x.n},fotoC(x.g,x.t),h('span',{},h('small',{textContent:x.n}),bar?barrinha('b-cr',x.v,x.m,tudo?`${din(x.v)}/${x.m}`:''):'')))]}
const formaKG=g=>g.kl.c.find(x=>x.f);
/* a mesma coisa escrita, para quem toca no cartão */
function listaKG(pid,g,tudo){const k=g.kl,l=[...k.i.map(x=>[icoK(x[0],x[2]),x[1]+(x[3]>1?` (${x[3]})`:'')]),...emK(pid).map(x=>{const[a,t,c]=icoLig(x,pid);return[icoK(a,c),t]})];return[tudo&&k.b.length?ficos(k.b.map(x=>[x[0],`${x[1]} de ${x[2]}`])):'',l.length?h('div',{className:'klist'},...l.map(([a,t])=>h('span',{},a,t))):'',...k.c.map(x=>h('div',{className:'klin'},fotoC(x.g,x.t),h('div',{},h('b',{textContent:x.n+(x.f?', a forma de agora':'')}),tudo?h('small',{textContent:`PV ${din(x.v)} de ${x.m} · Defesa ${x.d}`}):'')))].filter(Boolean)}

/* ===== animações por cima do cartão ===== */
const FXK=['quebra','socos','corta','brilho','garras','raiva','ceu','nota'];let fxV='';
const comFx=(k,f)=>{const a=fxV;fxV=k;try{return f()}finally{fxV=a}};
const fxDe=(n,c=K)=>{const l=limpa(n),b=baseK(c);return l==='contra magia'?'quebra':b==='Pugilista'&&l==='combate desarmado'?'socos':b==='Monstruoso'&&l==='frenesi'?'garras':l==='interrupcao'?'corta':b==='Bárbaro'&&l==='furia'?'raiva':''};
function animaK(pid,k){if(!FXK.includes(k)||document.hidden)return;const a=(window.CAMP&&document.querySelector(`[data-k="gp-${CSS.escape(pid)}"]`))||(!window.CAMP||pid===cp?.pid?document.querySelector('.jtopo'):null);if(!a)return;let r=a.getBoundingClientRect(),pl=null;if(r.width&&(r.right<40||r.left>innerWidth-40)){a.scrollIntoView({block:'nearest',inline:'center'});r=a.getBoundingClientRect()}if(!r.width)return;
 /* com o cartão fora da tela, uma plaquinha no alto mostra quem foi */
 if(r.bottom<30||r.top>innerHeight-30){const g=window.CAMP&&cp?.gente[pid];pl=h('div',{className:'fxp','aria-hidden':'true'},g?caraK(pid):'',h('b',{textContent:g?.n||P().n||''}));document.body.append(pl);r=pl.getBoundingClientRect();setTimeout(()=>pl.remove(),1900)}
 const e=h('div',{className:'fxk fx-'+k,'aria-hidden':'true',style:`left:${r.left}px;top:${r.top}px;width:${Math.min(r.width,340)}px;height:${r.height}px`}),S1=(cls,d,st)=>{const s=desenhoIco(d);s.setAttribute('class',cls);if(st)s.setAttribute('style',st);return s};
 if(k==='quebra')for(let i=0;i<6;i++){const a0=i*60*Math.PI/180,b=(i+.5)*60*Math.PI/180,p=q=>`${(50+80*Math.cos(q)).toFixed(1)}% ${(50+80*Math.sin(q)).toFixed(1)}%`;e.append(h('span',{className:'cac',style:`clip-path:polygon(50% 50%,${p(a0)},${p(a0+Math.PI/3)});--x:${(Math.cos(b)*46).toFixed(0)}px;--y:${(Math.sin(b)*40+14).toFixed(0)}px;--g:${(i%2?-1:1)*(40+i*12)}deg`},circuloK()))}
 else if(k==='socos')for(let i=0;i<7;i++)e.append(S1('pun','soco',`left:${8+(i*37)%78}%;top:${6+(i*53)%62}%;--a:${(i%2?-1:1)*(8+i*3)}deg;animation-delay:${i*.13}s`));
 else if(k==='garras')for(let i=0;i<4;i++)e.append(h('i',{className:'risco',style:`left:${16+i*19}%;animation-delay:${i*.06}s`}));
 else if(k==='corta')e.append(h('i',{className:'lam'}),S1('cen','espadas'));
 else if(k==='raiva')e.append(S1('cen','raiva'));else if(k==='nota')e.append(S1('cen','musica'));
 else if(k==='ceu')for(let i=0;i<8;i++)e.append(S1('est','estrela',`left:${(i*29+7)%88}%;animation-delay:${i*.09}s`));
 document.body.append(e);setTimeout(()=>e.remove(),k==='quebra'?1900:1600)}
function circuloK(){const s=document.createElementNS(SVGN,'svg');s.setAttribute('viewBox','0 0 100 100');const a=(t,o)=>{const x=document.createElementNS(SVGN,t);for(const k in o)x.setAttribute(k,o[k]);s.append(x)};for(const r of[47,40,20])a('circle',{cx:50,cy:50,r,fill:'none',stroke:'currentColor','stroke-width':r===47?2.6:1.6});const t=g=>[0,1,2].map(i=>{const q=(g+i*120)*Math.PI/180;return`${(50+40*Math.cos(q)).toFixed(1)},${(50+40*Math.sin(q)).toFixed(1)}`}).join(' ');for(const g of[-90,90])a('polygon',{points:t(g),fill:'none',stroke:'currentColor','stroke-width':2});for(let i=0;i<12;i++){const q=i*Math.PI/6,x=50+43.500*Math.cos(q),y=50+43.500*Math.sin(q);a('circle',{cx:x.toFixed(1),cy:y.toFixed(1),r:1.8,fill:'currentColor'})}return s}
/* o Domínio brilha para todos quando o Feiticeiro gasta */
const difK=(a,b,pid)=>{const v=g=>g?.kl.b.find(x=>x[0]==='Domínio')?.[1];if(v(a)!=null&&v(b)<v(a))animaK(pid,'brilho')};
