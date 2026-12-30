/* ===== magia com adicionais: soma o que foi comprado nos dados, na DT, no alcance, na área e no resto ===== */
const ALCS=['Toque','Alcance Próximo','Alcance Curto','Alcance Médio','Alcance Longo','Alcance de Cena','Alcance de Visão'];
const QTEX={um:1,uma:1,dois:2,duas:2,'três':3,quatro:4,cinco:5};
const plu1=w=>w==='Morrendo'?w:w==='mão'?'mãos':/ão$/.test(w)?w.replace(/ão$/,'ões'):/al$/.test(w)?w.replace(/al$/,'ais'):/il$/.test(w)?w.replace(/il$/,'eis'):/m$/.test(w)?w.replace(/m$/,'ns'):/[rz]$/.test(w)?w+'es':/s$/.test(w)?w:w+'s';
/* “uma criatura adicional” comprada três vezes vira “3 criaturas adicionais” */
function vezes(t,q){
 if(q<2)return t;let ex=false;const r=t.replace(/multiplicad([oa]) por (\d+)/,(_,g,n)=>(ex=true,`multiplicad${g} por ${din((+n)**q)}`)).replace(/([+−-])(\d+)(?=d|\b)/g,(_,s,n)=>(ex=true,s+n*q)).replace(/aumenta em (\d+)\b/,(_,n)=>(ex=true,'aumenta em '+n*q))
  .replace(/\buma? (\p{L}+(?: \p{Lu}\p{L}+)?) adicional( \p{L}+d[oa]\b)?/iu,(_,s,c)=>(ex=true,`${q} ${s.split(' ').map(plu1).join(' ')} adicionais${c?plu1(c):''}`)).replace(/\b[Mm]ais (uma?|três|\d+) (\p{L}+)/u,(_,n,s)=>{ex=true;const k=(QTEX[n]||+n)*q;return`mais ${k} ${k>1?plu1(s):s}`});
 return ex?r.replace(/([+−]\d+) (categoria|metro|quilômetro|turno)\b/g,(m,a,b)=>+a.slice(1)>1?`${a} ${b}s`:m).replace(/pessoas que pode\b/,'pessoas que podem').replace(/ Por exemplo, com um adicional[^.]*\./,''):`${t} (${q} vezes)`}
function turbina(o,ad){
 const r={f:o.f.map(x=>[...x]),d:o.d,dt:0,arc:0,v:[],tx:[],conc:false,cond:[]},F=k=>r.f.find(x=>x[0]===k),nota=(n,a,b)=>{const y=r.v.find(x=>x[0]===n);if(y)y[2]=b;else r.v.push([n,a,b])};
 const poe=(k,b,n=k)=>{const x=F(k);if(!x||x[1]===b)return false;nota(n,x[1],b);x[1]=b;return true};
 const dado1=(q,qual,n)=>{let f=false;r.d=r.d.replace(/(\+)?(\d{1,2})d(\d{1,3})?(?![\p{L}])/gu,(m,s,a,b,i)=>{if(f&&qual!=='todos')return m;const de=r.d.slice(i+m.length,i+m.length+60),an=r.d.slice(Math.max(0,i-34),i),dn=/^(?:\s*\+\s*[\wÀ-ÿ ]+?)?\s*(?:de |do )?dano/.test(de),pv=/^\s*(?:PV|pontos de Barreira)/.test(de),rd=/reduz\p{L}* o dano/u.test(an);if(!(qual==='todos'?dn||pv:qual==='cura'?pv:qual==='reduz'?rd:dn))return m;f=true;const x=`${s||''}${+a+q}d${b||''}`;nota(qual==='todos'?(pv?'Cura':'Dano, '+(de.match(/dano (?:de )?(\p{Lu}\p{L}+)/u)?.[1]||'')):n,m.replace('+',''),x.replace('+',''));return x});return f};
 const uni=(a,v,c)=>{let u=(c||'').match(/^ (?!de\b|ou\b|pontos\b|Pontos?\b)\p{L}+/u)?.[0]||'';if(+v>1&&/(metro|quilômetro)$/.test(u))u+='s';return(a.trim()==='+'?'+':'')+v+u};
 const num=(rx,n,q)=>{let f=false;r.d=r.d.replace(rx,(m,a,b,c)=>{f=true;const y=+b+q;nota(n,uni(a,b,c),uni(a,y,c));return a+y+(c||'')});return f};
 const alc=q=>{const a=F('Alcance')?.[1],i=ALCS.indexOf(a);if(i>=0)return poe('Alcance',ALCS[Math.min(ALCS.length-1,i+q)]);const x=F('Alvo ou área'),s=t=>t.replace(/Alcance (?:Próximo|Curto|Médio|Longo|de Cena)/,y=>ALCS[Math.min(ALCS.length-1,ALCS.indexOf(y)+q)]),z=r.d.match(/Alcance (?:Próximo|Curto|Médio|Longo|de Cena)/)?.[0];if(x&&s(x[1])!==x[1])x[1]=s(x[1]);if(!z)return false;r.d=s(r.d);nota('Alcance',z,r.d.match(/Alcance (?:Próximo|Curto|Médio|Longo|de Cena|de Visão)/)[0]);return true};
 const area1=(n,q)=>{const a=F('Alvo ou área'),z=a?.[1].match(/^((?:Círculo|Triângulo|Linha)\D*)(\d+)(.*)$/);if(z)return poe('Alvo ou área',z[1]+(+z[2]+q)+z[3],'Área');return num(new RegExp(`((?:${n}) (?:- |de |com (?:raio de )?))(\\d+)( metros?)?`),'Área',q)};
 for(const x of [...ad].sort((a,b)=>/^Adicional Comum/i.test(a.n)-/^Adicional Comum/i.test(b.n))){if(!x.q||!x.d)continue;const q=x.q,t=x.d,com=/^Adicional Comum/i.test(x.n);let m,ok=false;
  if(m=t.match(/^(?:A DT|Aumenta a DT)( para [^.]*?)?(?: aumenta)? em \+(\d+)\.?$/)){r.dt+=m[2]*q;ok=true}
  else if(m=t.match(/^Você recebe \+(\d+) no teste de Arcanismo/)){r.arc+=m[1]*q;nota('Arcanismo','',`+${r.arc} neste teste`);ok=true}
  else if(m=t.match(/^(O dano e a cura|[^.]*?(?:dano|cura|Barreira|redução)[^.]*?) (?:aumentam?|causam|em)[^.]*?\+(\d+)d\d*(?: de dano)?\.?$/))ok=!/^Criaturas|^Se |sofrem/.test(t)&&dado1(m[2]*q,/e a cura/.test(t)?'todos':/redução/.test(t)?'reduz':/cura|Barreira/.test(t)?'cura':'dano',/redução/.test(t)?'Redução':/cura/.test(t)?'Cura':/Barreira/.test(t)?'Barreira':'Dano');
  else if(m=t.match(/^(?:Aumenta o alcance|O alcance aumenta|A magia aumenta o alcance) em \+(\d+) categoria/))ok=alc(m[1]*q);
  else if(m=t.match(/^O alcance passa a ser (Alcance [\p{L} ]+?)\. Cada aquisição/u))ok=poe('Alcance',ALCS[Math.min(ALCS.length-1,ALCS.indexOf(m[1])+q-1)]);
  else if(m=t.match(/^Aumenta o (?:raio|alcance|comprimento) d[oa] (Círculo|Triângulo|Linha|círculo) em \+(\d+) metros?/))ok=area1(m[1][0].toUpperCase()+m[1].slice(1),m[2]*q);
  else if(m=t.match(/^Aumenta o raio da área iluminada em \+(\d+)/))ok=num(/(Círculo - |\b)(\d+)( metros)?(?= ao| de raio|[ .,])/,'Raio',m[1]*q);
  else if(m=t.match(/^A duração aumenta em \+(\d+) turno/)){const z=F('Duração')?.[1].match(/^(\d+)/);if(z){const n=+z[1]+m[1]*q;ok=poe('Duração',`${n} ${n>1?'turnos':'turno'}`)}}
  else if(m=t.match(/^(?:A magia (?:passa a afetar|afeta) (?:uma?|mais uma?) |Aumenta a quantidade de criaturas (?:afetadas|protegidas) em \+(\d+))/)){const a=F('Alvo ou área'),z=a?.[1].match(/^(Até )?(Uma?|Dois|Duas|Três|Quatro|Cinco|\d+) (\p{Lu}.*)$/u);if(z){const b=QTEX[z[2].toLowerCase()]||+z[2],n=b+(m[1]||1)*q;ok=poe('Alvo ou área',`${z[1]||''}${n} ${b>1?z[3]:z[3].split(' ').map(w=>/^\p{Lu}/u.test(w)?plu1(w):w).join(' ')}`,'Alvo')}}
  else if(com&&(m=t.match(/^Aumenta a Barreira concedida e o dano .* em \+(\d+)/))){ok=num(/(\b)(\d+)( pontos de Barreira)/,'Barreira',m[1]*q);num(/(causando )(\d+)( de dano)/,'Dano',m[1]*q)}
  else if(com&&(m=t.match(/^O (?:limite de|aumento de) PV [^+]*\+(\d+)/)))ok=num(/(\+|\b)(\d+)( PV|(?= enquanto))/,'PV',m[1]*q);
  else if(com&&(m=t.match(/guarda mais (\d+) espaços/)))ok=num(/(\b)(\d+)( espaços)/,'Espaços',m[1]*q);
  else if(com&&(m=t.match(/\+(\d+) (PV|metros?|espaços|quilômetros?|palavras)/)))ok=num(new RegExp(`(\\+|\\b)(\\d+)((?: ou menos)? ${m[2].replace(/s$/,'')}s?\\b)`),/voo|desloc/i.test(t)?'Deslocamento':m[2]==='PV'?'PV':/distância/i.test(t)?'Distância':/raio/.test(t)?'Raio':/comprimento|espaço que/.test(t)?'Tamanho':m[2]==='palavras'?'Palavras':'Alcance',m[1]*q);
  else if(com&&(m=t.match(/(?:bônus|defesa concedida|penalidade).* em ([+−-])(\d+)\.?$/)))ok=num(m[1]==='+'?/(\+)(\d+)(?!d)()/:/([−-])(\d+)(?!d)()/,/defesa/.test(t)?'Defesa':/penalidade/.test(t)?'Penalidade':'Bônus',m[2]*q);
  else if(com&&(m=t.match(/(resistência numérica|condição Regeneração|Sanidade recuperada).* em \+(\d+)/)))ok=num(m[1][0]==='r'?/(resistência numérica )(\d+)()/i:m[1][0]==='c'?/(Regeneração \(?)(\d+)()/:/(\b)(\d+)( Pontos? de Sanidade)/,m[1][0]==='r'?'RN':m[1][0]==='c'?'Regeneração':'Sanidade',m[2]*q);
  if(!com){if((m=t.match(/(?:duração (?:da magia )?passa a ser|passa a ter duração de uma|passa a durar (?:até o fim da|pela)) (\p{Lu}\p{L}+(?: de \p{Lu}\p{L}+)?)/u))&&!/Neste caso/.test(t))poe('Duração',m[1]);if(m=t.match(/passa a (?:exigir apenas|ser) ([●○]+)/))poe('Ação',m[1]);if(m=t.match(/área da magia passa a ser (Triângulo - \d+)/))poe('Alvo ou área',m[1],'Área');if(m=t.match(/O alcance passa a ser (Pessoal)/))poe('Alcance',m[1]);
   if(m=t.match(/O dano desta magia passa a ser (\p{Lu}\p{L}+)/u)){const n=r.d.replace(/(\dd\d+(?:\s*\+\s*\d+)? de dano )(\p{Lu}\p{L}+)/u,'$1'+m[1]);if(n!==r.d){r.d=n;nota('Tipo do dano','',m[1])}}
   /* o dano só contra alguns alvos, como “+2d contra mortos-vivos”, vira uma rolagem à parte */
   if((m=t.match(/(?:sofrem|causa) \+(\d+)d de dano/))&&!/duplicata|deslocar|corpo a corpo/.test(t))r.cond.push([+m[1],x.n,t])}
  if(!ok)r.tx.push(vezes(t,q))}
 r.alc=alc;r.area=area1;r.conc=/Concentra/.test(F('Duração')?.[1]||'');return r}
