/* ===== recorte do retrato: arrastar, aproximar, girar e espelhar antes de guardar ===== */
function recorta(src,cb,o={}){
 const i=new Image,sai=()=>recado('Não consegui abrir essa imagem.');i.onerror=sai;i.onload=()=>{if(!i.naturalWidth)return sai();
  const T=300,L=o.lado||320,cv=h('canvas',{width:T*2,height:T*2,tabIndex:0,className:'recv',role:'img','aria-label':'Recorte do retrato. Arraste para mover. No teclado, use as setas e as teclas mais e menos.'}),W=i.naturalWidth,H=i.naturalHeight;
  let g=0,es=false,z,x,y;const deitado=()=>g%2===1,w=()=>deitado()?H:W,a=()=>deitado()?W:H,cobre=()=>T/Math.min(w(),a()),cabe=()=>T/Math.max(w(),a());
  const prende=()=>{z=Math.max(cabe(),Math.min(cobre()*8,z));const lx=Math.abs(w()*z-T)/2,ly=Math.abs(a()*z-T)/2;x=Math.max(-lx,Math.min(lx,x));y=Math.max(-ly,Math.min(ly,y))};
  const pinta=(c,t)=>{const k=t/T,q=c.getContext('2d');q.setTransform(1,0,0,1,0,0);q.fillStyle=o.fundo||'#1b2d30';q.fillRect(0,0,t,t);q.imageSmoothingQuality='high';q.translate(t/2+x*k,t/2+y*k);q.scale(es?-1:1,1);q.rotate(g*Math.PI/2);q.scale(z*k,z*k);q.drawImage(i,-W/2,-H/2)};
  const sl=h('input',{type:'range',min:0,max:1000,'aria-label':'Aproximar',oninput(){const f=z;z=cabe()*(cobre()*8/cabe())**(sl.value/1000);x*=z/f;y*=z/f;v(true)}}),v=q=>{prende();if(!q)sl.value=1000*Math.log(z/cabe())/Math.log(cobre()*8/cabe());pinta(cv,T*2)},zera=()=>{z=cobre();x=0;y=a()>w()?(a()*z-T)/4:0;v()};
  const muda1=(f,px=0,py=0)=>{const de=z;z*=f;prende();const k=z/de;x=px+(x-px)*k;y=py+(y-py)*k;v()},pt=new Map,esc=()=>T/cv.getBoundingClientRect().width;let d0=0;
  cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pt.set(e.pointerId,[e.clientX,e.clientY]);d0=0};cv.onpointerup=cv.onpointercancel=e=>{pt.delete(e.pointerId);d0=0};
  cv.onpointermove=e=>{const p=pt.get(e.pointerId);if(!p)return;const k=esc();if(pt.size===1){x+=(e.clientX-p[0])*k;y+=(e.clientY-p[1])*k;pt.set(e.pointerId,[e.clientX,e.clientY]);return v()}
   pt.set(e.pointerId,[e.clientX,e.clientY]);const[m,n]=[...pt.values()],d=Math.hypot(m[0]-n[0],m[1]-n[1]),r=cv.getBoundingClientRect(),cx=((m[0]+n[0])/2-r.left)*k-T/2,cy=((m[1]+n[1])/2-r.top)*k-T/2;if(d0)muda1(d/d0,cx,cy);d0=d};
  cv.addEventListener('wheel',e=>{e.preventDefault();const r=cv.getBoundingClientRect(),k=esc();muda1(Math.exp(-e.deltaY*.0015),(e.clientX-r.left)*k-T/2,(e.clientY-r.top)*k-T/2)},{passive:false});
  cv.onkeydown=e=>{const m={ArrowLeft:[-8,0],ArrowRight:[8,0],ArrowUp:[0,-8],ArrowDown:[0,8]}[e.key];if(m){x+=m[0];y+=m[1];v()}else if(e.key==='+'||e.key==='=')muda1(1.1);else if(e.key==='-')muda1(1/1.1);else return;e.preventDefault()};
  const roda=n=>{const t=z/cobre();g=(g+n+4)%4;[x,y]=n>0?[-y,x]:[y,-x];z=t*cobre();v()};
  janela(o.tit||'Recortar retrato',h('div',{className:'recq'},cv,h('span',{className:'reca','aria-hidden':'true'})),h('p',{className:'fraca',style:'text-align:center',textContent:'Arraste para mover. Aproxime com dois dedos, com a roda do mouse ou na barra.'}),h('label',{className:'recz'},h('span',{textContent:'Zoom'}),sl),
   h('div',{className:'lin',style:'justify-content:center'},bt('Girar','fino',()=>roda(1)),bt('Espelhar','fino',()=>{es=!es;x=-x;v()}),bt('Imagem inteira','fino',()=>{z=cabe();x=y=0;v()}),bt('Recomeçar','fino',()=>{g=0;es=false;zera()})),
   h('div',{className:'lin',style:'justify-content:center'},bt('Usar este recorte','cheio',()=>{const c=h('canvas',{width:L,height:L});pinta(c,L);let d=c.toDataURL('image/webp',.84);if(!/^data:image\/webp/.test(d))d=c.toDataURL('image/jpeg',.84);if(!o.fica)$('dlg').close();cb(d)},{'data-k':'usarec'}),bt('Cancelar','fino',()=>$('dlg').close())));zera()};
 i.src=src}
