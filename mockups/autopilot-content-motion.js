// Finite content animation. Content stays readable without JavaScript or motion.
(()=>{
 const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
 const enabled=()=>document.body.dataset.motion==='on'&&!!window.anime;
 const seen=new WeakSet(),effects=new Map();let observer;
 const services=[
  {nodes:['WhatsApp','Agenda','Suivi'],note:'Une demande. Un créneau. La suite est prête.'},
  {nodes:['Google','Waze','Apple Maps'],note:'Votre commerce, au bon endroit.'},
  {nodes:['Question','Réponse IA','Relais humain'],note:'Répondre aux questions. Garder un relais humain.'},
  {nodes:['Campagne','Votre page','Contact'],note:'Une campagne. Une page. Une action claire.'},
  {nodes:['Hébreu','Français','Anglais'],note:'Votre contenu, dans la langue de vos clients.'},
  {nodes:['Infos','Publications','Avis'],note:'Une fiche qui reste vivante et à jour.'}
 ];
 function stop(key){const effect=effects.get(key);if(effect){effect.revert();effects.delete(key);}}
 function keep(el,effect){effects.set(el,effect);el.dataset.contentMotion='played';return effect;}
 function diagram(animate=true){
  const el=$('.service-preview');stop(el);
  if(!animate||!enabled())return;
  keep(el,anime.createTimeline()
   .add('.service-wire',{strokeDashoffset:[1,0],duration:950,ease:'inOutCubic'},0)
   .add('.service-port',{scale:[.2,1],opacity:[0,1],duration:450,delay:anime.stagger(140),ease:'outBack'},200)
   .add('.service-nodes span',{opacity:[.2,1],duration:450,delay:anime.stagger(140),ease:'outCubic'},250)
   .add('.service-preview-note',{opacity:[.2,1],translateY:[7,0],duration:450,ease:'outCubic'},400));
 }
 function selectService(index){
  const item=services[index];if(!item)return;
  all('.service-nodes span').forEach((node,i)=>node.textContent=item.nodes[i]);
  $('.service-preview-note').textContent=item.note;
  diagram();
 }
 all('.service-list details').forEach((details,index)=>details.addEventListener('toggle',()=>{if(details.open)selectService(index);}));
 $('.billing').addEventListener('toggle',event=>{
  if(!event.target.open||!enabled())return;
  const table=event.target.querySelector('table');stop(table);
  keep(table,anime.animate(table.querySelectorAll('tr'),{opacity:[.35,1],translateY:[10,0],duration:450,delay:anime.stagger(60),ease:'outCubic'}));
 });
 function reveal(el){
  if(seen.has(el))return;seen.add(el);
  if(el.matches('.language-greetings')){
   keep(el,anime.createTimeline()
    .add(el.querySelectorAll('.greeting>span'),{translateY:['105%',0],opacity:[.2,1],duration:850,delay:anime.stagger(150),ease:'outExpo'},0)
    .add(el.querySelectorAll('.greeting small'),{opacity:[0,1],translateY:[6,0],duration:500,delay:anime.stagger(150),ease:'outCubic'},220));
  }else if(el.matches('.service-preview'))diagram();
  else if(el.matches('.service-list details,.faq-list details')){
   keep(el,anime.animate(el.querySelector('summary'),{translateY:[14,0],opacity:[.3,1],duration:650,ease:'outCubic'}));
  }else if(el.matches('.ownership-symbol')){
   keep(el,anime.createTimeline()
    .add('.key-outline',{strokeDashoffset:[1,0],duration:1300,ease:'inOutCubic'},0)
    .add('.key-drawing',{rotate:[-24,0],duration:1300,ease:'outCubic'},0)
    .add('.key-hole,.key-accent',{opacity:[0,1],duration:450,ease:'outSine'},600));
  }else if(el.matches('.ownership-items')){
   keep(el,anime.animate(el.querySelectorAll('p'),{translateY:[24,0],opacity:[.3,1],duration:750,delay:anime.stagger(140),ease:'outExpo'}));
  }else if(el.matches('.launch')){
   keep(el,anime.createTimeline()
    .add(el.querySelector('div'),{translateX:[20,0],opacity:[.35,1],duration:750,ease:'outCubic'},0)
    .add(el.querySelector('.launch-arrow'),{translateX:[-18,0],rotate:[-35,0],scale:[.7,1],opacity:[.2,1],duration:900,ease:'outExpo'},100));
  }else if(el.matches('.footer-top,.footer-meta')){
   keep(el,anime.animate([...el.children],{translateY:[17,0],opacity:[.3,1],duration:650,delay:anime.stagger(90),ease:'outCubic'}));
  }else{
   keep(el,anime.animate(el,{translateY:[16,0],opacity:[.35,1],duration:700,ease:'outCubic'}));
  }
 }
 function configure(){
  observer?.disconnect();effects.forEach(effect=>effect.revert());effects.clear();
  if(!enabled())return;
  observer=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{if(!entry.isIntersecting)return;observer.unobserve(entry.target);reveal(entry.target);});
  },{threshold:.18});
  all('.language-greetings,.service-preview,.service-list details,.faq-list details,.launch,.billing,.ownership-symbol,.ownership-items,.statement-grid>p,.footer-top,.footer-meta').forEach(el=>observer.observe(el));
 }
 addEventListener('autopilot:motion-change',configure);
 document.addEventListener('visibilitychange',()=>effects.forEach(effect=>{if(document.hidden)effect.pause();else if(enabled()&&!effect.completed)effect.resume();}));
 configure();
})();
