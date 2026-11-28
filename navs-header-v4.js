/* NAV's — V4 editorial navigation. No framework, route or external service. */
(()=>{
 'use strict';
 const root=document.querySelector('.nv');if(!root)return;
 const links=[...root.querySelectorAll('.nv-link')];
 const preview=root.querySelector('.nv-preview');
 const photo=preview?.querySelector('.nv-preview__photo');
 const caption=preview?.querySelector('.nv-preview__desc');
 const number=preview?.querySelector('.nv-preview__num');
 const toggle=root.querySelector('.nv-toggle');
 const menu=root.querySelector('.nv-menu');
 const menuImage=menu?.querySelector('.nv-menu__picture img');
 const mobileLinks=[...root.querySelectorAll('.nv-menu__link')];
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const finePointer=matchMedia('(hover:hover) and (pointer:fine)').matches;
 const page=location.pathname.split('/').pop()||'index.html';
 const storedOverflow={value:''};
 let wasFocused=null;
 function close(restore=false){
   if(!menu||!toggle)return;
   const wasOpen=root.classList.contains('nv-menu-open');
   root.classList.remove('nv-menu-open');
   toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open navigation');
   menu.setAttribute('inert','');menu.setAttribute('aria-hidden','true');
   if(wasOpen)document.body.style.overflow=storedOverflow.value;
   if(restore)toggle.focus({preventScroll:true});
 }
 function open(){
   if(!menu||!toggle)return;
   storedOverflow.value=document.body.style.overflow;
   wasFocused=document.activeElement;
   root.classList.add('nv-menu-open');
   toggle.setAttribute('aria-expanded','true');toggle.setAttribute('aria-label','Close navigation');
   menu.removeAttribute('inert');menu.setAttribute('aria-hidden','false');
   document.body.style.overflow='hidden';
   mobileLinks[0]?.focus({preventScroll:true});
 }
 toggle?.addEventListener('click',()=>root.classList.contains('nv-menu-open')?close(true):open());
 mobileLinks.forEach(link=>link.addEventListener('click',()=>close()));
 document.addEventListener('keydown',e=>{
   if(!root.classList.contains('nv-menu-open'))return;
   if(e.key==='Escape'){e.preventDefault();close(true);return;}
   if(e.key==='Tab'){
     const focusables=[toggle,...mobileLinks,root.querySelector('.nv-menu__footer a')].filter(Boolean);
     const index=focusables.indexOf(document.activeElement);
     if(e.shiftKey&&index<=0){e.preventDefault();focusables[focusables.length-1].focus()}
     else if(!e.shiftKey&&index===focusables.length-1){e.preventDefault();focusables[0].focus()}
   }
 });
 addEventListener('resize',()=>{if(innerWidth>1050)close(false)},{passive:true});
 addEventListener('pageshow',e=>{if(e.persisted)close(false);hidePreview()});
 let scrollTick=false;
 function scrollUpdate(){if(scrollTick)return;scrollTick=true;requestAnimationFrame(()=>{root.classList.toggle('is-scrolled',scrollY>35);scrollTick=false})}
 addEventListener('scroll',scrollUpdate,{passive:true});scrollUpdate();
 links.forEach(link=>{if(page!=='index.html'&&link.getAttribute('href')===page)link.setAttribute('aria-current','page')});
 // Photo postcards follow only *navigation links*; other website content stays untouched.
 let targetX=-500,targetY=-500,posX=-500,posY=-500,show=false,frame=0;
 function hidePreview(){show=false;preview?.classList.remove('is-visible')}
 function move(e){
   targetX=Math.min(Math.max(12,e.clientX+20),innerWidth-280);
   targetY=Math.min(Math.max(110,e.clientY+29),innerHeight-205);
 }
 function showPreview(link,e){
   if(!finePointer||reduce||!preview)return;
   const img=link.getAttribute('data-preview')||'';
   if(photo&&photo.getAttribute('src')!==img)photo.setAttribute('src',img);
   if(caption)caption.textContent=link.dataset.caption||'';
   if(number)number.textContent=link.dataset.no||'';
   if(e&&e.clientX!==undefined)move(e);
   else{const r=link.getBoundingClientRect();targetX=Math.max(16,Math.min(innerWidth-280,r.left));targetY=r.bottom+20;}
   if(!show){posX=targetX;posY=targetY;show=true;preview.classList.add('is-visible')}
   if(!frame)frame=requestAnimationFrame(animate);
 }
 function animate(){
   frame=0;if(!show)return;
   posX+=(targetX-posX)*.19;posY+=(targetY-posY)*.19;
   preview.style.transform=`translate3d(${posX}px,${posY}px,0) rotate(-2deg)`;
   frame=requestAnimationFrame(animate);
 }
 links.forEach(link=>{
   link.addEventListener('pointerenter',e=>showPreview(link,e));
   link.addEventListener('pointermove',e=>{if(show)move(e)},{passive:true});
   link.addEventListener('pointerleave',hidePreview);
   link.addEventListener('focus',()=>showPreview(link));
   link.addEventListener('blur',hidePreview);
 });
 // Subtle image-based storytelling also in full-screen touch menu (no delay on navigation).
 mobileLinks.forEach(link=>{
   const change=()=>{if(menuImage&&link.dataset.image&&menuImage.getAttribute('src')!==link.dataset.image)menuImage.setAttribute('src',link.dataset.image)};
   link.addEventListener('pointerenter',change);link.addEventListener('focus',change);
 });
 if(page==='index.html'&&'IntersectionObserver' in window){
   const ids=['services','approach'];
   const io=new IntersectionObserver(entries=>{
     for(const entry of entries){
       const link=root.querySelector('.nv-link[href="#'+entry.target.id+'"]');
       if(link){if(entry.isIntersecting)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current')}
     }
   },{rootMargin:'-15% 0px -66% 0px',threshold:.06});
   ids.forEach(id=>{const target=document.getElementById(id);if(target)io.observe(target)});
 }
})();
