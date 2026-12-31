
/* ===== o céu de hoje: a data e as luas do Calendário, as mesmas contas de lá ===== */
const Ceu=(()=>{const mod=(a,b)=>((a%b)+b)%b,id=()=>Math.random().toString(36).slice(2,9);
/*CEU*/
return{certo,abs,deAbs,diaSem,luaEm,visto,forma,lua,FASES,MOEDA,usa(c){S={cals:[c],atual:c.id,off:[]};return c}}})();
const LSC='legados-calendario';let baseC=null;
fetch('../calendario/dados.json').then(r=>r.json()).then(j=>{baseC=j.cal;if(cp&&mestre()){mandaM();pintaCeu()}}).catch(()=>{});
const leCal=()=>{let g=null;try{g=JSON.parse(localStorage.getItem(LSC))}catch{}const l=vet(g?.cals),i=l.some(x=>x?.id===g?.atual)?g.atual:'choisi',c=l.find(x=>x?.id===i)||baseC;return{g:obj(g),l,c}};
const certoCeu=o=>{o=obj(o);if(!o.t)return null;return{t:str(o.t,80),s:str(o.s,120),l:vet(o.l).slice(0,6).map(x=>({n:str(x?.n,30)||'Lua',c:/^#[0-9a-f]{6}$/i.test(x?.c)?x.c:'#8899aa',q:N(x?.q,28,2,999),f:Math.max(0,Math.min(.9999,Number(x?.f)||0)),k:N(x?.k,0,0,3),v:str(x?.v,30)}))}};
/* o Mestre lê do Calendário deste navegador; quem joga recebe pronto */
function ceuHoje(){if(!cp||cp.cfg.ceu===false)return null;if(!mestre())return cp.ceu;const{c:x}=leCal();if(!x)return null;const c=Ceu.usa(Ceu.certo(x)),g=c.cfg,n=Ceu.abs(c.hoje),m=g.meses[c.hoje.m-1];
 return certoCeu({t:`${c.hoje.d} do ${m[0]}`.replace(/ do (?!Mês|Ciclo)/,' de '),s:`${g.sem[Ceu.diaSem(n)][0]}, ${g.est[m[2]][0].toLowerCase()} de ${c.hoje.a} ${g.era}`.trim(),l:g.luas.map(l=>{const y=Ceu.luaEm(l,n);return{n:l[0],c:l[1],q:l[2],f:y.f,k:y.k,v:l[4]}})})}
const cheia=l=>Ceu.forma(l.f,l.q)===4;
function pintaCeu(){const e=$('ceuC');if(!cp)return;const c=ceuHoje(),ch=c?.l.filter(cheia)||[],b=document.body;b.classList.toggle('noite',!!ch.length);b.style.setProperty('--n1',ch[0]?.c||'transparent');b.style.setProperty('--n2',(ch[1]||ch[0])?.c||'transparent');if(!e)return;e.hidden=!c;if(!c)return;
 const at=document.activeElement===e;e.replaceChildren(...c.l.map(l=>Ceu.lua(l.f,l.q,11,l.c)),h('span',{textContent:ch.length?ch.map(l=>l.n).join(' e ')+(ch.length>1?' cheias':' cheia'):c.t}));e.setAttribute('aria-label',`O céu de hoje, ${c.t}. ${c.l.map(l=>`${l.n}: ${Ceu.visto(l.f,l.q)}`).join('. ')}`);if(at)e.focus({preventScroll:true})}
const SOBRE={Flamyra:'É sob esta luz que despertam os Itens Legado movidos pelo estresse e pela fúria, e os Gnolls saem para caçar.',Eudora:'As marés sobem, e despertam os Itens Legado movidos pela apatia e pela melancolia.'};
function verCeu(){const c=ceuHoje();if(!c)return;janela('O céu de hoje',h('p',{},h('b',{textContent:c.t}),h('br'),c.s),h('div',{className:'ceuG'},...c.l.map(l=>h('div',{style:'--l:'+l.c,className:cheia(l)?'ch1':''},Ceu.lua(l.f,l.q,50,l.c),h('h3',{textContent:l.n}),h('p',{textContent:Ceu.visto(l.f,l.q)[0].toUpperCase()+Ceu.visto(l.f,l.q).slice(1)}),l.v?h('p',{className:'fraca',textContent:`Viagem ${l.v}: fase ${Ceu.FASES[l.k].toLowerCase()}, ${Ceu.MOEDA[l.k]}`}):'',cheia(l)&&SOBRE[l.n]?h('p',{textContent:SOBRE[l.n]}):''))),
 mestre()?h('div',{className:'lin'},bt('Voltar um dia','fino',()=>passaDia(-1),{'data-k':'ced'}),bt('Passar um dia','cheio',()=>passaDia(1),{'data-k':'cep'}),h('a',{className:'fino',href:'../calendario/',target:'_blank',rel:'noopener',textContent:'Abrir o Calendário'})):'')}
function andaDia(q){const{g,l,c:x}=leCal();if(!x)return;const c=Ceu.usa(Ceu.certo(x)),n=Ceu.abs(c.hoje)+q;if(n<0)return;const d={...x,hoje:Ceu.deAbs(n),mex:true},i=l.findIndex(y=>y?.id===x.id),cs=i<0?[d,...l]:l.map((y,k)=>k===i?d:y);
 try{localStorage.setItem(LSC,JSON.stringify({v:1,atual:x.id,off:vet(g.off),cals:cs}))}catch{return recado('Não consegui guardar neste navegador.')}mandaM();pintaCeu();return true}
function passaDia(q){if(!andaDia(q))return;const k=document.activeElement?.dataset?.k;verCeu();document.querySelector(`dialog [data-k="${k}"]`)?.focus({preventScroll:true})}
addEventListener('storage',e=>{if(e.key===LSC&&cp&&mestre()){mandaM();pintaCeu()}});
