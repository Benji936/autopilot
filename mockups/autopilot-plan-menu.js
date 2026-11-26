// Native-scroll pricing choreography and a chapter-responsive menu instrument.
(()=>{
 const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
 const moving=()=>document.body.dataset.motion==='on'&&!!window.anime;
 const clamp=n=>Math.max(0,Math.min(1,n));
 const links=all('.menu-chapters a'),dialog=$('#site-menu');
 const pose={angle:0,progress:.2};let menuEffect,readoutEffect,preview=0,current=0;
 function drawMenu(){
  $('.menu-wheel').style.transform=`rotate(${pose.angle}deg)`;
  $('.menu-bearing').style.transform=`rotate(${pose.angle}deg)`;
  $('.menu-orbit-progress').style.strokeDashoffset=String(1-pose.progress);
 }
 function setPreview(index,animate=true){
  preview=index;const link=links[index];
  links.forEach((el,i)=>el.dataset.preview=String(i===index));
  $('.menu-preview-index').textContent=`0${index+1} / 05`;
  $('.menu-preview-title').textContent=link.children[1].childNodes[0].textContent.trim();
  $('.menu-preview-description').textContent=link.querySelector('small').textContent;
  menuEffect?.pause();readoutEffect?.revert();
  if(animate&&moving()){
   menuEffect=anime.animate(pose,{angle:index*65,progress:(index+1)/5,duration:850,ease:'outExpo',onUpdate:drawMenu});
   readoutEffect=anime.animate('.menu-readout>*',{translateY:[9,0],opacity:[.2,1],duration:450,delay:anime.stagger(45),ease:'outCubic'});
  }else{pose.angle=index*65;pose.progress=(index+1)/5;drawMenu();}
 }
 links.forEach((link,index)=>{
  link.addEventListener('pointerenter',()=>{if(dialog.open&&preview!==index)setPreview(index);});
  link.addEventListener('focus',()=>{if(dialog.open&&preview!==index)setPreview(index);});
 });
 $('.menu-chapters').addEventListener('pointerleave',()=>{
  const focused=links.indexOf(document.activeElement),index=focused>=0?focused:current;
  if(dialog.open&&preview!==index)setPreview(index);
 });
 addEventListener('autopilot:menu-open',event=>{current=event.detail.index;setPreview(current);});
 addEventListener('autopilot:menu-close',()=>{menuEffect?.pause();readoutEffect?.pause();});
 addEventListener('autopilot:motion-change',()=>setPreview(preview,false));
 document.addEventListener('visibilitychange',()=>{if(document.hidden){menuEffect?.pause();readoutEffect?.pause();}else if(dialog.open)setPreview(preview,false);});
 setPreview(preview,false);
})();
