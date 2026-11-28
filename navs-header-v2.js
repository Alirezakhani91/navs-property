/* NAV'S — Architectural Header V2. Standalone; no framework dependency. */
(()=>{
  'use strict';
  const root=document.querySelector('.nh');
  if(!root) return;
  const toggle=root.querySelector('.nh-toggle');
  const panel=root.querySelector('.nh-mobile');
  const rail=root.querySelector('.nh-rail');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const current=location.pathname.split('/').pop()||'index.html';
  let lastFocus=null;
  function closeMenu(restore=false){
    if(!toggle||!panel)return;
    root.classList.remove('nh-menu-open');
    toggle.setAttribute('aria-expanded','false');
    toggle.setAttribute('aria-label','Open navigation');
    panel.setAttribute('inert','');
    document.body.style.overflow='';
    if(restore) toggle.focus({preventScroll:true});
  }
  function openMenu(){
    if(!toggle||!panel)return;
    lastFocus=document.activeElement;
    root.classList.add('nh-menu-open');
    toggle.setAttribute('aria-expanded','true');
    toggle.setAttribute('aria-label','Close navigation');
    panel.removeAttribute('inert');
    document.body.style.overflow='hidden';
    const first=panel.querySelector('a');
    if(first)first.focus({preventScroll:true});
  }
  toggle?.addEventListener('click',()=>root.classList.contains('nh-menu-open')?closeMenu(true):openMenu());
  panel?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>closeMenu(false)));
  document.addEventListener('keydown',e=>{
    if(!root.classList.contains('nh-menu-open'))return;
    if(e.key==='Escape'){e.preventDefault();closeMenu(true);return;}
    if(e.key==='Tab'){
      const links=[...panel.querySelectorAll('a')].filter(el=>el.offsetParent!==null);
      const focusables=[toggle,...links];
      const ix=focusables.indexOf(document.activeElement);
      if(e.shiftKey&&ix<=0){e.preventDefault();focusables[focusables.length-1].focus()}
      else if(!e.shiftKey&&ix===focusables.length-1){e.preventDefault();focusables[0].focus()}
    }
  });
  addEventListener('resize',()=>{if(innerWidth>1110&&root.classList.contains('nh-menu-open'))closeMenu()}, {passive:true});
  addEventListener('pageshow',()=>closeMenu(false));
  // Responds to the actual scroll position, without hiding the brand on scroll.
  let scheduled=false;
  addEventListener('scroll',()=>{
    if(scheduled)return;
    scheduled=true;
    requestAnimationFrame(()=>{root.classList.toggle('is-scrolled',scrollY>44);scheduled=false;});
  },{passive:true});
  root.classList.toggle('is-scrolled',scrollY>44);
  // Highlight current page. Home anchors are highlighted when the section is visible.
  root.querySelectorAll('.nh-chapter').forEach(a=>{
    if(a.getAttribute('href')===current&&current!=='index.html')a.setAttribute('aria-current','page');
  });
  if(current==='index.html'&&'IntersectionObserver' in window){
    const sectionMap=[['services','#services'],['approach','#approach']];
    const io=new IntersectionObserver(items=>{
      for(const item of items){
        const a=root.querySelector('.nh-chapter[href="'+sectionMap.find(([id])=>id===item.target.id)?.[1]+'"]');
        if(a){if(item.isIntersecting)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}
      }
    },{threshold:.16,rootMargin:'-10% 0px -60% 0px'});
    sectionMap.forEach(([id])=>{const el=document.getElementById(id);if(el)io.observe(el)});
  }
  // Light under a moving cursor within the navigation rail.
  if(rail&&!reduce&&matchMedia('(hover:hover) and (pointer:fine)').matches){
    rail.addEventListener('pointermove',e=>{
      const r=rail.getBoundingClientRect();
      rail.style.setProperty('--nh-mx',`${e.clientX-r.left}px`);
      rail.style.setProperty('--nh-my',`${e.clientY-r.top}px`);
    },{passive:true});
  }
})();
