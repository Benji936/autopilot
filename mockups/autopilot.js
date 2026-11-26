const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');let manualMotion=true,scrollFrame=0,entranceObserver;
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)];
const motionAllowed=()=>manualMotion&&!reduceMotion.matches&&!!window.anime;
let entranceEffects=[];
function updateEntrance(){scrollFrame=0;const entrance=q('.entrance'),sticky=q('.entrance-sticky');const rect=entrance.getBoundingClientRect();const range=entrance.offsetHeight-sticky.offsetHeight;const progress=Math.max(0,Math.min(1,-rect.top/Math.max(1,range)));const moving=motionAllowed();const fade=Math.max(0,Math.min(1,(progress-.64)/.16));
q('.opening-copy').style.opacity=moving?1-Math.min(1,progress/.29):1;q('.giant-word').style.opacity=moving?1-Math.min(1,progress/.5):1;
const copy=q('.reveal-copy');copy.style.opacity=moving?fade:0;copy.style.visibility=moving&&fade>.01?'visible':'hidden';copy.inert=!(moving&&fade>.8);
q('.chapter-line span').style.transform=`scaleX(${progress})`;q('.scroll-cue').style.opacity=1-progress;q('.ap-fallback').style.opacity=moving?1-fade:1;
window.dispatchEvent(new CustomEvent('autopilot:progress',{detail:{progress,motion:moving}}));}
function requestUpdate(){if(!scrollFrame)scrollFrame=requestAnimationFrame(updateEntrance);}
function configureMotion(){document.body.dataset.motion=motionAllowed()?'on':'off';q('#ap-motion').setAttribute('aria-pressed',String(motionAllowed()));q('#ap-motion').textContent=reduceMotion.matches?'Mouvements réduits':motionAllowed()?'Animations actives':'Animations désactivées';entranceEffects.forEach(a=>a.revert());entranceEffects=[];entranceObserver?.disconnect();if(motionAllowed()){
entranceObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(!entry.isIntersecting)return;entranceObserver.unobserve(entry.target);entranceEffects.push(anime.animate(entry.target,{opacity:[.3,1],translateY:[22,0],duration:650,ease:'outCubic'}));}),{threshold:.12});qa('.statement-grid,.steps,.plans,.extras-layout,.timeline,.ownership-items,.faq,.choose').forEach(el=>entranceObserver.observe(el));}requestUpdate();}
q('#ap-motion').addEventListener('click',()=>{manualMotion=!manualMotion;configureMotion()});reduceMotion.addEventListener('change',configureMotion);addEventListener('scroll',requestUpdate,{passive:true});addEventListener('resize',requestUpdate);addEventListener('autopilot:refresh',requestUpdate);
q('#credit').addEventListener('change',event=>{qa('[data-price]').forEach(el=>{el.textContent=Number(el.dataset.price)-(event.target.checked?50:0)});});
const descriptions={Essentiel:'Un site bilingue et une présence locale, à partir de 1 900 ₪ de création + 150 ₪ par mois.',Croisière:'Un site, des réponses WhatsApp et la prise de rendez-vous, à partir de 3 900 ₪ de création + 300 ₪ par mois.',Signature:'Un design sur mesure et un suivi client approfondi, à partir de 6 900 ₪ de création + 790 ₪ par mois.'};
function recommend(pack){q('#recommended').textContent=pack;q('#recommend-copy').textContent=descriptions[pack];qa('[data-need]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.need===pack));}
qa('[data-need]').forEach(b=>b.addEventListener('click',()=>recommend(b.dataset.need)));qa('[data-pack]').forEach(a=>a.addEventListener('click',()=>recommend(a.dataset.pack)));
// Native anchors remain functional without JS; keyboard users land on the section heading.
qa('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{const target=document.querySelector(a.getAttribute('href'));if(!target)return;target.setAttribute('tabindex','-1');target.focus({preventScroll:true});}));
configureMotion();
