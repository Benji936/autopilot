import * as THREE from './vendor/three.module.js';
const host=document.querySelector('#wheel-scene'),stage=host.closest('.wheel-stage');
const readout=document.querySelector('#wheel-readout');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let renderer;
try{renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});}catch{document.querySelector('.wheel-hint').textContent='Aperçu statique du symbole Autopilot.';document.querySelectorAll('.wheel-toolbar button').forEach(b=>b.disabled=true);}
if(renderer){
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.45;
 renderer.domElement.setAttribute('aria-hidden','true');host.append(renderer.domElement);
 const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(33,1,.1,100);camera.position.set(0,0,8.1);
 const wheel=new THREE.Group();scene.add(wheel);const assembly=new THREE.Group();assembly.rotation.set(-.22,-.32,0);assembly.add(wheel);scene.add(assembly);
 scene.add(new THREE.HemisphereLight(0xe6eeff,0x101b44,2.5));
 const key=new THREE.DirectionalLight(0xffffff,5);key.position.set(-3,4,5);scene.add(key);
 const fill=new THREE.DirectionalLight(0x82a5ff,4);fill.position.set(4,-1,3);scene.add(fill);
 const edge=new THREE.DirectionalLight(0xe8f28e,4);edge.position.set(0,2,-3);scene.add(edge);
 const graphite=new THREE.MeshPhysicalMaterial({color:0x182234,roughness:.48,metalness:.3,clearcoat:.4,clearcoatRoughness:.35});
 const metal=new THREE.MeshStandardMaterial({color:0xbac5d0,metalness:.78,roughness:.24});
 const black=new THREE.MeshStandardMaterial({color:0x0a1425,metalness:.25,roughness:.6});
 const acid=new THREE.MeshStandardMaterial({color:0xe8f28e,roughness:.3,metalness:.2,emissive:0x363e08,emissiveIntensity:.2});
 const add=(geometry,material,x=0,y=0,z=0)=>{const mesh=new THREE.Mesh(geometry,material);mesh.position.set(x,y,z);wheel.add(mesh);return mesh;};
 add(new THREE.TorusGeometry(1.67,.19,28,128),graphite);
 // Silver inner seam and rear lip make the silhouette legible without an HDR download.
 add(new THREE.TorusGeometry(1.49,.022,10,128),metal,0,0,.07);
 add(new THREE.TorusGeometry(1.67,.025,10,128),black,0,0,.189);
 const topStripe=add(new THREE.TorusGeometry(1.67,.196,24,12,.12),acid);topStripe.rotation.z=Math.PI/2-.06;
 // Three sculpted, beveled spokes, built as true extruded geometry.
 const shape=new THREE.Shape();shape.moveTo(-.21,-.25);shape.lineTo(-.16,-1.54);shape.quadraticCurveTo(0,-1.7,.16,-1.54);shape.lineTo(.21,-.25);shape.closePath();
 const spokeGeo=new THREE.ExtrudeGeometry(shape,{depth:.13,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.055,bevelThickness:.055});
 [0,Math.PI*.56,-Math.PI*.56].forEach(angle=>{const spoke=add(spokeGeo,metal,0,0,-.055);spoke.rotation.z=angle;const inset=add(new THREE.BoxGeometry(.055,.7,.02),black,Math.sin(angle)*.99,-Math.cos(angle)*.99,.15);inset.rotation.z=angle;});
 const hub=add(new THREE.CylinderGeometry(.49,.53,.3,64),graphite,0,0,.13);hub.rotation.x=Math.PI/2;
 add(new THREE.TorusGeometry(.445,.018,12,64),metal,0,0,.292);
 const textureCanvas=document.createElement('canvas');textureCanvas.width=512;textureCanvas.height=512;const ctx=textureCanvas.getContext('2d');ctx.fillStyle='#142036';ctx.fillRect(0,0,512,512);ctx.fillStyle='#e8f28e';ctx.textAlign='center';ctx.font='bold 105px Arial';ctx.fillText('auto',256,225);ctx.fillText('pilot',256,325);const texture=new THREE.CanvasTexture(textureCanvas);texture.colorSpace=THREE.SRGBColorSpace;
 add(new THREE.CircleGeometry(.425,64),new THREE.MeshStandardMaterial({map:texture,roughness:.5}),0,0,.3);
 for(let i=0;i<3;i++){const angle=i*Math.PI*2/3+Math.PI/2;const bolt=add(new THREE.CylinderGeometry(.035,.035,.025,12),metal,Math.cos(angle)*.37,Math.sin(angle)*.37,.32);bolt.rotation.x=Math.PI/2;}
 // Real stitched detailing around the rim rather than a flat background image.
 for(let i=0;i<64;i++){const a=i*Math.PI*2/64;const stitch=add(new THREE.BoxGeometry(.035,.009,.009),metal,Math.cos(a)*1.62,Math.sin(a)*1.62,.185);stitch.rotation.z=a+.45;}
 let target=0,current=0,frame=0,visible=true,drag=false,startX=0,startAngle=0,auto;
 const motion=()=>document.body.dataset.motion!=='off'&&!reduced.matches;
 const render=()=>renderer.render(scene,camera);
 function tick(){frame=0;if(!visible||document.hidden)return;const diff=target-current;current=motion()?current+diff*.12:target;wheel.rotation.z=current;render();if(Math.abs(diff)>.0004&&motion())frame=requestAnimationFrame(tick);}
 function wake(){if(!frame)frame=requestAnimationFrame(tick);}
 function steer(angle){target=Math.max(-1.8,Math.min(1.8,angle));readout.textContent=`CAP / ${String(Math.round(Math.abs(target*180/Math.PI))).padStart(3,'0')}° ${target>0?'G':target<0?'D':''}`;wake();}
 function resize(){const rect=host.getBoundingClientRect();renderer.setSize(rect.width,rect.height,false);camera.aspect=rect.width/rect.height;camera.updateProjectionMatrix();render();}new ResizeObserver(resize).observe(host);
 function entrance(){auto?.pause();if(!motion()){steer(0);return;}const values={angle:-.65};auto=window.anime.animate(values,{angle:[-.65,.22,0],duration:2300,ease:'inOutCubic',onUpdate:()=>steer(values.angle)});}
 host.addEventListener('pointerdown',event=>{if(event.pointerType==='mouse'&&event.button!==0)return;auto?.pause();drag=true;startX=event.clientX;startAngle=target;host.setPointerCapture(event.pointerId);});
 host.addEventListener('pointermove',event=>{if(drag)steer(startAngle-(event.clientX-startX)*.009);});
 const release=()=>{drag=false;};host.addEventListener('pointerup',release);host.addEventListener('pointercancel',release);
 document.querySelector('#steer-left').addEventListener('click',()=>{auto?.pause();steer(target+.4)});document.querySelector('#steer-right').addEventListener('click',()=>{auto?.pause();steer(target-.4)});document.querySelector('#steer-reset').addEventListener('click',()=>{auto?.pause();steer(0)});
 document.querySelector('#replay').addEventListener('click',entrance);
 document.querySelector('#demo').addEventListener('click',()=>{auto?.pause();if(!motion())return;const values={angle:current};auto=window.anime.animate(values,{angle:[current,-.7,.6,0],duration:5200,ease:'inOutSine',onUpdate:()=>steer(values.angle)});});
 // Change the wheel's material to match each of the three art directions.
 function appearance(){const design=document.body.dataset.design;graphite.color.set(design==='atlas'?0x193a7d:design==='night'?0x141d2b:0x192e55);render();}
 new MutationObserver(records=>{if(records.some(r=>r.attributeName==='data-design')){appearance();entrance();}if(records.some(r=>r.attributeName==='data-motion')&&!motion()){auto?.pause();steer(0);}}).observe(document.body,{attributes:true,attributeFilter:['data-design','data-motion']});
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)wake();else{auto?.pause();if(frame)cancelAnimationFrame(frame);frame=0;}},{threshold:0}).observe(host);
 document.addEventListener('visibilitychange',()=>{if(document.hidden){auto?.pause();if(frame)cancelAnimationFrame(frame);frame=0;}else wake();});reduced.addEventListener('change',()=>{auto?.pause();steer(0)});
 // Gentle scroll-linked steering only while the wheel is on screen.
 addEventListener('scroll',()=>{if(visible&&!drag&&motion()){auto?.pause();steer(Math.sin(scrollY/650)*.45);}},{passive:true});
 renderer.domElement.addEventListener('webglcontextlost',event=>{event.preventDefault();auto?.pause();visible=false;cancelAnimationFrame(frame);stage.dataset.ready='false';document.querySelector('.wheel-hint').textContent='Aperçu statique — rechargez pour réactiver la 3D.';});
 stage.dataset.ready='true';appearance();resize();entrance();
}
