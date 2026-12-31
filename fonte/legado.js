
/* ===== Item Legado: habilidade original, as desbloqueadas e as assimiladas, cada uma com as mudanças das duas luas ===== */
function certoLeg(f){f=obj(f);const r=chaves(f,(v,k)=>['cn','cp','cv','hab','asm'].includes(k)?null:str(v,3000)),um=(x,ch)=>{x=obj(x);const o={id:str(x.id,40)||id()};for(const k of ch){const v=str(x[k],['d','v','a'].includes(k)?3000:120);if(v)o[k]=v}if(o.t&&!['Passiva','Ativa'].includes(o.t))delete o.t;return o};
 r.hab=vet(f.hab).slice(0,20).map(x=>um(x,['n','t','d','v','a']));r.asm=vet(f.asm).slice(0,20).map(x=>um(x,['i','q','n','t','d','v','a']));
 /* antes, as desbloqueadas eram um texto só */if(r.mais){r.hab.push({id:'antiga',n:'Desbloqueadas',d:r.mais});delete r.mais}
 for(const k of['hab','asm'])if(!r[k].length)delete r[k];return r}
const LUAS=[['v','fla','Flamyra','Lua Vermelha'],['a','eud','Eudora','Lua Azul']];
/* todas as habilidades de Legado escritas, prontas para ler */
function habsLeg(p){const L=p.leg,ve=x=>x.n||x.d||x.v||x.a;return[...(L.hn||L.hd||L.hv||L.ha?[{k:'leg:o',n:L.hn||'Habilidade original',t:'Passiva',d:L.hd,v:L.hv,a:L.ha,g:'o'}]:[]),...vet(L.hab).filter(ve).map(x=>({...x,k:'leg:'+x.id,n:x.n||'Habilidade desbloqueada',g:'d'})),...vet(L.asm).filter(x=>x.i||ve(x)).map(x=>({...x,k:'leg:'+x.id,n:x.n||x.i||'Habilidade assimilada',de:x.i&&x.n?`de ${x.i}`:'',g:'a'}))]}
const temLeg=p=>!!(p.leg.n||habsLeg(p).length);
const limAsm=c=>c.tem.some(x=>x.n==='Sobrecarga de Relíquia')?4:3;
const luasVe=x=>LUAS.filter(l=>x[l[0]]).map(([k,c,n])=>h('p',{className:'luav '+c},h('b',{textContent:n+'. '}),h('span',{},...fmtBloco(x[k]))));
/* um cartão que abre e fecha, com o texto e os dois espaços das luas */
function cartaoLeg(ch,o){const{p,x,tit,sub,pega,mexe:mx,tira}=o,al=q=>pega(q)||{},T=(k,r,z={})=>txt(k,r,{...z,al,pre:x.id||'o'}),[kn,kd,kv,ka]=ch,ab=aberta('lg-'+(x.id||'o'),!x[kd]);
 return h('details',{className:'leghab',open:ab,'data-lg':x.id||'o',ontoggle(e){poeAberta('lg-'+(x.id||'o'),e.target.open)}},h('summary',{},h('b',{textContent:tit}),sub?h('span',{className:'fraca',textContent:' '+sub}):'',h('span',{className:'lpts'},...[[kv,'fla','Flamyra'],[ka,'eud','Eudora']].filter(l=>x[l[0]]).map(l=>h('i',{className:l[1],title:'Tem modificação de '+l[2],role:'img','aria-label':'Tem modificação de '+l[2]})))),
  h('div',{className:'pilha'},h('div',{className:'campos'},...(o.item?[T('i','Nome do item assimilado',{mx:120}),T('q','De quem era')]:[]),T(kn,o.rn,{mx:120}),mx?campo('Tipo',escolhe([['','Escolher'],['Passiva','Passiva'],['Ativa','Ativa']],x.t||'',v=>muda(q=>{const y=pega(q);if(y)y.t=v}),{'data-k':'lgt-'+x.id})):''),
   T(kd,o.rd,{area:3}),h('div',{className:'luas'},...[[kv,...LUAS[0].slice(1),'Mais ofensiva'],[ka,...LUAS[1].slice(1),'Mais defensiva']].map(([k,c,n,l,ph])=>h('div',{className:'lua '+c},T(k,`${n}, ${l}`,{area:2,ph:`${ph} quando a lua desperta`})))),
   tira?h('div',{},bt('Tirar esta habilidade','fino',tira,{'data-k':'lgx-'+x.id})):''))}
function partesLeg(p,c){const L=p.leg,hab=vet(L.hab),asm=vet(L.asm),mx=limAsm(c),
 lista=(k,x,o)=>cartaoLeg(['n','d','v','a'],{p,x,rn:'Nome da habilidade',mexe:true,pega:q=>vet(q.leg[k]).find(y=>y.id===x.id),tira(){muda(q=>{q.leg[k]=q.leg[k].filter(y=>y.id!==x.id);if(!q.leg[k].length)delete q.leg[k]});recado((o.tit||'Habilidade')+' saiu da ficha.',true)},...o}),
 poe=k=>()=>{const n=id();muda(q=>{(q.leg[k]||=[]).push({id:n})});const e=document.querySelector(`[data-lg="${n}"]`);e?.scrollIntoView({block:'nearest'});e?.querySelector('input')?.focus({preventScroll:true})};
 return[papel('Habilidades do Legado',h('p',{className:'fraca',textContent:'Cada habilidade tem um espaço vermelho para o que Flamyra muda nela e um azul para o que Eudora muda.'}),
   cartaoLeg(['hn','hd','hv','ha'],{p,x:{...L,id:''},tit:L.hn||'Habilidade original',sub:'Original, passiva',rn:'Nome da habilidade',rd:'O que a habilidade faz',pega:q=>q.leg}),
   ...hab.map((x,i)=>lista('hab',x,{tit:x.n||`Habilidade desbloqueada ${i+1}`,sub:['Desbloqueada',x.t&&x.t.toLowerCase()].filter(Boolean).join(', '),rd:'O que a habilidade faz'})),
   h('div',{className:'lin'},bt('Adicionar habilidade desbloqueada','fino',poe('hab'),{'data-k':'lg-hab'}),h('span',{className:'fraca',textContent:`${hab.length} de 3 pelos objetivos do Mestre`}))),
  papel('Itens Legados assimilados',h('p',{className:'fraca',textContent:'Itens menores ligados à alma. Cada um dá a habilidade original dele, em uma versão mais fraca.'}),
   ...asm.map((x,i)=>lista('asm',x,{item:true,tit:x.i||`Item assimilado ${i+1}`,sub:[x.n,x.t&&x.t.toLowerCase()].filter(Boolean).join(', '),rd:'O que ela faz, na versão enfraquecida'})),
   h('div',{className:'lin'},bt('Assimilar um item','fino',poe('asm'),{'data-k':'lg-asm'}),h('span',{className:asm.length>mx?'passou':'fraca',textContent:`${asm.length} de ${mx} assimilados`})))]}
/* no Modo de Jogo */
function jogoLeg(p){const l=habsLeg(p),R={o:'Habilidade original',d:'Desbloqueadas',a:'Assimiladas'};return Object.keys(R).flatMap(g=>{const q=l.filter(x=>x.g===g);return q.length?[h('h3',{className:'legt',textContent:g==='o'?(p.leg.n||R.o):R[g]}),...q.map(x=>{const e=linhaUso(x.n,x.d||'',leUso(x.d||''),x.k,()=>{poeAberta('lg-'+(x.id||'o'),true);entra(false);vai(9)},[x.t,x.de].filter(Boolean).join(', '));if(!x.v&&!x.a)return e;return h('div',{className:'usoL'},e,...LUAS.filter(k=>x[k[0]]).map(([k,c,n])=>h('div',{className:'luav '+c},h('p',{},h('b',{textContent:n+'. '}),h('span',{},...fmtBloco(x[k]))),(z=>z.length?h('div',{className:'lin'},...z):'')(chips(`${x.n}, ${n}`,x[k])))))})]:[]})}
/* a barra de formatação das luas só aparece em uso, e fica, para nada pular na hora do toque */
document.addEventListener('focusin',e=>e.target.closest?.('.lua')?.classList.add('usa'));
