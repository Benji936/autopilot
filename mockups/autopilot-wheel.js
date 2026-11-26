import * as THREE from './vendor/three.module.js';
const host=document.querySelector('#ap-scene');
let renderer;
try {renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});} catch {document.body.dataset.webgl='fallback';}
if(renderer){
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;renderer.domElement.setAttribute('aria-hidden','true');host.append(renderer.domElement);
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

 const pose={turn:-.24,scale:.98,x:0,y:0,tiltX:-.13,tiltY:-.25};
 let visible=true,needsFrame=0,intro;
 const render=()=>{wheel.rotation.z=pose.turn;assembly.rotation.set(pose.tiltX,pose.tiltY,0);assembly.scale.setScalar(pose.scale);assembly.position.set(pose.x,pose.y,0);renderer.render(scene,camera);};
 let timeline;
 function buildTimeline(){timeline?.revert();const narrow=innerWidth<900;
 timeline=window.anime.createTimeline({autoplay:false,onUpdate:render})
 .add(pose,{turn:[-.24,.55],tiltY:[-.25,.15],scale:[narrow?.74:.98,narrow?.82:1.10],y:[narrow?.75:0,narrow?.75:0],duration:300,ease:'inOutSine'},0)
 .add(pose,{turn:[.55,-.45],tiltX:[-.13,-.25],tiltY:[.15,-.45],scale:[narrow?.82:1.10,narrow?.43:.72],x:[0,narrow?0:Math.min(2.25,camera.aspect*1.2)],y:[narrow?.75:0,narrow?1.25:0],duration:400,ease:'inOutCubic'},300);
 }
 function update(event){intro?.pause();const detail=event.detail;document.body.dataset.sceneProgress=String(Math.round(detail.progress*100));if(!visible||document.hidden)return;if(!detail.motion){pose.turn=-.18;pose.tiltX=-.13;pose.tiltY=-.25;pose.scale=innerWidth<900?.74:1.05;pose.x=0;pose.y=innerWidth<900?.75:0;render();return;}timeline.seek(detail.progress*1000);render();}
 addEventListener('autopilot:progress',update);
 function resize(){const rect=host.getBoundingClientRect();if(!rect.width||!rect.height)return;renderer.setSize(rect.width,rect.height,false);camera.aspect=rect.width/rect.height;camera.updateProjectionMatrix();buildTimeline();dispatchEvent(new Event('autopilot:refresh'));render();}
 new ResizeObserver(resize).observe(host);
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(!visible)intro?.pause();else dispatchEvent(new Event('autopilot:refresh'));},{threshold:0}).observe(host);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)intro?.pause();else dispatchEvent(new Event('autopilot:refresh'));});
 renderer.domElement.addEventListener('webglcontextlost',event=>{event.preventDefault();intro?.pause();document.body.dataset.webgl='fallback';});
 document.body.dataset.webgl='ready';resize();
 // Only the entrance is time-driven; subsequent movement follows native scroll.
 if(document.body.dataset.motion!=='off'&&scrollY<10){intro=window.anime.animate(pose,{turn:[-.55,-.24],tiltY:[-.55,-.25],duration:1400,ease:'outCubic',onUpdate:()=>{if(visible&&!document.hidden)render();}});}
}
