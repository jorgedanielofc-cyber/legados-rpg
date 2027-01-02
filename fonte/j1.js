'use strict';
const $=i=>document.getElementById(i),LS='ficha-legados-1';
function h(t,p={},...k){const e=document.createElement(t);for(const[a,v]of Object.entries(p)){if(v==null||v===false)continue;if(a in e&&!a.includes('-')&&a!=='list'&&a!=='style')e[a]=v;else e.setAttribute(a,v===true?'':v)}for(const c of k.flat(4))if(c!=null&&c!==false&&c!=='')e.append(c);return e}
const bt=(txt,cls,onclick,p={})=>h('button',{type:'button',className:cls,textContent:txt,onclick,...p});
const id=()=>Math.random().toString(36).slice(2,9)+Date.now().toString(36).slice(-3);
const N=(v,d=0,a=-99999,b=9999999)=>{const n=parseInt(v,10);return Number.isFinite(n)?Math.max(a,Math.min(b,n)):d};
const um=l=>l[Math.floor(Math.random()*l.length)],din=n=>n.toLocaleString('pt-BR',{maximumFractionDigits:1}).replace('-','−'),sin=n=>n<0?'−'+-n:'+'+n;
const limpa=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),plural=(n,a,b)=>`${din(n)} ${n===1?a:b}`;
const porNome=(a,b)=>a.n.localeCompare(b.n,'pt');
const embaralha=l=>{const r=[...l];for(let i=r.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[r[i],r[j]]=[r[j],r[i]]}return r};

/* livros */
let L0=[],D=[],ACH={};
const LIVRO={LR:'Legados RPG',CH:'Crônicas Heroicas',OM:'O Mundo de Choisi',EX:'Ainda fora dos livros',CASA:'Criação da mesa'};
const acha=(c,n)=>ACH[c+'|'+n],todos=c=>D.filter(x=>x.c===c);
function junta(){D=[...L0,...S.casa.map(monta).filter(Boolean)];ACH={};for(const o of D){o._t=limpa([o.n,o.g,o.u,o.d,...(o.h?.map?.(x=>x.n+' '+x.d)||[])].filter(Boolean).join(' '));o._n=limpa(o.n);ACH[o.c+'|'+o.n]=o}}

const AT=[['for','Força'],['agi','Agilidade'],['vig','Vigor'],['int','Inteligência'],['men','Mente'],['car','Carisma']],ATN=Object.fromEntries(AT),ATK=Object.fromEntries(AT.map(([k,n])=>[n,k]));
const DADO=[2,2,1,1,0,-1];
const PER={Acrobacia:'agi',Adestrar:'men','Apresentação':'car',Arcanismo:'conj',Atletismo:'for',Atualidades:'int','Destruição':'for',Diplomacia:'car',Empenho:'vig',Engenhosidade:'int',Fortitude:'vig',Furtividade:'agi','História':'int',Iniciativa:'agi','Intimidação':'car','Intuição':'men','Investigação':'int',Ladinagem:'agi',Lucidez:'int',Luta:'for',Malandragem:'car',Medicina:'int',Natureza:'men',Ocultismo:'men','Ofício':'of','Percepção':'men','Persuasão':'car',Pilotagem:'agi',Pontaria:'agi','Presença':'car',Reflexo:'agi','Religião':'int','Sedução':'car','Sobrevivência':'men','Tática':'int',Vontade:'men'};
const PAT=['Leigo','Aprendiz','Treinado','Experiente','Expert','Virtuoso'],PATN=[1,1,5,10,15,20];
const NPOD=[3,4,6,8,9,11,12,14,16,17,18],NAT=[7,13,19];

/* fichas */
const fichaNova=(p={})=>({id:id(),n:'',jog:'',niv:1,cor:'',img:'',raca:'',classe:'',origem:'',conc:'',deus:'',pd:0,dv:[],at:{},livre:false,mais:[],sobe:{},pe:{},ofa:{},opl:[],tr:[],cap:0,op:{},po:{},ex:[],mg:[],it:[],prx:0,leg:{},tx:{},solto:false,ed:{},hb:[],bn:[],fx:{},cb:{},aq:[],tc:{},tn:[],px:[],cr:[],sec:{},sc:[],jg:{},em:Date.now(),...p});
let S={fichas:[fichaNova({id:'primeira',em:0,novo:true})],atual:'primeira',casa:[],casaEm:0,apagados:{},jogo:false},passo=0,volta=[];
let fichaV=null;
const P=()=>fichaV||S.fichas.find(f=>f.id===S.atual)||S.fichas[0];

/* confere tudo o que vem de arquivo, nuvem ou memória do navegador */
const str=(v,n=80)=>typeof v==='string'?v.slice(0,n):typeof v==='number'?String(v):'',vet=v=>Array.isArray(v)?v:[],obj=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};
const chaves=(o,f,mx=80)=>{const r={};for(const[k,v]of Object.entries(obj(o)).slice(0,mx)){if(/^(__proto__|constructor|prototype)$/.test(k))continue;const x=f(v,k);if(x!=null&&x!=='')r[k.slice(0,170)]=x}return r};
const FIGURA=/^data:image\/(webp|png|jpeg);base64,[A-Za-z0-9+/=]+$/;
/* as fichas guardadas com o nome antigo das raças passam para o do livro */
function certa(f){
 f=obj(f);{const t=JSON.stringify(f);if(/Genasis de (Água|Fogo)/.test(t))f=JSON.parse(t.replace(/Genasis de (Água|Fogo)/g,(_,a)=>a==='Água'?'Genasis da Água':'Genasis do Fogo'))}const r=fichaNova({id:str(f.id,40)||id(),em:Number(f.em)||0});if(f.novo)r.novo=true;
 for(const k of['n','jog','raca','classe','origem','deus'])r[k]=str(f[k]);r.conc=str(f.conc,300);r.niv=N(f.niv,1,1,20);r.pd=N(f.pd,0,0,6);r.dv=vet(f.dv).filter(x=>x&&x.d&&x.d!==r.deus).map(x=>({d:str(x.d),n:N(x.n,0,0,6)})).filter((x,i,l)=>l.findIndex(y=>y.d===x.d)===i).slice(0,40);r.cap=N(f.cap,0,0,99);r.prx=N(f.prx,0,-999999,9999999);if(N(f.nd,0,0,20))r.nd=N(f.nd,0,0,20);
 r.cor=/^#[0-9a-f]{6}$/i.test(f.cor)?f.cor:'';r.img=typeof f.img==='string'&&f.img.length<400000&&FIGURA.test(f.img)?f.img:'';r.livre=!!f.livre;r.solto=!!f.solto;
 r.at=chaves(f.at,(v,k)=>ATN[k]&&Number.isFinite(v)?N(v,0,-9,12):null);r.mais=vet(f.mais).filter(k=>ATN[k]).slice(0,2);r.sobe=chaves(f.sobe,(v,k)=>NAT.includes(+k)?vet(v).filter(x=>ATN[x]).slice(0,2):null);
 r.pe=chaves(f.pe,v=>N(v,0,0,5)||null);r.ofa=chaves(f.ofa,v=>ATN[v]?v:null);r.opl=vet(f.opl).map(x=>str(x,40)).filter(Boolean).slice(0,2);r.tr=vet(f.tr).map(x=>str(x,60)).filter(Boolean).slice(0,40);
 r.op=chaves(f.op,v=>vet(v).map(x=>str(x,120)).slice(0,30));r.po=chaves(f.po,v=>str(v,90));r.ex=vet(f.ex).map(x=>str(x,90)).filter(Boolean).slice(0,60);r.mg=vet(f.mg).map(x=>str(x,80)).filter(Boolean).slice(0,120);
 r.it=vet(f.it).slice(0,200).map(i=>{i=obj(i);const o={id:str(i.id,40)||id(),n:str(i.n,90)||'Item',q:N(i.q,1,1,999)};if(i.g)o.g=str(i.g,10)||'1';if(i.u)o.u=true;const e=certoEdItem(i.ed)||{};if(i.pr!=null&&e.pr==null)e.pr=N(i.pr,0,0);if(i.e!=null&&e.es==null)e.es=String(Math.max(0,Math.min(50,Number(i.e)||0)));if(i.d&&!e.d)e.d=str(i.d,3000);if(Object.keys(e).length)o.ed=e;return o});
 r.leg=certoLeg(f.leg);r.tx=chaves(f.tx,v=>str(v,6000));certaMais(r,f);return r}
const certoB=b=>vet(b).slice(0,12).map(x=>[str(x?.[0],60),str(x?.[1],40)]).filter(x=>x[0]&&x[1]);
const limpaV=o=>{for(const k in o)if(o[k]==null||o[k]===false||Array.isArray(o[k])&&!o[k].length)delete o[k];return o};
const txN=(v,n)=>v==null?null:str(v,n);
function certoEd(v){v=obj(v);const o=limpaV({n:txN(v.n,90)||null,d:txN(v.d,9000),x:txN(v.x,9000),f:v.f?vet(v.f).slice(0,12).map(x=>[str(x?.[0],40),str(x?.[1],120)]):null,b:certoB(v.b),off:!!v.off,sb:!!v.sb,at:txN(v.at,20)||null,da:txN(v.da,60),bd:txN(v.bd,20)||null,pe:txN(v.pe,40)||null,ak:txN(v.ak,8)||null,mc:N(v.mc,0,-9,18)||null,xc:N(v.xc,0,-9,9)||null,sg:v.sg==null||v.sg===''?null:N(v.sg,5,0,30)});return Object.keys(o).length?o:null}
function certoEdItem(v){if(!v||typeof v!=='object')return null;v=obj(v);const a=v.am&&typeof v.am==='object'?v.am:null;return limpaV({n:txN(v.n,90)||null,g:txN(v.g,40)||null,pr:v.pr==null?null:N(v.pr,0,0),es:txN(v.es,8),d:txN(v.d,4000),da:txN(v.da,60),rn:v.rn==null?null:N(v.rn,0,0,99),pe:txN(v.pe,40)||null,ak:txN(v.ak,8)||null,at:txN(v.at,20)||null,bd:txN(v.bd,20)||null,mc:N(v.mc,0,-9,18)||null,xc:N(v.xc,0,-9,9)||null,sg:v.sg==null||v.sg===''?null:N(v.sg,5,0,30),tr:['s','n'].includes(v.tr)?v.tr:null,sb:!!v.sb,lg:!!v.lg,ml:certoMl(v.ml),b:certoB(v.b),am:a?limpaV({esc:a.esc==null?null:N(a.esc,0,-20,50),b:a.b==null?null:N(a.b,0,-20,99),agi:!!a.agi,mx:N(a.mx,99,-9,99)}):null})}
function certaCr(x){x=obj(x);const o={id:str(x.id,40)||id(),t:Object.hasOwn(MODELO,x.t)?x.t:'livre',n:str(x.n,80),a:chaves(x.a,(v,k)=>ATN[k]?N(v,0,-9,20):null),tam:str(x.tam,20),tip:str(x.tip,30),des:str(x.des,200),ak:str(x.ak,8),cor:str(x.cor,12),lg:!!x.lg,dt:str(x.dt,30),nv:N(x.nv,1,1,30),hb:vet(x.hb).slice(0,40).map(h=>str(h,90)).filter(Boolean),d:str(x.d,9000),fx:chaves(x.fx,v=>str(v,60)||null)};if(typeof x.img==='string'&&x.img.length<24001&&FIGURA.test(x.img))o.img=x.img;return o}
/* tudo o que a pessoa mudou à mão nesta ficha */
function certaMais(r,f){
 r.ed=chaves(f.ed,certoEd,500);r.hb=vet(f.hb).slice(0,120).map(x=>({id:str(x?.id,40)||id(),...(certoEd(x)||{})})).filter(x=>x.n);
 r.bn=vet(f.bn).slice(0,120).map(x=>({id:str(x?.id,40)||id(),n:str(x?.n,80)||'Bônus',k:str(x?.k,60),v:str(x?.v,40),on:x?.on!==false})).filter(x=>x.k&&x.v);
 for(const[k,v]of Object.entries(chaves(f.aj,v=>N(v,0,-9999,9999)||null)))r.bn.push({id:id(),n:'Ajuste da mesa',k,v:String(v),on:true});
 r.fx=chaves(f.fx,v=>v===''||v==null?null:N(v,0,-9999,99999),200);r.cb=chaves(f.cb,(v,k)=>['pv0','pv1','pm0','pm1'].includes(k)?N(v,0,-99,999):['dt','conj'].includes(k)&&ATN[v]?v:null);
 r.aq=vet(f.aq).slice(0,40).map(x=>({id:str(x?.id,40)||id(),n:str(x?.n,80)||'Ataque',pe:str(x?.pe,40)||'Luta',ak:str(x?.ak,8),at:str(x?.at,20),da:str(x?.da,60),bd:str(x?.bd,20),mc:N(x?.mc,0,-9,18),xc:N(x?.xc,0,-9,9),...(x?.sg==null||x.sg===''?{}:{sg:N(x.sg,5,0,30)}),d:str(x?.d,2000)}));r.jg=certoJg(f.jg);
 r.tc=chaves(f.tc,v=>typeof v==='string'?v.slice(0,400):null);r.tn=vet(f.tn).slice(0,40).map(x=>({n:str(x?.n,60),v:str(x?.v,300)})).filter(x=>x.n);
 r.px=vet(f.px).slice(0,40).map(x=>({n:str(x?.n,40),k:ATN[x?.k]?x.k:'int'})).filter(x=>x.n&&!(x.n in PER));
 r.cr=vet(f.cr).slice(0,40).map(certaCr);r.sec=chaves(f.sec,v=>{v=obj(v);const o=limpaV({n:txN(v.n,60)||null,off:!!v.off});return Object.keys(o).length?o:null});r.sc=vet(f.sc).slice(0,20).map(x=>({id:str(x?.id,40)||id(),n:str(x?.n,60)||'Seção',d:str(x?.d,9000)}));
 for(const k in r.op)for(const[z,t]of[[':animal','besta'],[':criatura','invoc'],[':corcel','corcel']])if(k.endsWith(z)){for(const n of r.op[k])if(n)r.cr.push(certaCr({t,n}));delete r.op[k]}}
/* o estado da sessão: o que gastou, condições, contadores e rolagens guardadas */
const RES=['','turno','cena','descanso'],SECJ=['vit','kl','lig','tur','cond','cont','dado','per','atq','cr','leg','pod','fe','mag','bol','not','hist'];
function certoJg(j){j=obj(j);if(!Object.keys(j).length)return{};const n=(v,a=-99999,b=99999)=>N(v,0,a,b),o={pv:n(j.pv),pm:n(j.pm),san:n(j.san),ba:n(j.ba,0),mi:n(j.mi,0,99),tn:n(j.tn,0),at:n(j.at,0,99),al:n(j.al,0,99),pt:n(j.pt,0),ac:n(j.ac,0,20),re:n(j.re,0,9),cf:!!j.cf,co:str(j.co,90),lu:['v','a'].includes(j.lu)?j.lu:'',lz:['v','a'].includes(j.lz)?j.lz:'',mo:[0,1].map(i=>N(j.mo?.[i],0,0,9))};
 o.us=chaves(j.us,v=>{const q=N(v?.[0],0,0,99),d=str(v?.[1],20);return q?[q,d]:null},300);o.cd=vet(j.cd).slice(0,60).map(x=>({n:str(x?.n,60),q:N(x?.q,1,1,99)})).filter(x=>x.n);
 o.cp=vet(j.cp).slice(0,60).map(x=>({id:str(x?.id,40)||id(),n:str(x?.n,60)||'Efeito',d:str(x?.d,3000),q:N(x?.q,1,1,99),rv:['v','d'].includes(x?.rv)?x.rv:'',re:str(x?.re,60)||'tudo',mo:str(x?.mo,20),on:x?.on!==false}));
 o.ct=vet(j.ct).slice(0,60).map(x=>({id:str(x?.id,40)||id(),n:str(x?.n,60)||'Contador',v:n(x?.v),m:x?.m==null||x.m===''?null:n(x.m),z:RES.includes(x?.z)?x.z:'',ch:!!x?.ch}));
 o.cx=chaves(j.cx,v=>v===''||v==null?null:n(v));o.cr=chaves(j.cr,v=>n(v)||null);o.rl=vet(j.rl).slice(0,60).map(x=>({id:str(x?.id,40)||id(),n:str(x?.n,60)||'Rolagem',f:str(x?.f,90)})).filter(x=>x.f);o.fora=vet(j.fora).map(x=>str(x,60)).filter(Boolean).slice(0,60);
 o.op=chaves(j.op,(v,k)=>['semCond','semSeg','semLim'].includes(k)&&v?true:null);if(j.kl)o.kl=certoKl(j.kl);return o}
function certaCasa(l){return vet(l).slice(0,300).map(x=>{x=obj(x);return Object.hasOwn(CASA,x.c)?{id:str(x.id,40)||id(),c:x.c,v:chaves(x.v,v=>str(v,20000))}:null}).filter(x=>x&&x.v.n)}

/* guardar: neste aparelho e, na página do Claude, também na conta de cada pessoa */
let tS,cheio=false;
function guarda(){try{localStorage.setItem(LS,JSON.stringify(S));cheio=false}catch{if(!cheio)recado('A memória deste navegador encheu ou está bloqueada. Salve a ficha em arquivo.');cheio=true}}
function salva(){const p=P();p.em=Date.now();delete p.novo;clearTimeout(tS);tS=setTimeout(guarda,150);nuvemDepois()}
addEventListener('pagehide',guarda);
/* outra aba do mesmo navegador mexeu nas fichas: fica a versão mais nova de cada uma */
addEventListener('storage',e=>{if(e.key!==LS||!e.newValue)return;try{const q=JSON.parse(e.newValue);let m=false;for(const[k,t]of Object.entries(obj(q.apagados)))if(!(S.apagados[k]>=t))S.apagados[k]=Number(t)||0;for(const x of vet(q.fichas)){const i=S.fichas.findIndex(y=>y.id===x?.id);if(i<0){if(x.em&&!(S.apagados[x.id]>=x.em)){S.fichas.push(certa(x));m=true}}else if(x.em>S.fichas[i].em){S.fichas[i]=certa(x);m=true}}if(q.casaEm>S.casaEm){S.casa=certaCasa(q.casa);S.casaEm=q.casaEm;junta();m=true}if(m&&!$('dlg').open)desenha()}catch{}});
let avisou=false,col=null,tN,mandando=false,visto={};
async function nuvem(){
 if(!window.claude?.use)return;
 try{const[db,u]=await Promise.all([claude.use('db'),claude.use('user')]);const eu=u&&await u.id();if(!db||!eu)return;const c=db.collection('data/users/'+eu),r=await c.get();if(r.metadata?.fromCache)return;
  let mudou=false;const la={};
  for(const s of r.docs){const v=s.data();if(!v)continue;try{const j=JSON.parse(v.j||'{}');if(s.id==='apagados'){for(const[a,t]of Object.entries(j))if(!(S.apagados[a]>=t))S.apagados[a]=t}else if(s.id==='casa'){visto.casa=j.em;if(j.em>S.casaEm){S.casa=certaCasa(j.l);S.casaEm=j.em;junta();mudou=true}}else if(s.id.startsWith('ficha-'))la[s.id.slice(6)]=certa(j)}catch{}}
  for(const[k,m]of Object.entries(la)){visto[k]=m.em;const i=S.fichas.findIndex(x=>x.id===k);if((S.apagados[k]||0)>=m.em)continue;if(i<0){S.fichas.push(m);mudou=true}else if(m.em>S.fichas[i].em||S.fichas[i].novo){S.fichas[i]=m;volta=[];mudou=true}}
  const n=S.fichas.length;S.fichas=S.fichas.filter(m=>!(S.apagados[m.id]&&S.apagados[m.id]>=m.em));if(S.fichas.length>1&&Object.keys(la).length)S.fichas=S.fichas.filter(m=>!m.novo);if(!S.fichas.length)S.fichas=[fichaNova()];if(n!==S.fichas.length)mudou=true;
  if(!S.fichas.some(m=>m.id===S.atual))S.atual=S.fichas[0].id;col=c;if(mudou){guarda();if(!$('dlg').open)desenha()}nuvemDepois()}catch{}}
function nuvemDepois(){if(!col)return;clearTimeout(tN);tN=setTimeout(mandaNuvem,2500)}
const falta1=()=>S.fichas.some(m=>m.em&&visto[m.id]!==m.em)||S.casaEm&&visto.casa!==S.casaEm;
async function mandaNuvem(){if(!col||mandando)return;mandando=true;let ok=true;
 try{for(const m of S.fichas)if(m.em&&visto[m.id]!==m.em){const e=m.em;try{await col.doc('ficha-'+m.id).set({j:JSON.stringify(m)});visto[m.id]=e}catch{ok=false}}
  if(S.casaEm&&visto.casa!==S.casaEm){const e=S.casaEm;await col.doc('casa').set({j:JSON.stringify({l:S.casa,em:e})});visto.casa=e}
  const a=JSON.stringify(S.apagados);if(a!=='{}'&&visto['*']!==a){await col.doc('apagados').set({j:a});for(const k in S.apagados)if(visto[k]&&!S.fichas.some(m=>m.id===k)){await col.doc('ficha-'+k).delete();delete visto[k]}visto['*']=a}
 }catch{ok=false}finally{mandando=false}if(falta1()){if(ok)nuvemDepois();else{clearTimeout(tN);tN=setTimeout(mandaNuvem,30000);if(!avisou){avisou=true;recado('A sua conta não aceitou a última mudança. Ela ficou neste aparelho, e vou tentar de novo.')}}}else avisou=false}

const estado=()=>JSON.stringify([S.atual,P()]);
let semVolta=false;const umPasso=f=>{antes();semVolta=true;try{f()}finally{semVolta=false}};
function antes(){if(semVolta)return;volta.push(estado());if(volta.length>30)volta.shift()}
function muda(f,sem){antes();f(P());salva();if(!sem)desenha()}
function desfaz(){while(volta.length){const[i,f]=JSON.parse(volta.pop()),k=S.fichas.findIndex(x=>x.id===i);if(k<0||i!==S.atual)continue;S.fichas[k]=f;salva();desenha();return recado('Desfeito.')}recado('Nada para desfazer.')}
let tR;const rEl=$('recado');function recado(t,acao){const r=rEl;($('dlg').open?$('dlg'):document.body).append(r);r.replaceChildren(h('span',{textContent:t+' '}),...(acao?[bt('Desfazer','fino',()=>{r.hidden=true;typeof acao==='function'?acao():desfaz()})]:[]));r.hidden=false;clearTimeout(tR);tR=setTimeout(()=>r.hidden=true,acao?7000:3600)}

/* texto das regras, sempre como texto e nunca como código */
function texto(t){return textoB(t).map(x=>/Fogo|Água|Terra|Luz|Trevas/.test(x.textContent)?comEl(x):x)}
function textoB(t){return String(t||'').split('\n').filter(Boolean).map(l=>{if(l.startsWith('# '))return h('h4',{className:'tit4'},...fmtIn(l.slice(2)));const s=/^[→➤•]/.test(l);if(s)l=l.slice(1).trim();const m=!temFmt(l)&&l.match(/^((?:\(Passiva\) )?[^:.]{2,64}(?:\([^)]*\))?[:.])\s+(.*)$/s);return s&&m?h('p',{className:'sub'},h('b',{textContent:m[1]+' '}),m[2]):h('p',{className:s?'sub':''},...fmtIn(l))})}
const habil=(n,d,de)=>h('div',{className:'hab'},h('h3',{},n,de?h('span',{className:'fraca',style:'font-weight:500',textContent:'  '+de}):''),...texto(d));
const opcoes=t=>[...String(t).matchAll(/^→ ([^\n]+?):\s+([^\n]+)/gm)].map(m=>({n:m[1].trim(),d:m[2]}));

/* janela e campos */
let tokJ=0;
function janela(tit,...k){tokJ++;const J=$('dlg'),ab=J.open;J.style.removeProperty('--c');J.replaceChildren(h('div',{className:'dtop'},h('h2',{id:'dlgt',textContent:tit}),bt('Fechar','fino',()=>J.close(),{'data-k':'fecha'})),h('div',{className:'pilha'},...k));if(!ab)J.showModal();J.scrollTop=0;return J}
const fecha=()=>$('dlg').close();
/* se a pessoa ainda está com o botão do mouse apertado, espera o clique terminar antes de redesenhar */
let aperta=false,redes=false,fila=null,tAp;
const solta=()=>{if(!aperta)return;aperta=false;clearTimeout(tAp);if(redes||fila)setTimeout(()=>{const f=fila;fila=null;if(redes)desenha();f?.()})};
addEventListener('pointerdown',()=>{aperta=true;clearTimeout(tAp);tAp=setTimeout(solta,700)},true);for(const e of['pointerup','pointercancel'])addEventListener(e,solta,true);
addEventListener('change',e=>{if(e.target.matches?.('select,[type=checkbox],[type=file],[type=color]'))solta()},true);
function refaz(f){const t=tokJ,g=()=>{if($('dlg').open&&tokJ===t){const y=$('dlg').scrollTop,k=document.activeElement?.dataset?.k;f();$('dlg').scrollTop=y;if(k)$('dlg').querySelector(`[data-k="${CSS.escape(k)}"]`)?.focus({preventScroll:true})}};if(aperta)fila=g;else if(window.event?.type==='change')setTimeout(g);else g()}
function certeza(b,f){let t;b.onclick=()=>{if(b.classList.contains('certeza')){clearTimeout(t);return f()}const x=b.textContent;b.classList.add('certeza');b.textContent='Tem certeza?';t=setTimeout(()=>{b.classList.remove('certeza');b.textContent=x},3000)};return b}
const campo=(rot,el,st)=>{if(el?.rico){el.querySelector('.ricoe').setAttribute('aria-label',rot);return h('div',{className:'campo',style:st},h('span',{textContent:rot,onclick(){el.focus()}}),el)}return h('label',{className:'campo',style:st},h('span',{textContent:rot}),el)};
const numero=(v,p={})=>h('input',{type:'number',inputMode:p.min>=0?'numeric':null,value:v??'',onfocus(){this.select()},...p});
const escolhe=(l,v,f,p={})=>h('select',{onchange(e){f(e.target.value)},...p},...l.map(x=>{const[a,b]=Array.isArray(x)?x:[x,x];return h('option',{value:a,textContent:b,selected:String(a)===String(v)})}));
const marca=(rot,v,f,p={})=>h('label',{className:'ch'},h('input',{type:'checkbox',checked:!!v,onchange(e){f(e.target.checked)},...p}),h('span',{textContent:rot}));

/* cor da classe escurecida até dar leitura no papel */
const lum=x=>{const c=[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const legivel=x=>{for(let k=0;k<30&&(.885+.05)/(lum(x)+.05)<5.2;k++)x='#'+[1,3,5].map(i=>Math.round(parseInt(x.slice(i,i+2),16)*.93).toString(16).padStart(2,'0')).join('');return x};
const corDe=p=>legivel(p.cor||acha('classe',p.classe)?.cor||'#1f6f73');
