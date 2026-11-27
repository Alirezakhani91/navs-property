(()=>{
 const root=document.documentElement;
 const nav=document.querySelector('.site-header');
 const toggle=document.querySelector('.menu-toggle');
 const mobile=document.querySelector('.mobile-nav');
 if(toggle&&nav&&mobile){
  toggle.addEventListener('click',()=>{
   const open=!nav.classList.contains('menu-open');
   nav.classList.toggle('menu-open',open);
   toggle.setAttribute('aria-expanded',open?'true':'false');
   toggle.setAttribute('aria-label',open?'Close menu':'Open menu');
  });
  mobile.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('menu-open');toggle.setAttribute('aria-expanded','false');}));
  window.addEventListener('keydown',e=>{if(e.key==='Escape'){nav.classList.remove('menu-open');toggle.setAttribute('aria-expanded','false');}});
 }
 let previous=window.scrollY;
 const onScroll=()=>{
  const y=window.scrollY;
  nav?.classList.toggle('scrolled',y>25);
  if(!nav?.classList.contains('menu-open'))nav?.classList.toggle('hidden-down',y>200&&y>previous+3);
  previous=y;
 };
 window.addEventListener('scroll',onScroll,{passive:true});onScroll();
 if(window.IntersectionObserver&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  root.classList.add('has-motion');
  const io=new IntersectionObserver(items=>items.forEach(it=>{if(it.isIntersecting){it.target.classList.add('visible');io.unobserve(it.target);}}),{threshold:.08});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
 }
 const halo=document.querySelector('.cursor-halo');
 if(halo&&matchMedia('(hover:hover) and (pointer:fine)').matches){
  let x=0,y=0,cx=0,cy=0,visible=false;
  document.addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;if(!visible){visible=true;halo.style.opacity='1';requestAnimationFrame(move);}});
  document.addEventListener('pointerleave',()=>{halo.style.opacity='0';visible=false;});
  const move=()=>{if(!visible)return;cx+=(x-cx)*.115;cy+=(y-cy)*.115;halo.style.transform=`translate3d(${cx-190}px,${cy-190}px,0)`;requestAnimationFrame(move)};
 }
 const current=(location.pathname.split('/').pop()||'index.html');
 document.querySelectorAll('.nav-links a,.mobile-nav a').forEach(a=>{if(a.getAttribute('href')===current)a.setAttribute('aria-current','page');});
 document.querySelectorAll('img[data-fallback]').forEach(img=>{const fix=()=>{const fallback=img.dataset.fallback;if(fallback&&!img.src.endsWith(fallback)){img.src=fallback;img.removeAttribute('srcset');}};img.addEventListener('error',fix,{once:true});if(img.complete&&img.naturalWidth===0)fix();});
})();