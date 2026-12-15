/* Sonya, the original SM Cyber Design digital guardian. No network requests or analytics. */
(()=>{
  'use strict';
  if(document.getElementById('sonyaWidget'))return;
  const page=(location.pathname.split('/').filter(Boolean).pop()||'index.html').toLowerCase();
  const storeKey='sm-sonya-preference-v1', tipKey='sm-sonya-auto-tip-v1';
  let prefs={hidden:false,quiet:false};
  try{const saved=JSON.parse(localStorage.getItem(storeKey)||'null');if(saved)prefs={hidden:saved.hidden===true,quiet:saved.quiet===true}}catch{}
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const pointer=matchMedia('(hover: hover) and (pointer: fine)');
  const tips={
    home:['Need help choosing a service? I can guide you.','Small tip: security and good design work best together.','Curious about our process? Ask me what happens first.'],
    services:['Not sure where to start? I can help you find a service.','Your project does not need to start with a full redesign.','Need a quote? I can point you to the service builder.'],
    blog:['Security tip: use a unique password and MFA.','A backup is only useful if you can restore it.','Verify unexpected requests through a trusted second channel.'],
    contact:['Need help explaining your project? Start with your goal and timeline.','You do not need to send passwords or sensitive information.','Tell us what you would like to improve; we can discuss the next step.'],
    print:['Looking for something personalized? Ask me how to request custom artwork.','For custom prints, include your preferred item and quantity.','Want to discuss a design? I can point you to the contact form.']
  };
  const group=page==='index.html'?'home':page==='contact.html'?'contact':page==='print-shop.html'?'print':page==='services.html'||/^(secure-|security-privacy|small-business-it-support|it-documentation)/.test(page)?'services':'blog';
  const KB = [
        {kw:['secure','safe','is my website','website security'], a:"The essentials: HTTPS everywhere, two-factor authentication on admin and registrar accounts, regular patching of your CMS and plugins, parameterized database queries, and tested backups. I wrote a full walkthrough on the blog: <a href='website-security-fundamentals.html'>How to Make a Website Secure</a>."},
        {kw:['service','offer','what do you do','what services'], a:"Secure website and application design, security and privacy reviews, and practical documentation for your team. See <a href='services.html'>Services & Pricing</a> to build a custom package."},
        {kw:['cost','price','pricing','how much','quote'], a:"It depends on scope — packages range roughly $650 to $3,200 depending on what you combine. The <a href='services.html'>Services & Pricing</a> page has a quote builder that totals it up as you select."},
        {kw:['password','2fa','mfa','multi-factor','multi factor'], a:"Use unique passwords per account (a password manager helps), and turn on multi-factor authentication everywhere it's offered — it's the single highest-leverage security control for most businesses."},
        {kw:['phishing','scam','fake email','social engineering'], a:"Verify unusual or urgent requests (wire transfers, password resets, vendor changes) through a second channel you already trust — not by replying to the same email or call. More in the blog's <a href='ai-effect-on-security.html'>AI & Security</a> article."},
        {kw:['accessible','accessibility','a11y','wcag'], a:"Accessible design means real color contrast, keyboard navigation, alt text on meaningful images, and semantic HTML so screen readers can make sense of the page — it's built into every site I design, not bolted on after."},
        {kw:['backup','backups','restore'], a:"Back up regularly and actually test that a restore works — an untested backup is a hope, not a plan."},
        {kw:['ux','design principle','good design','ui'], a:"Good UX starts with clarity: one primary action per screen, consistent patterns, and content that answers the visitor's actual question before asking anything of them. Security and usability aren't opposites when they're designed together from the start."},
        {kw:['contact','talk','reach','email','get in touch'], a:"Best place is the <a href='contact.html'>contact page</a> — tell me your business, the service you need, and your timeline, and I'll follow up personally."},
        {kw:['blog','article','read more','topics'], a:"The <a href='blog.html'>blog</a> covers website security fundamentals, AI and security, and specific technical topics like template injection and incident response frameworks."},
        {kw:['ai','artificial intelligence','chatgpt','llm'], a:"AI is changing both sides of security — faster, more convincing attacks, but also faster detection and triage for defenders. See the <a href='ai-effect-on-security.html'>AI Effect on Security</a> article."},
        {kw:['gdpr','privacy','data protection','ccpa'], a:"General principle: collect only what you need, encrypt sensitive data at rest, and know exactly where customer data lives and who can access it. For a specific compliance question, that's worth a direct conversation — <a href='contact.html'>reach out</a>."},
        {kw:['who are you','about'], a:"SM Cyber Design helps businesses design accessible websites and apps, review how they handle customer information, and document security decisions."},
        {kw:['hello','hi','hey'], a:"Hi there! Ask me about website security, accessible design, or what a project with SM Cyber Design looks like."}
      ];
  KB.unshift({kw:['print','personalized','custom artwork','custom print'],a:"For personalized products, start with the <a href='print-shop.html'>Print Shop</a> or send a <a href='contact.html'>custom inquiry</a> with your item, design idea and quantity."},
  {kw:['sonya','your name','who are you'],a:"I'm Sonya, the friendly digital guardian for SM Cyber Design. I use a small set of prepared answers, not a live AI model."},
  {kw:['first step','where to start','choose a service','which service','project goal'],a:"Start with the problem you want to solve. See our <a href='services.html'>services</a> or share your goal and timeline on the <a href='contact.html'>contact page</a>."});
  const fallback="I don't have a prepared answer for that. Please <a href='contact.html'>contact our team</a> for help, or explore the <a href='blog.html'>blog</a>.";
  const widget=document.createElement('div');
  widget.id='sonyaWidget';widget.className='sonya-widget';
  // Only trusted, local static markup; user input is always rendered as text.
  widget.innerHTML=`<div class="sonya-nudge" id="sonyaNudge" hidden><p id="sonyaNudgeText"></p><button type="button" id="sonyaDismiss" aria-label="Dismiss Sonya's tip">×</button></div>
  <button type="button" class="sonya-launch" id="sonyaToggle" aria-label="Open Sonya, your digital guardian" aria-controls="sonyaPanel" aria-expanded="false"><svg viewBox="90 70 220 270" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
              <rect x="100" y="80" width="200" height="180" rx="90" fill="#92006B" stroke="#db00a1" stroke-width="6" />
              <rect x="120" y="110" width="160" height="100" rx="50" fill="#120c14" stroke="#db00a1" stroke-width="4" />
              <ellipse class="sonya-eye sonya-eye-left" cx="165" cy="155" rx="16" ry="20" fill="#D6fb51" />
              <ellipse class="sonya-eye sonya-eye-right" cx="235" cy="155" rx="16" ry="20" fill="#D6fb51" />
              <path class="sonya-smile" d="M180 185 Q200 198 220 185" stroke="#D6fb51" stroke-width="5"
                stroke-linecap="round" fill="none" />
              <path d="M150 260 L250 260 L270 330 L130 330 Z" fill="#92006B" stroke="#db00a1" stroke-width="6" />
              <circle cx="200" cy="295" r="22" fill="#120c14" stroke="#db00a1" stroke-width="3" />
              <path d="M192 295 L198 301 L208 290" stroke="#D6fb51" stroke-width="4" stroke-linecap="round"
                fill="none" />
            </svg><span>Sonya</span></button>
  <section class="sonya-panel" id="sonyaPanel" role="dialog" aria-labelledby="sonyaTitle" hidden>
    <header class="sonya-header"><div><strong id="sonyaTitle">Sonya</strong><span>Your digital guardian</span></div><button type="button" id="sonyaClose" aria-label="Close Sonya">×</button></header>
    <div class="sonya-log" id="sonyaLog" role="log" aria-live="polite" aria-relevant="additions"><p class="sonya-msg sonya-bot">Hi, I'm Sonya! I'm here to make your digital journey a little easier and safer. Ask a question or choose a shortcut.</p></div>
    <div class="sonya-chips" id="sonyaChips"></div>
    <form id="sonyaForm" class="sonya-form"><label for="sonyaInput">Ask Sonya</label><div><input id="sonyaInput" type="text" maxlength="500" autocomplete="off" placeholder="Ask about security or design…"><button type="submit">Send</button></div></form>
    <p class="sonya-note">Prepared FAQ answers, not live AI. Don't share passwords or sensitive information. Questions stay in this page.</p>
    <div class="sonya-settings"><button type="button" id="sonyaTip">Show a tip</button><button type="button" id="sonyaQuiet" aria-pressed="false">Quiet mode</button><button type="button" id="sonyaHide">Hide Sonya</button></div>
  </section>`;
  document.body.append(widget);
  const $=id=>document.getElementById(id);
  const launch=$('sonyaToggle'),panel=$('sonyaPanel'),log=$('sonyaLog'),input=$('sonyaInput'),nudge=$('sonyaNudge'),nudgeText=$('sonyaNudgeText'),quiet=$('sonyaQuiet');
  const footer=document.querySelector('body > footer');
  const restore=document.createElement('button');
  restore.type='button';restore.className='sonya-restore';restore.textContent='Show Sonya';restore.hidden=true;
  if(footer)footer.append(restore);else document.body.append(restore);
  const eyes=[...launch.querySelectorAll('.sonya-eye')];
  let tipTimer=0,hideTimer=0,winkTimer=0,lastTip=-1;
  function save(){try{localStorage.setItem(storeKey,JSON.stringify(prefs))}catch{}}
  function hideNudge(){clearTimeout(hideTimer);nudge.hidden=true}
  function stopTimers(){clearTimeout(tipTimer);clearTimeout(winkTimer);hideNudge();eyes.forEach(eye=>{eye.setAttribute('ry','20');eye.style.transform=''})}
  function syncPrefs(){widget.hidden=prefs.hidden;restore.hidden=!prefs.hidden;quiet.setAttribute('aria-pressed',String(prefs.quiet));quiet.textContent=prefs.quiet?'Quiet mode: on':'Quiet mode: off';if(prefs.quiet||prefs.hidden||motion.matches)stopTimers()}
  function wink(){if(prefs.quiet||motion.matches||prefs.hidden||!eyes[0])return;clearTimeout(winkTimer);eyes[0].setAttribute('ry','3');winkTimer=setTimeout(()=>eyes[0].setAttribute('ry','20'),200)}
  function getTip(){const items=tips[group];let i=Math.floor(Math.random()*items.length);if(i===lastTip)i=(i+1)%items.length;lastTip=i;return items[i]}
  function eligible(){return !prefs.hidden&&!prefs.quiet&&!motion.matches&&pointer.matches&&innerWidth>=800&&!document.hidden&&panel.hidden&&!document.querySelector('input:focus,textarea:focus,select:focus,[contenteditable="true"]:focus,.nav-links.open')}
  function scheduleTip(){
    clearTimeout(tipTimer);
    if(prefs.hidden||prefs.quiet||motion.matches||!pointer.matches)return;
    try{if(sessionStorage.getItem(tipKey))return}catch{}
    tipTimer=setTimeout(()=>{
      if(!eligible())return;
      try{sessionStorage.setItem(tipKey,'1')}catch{}
      nudgeText.textContent=getTip();nudge.hidden=false;wink();
      // Never hide a focused dismiss control; a visitor can dismiss it manually.
      hideTimer=setTimeout(()=>{if(!nudge.contains(document.activeElement))hideNudge()},12000);
    },25000+Math.floor(Math.random()*20000));
  }
  function append(text,who,html=false){
    const el=document.createElement('p');el.className='sonya-msg sonya-'+who;
    if(html){ // KB is static source code, never interpolated with user input.
      el.innerHTML=text;
    }else{el.textContent=text}
    log.append(el);log.scrollTop=log.scrollHeight;
  }
  function answer(q){
    const normalized=q.toLowerCase();let best=null,score=0;
    for(const item of KB){let total=0;for(const word of item.kw){if(normalized.includes(word))total+=word.length}if(total>score){score=total;best=item}}
    return best?best.a:fallback;
  }
  function ask(q){q=q.trim().slice(0,500);if(!q)return;append(q,'user');append(answer(q),'bot',true);wink()}
  function open(){hideNudge();panel.hidden=false;launch.setAttribute('aria-expanded','true');$('sonyaClose').focus();wink()}
  function close(){panel.hidden=true;launch.setAttribute('aria-expanded','false');launch.focus()}
  launch.addEventListener('click',()=>panel.hidden?open():close());
  $('sonyaClose').addEventListener('click',close);
  $('sonyaDismiss').addEventListener('click',()=>{hideNudge();launch.focus()});
  widget.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){e.stopPropagation();close()}else if(e.key==='Escape'&&!nudge.hidden){hideNudge();launch.focus()}});
  $('sonyaForm').addEventListener('submit',e=>{e.preventDefault();ask(input.value);input.value='';input.focus()});
  const options=group==='print'?['Custom print request','How do I contact the team?']:group==='contact'?['Where to start?','What services do you offer?']:group==='blog'?['Website security','Password policy','Accessibility']:['What services do you offer?','How much does a website cost?','Is my website secure?'];
  options.forEach(label=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.addEventListener('click',()=>ask(label));$('sonyaChips').append(b)});
  $('sonyaTip').addEventListener('click',()=>{append(getTip(),'bot');wink()});
  quiet.addEventListener('click',()=>{prefs.quiet=!prefs.quiet;save();syncPrefs();if(!prefs.quiet)scheduleTip()});
  $('sonyaHide').addEventListener('click',()=>{prefs.hidden=true;panel.hidden=true;launch.setAttribute('aria-expanded','false');save();syncPrefs();restore.focus()});
  restore.addEventListener('click',()=>{prefs.hidden=false;save();syncPrefs();launch.focus();scheduleTip()});
  let lastMove=0;
  document.addEventListener('pointermove',e=>{
    if(prefs.hidden||prefs.quiet||motion.matches||!pointer.matches||!panel.hidden||e.pointerType!=='mouse')return;
    if(performance.now()-lastMove<100)return;lastMove=performance.now();
    const r=launch.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2;
    // A tiny local eye movement, not recorded or transmitted.
    const len=Math.max(1,Math.hypot(dx,dy));eyes.forEach(eye=>eye.style.transform='translate('+(dx/len*3)+'px,'+(dy/len*3)+'px)');
  },{passive:true});
  const onMotion=()=>{stopTimers();if(!motion.matches)scheduleTip()};
  if(motion.addEventListener)motion.addEventListener('change',onMotion);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stopTimers();else scheduleTip()});
  syncPrefs();scheduleTip();
})();
