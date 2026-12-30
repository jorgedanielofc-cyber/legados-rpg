/* ===== texto com formatação: guardado como **negrito**, //itálico//, __sublinhado__, ~~riscado~~ e “# título”, e montado sem HTML ===== */
const TKF={'**':'b','//':'i','__':'u','~~':'s'},RXF=/(\*\*|__|~~|(?<!:)\/\/)(?=\S)([^\n]*?\S)\1/;
function fmtIn(t){const r=[];t=String(t??'');for(let m;m=t.match(RXF);){if(m.index)r.push(t.slice(0,m.index));r.push(h(TKF[m[1]],{},...fmtIn(m[2])));t=t.slice(m.index+m[0].length)}if(t)r.push(t);return r}
const semFmt=t=>{t=String(t??'');for(let i=0;i<4&&RXF.test(t);i++)t=t.replace(new RegExp(RXF.source,'g'),'$2');return t.replace(/^# /gm,'')};
const temFmt=t=>RXF.test(t)||/^# /m.test(t);
/* texto corrido em que cada linha pode ser título, item de lista ou parágrafo */
const fmtBloco=t=>String(t||'').split('\n').flatMap((l,i)=>[i?'\n':'',l.startsWith('# ')?h('b',{className:'tit4'},...fmtIn(l.slice(2))):fmtIn(l)].flat()).filter(x=>x!=='');
const BLOCO=/^(DIV|P|H[1-6]|LI|UL|OL|BLOCKQUOTE|PRE|SECTION|ARTICLE|TR|TABLE)$/;
function leRico(raiz){
 const L=[];let cur=null;const nova=p=>{cur=[];cur.p=p||'';L.push(cur)};
 const anda=(n,m,p)=>{for(const c of n.childNodes){if(c.nodeType===3){const t=c.data.replace(/\u00a0/g,' ').replace(/[\u200b\ufeff\n\r]/g,'');if(t){if(!cur)nova(p.v);p.v='';cur.push([t,m])}continue}if(c.nodeType!==1)continue;
  if(c.tagName==='BR'){if(!cur)nova(p.v);p.v='';cur=null;continue}const T=c.tagName,s=c.style,k=new Set(m);if(/^(B|STRONG)$/.test(T)||s?.fontWeight==='bold'||+s?.fontWeight>=600)k.add('**');if(/^(I|EM)$/.test(T)||s?.fontStyle==='italic')k.add('//');if(T==='U'||/underline/.test(s?.textDecoration||s?.textDecorationLine))k.add('__');if(/^(S|STRIKE|DEL)$/.test(T)||/line-through/.test(s?.textDecoration||s?.textDecorationLine))k.add('~~');
  if(BLOCO.test(T)){cur=null;const q={v:/^H/.test(T)?'# ':T==='LI'?'• ':p.v};if(/^H/.test(T))k.delete('**');anda(c,k,q);cur=null}else anda(c,k,p)}};
 anda(raiz,new Set,{v:''});
 return L.map(l=>{const j=[];for(const[t,m]of l){const k=[...m].sort().join(' '),u=j[j.length-1];if(u&&u[1]===k)u[0]+=t;else j.push([t,k])}return l.p+j.map(([t,k])=>{if(!k||!t.trim())return t;const[,a,b,c]=t.match(/^(\s*)([\s\S]*?)(\s*)$/),s=k.split(' ');return a+s.join('')+b+[...s].reverse().join('')+c}).join('')}).join('\n')}
const linhasRico=t=>String(t||'').split('\n').map(l=>h(l.startsWith('# ')?'h4':'div',{},...(l.replace(/^# /,'')?fmtIn(l.replace(/^# /,'')):[h('br')])));
let ricoAtivo=null;
function area(v,r=5,mx=9000,o={}){
 let orig=String(v||''),toc=false;const ed=h('div',{className:'ricoe',role:'textbox','aria-multiline':'true','aria-label':o.rot||'Texto','data-ph':o.ph||'','data-k':o.k,style:`min-height:${(r*1.42+.8).toFixed(1)}em`});ed.contentEditable='true';ed.replaceChildren(...linhasRico(orig));
 const vazio=()=>ed.classList.toggle('vz',!ed.textContent.trim()&&!ed.querySelector('li'));vazio();const mudou=()=>{toc=true;vazio();o.oninput?.call(cx,{target:cx})};
 const faz=(c,a)=>{ed.focus({preventScroll:true});try{document.execCommand('styleWithCSS',false,false);document.execCommand('defaultParagraphSeparator',false,'div')}catch{}document.execCommand(c,false,a);mudou();marcaRico()},h4=()=>{const n=getSelection().anchorNode;return(n?.nodeType===1?n:n?.parentElement)?.closest('h4')};
 const b=(rot,tx,cls,f,c)=>h('button',{type:'button',className:'rb '+cls,title:rot,'aria-label':rot,'data-c':c||null,onpointerdown(e){e.preventDefault()},onmousedown(e){e.preventDefault()},onclick:f},tx);
 const cx=h('div',{className:'rico'},h('div',{className:'ricob',role:'toolbar','aria-label':'Formatação'},b('Negrito','N','rn',()=>faz('bold'),'bold'),b('Itálico','I','ri',()=>faz('italic'),'italic'),b('Sublinhado','S','ru',()=>faz('underline'),'underline'),b('Riscado','R','rs',()=>faz('strikeThrough'),'strikeThrough'),b('Título','Título','',()=>{ed.focus({preventScroll:true});faz('formatBlock',h4()?'div':'h4')}),b('Lista','Lista','',()=>faz('insertUnorderedList')),b('Tirar a formatação','Limpar','',()=>{faz('removeFormat');if(h4())faz('formatBlock','div')})),ed);
 const poe=(e,t)=>{e.preventDefault();if(t)document.execCommand('insertText',false,t.slice(0,mx))};
 ed.oninput=mudou;ed.onfocus=()=>{ricoAtivo=ed;o.onfocus?.call(cx);marcaRico()};ed.onpaste=e=>poe(e,e.clipboardData?.getData('text/plain'));ed.ondrop=e=>poe(e,e.dataTransfer?.getData('text/plain'));
 Object.defineProperty(cx,'value',{get:()=>toc?leRico(ed).replace(/\n+$/,'').slice(0,mx):orig,set(t){orig=String(t||'');toc=false;ed.replaceChildren(...linhasRico(orig));vazio()}});cx.focus=()=>ed.focus();cx.rico=true;return cx}
function marcaRico(){const ed=ricoAtivo;if(!ed?.isConnected)return;const den=ed===document.activeElement;for(const b of ed.previousSibling.querySelectorAll('[data-c]')){let v=false;try{v=den&&document.queryCommandState(b.dataset.c)}catch{}b.setAttribute('aria-pressed',String(v))}}
document.addEventListener('selectionchange',()=>{if(ricoAtivo&&document.activeElement===ricoAtivo)marcaRico()});

/* ===== partes da tela que abrem e fecham; cada aparelho lembra as suas ===== */
const LSA='ficha-partes-1';let ABT={};try{ABT=obj(JSON.parse(localStorage.getItem(LSA)))}catch{}
const aberta=(k,pad)=>typeof ABT[k]==='boolean'?ABT[k]:pad,poeAberta=(k,v)=>{ABT[k]=v;try{localStorage.setItem(LSA,JSON.stringify(ABT))}catch{}};
