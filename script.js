const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('#navigation');
const header=document.querySelector('.header');
function closeMenu(){nav.classList.remove('is-open');header.classList.remove('menu-open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Otwórz menu')}
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Zamknij menu':'Otwórz menu');nav.classList.toggle('is-open',open);header.classList.toggle('menu-open',open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
function headerState(){header.classList.toggle('is-scrolled',window.scrollY>24)}
window.addEventListener('scroll',headerState,{passive:true});headerState();
const carousel=document.querySelector('.carousel');
document.querySelector('#contact-form').addEventListener('submit',e=>{e.preventDefault();if(!e.currentTarget.reportValidity())return;document.querySelector('.form-status').textContent='To podgląd strony   wiadomość nie została wysłana. Napisz bezpośrednio na biuro@wytwornia-zieleni.pl lub zadzwoń: 795 663 165.'});
document.querySelector('#year').textContent=new Date().getFullYear();

// Photographic shadow movement, a few wind-borne leaves and warm garden lights.
// Decorative motion stays clear of the page copy.
const motionPreference=window.matchMedia('(prefers-reduced-motion: reduce)');
const scenes=[...document.querySelectorAll('.hero,.interlude')];
const visibleScenes=new Set();
const scenePhotos=new Map();
const leafShapes=[
 'M11 1C2 4 0 12 4 20c2 5 5 8 6 13 3-6 10-10 10-18C20 8 15 3 11 1Z',
 'M9 1C1 7 0 16 6 24l5 8c0-6 6-10 8-16C22 8 15 3 9 1Z'
];
function addLeaves(scene,index){
 const field=document.createElement('div');field.className='garden-atmosphere';field.setAttribute('aria-hidden','true');
 const leaves=scene.classList.contains('hero')?3:4;
 for(let i=0;i<leaves;i++){
  const leaf=document.createElement('span');leaf.className='leaf-drop';
  leaf.style.setProperty('--leaf-left',`${60+i*9+(index%2)*2}%`);
  leaf.style.setProperty('--leaf-size',`${10+(i%3)*3}px`);
  leaf.style.setProperty('--leaf-duration',`${13+i*2+index*.8}s`);
  leaf.style.setProperty('--leaf-delay',`${-i*4.4-index*2.7-2}s`);
  const color=i%2?'#a56b44':'#7b8160';
  leaf.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 36" fill="none"><path d="${leafShapes[i%2]}" fill="${color}"/><path d="M11 5q-5 13 0 29" stroke="#e9d8b7" stroke-width=".65" opacity=".55"/></svg>`;
  field.append(leaf);
 }
 scene.append(field);
}
function addLights(scene){
 const hero=scene.classList.contains('hero');
 if(!hero&&!scene.classList.contains('interlude-last'))return;
 const frame=document.createElement('div');frame.className='image-effects';frame.setAttribute('aria-hidden','true');
 const spots=hero?[[89.3,20.2,5,-2],[74.6,69.8,4,-5]]:[[81,55,10,-3],[68,80,7,-6],[92,73,6,-1]];
 spots.forEach(([x,y,size,delay])=>{const light=document.createElement('span');light.className='garden-light-glow';light.style.setProperty('--light-x',`${x}%`);light.style.setProperty('--light-y',`${y}%`);light.style.setProperty('--light-size',`${size}%`);light.style.setProperty('--light-delay',`${delay}s`);frame.append(light)});
 scene.append(frame);
}
function sizeScene(scene){
 scene.style.setProperty('--scene-height',`${scene.clientHeight}px`);
 const frame=scene.querySelector('.image-effects');const photo=scenePhotos.get(scene);
 if(!frame||!photo?.naturalWidth)return;
 const scale=Math.max(scene.clientWidth/photo.naturalWidth,scene.clientHeight/photo.naturalHeight);
 const width=photo.naturalWidth*scale,height=photo.naturalHeight*scale;
 const axes=getComputedStyle(photo).objectPosition.split(' ');
 const fraction=value=>value?.includes('%')?parseFloat(value)/100:.5;
 Object.assign(frame.style,{width:`${width}px`,height:`${height}px`,left:`${(scene.clientWidth-width)*fraction(axes[0])}px`,top:`${(scene.clientHeight-height)*fraction(axes[1])}px`});
}
function updateMotion(){for(const scene of scenes)scene.classList.toggle('motion-visible',visibleScenes.has(scene)&&!document.hidden&&!motionPreference.matches)}
const resizeObserver=new ResizeObserver(entries=>entries.forEach(({target})=>sizeScene(target)));
scenes.forEach((scene,index)=>{
 const photo=scene.querySelector('.hero-photo,.interlude-background');scenePhotos.set(scene,photo);
 if(scene.classList.contains('interlude')){
  const breeze=document.createElement('div');breeze.className='garden-wall-breeze';breeze.setAttribute('aria-hidden','true');
  const layer=document.createElement('img');layer.src=photo.getAttribute('src');layer.alt='';layer.width=2172;layer.height=724;layer.loading='lazy';breeze.append(layer);scene.append(breeze);
 }
 addLeaves(scene,index);addLights(scene);sizeScene(scene);resizeObserver.observe(scene);
 photo.addEventListener('load',()=>sizeScene(scene));
});
const visibilityObserver=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting)visibleScenes.add(entry.target);else visibleScenes.delete(entry.target)}updateMotion()},{rootMargin:'80px'});
scenes.forEach(scene=>visibilityObserver.observe(scene));
document.addEventListener('visibilitychange',updateMotion);
motionPreference.addEventListener('change',updateMotion);

// A continuous portfolio loop. Pause while inspecting a tile or navigating by keyboard.
const originalTiles=[...carousel.children];
const pausePortfolio=document.querySelector('.carousel-pause');
for(const tile of originalTiles){
 const clone=tile.cloneNode(true);clone.dataset.clone='true';clone.setAttribute('aria-hidden','true');clone.removeAttribute('tabindex');
 clone.querySelectorAll('[tabindex]').forEach(e=>e.removeAttribute('tabindex'));
 carousel.append(clone);
}
let loopWidth=0,portfolioPosition=0,portfolioFrame=0,portfolioLast=0;
let portfolioVisible=false,portfolioHovered=false,portfolioFocused=false,portfolioPaused=false,portfolioInteracting=false;
let portfolioResumeTimer=0;
function canMovePortfolio(){return portfolioVisible&&!portfolioHovered&&!portfolioFocused&&!portfolioPaused&&!portfolioInteracting&&!document.hidden&&!motionPreference.matches&&loopWidth>0}
function measurePortfolio(){
 const firstClone=carousel.querySelector('[data-clone]');
 loopWidth=firstClone.offsetLeft-originalTiles[0].offsetLeft;
 portfolioPosition=loopWidth?carousel.scrollLeft%loopWidth:0;
 carousel.scrollLeft=portfolioPosition;updatePortfolio();
}
function updatePortfolio(){
 if(canMovePortfolio()){
  if(!portfolioFrame){portfolioLast=0;portfolioFrame=requestAnimationFrame(movePortfolio)}
 }else if(portfolioFrame){cancelAnimationFrame(portfolioFrame);portfolioFrame=0;portfolioLast=0}
}
function movePortfolio(time){
 portfolioFrame=0;
 if(!canMovePortfolio())return;
 const elapsed=Math.min(portfolioLast?time-portfolioLast:0,50);portfolioLast=time;
 portfolioPosition=(portfolioPosition+elapsed*.035)%loopWidth;
 carousel.scrollLeft=portfolioPosition;
 portfolioFrame=requestAnimationFrame(movePortfolio);
}
function updatePortfolioButton(){
 pausePortfolio.disabled=motionPreference.matches;
 pausePortfolio.textContent=motionPreference.matches?'Przewijanie ręczne':portfolioPaused?'Wznów przewijanie':'Wstrzymaj przewijanie';
 pausePortfolio.setAttribute('aria-pressed',String(portfolioPaused));
 updatePortfolio();
}
function beginPortfolioInteraction(){clearTimeout(portfolioResumeTimer);portfolioInteracting=true;updatePortfolio()}
function endPortfolioInteraction(){clearTimeout(portfolioResumeTimer);portfolioResumeTimer=setTimeout(()=>{portfolioInteracting=false;portfolioPosition=loopWidth?carousel.scrollLeft%loopWidth:0;carousel.scrollLeft=portfolioPosition;updatePortfolio()},1800)}
carousel.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){portfolioHovered=true;updatePortfolio()}});
carousel.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){portfolioHovered=false;updatePortfolio()}});
carousel.addEventListener('focusin',()=>{portfolioFocused=true;updatePortfolio()});
carousel.addEventListener('focusout',e=>{portfolioFocused=carousel.contains(e.relatedTarget);portfolioPosition=loopWidth?carousel.scrollLeft%loopWidth:0;updatePortfolio()});
carousel.addEventListener('pointerdown',beginPortfolioInteraction);
window.addEventListener('pointerup',()=>{if(portfolioInteracting)endPortfolioInteraction()});
carousel.addEventListener('pointercancel',endPortfolioInteraction);
carousel.addEventListener('wheel',e=>{if(e.deltaX||e.shiftKey){beginPortfolioInteraction();endPortfolioInteraction()}},{passive:true});
carousel.addEventListener('scroll',()=>{if(!canMovePortfolio())portfolioPosition=carousel.scrollLeft},{passive:true});
carousel.addEventListener('keydown',e=>{
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
  e.preventDefault();
  const gap=parseFloat(getComputedStyle(carousel).columnGap)||0;
  carousel.scrollBy({left:(e.key==='ArrowRight'?1:-1)*(originalTiles[0].getBoundingClientRect().width+gap),behavior:'instant'});
 }
});
pausePortfolio.addEventListener('click',()=>{portfolioPaused=!portfolioPaused;updatePortfolioButton()});
const portfolioResizeObserver=new ResizeObserver(measurePortfolio);portfolioResizeObserver.observe(carousel);
const portfolioVisibilityObserver=new IntersectionObserver(entries=>{portfolioVisible=entries[0].isIntersecting;updatePortfolio()},{threshold:.05});portfolioVisibilityObserver.observe(carousel);
document.addEventListener('visibilitychange',updatePortfolio);
motionPreference.addEventListener('change',updatePortfolioButton);
measurePortfolio();updatePortfolioButton();
