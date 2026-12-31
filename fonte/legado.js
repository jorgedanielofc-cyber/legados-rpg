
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
/* no Modo de Jogo: com uma lua desperta, só a parte dela aparece, e a original vira Ativa */
function jogoLeg(p){const l=habsLeg(p),lu=jg(p).lu,R={o:'Habilidade original',d:'Desbloqueadas',a:'Assimiladas'},ed=x=>window.CAMP?null:()=>{poeAberta('lg-'+(x.id||'o'),true);entra(false);vai(9)};return Object.keys(R).flatMap(g=>{const q=l.filter(x=>x.g===g);return q.length?[h('h3',{className:'legt',textContent:g==='o'?(p.leg.n||R.o):R[g]}),...q.map(x=>{const e=linhaUso(x.n,x.d||'',leUso(x.d||''),x.k,ed(x),[g==='o'&&lu?'Ativa agora':x.t,x.de].filter(Boolean).join(', ')),m=(lu?[lu]:['v','a']).filter(k=>x[k]);return m.length?h('div',{className:'usoL'},e,...m.map(k=>luaJ(x,k))):e})]:[]})}
/* a barra de formatação das luas só aparece em uso, e fica, para nada pular na hora do toque */
document.addEventListener('focusin',e=>e.target.closest?.('.lua')?.classList.add('usa'));

/* ===== Despertar das Luas =====
   ● para despertar, 2 de Sanidade no início de cada turno; acaba no fim do combate, quando o sentimento passa
   ou com ●● e Lucidez contra 14 + DTP. Sanidade zerada deixa Ensandecido (Flamyra) ou Melancólico (Eudora) */
const NLUA=k=>k==='v'?{n:'Flamyra',l:'Lua Vermelha',c:'fla',cd:'Ensandecido',fim:'até cair Inconsciente ou ser contido'}:{n:'Eudora',l:'Lua Azul',c:'eud',cd:'Melancólico',fim:'até receber tratamento ou recuperar a mente'};
const bolaL=c=>h('i',{className:'lbola '+c,'aria-hidden':'true'});
function desperta(k){const a=agora(),L=NLUA(k),x=habsLeg(P()).filter(y=>y[k]).map(y=>y.n);if(a.sanm>0&&a.san<=0)return recado('Com a Sanidade zerada não dá para despertar.');
 joga(j=>{j.lu=k;if(j.tn)j.ac=Math.min(20,j.ac+1)},true);if($('dlg').open)fecha();
 mostra({tipo:'lua',lua:k,tit:`${L.l} desperta`,linhas:['A habilidade original agora é Ativa.',...(x.length?[`${L.n} muda: ${x.join(', ')}.`]:[]),'No início de cada turno seu, 2 de Sanidade.']},[`Despertar de ${L.n}`,k==='v'?'A Lua Vermelha responde à fúria.':'A Lua Azul responde à melancolia.']);desenha();try{navigator.vibrate?.([60,40,160])}catch{}}
function encerraLua(m){const k=jg().lu;if(!k)return;joga(j=>{j.lu=''},true);anota('Despertar encerrado',m);desenha();recado(`${NLUA(k).l}: despertar encerrado.`,true)}
function querEncerrar(){const L=NLUA(jg().lu),dt=14+Math.ceil(P().niv/2),x=K.per.Lucidez;
 janela('Encerrar o Despertar',h('p',{textContent:`O despertar de ${L.n} termina sozinho no fim do combate ou quando o sentimento passa. Antes disso, dá para tentar com ●● e Lucidez, DT ${dt}.`}),h('div',{className:'lin'},
  bt('Tentar agora, Lucidez '+sin(x.v),'cheio',()=>{fecha();joga(j=>{if(j.tn)j.ac=Math.min(20,j.ac+2)},true);rolaD20({tit:'Lucidez, encerrar o Despertar',per:'Lucidez',k:x.k,partes:[['de Lucidez',x.v]],dt,fim(ok){if(ok&&jg().lu){joga(j=>{j.lu=''},true);anota('Despertar encerrado','voltou a si')}}})},{'data-k':'lufr'}),
  bt('O combate acabou','fino',()=>{fecha();encerraLua('fim do combate')},{'data-k':'lufc'}),bt('Superei o sentimento','fino',()=>{fecha();encerraLua('superou o que sentia')},{'data-k':'lufs'})))}
/* chamado sempre que a Sanidade cai; devolve o aviso quando ela zera com a lua desperta */
function zeraLua(j,p){const a=agora(p,K);if(!j.lu||a.sanm<=0||a.san>0)return'';const L=NLUA(j.lu);if(j.cd.some(x=>x.n===L.cd))return'';j.cd.push({n:L.cd,q:1});j.lz=j.lu;return`Sanidade zerada sob ${L.n}: ${L.cd} ${L.fim}`}
function luaJ(x,k){const L=NLUA(k),on=jg().lu===k,d=x[k],ky=x.k+':'+k,u=on?leUso(d):null,g=u?.vez&&usado(ky)>=u.vez,b=[...(u?[bt(g?'Devolver':'Usar',g?'fino':'cheio',()=>usaHab(`${x.n}, ${L.n}`,d,u,ky),{'data-k':'us-'+ky,'aria-label':`${g?'Devolver o uso de':'Usar'} ${x.n}, ${L.n}`})]:[]),...chips(`${x.n}, ${L.n}`,d)];
 return h('div',{className:`luav ${L.c}${on?' on':''}`},h('p',{},h('b',{textContent:L.n+'. '}),h('span',{},...fmtBloco(d))),b.length?h('div',{className:'lin'},...b):'')}
const faixaLua=j=>{const L=NLUA(j.lu);return h('div',{className:'luaon '+L.c},h('p',{},bolaL(L.c),h('b',{textContent:`${L.l} desperta`}),h('span',{textContent:' Habilidade original Ativa, −2 de Sanidade por turno'})),bt('Encerrar','fino',querEncerrar,{'data-k':'lue'}))};
function secLeg(p){const j=jg(p),vz=!temLeg(p);return secJ('leg','poderes',j.lu?faixaLua(j):h('div',{className:'desp'},h('span',{textContent:'Despertar, ●'}),...['v','a'].map(k=>h('button',{type:'button',className:'bl '+NLUA(k).c,'data-k':'lu-'+k,'aria-label':'Despertar '+NLUA(k).n,onclick(){desperta(k)}},bolaL(NLUA(k).c),NLUA(k).n))),
  vz?h('p',{className:'fraca',textContent:'O Item Legado ainda não está escrito.'}):'',...jogoLeg(p),vz&&!window.CAMP?h('div',{},bt('Escrever o Item Legado','fino',()=>{entra(false);vai(9)})):'')}

/* o dano que sai junto do ataque de um inimigo; na Campanha, um toque aplica */
const cartaoDn=r=>h('div',{className:'rdn'},h('b',{textContent:din(r.dn.tot)}),h('span',{},`de dano${r.dn.sub?' '+r.dn.sub:''}`,h('small',{textContent:r.dn.conta+(r.t.alvo?.def!=null?`. Defesa de ${r.t.alvo.n}: ${r.t.alvo.def}`:'')})));
