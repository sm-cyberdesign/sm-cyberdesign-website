/* Shared theme control. Apply saved preference before paint; default to light. */
(()=>{
  const root=document.documentElement, key='sm-cyberdesign-theme';
  let mode='light';
  try{if(localStorage.getItem(key)==='dark')mode='dark'}catch{}
  root.dataset.theme=mode;
  function init(){
    if(document.querySelector('.sm-theme-hanging,.sm-theme-wrap'))return;
    const nav=document.querySelector('body > nav[aria-label="Main navigation"], body > .sm-site-nav');
    const footer=document.querySelector('body > footer');
    const controls=[];
    function sync(){
      const dark=root.dataset.theme==='dark';
      for(const {button,state} of controls){
        button.setAttribute('aria-pressed',String(dark));
        state.textContent=dark?'On':'Off';
      }
    }
    function toggle(){
      root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
      try{localStorage.setItem(key,root.dataset.theme)}catch{}
      sync();
    }
    function createToggle(hanging){
      const button=document.createElement('button');
      button.type='button';
      button.className='sm-theme-toggle'+(hanging?' sm-theme-hanging':'');
      button.setAttribute('aria-label','Dark mode');
      if(hanging){
        const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
        svg.setAttribute('viewBox','0 0 24 24');
        svg.setAttribute('aria-hidden','true');
        svg.setAttribute('focusable','false');
        svg.setAttribute('width','24');
        svg.setAttribute('height','24');
        const path=document.createElementNS('http://www.w3.org/2000/svg','path');
        path.setAttribute('d','M20.9 14.1A9 9 0 0 1 9.9 3.1 9.1 9.1 0 1 0 20.9 14.1Z');
        path.setAttribute('fill','currentColor');
        svg.append(path);button.append(svg);
      }
      const label=document.createElement('span');label.textContent='Dark mode';
      const state=document.createElement('span');state.className='sm-theme-state';
      state.setAttribute('aria-hidden','true');
      button.append(label,state);
      button.addEventListener('click',toggle);
      controls.push({button,state});
      return button;
    }
    if(nav){
      const strip=document.createElement('div');
      strip.className='sm-theme-rail';
      const inner=document.createElement('div');
      inner.className='sm-theme-rail-inner';
      inner.append(createToggle(true));strip.append(inner);nav.after(strip);
    }
    if(footer){
      const wrap=document.createElement('div');wrap.className='sm-theme-wrap';
      wrap.append(createToggle(false));footer.append(wrap);
    }
    sync();
    window.addEventListener('storage',event=>{
      if(event.key===key||event.key===null){root.dataset.theme=event.newValue==='dark'?'dark':'light';sync()}
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
