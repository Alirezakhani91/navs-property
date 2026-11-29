/* Navid Group | Silver Floating Portal v1.0
   Adds a small accessible link to Navid Group on every page.
   Does not change navigation, document layout or page styles.
*/
(function () {
  'use strict';
  const LINK = 'https://alirezakhani91.github.io/Navid-Group/';
  const ID = 'ng-silver-portal';
  function mount() {
    if (!document.body || document.getElementById(ID)) return;
    if (!document.getElementById('ng-silver-portal-style')) {
      const style = document.createElement('style');
      style.id = 'ng-silver-portal-style';
      style.textContent = `
#ng-silver-portal {all:initial; box-sizing:border-box; position:fixed !important; inset:auto 22px 25px auto !important; z-index:890 !important; display:flex !important; align-items:center !important; justify-content:center !important; width:92px !important; height:92px !important; margin:0 !important; padding:0 !important; cursor:pointer !important; text-decoration:none !important; isolation:isolate; -webkit-tap-highlight-color:transparent;}
#ng-silver-portal *,#ng-silver-portal *::before,#ng-silver-portal *::after {box-sizing:border-box;}
#ng-silver-portal .ngp-visual {position:relative; display:block; width:100%; height:100%; filter:drop-shadow(0 6px 17px rgba(0,0,0,.30)); transition:filter .4s ease,transform .65s cubic-bezier(.18,.8,.2,1); transform:translateZ(0);}
#ng-silver-portal .ngp-visual::before {content:'';position:absolute;inset:7.4%;border:1px solid rgba(224,231,239,.32);border-radius:50%;opacity:0;z-index:-1;transform:scale(.9);transition:transform .6s ease,opacity .6s ease;box-shadow:0 0 18px rgba(190,209,221,.20);}
#ng-silver-portal .ngp-photo {display:block !important; width:100% !important; height:100% !important; object-fit:contain !important; max-width:none !important; border:0 !important; border-radius:0 !important; pointer-events:none !important; filter:none !important; opacity:1 !important; transform:none !important;}
#ng-silver-portal .ngp-hint {position:absolute;right:calc(100% - 1px);top:50%;transform:translate(9px,-50%) scale(.965);transform-origin:right center;display:flex;flex-direction:column;gap:4px;min-width:170px;padding:15px 19px 14px;opacity:0;visibility:hidden;pointer-events:none;transition:opacity .35s ease,transform .45s cubic-bezier(.2,.75,.25,1),visibility .35s; background:linear-gradient(135deg,rgba(18,20,24,.96),rgba(38,42,49,.97));border:1px solid rgba(226,231,238,.23);border-radius:3px;box-shadow:0 12px 30px rgba(0,0,0,.26);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);font-family:Arial,Helvetica,sans-serif !important;text-align:left !important;white-space:nowrap;}
#ng-silver-portal .ngp-kicker {font-size:9px !important;line-height:1.3 !important;letter-spacing:.18em !important;font-weight:600 !important;color:#a8b1be !important;text-transform:uppercase !important;}
#ng-silver-portal .ngp-name {font-size:16px !important;line-height:1.2 !important;letter-spacing:.01em !important;font-weight:500 !important;color:#f6f7fa !important;}
#ng-silver-portal .ngp-hint::after {content:'↗';position:absolute;top:19px;right:15px;font:16px/1 Arial,sans-serif;color:#cdd4dc;}
#ng-silver-portal:hover .ngp-visual,#ng-silver-portal:focus-visible .ngp-visual {transform:scale(1.09) rotate(-4deg);filter:drop-shadow(0 5px 22px rgba(195,206,221,.32));}
#ng-silver-portal:hover .ngp-visual::before,#ng-silver-portal:focus-visible .ngp-visual::before {opacity:1;transform:scale(1.17);}
#ng-silver-portal:hover .ngp-hint,#ng-silver-portal:focus-visible .ngp-hint {opacity:1;visibility:visible;transform:translate(-2px,-50%) scale(1);}
#ng-silver-portal:focus-visible {outline:2px solid #d8dde6 !important;outline-offset:3px;border-radius:50%;}
@media(max-width:760px){#ng-silver-portal {width:70px !important;height:70px !important;right:9px !important;bottom:max(10px,env(safe-area-inset-bottom,0px)) !important;}#ng-silver-portal .ngp-hint {display:none !important;}}
@media(max-width:400px){#ng-silver-portal{width:63px !important;height:63px !important;right:5px !important;}}
@media(prefers-reduced-motion:reduce){#ng-silver-portal *,#ng-silver-portal *::before,#ng-silver-portal *::after {transition:none !important;animation:none !important;}}
      `;
      document.head.appendChild(style);
    }
    const a = document.createElement('a');
    a.id = ID;
    a.href = LINK;
    a.setAttribute('aria-label', 'Visit Navid Group — explore both businesses');
    a.title = 'Visit Navid Group';
    a.innerHTML = `<span class="ngp-visual" aria-hidden="true"><img class="ngp-photo" src="navid-group-silver-badge.png" alt="" width="440" height="440" draggable="false"></span><span class="ngp-hint" aria-hidden="true"><span class="ngp-kicker">Explore our group</span><span class="ngp-name">Navid Group</span></span>`;
    document.body.appendChild(a);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, {once:true});
  else mount();
  window.addEventListener('pageshow', mount);
})();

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
