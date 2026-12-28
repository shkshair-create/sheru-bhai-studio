const T=THREE,S=new T.Scene,C=new T.PerspectiveCamera(58,1,.1,140),R=new T.WebGLRenderer({antialias:false});document.body.prepend(R.domElement);R.toneMapping=T.ACESFilmicToneMapping;R.shadowMap.enabled=true;R.shadowMap.autoUpdate=false;let seed=19;function rand(){seed=seed*16807%2147483647;return seed/2147483647}function tex(w,h,fn){let a=document.createElement('canvas');a.width=w;a.height=h;fn(a.getContext('2d'));let t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;return t}let sky=tex(512,256,g=>{let c=g.createLinearGradient(0,40,0,220);['#4a779b','#a9c5d1','#f9cb96','#555949'].forEach((x,i)=>c.addColorStop(i/3,x));g.fillStyle=c;g.fillRect(0,0,512,256);for(let i=0;i<105;i++){let x=rand()*512,y=70+rand()*65,r=5+rand()*29,d=g.createRadialGradient(x,y,0,x,y,r);d.addColorStop(0,'#fff3e4b0');d.addColorStop(1,'#fff3e400');g.save();g.translate(0,y*.62);g.scale(1,.38);g.fillStyle=d;g.fillRect(x-r,y-r,r*2,r*2);g.restore()}});sky.mapping=T.EquirectangularReflectionMapping;S.background=sky;S.environment=sky;S.fog=new T.Fog(0xb7a58d,35,100);S.add(new T.HemisphereLight(0xffead4,0x667258,1.6));let sun=new T.DirectionalLight(0xffc281,3);sun.position.set(-13,10,9);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-21,right:21,top:19,bottom:-19,far:65});sun.shadow.mapSize.set(512,512);sun.shadow.normalBias=.045;S.add(sun);const M=(color,roughness=.82,metalness=0,map=null)=>new T.MeshStandardMaterial({color,roughness,metalness,map});let stone=tex(256,256,g=>{g.fillStyle='#72675b';g.fillRect(0,0,256,256);for(let y=0;y<8;y++)for(let x=-1;x<5;x++){g.fillStyle=['#b2a18a','#c3b49c','#91836e','#a19483'][Math.floor(rand()*4)];g.fillRect(x*64+(y%2)*32+1,y*32+1,62,30)}for(let i=0;i<4000;i++){g.fillStyle=i%2?'#ffffff1a':'#36251920';g.fillRect(rand()*256,rand()*256,2+rand()*4,1)}}),grass=tex(128,128,g=>{g.fillStyle='#4b6228';g.fillRect(0,0,128,128);for(let i=0;i<2400;i++){g.fillStyle=['#6c8137','#3f5524','#627833','#82934a'][i%4];g.fillRect(rand()*128,rand()*128,1,1+rand()*3)}});grass.wrapS=grass.wrapT=T.RepeatWrapping;grass.repeat.set(32,32);let masonry=M(0xffffff,.95,0,stone),cream=M(0xe4d1ad),gold=M(0xb88a3f,.28,.7),black=M(0x171a1a),glass=M(0x263943,.17,.64),chrome=M(0xc2c7c7,.2,.83),white=M(0xf4eee0),fur=M(0xc8a475),muzzle=M(0xf0d3a8),wood=M(0x62412a),leaf=M(0x496334),path=M(0xb6a08c);const box=new T.BoxGeometry,sph=new T.SphereGeometry(1,16,12),tire=new T.CylinderGeometry(1,1,1,18);function mesh(g,x,y,z,a,b,d,m,p=S){let o=new T.Mesh(g,m);o.position.set(x,y,z);o.scale.set(a,b,d);o.castShadow=o.receiveShadow=true;p.add(o);return o}const B=(...a)=>mesh(box,...a),E=(...a)=>mesh(sph,...a),G=(x,y,z)=>{let o=new T.Group;o.position.set(x,y,z);S.add(o);return o};let lawn=B(0,-.16,0,105,.3,100,M(0xffffff,1,0,grass));lawn.castShadow=false;B(0,.01,-3,5,.05,23,path);B(0,2.5,-12,24,5,7,masonry);B(0,3.3,-8.35,8,6.6,.7,black);B(0,1.1,-7.95,2,2.2,.22,wood);B(0,2.8,-6.7,9,.25,3,cream);B(0,3.35,-5.25,8.8,.06,.08,gold);for(let i=-19;i<=19;i++)B(i*.22,3.1,-5.25,.038,.47,.048,gold);for(let x of [-4,-2.7,2.7,4]){mesh(tire,x,1.35,-5.6,.16,2.7,.16,cream);B(x,.12,-5.6,.48,.22,.48,cream)}for(let x of [-10,-8,-6,6,8,10])for(let y of [1.25,3.65]){B(x,y,-8.42,1.47,1.85,.18,wood);B(x,y,-8.29,1.29,1.66,.16,glass);B(x,y,-8.18,.035,1.64,.03,gold)}let label=tex(768,240,g=>{g.fillStyle='#202323';g.fillRect(0,0,768,240);g.strokeStyle='#c7a05b';g.lineWidth=5;g.strokeRect(14,14,740,212);g.textAlign='center';g.fillStyle='#ffe1a0';g.font='57px Georgia';g.fillText('♛',384,98);g.font='bold 72px Georgia';g.fillText('SHERU BHAI',384,177)});B(0,4.95,-7.96,7.45,2.33,.05,M(0xffffff,.78,0,label));let city=M(0x77818c);for(let i=0;i<22;i++){let y=3+rand()*6;B((i-11)*3.6,y/2,-31-i%3,2.1,y,2.5,city)}for(let i=0;i<14;i++){let x=(i%2?1:-1)*(13+rand()*7),z=-15+(i%7)*3;B(x,1,z,.24,2,.24,wood);E(x,2.45,z,1.2,1.48,1.1,leaf)}
function estateEnvironment(T,scene,{crowns=[],windows=[],driveway=null}={}){let seed=81;const random=()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296;function map(size,draw){const c=document.createElement('canvas');c.width=c.height=size;draw(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}const sky=new T.Group();scene.add(sky);const cloud=map(128,g=>{for(let i=0;i<26;i++){let x=24+random()*80,y=45+random()*37,r=10+random()*18,b=g.createRadialGradient(x,y,0,x,y,r);b.addColorStop(0,'#fff1d0a0');b.addColorStop(1,'#fff1d000');g.fillStyle=b;g.fillRect(x-r,y-r,2*r,2*r)}});for(let i=0;i<8;i++){const o=new T.Sprite(new T.SpriteMaterial({map:cloud,opacity:.55,depthWrite:false}));o.position.set(-38+i*10,10+random()*8,-34-random()*14);o.scale.set(12+random()*13,3+random()*3,1);sky.add(o)}const plants=new T.InstancedMesh(new T.ConeGeometry(1,1,3),new T.MeshLambertMaterial(),660),dummy=new T.Object3D();for(let i=0;i<plants.count;i++){const x=(i%2?1:-1)*(2.8+random()*11),z=-6+random()*18,h=.045+random()*.13;dummy.position.set(x,h/2,z);dummy.scale.set(.016+random()*.035,h,.016+random()*.035);dummy.rotation.set(.19*random(),random()*6,.24*random());dummy.updateMatrix();plants.setMatrixAt(i,dummy.matrix);plants.setColorAt(i,new T.Color([0x708242,0x52682c,0x8d9b51,0x3b512c][i%4]))}scene.add(plants);const sways=crowns.map(o=>[o,o.rotation.x,o.rotation.z]);const panes=windows.map(o=>{const before=o.material,after=before.clone();after.color.setHex(0x856343);if(after.emissive){after.emissive.setHex(0xffa65b);after.emissiveIntensity=.30}o.material=after;return [o,before,after]});let pave=null,old=null;if(driveway){old=driveway.material;pave=old.clone();pave.map=map(256,g=>{g.fillStyle='#575146';g.fillRect(0,0,256,256);for(let y=0;y<8;y++)for(let x=-1;x<8;x++){const l=103+Math.floor(random()*25),a=x*36+y%2*18,b=y*32;g.fillStyle=`rgb(${l+32},${l+19},${l+4})`;g.fillRect(a+1,b+2,34,28);g.fillStyle='#fff3';g.fillRect(a+2,b+2,32,1);g.fillStyle='#0003';g.fillRect(a+2,b+29,32,1)}for(let i=0;i<3500;i++){g.fillStyle=i%2?'#fff2':'#0002';g.fillRect(random()*256,random()*256,1+random()*2,1)}});pave.map.wrapS=pave.map.wrapT=T.RepeatWrapping;pave.map.repeat.set(2,7);pave.color.setHex(0xffffff);pave.roughness=.98;driveway.material=pave}return {update(seconds){sky.position.x=3*Math.sin(seconds*.04);sways.forEach(([o,x,z],i)=>{o.rotation.x=x+.013*Math.sin(seconds*.79+i*.8);o.rotation.z=z+.025*Math.sin(seconds*.96+i*.63)})},dispose(){for(const [o,x,z] of sways){o.rotation.x=x;o.rotation.z=z}for(const [o,before,after] of panes){o.material=before;after.dispose()}if(pave){driveway.material=old;pave.map.dispose();pave.dispose()}scene.remove(sky,plants);sky.children.forEach(o=>o.material.dispose());cloud.dispose();plants.geometry.dispose();plants.material.dispose();plants.dispose()}}}
function estateEffects(T,S,H,L){function mesh(g,m,x,y,z){const a=new T.Mesh(g,m);a.position.set(x+10,y,z+8);S.add(a);return a}const mat=color=>new T.MeshStandardMaterial({color});const ring=mesh(new T.TorusGeometry(2,.11,8,40),mat(0xc1aa86),0,.23,1);ring.rotation.x=-Math.PI/2;const water=mesh(new T.CircleGeometry(1.96,40),new T.MeshStandardMaterial({color:0x4b9ca1,roughness:.2}),0,.2,1);water.rotation.x=-Math.PI/2;const ripples=Array.from({length:4},()=>{let a=mesh(new T.RingGeometry(.94,1,40),new T.MeshBasicMaterial({color:0xafeddf,transparent:true,depthWrite:false}),0,.205,1);a.rotation.x=-Math.PI/2;return a});function makePoints(count,color,size){let g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(count*3),3));let a=new T.Points(g,new T.PointsMaterial({color,size,transparent:true,opacity:.65,depthWrite:false}));a.frustumCulled=false;S.add(a);return a}let dust=makePoints(65,0xffe3a0,.041),spray=makePoints(80,0xb6f6ff,.054);const birdInk=new T.LineBasicMaterial({color:0x343444});let birds=Array.from({length:7},()=>{let g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(9),3));let a=new T.Line(g,birdInk);a.frustumCulled=false;S.add(a);return a});let rays=[];for(let i=0;i<4;i++){let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-9+i*.55,12,-17,-4+i*2,0,4,-1+i*2,0,4],3));let m=new T.MeshBasicMaterial({color:0xffd38c,transparent:true,opacity:.064,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending});const ray=mesh(g,m,0,0,0);ray.position.set(0,0,0);rays.push(ray)}function mood(night){S.background=new T.Color(night?0x30476a:0xc4b6a2);H.color.setHex(night?0x9abbff:0xffebd0);H.intensity=night?1.1:2;L.color.setHex(night?0x97b5ff:0xffcb86);L.intensity=night?.65:2;rays.forEach(a=>a.visible=!night);dust.visible=!night;water.material.color.setHex(night?0x2e798f:0x4b9ca1)}mood(false);function points(a,f){const p=a.geometry.attributes.position;for(let i=0;i<p.count;i++)p.setXYZ(i,...f(i));p.needsUpdate=true}return {mood,update(t){birds.forEach((a,i)=>{let f=.29*Math.sin(t*8+i*.9);points(a,j=>[[0,f,-.42],[.12,0,0],[0,f,.42]][j]);a.position.set((t*1.1+i*1.1)%40-20,8+Math.sin(i)*1.2,-24+i*.53)});if(dust.visible)points(dust,i=>[(i*2.371%14)-7+.31*Math.sin(t*.9+i),.3+(i*.731%4)+.16*Math.sin(t+i),i*3.71%12-6]);points(spray,i=>{let u=(t*.83+i*.117)%1,a=i*2.399,r=u*(.29+i%5*.16);return [10+Math.cos(a)*r,.24+4*u*(1-u)*(1+i%7*.08),9+Math.sin(a)*r]});ripples.forEach((a,i)=>{let u=(t*.34+i/4)%1;a.scale.setScalar(.16+1.72*u);a.material.opacity=(1-u)*.42})}}}
const estateH=S.children.find(o=>o.isHemisphereLight),estateA=estateEnvironment(T,S,{crowns:S.children.filter(o=>o.material===leaf),windows:S.children.filter(o=>o.material===glass),driveway:S.children.find(o=>o.material===path)}),estateB=estateEffects(T,S,estateH,sun);estateH.intensity=1.6;sun.intensity=3;S.background=sky;let estateBlue=false;const estateMood=document.createElement('button');estateMood.textContent='Blue hour';document.querySelector('footer aside').prepend(estateMood);estateMood.onclick=()=>{estateBlue=!estateBlue;estateB.mood(estateBlue);if(!estateBlue){S.background=sky;estateH.intensity=1.42;sun.intensity=2.8}R.shadowMap.needsUpdate=true;estateMood.textContent=estateBlue?'Golden hour':'Blue hour'};const estateStart=performance.now();S.onBeforeRender=()=>{const t=(performance.now()-estateStart)/1000;estateA.update(t);estateB.update(t)};


// Environment batch 3: portico, open entry gate, skyline depth, and garden lighting.
(()=>{const ash=M(0xc8b394,.87),iron=M(0x32322e,.58,.35),bronze=M(0x9e7136,.43,.55),cap=M(0xe1cbab,.73);const group=new T.Group();S.add(group);const block=(x,y,z,w,h,d,m)=>B(x,y,z,w,h,d,m,group);const inst=(geometry,material,transforms)=>{const mesh=new T.InstancedMesh(geometry,material,transforms.length),o=new T.Object3D();transforms.forEach(([x,y,z,w,h,d,a=0],i)=>{o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.y=a;o.updateMatrix();mesh.setMatrixAt(i,o.matrix)});group.add(mesh);return mesh};const flutes=[];for(const x of [-4,-2.7,2.7,4]){for(const [y,w,h,m] of [[.105,.56,.16,ash],[.23,.43,.12,cap],[2.57,.43,.14,ash],[2.67,.51,.105,cap]])block(x,y,-5.6,w,h,w,m);for(let j=0;j<12;j++){let a=j*Math.PI/6;flutes.push([x+Math.cos(a)*.155,1.405,-5.6+Math.sin(a)*.155,.019,2.21,.019])}}inst(tire,cap,flutes);const bars=[];for(const n of [-1,1]){const x=n*2.86;block(x,.87,14,.58,1.72,.58,ash);block(x,.12,14,.74,.19,.74,cap);block(x,1.76,14,.71,.16,.71,cap);for(let j=0;j<10;j++)bars.push([x+n*.12,.78,13.68-j*.21,.047,1.19+.17*Math.sin(j*Math.PI/9),.047]);for(const h of [.3,1.31])block(x+n*.12,h,12.73,.064,.065,2.18,iron);block(x+n*1.83,.43,14,3,.84,.18,ash);block(x+n*1.83,.89,14,3.07,.10,.27,cap)}inst(box,iron,bars);let state=183;function r(){return ((state=Math.imul(state,1664525)+1013904223|0)>>>0)/4294967296}const depth=[];for(let row=0;row<2;row++){const blocks=[],tops=[];for(let i=0;i<28;i++){const x=(i-13.5)*(row?4.9:3.6)+(r()-.5)*1.7,z=-40-row*17-r()*5,h=3+r()*(row?15:9),w=1.4+r()*2.2,d=1.5+r()*3;blocks.push([x,h/2,z,w,h,d]);if(i%4===0)tops.push([x,h+.55,z,w*.38,1.1,d*.31])}depth.push(inst(box,M(row?0x7e8b98:0x667882),blocks),inst(box,M(row?0x8796a0:0x737e86),tops))}const lampHead=new T.MeshStandardMaterial({color:0xf7d2a2,emissive:0xffab54,emissiveIntensity:.24,roughness:.46}),posts=[],heads=[],pools=[];for(const n of [-1,1])for(const z of [-3,.4,4,8,11.5]){let x=n*2.72;posts.push([x,.24,z,.068,.48,.068]);heads.push([x,.43,z,.095,.095,.095]);pools.push([x,.045,z])}inst(tire,bronze,posts);inst(box,lampHead,heads);const glow=tex(64,64,g=>{let d=g.createRadialGradient(32,32,0,32,32,32);d.addColorStop(0,'#ffd38cab');d.addColorStop(.48,'#ffc27555');d.addColorStop(1,'#ffc27500');g.fillStyle=d;g.fillRect(0,0,64,64)});const glowM=new T.MeshBasicMaterial({map:glow,transparent:true,depthWrite:false,opacity:.15,blending:T.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-1});const glowG=new T.PlaneGeometry(.93,.93);glowG.rotateX(-Math.PI/2);inst(glowG,glowM,pools.map(([x,y,z])=>[x,y,z,1,1,1]));estateMood.addEventListener('click',()=>{lampHead.emissiveIntensity=estateBlue?1.45:.24;glowM.opacity=estateBlue?.65:.15})})();


// Environment batch 4: foyer sightline, garden walk, fountain seating, sky depth.
(()=>{const plaster=M(0xc6a880,.9),frame=M(0x372a20,.65),stone4=M(0xb0a08a,.94),inlay=M(0x9b805f,.84),bench=M(0x69462d,.8),stand=M(0x383532,.65);const statics=new T.Group();S.add(statics);const block=(x,y,z,w,h,d,m)=>B(x,y,z,w,h,d,m,statics);const hall=tex(256,256,g=>{const grad=g.createRadialGradient(130,101,9,130,112,160);grad.addColorStop(0,'#e4ae68');grad.addColorStop(.45,'#805238');grad.addColorStop(1,'#2c201e');g.fillStyle=grad;g.fillRect(0,0,256,256);g.fillStyle='#bc9068';g.fillRect(96,101,63,87);g.fillStyle='#52372c';g.fillRect(103,107,49,79);g.fillStyle='#e2bc80';g.fillRect(123,117,9,41);g.strokeStyle='#cfab7d80';g.lineWidth=2;for(const x of [3,42,83,173,214,253]){g.beginPath();g.moveTo(x,256);g.lineTo(128+(x-128)*.2,173);g.stroke()}for(const y of [184,198,217,245])g.strokeRect(0,y,256,1);g.fillStyle='#efc185';for(let i=0;i<7;i++){let x=102+i*9;g.beginPath();g.arc(x,70+Math.abs(i-3)*3,2.6,0,7);g.fill()}g.strokeStyle='#513321';g.beginPath();g.moveTo(128,0);g.lineTo(128,72);g.stroke()});const foyer=new T.MeshBasicMaterial({map:hall,color:0xffffff});block(0,1.24,-7.826,1.30,1.98,.014,foyer);for(const x of [-.68,.68]){block(x,1.24,-7.804,.09,2.08,.045,frame);block(x*1.24,1.17,-7.77,.12,2.25,.085,plaster)}block(0,2.29,-7.804,1.45,.10,.06,frame);block(0,.12,-7.74,1.83,.09,.25,inlay);const pavers=new T.InstancedMesh(box,stone4,42),o=new T.Object3D();for(let i=0;i<21;i++){let t=i/20,x=3.04+4.8*t,z=10.4-.55*Math.sin(t*Math.PI)+.10*t;for(let n=0;n<2;n++){o.position.set(x,.025,z+(n-.5)*.58);o.rotation.y=.05*Math.sin(i*.91);o.scale.set(.219,.035,.545);o.updateMatrix();pavers.setMatrixAt(i*2+n,o.matrix);pavers.setColorAt(i*2+n,new T.Color([0xf5e9d7,0xd9cebd,0xe7ddcb][(i+n)%3]))}}statics.add(pavers);for(const x of [7.35,12.65]){for(const z of [8.55,9.45])block(x,.20,z,.35,.4,.12,stand);for(let i=0;i<4;i++){block(x+(i-1.5)*.10,.42,9,.077,.07,1.25,bench);block(x+Math.sign(x-10)*.24,.55+i*.073,9,.058,.053,1.25,bench)}for(const z of [8.56,9.44])block(x+Math.sign(x-10)*.28,.58,z,.055,.36,.055,stand)}const distant=tex(256,256,g=>{for(let i=0;i<32;i++){let x=30+(i*73%193),y=100+(i*37%47),r=13+i%17;const d=g.createRadialGradient(x,y,0,x,y,r);d.addColorStop(0,'#ffe1b077');d.addColorStop(1,'#ffe1b000');g.fillStyle=d;g.fillRect(x-r,y-r,r*2,r*2)}});const veil=new T.SpriteMaterial({map:distant,transparent:true,depthWrite:false,opacity:.30,fog:false});for(let i=0;i<5;i++){let p=new T.Sprite(veil);p.position.set((i-2)*25,17+i%2*2,-64-i*3);p.scale.set(38,8,1);statics.add(p)}estateMood.addEventListener('click',()=>{veil.color.setHex(estateBlue?0x94b5e6:0xffffff);veil.opacity=estateBlue?.22:.30;foyer.color.setHex(estateBlue?0xffcc97:0xffffff)})})();
// Environment batch 5: facade trim, planting beds, fountain coping, driveway drains.
(()=>{const s5=new T.Group();S.add(s5);const stone5=M(0xa89175,.86),limestone=M(0xc4b49b,.79),soil=M(0x514232,.98),steel=M(0x363b38,.69,.25);const box5=(x,y,z,w,h,d,m)=>B(x,y,z,w,h,d,m,s5);function batch(g,m,items){const a=new T.InstancedMesh(g,m,items.length),o=new T.Object3D();items.forEach(([x,y,z,w,h,d,c],i)=>{o.position.set(x,y,z);o.scale.set(w,h,d);o.updateMatrix();a.setMatrixAt(i,o.matrix);if(c)a.setColorAt(i,new T.Color(c))});s5.add(a);return a}const sills=[];for(const x of [-10,-8,-6,6,8,10])for(const y of [1.25,3.65]){sills.push([x,y-.96,-8.10,1.68,.11,.34],[x,y+.94,-8.17,1.61,.13,.25])}batch(box,limestone,sills);for(const x of [-11.78,11.78])for(const y of [1.02,1.48,1.94,2.40,2.86,3.32,3.78,4.24,4.70])box5(x,y,-8.42,.39,.35,.20,stone5);const shrubs=[],flowers=[];for(const side of [-1,1])for(const z of [-1.65,3.1]){const x=side*3.6;box5(x,.055,z,.94,.10,2.18,soil);for(const zz of [z-1.10,z+1.10])box5(x,.085,zz,1,.14,.09,stone5);for(const xx of [x-.49,x+.49])box5(xx,.085,z,.09,.14,2.27,stone5);for(let i=0;i<12;i++){let dx=x+(.28*Math.sin(i*3.7)),dz=z-.90+i*.16;shrubs.push([dx,.19,dz,.16,.15+(i%3)*.03,.16,[0x4e6534,0x6b7a3f,0x44542c][i%3]]);for(let k=0;k<3;k++)flowers.push([dx+Math.cos(k*2.1)*.078,.34+((i+k)%3)*.025,dz+Math.sin(k*2.1)*.074,.027,.022,.026,[0xd5af63,0xe0c394,0x9c593c][(i+k)%3]])}}const low=new T.IcosahedronGeometry(1,0);batch(low,M(0xffffff),shrubs);batch(low,M(0xffffff),flowers);const circle=new T.RingGeometry(1.89,2.12,40);circle.rotateX(-Math.PI/2);mesh(circle,10,.268,9,1,1,1,limestone,s5);const rimTicks=[];for(let i=0;i<32;i++){let a=i*Math.PI/16;rimTicks.push([10+2.02*Math.cos(a),.27,9+2.02*Math.sin(a),.025,.006,.025])}batch(box,stone5,rimTicks);const drains=[];for(const x of [-2.31,2.31])for(const z of [-6.40,5.4]){box5(x,.039,z,.25,.015,.75,steel);for(let i=0;i<9;i++)drains.push([x,.048,z-.315+i*.079,.20,.012,.026])}batch(box,limestone,drains)})();

// Batch 5 continued: layered boundary hedges and leaf litter along lawn edges.
(()=>{const hedges=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),new T.MeshLambertMaterial(),66),leaves5=new T.InstancedMesh(new T.PlaneGeometry(.10,.055),new T.MeshLambertMaterial({side:T.DoubleSide}),120),o=new T.Object3D();for(let i=0;i<66;i++){const side=i<33?-1:1,n=i%33;o.position.set(side*(11.45+.23*Math.sin(n*6)),.41+.1*Math.cos(n*1.78),-4+n*.31);o.rotation.set(0,n*.63,0);o.scale.set(.45,.44+.11*Math.sin(n*7),.54);o.updateMatrix();hedges.setMatrixAt(i,o.matrix);hedges.setColorAt(i,new T.Color([0x465732,0x556742,0x617449][i%3]))}for(let i=0;i<120;i++){const side=i%2?-1:1;o.position.set(side*(3.94+(i*17%89)/20),.014,-5+(i*29%107)/8);o.rotation.set(-Math.PI/2,0,i*2.4);o.scale.setScalar(.55+(i%7)*.1);o.updateMatrix();leaves5.setMatrixAt(i,o.matrix);leaves5.setColorAt(i,new T.Color([0x93733d,0x95714f,0x6a5934][i%3]))}S.add(hedges,leaves5)})();
// Environment batch 6: feathered rays, contact shadows, sky gradients, topiary, stone relief, glass glints.
(()=>{
  for(const ray of S.children.filter(o=>o.material?.blending===T.AdditiveBlending&&o.geometry?.attributes.position?.count===3)){ray.geometry.setAttribute('uv',new T.Float32BufferAttribute([.5,1,0,0,1,0],2));const old=ray.material;ray.material=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 q;void main(){float edge=min(q.x-q.y*.5,1.-q.y*.5-q.x);float a=smoothstep(0.,.16,edge)*smoothstep(0.,.20,q.y)*(1.-smoothstep(.72,1.,q.y));gl_FragColor=vec4(1.,.76,.44,.10*a);}' });old.dispose()}
  const sceneDetails=new T.Group();S.add(sceneDetails);const floorTex=tex(64,64,g=>{const d=g.createRadialGradient(32,32,2,32,32,32);d.addColorStop(0,'#18171099');d.addColorStop(.45,'#1817104d');d.addColorStop(1,'#18171000');g.fillStyle=d;g.fillRect(0,0,64,64)});const groundGeo=new T.PlaneGeometry(1,1);groundGeo.rotateX(-Math.PI/2);const pads=[...[-4,-2.7,2.7,4].map(x=>[x,-5.6,1.07,.77]),[10,9,5.5,5.3],[7.35,9,1.21,1.55],[12.65,9,1.21,1.55],[-2.86,14,.85,.86],[2.86,14,.85,.86]];const stamps=new T.InstancedMesh(groundGeo,new T.MeshBasicMaterial({map:floorTex,transparent:true,depthWrite:false,opacity:.58,polygonOffset:true,polygonOffsetFactor:-2}),pads.length),d=new T.Object3D();pads.forEach(([x,z,w,h],i)=>{d.position.set(x,.044,z);d.scale.set(w,1,h);d.updateMatrix();stamps.setMatrixAt(i,d.matrix)});sceneDetails.add(stamps);
  function atmosphere(night){const c=document.createElement('canvas');c.width=512;c.height=256;const g=c.getContext('2d'),k=g.createLinearGradient(0,0,0,256);(night?['#14283f','#344f70','#677a95','#4c545e']:['#477a9f','#8fb2c0','#e9c3a0','#888d7e']).forEach((hex,i)=>k.addColorStop([0,.31,.53,1][i],hex));g.fillStyle=k;g.fillRect(0,0,512,256);if(!night){const h=g.createRadialGradient(160,123,4,160,123,100);h.addColorStop(0,'#ffd78d9e');h.addColorStop(1,'#ffd78d00');g.fillStyle=h;g.fillRect(0,10,290,214)}const result=new T.CanvasTexture(c);result.mapping=T.EquirectangularReflectionMapping;result.colorSpace=T.SRGBColorSpace;return result}const warm=atmosphere(false),cool=atmosphere(true);S.background=warm;estateMood.addEventListener('click',()=>{S.background=estateBlue?cool:warm});
  const plantGreen=M(0xffffff,.98),globes=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),plantGreen,18);const planters=[[-5.15,-6.2],[5.15,-6.2],[-4.1,12.95],[4.1,12.95],[-8.1,-6.35],[8.1,-6.35]];const rim=M(0xa4947d,.86),earth=M(0x473628,.97);for(let i=0;i<planters.length;i++){const [x,z]=planters[i];B(x,.15,z,.73,.30,.64,rim,sceneDetails);B(x,.302,z,.81,.07,.70,rim,sceneDetails);B(x,.34,z,.62,.014,.51,earth,sceneDetails);for(let j=0;j<3;j++){const a=j*2.094;d.position.set(x+Math.cos(a)*.17,.53+.115*(j===0),z+Math.sin(a)*.15);d.scale.set(.24,.28,.21);d.updateMatrix();globes.setMatrixAt(i*3+j,d.matrix);globes.setColorAt(i*3+j,new T.Color([0x405838,0x526c3c,0x5d7043][j]))}}sceneDetails.add(globes);
  const relief=tex(256,256,g=>{g.fillStyle='#535353';g.fillRect(0,0,256,256);for(let y=0;y<8;y++)for(let x=-1;x<5;x++){const shade=140+((x*19+y*13+35)%34);g.fillStyle='rgb('+shade+','+shade+','+shade+')';g.fillRect(x*64+y%2*32+1,y*32+1,62,30)}for(let i=0;i<760;i++){g.fillStyle=i%2?'#ffffff28':'#18181836';g.fillRect(i*89%256,i*67%256,2+i%4,1)}});relief.colorSpace=T.NoColorSpace;masonry.bumpMap=relief;masonry.bumpScale=.027;masonry.needsUpdate=true;
  const glint=tex(64,64,g=>{const k=g.createLinearGradient(0,0,64,64);k.addColorStop(0,'#bde4ff95');k.addColorStop(.38,'#bde4ff20');k.addColorStop(.64,'#bde4ff00');k.addColorStop(1,'#bde4ff00');g.fillStyle=k;g.fillRect(0,0,64,64)});const glaze=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:glint,transparent:true,depthWrite:false,opacity:.29}),12);let n=0;for(const x of [-10,-8,-6,6,8,10])for(const y of [1.25,3.65]){d.position.set(x,y,-8.201);d.scale.set(1.22,1.58,1);d.updateMatrix();glaze.setMatrixAt(n++,d.matrix)}sceneDetails.add(glaze);
})();
// Environment batch 7: architectural close-up details and exterior depth cues.
(()=>{const detail=new T.Group();S.add(detail);const ivory=M(0xc7b393,.83),recess=M(0x685b4d,.91),iron7=M(0x2c302e,.54,.34),bright=M(0xb59459,.52,.47),soil7=M(0x39372c,.96);const block=(x,y,z,w,h,d,m)=>B(x,y,z,w,h,d,m,detail);function instances(geo,mat,list){const a=new T.InstancedMesh(geo,mat,list.length),d=new T.Object3D;list.forEach(([x,y,z,w,h,k,color],i)=>{d.position.set(x,y,z);d.scale.set(w,h,k);d.updateMatrix();a.setMatrixAt(i,d.matrix);if(color!==undefined)a.setColorAt(i,new T.Color(color))});detail.add(a);return a}
// Layered cornice and under-eave brackets.
for(const [y,z,h,d] of [[4.82,-8.34,.11,.39],[4.94,-8.31,.095,.5],[5.025,-8.32,.072,.54]])block(0,y,z,24.2,h,d,ivory);const brackets=[];for(let i=0;i<24;i++){let x=-11.5+i;if(Math.abs(x)>4.4)brackets.push([x,4.73,-8.16,.115,.15,.18])}instances(box,recess,brackets);
// Low terrace apron and threshold bands.
for(const [y,z,h,d] of [[.047,-5.10,.09,.48],[.111,-5.39,.075,.47],[.169,-5.68,.062,.43]]){block(0,y,z,4.91,h,d,ivory);block(0,y+.026,z+.18,4.90,.009,.027,recess)}
// Mansion wall lanterns, with a brighter dusk setting.
const bulb=new T.MeshStandardMaterial({color:0xf3c68b,emissive:0xffb362,emissiveIntensity:.42,roughness:.57});for(const x of [-5.04,5.04,-11.21,11.21]){block(x,2.32,-8.39,.15,.31,.095,iron7);block(x,2.32,-8.25,.06,.066,.25,bright);block(x,2.28,-8.079,.15,.25,.125,bulb);block(x,2.43,-8.08,.197,.06,.17,iron7);block(x,2.13,-8.08,.19,.044,.16,iron7)}estateMood.addEventListener('click',()=>{bulb.emissiveIntensity=estateBlue?1.5:.42});
// Sculpted cypress silhouettes for deeper entrance composition.
const canopy=[],stems=[];for(const x of [-11.5,-9.1,9.1,11.5]){const z=-7.2+(Math.abs(x)>10?1.28:0);stems.push([x,.25,z,.075,.5,.075]);for(let i=0;i<5;i++){const w=.43-i*.062;canopy.push([x,.57+i*.27,z,w,.49-i*.051,w,[0x374c32,0x4b623c,0x536b42][i%3]])}}instances(tire,soil7,stems);instances(new T.IcosahedronGeometry(1,1),M(0xffffff,.98),canopy);
// Separately batched turf seams along the main court edges.
const seams=[];for(const side of [-1,1])for(let i=0;i<28;i++){const z=-4.7+i*.61,x=side*(2.53+.026*Math.sin(i));seams.push([x,.033,z,.095,.052,.549,i%3===0?0x8e826e:0xb2a28b])}instances(box,M(0xffffff,.96),seams);
// Fountain inner tile band: dark wet grout and alternating ceramic glints.
const tiles=[];for(let i=0;i<48;i++){const a=i*Math.PI/24;tiles.push([10+1.91*Math.cos(a),.217,9+1.91*Math.sin(a),.064,.036,.064,[0x305d61,0x75978e,0x577d79,0x385b61][i%4]])}instances(box,M(0xffffff,.32,.16),tiles);
})();
// Environment batch 8: stone socle, gate finials, balcony boxes, terrace urns, fountain service path, distant hills.
(()=>{const g=new T.Group();S.add(g);const ash=M(0xa59884,.94),sand=M(0xc2b19a,.86),dark=M(0x4b4539,.91),gold8=M(0xb19050,.44,.53);const box8=(x,y,z,w,h,d,m)=>B(x,y,z,w,h,d,m,g);function inst(geo,mat,rows){const a=new T.InstancedMesh(geo,mat,rows.length),o=new T.Object3D;for(let i=0;i<rows.length;i++){const [x,y,z,w,h,d,c]=rows[i];o.position.set(x,y,z);o.scale.set(w,h,d);o.updateMatrix();a.setMatrixAt(i,o.matrix);if(c!==undefined)a.setColorAt(i,new T.Color(c))}g.add(a);return a}
// Rusticated foundation courses across both mansion wings.
const courses=[];for(const n of [-1,1]){box8(n*8.3,.59,-8.46,7.3,.09,.24,sand);for(let row=0;row<3;row++)for(let i=0;i<10;i++)courses.push([n*(5.04+i*.68+(row%2)*.16),.10+row*.156,-8.471,.63,.135,.18,[0xc9b8a0,0xb2a08b,0xaf9e87][(i+row)%3]])}inst(box,M(0xffffff,.90),courses);
// Decorative ball finials on the open gate piers.
for(const n of [-1,1]){const x=n*2.86;box8(x,1.91,14,.31,.17,.31,ash);mesh(tire,x,2.04,14,.139,.11,.139,gold8,g);E(x,2.205,14,.16,.17,.16,gold8,g)}
// Paired balcony window boxes, inset soil, and draping foliage.
const vines=[];for(const x of [-2.03,2.03]){box8(x,2.95,-5.09,1.17,.24,.33,dark);box8(x,3.075,-5.09,1.24,.055,.37,sand);box8(x,3.109,-5.083,1.08,.026,.26,dark);for(let i=0;i<14;i++){let a=x-.51+i*.078;vines.push([a,3.12+.037*Math.sin(i*2.1),-5.04,.092,.081,.104,[0x486344,0x58794a,0x638153][i%3]]);if(i%3===0)vines.push([a,2.98,-4.89,.064,.135,.066,0x426140])}}inst(new T.IcosahedronGeometry(1,1),M(0xffffff,.94),vines);
// Two ceramic urns frame the covered entry without narrowing the walk.
const profile=[[0,0],[.23,0],[.26,.074],[.17,.19],[.25,.33],[.28,.47],[.245,.59],[.16,.69],[.19,.72],[.19,.755],[.13,.755],[0,.63]].map(([x,y])=>new T.Vector2(x,y));const urn=new T.LatheGeometry(profile,20);const ceramic=M(0x89674f,.30,.08);for(const x of [-3.28,3.28]){mesh(urn,x,.035,-6.45,1,1,1,ceramic,g);box8(x,.038,-6.45,.60,.07,.60,sand)}
// Small stepping slabs link the fountain walk to its seating area.
const slabs=[];for(let i=0;i<9;i++){const z=10.19-i*.46;slabs.push([7.55+.23*Math.sin(i*.45),.023,z,.56,.036,.335,[0xc4b69f,0xa89e8c,0xbbaf9b][i%3]])}inst(box,M(0xffffff,.96),slabs);
// Low silhouetted terrain behind the skyline, with deterministic rolling forms.
const hills=[];for(let i=0;i<10;i++){const x=(i-4.5)*15;hills.push([x,-1,-74-i%3*2,13+i%3*3,5+(i*7%5)*.67,4.8,[0x87948f,0x87978e,0x91a09a][i%3]])}inst(new T.SphereGeometry(1,10,6),M(0xffffff,1),hills);
})();
// Local photo backgrounds: flat cover or a 2:1 equirectangular panorama.
(()=>{
  const ui=document.createElement('details');ui.id='studio-photo-background';
  ui.style.cssText='position:relative;display:inline-block;vertical-align:middle;pointer-events:auto;color:#faf2df;';
  ui.innerHTML='<summary style="cursor:pointer;list-style:none;background:#272d27;color:#faf2df;border:1px solid #9b8a70;border-radius:.5rem;padding:.55rem .7rem">Photo background</summary><section aria-label="Photo background settings" style="position:absolute;right:0;bottom:calc(100% + .5rem);width:min(16rem,75vw);box-sizing:border-box;text-align:left;padding:.75rem;background:#252923;color:#faf2df;border:1px solid #9b8a70;border-radius:.6rem;box-shadow:0 .3rem 1rem #0008;z-index:4;font:14px/1.4 system-ui"><label for="studio-bg-file">Choose a photo</label><input id="studio-bg-file" type="file" accept="image/jpeg,image/png,image/webp,image/avif,image/gif,image/bmp,image/heic,image/heif" style="display:block;width:100%;margin:.35rem 0 .65rem;font-size:14px"><label for="studio-bg-mode">Placement</label><select id="studio-bg-mode" style="display:block;width:100%;margin:.35rem 0 .65rem;font-size:16px"><option value="flat">Photo backdrop</option><option value="panorama">360° skybox (2:1 panorama)</option></select><button type="button" disabled>Restore studio sky</button><p role="status" aria-live="polite" style="margin:.55rem 0 0">The photo stays in this tab and clears when the page reloads.</p></section>';
  const aside=document.querySelector('footer aside');aside.append(ui);
  const input=ui.querySelector('input'),mode=ui.querySelector('select'),restore=ui.querySelector('button'),status=ui.querySelector('[role=status]');
  let original=S.background, image=null, texture=null, selection=0, lastAspect=0;
  function fit(camera){if(!texture||texture.mapping!==T.UVMapping)return;const aspect=camera?.aspect||C.aspect||1;if(aspect===lastAspect)return;lastAspect=aspect;const ratio=image.width/image.height;const x=Math.min(1,aspect/ratio),y=Math.min(1,ratio/aspect);texture.repeat.set(x,y);texture.offset.set((1-x)*.5,(1-y)*.5);texture.updateMatrix()}
  function apply(){if(!image)return;const previous=texture;texture=new T.CanvasTexture(image);texture.colorSpace=T.SRGBColorSpace;texture.mapping=mode.value==='panorama'?T.EquirectangularReflectionMapping:T.UVMapping;texture.minFilter=T.LinearFilter;texture.generateMipmaps=false;S.background=texture;lastAspect=0;fit(C);previous?.dispose();restore.disabled=false;status.textContent=mode.value==='panorama'?'360° skybox applied.':'Photo backdrop applied.'}
  function panoramaReady(c){return Math.abs(c.width/c.height-2)<.04}
  mode.addEventListener('change',()=>{if(image&&mode.value==='panorama'&&!panoramaReady(image)){mode.value='flat';status.textContent='360° mode needs a 2:1 panorama. This photo stays flat.';return}apply()});
  input.addEventListener('change',async()=>{const f=input.files?.[0];input.value='';if(!f)return;const id=++selection;if(f.size>25*1024*1024){status.textContent='This photo is over 25 MB. Choose a smaller file.';return}if(!/^image\/(jpeg|png|webp|avif|gif|bmp|heic|heif|x-ms-bmp)$/i.test(f.type)&&!(f.type===''&&/\.(jpe?g|png|webp|avif|gif|bmp|heic|heif)$/i.test(f.name))){status.textContent='Choose a supported photo, such as JPEG, PNG, or WebP.';return}status.textContent='Opening photo…';const href=URL.createObjectURL(f);try{const source=new Image();source.src=href;await source.decode();if(id!==selection)return;if(!source.naturalWidth||!source.naturalHeight)throw Error('empty photo');const canvas=document.createElement('canvas'),scale=Math.min(1,2048/Math.max(source.naturalWidth,source.naturalHeight));canvas.width=Math.max(1,Math.round(source.naturalWidth*scale));canvas.height=Math.max(1,Math.round(source.naturalHeight*scale));const ctx=canvas.getContext('2d',{alpha:false});ctx.fillStyle='#21251f';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(source,0,0,canvas.width,canvas.height);image=canvas;const fallback=mode.value==='panorama'&&!panoramaReady(canvas);if(fallback)mode.value='flat';apply();if(fallback)status.textContent='Photo applied flat. 360° mode needs a 2:1 panorama.'}catch{if(id===selection)status.textContent='This browser could not open the photo. Try a JPEG or PNG.'}finally{URL.revokeObjectURL(href)}});
  restore.addEventListener('click',()=>{selection++;S.background=original;texture?.dispose();texture=null;image=null;restore.disabled=true;status.textContent='Studio sky restored.'});
  estateMood.addEventListener('click',()=>{original=S.background;if(texture)S.background=texture});
  const before=S.onBeforeRender;S.onBeforeRender=function(renderer,scene,camera,...rest){before?.call(this,renderer,scene,camera,...rest);fit(camera)};
})();
// Environment batch 9: rain, wet ground, fog, overcast clouds, weather UI, preset integration.
(()=>{
 const modes={clear:{label:'Clear',rain:0,wet:0,cloud:0,near:34,far:110},clouds:{label:'Cloudy',rain:0,wet:0,cloud:.82,near:25,far:83},fog:{label:'Fog',rain:0,wet:0,cloud:.32,near:6,far:37},rain:{label:'Rain',rain:1,wet:1,cloud:.68,near:13,far:59}};
 const weatherPanel=document.createElement('details');weatherPanel.id='studio-weather';weatherPanel.style.cssText='position:relative;display:inline-block;vertical-align:middle;pointer-events:auto;color:#faf2df';weatherPanel.innerHTML='<summary style="cursor:pointer;list-style:none;background:#272d27;color:#faf2df;border:1px solid #9b8a70;border-radius:.5rem;padding:.55rem .7rem">Weather</summary><section aria-label="Weather settings" style="position:absolute;right:0;bottom:calc(100% + .5rem);width:min(14rem,72vw);box-sizing:border-box;text-align:left;padding:.75rem;background:#252923;color:#faf2df;border:1px solid #9b8a70;border-radius:.6rem;z-index:5;font:14px/1.4 system-ui"><label for="studio-weather-mode">Weather preset</label><select id="studio-weather-mode" style="display:block;width:100%;margin:.4rem 0;font-size:16px"><option value="clear">Clear</option><option value="clouds">Cloudy</option><option value="fog">Fog</option><option value="rain">Rain</option></select><p role="status" aria-live="polite" style="margin:.4rem 0 0"></p></section>';
 const photo=document.querySelector('#studio-photo-background');document.querySelector('footer aside').append(weatherPanel);if(photo){weatherPanel.addEventListener('toggle',()=>{if(weatherPanel.open)photo.open=false});photo.addEventListener('toggle',()=>{if(photo.open)weatherPanel.open=false})}
 const select=weatherPanel.querySelector('select'),status=weatherPanel.querySelector('[role=status]');let preset=modes.clear;
 let seed=78431;const random=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
 const range=40,count=520,pos=new Float32Array(count*6),data=new Float32Array(count*5);for(let i=0;i<count;i++){data.set([random(),random(),random(),.21+random()*.39,.72+random()*.56],i*5)}
 const rg=new T.BufferGeometry(),attr=new T.BufferAttribute(pos,3);attr.setUsage(T.DynamicDrawUsage);rg.setAttribute('position',attr);const rm=new T.LineBasicMaterial({color:0xb7ccdf,transparent:true,opacity:.54,depthWrite:false});const rain=new T.LineSegments(rg,rm);rain.name='Weather rain';rain.frustumCulled=false;rain.visible=false;S.add(rain);
 const surfaces=[...new Set(S.children.filter(o=>o.isMesh&&o.position.x===0&&Math.abs(o.position.z+3)<.03&&o.scale.x>4).map(o=>o.material))].filter(m=>m?.isMeshStandardMaterial).map(m=>({m,c:m.color.clone(),r:m.roughness}));
 const cloudTexture=tex(128,128,g=>{for(let i=0;i<30;i++){const x=21+random()*86,y=48+random()*31,r=8+random()*19,d=g.createRadialGradient(x,y,0,x,y,r);d.addColorStop(0,'#ffffff86');d.addColorStop(1,'#ffffff00');g.fillStyle=d;g.fillRect(x-r,y-r,r*2,r*2)}});
 const mats=[new T.SpriteMaterial({map:cloudTexture,transparent:true,depthWrite:false,fog:false}),new T.SpriteMaterial({map:cloudTexture,transparent:true,depthWrite:false,fog:false})];const layer=new T.Group();layer.name='Weather clouds';const clouds=[];for(let i=0;i<12;i++){const row=i%2,n=new T.Sprite(mats[row]);n.position.set((i-5.5)*9,14+row*6+random()*3,-38-row*14);n.scale.set(24+random()*14,5+random()*3,1);layer.add(n);clouds.push([n,n.position.x,row])}S.add(layer);layer.visible=false;
 const fog=new T.Fog(0xcbbaa4,34,110);const lights={day:{clear:0xcbbaa4,clouds:0xb6bdbe,fog:0xb9c1ba,rain:0xa3adb2},night:{clear:0x495974,clouds:0x4e5d73,fog:0x657286,rain:0x505f76}};S.fog=fog;
 const wetShade=new T.Color(0x777f83);function sync(){const key=select.value;preset=modes[key]||modes.clear;const night=estateBlue;fog.color.setHex(lights[night?'night':'day'][key]);fog.near=preset.near;fog.far=preset.far;rain.visible=!!preset.rain;rm.color.setHex(night?0xacc9ee:0xc6d8e7);layer.visible=!!preset.cloud;for(let j=0;j<2;j++){mats[j].color.setHex(night?(j?0x677e9e:0x7a8da7):(j?0xb0b6ba:0xc7cacf));mats[j].opacity=preset.cloud*(j?.48:.70)}for(const {m,c,r} of surfaces){m.color.copy(c).lerp(wetShade,.43*preset.wet);m.roughness=preset.wet?Math.min(r,.35):r}status.textContent=preset.label+' · '+(night?'Blue hour':'Golden hour');}
 select.addEventListener('change',sync);estateMood.addEventListener('click',sync);sync();
 const mod=(x,n)=>((x%n)+n)%n,origin=performance.now(),old=S.onBeforeRender;S.onBeforeRender=function(renderer,scene,camera,...rest){old?.call(this,renderer,scene,camera,...rest);const t=(performance.now()-origin)*.001;if(layer.visible)for(const [n,x,row] of clouds)n.position.x=x+Math.sin(t*.041+row*.7)*3;if(!rain.visible)return;const cam=camera||C;for(let i=0;i<count;i++){const k=i*5,p=i*6,y=mod(data[k+1]*16-t*11*data[k+4],16)+cam.position.y-5;const x=mod(data[k]*range+t*1.9-cam.position.x,range)+cam.position.x-range/2,z=mod(data[k+2]*range-cam.position.z,range)+cam.position.z-range/2;pos[p]=x;pos[p+1]=y;pos[p+2]=z;pos[p+3]=x-.105;pos[p+4]=y+data[k+3];pos[p+5]=z+.023}attr.needsUpdate=true};
})();
// Environment batch 10: entry comet trails, sky bursts, drifting embers, pool, fountain crowns, waterfall.
(()=>{
 const waterSet=new T.Group();waterSet.name='Batch 10 water';S.add(waterSet);
 const stone10=M(0x776d5b,.91),cream10=M(0xc0ad88,.88),tile10=M(0x33585e,.45,.12);
 const block=(x,y,z,w,h,d,m)=>B(x,y,z,w,h,d,m,waterSet);
 const poolX=14,poolZ=5.2;block(poolX,.11,poolZ,5.3,.22,4.2,stone10);block(poolX,.229,poolZ,4.78,.032,3.68,tile10);
 for(const n of [-1,1]){block(poolX+n*2.49,.265,poolZ,.28,.17,4.2,cream10);block(poolX,.265,poolZ+n*1.96,4.74,.17,.28,cream10)}
 const rip=tex(128,128,g=>{g.fillStyle='#467f84';g.fillRect(0,0,128,128);for(let j=0;j<24;j++){g.strokeStyle=j%2?'#b0d8c55c':'#255b657e';g.lineWidth=1.2;g.beginPath();for(let i=0;i<=128;i+=2){let y=(j*6+Math.sin(i*.105+j*.9)*4+Math.sin(i*.22+j)*1.5)%128;if(i===0)g.moveTo(i,y);else g.lineTo(i,y)}g.stroke()}});rip.wrapS=rip.wrapT=T.RepeatWrapping;rip.repeat.set(2.4,1.8);
 const pm=new T.MeshStandardMaterial({map:rip,color:0xc2e8de,roughness:.34,metalness:.18});const plane=new T.PlaneGeometry(4.73,3.62);plane.rotateX(-Math.PI/2);mesh(plane,poolX,.251,poolZ,1,1,1,pm,waterSet);
 const rings=[];for(let n=0;n<4;n++){const q=new T.RingGeometry(.91,1,32);q.rotateX(-Math.PI/2);const mat=new T.MeshBasicMaterial({color:0xcdeee5,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide});rings.push(mesh(q,10,.235,9,1,1,1,mat,waterSet))}
 const waterfallX=14,waterfallZ=-3.6;block(waterfallX,1.13,waterfallZ-.12,3.2,2.26,.62,stone10);for(let i=0;i<5;i++){block(waterfallX+(i-2)*.64,.42+i%2*.21,waterfallZ+.25,.60,.75,.22,cream10)}
 const fallMap=tex(128,128,g=>{g.clearRect(0,0,128,128);for(let i=0;i<42;i++){const x=i*37%128,y=i*67%128;g.fillStyle=i%3?'#c9f3ff83':'#f7ffffbb';g.fillRect(x,y,1+i%3,12+i%23);if(y+12+i%23>128)g.fillRect(x,0,1+i%3,y+12+i%23-128)}});fallMap.wrapT=T.RepeatWrapping;fallMap.wrapS=T.RepeatWrapping;fallMap.repeat.set(1,1.4);
 const fm=new T.MeshBasicMaterial({map:fallMap,color:0xcfe6ee,transparent:true,opacity:.80,depthWrite:false,side:T.DoubleSide});mesh(new T.PlaneGeometry(2.46,2.16),waterfallX,1.14,waterfallZ+.56,1,1,1,fm,waterSet);block(waterfallX,.12,waterfallZ+.88,3.6,.24,1.45,cream10);const basinWater=new T.PlaneGeometry(3.13,1);basinWater.rotateX(-Math.PI/2);mesh(basinWater,waterfallX,.251,waterfallZ+.88,1,1,1,pm,waterSet);
 const burstCount=3,tails=12,stars=46,embers=22,total=burstCount*(tails+stars+embers),vertex=new Float32Array(total*3),ink=new Float32Array(total*3),alpha=new Float32Array(total),radius=new Float32Array(total);const geometry=new T.BufferGeometry();for(const [name,array,size] of [['position',vertex,3],['hue',ink,3],['opacity',alpha,1],['radius',radius,1]]){const att=new T.BufferAttribute(array,size);att.setUsage(T.DynamicDrawUsage);geometry.setAttribute(name,att)}
 const fx=new T.Points(geometry,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:'attribute vec3 hue;attribute float opacity,radius;varying vec3 c;varying float a;void main(){vec4 p=modelViewMatrix*vec4(position,1.0);gl_Position=projectionMatrix*p;gl_PointSize=clamp(radius*35.0/max(1.0,-p.z),1.0,11.0);c=hue;a=opacity;}',fragmentShader:'varying vec3 c;varying float a;void main(){float d=length(gl_PointCoord-vec2(.5))*2.0;gl_FragColor=vec4(c,a*(1.0-smoothstep(.16,1.0,d)));}'}));fx.name='Entry fireworks';fx.frustumCulled=false;fx.visible=false;S.add(fx);
 const colors=[[1,.62,.23],[1,.31,.60],[.30,.75,1]],bursts=[[-8,10,-20],[0,13,-23],[8,10.7,-20]];
 const panel=document.querySelector('#studio-weather section')||document.querySelector('footer aside'),button=document.createElement('button'),result=document.createElement('span');button.type='button';button.textContent='Play entry fireworks';button.style.cssText='margin-top:.5rem;pointer-events:auto';result.setAttribute('role','status');result.style.cssText='display:block;margin-top:.25rem';panel.append(button,result);
 let start=-Infinity;button.addEventListener('click',()=>{start=performance.now()*.001;fx.visible=true;result.textContent='Entry fireworks playing.'});
 const prior=S.onBeforeRender,clock=performance.now()*.001;S.onBeforeRender=function(renderer,scene,camera,...rest){prior?.call(this,renderer,scene,camera,...rest);const now=performance.now()*.001,t=now-clock;
  rip.offset.set(.034*t%1,.015*t%1);fallMap.offset.y=.78*t%1;pm.color.setHex(estateBlue?0x91bcd3:0xc2e8de);fm.color.setHex(estateBlue?0xa8cfff:0xcfe6ee);
  rings.forEach((q,j)=>{const v=(t*.68+j/4)%1;q.scale.setScalar(.3+v*1.48);q.material.opacity=(1-v)*.25});
  if(!fx.visible)return;const elapsed=now-start;if(elapsed>5.35){fx.visible=false;result.textContent='Entry fireworks complete.';return}const glow=estateBlue?1:.82;let k=0;const put=(x,y,z,h,s,r)=>{vertex.set([x,y,z],k*3);ink.set(h,k*3);alpha[k]=Math.max(0,s)*glow;radius[k++]=r};
  for(let j=0;j<burstCount;j++){const [x,y,z]=bursts[j],h=colors[j],f=elapsed-j*.72;for(let n=0;n<tails;n++){const q=f-n*.035,u=Math.max(0,Math.min(1,q/1.02));put(x+Math.sin(u*5+j)*.25,.5+(y-.5)*u,z,[1,.75,.37],q>=0&&q<1.02?.84*(1-n/tails):0,3.4-n*.17)}
   const age=f-1.02;for(let n=0;n<stars;n++){const u=(n+.5)/stars,v=Math.sqrt(1-(2*u-1)**2),a=n*2.39996,d=Math.max(0,age)*2.85/(1+Math.max(0,age)*.44);put(x+Math.cos(a)*v*d,y+(2*u-1)*d-.39*age*age,z+Math.sin(a)*v*d,h,age>=0&&age<1.34?(1-age/1.34)*.95:0,3.6)}
   const linger=age-.40;for(let n=0;n<embers;n++){const a=n*2.39996,d=.8+(n%7)*.23+Math.max(0,linger)*.38,twinkle=.55+.45*Math.sin(now*16+n*3);put(x+Math.cos(a)*d,y+(n%6-2)*.29-.52*linger*linger,z+Math.sin(a)*d,[1,.71,.37],linger>=0&&linger<2.10?(1-linger/2.10)*twinkle*.67:0,2.6)}
  }for(const name of ['position','hue','opacity','radius'])geometry.attributes[name].needsUpdate=true;
 };
})();
// Environment batch 11: pool caustics, submerged stairs, waterfall splash, waterfall mist, basin rockwork, fountain lights.
(()=>{
 const g=new T.Group();g.name='Batch 11 water finishing';S.add(g);
 const plane=new T.PlaneGeometry(4.56,3.44);plane.rotateX(-Math.PI/2);
 const caustics=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{time:{value:0},gain:{value:.26}},vertexShader:'varying vec2 p;void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',fragmentShader:'varying vec2 p;uniform float time,gain;void main(){vec2 q=p*24.;float a=sin(q.x+sin(q.y*.72+time*.8)*1.4+time*.56);float b=sin(q.y+cos(q.x*.82-time*.42)*1.6-time*.65);float f=pow(max(0.,1.-abs(a+b)),6.);float edge=smoothstep(0.,.10,min(min(p.x,p.y),min(1.-p.x,1.-p.y)));gl_FragColor=vec4(.56,.82,.77,f*edge*gain);}'});
 const shimmer=mesh(plane,14,.255,5.2,1,1,1,caustics,g);shimmer.name='Pool caustics';
 const stairMat=M(0x527e7d,.67,.07);for(let i=0;i<3;i++){const stair=B(15.84-i*.28,.23+i*.01,5.2,.28,.078+i*.016,.90,stairMat,g);stair.name='Pool step'}
 const foamGeo=new T.BufferGeometry(),p=new Float32Array(180);foamGeo.setAttribute('position',new T.BufferAttribute(p,3).setUsage(T.DynamicDrawUsage));const foamMat=new T.PointsMaterial({color:0xdaf6f1,size:.06,transparent:true,depthWrite:false,opacity:.63});const foam=new T.Points(foamGeo,foamMat);foam.name='Waterfall splash';foam.frustumCulled=false;g.add(foam);
 const mistTexture=tex(64,64,c=>{let d=c.createRadialGradient(32,32,1,32,32,32);d.addColorStop(0,'#e4f4ff60');d.addColorStop(1,'#e4f4ff00');c.fillStyle=d;c.fillRect(0,0,64,64)});const mistMat=new T.SpriteMaterial({map:mistTexture,transparent:true,opacity:.49,depthWrite:false});const mist=[];for(let i=0;i<5;i++){const f=new T.Sprite(mistMat);f.name='Waterfall mist';g.add(f);mist.push(f)}
 const rocks=[];const rockMat=M(0xffffff,.94);const rim=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),rockMat,14);rim.name='Waterfall basin rockwork';const o=new T.Object3D();for(let i=0;i<14;i++){const side=i<7?-1:1,j=i%7;o.position.set(14+side*(1.78+.07*Math.sin(j*4)),.15+(j%3)*.034,-3.49+j*.21);o.rotation.set(.34*j,side*j*.7,.22*j);o.scale.set(.19+(j%3)*.05,.14+(j%2)*.06,.22);o.updateMatrix();rim.setMatrixAt(i,o.matrix);rim.setColorAt(i,new T.Color([0x82796c,0x716a5f,0x968b77][j%3]))}g.add(rim);
 const lampMat=new T.MeshStandardMaterial({color:0xe5c88f,emissive:0xffc474,emissiveIntensity:.18,roughness:.38});for(let i=0;i<6;i++){const a=i*Math.PI/3;const w=mesh(tire,10+2.16*Math.cos(a),.104,9+2.16*Math.sin(a),.071,.20,.071,lampMat,g);w.name='Fountain accent light'}
 const sync=()=>{caustics.uniforms.gain.value=estateBlue?.15:.26;lampMat.emissiveIntensity=estateBlue?1.4:.18;foamMat.color.setHex(estateBlue?0xadcbf2:0xdaf6f1);mistMat.opacity=estateBlue?.36:.49};estateMood.addEventListener('click',sync);sync();
 const begin=performance.now(),prior=S.onBeforeRender;S.onBeforeRender=function(renderer,scene,camera,...rest){prior?.call(this,renderer,scene,camera,...rest);const t=(performance.now()-begin)*.001;caustics.uniforms.time.value=t;for(let n=0;n<60;n++){const a=(n*.381+t*1.9)%1,j=n*3;p[j]=14+(n*17%61/60-.5)*2.35+Math.sin(n*2.1)*a*.20;p[j+1]=.25+4*a*(1-a)*(.07+(n%7)*.018);p[j+2]=-3.02+a*(.15+(n%5)*.12)}foamGeo.attributes.position.needsUpdate=true;for(let n=0;n<mist.length;n++){const a=(t*.31+n/5)%1;mist[n].position.set(13.28+n*.36+Math.sin(t+n)*.11,.31+a*.36,-2.85+a*.23);mist[n].scale.set(.56+a*.36,.20+a*.14,1)}};
})();
// Environment batch 12: falling prop notes, gold coins, neon skyline, neon courtyard lighting, chroma key, effects controls.
(()=>{
 const exterior=S.children.filter(x=>x.isMesh||x.isGroup||x.isPoints||x.isLine||x.isSprite);
 const rgb=[[0x57e7ff,0xdf5dff],[0x5b8dff,0x2ee8be],[0xff67bc,0x5cecfb]];
 const city12=new T.Group();city12.name='Neon skyline';city12.visible=false;S.add(city12);exterior.push(city12);
 for(let n=0;n<3;n++){const lines=[];for(let i=0;i<27;i++){const x=(i-13)*3.6,z=-29.55-(i%3)*.65;if((i+n)%3===0)for(let j=0;j<3;j++)lines.push([x+((j%2)-.5)*.6,3.3+(i%4)*.47+j*.51,z,.81,.075,.044]);}const m=new T.MeshBasicMaterial({color:rgb[n][0],toneMapped:false});for(const row of lines)B(...row,m,city12)}
 const accent12=new T.Group();accent12.name='Neon courtyard lights';accent12.visible=false;S.add(accent12);exterior.push(accent12);
 const cyan=new T.MeshBasicMaterial({color:0x56e7ff,toneMapped:false}),pink=new T.MeshBasicMaterial({color:0xff62bb,toneMapped:false});for(const side of [-1,1]){B(side*2.61,.048,-.8,.045,.026,10.4,side<0?cyan:pink,accent12);B(side*3.75,2.73,-5.12,1.68,.045,.048,side<0?pink:cyan,accent12);const lamp=new T.PointLight(side<0?0x54dcff:0xff56b6,16,9,2);lamp.position.set(side*4.25,1.5,-4.4);accent12.add(lamp)}
 const notesTex=tex(128,64,g=>{g.fillStyle='#c9d5a3';g.fillRect(0,0,128,64);g.lineWidth=3;g.strokeStyle='#536b50';g.strokeRect(5,5,118,54);g.fillStyle='#60785b';g.textAlign='center';g.font='bold 19px sans-serif';g.fillText('SHERU',64,33);g.font='9px sans-serif';g.fillText('STUDIO PROP',64,47);for(const x of [21,107]){g.beginPath();g.arc(x,30,9,0,7);g.stroke()}});
 const bills=new T.InstancedMesh(new T.PlaneGeometry(.29,.145),new T.MeshStandardMaterial({map:notesTex,side:T.DoubleSide,roughness:.82}),58);bills.name='Falling studio notes';
 const coins=new T.InstancedMesh(new T.CylinderGeometry(.092,.092,.027,12),new T.MeshStandardMaterial({color:0xffc14d,metalness:.51,roughness:.31,emissive:0x705020,emissiveIntensity:.28}),42);coins.name='Falling gold coins';
 for(const x of [bills,coins]){x.visible=false;x.frustumCulled=false;S.add(x)}
 const panel=document.querySelector('#studio-weather section')||document.querySelector('footer aside'),controls=document.createElement('div');controls.id='studio-entry-effects';controls.style.cssText='margin-top:.65rem;border-top:1px solid #82745d;padding-top:.55rem';controls.innerHTML='<label for="studio-render-preset">Scene look</label><select id="studio-render-preset" style="display:block;width:100%;margin:.3rem 0 .45rem;font-size:16px"><option value="estate">Studio lighting</option><option value="neon">Neon night</option><option value="green">Green screen</option></select><button type="button">Play cash &amp; coins</button><small role="status" aria-live="polite" style="display:block;margin-top:.25rem"></small>';panel.append(controls);
 const mode=controls.querySelector('select'),play=controls.querySelector('button'),status=controls.querySelector('[role=status]'),fixedGreen=new T.Color(0x00ff00),neonSky=new T.Color(0x1a2144),d=new T.Object3D();let start=-Infinity,dayBeforeNeon=false,previousMode='estate';
 mode.addEventListener('change',()=>{const next=mode.value;if(next==='neon'&&previousMode!=='neon'){dayBeforeNeon=!estateBlue;if(dayBeforeNeon)estateMood.click()}else if(previousMode==='neon'&&next!=='neon'&&dayBeforeNeon&&estateBlue)estateMood.click();previousMode=next;city12.visible=accent12.visible=next==='neon';status.textContent=next==='green'?'Green screen on. Estate scenery is hidden.':next==='neon'?'Neon night on.':'Studio look restored.'});
 play.addEventListener('click',()=>{start=performance.now()*.001;bills.visible=coins.visible=true;status.textContent='Cash and coins playing.'});
 const unclad=[],before=S.onBeforeRender,after=S.onAfterRender;let originalSky,originalFog,changed=false;
 S.onBeforeRender=function(renderer,scene,camera,...rest){before?.call(this,renderer,scene,camera,...rest);const t=performance.now()*.001-start;if(bills.visible){if(t>5.4){bills.visible=coins.visible=false;status.textContent='Cash and coins complete.'}else{for(const group of [bills,coins]){const money=group===bills;for(let i=0;i<group.count;i++){const phase=t-i*.047+(money?0:.19),life=money?2.65:1.92,u=Math.max(0,phase),a=i*2.399963;const active=phase>=0&&phase<life;d.position.set(Math.cos(a)*(.66+(i%11)*.25+u*.35)+Math.sin(u*4+i)*.28,5.8-u*u*(money?.86:1.62)+(i%5)*.16,3.5+Math.sin(a)*(1+(i%7)*.37));d.rotation.set(a+u*(money?2.4:7),u*3+a,Math.sin(u*5+i)*1.3);d.scale.setScalar(active?1:0);d.updateMatrix();group.setMatrixAt(i,d.matrix)}group.instanceMatrix.needsUpdate=true}}}
  const key=mode.value;const restore=document.querySelector('#studio-photo-background button');if(key==='green'||key==='neon'&&(!restore||restore.disabled)){changed=true;originalSky=S.background;originalFog=S.fog;S.background=key==='green'?fixedGreen:neonSky;if(key==='green'){S.fog=null;for(const object of [...exterior,S.getObjectByName('SheruProps')])if(object?.visible){unclad.push(object);object.visible=false}}}
 };
 S.onAfterRender=function(renderer,scene,camera,...rest){if(changed){S.background=originalSky;S.fog=originalFog;for(const obj of unclad)obj.visible=true;unclad.length=0;changed=false}after?.call(this,renderer,scene,camera,...rest)};
})();
// Environment batch 13: low entry smoke, rising wisps, paparazzi light pulses, camera glints, snowfall, snow cover.
(()=>{
 const weather=document.querySelector('#studio-weather'),picker=weather.querySelector('select'),message=weather.querySelector('[role=status]'),mode=document.querySelector('#studio-render-preset');
 const snowOption=document.createElement('option');snowOption.value='snow';snowOption.textContent='Snow';picker.append(snowOption);
 const panel=weather.querySelector('section');panel.style.maxHeight='min(62vh, 29rem)';panel.style.overflowY='auto';
 const controls=document.createElement('div');controls.id='studio-atmosphere-effects';controls.style.cssText='margin-top:.55rem;border-top:1px solid #82745d;padding-top:.55rem';controls.innerHTML='<button type="button">Play entry smoke</button> <button type="button">Paparazzi flashes</button><small role="status" aria-live="polite" style="display:block;margin-top:.25rem"></small>';panel.append(controls);
 const [smokeBtn,flashBtn]=controls.querySelectorAll('button'),report=controls.querySelector('[role=status]');
 const puff=tex(128,128,g=>{for(let i=0;i<20;i++){let x=31+i*37%65,y=32+i*57%62,r=13+i%11,d=g.createRadialGradient(x,y,0,x,y,r);d.addColorStop(0,'#f6f6fa7c');d.addColorStop(1,'#f6f6fa00');g.fillStyle=d;g.fillRect(x-r,y-r,2*r,2*r)}});
 const haze=new T.Group();haze.name='Entry ground smoke';S.add(haze);const wisps=new T.Group();wisps.name='Entry rising wisps';S.add(wisps);
 for(let i=0;i<16;i++){const s=new T.Sprite(new T.SpriteMaterial({map:puff,transparent:true,depthWrite:false}));(i<10?haze:wisps).add(s)}haze.visible=wisps.visible=false;
 const flashTex=tex(64,64,g=>{const c=g.createRadialGradient(32,32,1,32,32,31);c.addColorStop(0,'#ffffffff');c.addColorStop(.22,'#fff5d9de');c.addColorStop(1,'#fff5d900');g.fillStyle=c;g.fillRect(0,0,64,64)});
 const cameras=new T.Group();cameras.name='Paparazzi lights';S.add(cameras);const emitters=[[-4.2,1.65,7.6],[4.3,1.75,8.3],[-3.8,1.8,5.7]].map(([x,y,z])=>{const light=new T.PointLight(0xffeadb,0,8,2);light.position.set(x,y,z);cameras.add(light);const glint=new T.Sprite(new T.SpriteMaterial({map:flashTex,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:0}));glint.position.set(x,y,z);glint.scale.set(.65,.65,1);cameras.add(glint);return {light,glint}});cameras.visible=false;
 const n=390,positions=new Float32Array(n*3),sa=new T.BufferAttribute(positions,3).setUsage(T.DynamicDrawUsage),geo=new T.BufferGeometry();geo.setAttribute('position',sa);
 const snow=new T.Points(geo,new T.PointsMaterial({color:0xe9f3ff,size:.068,transparent:true,depthWrite:false,opacity:.86}));snow.name='Weather snowflakes';snow.frustumCulled=false;S.add(snow);
 const cover=new T.InstancedMesh(new T.CircleGeometry(1,9).rotateX(-Math.PI/2),new T.MeshLambertMaterial({color:0xdbe6e8,transparent:true,opacity:.80,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),65);cover.name='Weather snow cover';const obj=new T.Object3D();for(let i=0;i<65;i++){const side=i%2?-1:1,x=side*(2.75+(i*13%38)*.15),z=-7+(i*17%83)*.26;obj.position.set(x,.015,z);obj.rotation.y=i*.87;obj.scale.set(.13+(i%7)*.11,1,.15+(i%5)*.13);obj.updateMatrix();cover.setMatrixAt(i,obj.matrix)}S.add(cover);snow.visible=cover.visible=false;
 function weatherSync(){const active=picker.value==='snow';snow.visible=cover.visible=active&&mode?.value!=='green';if(!active)return;if(S.fog){S.fog.near=16;S.fog.far=72;S.fog.color.setHex(estateBlue?0x64758e:0xc0cbd1)}snow.material.color.setHex(estateBlue?0xd2e4ff:0xf2f6fc);cover.material.opacity=estateBlue?.67:.80;message.textContent='Snow · '+(estateBlue?'Blue hour':'Golden hour')};picker.addEventListener('change',weatherSync);estateMood.addEventListener('click',weatherSync);mode?.addEventListener('change',weatherSync);
 let smokeAt=-Infinity,flashAt=-Infinity;const now=()=>performance.now()*.001;smokeBtn.addEventListener('click',()=>{smokeAt=now();haze.visible=wisps.visible=true;report.textContent='Entry smoke playing.'});flashBtn.addEventListener('click',()=>{flashAt=now();cameras.visible=true;report.textContent='Paparazzi lights playing.'});
 const started=now(),prior=S.onBeforeRender,mod=(x,m)=>((x%m)+m)%m;S.onBeforeRender=function(renderer,scene,camera,...rest){prior?.call(this,renderer,scene,camera,...rest);const time=now(),t=time-started,u=time-smokeAt,v=time-flashAt,view=camera||C;if(haze.visible&&u>6){haze.visible=wisps.visible=false;report.textContent='Entry smoke complete.'}if(haze.visible){for(const group of [haze,wisps]){const low=group===haze;group.children.forEach((p,i)=>{const age=u-i*.19,a=Math.max(0,age),fade=age<0?0:Math.min(1,a/.55)*Math.max(0,1-a/4.4),side=i%2?-1:1;p.position.set(side*(2.9-a*.42)+Math.sin(i+a)*.25,(low?.2:.51)+a*(low?.09:.49),5+(i%5)*.49+Math.sin(a+i)*.28);p.scale.set(1.25+a*.5,(low?.46:.67)+a*.37,1);p.material.opacity=fade*(low?.43:.27);p.material.color.setHex(estateBlue?0xaebed8:0xe6ded4)})}}
 if(cameras.visible){for(let i=0;i<emitters.length;i++){const age=v-i*1.18,f=age>=0&&age<=.52?Math.sin(Math.PI*age/.52)**2:0;const {light,glint}=emitters[i];light.intensity=f*(estateBlue?20:12);glint.material.opacity=f*.85}if(v>3){cameras.visible=false;report.textContent='Paparazzi lights complete.'}}
 if(!snow.visible)return;for(let i=0;i<n;i++){const o=i*3,x=mod(i*.271+Math.sin(t*.9+i)*.36-view.position.x,28)+view.position.x-14,z=mod(i*1.741-view.position.z,28)+view.position.z-14;positions[o]=x;positions[o+1]=mod(i*.613-t*(.64+i%7*.075),12)+view.position.y-3;positions[o+2]=z}sa.needsUpdate=true;};
})();
// Environment batch 14: fictional cinematic flash, fire, smoke, embers, dust and slow-walk playback.
(()=>{
 const root=new T.Group();root.name='Cinematic backdrop effect';root.position.set(-3.1,0,-2.9);root.visible=false;S.add(root);
 const makePuff=(colors)=>tex(128,128,g=>{for(let i=0;i<21;i++){const a=i*2.39996,r=15+(i%5)*4,x=64+Math.cos(a)*(i%5)*5,y=64+Math.sin(a)*(i%5)*5,d=g.createRadialGradient(x,y,1,x,y,r);for(const [stop,color] of colors)d.addColorStop(stop,color);g.fillStyle=d;g.fillRect(x-r,y-r,r*2,r*2)}});
 const fireMap=makePuff([[0,'#fff2beda'],[.30,'#ffce5c9b'],[.64,'#e763243b'],[1,'#bf421900']]);
 const smokeMap=makePuff([[0,'#9389809a'],[.52,'#6d635b56'],[1,'#544b4500']]);
 const makeLayer=(name,count,map,additive)=>{const g=new T.Group();g.name=name;root.add(g);for(let i=0;i<count;i++){const p=new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthWrite:false,blending:additive?T.AdditiveBlending:T.NormalBlending,opacity:0,toneMapped:false}));if(!additive)p.renderOrder=2;g.add(p)}return g};
 const fire=makeLayer('Cinematic fireball',8,fireMap,true),smoke=makeLayer('Cinematic smoke plume',13,smokeMap,false);
 const rim=new T.RingGeometry(.78,1,36);rim.rotateX(-Math.PI/2);const halo=new T.Mesh(rim,new T.MeshBasicMaterial({color:0xc0a783,transparent:true,opacity:0,side:T.DoubleSide,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}));halo.name='Cinematic dust ring';halo.position.y=.057;root.add(halo);
 const p=new Float32Array(54*3),vel=new Float32Array(p.length);for(let i=0;i<54;i++){const a=i*2.39996,rad=.48+(i%9)*.14;vel.set([Math.cos(a)*rad,.52+(i%13)*.073,Math.sin(a)*rad],i*3)}
 const g=new T.BufferGeometry(),at=new T.BufferAttribute(p,3).setUsage(T.DynamicDrawUsage);g.setAttribute('position',at);const ember=new T.Points(g,new T.PointsMaterial({color:0xffad46,size:.082,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}));ember.name='Cinematic embers';ember.frustumCulled=false;root.add(ember);
 const bounce=new T.PointLight(0xff8d48,0,12,2);bounce.name='Cinematic warm bounce';bounce.position.set(0,1.25,0);root.add(bounce);
 const panel=document.querySelector('#studio-weather section'),controls=document.createElement('div'),look=document.querySelector('#studio-render-preset');controls.id='studio-cinematic-backdrop';controls.style.cssText='margin-top:.55rem;border-top:1px solid #82745d;padding-top:.55rem';controls.innerHTML='<label for="studio-cinematic-speed">Backdrop playback</label><select id="studio-cinematic-speed" style="width:100%;font-size:16px;margin:.3rem 0"><option value="slow">Slow walk</option><option value="normal">Normal</option></select><button type="button">Play cinematic blast</button> <button type="button" disabled>Stop</button><small role="status" aria-live="polite" style="display:block;margin-top:.25rem"></small>';panel.append(controls);
 const [play,stop]=controls.querySelectorAll('button'),speed=controls.querySelector('select'),status=controls.querySelector('[role=status]');const reduced=matchMedia('(prefers-reduced-motion: reduce)');let launch=-Infinity,rate=1;
 function finish(text){root.visible=false;bounce.intensity=0;stop.disabled=true;status.textContent=text}play.addEventListener('click',()=>{if(look?.value==='green'){finish('Switch off Green screen to see the backdrop effect.');return}launch=performance.now()*.001;rate=speed.value==='slow'?.57:1;root.visible=true;stop.disabled=false;status.textContent=speed.value==='slow'?'Slow-walk backdrop playing.':'Cinematic backdrop playing.'});stop.addEventListener('click',()=>finish('Backdrop stopped.'));look?.addEventListener('change',()=>{if(root.visible&&look.value==='green')finish('Backdrop stopped for Green screen.')});
 const clamp=x=>Math.max(0,Math.min(1,x)),prev=S.onBeforeRender;S.onBeforeRender=function(renderer,scene,camera,...rest){prev?.call(this,renderer,scene,camera,...rest);if(!root.visible)return;const t=(performance.now()*.001-launch)*rate;if(t>5.25){finish('Cinematic backdrop complete.');return}
  const night=estateBlue;fire.children.forEach((v,i)=>{const a=i*2.39996,u=clamp((t-i*.03)/.92),decay=clamp(1-u),show=t>=i*.03&&t<1.15;v.position.set(Math.cos(a)*u*.74,.69+u*(.91+i%3*.15),Math.sin(a)*u*.46);v.scale.setScalar(.38+u*(1.51+i%3*.27));v.material.opacity=show?Math.sin(u*Math.PI*.73)*decay*(night?.93:.78):0});
  smoke.children.forEach((v,i)=>{const a=i*2.39996,u=(t-.24-i*.103)/3.7,k=clamp(u);v.position.set(Math.cos(a)*(.32+k*.66)+k*.55,.61+k*(2.70+(i%5)*.25),Math.sin(a)*(.25+k*.43));v.scale.set(1.18+k*1.8,.96+k*1.5,1);v.material.color.setHex(night?0x97a2b9:0xd9ccc0);v.material.opacity=u>0&&u<1?Math.sin(k*Math.PI)*.54:0});
  const d=clamp(t/1.38);halo.scale.setScalar(.30+d*2.63);halo.material.opacity=(1-d)*Math.sin(d*2.86)*.38;const spread=Math.min(t,2.4);for(let i=0;i<p.length;i+=3){p[i]=vel[i]*spread;p[i+1]=Math.max(.06,.55+vel[i+1]*spread-.34*spread*spread);p[i+2]=vel[i+2]*spread}at.needsUpdate=true;ember.material.opacity=clamp(t/.18)*clamp(1-t/2.45)*.72;bounce.intensity=(reduced.matches?0:night?10:6)*Math.sin(clamp(t/.8)*Math.PI)**2;
 };
})();
// Environment batch 15: stars, moon, lunar halo, twilight band, golden sun, and sun glow.
(()=>{
 const sky15=new T.Group();sky15.name='Batch 15 celestial layers';S.add(sky15);
 const night=new T.Group(),day=new T.Group();sky15.add(night,day);
 const pts=[];let seed=456;const random=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
 for(let i=0;i<280;i++){const a=random()*Math.PI*2,y=.19+random()*.80,r=Math.sqrt(1-y*y);pts.push(77*r*Math.cos(a),77*y,77*r*Math.sin(a))}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));const stars=new T.Points(geo,new T.PointsMaterial({color:0xe1edff,size:.13,transparent:true,opacity:.8,fog:false,depthWrite:false}));stars.name='Stars';night.add(stars);
 function layer(group,name,x,y,z,w,h,stops){const map=tex(128,128,g=>{const d=g.createRadialGradient(64,64,0,64,64,64);for(const [f,c] of stops)d.addColorStop(f,c);g.fillStyle=d;g.fillRect(0,0,128,128)});const sprite=new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthWrite:false,fog:false,toneMapped:false}));sprite.name=name;sprite.position.set(x,y,z);sprite.scale.set(w,h,1);group.add(sprite);return sprite}
 const halo=layer(night,'Lunar halo',10,19,-67,13,13,[[0,'#afc9fb70'],[.22,'#9ebdf846'],[1,'#9ebdf800']]);
 const moon=layer(night,'Moon',10,19,-66.8,3.2,3.2,[[0,'#fff5db'],[.79,'#e1eaff'],[.85,'#c9d8f6'],[.86,'#c9d8f600'],[1,'#c9d8f600']]);moon.renderOrder=1;
 layer(night,'Twilight band',0,9,-69,104,10,[[0,'#b2a0bb55'],[.6,'#829cc130'],[1,'#829cc100']]);
 layer(day,'Sun glow',-17,13,-68,23,20,[[0,'#ffd48fa0'],[.24,'#ffc77e65'],[1,'#ffc77e00']]);
 const sunDisk=layer(day,'Golden sun',-17,13,-67.8,4,4,[[0,'#fff8d3'],[.75,'#ffe9af'],[.81,'#ffe9af'],[.85,'#ffe9af00'],[1,'#ffe9af00']]);sunDisk.renderOrder=1;
 const prior=S.onBeforeRender,after=S.onAfterRender;let shown=false;S.onBeforeRender=function(...args){prior?.apply(this,args);const look=document.querySelector('#studio-render-preset')?.value,weather=document.querySelector('#studio-weather-mode')?.value;const custom=document.querySelector('#studio-photo-background button');shown=look!=='green'&&(!custom||custom.disabled)&&(!weather||weather==='clear');sky15.visible=shown;night.visible=estateBlue;day.visible=!estateBlue};S.onAfterRender=function(...args){sky15.visible=false;after?.apply(this,args)};sky15.visible=false;
})();
// Environment batch 16: cirrus, contrails, cloud rim, moonlit haze, entry lanterns, lantern ground glow.
(()=>{
 const sky=new T.Group(),entry=new T.Group();sky.name='Batch 16 sky';entry.name='Batch 16 entrance';S.add(sky,entry);
 function glow(name,x,y,z,w,h,color,opacity,parent){const map=tex(128,128,g=>{const d=g.createRadialGradient(64,64,0,64,64,64);d.addColorStop(0,'#ffffffbb');d.addColorStop(.45,'#ffffff55');d.addColorStop(1,'#ffffff00');g.fillStyle=d;g.fillRect(0,0,128,128)});const a=new T.Sprite(new T.SpriteMaterial({map,color,opacity,transparent:true,depthWrite:false,fog:false,toneMapped:false}));a.name=name;a.position.set(x,y,z);a.scale.set(w,h,1);parent.add(a);return a}
 const cirrus=glow('High cirrus',-14,24,-62,53,2.9,0xffe5cf,.46,sky);cirrus.material.rotation=.13;
 const trail=glow('Distant contrail',16,31,-68,35,.61,0xe6eafa,.43,sky);trail.material.rotation=.28;
 const rim=glow('Cloud edge light',-22,15,-61,39,2.6,0xffb86e,.50,sky);
 const haze=glow('Moonlit haze',17,13,-62,39,4.8,0x93b1df,.47,sky);
 const metal=M(0x454036,.58,.27),lamp=new T.MeshStandardMaterial({color:0xffdbab,emissive:0xffb36a,emissiveIntensity:.30});
 const floorMap=tex(64,64,g=>{const d=g.createRadialGradient(32,32,0,32,32,32);d.addColorStop(0,'#ffc27f9a');d.addColorStop(1,'#ffc27f00');g.fillStyle=d;g.fillRect(0,0,64,64)});const poolMat=new T.MeshBasicMaterial({map:floorMap,transparent:true,depthWrite:false,opacity:.17,blending:T.AdditiveBlending});
 const plane=new T.PlaneGeometry(1.25,1.25).rotateX(-Math.PI/2);const a=()=>document.querySelector('#studio-render-preset')?.value;
 for(const x of [-2.86,2.86]){const lantern=B(x,1.23,14.36,.13,.29,.14,lamp,entry);lantern.name='Gate lantern';B(x,1.40,14.36,.19,.06,.18,metal,entry);B(x,1.065,14.36,.19,.055,.19,metal,entry);const pool=mesh(plane,x,.043,14.03,1,1,1,poolMat,entry);pool.name='Gate light pool'}
 const sync=()=>{lamp.emissiveIntensity=estateBlue?1.5:.30;poolMat.opacity=estateBlue?.61:.17};estateMood.addEventListener('click',sync);sync();
 const start=performance.now(),pre=S.onBeforeRender,post=S.onAfterRender;S.onBeforeRender=function(...args){pre?.apply(this,args);const weather=document.querySelector('#studio-weather-mode')?.value,photo=document.querySelector('#studio-photo-background button'),green=a()==='green',t=(performance.now()-start)*.001;entry.visible=!green;sky.visible=!green&&(!photo||photo.disabled)&&(!weather||weather==='clear');rim.visible=!estateBlue;trail.visible=!estateBlue;haze.visible=estateBlue;cirrus.material.color.setHex(estateBlue?0x7689a6:0xffe5cf);cirrus.position.x=-14+Math.sin(t*.045)*4;trail.position.x=16+Math.sin(t*.025)*3};S.onAfterRender=function(...args){sky.visible=false;post?.apply(this,args)};sky.visible=false;
})();
// Environment batch 17: entrance carpet, runner trim, stanchions, velvet ropes, animated pennants, and step lights.
(()=>{const g=new T.Group();g.name='Batch 17 arrival';S.add(g);const add=(x,y,z,w,h,d,m)=>B(x,y,z,w,h,d,m,g);const cloth=M(0x6f202b,.97),gold17=M(0xb9975c,.43,.38),red=M(0x792736,.95);add(0,.051,-1,1.42,.012,7.4,cloth).name='Arrival carpet';const flags=[];const lamp=new T.MeshStandardMaterial({color:0xffd7a4,emissive:0xffab52,emissiveIntensity:.22});for(const n of [-1,1]){add(n*.65,.059,-1,.035,.006,7.35,gold17).name='Runner trim';for(const z of [-3.8,-1.7,.4,2.5]){mesh(tire,n*1.12,.08,z,.13,.11,.13,gold17,g).name='Stanchion';mesh(tire,n*1.12,.42,z,.033,.7,.033,gold17,g);E(n*1.12,.79,z,.065,.065,.065,gold17,g)}for(const z of [-2.75,-.65,1.45]){const x=n*1.12,curve=new T.QuadraticBezierCurve3(new T.Vector3(x,.71,z-1.05),new T.Vector3(x,.40,z),new T.Vector3(x,.71,z+1.05));mesh(new T.TubeGeometry(curve,12,.026,5,false),0,0,0,1,1,1,red,g).name='Velvet rope'}const x=3.04*n;add(x,1.43,3.45,.045,2.84,.045,gold17);const flag=mesh(new T.PlaneGeometry(.60,.96,8,2),new T.MeshStandardMaterial({color:0x922c3f,side:T.DoubleSide,roughness:1}),x+n*.30,2.18,3.45,1,1,1,g);flag.name='Arrival pennant';flags.push(flag);for(const z of [-5.31,-5.62])add(n*1.9,.13,z,.17,.037,.037,lamp).name='Step light'}const prev=S.onBeforeRender;S.onBeforeRender=function(...args){prev?.apply(this,args);g.visible=document.querySelector('#studio-render-preset')?.value!=='green';lamp.emissiveIntensity=estateBlue?1.5:.22;if(!g.visible)return;const t=performance.now()*.002;for(const f of flags){const p=f.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),a=f.position.x>0?x+.3:.3-x;p.setZ(i,Math.sin(t+4*a)*a*.19)}p.needsUpdate=true}}})();
// Environment batch 18: facade PBR, glazing, procedural HDR sky, distant architecture, soft shadows, ACES grading.
(()=>{
 const size=256;let seed=618;const rand18=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
 const diffuse=tex(size,size,g=>{g.fillStyle='#71685b';g.fillRect(0,0,size,size);for(let y=0;y<8;y++)for(let x=-1;x<5;x++){const t=144+Math.floor(rand18()*32);g.fillStyle='rgb('+(t+19)+','+(t+11)+','+t+')';g.fillRect(x*64+y%2*32+1,y*32+1,62,30)}for(let i=0;i<6500;i++){g.fillStyle=i%2?'#ffffff17':'#342b211b';g.fillRect(rand18()*256,rand18()*256,1+rand18()*3,1)}});
 const rough=tex(size,size,g=>{g.fillStyle='#bbbbbb';g.fillRect(0,0,size,size);for(let i=0;i<4200;i++){g.fillStyle=i%2?'#eeeeee39':'#90909033';g.fillRect(rand18()*256,rand18()*256,3,2)}});rough.colorSpace=T.NoColorSpace;masonry.map=diffuse;masonry.roughnessMap=rough;masonry.roughness=.99;masonry.needsUpdate=true;
 const panes=S.children.filter(o=>o.isMesh&&Math.abs(o.position.z+8.29)<.03&&o.scale.y>1.5);const glass18=new T.MeshPhysicalMaterial({color:0x364752,metalness:.26,roughness:.25,clearcoat:.87,clearcoatRoughness:.14,emissive:0xc88e52,emissiveIntensity:.09});for(const o of panes)o.material=glass18;
 const hdr=(night)=>{const w=256,h=128,data=new Uint16Array(w*h*4),half=T.DataUtils.toHalfFloat;for(let j=0;j<h;j++){const latitude=(j+.5)/h*Math.PI,alt=Math.cos(latitude),horizon=Math.exp(-Math.abs(alt)*5);for(let i=0;i<w;i++){const longitude=(i+.5)/w*2*Math.PI,p=(j*w+i)*4;const angle=Math.sin(latitude)*Math.sin(1.28)*Math.cos(longitude-4.2)+alt*Math.cos(1.28);const sunGlow=night?0:5.4*Math.exp(-Math.max(0,1-angle)*420);const haze=(.03+.025*Math.sin(i*.103+Math.sin(j*.29)*2))*horizon;const base=night?[.036+horizon*.074,.069+horizon*.089,.145+horizon*.10]:[.20+.32*horizon,.36+.14*horizon,.56-.18*horizon];for(let k=0;k<3;k++)data[p+k]=half(base[k]+haze+sunGlow*[1,.63,.32][k]);data[p+3]=half(1)}}const map=new T.DataTexture(data,w,h,T.RGBAFormat,T.HalfFloatType);map.mapping=T.EquirectangularReflectionMapping;map.colorSpace=T.LinearSRGBColorSpace;map.minFilter=map.magFilter=T.LinearFilter;map.needsUpdate=true;return map};
 const day18=hdr(false),night18=hdr(true),buildings=S.children.filter(o=>o.material===city&&o.isMesh),grid=tex(64,128,g=>{g.fillStyle='#727f83';g.fillRect(0,0,64,128);for(let y=5;y<126;y+=12)for(let x=5;x<62;x+=12){g.fillStyle=(x+y)%5===0?'#a4aaa6':'#43515b';g.fillRect(x,y,6,7);g.fillStyle='#a6a8a0';g.fillRect(x,y+7,6,1)}});const skyline18=M(0xffffff,.86,.09,grid);for(const o of buildings)o.material=skyline18;
 sun.shadow.radius=2.4;sun.shadow.mapSize.set(768,768);sun.shadow.normalBias=.034;R.shadowMap.type=T.PCFShadowMap;R.shadowMap.needsUpdate=true;
 const sync=()=>{S.environment=estateBlue?night18:day18;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=estateBlue?1.08:.97;glass18.emissiveIntensity=estateBlue?.48:.09;const restore=document.querySelector('#studio-photo-background button');if(!restore||restore.disabled)S.background=S.environment};estateMood.addEventListener('click',sync);sync();
 const clear=document.querySelector('#studio-photo-background button');clear?.addEventListener('click',sync);
})();

// Environment batch 19: facade depth and photographic skies.
(()=>{
 const root=new T.Group();root.name='Batch 19 facade';S.add(root);
 const cut=M(0xb6a78d,.9), coping=M(0x817466,.92), bronze=M(0x514337,.62,.22), jamb=M(0x8b7964,.95), steel=M(0x505761,.78,.16);
 const b=(name,x,y,z,w,h,d,m)=>{const o=B(x,y,z,w,h,d,m,root);o.name=name;return o};
 // Projecting base course and belt course separate the two stories.
 for(const x of [-8.1,8.1])for(const [y,h,d] of [[.26,.34,.26],[2.52,.15,.20]])b('Facade stone course',x,y,-8.40,7.75,h,d,cut);
 // Parapet overhang and drip edge cast a narrow shadow on the wings.
 for(const x of [-8.1,8.1])for(const [y,h,d] of [[5.025,.14,.40],[5.135,.08,.54]])b('Parapet coping',x,y,-8.55,7.89,h,d,coping);
 // Offset window surrounds with projected sills create actual reveal depth.
 for(const x of [-10,-8,-6,6,8,10])for(const y of [1.25,3.65]){
  b('Stone lintel',x,y+.957,-8.19,1.65,.112,.23,cut);b('Drip sill',x,y-.964,-8.13,1.66,.10,.38,cut);
  for(const n of [-1,1])b('Window jamb',x+n*.755,y,-8.23,.083,1.8,.21,jamb);
 }
 // Portico's fascia and bronze door frame are separate from the flat sign wall.
 b('Portico fascia',0,2.66,-5.16,8.75,.135,.21,cut);
 for(const n of [-1,1])b('Bronze portal jamb',n*1.095,1.12,-7.79,.07,2.24,.12,bronze);
 b('Bronze portal head',0,2.255,-7.79,2.26,.10,.13,bronze);
 // Introduce roof setbacks and mechanical crowns to the original distant blocks.
 const towers=S.children.filter(o=>o.isMesh&&o.position.z<=-31&&o.position.z>=-33&&o.scale.z===2.5);
 for(let i=0;i<towers.length;i+=2){const t=towers[i],x=t.position.x,z=t.position.z,y=t.position.y+t.scale.y/2;
  b('Skyline setback',x+.16,y+.20,z,1.64,.44,1.98,steel);if(i%4===0)b('Skyline mechanical crown',x+.36,y+.56,z,.76,.34,1.23,steel);
 }
 // Poly Haven CC0 captures; original procedural sky remains an offline fallback.
 const ids=['qwantani_sunset_puresky','qwantani_dusk_1_puresky'], maps=[null,null], pending=[false,false];
 const canShow=()=>{const look=document.querySelector('#studio-render-preset')?.value, weather=document.querySelector('#studio-weather-mode')?.value, photo=document.querySelector('#studio-photo-background button');return (!look||look==='estate')&&(!weather||weather==='clear')&&(!photo||photo.disabled)};
 let loader;const prepare=(i)=>{if(pending[i]||maps[i])return;pending[i]=true;
  loader??=import('https://esm.sh/three@0.160.0/examples/jsm/loaders/RGBELoader.js?bundle').then(({RGBELoader})=>new RGBELoader());
  const id=ids[i];loader.then(l=>l.loadAsync('https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/'+id+'_1k.hdr')).then(map=>{
   map.mapping=T.EquirectangularReflectionMapping;map.name=id;maps[i]=map;
  }).catch(()=>{});
 };
 const pre=S.onBeforeRender;S.onBeforeRender=function(...args){pre?.apply(this,args);
  root.visible=document.querySelector('#studio-render-preset')?.value!=='green';
  const i=estateBlue?1:0;if(canShow()){prepare(i);if(maps[i]){S.background=maps[i];S.environment=maps[i]}}
 };
})();

// Environment batch 20: architectural massing, garden detail and HDR balance.
(()=>{
 const root=new T.Group();root.name='Batch 20 realism';S.add(root);
 const limestone=M(0xb6aa93,.93), dark=M(0x75695b,.9), soil=M(0x463a2c,.98), bark=M(0x675841,.98);
 const b=(n,x,y,z,w,h,d,m)=>{const o=B(x,y,z,w,h,d,m,root);o.name=n;return o};
 // Corner piers wrap around the wing ends rather than reading as painted stripes.
 for(const s of [-1,1]){
  b('Masonry corner pier',s*11.83,2.4,-8.41,.43,4.8,.28,limestone);
  for(const y of [.18,2.55,4.78])b('Pier stone block',s*11.83,y,-8.37,.64,.19,.39,dark);
 }
 // Stepped roof volumes break the straight silhouette without obscuring the sign.
 for(const s of [-1,1]){
  b('Setback wing roof',s*8,5.18,-11.07,7.47,.32,4.5,dark);
  b('Raised roof lantern plinth',s*8.8,5.45,-11.9,2.1,.24,1.56,limestone);
 }
 // Uneven stone path with narrow joints on either side of the main approach.
 for(const s of [-1,1])for(let j=0;j<9;j++){
  const x=s*(4.45+.24*Math.sin(j*.6)),z=1.2+j*.56;
  const p=b('Garden stepping stone',x,.008,z,.65+(j%3)*.06,.06,.43,j%3?limestone:dark);p.rotation.y=Math.sin(j*2)*.11;
 }
 // A neem-inspired branching trunk and airy, broken crown near the garden walk.
 const stem=new T.CylinderGeometry(.72,1,1,7),leafGeo=new T.IcosahedronGeometry(1,1),greens=[M(0x52643e,.98),M(0x657950,.96),M(0x435436,.98)];
 const branch=(a,b,r)=>{const A=new T.Vector3(...a),D=new T.Vector3(...b).sub(A),o=new T.Mesh(stem,bark);o.position.copy(A).addScaledVector(D,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),D.clone().normalize());o.scale.set(r,D.length(),r);root.add(o);o.name='Neem branch'};
 for(const s of [-1,1]){
  const x=s*7.2,z=2.5;branch([x,0,z],[x+s*.12,2.25,z+.08],.16);
  for(let j=0;j<5;j++){const a=j*2.4,dx=Math.cos(a),dz=Math.sin(a),y=2.58+(j%3)*.25;branch([x,1.22+j*.15,z],[x+dx*.86,y,z+dz*.78],.066);
   for(let k=0;k<3;k++){const f=mesh(leafGeo,x+dx*(.54+k*.37),y+k*.12,z+dz*(.54+k*.35),.63,.42,.54,greens[(j+k)%3],root);f.name='Neem foliage';f.castShadow=false;}}
 }
 // Layered planting beds: darker soil, low foliage, then taller offset clumps.
 for(const s of [-1,1]){
  b('Garden bed soil',s*5.85,.035,4.35,1.25,.07,2.5,soil);
  for(let j=0;j<8;j++){const o=mesh(leafGeo,s*(5.59+(j%2)*.47),.19+(j%3)*.09,3.35+j*.28,.28,.29+(j%3)*.07,.27,greens[j%3],root);o.name='Understory planting';o.castShadow=false;}
 }
 // Balance the photographic plate separately from fill and reflections.
 const pre=S.onBeforeRender;S.onBeforeRender=function(...args){pre?.apply(this,args);root.visible=document.querySelector('#studio-render-preset')?.value!=='green';const photoHDR=S.background?.name?.startsWith('qwantani_');S.backgroundIntensity=photoHDR?(estateBlue?.82:.94):1;if(photoHDR)R.toneMappingExposure=estateBlue?1.02:.94};
})();

// Environment batch 21: fine architectural detail and optical balance.
(()=>{
 const root=new T.Group();root.name='Batch 21 architectural details';S.add(root);
 const stone=M(0xb7a78e,.91), iron=M(0x36332d,.54,.45), bronze=M(0x745736,.46,.55), oak=M(0x5d3926,.87);
 const batches=new Map();const put=(name,mat,x,y,z,w,h,d,rz=0)=>{if(!batches.has(name))batches.set(name,{mat,poses:[]});batches.get(name).poses.push([x,y,z,w,h,d,rz])};
 // Ashlar pilasters give the facade wings a measurable depth and rhythm.
 for(const x of [-11,-9,-7,7,9,11])for(let j=0;j<7;j++)put('Ashlar pilasters',stone,x,.54+j*.613,-8.46,.18,.602,.18);
 // Raised oak panels frame the existing foyer view rather than blocking it.
 for(const n of [-1,1])for(const y of [.39,.88,1.37,1.86])put('Oak portal panels',oak,n*1.19,y,-7.70,.145,.40,.075);
 // Flat-bar lattice behind the existing balcony balusters.
 for(let i=-9;i<=9;i++)for(const a of [-.63,.63])put('Balcony iron lattice',iron,i*.43,3.10,-5.22,.022,.38,.026,a);
 // Stair/terrace guard returns with separate posts and top rails.
 for(const n of [-1,1]){for(const z of [-5.7,-6.65,-7.62])put('Terrace guard returns',bronze,n*4.29,3.13,z,.054,.69,.054);put('Terrace guard returns',bronze,n*4.29,3.45,-6.65,.075,.05,1.99)}
 // Short wedge-like joints along the outer fountain coping catch grazing light.
 for(let j=0;j<24;j++){const a=j*Math.PI/12;put('Fountain coping joints',stone,10+2.25*Math.cos(a),.156,9+2.25*Math.sin(a),.10,.045,.115)}
 const pose=new T.Object3D();for(const [name,{mat,poses}] of batches){const o=new T.InstancedMesh(box,mat,poses.length);o.name=name;o.receiveShadow=true;poses.forEach(([x,y,z,w,h,d,r],i)=>{pose.position.set(x,y,z);pose.scale.set(w,h,d);pose.rotation.z=r;pose.updateMatrix();o.setMatrixAt(i,pose.matrix)});o.computeBoundingSphere();root.add(o)}
 // Photograph alignment is background-only; preserve reflection orientation and other sky presets.
 const previous=S.onBeforeRender;S.onBeforeRender=function(...args){previous?.apply(this,args);root.visible=document.querySelector('#studio-render-preset')?.value!=='green';const hdr=S.background?.name?.startsWith('qwantani_');S.backgroundBlurriness=hdr?(estateBlue?.021:.012):0};
})();

// Environment batch 22: entrance stonework, garden boundaries and HDR detail.
(()=>{
 const root=new T.Group();root.name='Batch 22 estate details';S.add(root);
 const pale=M(0xc0b19a,.91), basalt=M(0x70695d,.94), gravel=M(0x827767,.97), brass=M(0x80643d,.52,.48);
 const add=(name,material,rows)=>{const m=new T.InstancedMesh(box,material,rows.length),p=new T.Object3D();m.name=name;m.receiveShadow=true;rows.forEach(([x,y,z,w,h,d,turn=0],i)=>{p.position.set(x,y,z);p.scale.set(w,h,d);p.rotation.y=turn;p.updateMatrix();m.setMatrixAt(i,p.matrix)});m.computeBoundingSphere();root.add(m)};
 // Three separate stone profiles under each veranda column.
 add('Veranda plinth profiles',pale,[-4,-2.7,2.7,4].flatMap(x=>[[x,.045,-5.6,.59,.08,.59],[x,.154,-5.6,.51,.045,.51],[x,2.58,-5.6,.43,.065,.43]]));
 // Metal drip flashing accents roof edges without flattening the silhouette.
 add('Roof drip flashing',basalt,[-8,8].flatMap(x=>[[x,5.31,-8.81,7.42,.047,.13],[x,5.31,-13.29,7.42,.047,.13]]));
 // A recessed brass kick strip and paired pull handles beside the foyer.
 add('Foyer brasswork',brass,[-1,1].flatMap(n=>[[n*.97,.44,-7.78,.10,.26,.065],[n*1.07,.13,-7.74,.19,.035,.10]]));
 // Low staggered edging keeps the garden bed distinct from the grass.
 add('Garden stone edging',pale,[-1,1].flatMap(n=>Array.from({length:8},(_,i)=>[n*6.48,.077,3.24+i*.32,.13,.145,.298,(i%3-1)*.042])));
 // Permeable gravel shoulders beside each stepping-stone path.
 add('Gravel shoulders',gravel,[-1,1].flatMap(n=>Array.from({length:9},(_,i)=>[n*(4.85+.24*Math.sin(i*.6)),.021,1.2+i*.56,.13,.028,.53,(i%3-1)*.075])));
 // Keep the nighttime plate a touch softer than sunset; only affect the HDR backgrounds.
 const pre=S.onBeforeRender;S.onBeforeRender=function(...args){pre?.apply(this,args);root.visible=document.querySelector('#studio-render-preset')?.value!=='green';if(S.background?.name?.startsWith('qwantani_')){S.backgroundIntensity=estateBlue?.79:.91;S.backgroundBlurriness=estateBlue?.024:.010}};
})();

// Environment batch 23: material transitions and working courtyard details.
(()=>{
 const root=new T.Group();root.name='Batch 23 courtyard details';S.add(root);
 const pale=M(0xa89980,.93),dark=M(0x4b463c,.83,.17),wood23=M(0x654739,.84),copper=M(0x746653,.65,.37),plant=M(0x5a6842,.96);
 const batch=(name,geo,mat,rows)=>{const im=new T.InstancedMesh(geo,mat,rows.length),o=new T.Object3D();im.name=name;im.receiveShadow=true;rows.forEach(([x,y,z,a,b,c,turn=0],i)=>{o.position.set(x,y,z);o.scale.set(a,b,c);o.rotation.y=turn;o.updateMatrix();im.setMatrixAt(i,o.matrix)});im.computeBoundingSphere();root.add(im)};
 // Projecting lower masonry dressed with contrasting mortar at the side walls.
 batch('Wing foundation blocks',box,pale,[-1,1].flatMap(n=>Array.from({length:13},(_,j)=>[n*12.04,.23,-8.77-j*.503,.11,.30,.492])));
 // Copper downpipes at the inner and outer facade returns; brackets anchor them.
 batch('Copper rain leaders',tire,copper,[-11.49,-4.58,4.58,11.49].flatMap(x=>[[x,2.68,-8.24,.042,4.45,.042],[x,.48,-8.21,.058,.10,.058],[x,2.47,-8.24,.059,.06,.059],[x,4.44,-8.24,.059,.06,.059]]));
 // Garden bench sits off the walk, with individual timber slats and iron feet.
 const seats=[[-5.7,6.4],[6.2,7.6]];
 batch('Bench timber slats',box,wood23,seats.flatMap(([x,z])=>Array.from({length:4},(_,j)=>[x,.43,z+(j-1.5)*.093,1.22,.049,.079])));
 batch('Bench iron feet',box,dark,seats.flatMap(([x,z])=>[-.47,.47].map(dx=>[x+dx,.21,z,.075,.43,.32])));
 // Moss tucked into the inner corners where stone stays damp.
 batch('Fountain moss tufts',sph,plant,Array.from({length:12},(_,i)=>{const a=i*.524;return [10+1.96*Math.cos(a),.197,9+1.96*Math.sin(a),.068,.023,.052]}));
 // Cast-metal drain channel beside the outer garden path, away from travel lane.
 batch('Garden drainage grates',box,dark,[-1,1].flatMap(n=>Array.from({length:9},(_,j)=>[n*5.04,.048,2.65+j*.055,.205,.022,.031])));
 const prior=S.onBeforeRender;S.onBeforeRender=function(...args){prior?.apply(this,args);root.visible=document.querySelector('#studio-render-preset')?.value!=='green';if(S.background?.name?.startsWith('qwantani_')){S.backgroundIntensity=estateBlue?.80:.92;S.backgroundBlurriness=estateBlue?.021:.008}};
})();

// Environment batch 24: entrance masonry and grounds finishing.
(()=>{
 const root=new T.Group();root.name='Batch 24 finishes';S.add(root);
 const stone=M(0xb8a890,.93), iron=M(0x47443b,.8,.25), terracotta=M(0x97684d,.91), green=M(0x546542,.97);
 const add=(name,geo,mat,rows)=>{const m=new T.InstancedMesh(geo,mat,rows.length),o=new T.Object3D();m.name=name;m.receiveShadow=true;for(let i=0;i<rows.length;i++){const [x,y,z,w,h,d]=rows[i];o.position.set(x,y,z);o.scale.set(w,h,d);o.updateMatrix();m.setMatrixAt(i,o.matrix)}m.computeBoundingSphere();root.add(m)};
 add('Portico stone corbels',box,stone,[-4,-2.7,2.7,4].flatMap(x=>[[x,2.61,-5.52,.55,.09,.41],[x,2.69,-5.44,.65,.075,.52]]));
 add('Roof ridge caps',box,stone,[-1,1].flatMap(n=>Array.from({length:8},(_,i)=>[n*(4.7+i*.91),5.38,-10.04,.89,.08,.31])));
 add('Wing ventilation louvers',box,iron,[-1,1].flatMap(n=>Array.from({length:5},(_,i)=>[n*10.9,4.59+i*.041,-8.43,.44,.026,.095])));
 add('Fountain terrace coping',box,stone,Array.from({length:8},(_,i)=>[7.5+i*.53,.058,11.67,.51,.102,.19]));
 const positions=[[-4.95,-4.95],[4.95,-4.95]];
 add('Terracotta entrance planters',tire,terracotta,positions.map(([x,z])=>[x,.21,z,.25,.41,.25]));
 add('Planter foliage',sph,green,positions.flatMap(([x,z])=>[[x,.52,z,.22,.24,.22],[x-.11,.48,z+.05,.14,.15,.13],[x+.11,.49,z-.04,.14,.17,.12]]));
 const pre=S.onBeforeRender;S.onBeforeRender=function(...args){pre?.apply(this,args);root.visible=document.querySelector('#studio-render-preset')?.value!=='green';if(S.background?.name?.startsWith('qwantani_'))S.backgroundBlurriness=estateBlue?.018:.007};
})();

// Environment batch 25: facade depth and courtyard materials.
(()=>{
 const root=new T.Group();root.name='Batch 25 details';S.add(root);
 const ash=M(0xa99a81,.91), iron=M(0x413932,.73,.26), brass=M(0x796640,.55,.44), mulch=M(0x594736,.96), plant=M(0x50613e,.98);
 function instances(name,geo,mat,rows){const m=new T.InstancedMesh(geo,mat,rows.length),o=new T.Object3D();m.name=name;m.receiveShadow=true;rows.forEach(([x,y,z,w,h,d],i)=>{o.position.set(x,y,z);o.scale.set(w,h,d);o.updateMatrix();m.setMatrixAt(i,o.matrix)});m.computeBoundingSphere();root.add(m)}
 // Projected slate window heads sit above the existing stone lintels.
 instances('Slate drip hoods',box,iron,[-10,-8,-6,6,8,10].flatMap(x=>[1.25,3.65].map(y=>[x,y+1.045,-8.14,1.57,.046,.27])));
 // Carefully recessed entrance-base thresholds separate masonry and oak.
 instances('Split stone threshold',box,ash,Array.from({length:5},(_,i)=>[(i-2)*.41,.051,-7.46,.398,.10,.37]));
 // Warm, weathered bronze kickplates on the courtyard-side columns.
 instances('Bronze column guards',box,brass,[-4,-2.7,2.7,4].map(x=>[x,.213,-5.48,.095,.24,.029]));
 // Mulch rings ground the two existing neem trees.
 instances('Neem mulch rings',tire,mulch,[-7.2,7.2].map(x=>[x,.013,2.5,.72,.048,.72]));
 // Low ornamental groundcover breaks up the circular borders.
 instances('Border groundcover',sph,plant,[-7.2,7.2].flatMap(x=>Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return [x+.63*Math.cos(a),.10,2.5+.63*Math.sin(a),.12,.085,.10]})));
 // Apply the HDR exposure adjustment only to the photographic Sky preset.
 const pre=S.onBeforeRender;S.onBeforeRender=function(...args){pre?.apply(this,args);root.visible=document.querySelector('#studio-render-preset')?.value!=='green';if(S.background?.name?.startsWith('qwantani_'))S.backgroundIntensity=estateBlue?.81:.93};
})();

// Environment batch 26: masonry joints, garden utility and night accents.
(()=>{
 const root=new T.Group();root.name='Batch 26 grounds';S.add(root);
 const stone=M(0x9d8d75,.93), grit=M(0x7a7164,.98), iron=M(0x504c42,.79,.24), green=M(0x52663e,.97);
 const lamp=new T.MeshStandardMaterial({color:0xd6c09a,emissive:0xd59855,emissiveIntensity:.12,roughness:.71});
 function group(name,geo,mat,rows){const o=new T.InstancedMesh(geo,mat,rows.length),p=new T.Object3D();o.name=name;o.receiveShadow=true;rows.forEach(([x,y,z,w,h,d],i)=>{p.position.set(x,y,z);p.scale.set(w,h,d);p.updateMatrix();o.setMatrixAt(i,p.matrix)});o.computeBoundingSphere();root.add(o)}
 // Vertical expansion joints are picked out on the front belt course.
 group('Facade expansion joints',box,grit,[-1,1].flatMap(n=>Array.from({length:8},(_,i)=>[n*(4.64+i*.96),2.53,-8.294,.014,.127,.018])));
 // Offset threshold treads provide a second stone layer beside the entrance.
 group('Portico side treads',box,stone,[-1,1].flatMap(n=>[[n*2.69,.048,-5.22,.83,.09,.34],[n*2.69,.027,-4.98,.93,.045,.18]]));
 // Flush inspection covers sit beside the driveway rather than across it.
 group('Courtyard service covers',box,iron,[[-3.18,.039,.94,.36,.025,.43],[3.17,.039,5.39,.36,.025,.43]]);
 // Rough stone blocks break up the long return at the fountain terrace.
 group('Fountain terrace quoins',box,stone,[7.44,11.34].flatMap(x=>[[x,.043,11.73,.23,.075,.25],[x,.107,11.73,.19,.06,.21]]));
 // Broken foliage groups soften the garden edge while keeping the path clear.
 group('Garden border sedges',sph,green,[-1,1].flatMap(n=>Array.from({length:8},(_,i)=>[n*(6.72+.09*Math.sin(i*2)),.12,3.12+i*.36,.093,.16+(i%3)*.035,.081])));
 // Low warm marker lenses near the path do not add dynamic lights.
 group('Warm garden marker lenses',box,lamp,[-1,1].flatMap(n=>[2.4,4.5,6.2].map(z=>[n*4.04,.126,z,.108,.063,.088])));
 const prior=S.onBeforeRender;S.onBeforeRender=function(...args){prior?.apply(this,args);root.visible=document.querySelector('#studio-render-preset')?.value!=='green';lamp.emissiveIntensity=estateBlue?.96:.12};
})();

// Environment batch 27: service court and facade finishing details.
(()=>{
 const root=new T.Group();root.name='Batch 27 finishes';S.add(root);
 const stone=M(0xa99b83,.94), slate=M(0x626166,.91), metal=M(0x6c604f,.64,.35), leaf27=M(0x69794b,.96);
 function meshRows(name,geo,mat,rows){const m=new T.InstancedMesh(geo,mat,rows.length),p=new T.Object3D();m.name=name;m.receiveShadow=true;rows.forEach(([x,y,z,w,h,d,ry=0],i)=>{p.position.set(x,y,z);p.scale.set(w,h,d);p.rotation.y=ry;p.updateMatrix();m.setMatrixAt(i,p.matrix)});m.computeBoundingSphere();root.add(m)}
 // Projected side wall drip edges turn the front facade detail around the corners.
 meshRows('Side wall stringcourses',box,stone,[-1,1].flatMap(n=>[2.49,4.72].map(y=>[n*12.03,y,-11.5,.17,.12,5.72])));
 // Dark slate joints at the immediate entrance add breakup without changing the path.
 meshRows('Entrance slate bands',box,slate,[-1,1].map(n=>[n*1.15,.052,-6.85,.034,.022,1.22]));
 // Raised bronze glass stops are visible near the edges of the door side panels.
 meshRows('Door glazing stops',box,metal,[-1,1].flatMap(n=>[.49,1.14,1.79].map(y=>[n*1.23,y,-7.66,.047,.065,.042])));
 // Individual slate setts form a small maintenance strip behind the fountain.
 meshRows('Fountain service setts',box,slate,Array.from({length:12},(_,i)=>[8.36+i%6*.59,.027,12.06+Math.floor(i/6)*.37,.565,.052,.346,(i%3-1)*.015]));
 // Dry river stones sit just outside the existing terracotta planters.
 meshRows('Planter river stones',sph,stone,[-1,1].flatMap(n=>Array.from({length:7},(_,i)=>{const a=i*.898;return [n*4.95+.31*Math.cos(a),.045,-4.95+.31*Math.sin(a),.069+(i%3)*.014,.045,.055]})));
 // Low sedum cushions soften the ends of the two rows of garden stepping stones.
 meshRows('Sedum path cushions',sph,leaf27,[-1,1].flatMap(n=>Array.from({length:6},(_,i)=>[n*(4.5+(i%3)*.17),.10,5.96+Math.floor(i/3)*.19,.13,.11+(i%3)*.024,.10])));
 const pre=S.onBeforeRender;S.onBeforeRender=function(...args){pre?.apply(this,args);root.visible=document.querySelector('#studio-render-preset')?.value!=='green'};
})();

// Environment batch 28: joinery and landscaped approach details.
(()=>{
 const root=new T.Group();root.name='Batch 28 approach';S.add(root);
 const stone=M(0xac9c83,.94), iron=M(0x49433b,.7,.25), clay=M(0x785641,.96), green=M(0x587043,.97), bronze=M(0x8f7651,.53,.42);
 function add(name,geo,mat,rows){const im=new T.InstancedMesh(geo,mat,rows.length),p=new T.Object3D();im.name=name;im.receiveShadow=true;rows.forEach(([x,y,z,w,h,d],i)=>{p.position.set(x,y,z);p.scale.set(w,h,d);p.updateMatrix();im.setMatrixAt(i,p.matrix)});im.computeBoundingSphere();root.add(im)};
 add('Masonry lintel end blocks',box,stone,[-10,-8,-6,6,8,10].flatMap(x=>[-1,1].map(n=>[x+n*.81,4.64,-8.22,.16,.15,.18])));
 add('Roof flashing seams',box,iron,[-1,1].flatMap(n=>Array.from({length:7},(_,i)=>[n*(4.92+i*.98),5.36,-8.78,.025,.037,.18])));
 add('Foyer pull handle mounts',box,bronze,[-1,1].flatMap(n=>[.91,1.19].map(y=>[n*1.09,y,-7.675,.072,.06,.042])));
 add('Terracotta gravel pockets',box,clay,[-1,1].flatMap(n=>Array.from({length:5},(_,i)=>[n*5.88,.077,3.70+i*.29,.25,.046,.26])));
 add('Path kerb return stones',box,stone,[-1,1].flatMap(n=>Array.from({length:5},(_,i)=>[n*(4.28+i*.18),.06,6.18,.171,.119,.17])));
 add('Garden thyme cushions',sph,green,[-1,1].flatMap(n=>Array.from({length:8},(_,i)=>[n*(5.03+(i%3)*.13),.095,6.37+Math.floor(i/3)*.17,.10,.10+(i%2)*.023,.11])));
 const pre=S.onBeforeRender;S.onBeforeRender=function(...args){pre?.apply(this,args);root.visible=document.querySelector('#studio-render-preset')?.value!=='green'};
})();

// Environment batch 29: tactile facade and garden accents.
(()=>{
 const root=new T.Group();root.name='Batch 29 estate accents';S.add(root);
 const ash=M(0xa99a83,.95), mortar=M(0x685d53,.91), copper=M(0x735c46,.66,.34), leaf29=M(0x68734b,.98), pebble=M(0x8a8171,.96);
 function add(name,geo,mat,rows){const m=new T.InstancedMesh(geo,mat,rows.length),p=new T.Object3D();m.name=name;m.receiveShadow=true;rows.forEach(([x,y,z,w,h,d],i)=>{p.position.set(x,y,z);p.scale.set(w,h,d);p.updateMatrix();m.setMatrixAt(i,p.matrix)});m.computeBoundingSphere();root.add(m)};
 add('Masonry corner returns',box,ash,[-1,1].flatMap(n=>Array.from({length:7},(_,j)=>[n*11.96,.45+j*.61,-8.30,.31,.13,.15])));
 add('Recessed facade joints',box,mortar,[-1,1].flatMap(n=>Array.from({length:8},(_,j)=>[n*(4.74+j*.96),.27,-8.257,.022,.29,.027])));
 add('Copper doorway fasteners',tire,copper,[-1,1].flatMap(n=>[.38,.72,1.38,1.75].map(y=>[n*1.14,y,-7.642,.028,.036,.028])));
 add('Fountain inspection strips',box,ash,Array.from({length:9},(_,j)=>[8.12+j*.44,.048,12.59,.422,.074,.19]));
 add('Pebble edging clusters',sph,pebble,[-1,1].flatMap(n=>Array.from({length:12},(_,j)=>[n*(6.78+.09*Math.sin(j)),.036,3.12+j*.25,.069,.047,.062])));
 add('Garden bed foliage layers',sph,leaf29,[-1,1].flatMap(n=>Array.from({length:10},(_,j)=>[n*(5.96+(j%3)*.13),.13+(j%4)*.032,3.55+j*.17,.109,.142,.094])));
 const pre=S.onBeforeRender;S.onBeforeRender=function(...args){pre?.apply(this,args);root.visible=document.querySelector('#studio-render-preset')?.value!=='green'};
})();

// Environment batch 30: facade joints and grounded garden details.
(()=>{
 const root=new T.Group();root.name='Batch 30 estate';S.add(root);
 const stone=M(0xa4957f,.94), dark=M(0x665e52,.92), brass=M(0x806741,.62,.33), foliage=M(0x687946,.98);
 const add=(name,geo,mat,rows)=>{const m=new T.InstancedMesh(geo,mat,rows.length),p=new T.Object3D();m.name=name;m.receiveShadow=true;rows.forEach(([x,y,z,w,h,d],i)=>{p.position.set(x,y,z);p.scale.set(w,h,d);p.updateMatrix();m.setMatrixAt(i,p.matrix)});m.computeBoundingSphere();root.add(m)};
 add('Facade plinth ends',box,stone,[-1,1].flatMap(n=>[6.13,10.79].map(x=>[n*x,.34,-8.31,.32,.10,.13])));
 add('Parapet stone joints',box,dark,[-1,1].flatMap(n=>Array.from({length:8},(_,i)=>[n*(4.78+i*.94),5.137,-8.272,.022,.049,.042])));
 add('Portico fascia fasteners',sph,brass,[-1,1].flatMap(n=>[2.63,2.94,3.72,4.04].map(x=>[n*x,2.67,-5.04,.024,.024,.014])));
 add('Garden path end setts',box,stone,[-1,1].flatMap(n=>Array.from({length:4},(_,i)=>[n*(4.14+i*.18),.034,5.95,.165,.065,.13])));
 add('Fountain gravel apron',sph,dark,Array.from({length:18},(_,i)=>[8.1+i*.21,.033,12.79+.06*Math.sin(i*2),.065,.028,.059]));
 add('Low garden grass clumps',sph,foliage,[-1,1].flatMap(n=>Array.from({length:9},(_,i)=>[n*(6.94+.09*Math.sin(i*3)),.11,3.48+i*.31,.074,.13+(i%3)*.033,.070])));
 const pre=S.onBeforeRender;S.onBeforeRender=function(...args){pre?.apply(this,args);root.visible=document.querySelector('#studio-render-preset')?.value!=='green'};
})();

// Upgrade the masonry in place so existing meshes keep their material reference.
{
  const shelfURL = new URL('./materials.js', document.currentScript?.src || new URL('./modules/environment.js',document.baseURI));
  const mobile = matchMedia('(pointer: coarse)').matches;
  import(shelfURL.href).then(({applyShelfMaterial})=>applyShelfMaterial(T,masonry,'stone',{mobile})).catch(error=>console.warn('Sheru environment: original masonry retained.',error));
}

// Environment batch 31: crafted joinery and planted courtyard edges.
(()=>{
 const root=new T.Group();root.name='Batch 31 courtyard';S.add(root);
 const sandstone=M(0xb29d80,.94), dark=M(0x554d43,.88), brass=M(0x8c704d,.47,.46), leaf31=M(0x617248,.99);
 function instances(name,geo,mat,rows){const o=new T.InstancedMesh(geo,mat,rows.length),p=new T.Object3D();o.name=name;o.receiveShadow=true;rows.forEach(([x,y,z,w,h,d],i)=>{p.position.set(x,y,z);p.scale.set(w,h,d);p.updateMatrix();o.setMatrixAt(i,p.matrix)});o.computeBoundingSphere();root.add(o)};
 instances('Roof cornice brackets',box,sandstone,[-1,1].flatMap(n=>Array.from({length:9},(_,i)=>[n*(4.7+i*.78),4.89,-8.31,.17,.16,.24])));
 instances('Door panel beading',box,dark,[-1,1].flatMap(n=>[.64,1.43].map(y=>[n*1.19,y,-7.62,.17,.031,.033])));
 instances('Bronze balcony fixings',sph,brass,[-1,1].flatMap(n=>[.44,1.33,2.22,3.11,4].map(x=>[n*x,3.31,-5.19,.031,.027,.016])));
 instances('Courtyard mowing strips',box,sandstone,[-1,1].flatMap(n=>Array.from({length:12},(_,i)=>[n*6.70,.032,3.10+i*.27,.071,.044,.255])));
 instances('Fountain maintenance pavers',box,dark,Array.from({length:7},(_,i)=>[8.67+i*.45,.037,13.02,.424,.067,.23]));
 instances('Low thyme border',sph,leaf31,[-1,1].flatMap(n=>Array.from({length:10},(_,i)=>[n*(6.61+.068*Math.sin(i*2)),.105,3.22+i*.31,.095,.10+(i%3)*.022,.094])));
 const pre=S.onBeforeRender;S.onBeforeRender=function(...args){pre?.apply(this,args);root.visible=document.querySelector('#studio-render-preset')?.value!=='green'};
})();
// Environment batch 32: courtyard weathering and practical fittings.
(()=>{
 const root=new T.Group();root.name='Batch 32 courtyard';S.add(root);
 function row(name,geo,material,data){const mesh=new T.InstancedMesh(geo,material,data.length),p=new T.Object3D();mesh.name=name;mesh.receiveShadow=true;data.forEach(([x,y,z,w,h,d,a=0],i)=>{p.position.set(x,y,z);p.scale.set(w,h,d);p.rotation.y=a;p.updateMatrix();mesh.setMatrixAt(i,p.matrix)});mesh.computeBoundingSphere();root.add(mesh)}
 row('Recessed stone weep slots',box,M(0x51483b,.96),[-1,1].flatMap(n=>Array.from({length:6},(_,i)=>[n*(5.25+i*.98),.18,-8.358,.024,.058,.018])));
 row('Stone sill drip edges',box,M(0x8f806c,.93),[-1,1].flatMap(n=>[1.02,2.58].flatMap(y=>[5.82,7.48,9.14,10.80].map(x=>[n*x,y,-8.229,.87,.027,.085]))));
 row('Gate pier rough-cut plinths',box,M(0x9d907e,.98),[-1,1].map(n=>[n*2.86,.073,14,.49,.15,.49]));
 row('Weathered gate hinge plates',box,M(0x423b33,.69,.29),[-1,1].flatMap(n=>[.48,1.52].map(y=>[n*2.70,y,14.236,.079,.124,.023])));
 row('Fountain coping joint lines',box,M(0x746c60,.96),Array.from({length:9},(_,i)=>[8.65+i*.37,.074,13.13,.014,.008,.19]));
 row('Dry leaf litter under thyme',sph,M(0x6c4d31,1),[-1,1].flatMap(n=>Array.from({length:16},(_,i)=>[n*(6.58+.19*Math.sin(i*2.4)),.018,3.20+i*.18,.042,.009,.020,i*2.4])));
 const pre=S.onBeforeRender;S.onBeforeRender=function(...args){pre?.apply(this,args);root.visible=document.querySelector('#studio-render-preset')?.value!=='green'};
})();
// Environment batch 33: rainwater hardware and fountain stonework.
(()=>{
 const root=new T.Group();root.name='Batch 33 courtyard';S.add(root);
 function row(name,geo,material,data){const mesh=new T.InstancedMesh(geo,material,data.length),p=new T.Object3D();mesh.name=name;mesh.receiveShadow=true;data.forEach(([x,y,z,w,h,d,a=0],i)=>{p.position.set(x,y,z);p.scale.set(w,h,d);p.rotation.y=a;p.updateMatrix();mesh.setMatrixAt(i,p.matrix)});mesh.computeBoundingSphere();root.add(mesh)}
 const iron=M(0x494740,.78,.23), stone=M(0x9a8b76,.94), soil=M(0x514635,.99);
 row('Wing rainwater downpipes',box,iron,[-1,1].map(n=>[n*10.92,2.49,-8.26,.079,4.25,.078]));
 row('Downpipe wall collars',box,iron,[-1,1].flatMap(n=>[.75,1.80,2.85,3.90].map(y=>[n*10.92,y,-8.259,.121,.039,.115])));
 row('Downpipe stone splash blocks',box,stone,[-1,1].map(n=>[n*10.92,.051,-8.05,.26,.076,.52]));
 row('Fountain path inset edge blocks',box,stone,Array.from({length:11},(_,i)=>[8.22+i*.34,.039,13.37,.31,.052,.123]));
 row('Fountain pathway open joints',box,soil,Array.from({length:10},(_,i)=>[8.39+i*.34,.020,13.371,.029,.023,.116]));
 row('Ground cover at splash blocks',sph,M(0x566048,.99),[-1,1].flatMap(n=>Array.from({length:7},(_,i)=>[n*(10.67+.066*i),.056,-7.72+.085*Math.sin(i*1.47),.045,.053+(i%3)*.015,.042])));
 const pre=S.onBeforeRender;S.onBeforeRender=function(...args){pre?.apply(this,args);root.visible=document.querySelector('#studio-render-preset')?.value!=='green'};
})();
// Environment batch 34: terrace drainage and masonry details.
(()=>{
 const root=new T.Group();root.name='Batch 34 courtyard';S.add(root);
 function row(name,geo,material,data){const mesh=new T.InstancedMesh(geo,material,data.length),p=new T.Object3D();mesh.name=name;mesh.receiveShadow=true;data.forEach(([x,y,z,w,h,d,a=0],i)=>{p.position.set(x,y,z);p.scale.set(w,h,d);p.rotation.y=a;p.updateMatrix();mesh.setMatrixAt(i,p.matrix)});mesh.computeBoundingSphere();root.add(mesh)}
 const gray=M(0x827968,.93), mortar=M(0x685e50,.98), metal=M(0x4b4740,.7,.29);
 row('Terrace step riser seams',box,mortar,[-1,1].flatMap(n=>[.103,.187].flatMap(y=>[.68,1.26,1.84,2.42].map(x=>[n*x,y,-5.31,.013,.06,.012]))));
 row('Terrace outer nosing returns',box,gray,[-1,1].map(n=>[n*2.93,.211,-5.33,.158,.032,.19]));
 row('Courtyard inspection cover frames',box,gray,[-1,1].map(n=>[n*3.37,.029,-2.23,.34,.024,.30]));
 row('Recessed inspection cover panels',box,metal,[-1,1].map(n=>[n*3.37,.041,-2.23,.28,.015,.24]));
 row('Raised cover traction bars',box,gray,[-1,1].flatMap(n=>Array.from({length:5},(_,i)=>[n*3.37,.051,-2.31+i*.04,.22,.008,.009])));
 row('Lawn verge worn stone chips',sph,gray,[-1,1].flatMap(n=>Array.from({length:12},(_,i)=>[n*(3.58+.055*Math.sin(i*2.1)),.019,-2.08+i*.17,.024+(i%3)*.008,.014,.018])));
 const pre=S.onBeforeRender;S.onBeforeRender=function(...args){pre?.apply(this,args);root.visible=document.querySelector('#studio-render-preset')?.value!=='green'};
})();
// Environment batch 35: garden retaining edge details.
(()=>{
 const root=new T.Group();root.name='Batch 35 courtyard';S.add(root);
 function row(name,geo,material,data){const mesh=new T.InstancedMesh(geo,material,data.length),p=new T.Object3D();mesh.name=name;mesh.receiveShadow=true;data.forEach(([x,y,z,w,h,d,a=0],i)=>{p.position.set(x,y,z);p.scale.set(w,h,d);p.rotation.y=a;p.updateMatrix();mesh.setMatrixAt(i,p.matrix)});mesh.computeBoundingSphere();root.add(mesh)}
 const cap=M(0xa69a85,.92), face=M(0x867965,.98), earth=M(0x574837,1), leaf=M(0x677351,1);
 row('Garden edge dressed stone caps',box,cap,[-1,1].flatMap(n=>Array.from({length:9},(_,i)=>[n*7.29,.113,4.1+i*.34,.25,.064,.325])));
 row('Garden edge buried footing blocks',box,face,[-1,1].flatMap(n=>Array.from({length:6},(_,i)=>[n*7.29,.048,4.12+i*.50,.207,.094,.48])));
 row('Retaining edge tapered end caps',box,cap,[-1,1].flatMap(n=>[3.84,7.09].map(z=>[n*7.29,.084,z,.235,.052,.187])));
 row('Dark soil shoulder behind stone',box,earth,[-1,1].map(n=>[n*7.47,.02,5.48,.119,.022,2.91]));
 row('Sheltered low garden seedlings',sph,leaf,[-1,1].flatMap(n=>Array.from({length:11},(_,i)=>[n*(7.53+.041*Math.sin(i*2)),.065,4.14+i*.25,.031,.052,.038])));
 row('Weathered stone end spalls',sph,face,[-1,1].flatMap(n=>Array.from({length:6},(_,i)=>[n*(7.17+.035*Math.sin(i)),.021,3.72+i*.057,.022,.014,.017])));
 const pre=S.onBeforeRender;S.onBeforeRender=function(...args){pre?.apply(this,args);root.visible=document.querySelector('#studio-render-preset')?.value!=='green'};
})();
// Environment batch 36: service walk stone and drainage.
(()=>{
 const root=new T.Group();root.name='Batch 36 courtyard';S.add(root);
 function row(name,geo,material,data){const mesh=new T.InstancedMesh(geo,material,data.length),p=new T.Object3D();mesh.name=name;mesh.receiveShadow=true;data.forEach(([x,y,z,w,h,d,a=0],i)=>{p.position.set(x,y,z);p.scale.set(w,h,d);p.rotation.y=a;p.updateMatrix();mesh.setMatrixAt(i,p.matrix)});mesh.computeBoundingSphere();root.add(mesh)}
 const gravel=M(0x807363,.99), sand=M(0x9f927d,.96), iron=M(0x47433d,.82,.23);
 row('Service walk stone flags',box,sand,Array.from({length:9},(_,i)=>[7.57+.08*Math.sin(i),.031,9.95-i*.38,.45,.049,.35]));
 row('Service walk gravel joints',box,gravel,Array.from({length:8},(_,i)=>[7.57,.016,9.76-i*.38,.38,.028,.024]));
 row('Service drain slab collars',box,gravel,[[7.91,.034,9.06,.24,.052,.43]]);
 row('Service drain iron channel',box,iron,[[7.91,.066,9.06,.15,.017,.35]]);
 row('Service drain grate crossbars',box,sand,Array.from({length:7},(_,i)=>[7.91,.078,8.91+i*.05,.136,.010,.013]));
 row('Service walk loose gravel',sph,gravel,Array.from({length:17},(_,i)=>[7.88+.045*Math.sin(i*2.22),.017,6.77+i*.17,.023+(i%3)*.004,.012,.018]));
 const pre=S.onBeforeRender;S.onBeforeRender=function(...args){pre?.apply(this,args);root.visible=document.querySelector('#studio-render-preset')?.value!=='green'};
})();
// Environment batch 37: service path aging and planter details.
(()=>{
 const root=new T.Group();root.name='Batch 37 courtyard';S.add(root);
 function row(name,geo,material,data){const mesh=new T.InstancedMesh(geo,material,data.length),p=new T.Object3D();mesh.name=name;mesh.receiveShadow=true;data.forEach(([x,y,z,w,h,d,a=0],i)=>{p.position.set(x,y,z);p.scale.set(w,h,d);p.rotation.y=a;p.updateMatrix();mesh.setMatrixAt(i,p.matrix)});mesh.computeBoundingSphere();root.add(mesh)}
 const stone=M(0x968771,.94), soil=M(0x493b2d,1), moss=M(0x596345,1), bronze=M(0x675442,.73,.23);
 row('Service path worn corner chips',sph,stone,Array.from({length:16},(_,i)=>[7.32+.04*Math.sin(i*1.8),.025,6.94+i*.193,.024,.016,.020]));
 row('Service path moss at shaded edge',sph,moss,Array.from({length:13},(_,i)=>[7.76+.045*Math.sin(i*2),.026,6.84+i*.225,.033,.012,.021]));
 row('Planter foot pads',box,stone,[-1,1].flatMap(n=>[-.18,.18].flatMap(x=>[-.16,.16].map(z=>[n*4.95+x,.031,-4.95+z,.099,.05,.087]))));
 row('Planter leaf mulch fragments',sph,soil,[-1,1].flatMap(n=>Array.from({length:11},(_,i)=>[n*4.95+.43*Math.cos(i*.56),.022,-4.95+.39*Math.sin(i*.56),.033,.011,.017,i*.56])));
 row('Drain grate recessed screw heads',sph,bronze,[8.9,9.22].flatMap(z=>[7.85,7.97].map(x=>[x,.078,z,.013,.008,.013])));
 row('Raised path edge end stones',box,stone,[[7.31,.058,6.68,.132,.093,.32],[7.31,.058,10.22,.132,.093,.31]]);
 const pre=S.onBeforeRender;S.onBeforeRender=function(...args){pre?.apply(this,args);root.visible=document.querySelector('#studio-render-preset')?.value!=='green'};
})();
// Environment batch 38: terrace movement joints and door hardware.
(()=>{
 const root=new T.Group();root.name='Batch 38 courtyard';S.add(root);
 function row(name,geo,material,data){const mesh=new T.InstancedMesh(geo,material,data.length),p=new T.Object3D();mesh.name=name;mesh.receiveShadow=true;data.forEach(([x,y,z,w,h,d,a=0],i)=>{p.position.set(x,y,z);p.scale.set(w,h,d);p.rotation.y=a;p.updateMatrix();mesh.setMatrixAt(i,p.matrix)});mesh.computeBoundingSphere();root.add(mesh)}
 const stone=M(0x9b8d78,.91), seal=M(0x524b40,.98), iron=M(0x4a4439,.62,.31), bronze=M(0x776148,.51,.4);
 row('Terrace slab control joints',box,seal,[ -2.56,-1.28,1.28,2.56].map(x=>[x,.028,-5.76,.014,.008,.65]));
 row('Terrace step end stone patches',box,stone,[-1,1].flatMap(n=>[.08,.16].map(y=>[n*2.91,y,-5.34,.19,.038,.079])));
 row('Door threshold wear inserts',box,stone,[-.68,-.34,0,.34,.68].map(x=>[x,.029,-7.53,.30,.015,.084]));
 row('Door pull backplates',box,iron,[-.17,.17].map(x=>[x,1.02,-7.608,.048,.183,.016]));
 row('Door pull grips',box,bronze,[-.17,.17].map(x=>[x,1.02,-7.563,.025,.139,.033]));
 row('Door pull mounts',sph,bronze,[-.17,.17].flatMap(x=>[.963,1.077].map(y=>[x,y,-7.584,.022,.018,.032])));
 const pre=S.onBeforeRender;S.onBeforeRender=function(...args){pre?.apply(this,args);root.visible=document.querySelector('#studio-render-preset')?.value!=='green'};
})();
// Environment batch 39: entry threshold drainage and wear.
(()=>{
 const root=new T.Group();root.name='Batch 39 courtyard';S.add(root);
 function row(name,geo,material,data){const mesh=new T.InstancedMesh(geo,material,data.length),p=new T.Object3D();mesh.name=name;mesh.receiveShadow=true;data.forEach(([x,y,z,w,h,d,a=0],i)=>{p.position.set(x,y,z);p.scale.set(w,h,d);p.rotation.y=a;p.updateMatrix();mesh.setMatrixAt(i,p.matrix)});mesh.computeBoundingSphere();root.add(mesh)}
 const stone=M(0x8e8270,.89), iron=M(0x4b4741,.73,.25), seal=M(0x5c5347,.96), soil=M(0x5a4935,1);
 row('Threshold drain stone surround',box,stone,[[0,.034,-6.85,1.42,.051,.20]]);
 row('Threshold drain dark recess',box,seal,[[0,.061,-6.85,1.28,.014,.123]]);
 row('Threshold drain grate ribs',box,iron,Array.from({length:17},(_,i)=>[-.60+i*.075,.073,-6.85,.017,.014,.119]));
 row('Threshold drain fastening points',sph,iron,[-.64,.64].map(x=>[x,.068,-6.85,.017,.008,.016]));
 row('Entry paving weathered outer edges',box,stone,[-1,1].flatMap(n=>Array.from({length:6},(_,i)=>[n*1.45,.033,-6.72+i*.21,.062,.019,.19])));
 row('Entry grit settled at edges',sph,soil,[-1,1].flatMap(n=>Array.from({length:11},(_,i)=>[n*(1.51+.038*Math.sin(i*2)),.018,-6.65+i*.107,.021,.011,.016])));
 const pre=S.onBeforeRender;S.onBeforeRender=function(...args){pre?.apply(this,args);root.visible=document.querySelector('#studio-render-preset')?.value!=='green'};
})();
// Environment batch 40: mansion facade rain streaks and masonry.
(()=>{
 const root=new T.Group();root.name='Batch 40 courtyard';S.add(root);
 function row(name,geo,material,data){const mesh=new T.InstancedMesh(geo,material,data.length),p=new T.Object3D();mesh.name=name;mesh.receiveShadow=true;data.forEach(([x,y,z,w,h,d,a=0],i)=>{p.position.set(x,y,z);p.scale.set(w,h,d);p.rotation.y=a;p.updateMatrix();mesh.setMatrixAt(i,p.matrix)});mesh.computeBoundingSphere();root.add(mesh)}
 const stone=M(0xb1a28d,.94), shade=M(0x887966,.97), iron=M(0x534b40,.74,.24), bronze=M(0x7d6e54,.62,.26);
 row('Facade stone repair inserts',box,stone,[-1,1].flatMap(n=>[[n*5.10,.51,-8.35,.22,.093,.021],[n*7.52,.67,-8.35,.31,.073,.021]]));
 row('Facade vertical rain marks',box,shade,[-1,1].flatMap(n=>[5.3,7.2,9.38].map((x,i)=>[n*x,.56+i*.10,-8.34,.014,.18-i*.03,.006])));
 row('Wing pipe base straps',box,iron,[-1,1].map(n=>[n*10.92,.37,-8.25,.13,.046,.10]));
 row('Wing pipe strap fixings',sph,bronze,[-1,1].flatMap(n=>[-.05,.05].map(x=>[n*10.92+x,.37,-8.191,.014,.013,.013])));
 row('Facade lower weathered chips',sph,stone,[-1,1].flatMap(n=>Array.from({length:9},(_,i)=>[n*(5.42+i*.55),.023,-8.22+.043*Math.sin(i*2),.020,.011,.018])));
 row('Wing pipe discharge stone aprons',box,stone,[-1,1].map(n=>[n*10.92,.029,-7.71,.31,.037,.21]));
 const pre=S.onBeforeRender;S.onBeforeRender=function(...args){pre?.apply(this,args);root.visible=document.querySelector('#studio-render-preset')?.value!=='green'};
})();
// Environment batch 41: window reveals and stone anchors.
(()=>{
 const root=new T.Group();root.name='Batch 41 courtyard';S.add(root);
 function row(name,geo,material,data){const mesh=new T.InstancedMesh(geo,material,data.length),p=new T.Object3D();mesh.name=name;mesh.receiveShadow=true;data.forEach(([x,y,z,w,h,d,a=0],i)=>{p.position.set(x,y,z);p.scale.set(w,h,d);p.rotation.y=a;p.updateMatrix();mesh.setMatrixAt(i,p.matrix)});mesh.computeBoundingSphere();root.add(mesh)}
 const trim=M(0xa59782,.93), shadow=M(0x6a6155,.96), iron=M(0x514a40,.72,.26);
 const windowX=[5.82,7.48,9.14,10.80];
 row('Stone window sill corner returns',box,trim,[-1,1].flatMap(n=>windowX.flatMap(x=>[-.43,.43].map(o=>[n*x+o,1.015,-8.216,.086,.049,.139]))));
 row('Window sill inset mortar lines',box,shadow,[-1,1].flatMap(n=>windowX.map(x=>[n*x,1.053,-8.213,.78,.009,.029])));
 row('Masonry sill fixing heads',sph,iron,[-1,1].flatMap(n=>windowX.flatMap(x=>[-.29,.29].map(o=>[n*x+o,1.068,-8.23,.014,.009,.014]))));
 row('Lower facade plinth seam cuts',box,shadow,[-1,1].flatMap(n=>Array.from({length:8},(_,i)=>[n*(5.09+i*.69),.589,-8.336,.015,.076,.009])));
 row('Sill runoff stone wear tips',sph,trim,[-1,1].flatMap(n=>windowX.map(x=>[n*x,.959,-8.231,.043,.017,.019])));
 row('Facade panel anchor straps',box,iron,[-1,1].flatMap(n=>[5.12,10.39].map(x=>[n*x,.95,-8.322,.055,.085,.016])));
 const pre=S.onBeforeRender;S.onBeforeRender=function(...args){pre?.apply(this,args);root.visible=document.querySelector('#studio-render-preset')?.value!=='green'};
})();
// Environment batch 42: procedural garden strata and runoff.
(()=>{
 const root=new T.Group();root.name='Batch 42 courtyard';S.add(root);
 function row(name,geo,material,data){const mesh=new T.InstancedMesh(geo,material,data.length),p=new T.Object3D();mesh.name=name;mesh.receiveShadow=true;data.forEach(([x,y,z,w,h,d,a=0],i)=>{p.position.set(x,y,z);p.scale.set(w,h,d);p.rotation.y=a;p.updateMatrix();mesh.setMatrixAt(i,p.matrix)});mesh.computeBoundingSphere();root.add(mesh)}
 const cliff=new T.IcosahedronGeometry(1,0), earth=M(0x6a5840,.98), dark=M(0x6f6557,.96), pale=M(0x9b8b76,.91), moss=M(0x5b6546,.99);
 const xs=Array.from({length:11},(_,i)=>8.18+i*.24), ridge=i=>11.34+.14*Math.sin(i*.64);
 row('Angular layered garden outcrop',cliff,dark,xs.map((x,i)=>[x,.16,ridge(i),.19,.16+.06*Math.sin(i*.9),.24,i*.13]));
 row('Exposed pale sedimentary bands',cliff,pale,xs.map((x,i)=>[x,.185+.028*Math.sin(i*.91),ridge(i)+.116,.158,.023,.126,i*.13]));
 row('Offset rock fracture faces',cliff,pale,[1,3,6,8].map(i=>[xs[i]+.062,.22,ridge(i)+.16,.065,.073,.077,.41+i*.27]));
 row('Runoff sediment fan',sph,earth,Array.from({length:16},(_,i)=>[9.31+Math.sin(i*2.12)*(.04+.014*i),.02,11.53+i*.045,.044+.005*(i%4),.012,.044,i*.71]));
 row('Sorted runoff gravel',cliff,dark,Array.from({length:19},(_,i)=>[9.30+Math.sin(i*2.3)*(.07+i*.009),.034,11.55+i*.031,.018+(19-i)*.002,.018,.022,i*.51]));
 row('Moss transition at shaded rock toes',sph,moss,xs.map((x,i)=>[x,.047,ridge(i)+.22,.087,.035+.011*(i%3),.072,i*.11]));
 const pre=S.onBeforeRender;S.onBeforeRender=function(...args){pre?.apply(this,args);root.visible=document.querySelector('#studio-render-preset')?.value!=='green'};
})();
// Environment batch 43: dry garden slope and meadow transition.
(()=>{
 const root=new T.Group();root.name='Batch 43 courtyard';S.add(root);
 function row(name,geo,material,data){const mesh=new T.InstancedMesh(geo,material,data.length),p=new T.Object3D();mesh.name=name;mesh.receiveShadow=true;data.forEach(([x,y,z,w,h,d,a=0],i)=>{p.position.set(x,y,z);p.scale.set(w,h,d);p.rotation.y=a;p.updateMatrix();mesh.setMatrixAt(i,p.matrix)});mesh.computeBoundingSphere();root.add(mesh)}
 const angular=new T.IcosahedronGeometry(1,0), soil=M(0x685743,.98), rock=M(0x8b7d67,.96), green43=M(0x566347,.99), straw=M(0x93815b,.99);
 row('Dry bank broken surface shoulders',angular,soil,Array.from({length:12},(_,i)=>[8.14+i*.22,.041,11.06+.11*Math.sin(i*.63),.18,.069,.139,i*.37]));
 row('Fractured toe scree',angular,rock,Array.from({length:17},(_,i)=>[8.24+i*.133,.032,11.54+.12*Math.sin(i*1.37),.030+(i%5)*.011,.029,.042,i*.87]));
 row('Shallow runoff channel',sph,soil,Array.from({length:16},(_,i)=>[9.31+.065*Math.sin(i*.38),.018,12.25+i*.045,.067,.012,.068]));
 row('Fine grit at runoff outlet',angular,rock,Array.from({length:20},(_,i)=>[9.31+(.024+.008*i)*Math.sin(i*2.39),.023,12.89+(i%6)*.031,.014+(i%3)*.004,.009,.014,i*.81]));
 row('Dry meadow boundary stems',sph,straw,Array.from({length:16},(_,i)=>[8.19+i*.149,.055,11.84+.082*Math.sin(i*2.1),.023,.062+(i%4)*.012,.022,i*.47]));
 row('Sedge clumps along the damp edge',sph,green43,Array.from({length:13},(_,i)=>[8.25+i*.17,.071,12.11+.13*Math.sin(i*.6),.066,.078+(i%3)*.016,.064,i*.57]));
 const pre=S.onBeforeRender;S.onBeforeRender=function(...args){pre?.apply(this,args);root.visible=document.querySelector('#studio-render-preset')?.value!=='green'};
})();
// Environment batch 44: garden rill banks and flood deposits.
(()=>{
 const root=new T.Group();root.name='Batch 44 courtyard';S.add(root);
 function row(name,geo,material,data){const mesh=new T.InstancedMesh(geo,material,data.length),p=new T.Object3D();mesh.name=name;mesh.receiveShadow=true;data.forEach(([x,y,z,w,h,d,a=0],i)=>{p.position.set(x,y,z);p.scale.set(w,h,d);p.rotation.y=a;p.updateMatrix();mesh.setMatrixAt(i,p.matrix)});mesh.computeBoundingSphere();root.add(mesh)}
 const angular=new T.IcosahedronGeometry(1,0), bank=M(0x6e604d,.97), wet=M(0x564c3e,.78), pale=M(0x9c8b72,.95), reeds=M(0x687453,.98);
 const center=t=>9.27+.09*Math.sin(t*5.4);
 row('Garden rill lower damp bed',sph,wet,Array.from({length:13},(_,i)=>{const t=i/12;return [center(t),.017,12.39+t*.94,.073,.011,.072]}));
 row('Garden rill eroded side banks',angular,bank,[-1,1].flatMap(n=>Array.from({length:9},(_,i)=>{const t=i/8;return [center(t)+n*(.13+.026*Math.sin(i*1.3)),.042,12.42+t*.87,.084,.047,.071,i*.37]})));
 row('Rill exposed lighter soil lenses',sph,pale,[1,3,5,7].map(i=>[center(i/8)-.105,.055,12.42+i*.108,.037,.015,.062,i*.23]));
 row('Rill drift pebble clusters',angular,pale,Array.from({length:19},(_,i)=>[center(i/19)+.050*Math.sin(i*2.4),.022,12.41+i*.045,.024-(i/19)*.010,.010,.018,i*.59]));
 row('Rill receded water debris line',sph,bank,Array.from({length:12},(_,i)=>[center(i/12)+.10+.029*Math.sin(i*2.27),.024,12.46+i*.067,.023,.009,.013,i*.61]));
 row('Rill bank sparse grass blades',angular,reeds,Array.from({length:20},(_,i)=>[center(i/20)+.17+.047*Math.sin(i*2.11),.051,12.44+i*.043,.011,.058+(i%4)*.007,.014,i*.47]));
 const pre=S.onBeforeRender;S.onBeforeRender=function(...args){pre?.apply(this,args);root.visible=document.querySelector('#studio-render-preset')?.value!=='green'};
})();
// Environment batch 45: garden floodplain microtopography.
(()=>{
 const root=new T.Group();root.name='Batch 45 courtyard';S.add(root);
 function row(name,geo,material,data){const mesh=new T.InstancedMesh(geo,material,data.length),p=new T.Object3D();mesh.name=name;mesh.receiveShadow=true;data.forEach(([x,y,z,w,h,d,a=0],i)=>{p.position.set(x,y,z);p.scale.set(w,h,d);p.rotation.y=a;p.updateMatrix();mesh.setMatrixAt(i,p.matrix)});mesh.computeBoundingSphere();root.add(mesh)}
 const cut=new T.IcosahedronGeometry(1,0), silt=M(0x867359,.94), wet=M(0x615644,.82), litter=M(0x655039,1), green=M(0x65714d,.98);
 row('Floodplain silt ridges',sph,silt,Array.from({length:11},(_,i)=>[9.25+.13*Math.sin(i*.47),.027,13.34+i*.042,.092,.019,.039,i*.19]));
 row('Floodplain damp sand pockets',sph,wet,Array.from({length:12},(_,i)=>[9.22+.22*Math.sin(i*2.19),.017,13.33+i*.048,.067,.009,.048,i*.67]));
 row('Floodplain exposed bank aggregate',cut,silt,Array.from({length:17},(_,i)=>[9.52+.045*Math.sin(i*2.1),.031,13.35+i*.034,.021+(i%4)*.008,.018,.017,i*.77]));
 row('Floodplain stranded stem fragments',cut,litter,Array.from({length:11},(_,i)=>[9.34+.14*Math.sin(i*1.88),.027,13.41+i*.056,.063,.008,.012,i*.51]));
 row('Floodplain pioneer grass tufts',cut,green,Array.from({length:15},(_,i)=>[9.60+.06*Math.sin(i*2.18),.062,13.38+i*.038,.019,.073+(i%3)*.011,.016,i*.83]));
 row('Floodplain mixed ground-cover margins',sph,green,Array.from({length:10},(_,i)=>[9.60+.074*Math.sin(i*1.8),.036,13.46+i*.053,.066,.022,.051,i*.63]));
 const pre=S.onBeforeRender;S.onBeforeRender=function(...args){pre?.apply(this,args);root.visible=document.querySelector('#studio-render-preset')?.value!=='green'};
})();

// Environment batch 46: floodplain ground-cover transition.
(()=>{
 const root=new T.Group();root.name='Batch 46 courtyard';S.add(root);
 const pebble=new T.IcosahedronGeometry(1,0), blade=new T.ConeGeometry(1,2,4), clay=M(0x79654e,.98), silt=M(0x9a8568,.96), foliage=M(0x65714d,.98), straw=M(0x917b56,.99);
 function row(name,geo,mat,n,shape){const a=new T.InstancedMesh(geo,mat,n),p=new T.Object3D();a.name=name;a.receiveShadow=true;for(let i=0;i<n;i++){const [x,y,z,w,h,d,rz=0]=shape(i);p.position.set(x,y,z);p.scale.set(w,h,d);p.rotation.set(0,i*.71,rz);p.updateMatrix();a.setMatrixAt(i,p.matrix)}a.computeBoundingSphere();root.add(a)}
 row('Floodplain exposed clay margins',sph,clay,13,i=>[9.11+.061*Math.sin(i*1.13),.016,13.73+i*.034,.067,.009,.044]);
 row('Floodplain pale fine sediment tongues',sph,silt,10,i=>[9.24+.10*Math.sin(i*.61),.018,13.75+i*.043,.053,.010,.042]);
 row('Floodplain angular coarse lag',pebble,clay,17,i=>[9.42+.059*Math.sin(i*2.25),.026,13.72+i*.029,.020+(i%4)*.006,.015,.018]);
 row('Floodplain dry bent stems',blade,straw,19,i=>[9.61+.094*Math.sin(i*2.2),.052,13.76+i*.024,.009,.048+(i%4)*.007,.009,.16*Math.sin(i*2)]);
 row('Floodplain mixed young grass blades',blade,foliage,24,i=>[9.66+.11*Math.sin(i*2.38),.056,13.7+i*.022,.009,.055+(i%5)*.006,.012,.21*Math.sin(i)]);
 row('Floodplain low broadleaf patches',sph,foliage,15,i=>[9.79+.062*Math.sin(i*2.15),.038,13.71+i*.039,.043,.018,.027]);
 const pre=S.onBeforeRender;S.onBeforeRender=function(...args){pre?.apply(this,args);root.visible=document.querySelector('#studio-render-preset')?.value!=='green'};
})();

// Environment batch 47: wet meadow to dry lawn transition.
(()=>{
 const root=new T.Group();root.name='Batch 47 courtyard';S.add(root);
 const pebble=new T.IcosahedronGeometry(1,0), blade=new T.ConeGeometry(1,2,4), clay=M(0x79654e,.98), silt=M(0x9a8568,.96), foliage=M(0x65714d,.98), straw=M(0x917b56,.99);
 function row(name,geo,mat,n,shape){const a=new T.InstancedMesh(geo,mat,n),p=new T.Object3D();a.name=name;a.receiveShadow=true;for(let i=0;i<n;i++){const [x,y,z,w,h,d,rz=0]=shape(i);p.position.set(x,y,z);p.scale.set(w,h,d);p.rotation.set(0,i*.71,rz);p.updateMatrix();a.setMatrixAt(i,p.matrix)}a.computeBoundingSphere();root.add(a)}
 row('Meadow raised dry hummocks',sph,clay,9,i=>[9.82+i*.11,.027,13.89+.09*Math.sin(i),.12,.027,.11]);
 row('Meadow moist hollow edges',sph,clay,11,i=>[9.82+i*.10,.016,13.73+.07*Math.sin(i),.09,.009,.05]);
 row('Meadow washed pale sand seams',sph,silt,12,i=>[9.80+i*.089,.019,13.81+.034*Math.sin(i*2.1),.054,.011,.024]);
 row('Meadow isolated rough pebbles',pebble,silt,14,i=>[9.88+i*.065,.027,13.98+.10*Math.sin(i*2.6),.022,.017,.018]);
 row('Meadow inner green sedge blades',blade,foliage,25,i=>[9.81+i*.041,.064,13.75+.09*Math.sin(i*2.36),.009,.064+(i%5)*.006,.009,.16*Math.sin(i)]);
 row('Meadow outer dry grass stems',blade,straw,19,i=>[9.88+i*.054,.052,14.02+.10*Math.sin(i*2.16),.008,.052+(i%4)*.006,.009,.21*Math.sin(i*2)]);
 const pre=S.onBeforeRender;S.onBeforeRender=function(...args){pre?.apply(this,args);root.visible=document.querySelector('#studio-render-preset')?.value!=='green'};
})();
