const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const finePointer=matchMedia('(hover: hover) and (pointer: fine)');
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
let effects=[],journey=[],observer,enabled=true,frame=0,tilt;
const moving=()=>enabled&&!reduce.matches&&!!window.anime;
const keep=a=>(effects.push(a),a);
const descriptions={Essentiel:'Un site bilingue et une présence locale, à partir de 1 900 ₪ de création + 150 ₪ par mois.',Croisière:'Un site, des réponses WhatsApp et la prise de rendez-vous, à partir de 3 900 ₪ de création + 300 ₪ par mois.',Signature:'Un design sur mesure et un suivi client approfondi, à partir de 6 900 ₪ de création + 790 ₪ par mois.'};
// Preserve the heading's text, emphasis and natural responsive wrapping.
const heading=$('h1');heading.setAttribute('aria-label',heading.textContent.replace(/\s+/g,' ').trim());
const walker=document.createTreeWalker(heading,NodeFilter.SHOW_TEXT);const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
nodes.forEach(node=>{const fragment=document.createDocumentFragment();node.textContent.split(/(\s+)/).forEach(word=>{if(!word.trim()){fragment.append(document.createTextNode(word));return}const span=document.createElement('span');span.className='motion-word';span.textContent=word;span.setAttribute('aria-hidden','true');fragment.append(span)});node.replaceWith(fragment)});
function endJourney(){journey.forEach(a=>a.revert());journey=[];$('.map-panel').dataset.travelling='false';}
function stop(){observer?.disconnect();endJourney();effects.forEach(a=>a.revert());effects=[];tilt?.revert();tilt=null;$('.map-panel>svg').style.transform='';}
function pulse(index){if(!moving())return;const ring=$$('.signal-rings circle')[index];keep(anime.animate(ring,{scale:[.7,3.5],opacity:[.9,0],duration:1000,ease:'outCubic'}));keep(anime.animate($$('.stations circle')[index],{scale:[1,1.5,1],duration:650,ease:'outExpo'}));}
function demo(automatic=false){endJourney();const label=$('#status');if(!moving()){label.textContent='Site → WhatsApp → rendez-vous → suivi';return;}$('.map-panel').dataset.travelling='true';const {animate,svg}=anime;const duration=automatic?3400:5200;let last=-1;
// Actual arc-length positions of the four SVG stations.
const path=$('#track'),length=path.getTotalLength();
const thresholds=$$('.stations circle').map(station=>{let closest=0,distance=Infinity;const x=Number(station.getAttribute('cx')),y=Number(station.getAttribute('cy'));for(let n=0;n<=1000;n++){const point=path.getPointAtLength(length*n/1000),d=(point.x-x)**2+(point.y-y)**2;if(d<distance){distance=d;closest=n/1000}}return closest;});
journey.push(animate('#traveller',{...svg.createMotionPath('#track'),duration,ease:'linear',onUpdate:self=>{let step=thresholds.findLastIndex(p=>self.progress>=p);if(step!==last){pulse(step);if(!automatic)label.textContent=['01 / Une demande arrive sur votre site','02 / Une réponse WhatsApp accueille le client','03 / Le client choisit son rendez-vous','04 / La demande rejoint votre suivi'][step];last=step}},onComplete:()=>{label.textContent=automatic?'Quatre étapes. Une demande prise en charge.':'Parcours terminé · exemple simulé';$('.map-panel').dataset.travelling='false';}}));
$$('.signal-trail circle').forEach((dot,i)=>journey.push(animate(dot,{...svg.createMotionPath('#track'),opacity:[.55-i*.12,0],duration,delay:90*(i+1),ease:'linear'})));
}
function revealSections(){observer?.disconnect();if(!moving())return;
observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(!entry.isIntersecting)return;observer.unobserve(entry.target);const target=entry.target;const design=document.body.dataset.design;
if(target.matches('.section-head')){keep(anime.animate(target,{'--line-progress':[0,1],duration:1100,ease:'inOutCubic'}));return}
if(target.matches('.language-band')){keep(anime.animate(target.children,{y:[20,0],opacity:[.3,1],delay:anime.stagger(130),duration:850,ease:'outExpo'}));return}
const children=target.matches('.steps,.timeline,.plans,.ownership-items')?[...target.children]:[target];
keep(anime.animate(children,{y:[design==='atlas'?45:26,0],opacity:[.18,1],rotate:design==='atlas'?[1.5,0]:[0,0],delay:anime.stagger(design==='night'?110:85),duration:900,ease:'outExpo'}));
if(target.matches('.steps,.timeline'))keep(anime.animate(target.querySelectorAll('.station-number,.eyebrow'),{opacity:[0,1],scale:[.85,1],delay:anime.stagger(140,{start:150}),duration:700,ease:'outExpo'}));
})},{threshold:.12,rootMargin:'0px 0px -35px 0px'});
$$('.section-head,.statement-grid,.steps,.language-band,.plans:not(.scroll-plans),.launch,.extras-layout,.timeline,.ownership-items,.faq,.choose').forEach(el=>observer.observe(el));
}
function intro(){stop();const on=moving();document.body.dataset.motion=on?'on':'off';dispatchEvent(new Event('autopilot:motion-change'));$('#motion-toggle').setAttribute('aria-pressed',String(on));$('#motion-toggle').textContent=reduce.matches?'Mouvements réduits':on?'Animations actives':'Animations désactivées';$('#status').textContent='Démonstration du parcours Croisière';if(!on)return;
const {animate,createTimeline,stagger,svg}=anime;const design=document.body.dataset.design;const timeline=keep(createTimeline());
timeline.add('.hero-copy>.eyebrow',{opacity:[0,1],x:[-15,0],duration:600,ease:'outExpo'},0)
.add('.motion-word',{y:[design==='atlas'?65:35,0],opacity:[0,1],rotate:design==='atlas'?[5,0]:[0,0],delay:stagger(design==='night'?55:65),duration:900,ease:'outExpo'},80)
.add('.hero .lead,.hero-actions,.hero-foot',{opacity:[0,1],y:[18,0],delay:stagger(90),duration:650,ease:'outExpo'},450)
.add('.map-panel',{opacity:[0,1],y:[design==='atlas'?60:22,0],rotateX:[design==='atlas'?9:0,0],duration:1100,ease:'outExpo'},200)
.add(svg.createDrawable('#track'),{draw:['0 0','0 1'],duration:1800,ease:'inOutCubic'},550)
.add('.stations circle',{scale:[0,1],opacity:[0,1],delay:stagger(280),duration:650,ease:'outExpo'},700)
.add('.map-labels text',{opacity:[0,1],translateY:[8,0],delay:stagger(100),duration:500,ease:'outExpo'},900)
.call(()=>demo(true),1700);
if(design==='night')timeline.add('.radar-sweep',{opacity:[0,.8,0],x:['-65%','65%'],duration:2100,ease:'inOutQuad'},600);
if(design==='atlas')timeline.add('.hero-index',{opacity:[0,1],y:[12,0],duration:800},1100);
revealSections();updateProgress();
}
const allowed=['direct','atlas','night'];let initial=new URLSearchParams(location.search).get('design');if(!allowed.includes(initial))initial='direct';
function setDesign(design,update=true){document.body.dataset.design=design;$$('.variants button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.design===design));if(update){const url=new URL(location.href);url.searchParams.set('design',design);history.replaceState(null,'',url)}intro();}
$$('.variants button').forEach(b=>b.addEventListener('click',()=>setDesign(b.dataset.design)));
$('#replay').addEventListener('click',intro);$('#demo').addEventListener('click',()=>{ // Cancel pending hero callbacks before a manual demonstration.
 effects.forEach(a=>{if(a.duration>1500&&a.currentTime<a.duration)a.complete()});demo();
});
$('#motion-toggle').addEventListener('click',()=>{enabled=!enabled;intro()});reduce.addEventListener('change',intro);
let priceEffects=[];$('#credit').addEventListener('change',e=>{priceEffects.forEach(a=>a.revert());priceEffects=[];$$('[data-price]').forEach(el=>{const amount=Number(el.dataset.price)-(e.target.checked?50:0);el.textContent=amount;if(moving())priceEffects.push(keep(anime.animate(el,{y:[-12,0],opacity:[.2,1],duration:450,ease:'outExpo'})))});});
function recommend(pack){$('#recommended').textContent=pack;$('#recommend-copy').textContent=descriptions[pack];$$('[data-need]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.need===pack));if(moving())keep(anime.animate('.recommendation h3,.recommendation p',{opacity:[0,1],y:[14,0],delay:anime.stagger(60),duration:500,ease:'outExpo'}));}
$$('[data-need]').forEach(b=>b.addEventListener('click',()=>recommend(b.dataset.need)));$$('[data-pack]').forEach(a=>a.addEventListener('click',()=>recommend(a.dataset.pack)));
$$('details').forEach(details=>details.addEventListener('toggle',()=>{if(details.open&&moving())keep(anime.animate([...details.children].filter(el=>el.tagName!=='SUMMARY'),{opacity:[0,1],y:[-7,0],duration:350,ease:'outCubic'}));}));
$$('.button,.plan-link').forEach(button=>{const arrow=button.querySelector('span');if(!arrow)return;const hover=()=>{if(moving()&&finePointer.matches)keep(anime.animate(arrow,{x:[0,5,0],y:[0,-5,0],duration:450,ease:'outQuad'}))};button.addEventListener('pointerenter',hover);button.addEventListener('focus',hover)});
const map=$('.map-panel');map.addEventListener('pointermove',event=>{if(!moving()||!finePointer.matches||innerWidth<760)return;const box=map.getBoundingClientRect();const rx=((event.clientY-box.top)/box.height-.5)*-5,ry=((event.clientX-box.left)/box.width-.5)*5;tilt?.pause();tilt=anime.animate('.map-panel>svg',{rotateX:rx,rotateY:ry,duration:450,ease:'outQuad'});});map.addEventListener('pointerleave',()=>{if(!moving())return;tilt?.pause();tilt=anime.animate('.map-panel>svg',{rotateX:0,rotateY:0,duration:700,ease:'outExpo'});});
function updateProgress(){frame=0;if(!moving())return;const max=document.documentElement.scrollHeight-innerHeight;$('.reading-progress>div').style.transform=`scaleX(${max>0?scrollY/max:0})`;}
addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(updateProgress)},{passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden){effects.forEach(a=>a.pause());journey.forEach(a=>a.pause());tilt?.pause()}else if(moving()){effects.forEach(a=>{if(a.currentTime<a.duration)a.resume()});journey.forEach(a=>{if(a.currentTime<a.duration)a.resume()})}});
setDesign(initial,false);
