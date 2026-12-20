import {mediaCopy} from './club-media-content.mjs?v=photos-20261125';

const root = document.querySelector('#club-tour');
const stage = root.querySelector('.tour-stage');
const main = stage.querySelector('a');
const toggle = root.querySelector('[data-tour-play]');
const dialog = document.querySelector('.tour-modal');
const tag = n => String(n + 1).padStart(2,'0');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const labels = {
  es: ['El club por dentro','Pausar presentación','Iniciar presentación','Una partida en Colizeum','Teclados, monitores y auriculares','Vista de la sala de juego','PCs con iluminación RGB','Puestos de juego','Entrada por Gran Via, 661'],
  ca: ['El club per dins','Atura la presentació','Inicia la presentació','Una partida a Colizeum','Teclats, monitors i auriculars','Vista de la sala de joc','PCs amb il·luminació RGB','Llocs de joc','Entrada per Gran Via, 661'],
  en: ['Inside the club','Pause slideshow','Play slideshow','A match at Colizeum','Keyboards, monitors and headsets','The gaming room','RGB gaming PCs','Gaming stations','Entrance at Gran Via 661'],
  ru: ['Клуб изнутри','Остановить показ','Включить показ','Игра в Colizeum','Клавиатуры, мониторы и наушники','Общий вид зала','Компьютеры с RGB-подсветкой','Игровые места','Вход с Gran Via, 661'],
  zh: ['俱乐部实景','暂停播放','自动播放','在 Colizeum 对战','键盘、显示器和耳机','游戏大厅全景','RGB 灯效电脑','游戏座位','Gran Via 661 号入口']
};
const photos = Array.from({length:6},(_,i)=>{
  const portrait=i===1||i===4;
  const url=w=>'/assets/club/tour/'+tag(i)+'-'+w+'.webp';
  const widths=portrait?[480,840,1200]:[480,960,1600];
  return {portrait,url,srcset:widths.map(w=>url(w)+' '+w+'w').join(', '),full:url(widths[2])};
});
let index=0, playing=!reduced.matches, visible=false, timer, loaded=false;
const viewed=new Set();
const analytics=(event,source)=>window.colizeumAnalytics?.track(event,{placement:'home_tour',photo_id:'tour_'+tag(index),interaction:source});
const lang=()=>document.documentElement.lang.split('-')[0];
const setLabel=(el,text)=>{el.setAttribute('aria-label',text);el.title=text;};
function playback(){
  clearTimeout(timer);
  const text=labels[lang()]||labels.es;
  setLabel(toggle,text[playing?1:2]);
  toggle.querySelector('path').setAttribute('d',playing?'M8 5v14M16 5v14':'M7 4L19 12 7 20Z');
  root.querySelector('.tour-caption').setAttribute('aria-live',playing?'off':'polite');
  if(playing && visible && !document.hidden && !dialog.open) timer=setTimeout(()=>move(1,'auto'),5000);
}
function translate(){
  const text=labels[lang()]||labels.es, controls=mediaCopy[lang()]||mediaCopy.es;
  root.querySelector('h2').textContent=text[0];
  const caption=text[index+3];
  main.querySelector('img').alt=caption;
  root.querySelector('.tour-caption').textContent=caption;
  root.querySelector('.tour-number strong').textContent=tag(index);
  setLabel(main,controls.expand+' · '+caption);
  dialog.setAttribute('aria-label',text[0]);
  dialog.querySelector('span').textContent=tag(index)+' / 06 · '+caption;
  dialog.querySelector('img').alt=caption;
  document.querySelectorAll('[data-tour-step]').forEach(b=>setLabel(b,+b.dataset.tourStep>0?controls.next:controls.previous));
  setLabel(dialog.querySelector('[data-tour-close]'),controls.close);
  playback();
}
function render(){
  const p=photos[index], image=main.querySelector('img');
  main.classList.toggle('portrait',p.portrait);
  main.href=p.full;
  image.sizes=p.portrait?'(max-width:700px) 45vw, 395px':'(max-width:700px) 100vw, (max-width:1100px) 78vw, 885px';
  image.srcset=p.srcset;
  image.src=p.url(480);
  if(loaded)stage.querySelectorAll('button').forEach(b=>{
    const adjacent=photos[(index+Number(b.dataset.tourStep)+6)%6];
    b.querySelector('img').src=adjacent.url(480);
  });
  if(dialog.open) dialog.querySelector('img').src=p.full;
  translate();
}
function view(source){
  if(visible && !document.hidden && !viewed.has(index) && analytics('gallery_photo_view',source))viewed.add(index);
}
function move(step,source){
  index=(index+step+6)%6;
  if(source!=='auto')playing=false;
  render();
  if(source!=='auto')analytics('gallery_photo_select',source);
  view(source);
}
toggle.addEventListener('click',()=>{playing=!playing;playback()});
document.querySelectorAll('[data-tour-step]').forEach(b=>b.addEventListener('click',()=>move(+b.dataset.tourStep,'button')));
main.addEventListener('click',e=>{
  if(!dialog.showModal||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  e.preventDefault(); playing=false; playback();
  dialog.querySelector('img').src=photos[index].full;
  dialog.showModal();
  analytics('gallery_photo_open','expand');
});
dialog.querySelector('[data-tour-close]').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>{dialog.querySelector('img').removeAttribute('src');main.focus({preventScroll:true});playback()});
for(const el of [root,dialog]){
  el.addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1,'keyboard')}
  });
  el.addEventListener('focusin',e=>{if(e.target!==toggle && e.target.matches(':focus-visible')){playing=false;playback()}});
}
for(const el of [stage,dialog.querySelector('img')]){
  let start, ignoreClickUntil=0;
  el.addEventListener('dragstart',e=>e.preventDefault());
  el.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0){start=null;return}
    start=[e.clientX,e.clientY]; clearTimeout(timer);
    e.target.setPointerCapture?.(e.pointerId);
  });
  el.addEventListener('pointercancel',()=>{start=null;playback()});
  el.addEventListener('pointerup',e=>{
    if(!start)return;
    const dx=e.clientX-start[0],dy=e.clientY-start[1];
    start=null;
    if(Math.abs(dx)>36&&Math.abs(dx)>1.3*Math.abs(dy)){
      ignoreClickUntil=performance.now()+400;
      move(dx>0?-1:1,'swipe');
    }else playback();
  });
  el.addEventListener('click',e=>{if(e.detail && performance.now()<ignoreClickUntil){e.preventDefault();e.stopPropagation()}},true);
}
new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
document.addEventListener('visibilitychange',()=>{playback();view('return')});
reduced.addEventListener?.('change',()=>{if(reduced.matches){playing=false;playback()}});
if('IntersectionObserver' in window){
  const preload=new IntersectionObserver(([entry])=>{
    if(entry.isIntersecting){loaded=true;render();preload.disconnect()}
  },{rootMargin:'500px'});
  preload.observe(stage);
  new IntersectionObserver(([entry])=>{
    visible=entry.intersectionRatio>=.5; playback();view('scroll');
  },{threshold:[0,.5]}).observe(stage);
}else{visible=loaded=true;render()}
translate();
