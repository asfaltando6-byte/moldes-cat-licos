// Sem dados de clientes.

;
const names=['Nossa Senhora Aparecida','Sagrado Coração de Jesus','Anjo da Guarda','Cruz florida','Terço','São Francisco baby'];
const palette=['#ffffff','#392620','#072d63','#799fbf','#c6d9de','#962e28','#d97a77','#edae89','#e1aa41','#966232','#557247','#abb378','#bf916c','#794432'];
const symbols=['','●','◆','×','○','★','+','□','▲','■','△','◇','=','/'];
function gridFor(image,index){
 const canvas=document.createElement('canvas');
 canvas.width=canvas.height=70;
 const ctx=canvas.getContext('2d');
 ctx.imageSmoothingQuality='high';
 const w=image.naturalWidth/2,h=image.naturalHeight/2;
 ctx.drawImage(image,(index%2+.07)*w,((index%4>1?1:0)+.07)*h,.86*w,.86*h,0,0,70,70);
 const rgb=ctx.getImageData(0,0,70,70).data;
 const tones=palette.map(hex=>hex.slice(1).match(/../g).map(n=>parseInt(n,16)));
 return Array.from({length:4900},(_,i)=>{
   const [r,g,b]=rgb.subarray(i*4,i*4+3);
   if(Math.hypot(i%70-34.5,Math.floor(i/70)-34.5)>34 || (r>190&&g>169&&b>145&&r-b<68))return 0;
   let nearest=0,distance=Infinity;
   tones.forEach(([R,G,B],k)=>{
     const d=(r-R)**2+(g-G)**2+(b-B)**2;
     if(d<distance){distance=d;nearest=k}
   });
   return nearest;
 });
}
function chart(grid,mono){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=980;
 const ctx=canvas.getContext('2d');
 ctx.fillStyle='#fff';ctx.fillRect(0,0,980,980);
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 13px sans-serif';
 grid.forEach((c,i)=>{
  if(!c)return;
  const x=i%70*14,y=Math.floor(i/70)*14;
  if(mono){ctx.fillStyle='#171717';ctx.fillText(symbols[c],x+7,y+7)}
  else{ctx.fillStyle=palette[c];ctx.fillRect(x,y,14,14)}
 });
 for(let j=0;j<=70;j++){
  ctx.fillStyle=j%10?'#80776044':'#55493499';
  ctx.fillRect(j*14,0,1,980);ctx.fillRect(0,j*14,980,1);
 }
 return canvas;
}
const grids=new Map();
function loadGrid(i){
 if(grids.has(i))return grids.get(i);
 const file=i<4?'bastidores':'francisco';
 const img=new Image();img.src='assets/'+file+'.webp';
 const result=img.decode().then(()=>gridFor(img,i));grids.set(i,result);return result;
}
const pending=new Map();
document.querySelectorAll('.carousel-run').forEach(run=>{
 const mono=!!run.closest('.second-carousel');
 names.forEach((name,i)=>{
  const card=document.createElement('article');card.className='amostra';
  card.innerHTML='<div class="dupla"><div class="sprite p'+i+'"></div><div class="grafico"></div></div><div class="legenda"><strong>'+name+'</strong><span>'+(mono?'Gráfico com símbolos':'Gráfico colorido')+'</span></div>';
  run.append(card);
  const section=run.closest('.pages-section');
  if(!pending.has(section))pending.set(section,[]);
  pending.get(section).push(()=>loadGrid(i).then(grid=>card.querySelector('.grafico').append(chart(grid,mono))).catch(()=>card.classList.add('sem-grade')));
 });
});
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
    toggle.setAttribute('aria-label', state.paused ? 'Reproduzir carrossel automático' : 'Interromper movimento');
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

function reveal(section){
 section.classList.add('media-ready');
 const jobs=pending.get(section);
 if(!jobs)return;
 pending.delete(section);
 const next=()=>{jobs.shift()();if(jobs.length)requestAnimationFrame(next)};
 next();
}
const deferredMedia = document.querySelectorAll('[data-lazy-media]');
if ('IntersectionObserver' in window) {
  const mediaObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      reveal(entry.target);
      mediaObserver.unobserve(entry.target);
    }
  }, { rootMargin: '32px 0px' });
  deferredMedia.forEach(section => mediaObserver.observe(section));
  window.addEventListener('error', event => {
    if (event.filename && event.filename.includes('app.js')) document.documentElement.classList.remove('lazy-media-supported');
  }, { once: true });
} else deferredMedia.forEach(reveal);

const strip = document.querySelector('.esteira');
const control = document.querySelector('#pausa');
function setPaused(paused) {
  strip.style.animationPlayState = paused ? 'paused' : 'running';
  control.textContent = paused ? '▶' : 'Ⅱ'; control.setAttribute('aria-label',paused?'Retomar movimento':'Interromper movimento');
}
setPaused(matchMedia('(prefers-reduced-motion: reduce)').matches);
control.onclick = () => setPaused(strip.style.animationPlayState !== 'paused');

;
// Sem notificações de compras simuladas.
