import * as THREE from './vendor/three.module.js';
const host=document.querySelector('#ap-scene');
let renderer;
try {renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});} catch {document.body.dataset.webgl='fallback';}
if(renderer){
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;renderer.domElement.setAttribute('aria-hidden','true');host.append(renderer.domElement);
 const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(33,1,.1,100);camera.position.set(0,0,8.1);
 const wheel=new THREE.Group();scene.add(wheel);const assembly=new THREE.Group();assembly.rotation.set(-.22,-.32,0);assembly.add(wheel);scene.add(assembly);
 scene.add(new THREE.HemisphereLight(0xddeee8,0x0b1820,2.5));
 const key=new THREE.DirectionalLight(0xffffff,5);key.position.set(-3,4,5);scene.add(key);
 const fill=new THREE.DirectionalLight(0x9bd9c9,4);fill.position.set(4,-1,3);scene.add(fill);
 const edge=new THREE.DirectionalLight(0xa9e8d2,4);edge.position.set(0,2,-3);scene.add(edge);
 const graphite=new THREE.MeshPhysicalMaterial({color:0x1a292d,roughness:.48,metalness:.3,clearcoat:.4,clearcoatRoughness:.35});
 const metal=new THREE.MeshStandardMaterial({color:0xc9d9d3,metalness:.78,roughness:.24});
 const black=new THREE.MeshStandardMaterial({color:0x0a1425,metalness:.25,roughness:.6});
 const acid=new THREE.MeshStandardMaterial({color:0xa9e8d2,roughness:.3,metalness:.2,emissive:0x363e08,emissiveIntensity:.2});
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
 const textureCanvas=document.createElement('canvas');textureCanvas.width=512;textureCanvas.height=512;const ctx=textureCanvas.getContext('2d');ctx.fillStyle='#172d29';ctx.fillRect(0,0,512,512);ctx.fillStyle='#a9e8d2';ctx.textAlign='center';ctx.font='bold 105px Arial';ctx.fillText('auto',256,225);ctx.fillText('pilot',256,325);const texture=new THREE.CanvasTexture(textureCanvas);texture.colorSpace=THREE.SRGBColorSpace;
 add(new THREE.CircleGeometry(.425,64),new THREE.MeshStandardMaterial({map:texture,roughness:.5}),0,0,.3);
 for(let i=0;i<3;i++){const angle=i*Math.PI*2/3+Math.PI/2;const bolt=add(new THREE.CylinderGeometry(.035,.035,.025,12),metal,Math.cos(angle)*.37,Math.sin(angle)*.37,.32);bolt.rotation.x=Math.PI/2;}
 // Real stitched detailing around the rim rather than a flat background image.
 for(let i=0;i<64;i++){const a=i*Math.PI*2/64;const stitch=add(new THREE.BoxGeometry(.035,.009,.009),metal,Math.cos(a)*1.62,Math.sin(a)*1.62,.185);stitch.rotation.z=a+.45;}


 // Deterministic samples follow the physical rim, three spokes and center hub.
 // Each sample has a second position on a flowing ribbon; scroll morphs between them.
 const count=4200,from=new Float32Array(count*3),to=new Float32Array(count*3),positions=new Float32Array(count*3);
 let seed=17;const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
 for(let i=0;i<count;i++){const k=i*3;let x,y,z;
 if(i<count*.7){const a=random()*Math.PI*2,b=random()*Math.PI*2;const r=1.67+.19*Math.cos(b);x=Math.cos(a)*r;y=Math.sin(a)*r;z=.19*Math.sin(b);}
 else if(i<count*.92){const a=[0,Math.PI*.56,-Math.PI*.56][i%3];const r=.35+random()*1.25,w=(random()-.5)*.27;x=Math.sin(a)*r+Math.cos(a)*w;y=-Math.cos(a)*r+Math.sin(a)*w;z=.1+random()*.1;}
 else{const a=random()*Math.PI*2,r=Math.sqrt(random())*.47;x=Math.cos(a)*r;y=Math.sin(a)*r;z=.31;}
 from.set([x,y,z],k);positions.set([x,y,z],k);
 const t=i/count,a=t*Math.PI*3.5,spread=(random()-.5)*.65;
 to.set([Math.sin(a)*(.7+spread), (t-.5)*5.3, Math.cos(a)*(.7+spread)],k);
 }
 const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(positions,3));
 const pointMat=new THREE.PointsMaterial({color:0xa9e8d2,size:.024,toneMapped:false,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending});
 const particles=new THREE.Points(pg,pointMat);assembly.add(particles);
 const materials=[...new Set(wheel.children.map(m=>m.material))];materials.forEach(m=>{m.transparent=true;});
 const pose={turn:-.32,scale:1,x:1.8,y:.05,tiltX:-.15,tiltY:-.28,dissolve:0,morph:0};let visible=true,intro,timeline,lastMorph=-1,pointerAnimation;const pointer={x:0,y:0};let motionEnabled=true;
 const render=()=>{
 wheel.rotation.z=pose.turn;particles.rotation.z=pose.turn*(1-pose.morph);
 assembly.rotation.set(pose.tiltX+pointer.y,pose.tiltY+pointer.x,0);assembly.scale.setScalar(pose.scale);assembly.position.set(pose.x,pose.y,0);
 materials.forEach(m=>m.opacity=1-pose.dissolve);wheel.visible=pose.dissolve<.995;particles.visible=pose.dissolve>.005;pointMat.opacity=pose.dissolve*.9;
 if(lastMorph!==pose.morph){for(let i=0;i<positions.length;i++)positions[i]=from[i]+(to[i]-from[i])*pose.morph+Math.sin(i*1.71+pose.morph*9)*Math.sin(pose.morph*Math.PI)*.19;pg.attributes.position.needsUpdate=true;lastMorph=pose.morph;}
 renderer.render(scene,camera);
 };
 function layout(){const mobile=innerWidth<=900;return{mobile,x:mobile?0:camera.aspect*1.06,y:mobile?1.05:.12,scale:mobile?.56:Math.min(1,camera.aspect*.63)};}
 function buildTimeline(){timeline?.revert();const l=layout();
 timeline=window.anime.createTimeline({autoplay:false})
 .add(pose,{turn:[-.32,.75],tiltY:[-.28,.32],tiltX:[-.15,.05],scale:[l.scale,l.scale*1.08],x:[l.x,l.x*.9],y:[l.y,l.y],dissolve:[0,1],duration:420,ease:'inOutSine'},0)
 .add(pose,{morph:[0,1],turn:[.75,-.12],tiltY:[.32,-.4],scale:[l.scale*1.08,l.mobile?.36:.9],x:[l.x*.9,l.x],y:[l.y,l.mobile?1.2:.1],duration:500,ease:'inOutCubic'},300);
 }
 function update(event){intro?.pause();const {progress,motion}=event.detail;motionEnabled=motion;document.body.dataset.sceneProgress=String(Math.round(progress*100));if(!visible||document.hidden)return;
 if(!motion){pointerAnimation?.pause();pointer.x=0;pointer.y=0;const l=layout();Object.assign(pose,{turn:-.32,tiltX:-.15,tiltY:-.28,scale:l.scale,x:l.x,y:l.y,dissolve:0,morph:0});render();return;}
 timeline.seek(progress*1000);render();}
 addEventListener('autopilot:progress',update);
 const stage=host.closest('.flow-stage');
 const steer=(x,y)=>{pointerAnimation?.pause();pointerAnimation=window.anime.animate(pointer,{x,y,duration:650,ease:'outCubic',onUpdate:()=>{if(visible&&!document.hidden)render();}});};
 stage.addEventListener('pointermove',event=>{if(event.pointerType!=='mouse'||!motionEnabled||!visible||innerWidth<=900)return;const r=stage.getBoundingClientRect();steer(((event.clientX-r.left)/r.width-.5)*.16,((event.clientY-r.top)/r.height-.5)*.1);},{passive:true});
 stage.addEventListener('pointerleave',()=>{if(motionEnabled&&visible)steer(0,0);});
 function resize(){const rect=host.getBoundingClientRect();if(!rect.width||!rect.height)return;renderer.setSize(rect.width,rect.height,false);camera.aspect=rect.width/rect.height;camera.updateProjectionMatrix();buildTimeline();dispatchEvent(new Event('autopilot:refresh'));render();}
 new ResizeObserver(resize).observe(host);
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(!visible){intro?.pause();pointerAnimation?.pause();}else dispatchEvent(new Event('autopilot:refresh'));},{threshold:0}).observe(host);
 document.addEventListener('visibilitychange',()=>{if(document.hidden){intro?.pause();pointerAnimation?.pause();}else dispatchEvent(new Event('autopilot:refresh'));});
 renderer.domElement.addEventListener('webglcontextlost',event=>{event.preventDefault();intro?.pause();document.body.dataset.webgl='fallback';});
 document.body.dataset.webgl='ready';resize();
 if(document.body.dataset.motion!=='off'&&scrollY<10){intro=window.anime.animate(pose,{turn:[-.65,-.32],duration:1300,ease:'outCubic',onUpdate:()=>{if(visible&&!document.hidden)render();}});}
}
