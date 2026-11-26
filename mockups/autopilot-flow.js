let menuAnimation,menuClosing=false,roadLength=0;
let activeRoute=-1,selectedPack='Essentiel',choiceMotion;const choicePose={angle:0};
let demoTimeline,demoPlayback,sectionObserver,mobileDemoObserver,headingIntro,resizeFrame;
const demoState={spread:1,client:1,business:1,booked:1,wire:1},demoLayout=[];
let demoProgress=0,demoPlaying=false,motionFX=new Map(),seenHeadings=new WeakSet();
const clamp=v=>Math.max(0,Math.min(1,v));
const desktopDemo=()=>innerWidth>900;
function pulse(el){motionFX.get(el)?.revert();const a=anime.animate(el,{opacity:[.45,1],translateY:[6,0],duration:400,ease:'outCubic'});motionFX.set(el,a);}
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');let manualMotion=true,scrollFrame=0,entranceObserver;
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)];
const motionAllowed=()=>manualMotion&&!reduceMotion.matches&&!!window.anime;
let entranceEffects=[];
function updateEntrance(){scrollFrame=0;const entrance=q('.flow-entrance'),sticky=q('.flow-stage');const rect=entrance.getBoundingClientRect();const range=entrance.offsetHeight-sticky.offsetHeight;const progress=Math.max(0,Math.min(1,-rect.top/Math.max(1,range)));const moving=motionAllowed();const fade=Math.max(0,Math.min(1,(progress-.48)/.18));const out=1-Math.min(1,progress/.25);
q('.flow-opening').style.opacity=moving?out:1;q('.flow-opening').style.visibility=moving&&out<.01?'hidden':'visible';q('.flow-opening').inert=moving&&out<.2;
q('.flow-opening').style.transform=moving?`translateY(${-progress*55}px)`:'none';
const copy=q('.flow-reveal');copy.style.opacity=moving?fade:0;copy.style.visibility=moving&&fade>.01?'visible':'hidden';copy.inert=!(moving&&fade>.8);copy.style.transform=`translateY(${(1-fade)*24}px)`;
q('.stage-progress span').style.transform=`scaleX(${progress})`;q('.object-caption').style.opacity=moving?out:1;
window.dispatchEvent(new CustomEvent('autopilot:progress',{detail:{progress,motion:moving}}));}
function requestUpdate(){if(!scrollFrame)scrollFrame=requestAnimationFrame(()=>{updateEntrance();updateChoreography();});}
function configureMotion(){
 document.body.dataset.motion=motionAllowed()?'on':'off';
 q('#ap-motion').setAttribute('aria-pressed',String(motionAllowed()));
 q('#ap-motion').textContent=reduceMotion.matches?'Mouvements réduits':motionAllowed()?'Animations actives':'Animations désactivées';
 entranceEffects.forEach(a=>a.revert());entranceEffects=[];entranceObserver?.disconnect();
 configureChoreography();steerChoice(selectedPack,false);syncMenuMotion();dispatchEvent(new Event('autopilot:motion-change'));requestUpdate();
}
q('#ap-motion').addEventListener('click',()=>{manualMotion=!manualMotion;configureMotion()});reduceMotion.addEventListener('change',configureMotion);addEventListener('scroll',requestUpdate,{passive:true});addEventListener('resize',requestUpdate);addEventListener('autopilot:refresh',requestUpdate);
q('#credit').addEventListener('change',event=>{qa('[data-price]').forEach(el=>{el.textContent=Number(el.dataset.price)-(event.target.checked?50:0);if(motionAllowed())pulse(el)});updateRecommendation();});
const offerDetails={Essentiel:{setup:'1 900',monthly:150,copy:'Un site bilingue et une présence locale'},Croisière:{setup:'3 900',monthly:300,copy:'Un site, des réponses WhatsApp et la prise de rendez-vous'},Signature:{setup:'6 900',monthly:790,copy:'Un design sur mesure et un suivi client approfondi'}};
function updateRecommendation(){const offer=offerDetails[selectedPack],discount=q('#credit').checked?50:0;q('#recommended').textContent=selectedPack;q('#recommend-copy').textContent=`${offer.copy}, à partir de ${offer.setup} ₪ de création + ${offer.monthly-discount} ₪ par mois${discount?' avec la mention Autopilot':''}.`;}
function recommend(pack){
 selectedPack=pack;updateRecommendation();
 if(motionAllowed())pulse(q('.recommendation'));
 qa('[data-need]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.need===pack)));
 qa('.plan').forEach(plan=>plan.dataset.selected=String(plan.querySelector('[data-pack]').dataset.pack===pack));
 steerChoice(pack,motionAllowed());
}
qa('[data-need]').forEach(b=>b.addEventListener('click',()=>recommend(b.dataset.need)));qa('[data-pack]').forEach(a=>a.addEventListener('click',()=>recommend(a.dataset.pack)));
// Native anchors remain functional without JS; keyboard users land on the section heading.
qa('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{const target=document.querySelector(a.getAttribute('href'));if(!target)return;target.setAttribute('tabindex','-1');target.focus({preventScroll:true});}));
initialiseChoreography();
initialiseNavigation();
configureMotion();

function initialiseChoreography(){
 // Keep the readable label once in the accessibility tree; its rolling copy is decorative.
 qa('.flow-nav nav a,.nav-contact,.flow-link').forEach(link=>{
  const node=[...link.childNodes].find(n=>n.nodeType===Node.TEXT_NODE&&n.textContent.trim());if(!node)return;
  const label=document.createElement('span');label.className='roll-label';
  const text=document.createElement('span');text.textContent=node.textContent.trim();
  const copy=text.cloneNode(true);copy.className='roll-copy';copy.setAttribute('aria-hidden','true');label.append(text,copy);node.replaceWith(label);
 });
 qa('.section h2').forEach(h=>{
  const lines=h.innerHTML.split(/<br\s*\/?[>]/i);h.innerHTML=lines.map(line=>`<span class="headline-line"><span class="headline-inner">${line.trim()}</span></span>`).join(' ');
 });
 qa('.faq-list details,.service-list details,.billing').forEach(details=>{
  const summary=details.querySelector('summary'),content=document.createElement('div');content.className='details-content';
  [...details.childNodes].filter(node=>node!==summary).forEach(node=>content.append(node));details.append(content);
  let effect,closing=false;
  summary.addEventListener('click',event=>{
   if(!motionAllowed())return;event.preventDefault();effect?.pause();
   const close=details.open&&!closing;closing=close;
   if(!details.open){details.open=true;content.style.height='0px';content.style.opacity='0';}
   content.style.overflow='hidden';
   effect=anime.animate(content,{height:close?0:content.scrollHeight,opacity:close?0:1,duration:330,ease:'inOutCubic',onComplete:()=>{details.open=!close;closing=false;content.style.height='';content.style.opacity='';content.style.overflow='';}});
   motionFX.set(content,effect);
  });
 });
 q('.demo-replay').addEventListener('click',playDemo);
 addEventListener('resize',()=>{cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(()=>{measureDemo();updateChoreography();});});
 addEventListener('wheel',cancelReplay,{passive:true});addEventListener('touchstart',cancelReplay,{passive:true});
 addEventListener('keydown',event=>{if(['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' '].includes(event.key))cancelReplay();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelReplay();motionFX.forEach(a=>a.pause());choiceMotion?.pause();}else{motionFX.forEach(a=>{if(!a.completed)a.resume();});steerChoice(selectedPack,false);requestUpdate();}});
}
function measureDemo(){
 const flow=q('.demo-flow');demoLayout.length=0;
 qa('.demo-device').forEach(el=>demoLayout.push({el,x:flow.clientWidth/2-el.offsetLeft-el.offsetWidth/2}));
}
function configureChoreography(){
 cancelReplay();demoTimeline?.revert();sectionObserver?.disconnect();mobileDemoObserver?.disconnect();headingIntro?.revert();
 motionFX.forEach(a=>a.revert());motionFX.clear();
 qa('.details-content').forEach(el=>{el.style.height='';el.style.opacity='';el.style.overflow='';});
 qa('.headline-inner,.section-head,.timeline article,.language-band>div,.footer-word').forEach(el=>{el.style.opacity='';el.style.transform='';el.style.removeProperty('--section-rule');el.style.removeProperty('--milestone-scale');});
 measureDemo();
 if(!motionAllowed()){Object.assign(demoState,{spread:1,client:1,business:1,booked:1,wire:1});drawDemo();return;}
 demoTimeline=anime.createTimeline({autoplay:false})
  .add(demoState,{spread:[0,1],duration:300,ease:'inOutCubic'},0)
  .add(demoState,{client:[0,1],duration:120,ease:'outCubic'},300)
  .add(demoState,{business:[0,1],duration:170,ease:'outCubic'},480)
  .add(demoState,{booked:[0,1],duration:180,ease:'outBack'},700)
  .add(demoState,{wire:[0,1],duration:570,ease:'inOutSine'},260);
 sectionObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(!entry.isIntersecting)return;sectionObserver.unobserve(entry.target);
  const el=entry.target;
  if(el.matches('h2')){if(seenHeadings.has(el))return;seenHeadings.add(el);const animation=anime.animate(el.querySelectorAll('.headline-inner'),{translateY:['108%',0],rotate:[2,0],opacity:[.25,1],delay:anime.stagger(110),duration:850,ease:'outExpo'});motionFX.set(el,animation);}
  else if(el.matches('.section-head')){el.style.setProperty('--section-rule','1');}
  else if(el.matches('.timeline article')){el.style.setProperty('--milestone-scale','1');pulse(el);}
  else if(el.matches('.footer-word')){const a=anime.animate(el,{translateY:[40,0],opacity:[.4,1],duration:900,ease:'outCubic'});motionFX.set(el,a);}
 }),{threshold:.22});
 qa('.section h2,.section-head,.timeline article,.footer-word').forEach(el=>{if(el.matches('.section-head'))el.style.setProperty('--section-rule','0');if(el.matches('.timeline article'))el.style.setProperty('--milestone-scale','.2');sectionObserver.observe(el);});
 mobileDemoObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(!entry.isIntersecting||desktopDemo())return;mobileDemoObserver.unobserve(entry.target);
  const el=entry.target;
  const a=anime.animate(el,{translateY:[30,0],opacity:[.4,1],duration:650,ease:'outCubic'});motionFX.set(el,a);
  if(el.matches('.demo-chat')){const bubbles=el.querySelectorAll('.bubble');const a=anime.animate(bubbles,{translateY:[16,0],scale:[.96,1],opacity:[0,1],duration:550,delay:anime.stagger(700,{start:350}),ease:'outCubic'});motionFX.set(bubbles,a);}
  if(el.matches('.demo-calendar')){const a=anime.animate(el.querySelector('.calendar-event'),{scale:[.92,1],opacity:[0,1],delay:350,duration:600,ease:'outBack'});motionFX.set(el.querySelector('.calendar-event'),a);}
 }),{threshold:.45});qa('.demo-device').forEach(el=>mobileDemoObserver.observe(el));
 if(scrollY<20){headingIntro=anime.animate('.flow-opening h1,.flow-opening .opening-lead,.flow-opening .flow-link',{translateY:[24,0],opacity:[0,1],delay:anime.stagger(130,{start:150}),duration:950,ease:'outExpo'});}
}
function updateChoreography(){
 updateRouteStory();updateDeliveryRoad();
 document.body.dataset.navCompact=String(scrollY>innerHeight*.8);
 const wrap=q('.showcase-scroll'),stage=q('.showcase');
 demoProgress=clamp(-wrap.getBoundingClientRect().top/Math.max(1,wrap.offsetHeight-stage.offsetHeight));
 if(motionAllowed()&&desktopDemo()&&!demoPlaying){demoTimeline?.seek(demoProgress*1000);drawDemo();}
 else if(!desktopDemo()&&!demoPlaying){Object.assign(demoState,{spread:1,client:1,business:1,booked:1,wire:1});drawDemo();}
 document.body.dataset.demoProgress=String(Math.round(demoProgress*100));
 if(motionAllowed()){
  const band=q('.language-band'),rect=band.getBoundingClientRect();
  if(rect.top<innerHeight&&rect.bottom>0){const offset=(.5-(rect.top+rect.height/2)/innerHeight)*(desktopDemo()?30:12);band.querySelector('div').style.transform=`translateX(${offset}px)`;}
 }
}
function drawDemo(){
 const desktop=desktopDemo(),active=motionAllowed();
 q('.demo-replay>span:first-child').textContent=desktop?'Rejouer le parcours':'Rejouer la réservation';
 demoLayout.forEach(({el,x},index)=>{
  el.style.transform=desktop&&active?`translate3d(${x*(1-demoState.spread)}px,${(index-1)*12*(1-demoState.spread)}px,0) rotate(${(index-1)*-7*(1-demoState.spread)}deg)`:'none';
  el.querySelector('.demo-label').style.opacity=String(desktop&&active?clamp((demoState.spread-.45)/.55):1);
  el.style.zIndex=String(3-index);el.dataset.active=String(index===0?demoState.client<.5:index===1?demoState.client>=.5&&demoState.booked<.5:demoState.booked>=.5);
 });
 const client=q('.bubble.client'),business=q('.bubble.business'),booking=q('.calendar-event'),check=q('.booking-check');
 [[client,demoState.client],[business,demoState.business],[booking,demoState.booked],[check,demoState.booked]].forEach(([el,value])=>{el.style.opacity=String(clamp(value));el.style.transform=`translateY(${(1-value)*12}px) scale(${.94+value*.06})`;});
 const typing=q('.typing-indicator');typing.style.display=desktop&&active&&demoState.client>.6&&demoState.business<.1?'flex':'none';
 typing.querySelectorAll('i').forEach((dot,index)=>dot.style.transform=`translateY(${Math.sin(demoProgress*65+index*1.4)*2}px)`);
 q('.wire-signal').style.strokeDashoffset=String(1-demoState.wire);
 q('.example-cta').style.transform=`scale(${1+Math.sin(clamp((demoState.client)*2)*Math.PI)*.035})`;
 qa('.demo-chapters span').forEach((el,index)=>el.classList.toggle('active',index===(demoState.booked>.5?2:demoState.client>.5?1:0)));
}
function cancelReplay(){if(!demoPlaying)return;demoPlayback?.pause();demoPlaying=false;q('.demo-replay').removeAttribute('aria-busy');}
function playDemo(){
 if(!motionAllowed())return;cancelReplay();
 // Mobile keeps all three panels in normal document flow; replay focuses on the visible final booking.
 if(!desktopDemo()){
  const el=q('.demo-calendar');const a=anime.animate(el.querySelectorAll('.calendar-event,.booking-check'),{scale:[.85,1],opacity:[0,1],delay:anime.stagger(220),duration:750,ease:'outBack'});motionFX.set(el,a);return;
 }
 demoPlaying=true;q('.demo-replay').setAttribute('aria-busy','true');const cursor={progress:0};
 demoPlayback=anime.animate(cursor,{progress:1,duration:4800,ease:'linear',onUpdate:()=>{demoTimeline.seek(cursor.progress*1000);drawDemo();},onComplete:()=>{demoPlaying=false;q('.demo-replay').removeAttribute('aria-busy');}});
}

function updateRouteStory(){
 const cards=qa('.route-story .steps article'),rects=cards.map(el=>el.getBoundingClientRect());
 if(rects.length!==4)return;
 const focusLine=innerHeight*.42;
 let closest=0,distance=Infinity;
 rects.forEach((rect,index)=>{const d=Math.abs(rect.top+rect.height/2-focusLine);if(d<distance){closest=index;distance=d;}});
 const progress=clamp((innerHeight*.5-rects[0].top)/(rects[3].bottom-rects[0].top));
 const dial=q('.dial-progress'),wheel=q('.dial-wheel');
 dial.style.strokeDashoffset=String(motionAllowed()?1-progress:0);
 wheel.style.transform=`rotate(${motionAllowed()?-35+progress*250:0}deg)`;
 if(activeRoute!==closest){
  activeRoute=closest;
  q('.route-counter').innerHTML=`0${closest+1} <small>/ 04</small>`;
  q('.route-caption').textContent=cards[closest].querySelector('h3').textContent;
  cards.forEach((el,index)=>el.dataset.active=String(index===closest));
  qa('.route-stations a').forEach((link,index)=>{if(index===closest)link.setAttribute('aria-current','step');else link.removeAttribute('aria-current');});
  qa('.dial-stations circle').forEach((dot,index)=>dot.dataset.active=String(index===closest));
  const instrument=q('.route-instrument').getBoundingClientRect();
  if(motionAllowed()&&instrument.bottom>0&&instrument.top<innerHeight)pulse(q('.route-readout'));
 }
 const footer=q('.flow-footer'),r=footer.getBoundingClientRect();
 if(r.top<innerHeight&&r.bottom>0){const p=clamp((innerHeight-r.top)/(innerHeight*.8));footer.style.setProperty('--footer-turn',`${motionAllowed()?(1-p)*-22:0}deg`);}
}
function steerChoice(pack,animate){
 const index=['Essentiel','Croisière','Signature'].indexOf(pack);if(index<0)return;
 q('#choice-index').textContent=`0${index+1}`;q('#choice-name').textContent=pack;
 choiceMotion?.pause();
 const render=()=>{q('.choice-wheel').style.transform=`rotate(${choicePose.angle}deg)`;q('.choice-marker').style.transform=`rotate(${choicePose.angle}deg)`;};
 if(animate){choiceMotion=anime.animate(choicePose,{angle:index*120,duration:1050,ease:'outExpo',onUpdate:render});pulse(q('.choice-readout'));}
 else{choicePose.angle=index*120;render();}
}

function initialiseNavigation(){
 const dialog=q('#site-menu'),toggle=q('#menu-toggle');roadLength=q('.road-guide').getTotalLength();
 toggle.addEventListener('click',()=>{
  if(dialog.open)return;menuClosing=false;document.body.classList.add('menu-open');dialog.showModal();toggle.setAttribute('aria-expanded','true');
  const chapters=qa('.menu-chapters a');let current=chapters[0];
  chapters.forEach(link=>{const section=q(link.getAttribute('href'));if(section.getBoundingClientRect().top<innerHeight*.45)current=link;});
  chapters.forEach(link=>{if(link===current)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});
  if(motionAllowed()){
   menuAnimation=anime.createTimeline()
    .add(dialog,{opacity:[0,1],duration:250,ease:'outCubic'},0)
    .add('.menu-chapters a',{translateY:[22,0],opacity:[0,1],duration:650,delay:anime.stagger(55),ease:'outExpo'},80)
    .add('.menu-instrument',{translateY:[18,0],opacity:[0,1],duration:800,ease:'outExpo'},100);
  }
  dispatchEvent(new CustomEvent('autopilot:menu-open',{detail:{index:chapters.indexOf(current)}}));
 });
 q('#menu-close').addEventListener('click',()=>closeMenu());
 dialog.addEventListener('cancel',event=>{event.preventDefault();closeMenu();});
 dialog.addEventListener('keydown',event=>{
  if(event.key!=='Tab')return;
  const controls=[...dialog.querySelectorAll('a[href],button:not([disabled])')].filter(el=>el.getClientRects().length);
  const first=controls[0],last=controls[controls.length-1];
  if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
  else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
 });
 qa('.site-menu a[href^="#"]').forEach(link=>link.addEventListener('click',event=>{event.preventDefault();closeMenu(q(link.getAttribute('href')));}));
 q('#menu-motion').addEventListener('click',()=>{manualMotion=!manualMotion;configureMotion();});
}
function syncMenuMotion(){
 q('#menu-motion').setAttribute('aria-pressed',String(motionAllowed()));q('#menu-motion').textContent=q('#ap-motion').textContent;
 if(!motionAllowed()){menuAnimation?.pause();q('#site-menu').style.opacity='1';qa('.menu-chapters a').forEach(el=>{el.style.opacity='1';el.style.transform='none';});q('.menu-wheel').style.transform='none';}
}
function closeMenu(target){
 const dialog=q('#site-menu');if(!dialog.open||menuClosing)return;menuClosing=true;menuAnimation?.pause();dispatchEvent(new Event('autopilot:menu-close'));
 const finish=()=>{
  dialog.close();document.body.classList.remove('menu-open');q('#menu-toggle').setAttribute('aria-expanded','false');menuClosing=false;dialog.style.opacity='';
  if(target){target.setAttribute('tabindex','-1');target.focus({preventScroll:true});history.pushState(null,'',`#${target.id}`);target.scrollIntoView({behavior:motionAllowed()?'smooth':'instant',block:'start'});}
  else q('#menu-toggle').focus({preventScroll:true});
  requestUpdate();
 };
 if(motionAllowed())menuAnimation=anime.animate(dialog,{opacity:0,duration:200,ease:'inCubic',onComplete:finish});else finish();
}
function updateDeliveryRoad(){
 const road=q('.delivery-road'),rect=road.getBoundingClientRect();
 const progress=motionAllowed()?clamp((innerHeight*.8-rect.top)/(innerHeight*.65)):1;
 const path=q('.road-guide'),point=path.getPointAtLength(roadLength*progress);
 q('.road-progress').style.strokeDashoffset=String(1-progress);
 q('.road-traveller').setAttribute('transform',`translate(${point.x} ${point.y}) rotate(${progress*290})`);
 qa('.road-stop circle').forEach((dot,index)=>dot.dataset.passed=String(progress>=index/3));
 qa('.delivery .timeline article').forEach((card,index)=>card.dataset.passed=String(progress>=index/3));
}
