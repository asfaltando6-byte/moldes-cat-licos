// Sem dados de clientes.

;
const names=['Nossa Senhora Aparecida','Sagrado Coração de Jesus','Anjo da Guarda','Cruz florida','Terço','São Francisco baby','Fé','Amor'];
const colors=['#fffdf7','#183962','#d59b35','#ba3945','#729b85','#793f2f','#ffcc9d','#9ac4d3','#ef9399','#ab6d41'];
function motif(i){
 const m=Array.from({length:30},()=>Array(30).fill(0));
 function box(x,y,w,h,c){for(let a=y;a<y+h;a++)for(let b=x;b<x+w;b++)m[a][b]=c}
 function oval(x,y,w,h,c){m.forEach((r,a)=>r.forEach((_,b)=>{if(((a-y)/w)**2+((b-x)/h)**2<=1)r[b]=c}))}
 function cross(x,y,c){box(x-1,y-3,2,8,c);box(x-3,y-1,6,2,c)}
 function flower(x,y){oval(x,y,2,2,8);box(x-1,y-1,3,3,3);box(x,y,1,1,2)}
 function heart(x,y,c){oval(x-3,y,4,4,c);oval(x+3,y,4,4,c);for(let j=0;j<8;j++)box(x-7+j,y+j,15-2*j,1,c)}
 if(i===0){
 for(let j=0;j<19;j++){let w=3+Math.floor(j*.45);box(15-w,j+7,2*w,1,2);box(16-w,j+7,2*w-2,1,1)}
 oval(14.5,10,3,3,5);box(13,10,1,1,1);box(16,10,1,1,1);
 for(let x of [11,14,17])box(x,4,2,3,2);box(11,6,8,2,2);box(14,1,2,4,2);box(13,2,4,1,2);
 for(let j=0;j<3;j++)for(let x of [10-j,19+j])box(x,15+j*3,1,1,2);
 box(14,14,2,4,6);flower(10,26);flower(19,26)
 }else if(i===1){
 cross(15,4,5);oval(15,10,4,4,2);heart(15,16,3);box(10,14,3,1,8);box(7,18,17,1,5);for(let x=8;x<24;x+=4)box(x,17,1,3,5);
 for(let x of [3,26])for(let y of [11,16,21])box(x,y,2,1,2)
 }else if(i===2||i===5){
 if(i===2)for(let x of [6,23]){oval(x,16,5,6,7);oval(x,15,4,5,0);oval(x,18,3,3,7)}
 for(let j=0;j<11;j++){let w=3+Math.floor(j/2);box(15-w,15+j,2*w,1,i===2?7:9)}
 oval(14.5,4,6,2,2);oval(14.5,4,4,1,0);oval(14.5,11,7,7,i===2?2:5);oval(14.5,11,5.6,5,6);
 for(let x of [12,17])box(x,10,1,2,1);box(14,13,2,1,3);box(14,18,2,4,6);
 if(i===5){box(9,21,12,1,2);oval(22,16,3,2,4);box(20,14,3,2,4);box(19,15,1,1,2);box(21,15,1,1,1)}
 }else if(i===3){
 box(13,3,4,24,2);box(5,9,20,4,2);box(14,4,2,22,9);box(6,10,18,2,9);
 for(let j=0;j<8;j++){box(6+j,22-j,3,2,4);box(21-j,22-j,3,2,4)}
 flower(10,18);flower(20,18);flower(15,14)
 }else if(i===4){
 for(let k=0;k<20;k++){let t=k*Math.PI/10;box(Math.round(14+10*Math.sin(t)),Math.round(10+8*Math.cos(t)),2,2,k%5?1:2)}
 box(14,19,2,4,2);cross(15,24,2)
 }else{
 const c=document.createElement('canvas');c.width=c.height=30;let g=c.getContext('2d');g.font='bold '+(i===6?18:10)+'px serif';g.textAlign='center';g.fillText(i===6?'Fé':'Amor',15,19,29);let data=g.getImageData(0,0,30,30).data;m.forEach((r,y)=>r.forEach((_,x)=>{if(data[(y*30+x)*4+3]>85)m[y][x]=1}));flower(15,24)
 }
 return m
}
function paint(el,i,mode){
 const c=document.createElement('canvas');c.width=600;c.height=mode?750:600;let g=c.getContext('2d');
 g.fillStyle=mode?'white':'#fcf6e9';g.fillRect(0,0,600,750);g.textAlign='center';g.textBaseline='middle';
 if(mode){g.fillStyle='#173c31';g.font='bold 32px Georgia';g.fillText(names[i],300,48);g.font='25px Arial';g.fillText((mode===1?'Em cores':'Com símbolos')+'   •   30 × 30 pontos',300,697)}
 g.translate(30,mode?100:30);
 motif(i).forEach((r,y)=>r.forEach((v,x)=>{
 g.strokeStyle=mode?'#d4d4d4':'#eee5d5';g.lineWidth=1;g.strokeRect(x*18,y*18,18,18);if(!v)return;
 let a=x*18,b=y*18;
 if(mode===1){g.fillStyle=colors[v];g.fillRect(a+1,b+1,16,16)}
 else if(mode===2){g.font='bold 15px Arial';g.fillStyle='#111';g.fillText(' X●+◆△■○/='[v],a+9,b+9)}
 else{g.strokeStyle=colors[v];g.lineWidth=6;g.beginPath();g.moveTo(a+2,b+2);g.lineTo(a+16,b+16);g.moveTo(a+2,b+16);g.lineTo(a+16,b+2);g.stroke()}
 }));
 if(mode)for(let k=0;k<=540;k+=180){g.strokeStyle='#888';g.lineWidth=2;g.strokeRect(k,0,0,540);g.strokeRect(0,k,540,0)}
 el.replaceChildren(c);el.setAttribute('aria-label',names[i]);c.setAttribute('aria-hidden','true')
}
document.querySelectorAll('.carousel-run').forEach(run=>{let bw=run.closest('.second-carousel');run.replaceChildren();[0,1,2,3,4,5,6,7].forEach(i=>{let el=document.createElement('div');el.className='page-sprite';el.setAttribute('role','img');run.append(el);paint(el,i,bw?2:1)})});

const pieceDialog = document.getElementById('piece-dialog');
document.querySelectorAll('.piece-open').forEach(button => button.addEventListener('click', () => {
  const index = Number(button.dataset.piece);
  const picture = document.getElementById('large-piece');
  picture.className = `sprite p${index}`;
  picture.setAttribute('aria-label', names[index]);
  document.getElementById('piece-title').textContent = names[index];
  pieceDialog.showModal();
}));
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelectorAll('.dialog-close, .dialog-dismiss').forEach(button => button.addEventListener('click', () => dialog.close()));
  dialog.addEventListener('click', event => {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
});
document.getElementById('year').textContent = new Date().getFullYear();
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const carouselStates = [...document.querySelectorAll('.pages-section')].map(section => {
  const viewport = section.querySelector('.carousel-window');
  const group = section.querySelector('.carousel-run');
  const toggle = section.querySelector('.carousel-toggle');
  const state = { viewport, group, toggle, paused: reducedMotion.matches, pointer: false, hovering: false, focused: false, userScrollUntil: 0, fraction: 0, visible: true, cycleWidth: group.getBoundingClientRect().width };
  if ('ResizeObserver' in window) new ResizeObserver(() => { state.cycleWidth = group.getBoundingClientRect().width; }).observe(group);
  else window.addEventListener('resize', () => { state.cycleWidth = group.getBoundingClientRect().width; });
  if ('IntersectionObserver' in window) new IntersectionObserver(entries => { state.visible = entries[0].isIntersecting; }).observe(section);
  function updateControl() {
    toggle.textContent = '';
    toggle.setAttribute('aria-pressed', String(state.paused));
    toggle.setAttribute('aria-label', state.paused ? 'Reproduzir carrossel automático' : 'Pausar carrossel automático');
  }
  toggle.addEventListener('click', () => { state.paused = !state.paused; updateControl(); });
  viewport.addEventListener('pointerdown', () => { state.pointer = true; });
  window.addEventListener('pointerup', () => { state.pointer = false; });
  window.addEventListener('pointercancel', () => { state.pointer = false; });
  viewport.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') state.hovering = true; });
  viewport.addEventListener('pointerleave', () => { state.hovering = false; });
  viewport.addEventListener('focusin', () => { state.focused = viewport.matches(':focus-visible'); });
  viewport.addEventListener('focusout', () => { state.focused = false; });
  viewport.addEventListener('wheel', () => { state.userScrollUntil = performance.now() + 2500; }, { passive: true });
  viewport.addEventListener('touchstart', () => { state.userScrollUntil = performance.now() + 4000; }, { passive: true });
  viewport.addEventListener('touchend', () => { state.userScrollUntil = performance.now() + 2500; }, { passive: true });
  reducedMotion.addEventListener('change', event => { state.paused = event.matches; updateControl(); });
  updateControl();
  return state;
});
let lastFrame = 0;
function animateCarousels(time) {
  const elapsed = lastFrame ? Math.min(time - lastFrame, 50) : 0;
  lastFrame = time;
  const blocked = document.hidden || pieceDialog.open;
  for (const state of carouselStates) {
    if (blocked || !state.visible || state.paused || state.pointer || state.hovering || state.focused || time <= state.userScrollUntil) continue;
    const cycleWidth = state.cycleWidth;
    state.fraction += elapsed * 0.036;
    const distance = Math.floor(state.fraction);
    state.fraction -= distance;
    state.viewport.scrollLeft += distance;
    if (cycleWidth && state.viewport.scrollLeft >= cycleWidth) state.viewport.scrollLeft -= cycleWidth;
  }
  requestAnimationFrame(animateCarousels);
}
requestAnimationFrame(animateCarousels);

const deferredMedia = document.querySelectorAll('[data-lazy-media]');
if ('IntersectionObserver' in window) {
  const mediaObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('media-ready');
      mediaObserver.unobserve(entry.target);
    }
  }, { rootMargin: '160px 0px' });
  deferredMedia.forEach(section => mediaObserver.observe(section));
  window.addEventListener('error', event => {
    if (event.filename && event.filename.includes('app.js')) document.documentElement.classList.remove('lazy-media-supported');
  }, { once: true });
} else deferredMedia.forEach(section => section.classList.add('media-ready'));

const strip = document.querySelector('.esteira');
const control = document.querySelector('#pausa');
function setPaused(paused) {
  strip.style.animationPlayState = paused ? 'paused' : 'running';
  control.textContent = paused ? 'Reproduzir carrossel' : 'Pausar carrossel';
}
setPaused(matchMedia('(prefers-reduced-motion: reduce)').matches);
control.onclick = () => setPaused(strip.style.animationPlayState !== 'paused');

;
// Sem notificações de compras simuladas.
