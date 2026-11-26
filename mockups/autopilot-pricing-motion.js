// Keep the real plan cards in normal document order while scroll opens the stack.
(()=>{
 const wrap=document.querySelector('.plans-scroll'),grid=wrap.querySelector('.plans'),cards=[...grid.children];
 const moving=()=>document.body.dataset.motion==='on'&&!!window.anime;
 const clamp=value=>Math.max(0,Math.min(1,value));
 let tracks=[],frame=0,width=innerWidth;
 function update(){
  frame=0;if(!moving())return;
  const wide=innerWidth>900,rect=wrap.getBoundingClientRect();
  const spread=clamp((24-rect.top)/Math.max(1,wrap.offsetHeight-grid.offsetHeight));
  tracks.forEach((track,index)=>{
   const progress=grid.contains(document.activeElement)?1:wide?spread:clamp((innerHeight*.9-rect.top-cards[index].offsetTop)/(innerHeight*.5));
   if(track.progress===progress)return;track.progress=progress;
   track.timeline.seek(progress*1000);cards[index].dataset.scrollProgress=String(Math.round(progress*100));
  });
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(update);}
 function configure(){
  tracks.forEach(({timeline})=>timeline.revert());tracks=[];
  cards.forEach(el=>{el.style.zIndex='';});
  if(!moving())return;
  const wide=innerWidth>900;
  wrap.style.setProperty('--plans-height',`${grid.offsetHeight}px`);
  cards.forEach((el,index)=>{
   const x=wide?grid.clientWidth/2-el.offsetLeft-el.offsetWidth/2:0;
   el.style.zIndex=String(cards.length-index);
   const timeline=anime.createTimeline({autoplay:false})
    .add(el,{translateX:[x,0],translateY:[wide?index*20:45,0],rotate:[wide?(index-1)*-6:0,0],scale:[wide?.9:1,1],duration:760,ease:'inOutCubic'},0)
    .add(el,{'--plan-shadow':[.14,0],'--plan-reveal':[0,1],duration:760,ease:'inOutCubic'},0)
    .add(el.querySelectorAll('li,.plan-bottom'),{translateY:[14,0],opacity:[.35,1],duration:280,delay:anime.stagger(24),ease:'outCubic'},520);
   tracks.push({timeline,progress:-1});
  });
  update();
 }
 addEventListener('scroll',schedule,{passive:true});
 addEventListener('resize',()=>{if(width!==innerWidth){width=innerWidth;configure();}else schedule();});
 addEventListener('autopilot:motion-change',configure);
 grid.addEventListener('focusin',schedule);grid.addEventListener('focusout',schedule);
 configure();document.fonts.ready.then(configure);
})();
