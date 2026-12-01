/* V3: depth-buffered WebGL via Three.js; local 2D fallback if unavailable. */
window.FlowScene=(()=>{
let frameSize, renderer, T, scene, camera, train, zones=[], cars=[], people=[], mode='station', yaw=.18,pitch=.83,zoom=1,drag=null, ready=false, started=false, fallback=false;
const $=id=>document.getElementById(id), clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const palette=n=>n>=.85?0xf08080:n>=.6?0xf2c46d:0x94e7c5;
function init(canvas){started=true; const host=$('viewport');
 canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{if(drag){yaw+=(e.clientX-drag[0])*.008;pitch=clamp(pitch+(e.clientY-drag[1])*.006,.18,1.48);drag=[e.clientX,e.clientY]}};
 canvas.onpointerup=canvas.onpointercancel=()=>drag=null;canvas.onwheel=e=>{e.preventDefault();zoom=clamp(zoom-e.deltaY*.001,.65,2.4)};
 $('cameraReset').onclick=()=>{yaw=.18;pitch=.83;zoom=1};
 $('viewMode').onchange=e=>{mode=e.target.value;yaw=mode==='heatmap'?0:.18;pitch=mode==='heatmap'?1.48:mode==='sensor'?1.05:.83;zoom=1};
 $('fullScene').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await host.requestFullscreen()}catch(e){$('renderStatus').textContent='Fullscreen unavailable in this browser.'}};
 const timeout=new Promise((_,reject)=>setTimeout(()=>reject(Error('Renderer load timeout')),10000));
 Promise.race([import('https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js'),timeout]).then(m=>{T=m;build(canvas);ready=true;$('renderStatus').textContent='WEBGL / THREE.JS · SYNTHETIC GEOMETRY'}).catch(()=>{fallback=true;canvas.hidden=true;$('fallbackScene').hidden=false;$('renderStatus').textContent='2D fallback · WebGL or CDN unavailable'});
}
function build(canvas){renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setClearColor(0x101a28);scene=new T.Scene();camera=new T.OrthographicCamera(-60,60,30,-30,.1,400);scene.add(new T.HemisphereLight(0xe4efff,0x52657b,2.4));const light=new T.DirectionalLight(0xffffff,2.3);light.position.set(-20,60,25);scene.add(light);
 const mats=new Map(), geometries=new Map();function mat(c){if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.77}));return mats.get(c)}
 function box(parent,x,y,z,w,h,d,c){let key=[w,h,d].join(',');if(!geometries.has(key))geometries.set(key,new T.BoxGeometry(w,h,d));let m=new T.Mesh(geometries.get(key),mat(c));m.position.set(x,y,z);parent.add(m);return m}
 function figure(parent,c){let g=new T.Group();box(g,0,.57,0,.42,.85,.4,c);box(g,0,1.2,0,.43,.43,.43,0xe1d4bf);box(g,-.13,.12,0,.13,.3,.15,0x26374c);box(g,.13,.12,0,.13,.3,.15,0x26374c);parent.add(g);return g}
 box(scene,0,-.55,0,102,1,32,0x253449);box(scene,0,.05,-5,100,.2,10,0x111923);
 for(let x=-49;x<50;x+=2)box(scene,x,.16,-5,.3,.17,8,0x43536a);
 for(let z of [-7.7,-2.3])box(scene,0,.29,z,100,.15,.17,0x9baec0);
 for(let i=0;i<6;i++){let x=(i-2.5)*15;let floor=box(scene,x,.25,7,14.7,.55,13,0x35465b);floor.material=floor.material.clone();let strip=box(scene,x,.56,.8,14.7,.08,.65,0x94e7c5);strip.material=strip.material.clone();box(scene,x,.56,13,14.7,.06,.15,0xb1bdc9);zones.push({floor,strip});}
 train=new T.Group();scene.add(train);
 for(let i=0;i<6;i++){let x=(i-2.5)*15,g=new T.Group();g.position.x=x;train.add(g);box(g,0,.75,-5,14.3,.75,6.9,0x234b9c);box(g,0,1.18,-5,14.1,.18,6.65,0xe1e6ee);box(g,0,2.25,-8.35,14.1,2.1,.19,0xe7ebef);box(g,0,1.43,-1.65,14.1,.42,.2,0xe7ebef);for(let j=0;j<4;j++){let a=-5.2+j*3.45;box(g,a,2.35,-8.22,2.6,1.05,.12,0x243f60);box(g,a,1.58,-7.45,2.5,.62,.65,0x47649a);box(g,a+1.35,1.7,-1.66,.2,1.05,.2,0xc84043)}for(let end of [-6.95,6.95]){box(g,end,2.04,-5,.25,1.65,6.6,0xe9edf2);box(g,end,2.55,-5,.28,.55,3.8,0xb92e36)}
 let sensor=box(g,0,3.55,-5,.62,.25,.62,0x94e7c5);sensor.material=sensor.material.clone();let ring=new T.Mesh(new T.RingGeometry(.92,1,48),new T.MeshBasicMaterial({color:0x94e7c5,transparent:true,opacity:.65,side:T.DoubleSide,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.set(0,1.32,-5);g.add(ring);let figures=[];for(let j=0;j<40;j++){let f=figure(g,0x82b9d7);f.position.set(-6+(j%13)*.96,1.27,-6.3+Math.floor(j/13)*1.05);figures.push(f)}cars.push({sensor,ring,figures});}
 for(let i=0;i<650;i++){let f=figure(scene,0xa5bfdc);f.visible=false;people.push(f)}
}
function draw(canvas,s,E,o){if(!started)init(canvas);if(!ready){if(fallback)drawFallback(s,E,o);return}let rec=o.guided&&s.phase==='Approaching'?E.recommend(s):-1;let w=canvas.clientWidth||1000,h=canvas.clientHeight||440;if(!w||!h)return;if(!frameSize||frameSize[0]!==w||frameSize[1]!==h){renderer.setSize(w,h,false);frameSize=[w,h]}
 let span=56/zoom, aspect=w/h;camera.left=-span;camera.right=span;camera.top=span/aspect;camera.bottom=-span/aspect;camera.updateProjectionMatrix();let target=new T.Vector3(0,0,mode==='sensor'?-5:2);camera.position.set(target.x+100*Math.sin(yaw)*Math.cos(pitch),100*Math.sin(pitch),target.z+100*Math.cos(yaw)*Math.cos(pitch));camera.lookAt(target);
 train.position.x=s.phase==='Approaching'?-Math.min(10,s.eta*.22):s.phase==='Departing'?(8-s.eta)*3:0;train.visible=mode!=='heatmap';
 for(let i=0;i<6;i++){let n=s.sensors[i]?.count, z=zones[i], c=cars[i];z.floor.material.color.setHex(mode==='heatmap'?palette(s.zones[i]/E.ZCAP):i===rec?0x326c61:0x35465b);z.strip.material.color.setHex(i===rec?0x94e7c5:palette(s.zones[i]/E.ZCAP));c.sensor.material.color.setHex(n==null?0xf08080:0x94e7c5);c.ring.visible=n!=null;let r=.35+(performance.now()/950+i*.17)%1*2.4;c.ring.scale.set(r,r,1);c.ring.material.opacity=.75*(1-r/3);c.figures.forEach((f,j)=>f.visible=j<Math.ceil(s.cars[i]/3));}
 people.forEach((f,i)=>{let p=s.people[i];f.visible=!!p&&mode!=='sensor';if(p){let x=(p.x-3)*15,z=2.2+p.y*10;if(!f.userData.active)f.position.set(x,.55,z);else{f.position.x+=(x-f.position.x)*.13;f.position.z+=(z-f.position.z)*.13}f.userData.active=true}else f.userData.active=false});
 renderer.render(scene,camera);
}
function drawFallback(s,E,o){let c=$('fallbackScene'),g=c.getContext('2d'),w=c.width,h=c.height;g.fillStyle='#101a28';g.fillRect(0,0,w,h);let rec=o.guided&&s.phase==='Approaching'?E.recommend(s):-1;for(let i=0;i<6;i++){let x=20+i*160;g.fillStyle='#27466c';g.fillRect(x,70,145,120);g.fillStyle='#e9edf4';g.font='16px system-ui';g.fillText('C'+(i+1)+' · '+(s.sensors[i]?.count==null?'—':Math.round(s.sensors[i].count/E.CAP*100)+'%'),x+8,94);g.fillStyle=i===rec?'#326c61':'#35465b';g.fillRect(x,240,145,125);g.fillStyle='#e9edf4';g.fillText('ZONE '+'ABCDEF'[i]+' · '+s.zones[i],x+8,265);for(let j=0;j<Math.ceil(s.cars[i]/3);j++){g.fillStyle='#94e7c5';g.beginPath();g.arc(x+10+j%13*10,112+Math.floor(j/13)*15,3,0,7);g.fill()}for(let j=0;j<Math.min(s.zones[i],65);j++){g.fillStyle='#b8cce5';g.fillRect(x+8+j%13*10,280+Math.floor(j/13)*12,4,6)}}}
return {draw};})();
