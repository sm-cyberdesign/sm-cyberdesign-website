/* Shared theme control: default light, persist the visitor's selection. */
(()=>{
  const root=document.documentElement,key='sm-cyberdesign-theme';
  let mode='light';
  try{if(localStorage.getItem(key)==='dark')mode='dark'}catch{}
  root.dataset.theme=mode;
  function init(){
    if(document.querySelector('.sm-theme-hanging'))return;
    const nav=document.querySelector('body > nav[aria-label="Main navigation"], body > .sm-site-nav');
    const footer=document.querySelector('body > footer');
    if(!nav&&!footer)return;
    const button=document.createElement('button');
    button.type='button';
    button.className='sm-theme-toggle sm-theme-hanging';
    button.setAttribute('aria-label','Dark mode');
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 24 24');
    svg.setAttribute('aria-hidden','true');
    svg.setAttribute('focusable','false');
    svg.setAttribute('width','32');
    svg.setAttribute('height','32');
    const path=document.createElementNS('http://www.w3.org/2000/svg','path');
    path.setAttribute('d','M12 2 14.9 8.6 22 9.4 16.7 14.2 18.2 21.3 12 17.6 5.8 21.3 7.3 14.2 2 9.4 9.1 8.6Z');
    path.setAttribute('fill','currentColor');
    svg.append(path);button.append(svg);
    function sync(){
      const dark=root.dataset.theme==='dark';
      button.setAttribute('aria-pressed',String(dark));
      button.title=dark?'Switch to light mode':'Switch to dark mode';
    }
    button.addEventListener('click',()=>{
      root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
      try{localStorage.setItem(key,root.dataset.theme)}catch{}
      sync();
    });
    if(nav){
      const strip=document.createElement('div');
      strip.className='sm-theme-rail';
      const inner=document.createElement('div');
      inner.className='sm-theme-rail-inner';
      inner.append(button);strip.append(inner);nav.after(strip);
    }else{
      const wrap=document.createElement('div');
      wrap.className='sm-theme-wrap';wrap.append(button);footer.append(wrap);
    }
    sync();
    window.addEventListener('storage',event=>{
      if(event.key===key||event.key===null){root.dataset.theme=event.newValue==='dark'?'dark':'light';sync()}
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
