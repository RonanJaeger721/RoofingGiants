import {pages, metadata} from './seo.js';
const A='/assets/';

const brands={

roofing:{name:'Roofing Giants',short:'Roofing',other:'ceiling',eyebrow:'ROOFING GIANTS / HARARE',title:['Complex roofs.','Built with','precision.'],intro:'From the first framework to the final roofline. Chromadek, IBR and tile roofing for homes, schools and commercial properties.',hero:'roof-campus',heroAlt:'Completed green roof on a brick institutional building',aboutTitle:'Confidence, from the top down.',about:'A roof brings the whole building together. From Chromadek and IBR sheeting to concrete tiles and Q tiles, we work across new installations, upgrades, replacements and repairs. Start with the roofing solution that suits your building.',services:[['New roof installations','A considered start for a new build, from the roofing framework to the finished roof.'],['Roof upgrades','Discuss an upgrade that suits your existing building and the roof you have in mind.'],['Roof replacements','Plan the move from an existing roof to a new roofing solution.'],['Maintenance & repairs','Bring us your roofing concerns so the required repairs can be assessed.'],['Concrete & Q-tile roofing','Explore concrete roof tiles and Q tiles for a new build or replacement. Discuss the material, finish and installation your project needs.']],gallery:[['roof-aerial','Complex roof geometry','Aerial view'],['roof-detail','Steel roof detail','Material & finish'],['roof-townhouses','A repeated roofline','Residential development'],['roof-campus','An institutional setting','Completed roof'],['roof-courtyard','Through the courtyard','Project detail'],['roof-tile-installation','From timber to tiles','Roof tile installation']],story:[['roof-structure','Start with the structure','A roof takes shape long before the final sheets are fitted.'],['roof-trusses','Bring every line together','The framework defines the form above.'],['roof-aerial','See the complete picture','Explore the finished roof, with every plane visible.']],quote:'Let’s talk about your roof.',quoteText:'Tell us what you are building, upgrading or repairing. We’ll help you take the next step.',options:['New installation','Roof upgrade','Roof replacement','Maintenance / repairs','Concrete / Q-tile roofing']},

ceiling:{name:'Ceiling Giants',short:'Ceiling',other:'roofing',eyebrow:'CEILING GIANTS / HARARE',title:['A different','kind of','looking up.'],intro:'Gypsum, PVC, suspended and decorative stretch ceilings. Ceiling solutions for homes and commercial spaces, from a clean finish to a statement design.',hero:'ceiling-forest',heroAlt:'Decorative forest canopy stretch ceiling above a living room',aboutTitle:'The room doesn’t end at the walls.',about:'Ceiling Giants works with gypsum, PVC, suspended and acoustic ceilings, ceiling repairs and custom designs. Whether you are finishing a home or planning a commercial interior, start with the ceiling that suits your space.',services:[['Gypsum ceilings','Shape a room with clean ceiling lines, recessed details and a design considered around your interior.'],['PVC ceilings','Explore PVC ceiling finishes for homes and commercial spaces. Discuss the look and requirements of your room.'],['Suspended & acoustic ceilings','Discuss suspended ceiling systems and acoustic solutions for offices, institutions and commercial interiors.'],['Decorative stretch ceilings','Bring sky, botanical imagery or a personalised visual direction into the ceiling above your room.'],['Ceiling repairs','Arrange an assessment of an existing ceiling and discuss the repairs or finishing work it needs.'],['Custom ceiling designs','Share your ideas for the ceiling and lighting layout, then discuss a design for your space.']],gallery:[['ceiling-installation','Clean ceiling lines','Installation photograph'],['ceiling-detail','Recessed ceiling detail','Installation photograph'],['ceiling-forest','A canopy overhead','Decorative design'],['ceiling-clouds','An open-sky feeling','Cloud design'],['ceiling-blossom','Room to look up','Botanical design'],['ceiling-canopy','Nature, framed','Forest composition']],recent:[['ceiling-hall-grid','Suspended grid going in','Commercial hall','wide'],['ceiling-hall-finished','The same hall, ceiling and lights in','Commercial hall','wide'],['ceiling-led-diamonds','Overlapping LED frames','Built-in lighting','tall'],['ceiling-led-spiral','Square LED spiral','Built-in lighting','tall'],['ceiling-led-frames','Twin LED frames','Built-in lighting','tall'],['ceiling-led-interlock','Interlocking LED lines','Built-in lighting','tall'],['ceiling-hall-panels','Fitting panels from the scaffold','Commercial hall','std'],['ceiling-vault-boarding','Boarding a vaulted ceiling','Gypsum ceiling','std'],['ceiling-led-tray','Recessed tray with LED lines','Gypsum and lighting','std']],story:[['ceiling-installation','Start with clean lines','A ceiling gives the whole interior its framework.'],['ceiling-detail','Consider the detail','Recessed forms bring depth to the room above.'],['ceiling-forest','Explore the possibilities','From a quiet finish to a decorative scene, choose the direction for your space.']],quote:'What’s your vision above?',quoteText:'Tell us about your room and the ceiling you have in mind. Start a conversation with Ceiling Giants.',options:['Gypsum ceiling','PVC ceiling','Suspended / acoustic ceiling','Decorative stretch ceiling','Ceiling repairs','Custom design discussion']}

};

const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const image=(name,alt,cls='',lazy=true)=>`<img class="${cls}" src="${A+name}.webp" alt="${esc(alt)}" ${lazy?'loading="lazy"':'fetchpriority="high"'} decoding="async">`;

function wordmark(kind,light=false){if(kind==='ceiling'&&!light)return '<img class="actual-logo ceiling-logo" src="/assets/ceiling-logo.png" alt="Ceiling Giants - Elevating the standard">';if(kind==='roofing'&&!light)return '<img class="actual-logo" src="/assets/roofing-logo.png" alt="Roofing Giants">';return `<span class="wordmark ${light?'light':''}"><span>${kind==='roofing'?'ROOFING':kind==='ceiling'?'CEILING':'THE'}</span><strong>GIANTS<span class="brand-square" aria-hidden="true"></span></strong></span>`;}

function header(kind){return `<header class="site-header ${kind?'':'portal-header'}"><a class="identity" href="/" data-route aria-label="Roofing Giants and Ceiling Giants home">${wordmark(kind)}</a><nav class="brand-tabs" aria-label="Choose your specialist"><a href="/roofing" data-route ${kind==='roofing'?'aria-current="page"':''}><span class="tab-full">Roofing Giants</span><span class="tab-short">Roofing</span></a><a href="/ceiling" data-route ${kind==='ceiling'?'aria-current="page"':''}><span class="tab-full">Ceiling Giants</span><span class="tab-short">Ceilings</span></a></nav>${kind?`<button class="menu-toggle" aria-label="Menu" aria-controls="site-menu" aria-expanded="false"><span></span><span></span></button><nav class="section-nav" id="site-menu" aria-label="Page navigation"><a href="#services">Our expertise</a><a href="#projects">Selected work</a><a href="#enquire" class="nav-contact">Let’s talk</a></nav>`:`<a class="portal-call" href="https://wa.me/263777259302" target="_blank" rel="noopener">WhatsApp us</a>`}</header>`;}

function footer(kind){return `<footer class="footer"><div class="footer-top"><a href="/" data-route class="identity">${wordmark(kind,true)}</a><p>One company. Two specialist identities.<br>From the outside in.</p><a href="/${kind==='roofing'?'ceiling':'roofing'}" data-route class="text-link">Explore ${kind==='roofing'?'Ceiling':'Roofing'} Giants</a></div><div class="footer-details"><a href="tel:+263789221617">+263 78 922 1617</a><a href="https://wa.me/263777259302" target="_blank" rel="noopener">WhatsApp: 0777 259 302</a><span>56 Edinburgh Road, Borrowdale, Harare</span></div><div class="footer-bottom"><span>© ${new Date().getFullYear()} Roofing Giants & Ceiling Giants</span><a href="https://wa.me/263789937251" target="_blank" rel="noopener">Website built & developed by Jaeger Media</a></div></footer>`;}

function portal(){return `${header('')}<main id="main" class="portal portal-centered"><div class="portal-backdrops" aria-hidden="true"><img class="portal-backdrop backdrop-roof" src="${A}roof-campus.webp" alt="" fetchpriority="high"><img class="portal-backdrop backdrop-ceiling" src="${A}ceiling-forest.webp" alt="" decoding="async"><div class="portal-vignette"></div></div><div class="portal-center"><p class="eyebrow">ROOFING GIANTS & CEILING GIANTS · HARARE</p><h1 aria-label="From the outside. To the inside."><span class="opening-line" aria-hidden="true"><span>From</span> <span>the</span> <span>outside.</span></span><span class="opening-line second-line" aria-hidden="true"><span>To</span> <span>the</span> <span>inside.</span></span></h1><p class="portal-lead">Roofing and ceiling specialists in Harare.</p><nav class="center-choices" aria-label="Choose Roofing Giants or Ceiling Giants"><a href="/roofing" data-route data-world="roofing"><span class="choice-top"><span class="choice-label">ROOFING SECTION</span><span class="choice-logo"><img src="/assets/roofing-logo.png" alt="" width="68" height="48"></span></span><strong>Roofing Giants<span>.</span></strong><span class="choice-detail">Installations, upgrades & repairs</span><span class="choice-open">Dive into roofing</span></a><a href="/ceiling" data-route data-world="ceiling"><span class="choice-top"><span class="choice-label">CEILING SECTION</span><span class="choice-logo"><img src="/assets/ceiling-logo.png" alt="" width="68" height="48"></span></span><strong>Ceiling Giants<span>.</span></strong><span class="choice-detail">Gypsum, PVC & decorative ceilings</span><span class="choice-open">Dive into ceilings</span></a></nav></div><div class="portal-bottom"><span>ONE COMPANY. TWO SPECIALIST IDENTITIES.</span><a href="https://wa.me/263777259302" target="_blank" rel="noopener">WhatsApp: 0777 259 302</a><span>BORROWDALE, HARARE</span></div></main>`;}

function brandPage(kind,guide){const b=brands[kind];return `${header(kind)}<main id="main" class="brand-page ${kind} ${guide?"service-guide":""}"><section class="brand-hero"><div class="hero-copy"><p class="eyebrow">${b.eyebrow}</p><h1>${(guide?.heading||b.title).map((t,i)=>`<span class="hero-line ${i===2?'accent':''}">${t}</span>`).join('')}</h1><p class="hero-intro">${guide?.intro||b.intro}</p><div class="hero-actions"><a class="button primary" href="#enquire">${kind==='roofing'?'Request a free inspection':'Discuss your ceiling'}</a><a class="text-link" href="#projects">Explore the work</a></div><p class="hero-location">BORROWDALE, HARARE · ZIMBABWE</p></div><div class="hero-visual">${image(guide?.image||b.hero,guide?.alt||b.heroAlt,'hero-photo',false)}<div class="hero-frame" aria-hidden="true"></div><div class="photo-note glass"><span>${kind==='roofing'?'A roof, considered from every angle.':'A new perspective, right at home.'}</span><span class="note-line" aria-hidden="true"></span><span>${kind==='roofing'?'ROOFING GIANTS':'CEILING GIANTS'}</span></div></div></section>

${guide?guideContent(guide):`<section class="intro-section section-pad"><p class="eyebrow reveal">${kind==='roofing'?'ABOVE EVERYTHING, CONSIDER THE DETAILS.':'MAKE THE FIFTH WALL COUNT.'}</p><div class="intro-grid"><h2 class="reveal">${b.aboutTitle}</h2><div class="intro-body reveal"><p>${b.about}</p><a class="text-link" href="#services">Discover our expertise</a></div></div><div class="division-line" aria-hidden="true"><span></span></div></section>

<section class="story-section" aria-label="${kind==='roofing'?'Roofing project perspectives':'Decorative ceiling ideas'}"><div class="story-sticky"><div class="story-visual">${b.story.map(([img,title],i)=>image(img,title,'story-image '+(i===0?'active':''))).join('')}<div class="story-image-label glass"><span id="story-label">${b.story[0][1]}</span><span class="story-counter" aria-hidden="true">1 / 3</span></div></div><div class="story-copy"><p class="eyebrow">${kind==='roofing'?'THE FORM ABOVE':'A CHANGE OF ATMOSPHERE'}</p><h2>${kind==='roofing'?'Every line.<br>Every angle.<br>The whole picture.':'Look up.<br>Feel somewhere<br>else.'}</h2><div class="story-text-wrap">${b.story.map(([,title,body],i)=>`<div class="story-text ${i===0?'active':''}"><h3>${title}</h3><p>${body}</p></div>`).join('')}</div><div class="story-progress" aria-hidden="true"><span></span></div><p class="story-hint">SCROLL TO EXPLORE</p></div></div></section>

<section id="services" class="services-section section-pad"><div class="section-heading"><div><p class="eyebrow reveal">OUR EXPERTISE</p><h2 class="reveal">${kind==='roofing'?'The right support.<br>At every stage.':'The finish above.<br>The feeling within.'}</h2></div><p class="section-summary reveal">${kind==='roofing'?'New build or existing roof, start with the service your project needs.':'From practical ceiling systems to decorative finishes, discuss the approach that suits your room.'}</p></div><div class="service-layout"><div class="service-image reveal">${image(kind==='roofing'?'roof-detail':'ceiling-installation',kind==='roofing'?'Natural close-up of steel roof sheets':'Ceiling Giants installation with recessed ceiling detail')}</div><div class="service-list">${b.services.map(([title,body],i)=>`<details class="service-item reveal" ${i===0?'open':''}><summary><span>${title}</span><span class="expand-symbol" aria-hidden="true">+</span></summary><div><p>${body}</p><a href="#enquire" class="text-link service-enquire" data-service="${i}">Discuss this service</a></div></details>`).join('')}</div></div>${serviceLinks(kind)}</section>

${b.recent?`<section id="projects" class="recent-section section-pad"><div class="section-heading"><div><p class="eyebrow reveal">RECENT PROJECTS</p><h2 class="reveal">Real rooms.<br>Finished overhead.</h2></div><p class="section-summary reveal">Suspended grids, gypsum and built-in LED lighting, photographed on site by the Ceiling Giants team. Open a photograph for the full view.</p></div><div class="recent-gallery">${b.recent.map(([img,title,category,shape],i)=>`<button class="recent-tile recent-${shape} reveal" data-gallery="${i}" aria-label="View full photograph: ${title}"><span class="project-photo">${image(img,title)}<span class="project-open" aria-hidden="true">+</span></span><span class="project-caption"><strong>${title}</strong><span>${category}</span></span></button>`).join('')}</div></section>

<section class="film-section ceiling-films section-pad" aria-label="Ceiling project films"><div class="film-intro"><p class="eyebrow reveal">FROM THE SITE</p><h2 class="reveal">Watch a ceiling<br>come together.</h2><p class="reveal">One hall from open trusses to a finished suspended ceiling, and LED lines before and after the lights go on. Both films are silent.</p></div><div class="film-pair">${[['hall','Suspended ceiling, start to finish'],['led','LED lighting, built in']].map(([f,label])=>`<figure class="reveal"><video controls muted playsinline preload="none" poster="${A}ceiling-film-${f}-poster.webp" aria-label="Ceiling Giants project film: ${label}"><source src="${A}ceiling-film-${f}.mp4" type="video/mp4">Your browser does not support this video.</video><figcaption>${label}</figcaption></figure>`).join('')}</div></section>

`:''}<section id="${b.recent?'designs':'projects'}" class="projects-section section-pad"><div class="section-heading"><div><p class="eyebrow reveal">SELECTED VIEWS</p><h2 class="reveal">${kind==='roofing'?'Let the roof<br>speak for itself.':'A room with<br>a different view.'}</h2></div><p class="section-summary reveal">${kind==='roofing'?'Explore the work, from the framework to the finished roof. Open a photograph to see the full view.':'Explore installation photographs and decorative design ideas. Open a photograph for the full view.'}</p></div><div class="project-gallery">${b.gallery.map(([img,title,category],i)=>`<button class="project-tile reveal tile-${i}" data-gallery="${i+(b.recent?.length||0)}" aria-label="View full photograph: ${title}"><span class="project-photo">${image(img,title)}<span class="project-open" aria-hidden="true">+</span></span><span class="project-caption"><strong>${title}</strong><span>${category}</span></span></button>`).join('')}</div></section>

${kind==='roofing'?`<section class="film-section section-pad"><div class="film-intro"><p class="eyebrow reveal">FROM THE SITE</p><h2 class="reveal">See the work<br>taking shape.</h2><p class="reveal">A closer look at the roofing process, in the team’s own footage.</p></div><div class="film-player reveal"><video controls playsinline preload="none" poster="${A}roof-townhouses.webp" aria-label="Roofing Giants project film"><source src="${A}roofing-film.mp4" type="video/mp4">Your browser does not support this video.</video></div></section>`:`<section class="ceiling-scene"><div class="scene-photo">${image('ceiling-blossom','Floral decorative ceiling with blossoms and sky')}</div><div class="scene-caption glass"><p class="eyebrow">A DETAIL THAT CHANGES THE ROOM</p><h2>Bring a little<br>outside, inside.</h2><a href="#enquire" class="button light-button">Find your ceiling design</a></div></section>`}

<section class="process-section section-pad"><p class="eyebrow reveal">HOW WE BEGIN</p><h2 class="reveal">A conversation.<br>Then a clear way forward.</h2><div class="process-steps"><div class="reveal"><span class="process-mark" aria-hidden="true"></span><h3>Tell us about the space</h3><p>Share your location, project details and any useful photos.</p></div><div class="reveal"><span class="process-mark" aria-hidden="true"></span><h3>Discuss the right approach</h3><p>We’ll talk through your requirements and the next steps for assessment.</p></div><div class="reveal"><span class="process-mark" aria-hidden="true"></span><h3>Review your quotation</h3><p>Agree the scope and quotation before the work moves ahead.</p></div></div></section>

`}<section id="enquire" class="enquiry-section section-pad"><div class="enquiry-copy"><p class="eyebrow">START A CONVERSATION</p><h2>${b.quote}</h2><p>${b.quoteText}</p><div class="direct-contact"><a href="tel:+263789221617">+263 78 922 1617</a><a href="https://wa.me/263777259302" target="_blank" rel="noopener">WhatsApp: 0777 259 302</a><p>56 Edinburgh Road<br>Borrowdale, Harare</p>${kind==='roofing'?'<a class="email-link" href="mailto:roofinggiantsmarketing@gmail.com">roofinggiantsmarketing@gmail.com</a><a class="text-link" href="https://www.facebook.com/profile.php?id=100084081586925" target="_blank" rel="noopener">Roofing Giants on Facebook</a>':'<a class="text-link" href="https://www.facebook.com/glorioushomes263" target="_blank" rel="noopener">Ceiling Giants on Facebook</a>'}</div></div><form class="quote-form"><p class="form-label">YOUR ${kind==='roofing'?'ROOFING':'CEILING'} PROJECT</p><label for="service">What can we help with?</label><select name="service" id="service">${b.options.map((x,i)=>`<option ${guide?.serviceIndex===i?"selected":""}>${x}</option>`).join('')}</select><div class="form-row"><div><label for="name">Your name</label><input id="name" name="name" autocomplete="name" required maxlength="100" placeholder="Name"></div><div><label for="location">Project location</label><input id="location" name="location" autocomplete="address-level2" required maxlength="150" placeholder="Suburb or town"></div></div><label for="details">Tell us a little more <span>(optional)</span></label><textarea id="details" name="details" rows="3" maxlength="1500" placeholder="Project size, stage or the design you have in mind…"></textarea><button type="submit" class="button primary">Prepare WhatsApp enquiry</button><p class="form-note">This opens your enquiry in WhatsApp. Review the message and send it there. Your details are not stored on this website.</p><div class="handoff" hidden role="status"><p>Your message is ready. Send it in WhatsApp to complete your enquiry.</p><a class="text-link" target="_blank" rel="noopener">Open WhatsApp</a></div></form></section></main>${footer(kind)}<a class="floating-contact" href="#enquire" aria-label="Enquire about ${b.name}"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z"/></svg><span>Let’s talk</span></a>`;}

function serviceLinks(kind) {
  const links = Object.entries(pages).filter(([,page]) => page.kind === kind && page.sections);
  return `<nav class="guide-links" aria-label="Service guides">${links.map(([path,page]) =>
    `<a class="text-link" href="${path}" data-route>${page.service} <span aria-hidden="true">↗</span></a>`
  ).join('')}</nav>`;
}

function guideContent(page) {
  const {kind,sections} = page;
  const b = brands[kind];
  const photos = (b.recent || b.gallery).slice(0,3);
  return `<section id="services" class="guide-body section-pad">
    ${sections.map(([heading,copy]) => `<div class="intro-grid reveal"><h2>${heading}</h2><div class="intro-body"><p>${copy}</p></div></div>`).join('')}
    ${serviceLinks(kind)}
  </section>
  <section id="projects" class="guide-projects section-pad">
    <h2>On site with ${b.name}</h2>
    <div class="guide-photos">${photos.map(([file,title]) => image(file,title)).join('')}</div>
    <a class="text-link" href="/${kind}#projects">See all ${kind} projects</a>
  </section>`;
}

export function pageMarkup(path) {
  const page = pages[path];
  return page.kind ? brandPage(page.kind,page.sections ? page : null) : portal();
}

function start(){
let current='',cleanup=()=>{},galleryItems=[],galleryIndex=0,galleryTrigger=null;

const app=document.querySelector('#app');

function render(){
  cleanup();
  const path = location.pathname.replace(/\/$/,'') || '/';
  const page = pages[path];
  current = page.kind;
  if (app.dataset.path !== path) {
    app.innerHTML = pageMarkup(path);
    app.dataset.path = path;
    const data = metadata(path);
    document.title = data.title;
    document.querySelector('link[rel="canonical"]').href = data.url;
    for (const [name,value] of Object.entries(data.tags)) {
      const attribute = name.startsWith('og:') ? 'property' : 'name';
      document.querySelector('meta['+attribute+'="'+name+'"]').content = value;
    }
    document.querySelector('#structured-data').textContent = data.schema;
  }
  document.body.dataset.brand = current || 'portal';
  galleryItems = current ? [...(brands[current].recent||[]),...brands[current].gallery] : [];
  bind();
  if(location.hash) requestAnimationFrame(()=>document.querySelector(location.hash)?.scrollIntoView());
}

function bind(){document.documentElement.classList.toggle('js-motion',!matchMedia('(prefers-reduced-motion: reduce)').matches);const controller=new AbortController(),signal=controller.signal;let raf=0;

const portalEl=document.querySelector('.portal-centered');
const portalMotion=matchMedia('(prefers-reduced-motion: reduce)');
let openingTimer=0, backgroundAnimation=null, currentWorld='';
function showWorld(world,animate=true){
  if(!portalEl||signal.aborted)return;
  portalEl.dataset.preview=world;
  if(currentWorld===world)return;
  currentWorld=world;
  backgroundAnimation?.cancel();
  if(animate&&!portalMotion.matches){
    const photo=portalEl.querySelector(world==='ceiling'?'.backdrop-ceiling':'.backdrop-roof');
    backgroundAnimation=photo.animate([{transform:'scale(1.045) translateY(-0.5%)'},{transform:'scale(1) translateY(0)'}],{duration:2000,easing:'cubic-bezier(.22,1,.36,1)'});
  }
}
function stopOpening(){clearTimeout(openingTimer);}
if(portalEl){
  const photo=portalEl.querySelector('.backdrop-roof');
  photo.decode().catch(()=>{}).then(()=>{
    if(signal.aborted||currentWorld)return;
    showWorld('roofing');
    if(!portalMotion.matches)openingTimer=setTimeout(()=>showWorld('ceiling'),2100);
  });
  document.querySelectorAll('[data-world]').forEach(link=>{
    const show=()=>{stopOpening();showWorld(link.dataset.world);};
    link.addEventListener('pointerenter',show,{signal});
    link.addEventListener('focus',show,{signal});
  });
  portalMotion.addEventListener('change',()=>{if(portalMotion.matches){stopOpening();backgroundAnimation?.cancel();}},{signal});
}
document.querySelectorAll('[data-route]').forEach(a=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();navigate(a.getAttribute('href'));},{signal}));

const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.section-nav');menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.classList.toggle('is-open',!open);},{signal});nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('is-open');},{signal}));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu?.getAttribute('aria-expanded')==='true'){menu.setAttribute('aria-expanded','false');nav.classList.remove('is-open');menu.focus();}},{signal});

const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{entry.target.classList.toggle('is-visible',entry.isIntersecting);}),{threshold:.09,rootMargin:'0px 0px -24px 0px'});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

const story=document.querySelector('.story-section'),reduced=matchMedia('(prefers-reduced-motion: reduce)');let last=-1;

function update(){raf=0;document.querySelector('.site-header')?.classList.toggle('scrolled',scrollY>30);if(story&&innerWidth>760&&!reduced.matches){const rect=story.getBoundingClientRect(),range=story.offsetHeight-innerHeight;const progress=Math.max(0,Math.min(1,-rect.top/range));story.style.setProperty('--progress',progress);const active=Math.min(2,Math.floor(progress*3));if(active!==last){last=active;story.querySelectorAll('.story-image,.story-text').forEach((el,i)=>el.classList.toggle('active',i%3===active));story.querySelector('#story-label').textContent=brands[current].story[active][1];story.querySelector('.story-counter').textContent=`${active+1} / 3`;}}}

const onScroll=()=>{if(!raf)raf=requestAnimationFrame(update);};window.addEventListener('scroll',onScroll,{passive:true,signal});window.addEventListener('resize',onScroll,{signal});update();

document.querySelectorAll('[data-gallery]').forEach(btn=>btn.addEventListener('click',()=>{galleryTrigger=btn;galleryIndex=Number(btn.dataset.gallery);showGallery();document.querySelector('#gallery-dialog').showModal();document.body.classList.add('modal-open');},{signal}));

document.querySelectorAll('.service-enquire').forEach(a=>a.addEventListener('click',()=>{document.querySelector('#service').selectedIndex=Math.min(Number(a.dataset.service),brands[current].options.length-1);},{signal}));

document.querySelectorAll('.quote-form input').forEach(input=>input.addEventListener('input',()=>input.setCustomValidity(''),{signal}));document.querySelector('.quote-form')?.addEventListener('submit',e=>{e.preventDefault();const form=e.currentTarget;if(!form.reportValidity())return;const d=new FormData(form);for(const field of ['name','location']){const input=form.elements[field];input.setCustomValidity(d.get(field).trim()?'':'Please enter your '+(field==='name'?'name':'project location')+'.');if(!input.reportValidity())return;}const text=`Hello ${brands[current].name}, I would like to discuss a project.\n\nService: ${d.get('service')}\nName: ${d.get('name').trim()}\nLocation: ${d.get('location').trim()}${d.get('details').trim()?'\nDetails: '+d.get('details').trim():''}`;const url='https://wa.me/263777259302?text='+encodeURIComponent(text);const handoff=form.querySelector('.handoff');handoff.hidden=false;handoff.querySelector('a').href=url;window.open(url,'_blank','noopener,noreferrer');},{signal});

const films=[...document.querySelectorAll('.film-pair video')];films.forEach(v=>v.addEventListener('play',()=>films.forEach(o=>{if(o!==v)o.pause();}),{signal}));

cleanup=()=>{controller.abort();observer.disconnect();cancelAnimationFrame(raf);stopOpening();backgroundAnimation?.cancel();};}

function navigate(path){if(document.startViewTransition&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.startViewTransition(()=>{history.pushState({},'',path);window.scrollTo({top:0,behavior:'instant'});render();document.querySelector('#main').setAttribute('tabindex','-1');document.querySelector('#main').focus({preventScroll:true});});}else{history.pushState({},'',path);window.scrollTo({top:0,behavior:'instant'});render();document.querySelector('#main').setAttribute('tabindex','-1');document.querySelector('#main').focus({preventScroll:true});}}

const dialog=document.querySelector('#gallery-dialog');function showGallery(){const [img,title,category]=galleryItems[galleryIndex];document.querySelector('#gallery-image').src=A+img+'.webp';document.querySelector('#gallery-image').alt=title;document.querySelector('#gallery-caption').textContent=`${title} · ${category} · ${galleryIndex+1} / ${galleryItems.length}`;}

function closeGallery(){dialog.close();}

document.querySelector('.dialog-close').addEventListener('click',closeGallery);dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');galleryTrigger?.focus();});dialog.addEventListener('click',e=>{if(e.target===dialog)closeGallery();});document.querySelector('#gallery-prev').addEventListener('click',()=>{galleryIndex=(galleryIndex-1+galleryItems.length)%galleryItems.length;showGallery();});document.querySelector('#gallery-next').addEventListener('click',()=>{galleryIndex=(galleryIndex+1)%galleryItems.length;showGallery();});dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight')document.querySelector('#gallery-next').click();if(e.key==='ArrowLeft')document.querySelector('#gallery-prev').click();});

window.addEventListener('popstate',()=>{const route=location.pathname.replace(/\/$/,'');if((route||'/')===app.dataset.path)return;render();window.scrollTo({top:0,behavior:'instant'});});render();


}
if(typeof document!=='undefined') start();
