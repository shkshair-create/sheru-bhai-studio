function wheel(x,z,r,p){let w=mesh(tire,x,r,z,r,.18,r,black,p);w.rotation.z=Math.PI/2;for(let n of [-1,1])E(x+n*.091,r,z,.018,r*.66,r*.66,chrome,p)}function car(x,z,c,suv){let p=G(x,0,z),paint=M(c,.22,.47);p.rotation.y=-.32;B(0,.36,0,1.76,.25,3.37,black,p);E(0,.55,.01,.94,.32,1.91,paint,p);E(0,.84,-.25,.72,suv?.49:.30,suv?1.21:.82,glass,p);E(0,suv?1.22:1.07,-.29,.62,.092,.61,paint,p);for(let n of [-1,1]){for(let z of [-1.12,1.12])wheel(n*.84,z,.33,p);E(n*.58,.57,1.43,.29,.065,.19,white,p);E(n*.72,.72,.15,.15,.064,.11,paint,p);B(n*.81,.71,-.27,.085,.03,.18,chrome,p)}B(0,.38,1.68,.93,.10,.07,black,p)}car(-6,2,0xf3efe7);car(-9,-1,0x263039,true);car(-10.7,4,0xc98718);car(7,-2,0xac1725);function bike(x,z,m){let p=G(x,0,z);p.rotation.y=.35;for(let z of [-.68,.66])wheel(0,z,.29,p);B(0,.39,0,.24,.21,1,chrome,p);E(0,.67,.08,.24,.18,.39,m,p);B(0,.6,-.38,.25,.09,.44,black,p);for(let n of [-1,1])B(n*.1,.51,.57,.047,.54,.055,chrome,p).rotation.x=-.29;B(0,.84,.48,.55,.045,.06,chrome,p);E(0,.73,.57,.13,.13,.13,white,p)}bike(3.1,1.8,gold);bike(8.4,4,black);let h=G(-6,6.2,-9);E(0,0,0,1.38,.52,.55,gold,h);E(.65,.11,.03,.64,.34,.53,glass,h);B(-1.63,.09,0,2.28,.14,.18,gold,h);B(-2.62,.32,0,.22,.65,.15,gold,h).rotation.z=.33;for(let n of [-1,1])B(0,-.59,n*.4,1.65,.07,.08,chrome,h);B(0,.54,0,.09,.4,.09,chrome,h);let rotor=B(0,.76,0,4,.04,.13,black,h);let cross=B(0,0,0,.032,1,30,black,rotor);rotor.castShadow=cross.castShadow=false;
// Sheru vehicle cues — batches 1–3. All cues are opt-in.
(()=>{
const cars=[[-6,2],[-9,-1],[-10.7,4],[7,-2]], bikes=[[3.1,1.8],[8.4,4]];
const find=([x,z])=>S.children.find(o=>o.isGroup&&o.position.x===x&&o.position.z===z);
const cue={engine:false,drive:false,ride:false,tight:false,drift:false,stand:true,flight:null,lights:false,doors:false,exhaust:false,left:false,right:false,dust:false};
const lit=(color)=>new T.MeshBasicMaterial({color});
const head=lit(0xffedb5),tail=lit(0xff2720),amber=lit(0xffaa20);
const scrubMats=Array.from({length:6},(_,i)=>new T.MeshBasicMaterial({color:0xd4d1ca,transparent:true,opacity:.035+i*.035,depthWrite:false}));
const shadowMat=new T.MeshBasicMaterial({color:0x191a17,transparent:true,opacity:.22,depthWrite:false});
const brakeBright=lit(0xff4c38);const rearDim=lit(0x9d2019);const tread=M(0x333536,.97),disc=M(0x778081,.36,.69),chainMat=M(0x43474a,.74,.42),pegGrip=M(0x2a2b2c,.88);
const smoke=new T.MeshBasicMaterial({color:0xc4b9a3,transparent:true,opacity:.24,depthWrite:false});
const group=(p,x,y,z)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g};
const visible=o=>{o.castShadow=o.receiveShadow=false;o.visible=false;return o};
// Batch 14: paired close-up details, with shared materials and geometry.
const grilleMat=M(0x181c1e,.8,.12),plateMat=M(0xd8d7c9,.56,.16),handleMat=M(0x949b9d,.33,.61),wiperMat=M(0x222628,.85),tailpipeMat=M(0xa4a9a9,.29,.72),trimMat=M(0x424b50,.41,.44);
function carDetail(p,i){
 const suv=i===1;
 const grille=B(0,.411,1.752,.72,.139,.029,grilleMat,p);grille.castShadow=false;
 for(let j=-2;j<=2;j++)B(0,.411+j*.023,1.77,.66,.009,.008,trimMat,p).castShadow=false;
 for(const z of [-1.74,1.79]){B(0,.41,z,.365,.102,.017,plateMat,p).castShadow=false;for(let j=-2;j<=2;j++)B(j*.046,.412,z+Math.sign(z)*.011,.015,.041,.006,grilleMat,p).castShadow=false;}
 for(const n of [-1,1]){
  for(const z of [-.50,.35])B(n*.883,.641,z,.026,.027,.115,handleMat,p).castShadow=false;
  const w=B(n*.24,suv?1.13:.966,.46,.31,.018,.018,wiperMat,p);w.rotation.y=n*.26;w.castShadow=false;
  const pipe=mesh(tire,n*.56,.292,-1.63,.064,.21,.061,tailpipeMat,p);pipe.rotation.x=Math.PI/2;pipe.castShadow=false;
  const bore=mesh(tire,n*.56,.292,-1.739,.044,.008,.042,grilleMat,p);bore.rotation.x=Math.PI/2;bore.castShadow=false;
  B(n*.895,.382,-.02,.032,.037,1.48,trimMat,p).castShadow=false;
 }
}
function setup(home,bike,i){const [x]=home,p=find(home), yaw=p.rotation.y, wheelNodes=[];if(!bike)carDetail(p,i);
 if(!bike){const coats=new Map();for(const o of p.children){const m=o.material;if(!m||m.metalness!==.47)continue;if(!coats.has(m))coats.set(m,new T.MeshPhysicalMaterial({color:m.color,roughness:x<-8?.29:.23,metalness:.37,clearcoat:x<-8?.58:.72,clearcoatRoughness:x<-8?.24:.16,envMapIntensity:.85}));o.material=coats.get(m);}}
for(const x of bike?[0]:[-.84,.84])for(const z of bike?[-.68,.66]:[-1.12,1.12]){
 const r=bike?.29:.33,steer=group(p,x,r,z),spin=group(steer,0,0,0);
 for(const o of [...p.children])if(o.isMesh&&Math.abs(o.position.y-r)<.001&&Math.abs(o.position.x-x)<.13&&Math.abs(o.position.z-z)<.001)spin.attach(o);
 const mark=B(0,r*.78,0,.20,.025,.04,black,spin);mark.castShadow=false;
 for(const side of [-1,1]){const wall=mesh(tire,side*.094,0,0,r*.86,.009,r*.86,tread,spin);wall.rotation.z=Math.PI/2;wall.castShadow=false;}if(bike){const disk=mesh(tire,.112,0,0,r*.59,.012,r*.59,disc,spin);disk.rotation.z=Math.PI/2;disk.castShadow=false;}
 wheelNodes.push({steer,spin,r,side:Math.sign(x),front:z>0});
}
const fork=bike?group(p,0,.84,.48):null;
if(fork)for(const o of [...p.children])if(o.isMesh&&o.position.y===.84&&o.position.z===.48)fork.attach(o);
const kick=bike?group(p,-.12,.34,-.2):null;if(kick)B(0,-.15,0,.035,.32,.04,chrome,kick);
if(bike){for(const sign of [-1,1]){B(sign*.173,.355,-.10,.13,.035,.056,pegGrip,p);B(sign*.114,.355,-.1,.045,.055,.062,chrome,p);}B(-.158,.322,-.419,.027,.023,.52,chainMat,p);B(-.158,.245,-.419,.026,.021,.52,chainMat,p);}
const doors=bike?[]:[-1,1].map(n=>{const g=group(p,n*.87,.56,.48);const panel=visible(B(0,0,-.37,.038,.22,.75,chrome,g));return {g,panel,n}});
const lights=(m,y,z,w)=>[-1,1].map(n=>visible(B(n*w,y,z,.13,.07,.032,m,p)));
const mirrors=[-1,1].map(n=>{const x=n*(bike?.30:.88),z=bike?.53:.23,y=bike?.86:.77;B(x,y,z,bike?.09:.15,.038,.052,black,p);return B(x,y,z-.03,bike?.072:.12,.029,.014,chrome,p)});
const dustMat=new T.MeshBasicMaterial({color:0xb6a380,transparent:true,opacity:.18,depthWrite:false});
const dust=Array.from({length:4},()=>visible(E(0,.08,-1,.01,.01,.01,dustMat,p)));
const scrub=bike?[]:Array.from({length:8},()=>visible(E(0,.1,-1,.04,.04,.04,scrubMats[0],p)));
const fog=bike?[]:Array.from({length:6},()=>visible(E(0,.3,-1.75,.09,.09,.09,smoke,p)));
const shadow=E(0,.008,0,bike?.29:1.02,.004,bike?.94:1.78,shadowMat,p);shadow.castShadow=shadow.receiveShadow=false;
return {p,shadow,pitchVel:0,rollVel:0,home,yaw,bike,i,wheelNodes,fork,kick,doors,fog,dust,scrub,mirrors,rpm:0,deceleration:0,acceleration:0,steering:0,rollBody:0,pitch:0,forkTravel:0,prevTurn:0,front:lights(head,.60,bike?.70:1.74,bike?.09:.56),rear:lights(tail,.48,bike?-.70:-1.69,bike?.08:.57),ind:lights(amber,.55,bike?-.71:-1.71,bike?.14:.76),speed:0,amount:0,phase:i*(bike?Math.PI:Math.PI/2),radius:1,slip:0,roll:0,lean:0,open:0};}
const units=[...cars.map((a,i)=>setup(a,false,i)),...bikes.map((a,i)=>setup(a,true,i))];
const ease=(v,to,k,dt)=>v+(to-v)*(1-Math.exp(-k*dt));
const blurMat=new T.MeshBasicMaterial({color:0x50504a,transparent:true,opacity:.16,depthWrite:false});
const rotorBlur=visible(E(0,.759,0,1.99,.012,1.99,blurMat,h));
const tailHub=group(h,-2.59,.29,.13),tailBlade=B(0,0,0,.65,.048,.035,black,tailHub);tailBlade.castShadow=false;
const navPort=visible(E(0,-.04,-.56,.053,.042,.048,lit(0xff2d28),h));
const navStarboard=visible(E(0,-.04,.56,.053,.042,.048,lit(0x4bff75),h));
const washMat=new T.MeshBasicMaterial({color:0xd2c3aa,transparent:true,opacity:.13,depthWrite:false});
const wash=Array.from({length:8},()=>visible(E(0,5.095,0,.055,.017,.055,washMat,S)));
const imports=new Set();
let last=0,alt=6.2,rate=24,az=0,airBank=0,airPitch=0,tailAngle=0;
const carCues=new Map(),brakes=new Map(),limits=new Map(),holds=new Set();let hazards=false;const defaults={...cue};let bikePick=null,approach=null;
const valid=(i,n)=>Number.isInteger(i)&&i>=0&&i<n;
function speedLimit(type,index,value){if(!select(type,index)||(value!==null&&(!Number.isFinite(value)||value<0)))return false;const k=type+index;if(value===null)limits.delete(k);else limits.set(k,value);return true;}
function hold(type,index,on=true){if(!select(type,index)||typeof on!=='boolean')return false;const k=type+index;if(on)holds.add(k);else holds.delete(k);return true;}
function hazardLights(on){if(typeof on!=='boolean')return false;hazards=on;return true;}
function resetTake(){Object.assign(cue,defaults);carCues.clear();brakes.clear();limits.clear();holds.clear();bikePick=null;approach=null;hazards=false;alt=6.2;rate=24;az=0;airBank=airPitch=tailAngle=0;last=0;h.rotation.set(0,0,0);rotorBlur.visible=false;navPort.visible=false;navStarboard.visible=false;wash.forEach(o=>o.visible=false);for(const imported of imports)imported.reset();h.position.set(-6,6.2,-9);rotor.rotation.y=0;for(const v of units){Object.assign(v,{speed:0,amount:0,phase:v.i*(v.bike?Math.PI:Math.PI/2),radius:1,slip:0,roll:0,lean:0,open:0,rpm:0,deceleration:0,acceleration:0,steering:0,rollBody:0,pitch:0});v.p.position.set(v.home[0],0,v.home[1]);v.p.rotation.set(0,v.yaw,0);v.pitchVel=v.rollVel=0;for(const w of v.wheelNodes){w.spin.rotation.x=0;w.steer.rotation.y=0;w.steer.position.y=w.r}if(v.fork){v.fork.rotation.y=0;v.fork.position.y=.84;}for(const d of v.doors){d.g.rotation.y=0;d.panel.visible=false}for(const o of [...v.front,...v.rear,...v.ind,...v.dust,...v.scrub,...v.fog])o.visible=false;}return true;}
function driveOff(index,delay=.65){if(!valid(index,4)||!Number.isFinite(delay))return false;carCues.set(index,{at:performance.now()+Math.max(0,delay)*1000});return true;}
function pickBike(index){if(index!==null&&!valid(index,2))return false;bikePick=index;return true;}
function helicopterApproach(){approach={x:-14,z:-16};cue.flight=true;alt=8.7;return true;}
function brakeCue(type,index,on){if((type!=='car'&&type!=='bike')||!valid(index,type==='car'?4:2)||(on!==null&&typeof on!=='boolean'))return false;const key=type+index;if(on===null)brakes.delete(key);else brakes.set(key,on);return true;}
function update(ms){const dt=Math.min(.05,(ms-(last||ms))/1000);last=ms;
for(const v of units){const scheduled=v.bike?null:carCues.get(v.i),carEngine=cue.engine||!!scheduled;
 const key=(v.bike?'bike':'car')+v.i,requested=v.bike?(cue.ride&&(bikePick===null||v.i===bikePick)):(scheduled?ms>=scheduled.at:(cue.engine&&cue.drive)),on=requested&&!holds.has(key),speed=on?Math.min(v.bike?2.1:3.2,limits.get(key)??Infinity):0,brake=v.speed>speed+.15;
 const previousSpeed=v.speed;v.speed=ease(v.speed,speed,brake?4:2,dt);v.deceleration=ease(v.deceleration,dt>0?Math.max(0,(previousSpeed-v.speed)/dt):0,10,dt);v.acceleration=ease(v.acceleration,dt>0?Math.max(0,(v.speed-previousSpeed)/dt):0,8,dt);v.radius=ease(v.radius,cue.tight&&!v.bike?.72:1,3,dt);v.slip=ease(v.slip,cue.drift&&!v.bike&&on?.38:0,3,dt);v.amount=on?ease(v.amount,1,1.25,dt):v.amount;
 const rx=(v.bike?4.7:7.5)*v.radius,rz=(v.bike?6.2:8.5)*v.radius;
 v.phase+=v.speed*dt/Math.hypot(rx*Math.cos(v.phase),rz*Math.sin(v.phase));
 const a=v.phase,turn=Math.atan2(rx*Math.cos(a),-rz*Math.sin(a)),delta=Math.atan2(Math.sin(turn-v.yaw),Math.cos(turn-v.yaw));
 v.p.position.x=v.home[0]+(rx*Math.sin(a)-v.home[0])*v.amount;v.p.position.z=v.home[1]+(5+rz*Math.cos(a)-v.home[1])*v.amount;v.p.rotation.y=v.yaw+delta*v.amount+v.slip;
 const steering=Math.min(.46,Math.atan((v.bike?1.34:2.24)*rx*rz/Math.pow(Math.hypot(rx*Math.cos(a),rz*Math.sin(a)),3)))*Math.min(1,v.speed);
 v.roll=(v.roll+v.speed*dt/(v.bike?.29:.33))%(Math.PI*2);
 v.steering=ease(v.steering,steering,8,dt);
 for(const w of v.wheelNodes){w.spin.rotation.x=v.roll;let yaw=v.steering;if(!v.bike&&yaw>.0001)yaw=Math.atan(2.24/Math.max(1,2.24/Math.tan(yaw)-w.side*.84));w.steer.rotation.y=w.front?yaw:0}if(v.fork){const rate=dt>0?(v.steering-v.prevTurn)/dt:0;v.prevTurn=v.steering;v.fork.rotation.y=v.steering-Math.min(.13,Math.max(-.13,rate*.22))*Math.min(1,v.speed);v.forkTravel=ease(v.forkTravel,Math.min(.052,v.deceleration*.013),11,dt);for(const w of v.wheelNodes)if(w.front)w.steer.position.y=w.r-v.forkTravel*.25;v.fork.position.y=.84-v.forkTravel;}
 if(!v.bike){const down=Math.min(.09,v.deceleration*.018),up=Math.min(.052,v.acceleration*.013);const goalRoll=-Math.min(.065,v.steering*v.speed*v.speed*.015);for(let remain=dt;remain>0;){const d=Math.min(remain,1/120);remain-=d;v.pitchVel+=(125*(down-up-v.pitch)-15*v.pitchVel)*d;v.rollVel+=(105*(goalRoll-v.rollBody)-14*v.rollVel)*d;v.pitch+=v.pitchVel*d;v.rollBody+=v.rollVel*d;}v.p.rotation.x=v.pitch;v.p.rotation.z=v.rollBody;v.shadow.rotation.x=-v.pitch;v.shadow.rotation.z=-v.rollBody;
 v.scrub.forEach((o,i)=>{const f=(ms*.0007+i/8)%1,side=i%2?1:-1;o.visible=Math.abs(v.slip)>.16&&v.speed>1.65;const pulse=Math.min(1,v.speed/3.2)*(1-f)**.75;o.material=scrubMats[Math.min(5,Math.floor(pulse*6))];o.position.set(side*(.72+f*.37)+f*v.slip,.09+f*.54,-1.1-f*v.speed*.47);o.scale.setScalar(.05+f*.19)});}
 if(v.kick){const down=cue.stand&&!on&&v.speed<.12;v.lean=ease(v.lean,down?1:0,5,dt);v.kick.rotation.z=-.28-1.17*(1-v.lean);const bank=Math.min(.39,v.steering*v.speed*v.speed*.28);v.rollBody=ease(v.rollBody,-bank,5,dt);v.p.rotation.z=.13*v.lean+v.rollBody;}
 v.open=ease(v.open,cue.doors&&!on&&v.speed<.12?1:0,5,dt);for(const d of v.doors){d.g.rotation.y=-d.n*v.open*.97;d.panel.visible=v.open>.025;}
 v.front.forEach(l=>l.visible=cue.lights);const braking=brakes.get((v.bike?'bike':'car')+v.i)??brake;
 v.rear.forEach(l=>{l.visible=cue.lights||braking;l.material=braking?brakeBright:rearDim;});v.ind.forEach((l,i)=>l.visible=(hazards||(i?cue.right:cue.left))&&Math.floor(ms/360)%2===0);
 v.rpm=ease(v.rpm,(v.bike?on:carEngine)?850+Math.min(1,v.speed/(v.bike?2.1:3.2))*2450:0,4,dt);
 v.dust.forEach((o,i)=>{const f=(ms*.0013+i/4)%1;o.visible=cue.dust&&v.speed>.6;const side=i%2?1:-1;o.position.set(side*((v.bike?.12:.72)+f*.23),.08+f*.16,-(v.bike?.68:1.18)-f*v.speed*.42);o.scale.setScalar(.04+f*.11)});
 v.fog.forEach((o,i)=>{const u=(ms*.0008+i/6)%1;o.visible=cue.exhaust&&carEngine;o.position.set(Math.sin(u*4+i)*u*.22,.27+u*.46,-1.75-u*.8);o.scale.setScalar(.04+u*.14)});
}
if(approach){approach.x=ease(approach.x,-6,.65,dt);approach.z=ease(approach.z,-9,.65,dt);h.position.x=approach.x;h.position.z=approach.z;if(Math.hypot(approach.x+6,approach.z+9)<.16){h.position.x=-6;h.position.z=-9;approach=null;cue.flight=false;}}
for(const item of imports)item.step(dt,ms);
if(cue.flight!==null){const pad=5.72, target=cue.flight?7.65+Math.sin(ms*.0018)*.12:pad;alt=ease(alt,target,1.3,dt);if(Math.abs(alt-target)<.01)alt=target;rate=ease(rate,cue.flight||alt>pad+.04?27:0,2,dt);az=(az+rate*dt)%(Math.PI*2);h.position.y=alt;rotor.rotation.y=az;}
const spin=cue.flight===null?24:rate;
 rotorBlur.visible=spin>18;blurMat.opacity=.07+Math.min(1,spin/27)*.10;
 tailAngle=(tailAngle+spin*3.2*dt)%(Math.PI*2);tailHub.rotation.z=tailAngle;
 airBank=ease(airBank,approach?-.10:0,2.6,dt);airPitch=ease(airPitch,approach?.072:cue.flight===false&&alt>5.79?-.036:0,2.9,dt);h.rotation.x=airBank;h.rotation.z=airPitch;
 navPort.visible=spin>3;navStarboard.visible=spin>3;
 const washOn=cue.flight!==null&&spin>8&&alt<6.7&&Math.hypot(h.position.x+6,h.position.z+9)<.4;
 wash.forEach((o,i)=>{const phase=(ms*.0014+i/8)%1,angle=i*Math.PI/4;o.visible=washOn;o.position.set(-6+Math.cos(angle)*phase*1.9,5.095,-9+Math.sin(angle)*phase*1.9);o.scale.set(.055+phase*.21,.012,.055+phase*.21)});
}
const render=R.render;R.render=function(scene,camera){if(scene===S)update(performance.now());return render.call(this,scene,camera)};
let audio=null;
function horn(){const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return false;audio ||= new Audio();audio.resume().catch(()=>{});const t=audio.currentTime,g=audio.createGain();g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.055,t+.025);g.gain.exponentialRampToValueAtTime(.001,t+.37);g.connect(audio.destination);for(const hz of [392,494]){const o=audio.createOscillator();o.frequency.value=hz;o.type='triangle';o.connect(g);o.start(t);o.stop(t+.39)}return true;}
const select=(type,index)=>units.find(v=>(v.bike?'bike':'car')===type&&v.i===index);
const xyz=p=>({x:p.x,y:p.y,z:p.z});
function pose(type,index){const v=select(type,index);return v?{position:xyz(v.p.position),yaw:v.p.rotation.y,lean:v.p.rotation.z||0}:null;}
function camera(type,index){const v=select(type,index);if(!v)return null;const p=v.p.position,y=v.p.rotation.y;const local=(x,z,height)=>({x:p.x+Math.cos(y)*x+Math.sin(y)*z,y:p.y+height,z:p.z-Math.sin(y)*x+Math.cos(y)*z});return {chase:local(0,-4,1.75),threeQuarter:local(3,3,1.45),target:local(0,0,.6)};}
// Batch 8: vehicle-relative camera presets. Outputs are world-space, not camera mutations.
const takes=Object.freeze({
  'wheel-close':[[1.18,.46,1.02],[.72,.30,1.05],39],
  'driver-window':[[2.0,1.36,.32],[.64,.95,.28],36],
  'side-tracking':[[4.8,1.22,-.12],[0,.55,0],49],
  'rear-reveal':[[1.65,1.05,-4.7],[0,.53,-.78],44],
  'helicopter-follow':[[4.2,2.1,-5.8],[0,.07,0],46],
  'helipad-ground':[[6.5,-.2,5.2],[0,0,0],51]
});
function cameraPreset(name,type,index){
 if(!Object.hasOwn(takes,name))return null;
 const air=name==='helicopter-follow'||name==='helipad-ground';
 if(air?type!=='helicopter':!select(type,index))return null;
 if(name==='driver-window'&&type!=='car')return null;
 const p=air?h:select(type,index).p;
 const [offset,focus,fov]=takes[name], a=p.rotation.y||0, scale=type==='bike'?.72:1;
 const origin=name==='helipad-ground'?{x:-6,y:5.72,z:-9}:p.position;
 const point=([x,y,z],o)=>({x:o.x+scale*(Math.cos(a)*x+Math.sin(a)*z),y:o.y+y*scale,z:o.z+scale*(Math.cos(a)*z-Math.sin(a)*x)});
 return {position:point(offset,origin),target:point(focus,p.position),fov};
}
function lampState(type,index){const v=select(type,index);return v?{headlights:v.front.some(o=>o.visible),rearLights:v.rear.some(o=>o.visible),leftOn:v.ind[0].visible,rightOn:v.ind[1].visible}:null;}
// Batch 9: read-only mix inputs; the story lane owns playback and audio assets.
const clampMix=v=>Math.max(0,Math.min(1,v));
function audioMix(type,index,listener){
 if(!listener||![listener.x,listener.y,listener.z].every(Number.isFinite))return null;
 const air=type==='helicopter',v=air?null:select(type,index);if(!air&&!v)return null;
 const p=air?h.position:v.p.position,d=Math.hypot(p.x-listener.x,p.y-listener.y,p.z-listener.z);
 const distanceGain=1/(1+(d/7)**2),rpm=v?.rpm||0,speed=v?.speed||0;
 const engineGain=air?0:clampMix(rpm/3300),enginePitch=air||rpm<10?0:.72+.64*clampMix(rpm/3300);
 const tireGain=air?0:clampMix(speed/3.2)*(.25+.75*clampMix(Math.abs(v.slip)/.38));
 const brakeGain=air?0:clampMix(v.deceleration/4)*clampMix(speed/.8);
 const rotorGain=air?clampMix((cue.flight===null?24:rate)/27):0;
 return {engineGain,enginePitch,tireGain,brakeGain,rotorGain,distanceGain};
}
function helicopter(){return {position:xyz(h.position),rotorAngle:rotor.rotation.y,mode:cue.flight===null?'ambient':cue.flight?'airborne-target':'landing-target',nearPad:Math.abs(h.position.y-5.72)<.04};}
// Batch 15. Call after GLTFLoader resolves; this API does not fetch an asset.
function attachGLB(root,options={}){
 if(!root?.isObject3D||!root.rotation||!root.position||typeof root.traverse!=='function')throw new TypeError('Pass the loaded GLB scene or vehicle Object3D.');
 if([...imports].some(x=>x.root===root))throw new Error('Vehicle is already registered.');
 const nodes=[];root.traverse(n=>{if(n!==root)nodes.push(n)});
 const appearance=options.appearance||{}, appearanceOriginal=[];
 function applyAppearance(){for(const n of nodes){if(!n.isMesh)continue;const original=n.material,cs=n.castShadow,rs=n.receiveShadow;
 if(typeof appearance.castShadow==='boolean')n.castShadow=appearance.castShadow;
 if(typeof appearance.receiveShadow==='boolean')n.receiveShadow=appearance.receiveShadow;
 const edit=m=>{if(!m?.isMeshStandardMaterial)return m;const c=m.clone();if(appearance.environment?.isTexture)c.envMap=appearance.environment;
 if(Number.isFinite(appearance.reflectionStrength))c.envMapIntensity=Math.max(0,Math.min(3,appearance.reflectionStrength));
 if(Number.isFinite(appearance.minimumRoughness))c.roughness=Math.max(c.roughness,Math.min(1,Math.max(0,appearance.minimumRoughness)));
 if(Number.isFinite(appearance.normalStrength)&&c.normalMap)c.normalScale.multiplyScalar(Math.max(0,Math.min(2,appearance.normalStrength)));return c};
 const next=Array.isArray(original)?original.map(edit):edit(original);n.material=next;appearanceOriginal.push([n,original,next,cs,rs]);}}
 if(options.appearance)applyAppearance();
 function appearanceState(){const meshes=nodes.filter(n=>n.isMesh),materials=[...new Set(meshes.flatMap(n=>[].concat(n.material||[])))];return {
  meshes:meshes.length, pbrMaterials:materials.filter(m=>m.isMeshStandardMaterial).length,
  normalMapped:materials.filter(m=>m.normalMap).length,
  environmentMapped:materials.filter(m=>m.envMap).length,
// Sheru vehicle cues — batches 1–3. All cues are opt-in.
(()=>{
const cars=[[-6,2],[-9,-1],[-10.7,4],[7,-2]], bikes=[[3.1,1.8],[8.4,4]];
const find=([x,z])=>S.children.find(o=>o.isGroup&&o.position.x===x&&o.position.z===z);
const cue={engine:false,drive:false,ride:false,tight:false,drift:false,stand:true,flight:null,lights:false,doors:false,exhaust:false,left:false,right:false,dust:false};
const lit=(color)=>new T.MeshBasicMaterial({color});
const head=lit(0xffedb5),tail=lit(0xff2720),amber=lit(0xffaa20);
const scrubMats=Array.from({length:6},(_,i)=>new T.MeshBasicMaterial({color:0xd4d1ca,transparent:true,opacity:.035+i*.035,depthWrite:false}));
const shadowMat=new T.MeshBasicMaterial({color:0x191a17,transparent:true,opacity:.22,depthWrite:false});
const brakeBright=lit(0xff4c38);const rearDim=lit(0x9d2019);const tread=M(0x333536,.97),disc=M(0x778081,.36,.69),chainMat=M(0x43474a,.74,.42),pegGrip=M(0x2a2b2c,.88);
const smoke=new T.MeshBasicMaterial({color:0xc4b9a3,transparent:true,opacity:.24,depthWrite:false});
const group=(p,x,y,z)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g};
const visible=o=>{o.castShadow=o.receiveShadow=false;o.visible=false;return o};
// Batch 14: paired close-up details, with shared materials and geometry.
const grilleMat=M(0x181c1e,.8,.12),plateMat=M(0xd8d7c9,.56,.16),handleMat=M(0x949b9d,.33,.61),wiperMat=M(0x222628,.85),tailpipeMat=M(0xa4a9a9,.29,.72),trimMat=M(0x424b50,.41,.44);
function carDetail(p,i){
 const suv=i===1;
 const grille=B(0,.411,1.752,.72,.139,.029,grilleMat,p);grille.castShadow=false;
 for(let j=-2;j<=2;j++)B(0,.411+j*.023,1.77,.66,.009,.008,trimMat,p).castShadow=false;
 for(const z of [-1.74,1.79]){B(0,.41,z,.365,.102,.017,plateMat,p).castShadow=false;for(let j=-2;j<=2;j++)B(j*.046,.412,z+Math.sign(z)*.011,.015,.041,.006,grilleMat,p).castShadow=false;}
 for(const n of [-1,1]){
  for(const z of [-.50,.35])B(n*.883,.641,z,.026,.027,.115,handleMat,p).castShadow=false;
  const w=B(n*.24,suv?1.13:.966,.46,.31,.018,.018,wiperMat,p);w.rotation.y=n*.26;w.castShadow=false;
  const pipe=mesh(tire,n*.56,.292,-1.63,.064,.21,.061,tailpipeMat,p);pipe.rotation.x=Math.PI/2;pipe.castShadow=false;
  const bore=mesh(tire,n*.56,.292,-1.739,.044,.008,.042,grilleMat,p);bore.rotation.x=Math.PI/2;bore.castShadow=false;
  B(n*.895,.382,-.02,.032,.037,1.48,trimMat,p).castShadow=false;
 }
}
function setup(home,bike,i){const [x]=home,p=find(home), yaw=p.rotation.y, wheelNodes=[];if(!bike)carDetail(p,i);
 if(!bike){const coats=new Map();for(const o of p.children){const m=o.material;if(!m||m.metalness!==.47)continue;if(!coats.has(m))coats.set(m,new T.MeshPhysicalMaterial({color:m.color,roughness:x<-8?.29:.23,metalness:.37,clearcoat:x<-8?.58:.72,clearcoatRoughness:x<-8?.24:.16,envMapIntensity:.85}));o.material=coats.get(m);}}
for(const x of bike?[0]:[-.84,.84])for(const z of bike?[-.68,.66]:[-1.12,1.12]){
 const r=bike?.29:.33,steer=group(p,x,r,z),spin=group(steer,0,0,0);
 for(const o of [...p.children])if(o.isMesh&&Math.abs(o.position.y-r)<.001&&Math.abs(o.position.x-x)<.13&&Math.abs(o.position.z-z)<.001)spin.attach(o);
 const mark=B(0,r*.78,0,.20,.025,.04,black,spin);mark.castShadow=false;
 for(const side of [-1,1]){const wall=mesh(tire,side*.094,0,0,r*.86,.009,r*.86,tread,spin);wall.rotation.z=Math.PI/2;wall.castShadow=false;}if(bike){const disk=mesh(tire,.112,0,0,r*.59,.012,r*.59,disc,spin);disk.rotation.z=Math.PI/2;disk.castShadow=false;}
 wheelNodes.push({steer,spin,r,side:Math.sign(x),front:z>0});
}
const fork=bike?group(p,0,.84,.48):null;
if(fork)for(const o of [...p.children])if(o.isMesh&&o.position.y===.84&&o.position.z===.48)fork.attach(o);
const kick=bike?group(p,-.12,.34,-.2):null;if(kick)B(0,-.15,0,.035,.32,.04,chrome,kick);
if(bike){for(const sign of [-1,1]){B(sign*.173,.355,-.10,.13,.035,.056,pegGrip,p);B(sign*.114,.355,-.1,.045,.055,.062,chrome,p);}B(-.158,.322,-.419,.027,.023,.52,chainMat,p);B(-.158,.245,-.419,.026,.021,.52,chainMat,p);}
const doors=bike?[]:[-1,1].map(n=>{const g=group(p,n*.87,.56,.48);const panel=visible(B(0,0,-.37,.038,.22,.75,chrome,g));return {g,panel,n}});
const lights=(m,y,z,w)=>[-1,1].map(n=>visible(B(n*w,y,z,.13,.07,.032,m,p)));
const mirrors=[-1,1].map(n=>{const x=n*(bike?.30:.88),z=bike?.53:.23,y=bike?.86:.77;B(x,y,z,bike?.09:.15,.038,.052,black,p);return B(x,y,z-.03,bike?.072:.12,.029,.014,chrome,p)});
const dustMat=new T.MeshBasicMaterial({color:0xb6a380,transparent:true,opacity:.18,depthWrite:false});
const dust=Array.from({length:4},()=>visible(E(0,.08,-1,.01,.01,.01,dustMat,p)));
const scrub=bike?[]:Array.from({length:8},()=>visible(E(0,.1,-1,.04,.04,.04,scrubMats[0],p)));
const fog=bike?[]:Array.from({length:6},()=>visible(E(0,.3,-1.75,.09,.09,.09,smoke,p)));
const shadow=E(0,.008,0,bike?.29:1.02,.004,bike?.94:1.78,shadowMat,p);shadow.castShadow=shadow.receiveShadow=false;
return {p,shadow,pitchVel:0,rollVel:0,home,yaw,bike,i,wheelNodes,fork,kick,doors,fog,dust,scrub,mirrors,rpm:0,deceleration:0,acceleration:0,steering:0,rollBody:0,pitch:0,forkTravel:0,prevTurn:0,front:lights(head,.60,bike?.70:1.74,bike?.09:.56),rear:lights(tail,.48,bike?-.70:-1.69,bike?.08:.57),ind:lights(amber,.55,bike?-.71:-1.71,bike?.14:.76),speed:0,amount:0,phase:i*(bike?Math.PI:Math.PI/2),radius:1,slip:0,roll:0,lean:0,open:0};}
const units=[...cars.map((a,i)=>setup(a,false,i)),...bikes.map((a,i)=>setup(a,true,i))];
const ease=(v,to,k,dt)=>v+(to-v)*(1-Math.exp(-k*dt));
const blurMat=new T.MeshBasicMaterial({color:0x50504a,transparent:true,opacity:.16,depthWrite:false});
const rotorBlur=visible(E(0,.759,0,1.99,.012,1.99,blurMat,h));
const tailHub=group(h,-2.59,.29,.13),tailBlade=B(0,0,0,.65,.048,.035,black,tailHub);tailBlade.castShadow=false;
const navPort=visible(E(0,-.04,-.56,.053,.042,.048,lit(0xff2d28),h));
const navStarboard=visible(E(0,-.04,.56,.053,.042,.048,lit(0x4bff75),h));
const washMat=new T.MeshBasicMaterial({color:0xd2c3aa,transparent:true,opacity:.13,depthWrite:false});
const wash=Array.from({length:8},()=>visible(E(0,5.095,0,.055,.017,.055,washMat,S)));
const imports=new Set();
let last=0,alt=6.2,rate=24,az=0,airBank=0,airPitch=0,tailAngle=0;
const carCues=new Map(),brakes=new Map(),limits=new Map(),holds=new Set();let hazards=false;const defaults={...cue};let bikePick=null,approach=null;
const valid=(i,n)=>Number.isInteger(i)&&i>=0&&i<n;
function speedLimit(type,index,value){if(!select(type,index)||(value!==null&&(!Number.isFinite(value)||value<0)))return false;const k=type+index;if(value===null)limits.delete(k);else limits.set(k,value);return true;}
function hold(type,index,on=true){if(!select(type,index)||typeof on!=='boolean')return false;const k=type+index;if(on)holds.add(k);else holds.delete(k);return true;}
function hazardLights(on){if(typeof on!=='boolean')return false;hazards=on;return true;}
function resetTake(){Object.assign(cue,defaults);carCues.clear();brakes.clear();limits.clear();holds.clear();bikePick=null;approach=null;hazards=false;alt=6.2;rate=24;az=0;airBank=airPitch=tailAngle=0;last=0;h.rotation.set(0,0,0);rotorBlur.visible=false;navPort.visible=false;navStarboard.visible=false;wash.forEach(o=>o.visible=false);for(const imported of imports)imported.reset();h.position.set(-6,6.2,-9);rotor.rotation.y=0;for(const v of units){Object.assign(v,{speed:0,amount:0,phase:v.i*(v.bike?Math.PI:Math.PI/2),radius:1,slip:0,roll:0,lean:0,open:0,rpm:0,deceleration:0,acceleration:0,steering:0,rollBody:0,pitch:0});v.p.position.set(v.home[0],0,v.home[1]);v.p.rotation.set(0,v.yaw,0);v.pitchVel=v.rollVel=0;for(const w of v.wheelNodes){w.spin.rotation.x=0;w.steer.rotation.y=0;w.steer.position.y=w.r}if(v.fork){v.fork.rotation.y=0;v.fork.position.y=.84;}for(const d of v.doors){d.g.rotation.y=0;d.panel.visible=false}for(const o of [...v.front,...v.rear,...v.ind,...v.dust,...v.scrub,...v.fog])o.visible=false;}return true;}
function driveOff(index,delay=.65){if(!valid(index,4)||!Number.isFinite(delay))return false;carCues.set(index,{at:performance.now()+Math.max(0,delay)*1000});return true;}
function pickBike(index){if(index!==null&&!valid(index,2))return false;bikePick=index;return true;}
function helicopterApproach(){approach={x:-14,z:-16};cue.flight=true;alt=8.7;return true;}
function brakeCue(type,index,on){if((type!=='car'&&type!=='bike')||!valid(index,type==='car'?4:2)||(on!==null&&typeof on!=='boolean'))return false;const key=type+index;if(on===null)brakes.delete(key);else brakes.set(key,on);return true;}
function update(ms){const dt=Math.min(.05,(ms-(last||ms))/1000);last=ms;
for(const v of units){const scheduled=v.bike?null:carCues.get(v.i),carEngine=cue.engine||!!scheduled;
 const key=(v.bike?'bike':'car')+v.i,requested=v.bike?(cue.ride&&(bikePick===null||v.i===bikePick)):(scheduled?ms>=scheduled.at:(cue.engine&&cue.drive)),on=requested&&!holds.has(key),speed=on?Math.min(v.bike?2.1:3.2,limits.get(key)??Infinity):0,brake=v.speed>speed+.15;
 const previousSpeed=v.speed;v.speed=ease(v.speed,speed,brake?4:2,dt);v.deceleration=ease(v.deceleration,dt>0?Math.max(0,(previousSpeed-v.speed)/dt):0,10,dt);v.acceleration=ease(v.acceleration,dt>0?Math.max(0,(v.speed-previousSpeed)/dt):0,8,dt);v.radius=ease(v.radius,cue.tight&&!v.bike?.72:1,3,dt);v.slip=ease(v.slip,cue.drift&&!v.bike&&on?.38:0,3,dt);v.amount=on?ease(v.amount,1,1.25,dt):v.amount;
 const rx=(v.bike?4.7:7.5)*v.radius,rz=(v.bike?6.2:8.5)*v.radius;
 v.phase+=v.speed*dt/Math.hypot(rx*Math.cos(v.phase),rz*Math.sin(v.phase));
 const a=v.phase,turn=Math.atan2(rx*Math.cos(a),-rz*Math.sin(a)),delta=Math.atan2(Math.sin(turn-v.yaw),Math.cos(turn-v.yaw));
 v.p.position.x=v.home[0]+(rx*Math.sin(a)-v.home[0])*v.amount;v.p.position.z=v.home[1]+(5+rz*Math.cos(a)-v.home[1])*v.amount;v.p.rotation.y=v.yaw+delta*v.amount+v.slip;
 const steering=Math.min(.46,Math.atan((v.bike?1.34:2.24)*rx*rz/Math.pow(Math.hypot(rx*Math.cos(a),rz*Math.sin(a)),3)))*Math.min(1,v.speed);
 v.roll=(v.roll+v.speed*dt/(v.bike?.29:.33))%(Math.PI*2);
 v.steering=ease(v.steering,steering,8,dt);
 for(const w of v.wheelNodes){w.spin.rotation.x=v.roll;let yaw=v.steering;if(!v.bike&&yaw>.0001)yaw=Math.atan(2.24/Math.max(1,2.24/Math.tan(yaw)-w.side*.84));w.steer.rotation.y=w.front?yaw:0}if(v.fork){const rate=dt>0?(v.steering-v.prevTurn)/dt:0;v.prevTurn=v.steering;v.fork.rotation.y=v.steering-Math.min(.13,Math.max(-.13,rate*.22))*Math.min(1,v.speed);v.forkTravel=ease(v.forkTravel,Math.min(.052,v.deceleration*.013),11,dt);for(const w of v.wheelNodes)if(w.front)w.steer.position.y=w.r-v.forkTravel*.25;v.fork.position.y=.84-v.forkTravel;}
 if(!v.bike){const down=Math.min(.09,v.deceleration*.018),up=Math.min(.052,v.acceleration*.013);const goalRoll=-Math.min(.065,v.steering*v.speed*v.speed*.015);for(let remain=dt;remain>0;){const d=Math.min(remain,1/120);remain-=d;v.pitchVel+=(125*(down-up-v.pitch)-15*v.pitchVel)*d;v.rollVel+=(105*(goalRoll-v.rollBody)-14*v.rollVel)*d;v.pitch+=v.pitchVel*d;v.rollBody+=v.rollVel*d;}v.p.rotation.x=v.pitch;v.p.rotation.z=v.rollBody;v.shadow.rotation.x=-v.pitch;v.shadow.rotation.z=-v.rollBody;
 v.scrub.forEach((o,i)=>{const f=(ms*.0007+i/8)%1,side=i%2?1:-1;o.visible=Math.abs(v.slip)>.16&&v.speed>1.65;const pulse=Math.min(1,v.speed/3.2)*(1-f)**.75;o.material=scrubMats[Math.min(5,Math.floor(pulse*6))];o.position.set(side*(.72+f*.37)+f*v.slip,.09+f*.54,-1.1-f*v.speed*.47);o.scale.setScalar(.05+f*.19)});}
 if(v.kick){const down=cue.stand&&!on&&v.speed<.12;v.lean=ease(v.lean,down?1:0,5,dt);v.kick.rotation.z=-.28-1.17*(1-v.lean);const bank=Math.min(.39,v.steering*v.speed*v.speed*.28);v.rollBody=ease(v.rollBody,-bank,5,dt);v.p.rotation.z=.13*v.lean+v.rollBody;}
 v.open=ease(v.open,cue.doors&&!on&&v.speed<.12?1:0,5,dt);for(const d of v.doors){d.g.rotation.y=-d.n*v.open*.97;d.panel.visible=v.open>.025;}
 v.front.forEach(l=>l.visible=cue.lights);const braking=brakes.get((v.bike?'bike':'car')+v.i)??brake;
 v.rear.forEach(l=>{l.visible=cue.lights||braking;l.material=braking?brakeBright:rearDim;});v.ind.forEach((l,i)=>l.visible=(hazards||(i?cue.right:cue.left))&&Math.floor(ms/360)%2===0);
 v.rpm=ease(v.rpm,(v.bike?on:carEngine)?850+Math.min(1,v.speed/(v.bike?2.1:3.2))*2450:0,4,dt);
 v.dust.forEach((o,i)=>{const f=(ms*.0013+i/4)%1;o.visible=cue.dust&&v.speed>.6;const side=i%2?1:-1;o.position.set(side*((v.bike?.12:.72)+f*.23),.08+f*.16,-(v.bike?.68:1.18)-f*v.speed*.42);o.scale.setScalar(.04+f*.11)});
 v.fog.forEach((o,i)=>{const u=(ms*.0008+i/6)%1;o.visible=cue.exhaust&&carEngine;o.position.set(Math.sin(u*4+i)*u*.22,.27+u*.46,-1.75-u*.8);o.scale.setScalar(.04+u*.14)});
}
if(approach){approach.x=ease(approach.x,-6,.65,dt);approach.z=ease(approach.z,-9,.65,dt);h.position.x=approach.x;h.position.z=approach.z;if(Math.hypot(approach.x+6,approach.z+9)<.16){h.position.x=-6;h.position.z=-9;approach=null;cue.flight=false;}}
for(const item of imports)item.step(dt,ms);
if(cue.flight!==null){const pad=5.72, target=cue.flight?7.65+Math.sin(ms*.0018)*.12:pad;alt=ease(alt,target,1.3,dt);if(Math.abs(alt-target)<.01)alt=target;rate=ease(rate,cue.flight||alt>pad+.04?27:0,2,dt);az=(az+rate*dt)%(Math.PI*2);h.position.y=alt;rotor.rotation.y=az;}
const spin=cue.flight===null?24:rate;
 rotorBlur.visible=spin>18;blurMat.opacity=.07+Math.min(1,spin/27)*.10;
 tailAngle=(tailAngle+spin*3.2*dt)%(Math.PI*2);tailHub.rotation.z=tailAngle;
 airBank=ease(airBank,approach?-.10:0,2.6,dt);airPitch=ease(airPitch,approach?.072:cue.flight===false&&alt>5.79?-.036:0,2.9,dt);h.rotation.x=airBank;h.rotation.z=airPitch;
 navPort.visible=spin>3;navStarboard.visible=spin>3;
 const washOn=cue.flight!==null&&spin>8&&alt<6.7&&Math.hypot(h.position.x+6,h.position.z+9)<.4;
 wash.forEach((o,i)=>{const phase=(ms*.0014+i/8)%1,angle=i*Math.PI/4;o.visible=washOn;o.position.set(-6+Math.cos(angle)*phase*1.9,5.095,-9+Math.sin(angle)*phase*1.9);o.scale.set(.055+phase*.21,.012,.055+phase*.21)});
}
const render=R.render;R.render=function(scene,camera){if(scene===S)update(performance.now());return render.call(this,scene,camera)};
let audio=null;
function horn(){const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return false;audio ||= new Audio();audio.resume().catch(()=>{});const t=audio.currentTime,g=audio.createGain();g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.055,t+.025);g.gain.exponentialRampToValueAtTime(.001,t+.37);g.connect(audio.destination);for(const hz of [392,494]){const o=audio.createOscillator();o.frequency.value=hz;o.type='triangle';o.connect(g);o.start(t);o.stop(t+.39)}return true;}
const select=(type,index)=>units.find(v=>(v.bike?'bike':'car')===type&&v.i===index);
const xyz=p=>({x:p.x,y:p.y,z:p.z});
function pose(type,index){const v=select(type,index);return v?{position:xyz(v.p.position),yaw:v.p.rotation.y,lean:v.p.rotation.z||0}:null;}
function camera(type,index){const v=select(type,index);if(!v)return null;const p=v.p.position,y=v.p.rotation.y;const local=(x,z,height)=>({x:p.x+Math.cos(y)*x+Math.sin(y)*z,y:p.y+height,z:p.z-Math.sin(y)*x+Math.cos(y)*z});return {chase:local(0,-4,1.75),threeQuarter:local(3,3,1.45),target:local(0,0,.6)};}
// Batch 8: vehicle-relative camera presets. Outputs are world-space, not camera mutations.
const takes=Object.freeze({
  'wheel-close':[[1.18,.46,1.02],[.72,.30,1.05],39],
  'driver-window':[[2.0,1.36,.32],[.64,.95,.28],36],
  'side-tracking':[[4.8,1.22,-.12],[0,.55,0],49],
  'rear-reveal':[[1.65,1.05,-4.7],[0,.53,-.78],44],
  'helicopter-follow':[[4.2,2.1,-5.8],[0,.07,0],46],
  'helipad-ground':[[6.5,-.2,5.2],[0,0,0],51]
});
function cameraPreset(name,type,index){
 if(!Object.hasOwn(takes,name))return null;
 const air=name==='helicopter-follow'||name==='helipad-ground';
 if(air?type!=='helicopter':!select(type,index))return null;
 if(name==='driver-window'&&type!=='car')return null;
 const p=air?h:select(type,index).p;
 const [offset,focus,fov]=takes[name], a=p.rotation.y||0, scale=type==='bike'?.72:1;
 const origin=name==='helipad-ground'?{x:-6,y:5.72,z:-9}:p.position;
 const point=([x,y,z],o)=>({x:o.x+scale*(Math.cos(a)*x+Math.sin(a)*z),y:o.y+y*scale,z:o.z+scale*(Math.cos(a)*z-Math.sin(a)*x)});
 return {position:point(offset,origin),target:point(focus,p.position),fov};
}
function lampState(type,index){const v=select(type,index);return v?{headlights:v.front.some(o=>o.visible),rearLights:v.rear.some(o=>o.visible),leftOn:v.ind[0].visible,rightOn:v.ind[1].visible}:null;}
// Batch 9: read-only mix inputs; the story lane owns playback and audio assets.
const clampMix=v=>Math.max(0,Math.min(1,v));
function audioMix(type,index,listener){
 if(!listener||![listener.x,listener.y,listener.z].every(Number.isFinite))return null;
 const air=type==='helicopter',v=air?null:select(type,index);if(!air&&!v)return null;
 const p=air?h.position:v.p.position,d=Math.hypot(p.x-listener.x,p.y-listener.y,p.z-listener.z);
 const distanceGain=1/(1+(d/7)**2),rpm=v?.rpm||0,speed=v?.speed||0;
 const engineGain=air?0:clampMix(rpm/3300),enginePitch=air||rpm<10?0:.72+.64*clampMix(rpm/3300);
 const tireGain=air?0:clampMix(speed/3.2)*(.25+.75*clampMix(Math.abs(v.slip)/.38));
 const brakeGain=air?0:clampMix(v.deceleration/4)*clampMix(speed/.8);
 const rotorGain=air?clampMix((cue.flight===null?24:rate)/27):0;
 return {engineGain,enginePitch,tireGain,brakeGain,rotorGain,distanceGain};
}
function helicopter(){return {position:xyz(h.position),rotorAngle:rotor.rotation.y,mode:cue.flight===null?'ambient':cue.flight?'airborne-target':'landing-target',nearPad:Math.abs(h.position.y-5.72)<.04};}
// Batch 15. Call after GLTFLoader resolves; this API does not fetch an asset.
function attachGLB(root,options={}){
 if(!root?.isObject3D||!root.rotation||!root.position||typeof root.traverse!=='function')throw new TypeError('Pass the loaded GLB scene or vehicle Object3D.');
 if([...imports].some(x=>x.root===root))throw new Error('Vehicle is already registered.');
 const nodes=[];root.traverse(n=>{if(n!==root)nodes.push(n)});
 const appearance=options.appearance||{}, appearanceOriginal=[];
 function applyAppearance(){for(const n of nodes){if(!n.isMesh)continue;const original=n.material,cs=n.castShadow,rs=n.receiveShadow;
 if(typeof appearance.castShadow==='boolean')n.castShadow=appearance.castShadow;
 if(typeof appearance.receiveShadow==='boolean')n.receiveShadow=appearance.receiveShadow;
 const edit=m=>{if(!m?.isMeshStandardMaterial)return m;const c=m.clone();if(appearance.environment?.isTexture)c.envMap=appearance.environment;
 if(Number.isFinite(appearance.reflectionStrength))c.envMapIntensity=Math.max(0,Math.min(3,appearance.reflectionStrength));
 if(Number.isFinite(appearance.minimumRoughness))c.roughness=Math.max(c.roughness,Math.min(1,Math.max(0,appearance.minimumRoughness)));
 if(Number.isFinite(appearance.normalStrength)&&c.normalMap)c.normalScale.multiplyScalar(Math.max(0,Math.min(2,appearance.normalStrength)));return c};
 const next=Array.isArray(original)?original.map(edit):edit(original);n.material=next;appearanceOriginal.push([n,original,next,cs,rs]);}}
 if(options.appearance)applyAppearance();
 function appearanceState(){const meshes=nodes.filter(n=>n.isMesh),materials=[...new Set(meshes.flatMap(n=>[].concat(n.material||[])))];return {
  meshes:meshes.length, pbrMaterials:materials.filter(m=>m.isMeshStandardMaterial).length,
  normalMapped:materials.filter(m=>m.normalMap).length,
  environmentMapped:materials.filter(m=>m.envMap).length,
  shadowCasters:meshes.filter(n=>n.castShadow).length,
  shadowReceivers:meshes.filter(n=>n.receiveShadow).length
 };}
 const norm=n=>String(n.name||'').replace(/([A-Z]+)([A-Z][a-z])/g,'$1 $2').replace(/([a-z])([A-Z])/g,'$1 $2').replace(/([a-z])([0-9])/gi,'$1 $2').replace(/[^a-z0-9]+/gi,' ').trim().toLowerCase();
 const all=re=>nodes.filter(n=>re.test(norm(n)));
 const inherited=(n,re)=>{for(let p=n;p&&p!==root;p=p.parent)if(re.test(norm(p)))return true;return false};
 const match=(key,re)=>{const candidates=Array.isArray(options.nodes?.[key])?options.nodes[key].map(n=>typeof n==='string'?nodes.find(x=>x.name===n):n).filter(n=>nodes.includes(n)):all(re);const set=new Set(candidates);return [...set].filter(n=>{for(let p=n.parent;p&&p!==root;p=p.parent)if(set.has(p))return false;return true})};
 const wheelRe=/\b(wheels?|t[iy]res?|rims?|whl|wheell?)[ ]|\b(wheels?|t[iy]res?|rims?|whl)\b|^(?:wh|wheelhub|wheelmesh|wheelgeo)(?: |$)/;
 const rotorRe=/\b(rotors?|propellers?|prop|airscrew)\b|\b(?:main|tail) (?:rot|hub|blade assembly|blade pivot)\b|\b(?:mainrotor|tailrotor|rotormain|rotortail|mr pivot|tr pivot)\b/;
 const omitted=/\b(spare|steering|steer|steeringwheel|backup|decal|sticker|brakedisc|disc|caliper|cover)\b/;
 let wheels=match('wheels',wheelRe).flatMap(n=>{if(options.nodes?.wheels||!/^(?:wheels|tires|tyres|rims)(?: (?:grp|group|assembly|set))?$/.test(norm(n)))return [n];const parts=[];n.traverse(o=>{if(o!==n&&wheelRe.test(norm(o)))parts.push(o)});return parts.length?parts.filter(o=>!parts.some(p=>{for(let q=o.parent;q&&q!==n;q=q.parent)if(q===p)return true;return false})):[]}).filter(n=>options.nodes?.wheels||!omitted.test(norm(n))&&!inherited(n,/\b(spare|backup|steeringwheel)\b/));
 const clipPool=Array.isArray(options.animations)?options.animations.filter(c=>c?.isAnimationClip||Array.isArray(c?.tracks)):[];
 const trackNodes=c=>new Set(c?.tracks.map(t=>{try{return T.PropertyBinding.parseTrackName(t.name).nodeName}catch{return null}}).filter(Boolean)||[]);
 const animatedNodes=new Set(clipPool.flatMap(c=>[...trackNodes(c)]));
 const rotors=match('rotors',rotorRe).filter(n=>options.nodes?.rotors||!inherited(n,/\b(?:rotor|prop) (?:blur|disc|decal|guard)\b/));
 if(!Array.isArray(options.nodes?.rotors)&&rotors.length)for(const n of nodes)if(n.isBone&&/^(?:tail|tail spin)$/.test(norm(n))&&animatedNodes.has(n.name)&&!rotors.includes(n))rotors.push(n);
 const namedWheelCount=wheels.length;let spatialWheelCount=0;
 const labels=[norm(root),...nodes.slice(0,60).map(norm)].join(' ');
 const inferred=rotors.length||/\b(helicopter|rotorcraft)\b/.test(labels)?'heli':/\b(bike|motorcycle|scooter|moped)\b/.test(labels)||(!/\b(car|coupe|sedan|truck|suv)\b/.test(labels)&&wheels.length===2)?'bike':'car';
 const kind=options.type||inferred;if(!['car','bike','heli'].includes(kind))throw new TypeError('Vehicle type must be car, bike, or heli.');
 const validAxis=(v,d)=>{const a=Array.isArray(v)&&v.length===3&&v.every(Number.isFinite)&&Math.hypot(...v)>.0001?v:d;return new T.Vector3(...a).normalize()};
 const rollAxis=validAxis(options.wheelAxis,[1,0,0]),mainAxis=validAxis(options.rotorAxis,[0,1,0]),tailAxis=validAxis(options.tailRotorAxis,[0,0,1]);
 function bladeAxis(node){const bounds=new T.Box3();node.updateWorldMatrix(true,true);const inv=node.matrixWorld.clone().invert();let count=0;node.traverse(m=>{if(!m.isMesh||!m.geometry||(!/blade/.test(norm(m))&&m!==node))return;m.geometry.computeBoundingBox();const b=m.geometry.boundingBox;if(!b||b.isEmpty())return;const rel=inv.clone().multiply(m.matrixWorld);for(const x of [b.min.x,b.max.x])for(const y of [b.min.y,b.max.y])for(const z of [b.min.z,b.max.z])bounds.expandByPoint(new T.Vector3(x,y,z).applyMatrix4(rel));count++});if(!count||bounds.isEmpty())return null;const v=bounds.getSize(new T.Vector3()).toArray(),a=v.map((n,i)=>[n,i]).sort((x,y)=>x[0]-y[0]);return a[1][0]>.001&&a[0][0]/a[1][0]<.40?['X','Y','Z'][a[0][1]]:null;}
 const axisPlans=new Map(rotors.map(n=>{const tail=inherited(n,/\btail\b/),explicit=tail?options.tailRotorAxis:options.rotorAxis, axis=explicit?null:bladeAxis(n);return [n,{tail,axis,vector:axis?new T.Vector3(axis==='X'?1:0,axis==='Y'?1:0,axis==='Z'?1:0):tail?tailAxis:mainAxis,source:explicit?'override':axis?'blade-geometry':'default'}]}));
 const bounds=new T.Box3().setFromObject(root);const boundsUsable=!bounds.isEmpty();
 function localBox(box){if(box.isEmpty())return null;const out=new T.Box3();for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z])out.expandByPoint(root.worldToLocal(new T.Vector3(x,y,z)));return out;}
 root.updateWorldMatrix(true,false);const localBounds=localBox(bounds);const size=localBounds?.getSize(new T.Vector3())||new T.Vector3(1,.8,2);
 if(kind!=='heli'&&wheels.length===0&&!options.nodes?.wheels&&options.geometryFallback!==false&&localBounds){
  const center=localBounds.getCenter(new T.Vector3()), expected=kind==='bike'?2:4, candidates=new Map();
  for(const n of nodes.filter(n=>n.isMesh).slice(0,180)){
   if(inherited(n,omitted))continue;
   const bounds=localBox(new T.Box3().setFromObject(n));if(!bounds)continue;
   const g=bounds.getSize(new T.Vector3()),c=bounds.getCenter(new T.Vector3());
   if(![g.x,g.y,g.z,c.x,c.y,c.z].every(Number.isFinite)||g.y<size.y*.11||g.y>size.y*.68||g.z<g.y*.64||g.z>g.y*1.42||g.x>Math.min(g.y*.74,size.x*.65)||c.y>localBounds.min.y+size.y*.43)continue;
   const dz=(c.z-center.z)/Math.max(.001,size.z),dx=(c.x-center.x)/Math.max(.001,size.x);
   if(Math.abs(dz)<.19||(kind==='car'&&Math.abs(dx)<.21)||(kind==='bike'&&Math.abs(dx)>.24))continue;
   const key=(dz<0?'rear':'front')+(kind==='car'?(dx<0?'L':'R'):'');
   const score=g.y*g.z/(1+Math.abs(1-g.z/g.y));const prior=candidates.get(key);if(!prior||score>prior.score)candidates.set(key,{n,g,score});
  }
  const picks=[...candidates.values()];const sizes=picks.map(p=>p.g.y);if(picks.length===expected&&Math.min(...sizes)/Math.max(...sizes)>.68){wheels=picks.map(p=>p.n);spatialWheelCount=wheels.length;}
 }
 const landmark=kind==='heli'?[]:wheels;
 const radius=Number.isFinite(options.wheelRadius)&&options.wheelRadius>0?options.wheelRadius:Math.max(.07,Math.min(.55,size.y*(kind==='bike'?.28:.2)));
 const wheelRadii=Object.fromEntries(landmark.map(n=>{const dims=localBox(new T.Box3().setFromObject(n))?.getSize(new T.Vector3());const measured=dims&&Math.min(dims.y,dims.z)*.5;const value=Number.isFinite(options.wheelRadius)&&options.wheelRadius>0?options.wheelRadius:(Number.isFinite(measured)&&measured>.04&&measured<size.y*.60?measured:radius);return [n.uuid||n.name,value]}));
 const wheelAngles=new Map();
 const forward=options.forward==='-Z'?-1:1, tracked=new Map(), proxies=[], materialRestore=[];
 const remember=n=>{if(!tracked.has(n))tracked.set(n,{q:n.quaternion.clone(),visible:n.visible,intensity:n.isLight?n.intensity:null});};
 const bars=kind==='bike'?match('handlebars',/\b(handlebars?|handle bars?|steering stem|steering yoke)\b/).filter(n=>!landmark.includes(n)):[];
 const steeringPivots=new Map();for(const n of landmark){const p=n.parent;if(p&&p!==root&&/\b(steer|steering pivot)\b/.test(norm(p)))steeringPivots.set(n,p);}
 for(const n of [...landmark,...rotors,...bars,...steeringPivots.values()])remember(n);
 const recognizedClips=kind==='heli'&&options.embeddedAnimation!==false?{idle:clipPool.find(c=>/idle|park|stand/i.test(c.name)),flight:clipPool.find(c=>/fly|flight|hover/i.test(c.name))}:{};
 const player=(recognizedClips.idle||recognizedClips.flight)?new T.AnimationMixer(root):null;
 const take=Object.fromEntries(Object.entries(recognizedClips).filter(([,c])=>c).map(([key,c])=>[key,{clip:c,action:player.clipAction(c),nodes:trackNodes(c)}]));
 let activeTake=null;
 function embeddedFlight(flying,dt){if(!player)return null;const next=(flying?take.flight:take.idle)||take.idle||take.flight;
  if(activeTake!==next){const prev=activeTake;next.action.reset().setEffectiveWeight(1).play();if(prev){prev.action.crossFadeTo(next.action,.20,false);}activeTake=next;}player.update(dt);return next.nodes;}
 const lamps={};const lampPatterns={head:/\b(headlights?|headlamps?|head lights?|head lamps?|front lights?|front lamps?)\b/,tail:/\b(tail lights?|taillights?|rear lights?|rear lamps?|brake lights?|brakelights?|stop lamps?)\b/,left:/\b(left indicator|indicator left|left turn|turn left|blinker left|left blinker)\b/,right:/\b(right indicator|indicator right|right turn|turn right|blinker right|right blinker)\b/};
 for(const key of Object.keys(lampPatterns)){
  lamps[key]=match(key,lampPatterns[key]).flatMap(n=>{const out=[];n.traverse(x=>{if(x.isLight||(x.isMesh&&!/metal|housing|bracket|trim|bumper|bezel|cover/.test(norm(x))))out.push(x)});return out});
  for(const n of lamps[key]){remember(n);if(n.isMesh&&n.material){const orig=n.material, clone=m=>m?.clone?.()||m;const local=Array.isArray(orig)?orig.map(clone):clone(orig);if(local!==orig){n.material=local;materialRestore.push([n,orig,local])}}}
 }
 if(options.proxyLights!==false&&boundsUsable){
  root.updateWorldMatrix(true,false);const shell=kind==='heli'?nodes.find(n=>/\b(fuselage|airframe|body)\b/.test(norm(n))&&n.isMesh):null;
  const local=(shell?localBox(new T.Box3().setFromObject(shell)):null)||localBounds;
  const span=local.getSize(new T.Vector3()), center=local.getCenter(new T.Vector3()), width=kind==='bike'?.19:.33;
  const front=forward>0?local.max.z:local.min.z, rear=forward>0?local.min.z:local.max.z, H=local.min.y+span.y*.45;
  const layout=kind==='bike'?[['head',0,front,0xffe6b2],['tail',0,rear,0xff3623],['left',1,rear,0xffa423],['right',-1,rear,0xffa423]]:kind==='heli'?[['head',0,front,0xe8f2ff],['tail',0,rear,0xe8f2ff],['navPort',1,center.z,0xff2626],['navStarboard',-1,center.z,0x37ff79]]:[['head',-1,front,0xffe6b2],['head',1,front,0xffe6b2],['tail',-1,rear,0xff3623],['tail',1,rear,0xff3623],['left',1,rear,0xffa423],['right',-1,rear,0xffa423]];
  for(const [key,sign,z,color] of layout){
   lamps[key]??=[];
   if(lamps[key].some(n=>!proxies.includes(n)))continue;
   const n=new T.Mesh(box,new T.MeshBasicMaterial({color}));const nav=key.startsWith('nav');const offset=nav?span.x*.52:sign*span.x*width;
   n.position.set(center.x+(nav?sign*offset:offset),H,z+(nav?0:(key==='head'?forward:-forward)*Math.max(.008,span.z*.006)));n.scale.set(Math.max(.02,span.x*.075),Math.max(.02,span.y*.05),Math.max(.01,span.z*.008));n.visible=false;root.add(n);lamps[key].push(n);proxies.push(n);
  }
 }
 const original={p:root.position.clone(),q:root.quaternion.clone()};
 const pose0={x:root.rotation.x,y:root.rotation.y,z:root.rotation.z,height:root.position.y,px:root.position.x,pz:root.position.z};
 let takeSeconds=0,takeFrames=0,paused=false,heading=pose0.y,driftYaw=0,lateral=0,wheelie=0,beamLevel=0,drifting=false;
 const wheelRole=(role)=>new RegExp("^(?:wheel|tire|tyre|rim|whl) "+role+"$");
 const rearWheel=kind==='bike'?landmark.find(n=>(inherited(n,/\b(rear|back|rr|rl)\b/)||inherited(n,wheelRole("r")))):null;
 const rearZ=rearWheel?root.worldToLocal(rearWheel.getWorldPosition(new T.Vector3())).z*forward:(localBounds?.min.z||-.65)*forward;
 const rearLever=Math.max(.20,Math.abs(rearZ));
 const beams=[];
 if(kind!=='heli'&&options.headlightBeams!==false&&localBounds){
  const d=localBounds.getSize(new T.Vector3()),c=localBounds.getCenter(new T.Vector3()),front=forward>0?localBounds.max.z:localBounds.min.z;
  for(const side of kind==='bike'?[0]:[-1,1]){
   const light=new T.SpotLight(0xffefcc,0,Math.max(9,d.z*5.5),.25,.52,1.7);
   light.userData.lowRange=light.distance;light.name='SheruImportedHeadlightBeam';light.castShadow=false;light.visible=false;
   light.position.set(c.x+side*d.x*.31,localBounds.min.y+d.y*.48,front+forward*.05);
   light.target.position.set(light.position.x+side*.30,localBounds.min.y+.03,front+forward*Math.max(7,d.z*4));
   root.add(light,light.target);beams.push(light);
  }
 }
 function beamPower(level){for(const light of beams){light.intensity=level*(command.highBeam?11:7);light.angle=command.highBeam?.18:.25;light.distance=(command.highBeam?1.55:1)*light.userData.lowRange;light.visible=level>.01;}}let speed=0,rpm=0,brake=0,pitch=0,roll=0,lift=0,spin=0,wheelPhase=0,steerState=0,disposed=false;
 const defaults={engine:false,throttle:0,steer:0,brake:false,lights:false,left:false,right:false,altitude:0,drift:false,driftStrength:1,wheelie:false,night:false,wheelieStrength:1,highBeam:false,beamStrength:1};const command={...defaults};
 const max=Number.isFinite(options.maxSpeed)&&options.maxSpeed>0?options.maxSpeed:(kind==='heli'?4.5:kind==='bike'?3.4:4.1);
 const tuning=(key,otherwise,lo,hi)=>Number.isFinite(options[key])?Math.min(hi,Math.max(lo,options[key])):otherwise;
 const accelRate=tuning('acceleration',kind==='bike'?4.1:kind==='heli'?3.2:3.5,.35,12);
 const coastRate=tuning('coastDrag',kind==='heli'?.65:1.25,.15,8);
 const brakeRate=tuning('brakeRate',8,.5,20);
 const steerAxis=validAxis(options.steerAxis,[0,1,0]);
 const frontWheel=new Set(Array.isArray(options.nodes?.frontWheels)?options.nodes.frontWheels.map(n=>typeof n==='string'?landmark.find(x=>x.name===n):n).filter(n=>landmark.includes(n)):landmark.filter(n=>(inherited(n,/\b(front|fr|fl|lf|rf)\b/)||inherited(n,wheelRole("f")))));
 const moveToward=(from,to,step)=>from+Math.max(-step,Math.min(step,to-from));
 function setLamps(list,on,brightness,color){for(const n of list){if(n.isLight){const initial=tracked.get(n)?.intensity||1;n.intensity=on?initial*brightness:0;continue}if(proxies.includes(n)){n.visible=on;continue}for(const m of Array.isArray(n.material)?n.material:[n.material])if(m?.emissive?.setHex){m.emissive.setHex(on?color:0);m.emissiveIntensity=on?brightness:0;}}}
 const report={rigDetail:{
  rollingWheelNodes:landmark.map(n=>n.name),
  steerableWheelNodes:[...frontWheel].map(n=>n.name),
  wheeliePivotNode:rearWheel?.name||null,
  wheelieLever:kind==='bike'?rearLever:null,
  mainRotorNodes:rotors.filter(n=>!axisPlans.get(n).tail).map(n=>n.name),
  tailRotorNodes:rotors.filter(n=>axisPlans.get(n).tail).map(n=>n.name)
 },type:kind,wheels:landmark.length,rotors:rotors.length,detection:{wheelSource:options.nodes?.wheels?'manual':spatialWheelCount?'spatial':namedWheelCount?'name':'none',rotorSource:options.nodes?.rotors?'manual':rotors.length?'name':'none',wheelNodes:landmark.map(n=>n.name||n.uuid||'(unnamed)'),rotorNodes:rotors.map(n=>n.name||n.uuid||'(unnamed)')},lights:Object.fromEntries(Object.entries(lamps).map(([k,n])=>[k,n.length])),proxyLights:proxies.length,headlightBeams:beams.length,wheelRadius:radius,measuredWheelRadii:{...wheelRadii},steerableWheels:frontWheel.size,steeringPivotNodes:[...new Set(steeringPivots.values())].map(n=>n.name),handlebarNodes:bars.map(n=>n.name),rotorAxes:[...axisPlans].map(([n,p])=>({node:n.name,axis:p.vector.toArray(),source:p.source})),embeddedClips:Object.fromEntries(Object.entries(take).map(([k,t])=>[k,t.clip.name])),rigStatus:kind!=='heli'&&landmark.length===0&&nodes.filter(n=>n.isMesh).length===1?'single-mesh-no-wheel-rig':'part-based',warnings:[]};
 if(kind!=='heli'&&landmark.length<(kind==='bike'?2:4))report.warnings.push(report.rigStatus==='single-mesh-no-wheel-rig'?'This single-mesh model has no separately detected wheel nodes. Vehicle motion still works, but wheel spin needs a split or rigged asset.':'Some wheel nodes were not recognized; pass nodes.wheels and wheelAxis for this asset.');
 if(kind==='heli'&&!rotors.length)report.warnings.push('No rotor nodes recognized; pass nodes.rotors and rotorAxis for this asset.');
 if((kind==='heli'?['head','tail','navPort','navStarboard']:['head','tail','left','right']).some(key=>!lamps[key]?.length))report.warnings.push('Some lamp channels are unmapped; pass named lamp nodes for this asset.');
 const state=()=>({type:kind,paused,takeSeconds,takeFrames,drifting,driftYaw,lateralSpeed:lateral,tireScrub:Math.min(1,Math.abs(lateral)/1.4),wheelieAngle:wheelie,beamIntensity:beamLevel,speed,rpm:Math.round(rpm),braking:brake>.08,suspension:{pitch,roll},steering:steerState,gear:Math.abs(speed)>.06?(speed<0?'reverse':'forward'):'neutral',lift,sound:{engineGain:Math.min(1,rpm/3300),enginePitch:rpm>20?.72+.61*Math.min(1,rpm/3300):0,tireGain:kind==='heli'?0:Math.min(1,Math.abs(speed)/max*.62+Math.abs(lateral)*.54),brakeGain:kind==='heli'?0:brake,rotorGain:kind==='heli'?Math.min(1,spin/28):0}});
 const set=v=>{if(disposed||!v||typeof v!=='object')return false;for(const k of ['engine','brake','lights','left','right','drift','wheelie','night','highBeam'])if(typeof v[k]==='boolean')command[k]=v[k];for(const k of ['throttle','steer'])if(Number.isFinite(v[k]))command[k]=Math.max(-1,Math.min(1,v[k]));for(const k of ['wheelieStrength','beamStrength'])if(Number.isFinite(v[k]))command[k]=Math.max(0,Math.min(1,v[k]));if(Number.isFinite(v.driftStrength))command.driftStrength=Math.max(0,Math.min(1,v.driftStrength));if(Number.isFinite(v.altitude))command.altitude=Math.max(0,Math.min(20,v.altitude));return true;};
 function step(dt,ms){
  if(paused||disposed)return;
  const helicopter=kind==='heli',requested=command.engine&&!command.brake?command.throttle*max:0,before=speed;
  const changingDirection=!helicopter&&Math.abs(speed)>.06&&requested*speed<0;
  const tractionLoss=drifting?Math.min(.24,Math.abs(lateral)*.10):0;
  const target=changingDirection?0:requested*(1-tractionLoss);
  const rate=command.brake||changingDirection?brakeRate:Math.abs(target)<.001?coastRate:accelRate;
  speed=moveToward(speed,target,rate*dt);
  const acceleration=dt>0?(Math.abs(speed)-Math.abs(before))/dt:0;
  brake=ease(brake,command.brake||changingDirection?1:Math.max(0,Math.min(1,-acceleration/5)),8,dt);
  const desiredLift=helicopter&&command.engine?command.altitude:0;lift=ease(lift,desiredLift,1.5,dt);
  const moving=!helicopter||lift>.08;
  const ratio=Math.min(1,Math.abs(speed)/max),steerLimit=helicopter?1:1-.58*ratio*ratio;
  steerState=ease(steerState,command.steer*steerLimit,8,dt);
  const turn=steerState*Math.min(1,Math.abs(speed)/1.6)*Math.sign(speed||1);
  drifting=kind==='car'&&command.drift&&command.driftStrength>0&&!command.brake&&speed>(drifting?1.22:1.65)&&Math.abs(turn)>(drifting?.065:.13);
  driftYaw=ease(driftYaw,drifting?Math.max(-.48,Math.min(.48,turn*.79))*command.driftStrength:0,drifting?4.5:6.5,dt);
  const slide=-Math.sin(driftYaw)*speed*.72;
  lateral=ease(lateral,drifting?Math.max(-1.18,Math.min(1.18,slide)):0,5.2,dt);
  if(moving){heading+=turn*dt*(helicopter?.68:kind==='bike'?1.15:.92);root.rotation.y=heading+driftYaw;
   root.position.x+=(Math.sin(heading)*speed+Math.cos(heading)*lateral)*dt*forward;
   root.position.z+=(Math.cos(heading)*speed-Math.sin(heading)*lateral)*dt*forward;
  }
  const lifted=kind==='bike'&&command.wheelie&&command.engine&&!command.brake&&speed>.85&&command.throttle>.42;
  wheelie=ease(wheelie,lifted?Math.min(.32,.12+command.throttle*.23)*command.wheelieStrength*(1-.55*Math.abs(steerState)):0,lifted?4:command.brake?10:5.5,dt);
  beamLevel=ease(beamLevel,command.night&&command.lights&&beams.length?command.beamStrength:0,10,dt);beamPower(beamLevel);
  pitch=ease(pitch,helicopter?-Math.max(-.12,Math.min(.12,speed*.027)):Math.max(-.065,Math.min(.09,-acceleration*.014)),8,dt);
  roll=ease(roll,-turn*(helicopter?.15:kind==='bike'?.31:.06),6,dt);
  root.rotation.x=pose0.x+pitch-wheelie*forward;root.rotation.z=pose0.z+roll;root.position.y=pose0.height+lift+Math.sin(wheelie)*rearLever;

  for(const n of landmark){const angle=((wheelAngles.get(n)||0)+speed*dt/(wheelRadii[n.uuid||n.name]||radius)*forward)%(2*Math.PI);wheelAngles.set(n,angle);n.quaternion.copy(tracked.get(n).q);if(frontWheel.has(n)){const pivot=steeringPivots.get(n)||n;pivot.quaternion.copy(tracked.get(pivot).q);pivot.rotateOnAxis(steerAxis,(steerState*.45-driftYaw*.72)*forward);}n.rotateOnAxis(rollAxis,angle);}
  spin=ease(spin,helicopter&&(command.engine||lift>.1)?28:0,2.4,dt);
  const drivenByClip=embeddedFlight(helicopter&&(command.engine||lift>.1),dt);
  for(const n of bars){n.quaternion.copy(tracked.get(n).q);n.rotateOnAxis(steerAxis,steerState*.45*forward);}
  for(const n of rotors){if(drivenByClip?.has(n.name))continue;const plan=axisPlans.get(n);n.rotateOnAxis(plan.vector,spin*dt*(plan.tail?3.1:1));}
  rpm=ease(rpm,command.engine?850+2450*Math.min(1,Math.abs(speed)/max):0,5,dt);
  takeSeconds+=dt;takeFrames++;
  const blink=Math.floor(takeSeconds/.34)%2===0;
  setLamps(lamps.head,command.lights,1,0xffe6b2);setLamps(lamps.tail,command.lights||brake>.08,brake>.08?2:1,0xff3623);setLamps(lamps.left,command.left&&blink,1,0xffa423);setLamps(lamps.right,command.right&&blink,1,0xffa423);setLamps(lamps.navPort||[],command.lights,1,0xff2626);setLamps(lamps.navStarboard||[],command.lights,1,0x37ff79);
 }
 function reset(){if(disposed)return false;
  Object.assign(command,defaults);speed=rpm=brake=pitch=roll=lift=spin=steerState=wheelPhase=0;takeSeconds=takeFrames=0;paused=false;heading=pose0.y;driftYaw=lateral=wheelie=beamLevel=0;drifting=false;beamPower(0);
  if(player){player.stopAllAction();activeTake=null;}wheelAngles.clear();
  for(const [n,o] of tracked){n.quaternion.copy(o.q);n.visible=o.visible;}
  root.position.set(pose0.px,pose0.height,pose0.pz);root.rotation.set(pose0.x,pose0.y,pose0.z,root.rotation.order);
  for(const group of Object.values(lamps))setLamps(group,false,0,0);
  return true;
 }
 function place(value){if(disposed||!value||typeof value!=='object')return false;
  const keepPaused=value.keepPaused??false;if(typeof keepPaused!=='boolean')return false;
  const stayPaused=keepPaused&&paused;
  const keys=['x','y','z','heading'];if(!keys.some(k=>Object.hasOwn(value,k))||keys.some(k=>Object.hasOwn(value,k)&&!Number.isFinite(value[k])))return false;
  if(Object.hasOwn(value,'x'))pose0.px=value.x;if(Object.hasOwn(value,'y'))pose0.height=value.y;
  if(Object.hasOwn(value,'z'))pose0.pz=value.z;if(Object.hasOwn(value,'heading'))pose0.y=value.heading;
  const ok=reset();if(ok&&stayPaused)paused=true;return ok;
 }
 function pause(on=true){if(disposed||typeof on!=='boolean')return false;paused=on;return true;}
 const controls=()=>({...command});
 function shot(){const yaw=root.rotation.y,x=root.position.x,y=root.position.y,z=root.position.z;const point=(side,up,along)=>({x:x+Math.cos(yaw)*side+Math.sin(yaw)*along*forward,y:y+up,z:z-Math.sin(yaw)*side+Math.cos(yaw)*along*forward});const span=Math.max(1,size.z),height=Math.max(.4,size.y);return {position:{x,y,z},heading:yaw,overhead:point(0,span*1.6,0),low:point(span*.62,height*.12,span*.75),rearQuarter:point(span*.76,height*.65,-span),frontQuarter:point(-span*.76,height*.65,span),orbit:(angle=0)=>point(Math.sin(angle)*span,height*.7,-Math.cos(angle)*span),dimensions:{width:size.x,height:size.y,length:size.z},chase:point(0,height*.85,-span*1.25),side:point(span*.85,height*.55,0),front:point(0,height*.55,span*1.25),target:point(0,height*.33,0)};}
 function handoffShot(options={}){if(disposed||!options||typeof options!=='object')return null;
  const {cue='board',side='left',anchor='placement'}=options;
  if(!['board','dismount'].includes(cue)||!['left','right'].includes(side)||!['placement','live'].includes(anchor))return null;
  const placed=anchor==='placement', yaw=placed?pose0.y:root.rotation.y;
  const x=placed?pose0.px:root.position.x,y=placed?pose0.height:root.position.y,z=placed?pose0.pz:root.position.z;
  const lateral=side==='left'?1:-1, span=Math.max(1,size.z),width=Math.max(.45,size.x),height=Math.max(.45,size.y);
  const point=(across,up,along)=>({x:x+Math.cos(yaw)*across+Math.sin(yaw)*along*forward,y:y+up,z:z-Math.sin(yaw)*across+Math.cos(yaw)*along*forward});
  return {cue,side,anchor,position:point(lateral*Math.max(width,span*.7),height*(cue==='board'?1.05:1.18),span*(cue==='board'?-.64:.52)),target:point(lateral*width*(cue==='board'?.18:.45),height*.58,0),fov:cue==='board'?42:46};
 }
 function handoffTransition(from,to,options={}){if(!options||typeof options!=='object')return null;
  const duration=options.durationSeconds, timed=duration!==undefined;
  const arc=options.arcOffset===undefined?0:options.arcOffset;if(!Number.isFinite(arc))return null;
  const pace=options.arcPacing===undefined?'parametric':options.arcPacing;if(!['parametric','distance'].includes(pace))return null;
  const easing=options.easing===undefined?'smoothstep':options.easing;
  const aimStart=options.aimStart===undefined?0:options.aimStart,aimEnd=options.aimEnd===undefined?1:options.aimEnd;
  if(!Number.isFinite(aimStart)||!Number.isFinite(aimEnd)||aimStart<0||aimEnd>1||aimStart>=aimEnd)return null;
  const splitAim=aimStart!==0||aimEnd!==1;
  const lensStart=options.lensStart===undefined?0:options.lensStart,lensEnd=options.lensEnd===undefined?1:options.lensEnd;
  if(!Number.isFinite(lensStart)||!Number.isFinite(lensEnd)||lensStart<0||lensEnd>1||lensStart>=lensEnd)return null;
  const splitLens=lensStart!==0||lensEnd!==1;
  const lensMode=options.lensInterpolation===undefined?'fov':options.lensInterpolation;
  if(!['fov','focal-length'].includes(lensMode))return null;
  const lensEasing=options.lensEasing===undefined?easing:options.lensEasing;
  const curves=['smoothstep','linear','ease-in','ease-out','ease-in-out','smootherstep'];
  if(!curves.includes(easing)||!curves.includes(lensEasing))return null;
  const curve=(u,mode=easing)=>mode==='smootherstep'?u*u*u*(10+u*(-15+6*u)):mode==='linear'?u:mode==='ease-in'?u*u:mode==='ease-out'?u*(2-u):mode==='ease-in-out'?(u<.5?2*u*u:1-2*(1-u)*(1-u)):u*u*(3-2*u);
  if(timed&&(!Number.isFinite(duration)||duration<=0))return null;
  const a=handoffShot(from),b=handoffShot(to);if(!a||!b)return null;
  const blend=(x,y,t)=>x+(y-x)*t;
  const focal=lensMode==='focal-length',rad=Math.PI/360;
  const fa=focal?1/Math.tan(a.fov*rad):0,fb=focal?1/Math.tan(b.fov*rad):0;
  const lensValue=t=>!focal?blend(a.fov,b.fov,t):t<=0?a.fov:t>=1?b.fov:Math.atan(1/blend(fa,fb,t))/rad;
  const point=(x,y,t)=>({x:blend(x.x,y.x,t),y:blend(x.y,y.y,t),z:blend(x.z,y.z,t)});
  const dx=b.position.x-a.position.x,dz=b.position.z-a.position.z,length=Math.hypot(dx,dz);
  const cameraPoint=t=>{const p=point(a.position,b.position,t);if(arc&&length>1e-8){const offset=4*t*(1-t)*arc;p.x-=dz/length*offset;p.z+=dx/length*offset;}return p;};
  const distances=[0], resolution=64;
  if(pace==='distance'&&arc&&length>1e-8){
   const dy=b.position.y-a.position.y,scale=Math.max(Math.abs(dx),Math.abs(dy),Math.abs(dz),Math.abs(arc));
   const chord=Math.hypot(dx/scale,dy/scale,dz/scale),bend=arc/scale;
   for(let i=0;i<resolution;i++)distances.push(distances[i]+Math.hypot(chord,4*bend*(1-2*(i+.5)/resolution)));
  }
  const pathTime=t=>{if(distances.length===1||t<=0||t>=1)return t;
   const want=t*distances[resolution];let lo=0,hi=resolution;
   while(hi-lo>1){const mid=(lo+hi)>>1;if(distances[mid]<want)lo=mid;else hi=mid;}
   return (lo+(want-distances[lo])/(distances[hi]-distances[lo]))/resolution;
  };
  return progress=>{if(disposed||!Number.isFinite(progress))return null;
   const u=Math.max(0,Math.min(1,timed?progress/duration:progress)),t=curve(u);
   const aimT=splitAim?curve(Math.max(0,Math.min(1,(u-aimStart)/(aimEnd-aimStart)))):t;
   const lensT=splitLens?curve(Math.max(0,Math.min(1,(u-lensStart)/(lensEnd-lensStart))),lensEasing):lensEasing===easing?t:curve(u,lensEasing);
   const lensEdge=splitLens?(u<=lensStart?a:u>=lensEnd?b:null):null;
   const aimEdge=splitAim?(u<=aimStart?a:u>=aimEnd?b:null):null;
   const edge=easing==='smootherstep'||arc?(u===0?a:u===1?b:null):null;
   return {position:edge?{...edge.position}:cameraPoint(pathTime(t)),target:aimEdge?{...aimEdge.target}:edge?{...edge.target}:point(a.target,b.target,aimT),fov:lensEdge?lensEdge.fov:edge?edge.fov:lensValue(lensT),progress:u,...(timed?{elapsedSeconds:u*duration,durationSeconds:duration,complete:u===1}:{})};
  };
 }
 function handoffSequence(cues,segments){
  if(disposed||!Array.isArray(cues)||!Array.isArray(segments)||cues.length<2||segments.length!==cues.length-1)return null;
  const shots=Array.from(cues,cue=>handoffShot(cue));if(shots.some(shot=>!shot))return null;
  let total=0,hasHolds=false;const spans=[];
  for(let i=0;i<segments.length;i++){const spec=segments[i],duration=spec?.durationSeconds,hold=spec?.holdSeconds===undefined?0:spec.holdSeconds;
   if(!Number.isFinite(duration)||duration<=0||!Number.isFinite(hold)||hold<0)return null;
   const sample=handoffTransition(cues[i],cues[i+1],spec),end=total+duration;
   if(!sample||!Number.isFinite(end)||end<=total)return null;
   const holdEnd=end+hold;if(!Number.isFinite(holdEnd)||(hold>0&&holdEnd<=end))return null;
   spans.push({start:total,end,holdEnd,duration,sample});total=holdEnd;hasHolds||=hold>0;
  }
  return seconds=>{if(disposed||!Number.isFinite(seconds))return null;
   const elapsed=Math.max(0,Math.min(total,seconds));
   const index=spans.findIndex(span=>elapsed<=span.holdEnd),span=spans[index];
   const boundary=elapsed===span.start?shots[index]:elapsed>=span.end?shots[index+1]:null;
   const frame=boundary?{position:{...boundary.position},target:{...boundary.target},fov:boundary.fov}:span.sample(elapsed-span.start);
   return {position:frame.position,target:frame.target,fov:frame.fov,elapsedSeconds:elapsed,durationSeconds:total,segmentIndex:index,segmentProgress:elapsed>=span.end?1:Math.max(0,Math.min(1,(elapsed-span.start)/span.duration)),complete:elapsed===total,...(hasHolds?{holding:elapsed>=span.end&&elapsed<span.holdEnd}:{})};
  };
 }
 const record={root,step,reset};imports.add(record);
 function detach(options={}){if(disposed||options?.restorePose&&options?.restorePlacement)return false;disposed=true;imports.delete(record);if(player){player.stopAllAction();player.uncacheRoot(root);}for(const [n,initial] of tracked){n.quaternion.copy(initial.q);n.visible=initial.visible;if(n.isLight)n.intensity=initial.intensity;}for(const [n,orig,local] of materialRestore){n.material=orig;const original=Array.isArray(orig)?orig:[orig];for(const m of Array.isArray(local)?local:[local])if(m&&!original.includes(m))m.dispose?.();}for(const n of proxies){root.remove(n);n.material.dispose()}for(const light of beams){root.remove(light,light.target);light.dispose?.();}for(const [n,old,next,cs,rs] of appearanceOriginal){n.material=old;n.castShadow=cs;n.receiveShadow=rs;for(const m of [].concat(next))if(m&&!([].concat(old)).includes(m))m.dispose();}if(options?.restorePose){root.position.copy(original.p);root.quaternion.copy(original.q);}else if(options?.restorePlacement){root.position.set(pose0.px,pose0.height,pose0.pz);root.rotation.set(pose0.x,pose0.y,pose0.z,root.rotation.order);}return true;}
 return {set,state,reset,place,pause,controls,shot,handoffShot,handoffTransition,handoffSequence,appearanceState,detach,report};
}
window.SheruVehicles={attachGLB,horn,speedLimit,hold,hazardLights,resetTake,audioMix,cameraPreset,driveOff,pickBike,helicopterApproach,brakeCue,pose,camera,lampState,helicopter,telemetry(){return units.map(v=>({type:v.bike?'bike':'car',index:v.i,speed:v.speed,rpm:Math.round(v.rpm)}))},set(values){for(const k of Object.keys(cue))if(Object.hasOwn(values,k)&&[true,false].includes(values[k]))cue[k]=values[k];if(values.flight===null)cue.flight=null;if(Object.hasOwn(values,'drive')&&!values.drive)carCues.clear();if(Object.hasOwn(values,'flight')){approach=null;h.position.x=-6;h.position.z=-9;}return {...cue}},state(){return {...cue}}};
})();
                            
