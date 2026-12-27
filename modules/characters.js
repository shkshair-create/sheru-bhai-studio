function person(x,z,m,lion){let p=G(x,0,z),k=lion?1.24:.87;p.scale.setScalar(k);E(0,1.19,0,.36,.49,.25,m,p);for(let n of [-1,1]){B(n*.16,.38,0,.24,.72,.25,m,p);E(n*.16,.1,.07,.13,.1,.22,black,p);E(n*.4,1.14,0,.13,.36,.14,m,p).rotation.z=n*.17;E(n*.46,.84,.01,.083,.11,.09,fur,p)}E(0,1.84,.015,.28,.34,.27,lion?fur:muzzle,p);if(!lion){E(0,2.04,.01,.27,.11,.25,m,p);return p}let locks=new T.InstancedMesh(sph,M(0xffffff),48),o=new T.Object3D;for(let j=0;j<48;j++){let a=j*Math.PI/12,row=j>=24;o.position.set(Math.sin(a)*(row?.28:.33),1.84+Math.cos(a)*(row?.33:.36)-(row?.05:0),row?.03:-.10);o.scale.set(.067+rand()*.027,.14+rand()*.095,.09+rand()*.04);o.rotation.z=-a*.44;o.updateMatrix();locks.setMatrixAt(j,o.matrix);locks.setColorAt(j,new T.Color(['#9b744d','#d2b18a','#ebd0a8','#b48d62'][j%4]))}locks.castShadow=true;p.add(locks);for(let n of [-1,1]){E(n*.24,2.07,.09,.10,.12,.08,fur,p);E(n*.095,1.75,.242,.12,.10,.118,muzzle,p);E(n*.133,1.93,.245,.146,.084,.056,black,p);E(n*.133,1.932,.269,.121,.065,.04,glass,p);B(n*.115,1.29,.232,.075,.38,.022,white,p).rotation.z=n*.53;B(n*.108,1.3,.25,.015,.35,.015,gold,p).rotation.z=n*.53;B(n*.2,1.07,.209,.135,.03,.02,gold,p);B(n*.44,.93,.095,.15,.036,.11,gold,p)}B(0,1.94,.285,.11,.025,.025,black,p);E(0,1.80,.345,.076,.043,.037,black,p);E(0,1.68,.23,.12,.068,.09,muzzle,p);for(let i=0;i<3;i++)E(0,1.20-i*.085,.25,.023,.023,.018,gold,p);return p}let hero=person(0,4,white,true);person(-4.3,1.4,M(0x66913e));person(4.5,.1,black);person(5.6,-.1,black);

// Character pose samplers: pure functions; the story controller chooses when to apply them.
const sheruCharacterPoses=(()=>{
 const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)};
 function castPose(t,id,w){const p=t*2*Math.PI*(1.45+.76*w[2])+.41*id,a=.48*w[1]+.94*w[2],g=w[1]+w[2],l=Math.sin(p),r=-l;return {legs:[l*a,r*a],knees:[Math.max(0,-l)*a,Math.max(0,-r)*a],arms:[r*a*.72,l*a*.72-w[3]*(1.75+.16*Math.sin(t*8))],elbow:w[3]*(.74+.38*Math.sin(t*10)),bob:.018*Math.sin(t*2+id)+g*.045*Math.cos(2*p),jaw:w[4]*Math.pow(.5+.5*Math.sin(t*18+Math.sin(t*5)),2),lean:-.17*w[2]}}
 function actingPose(mode,t,id){const u=Math.max(0,t-id*.04),e=ease(u*3)*ease((2.6-u)*3),a=Math.sin(u*12);return {y:mode===6?25*e:mode===0?2.5*a*e:0,turn:mode===5?2*Math.PI*ease(u/2.4):0,arm:mode===3?40*Math.sin(Math.PI*ease(u/1.3))*e:mode===1?-16*e:0,foot:mode===4?28*Math.sin(Math.PI*ease(u/1.5))*e:mode===6?10*e:0,eye:mode===1?1+e:mode===2?1-.65*e:mode===7?1-.95*Math.pow(Math.max(0,a),8)*e:1,jaw:mode===0?2+4*(1+a)*e:mode===1?2+7*e:2,gaze:mode===7?4*Math.sin(u*4)*e:0}}
 function blocking(mode,t){const u=clamp(t/1.6),air=4*u*(1-u),p=ease(u),a=p*Math.PI/2;return {height:mode<2?air*(mode===0?48:65):0,pitch:mode===1?2*Math.PI*ease((u-.12)/.76):0,x:mode===2?115*Math.sin(a):mode===3?95*(2*u-u*u):0,z:mode===2?115*(1-Math.cos(a)):0,yaw:mode===2?a:0,squash:mode<2?.18*Math.sin(Math.PI*clamp((t-1.6)/.36)):0,stride:mode>=2?Math.sin(t*12)*clamp(t*8)*(1-p):0}}
 return Object.freeze({castPose,actingPose,blocking});
})();


// Batch 4: timed dialogue, combined locomotion, path following and entrance styling.
const sheruStoryMotion=(()=>{
 const unit=x=>Math.min(1,Math.max(0,x));
 const smooth=x=>{x=unit(x);return x*x*(3-2*x)};
 // Cues are sorted {time, jaw, round, wide} samples in seconds; zero outside the line.
 function mouth(t,cues=[]){let zero={jaw:0,round:0,wide:0};if(!cues.length||t<cues[0].time||t>cues.at(-1).time)return zero;let i=cues.findIndex(c=>c.time>=t),a=cues[Math.max(0,i-1)],b=cues[i],h=a===b?1:smooth((t-a.time)/(b.time-a.time));for(const k of Object.keys(zero))zero[k]=unit((a[k]||0)*(1-h)+(b[k]||0)*h);return zero}
 function walkTalk(t,id,walk,cues,lineTime=t){const pose=sheruCharacterPoses.castPose(t,id,[1-unit(walk),unit(walk),0,0,0]);return {...pose,...mouth(lineTime,cues)}}
 // One cubic Bézier segment; pass normalized distance from the shot controller for pacing.
 function path(points,u){u=unit(u);const v=1-u,[a,b,c,d]=points;const point=k=>v*v*v*a[k]+3*v*v*u*b[k]+3*v*u*u*c[k]+u*u*u*d[k];const tangent=k=>v*v*(b[k]-a[k])+2*v*u*(c[k]-b[k])+u*u*(d[k]-c[k]);let dx=tangent(0),dz=tangent(1);if(Math.hypot(dx,dz)<1e-8){dx=d[0]-a[0];dz=d[1]-a[1]}return {x:point(0),z:point(1),yaw:Math.atan2(dx,dz)}}
 function swagger(t,id,strength){const s=unit(strength),p=sheruCharacterPoses.castPose(t,id,[0,1,0,0,0]),cycle=t*2*Math.PI*1.45+.41*id;return {...p,hipSway:.035*s*Math.sin(cycle),shoulderRoll:-.085*s*Math.sin(cycle),headYaw:.045*s*Math.sin(cycle*.5)}}
 return Object.freeze({mouth,walkTalk,path,swagger});
})();


// Batch 5: continuous shot-level motion samplers. Angles are radians.
const sheruShotMotion=(()=>{
 const unit=x=>Math.max(0,Math.min(1,x)),smooth=x=>{x=unit(x);return x*x*(3-2*x)},mix=(a,b,w)=>a+(b-a)*w;
 // phase is accumulated cycles (not clock time multiplied by the current speed).
 function run(phase,intensity=1){const s=unit(intensity),p=phase*Math.PI*2,w=Math.sin(p),lift=q=>smooth(Math.max(0,Math.cos(q)));return {hip:[.94*w*s,-.94*w*s],knee:[1.22*lift(p)*s,1.22*lift(p+Math.PI)*s],elbow:[.95-.22*w*s,.95+.22*w*s],arm:[-.65*w*s,.65*w*s],pelvisLift:(.025+.045*Math.sin(p)**2)*s,lean:.18*s}}
 // Seat-relative pose; reverse the same curve for a stand without a boundary snap.
 function seat(t,duration,rising=false){const r=smooth(t/Math.max(duration,.001)),w=rising?1-r:r,b=4*w*(1-w);return {weight:w,pelvisDown:.42*w,pelvisBack:.18*w,torsoForward:.10*w+.27*b,hipFlex:1.32*w,kneeFlex:1.48*w,reach:.28*b}}
 // Blend explicit reaction channels independently of locomotion.
 function reaction(a,b,t,duration){const w=smooth(t/Math.max(duration,.001)),out={};for(const k of ['brow','eyes','smile','jaw','headPitch','headRoll'])out[k]=mix(a[k]??0,b[k]??0,w);return out}
 // Eased shortest-arc head cue, bounded relative to body direction.
 function look(from,to,t,duration,limit=.75){const arc=Math.atan2(Math.sin(to-from),Math.cos(to-from)),bound=x=>Math.max(-limit,Math.min(limit,x));return mix(bound(from),bound(from+arc),smooth(t/Math.max(duration,.001)))}
 return Object.freeze({run,seat,reaction,look});
})();


// Batch 6: dialogue blocking, independent from camera and scenery.
const sheruCastDialogue=(()=>{
 const unit=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=unit(x);return x*x*(3-2*x)};
 function handoff(t,at,seconds=.25){const incoming=ease((t-at)/Math.max(.001,seconds));return {outgoing:1-incoming,incoming}}
 function nod(t,start,duration=.48,amount=.11){const u=unit((t-start)/Math.max(.001,duration));return amount*Math.sin(Math.PI*u)**2}
 function gesture(t,beat,duration=.55,weight=1){const u=unit((t-beat)/Math.max(.001,duration)),w=unit(weight)*Math.sin(Math.PI*u)**2;return {shoulder:.32*w,elbow:.52*w,wrist:-.19*w}}
 function eyeline(actor,target,limit=.65){const dx=target.x-actor.x,dz=target.z-actor.z;if(Math.hypot(dx,dz)<1e-6)return 0;const yaw=Math.atan2(dx,dz)-actor.yaw,short=Math.atan2(Math.sin(yaw),Math.cos(yaw));return Math.max(-limit,Math.min(limit,short))}
 return Object.freeze({handoff,nod,gesture,eyeline});
})();


// Batch 7: continuity controls for editorially timed shots.
const sheruContinuity=(()=>{
 const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},span=d=>Math.max(.001,d);
 function cueWeight(t,start,end,fade=.2){const f=span(Math.min(fade,Math.max(0,(end-start)/2)));return ease((t-start)/f)*ease((end-t)/f)}
 function blink(t,schedule,duration=.16){let weight=0;for(const at of schedule){const u=clamp((t-at)/span(duration));weight=Math.max(weight,Math.sin(Math.PI*u)**2)}return weight}
 function breath(t,phase=0,strength=1){const w=Math.sin(t*2*Math.PI*.28+phase)*clamp(strength);return {chestScale:1+.019*w,shoulderLift:.006*w}}
 function turnBody(from,to,t,duration){const d=Math.atan2(Math.sin(to-from),Math.cos(to-from));return from+d*ease(t/span(duration))}
 function settle(t,frequency=2,decay=5){if(t<=0)return 0;return Math.sin(t*2*Math.PI*frequency)*Math.exp(-Math.max(.001,decay)*t)}
 function plantedFoot(anchor,desired,contact){const w=ease(contact);return {x:desired.x+(anchor.x-desired.x)*w,y:desired.y+(anchor.y-desired.y)*w,z:desired.z+(anchor.z-desired.z)*w}}
 return Object.freeze({cueWeight,blink,breath,turnBody,settle,plantedFoot});
})();


// Batch 8: actor marks and two-person blocking in world units.
const sheruBlockingMarks=(()=>{
 const unit=x=>Math.min(1,Math.max(0,x)),ease=x=>{x=unit(x);return x*x*(3-2*x)};
 function arrive(from,to,t,d){const u=ease(t/Math.max(.001,d));return {x:from.x+(to.x-from.x)*u,z:from.z+(to.z-from.z)*u}}
 function facePartner(actor,partner){const x=partner.x-actor.x,z=partner.z-actor.z;return Math.hypot(x,z)<1e-6?actor.yaw:Math.atan2(x,z)}
 function stageOffset(mark,lateral,forward){const s=Math.sin(mark.yaw),c=Math.cos(mark.yaw);return {x:mark.x+lateral*c+forward*s,z:mark.z-lateral*s+forward*c}}
 function personalSpace(subject,other,min=.9){const x=subject.x-other.x,z=subject.z-other.z,d=Math.hypot(x,z);if(d>=min)return {x:0,z:0};return d>1e-6?{x:x/d*(min-d),z:z/d*(min-d)}:{x:Math.cos(subject.yaw)*min,z:-Math.sin(subject.yaw)*min}}
 function reachMark(shoulder,prop,max=.55){const x=prop.x-shoulder.x,y=prop.y-shoulder.y,z=prop.z-shoulder.z,d=Math.hypot(x,y,z),s=d>0?Math.min(1,max/d):1;return {x:shoulder.x+x*s,y:shoulder.y+y*s,z:shoulder.z+z*s}}
 function glance(t,at,hold=.35,fade=.18){const f=Math.max(.001,fade);return ease((t-at)/f)*ease((at+2*f+Math.max(0,hold)-t)/f)}
 return Object.freeze({arrive,facePartner,stageOffset,personalSpace,reachMark,glance});
})();


// Batch 9: subtle, deterministic acting layers; do not overwrite base pose.
const sheruPerformance=(()=>{
 const unit=x=>Math.min(1,Math.max(0,x)),smooth=x=>{x=unit(x);return x*x*(3-2*x)};
 function microExpression(t,at,strength=.6){const u=unit((t-at)/.48),w=Math.sin(Math.PI*u)**2*unit(strength);return {leftBrow:.16*w,rightBrow:.05*w,lipCorner:.12*w}}
 function weightShift(t,start,duration,side=1){const w=smooth((t-start)/Math.max(.001,duration)),sign=side<0?-1:1;return {pelvisX:.046*w*sign,torsoRoll:-.045*w*sign,loadLeft:.5-.29*w*sign}}
 function gestureVariant(beat,id){const variants=[{hand:'left',reach:.34,roll:.18},{hand:'right',reach:.26,roll:-.12},{hand:'both',reach:.15,roll:0}];return {...variants[((Math.trunc(beat)+Math.trunc(id))%3+3)%3]}}
 function idleStyle(t,id){const k=((Math.trunc(id)%4)+4)%4,p=t*2*Math.PI*(.23+.022*k)+k*.91;return {breath:Math.sin(p)*(.012+.002*k),headRoll:.018*Math.sin(.47*p),sway:.013*Math.sin(.61*p+k)}}
 function listeningTilt(t,at,side=1){const u=(t-at),w=smooth(u/.35)*smooth((1.6-u)/.55);return {roll:Math.sign(side)*.09*w,pitch:-.043*w}}
 function releaseTension(t,at,amount=.5){const w=smooth((t-at)/.75)*unit(amount);return {shoulderDrop:.025*w,jawRelease:.16*w,handOpen:.22*w}}
 return Object.freeze({microExpression,weightShift,gestureVariant,idleStyle,listeningTilt,releaseTension});
})();


// Batch 10: close-up and full-body acting beats.
const sheruActingBeats=(()=>{
 const unit=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=unit(x);return x*x*(3-2*x)};
 const beat=(t,at,attack,hold,decay)=>ease((t-at)/attack)*ease((at+attack+hold+decay-t)/decay);
 function suppressedSmile(t,at,side=1){const w=beat(t,at,.16,.08,.38),s=side<0?-1:1;return {cornerLeft:w*(s<0?.14:.055),cornerRight:w*(s>0?.14:.055),cheekLift:.075*w}}
 function hesitantReply(t,at){const w=beat(t,at-.3,.13,.10,.18),b=beat(t,at-.14,.07,0,.13);return {lipPress:.14*w,jawOpen:.07*b,chinDip:.035*w}}
 function stanceRecovery(t,at,foot){const w=beat(t,at,.22,.08,.51),s=foot==='left'?-1:1;return {pelvisX:.032*s*w,torsoRoll:-.031*s*w,loadedFoot:foot,load:.5+.27*w}}
 function gestureAccent(t,at,style=0){const i=((Math.trunc(style)%3)+3)%3,w=beat(t,at-.11,.17,.06,.28);return {elbow:[.32,.21,.14][i]*w,wrist:[-.08,.12,-.04][i]*w,handOpen:[.4,.14,.22][i]*w}}
 function rootedIdle(t,phase=0){const u=t*1.7+phase;return {ribLift:.006*Math.sin(u),pelvisDrift:.009*Math.sin(.42*u),kneesSoft:.026+.009*Math.sin(.59*u+1)}}
 function eyeLead(delta,t,at){const d=Math.max(-.44,Math.min(.44,delta)),eye=ease((t-at)/.1),head=ease((t-at-.1)/.31);return {eyes:d*eye-.64*d*head,head:.64*d*head}}
 return Object.freeze({suppressedSmile,hesitantReply,stanceRecovery,gestureAccent,rootedIdle,eyeLead});
})();


// Batch 11: close-up listening, restrained gestures, and distinct resting poses.
const sheruCloseup=(()=>{
 const unit=x=>Math.min(1,Math.max(0,x)),ease=x=>{x=unit(x);return x*x*(3-2*x)};
 const pulse=(t,a,r,f)=>ease(t/a)*ease((a+r+f-t)/f);
 function skepticalBeat(t,side=1){const w=pulse(t,.18,.12,.48),s=side<0?-1:1;return {leftBrow:s<0?.14*w:-.035*w,rightBrow:s>0?.14*w:-.035*w,lidNarrow:.065*w}}
 function swallowBeat(t){const w=pulse(t,.12,.03,.23);return {throatLift:.009*w,chinPitch:-.047*w,lipSeal:.25*w}}
 function explanatoryPalm(t,side=1){const s=side<0?-1:1,w=pulse(t,.27,.16,.42);return {elbowFlex:.34*w,forearmRoll:.38*w*s,palmOpen:.53*w}}
 function abortGesture(t,stopAt=.24){const a=ease(t/.42),at=ease(stopAt/.42),w=t<stopAt?a:at*(1-ease((t-stopAt)/.38));return {reach:.29*w,elbowFlex:.32*w,fingerCurl:.13*w}}
 const presets=[[.28,.12,.013],[.25,.77,.017],[.33,1.93,.007],[.31,2.62,.009]];
 function roleIdle(t,id){const [hz,p,a]=presets[((Math.trunc(id)%4)+4)%4],q=t*2*Math.PI*hz+p;return {ribExpansion:a*Math.sin(q),shoulderYaw:a*.8*Math.sin(q*.4),elbowDrift:a*.6*Math.sin(q*.66+.5)}}
 function attentiveLean(t){const w=pulse(t,.38,.42,.63);return {chestForward:.032*w,headBack:.011*w,shoulderLift:.006*w}}
 return Object.freeze({skepticalBeat,swallowBeat,explanatoryPalm,abortGesture,roleIdle,attentiveLean});
})();


// Batch 12: loaded GLTF/GLB adapter. Story owns loading, placement and clock.
// const actor = sheruImportedCharacter.bind(gltf, THREE, { map: { jaw: 'CustomJaw' } });
// actor.update(seconds, {walk:1, talk:.4, wave:0, reaction:1, reactionTime:.35});
const sheruImportedCharacter=(()=>{
 const unit=x=>Number.isFinite(x)?Math.min(1,Math.max(0,x)):0;
 const norm=s=>String(s||'').split(/[|:]/).pop().toLowerCase().replace(/[^a-z0-9]/g,'').replace(/^(mixamorig[0-9]*|bip0*1|ccbase|rigify)/,'');
 const core={hips:['hips','pelvis','hip'],spine:['chest','upperchest','spine2','spine1','spine'],head:['head'],jaw:['jaw','jawbone','mandible']};
 const limb={thigh:['upleg','upperleg','thigh'],shin:['leg','lowerleg','calf','shin'],arm:['arm','upperarm'],elbow:['forearm','lowerarm']};
 const aliases={...core};for(const [slot,names] of Object.entries(limb))for(const [n,short] of [['left','l'],['right','r']])aliases[slot+short]=names.flatMap(x=>[n+x,x+n,short+x,x+short]);
 function detect(input,override={}){
  const root=input?.scene??input;if(!root?.traverse)throw new TypeError('Pass a loaded glTF scene or Object3D');
  const skins=[],groups=[];root.traverse(o=>{if(!o.isSkinnedMesh||!o.skeleton?.bones)return;skins.push(o);const bones=o.skeleton.bones.filter(b=>b?.isBone);if(!bones.length)return;const set=new Set(bones),related=groups.filter(g=>bones.some(b=>g.has(b)));for(const g of related){for(const b of g)set.add(b);groups.splice(groups.indexOf(g),1)}groups.push(set)});
  const aliases13={...aliases,hips:[...aliases.hips,'cog','pelvisbone'],head:[...aliases.head,'headbone','headjnt'],jaw:[...aliases.jaw,'lowerjaw','chinbone']};
  for(const side of ['l','r']){const sideword=side==='l'?'left':'right';for(const [role,names] of Object.entries({thigh:['femur','thighjoint'],shin:['tibia','knee','shinjoint'],arm:['humerus','shoulderarm'],elbow:['ulna','elbow','forearmjoint']}))aliases13[role+side]=[...aliases[role+side],...names.flatMap(x=>[sideword+x,x+sideword,side+x,x+side])]}
  const clean=name=>norm(String(name||'').split(/[/\\]/).pop()).replace(/^(armature|skeleton|bip0*1|def|bn|jnt)(?=[a-z])/,'').replace(/(?:joint|jnt|bone)$/,'');
  const ids=name=>[norm(name),clean(name),clean(String(name).replace(/^b_/i,'').replace(/_0*\d+$/,''))];
  const recognized=new Set(Object.values(aliases13).flat().flatMap(ids));
  groups.sort((a,b)=>score(b)-score(a));function score(g){let hits=0;for(const b of g)if(ids(b.name).some(x=>recognized.has(x)))hits++;return hits}
  const bones=groups[0]||new Set(), exact=new Map(), canonical=new Map();
  function add(index,key,b){if(!key)return;if(!index.has(key))index.set(key,b);else if(index.get(key)!==b)index.set(key,null)}
  for(const b of bones){add(exact,String(b.name||'').toLowerCase(),b);for(const key of ids(b.name))add(canonical,key,b)}
  const mapping={},used=new Set(),ambiguous=new Set(),rejected=[];
  function assign(slot,b){if(b&&!used.has(b)){mapping[slot]=b;used.add(b)}}
  function resolve(name){const key=String(name).toLowerCase();if(exact.has(key))return exact.get(key);for(const n of ids(name))if(canonical.has(n)){const b=canonical.get(n);if(b)return b;ambiguous.add(n)}return null}
  for(const slot of Object.keys(aliases13))if(override[slot]!=null)assign(slot,resolve(override[slot]));
  const profile={hips:'Skeleton_torso_joint_1',spine:'torso_joint_3',head:'Skeleton_neck_joint_2',thighl:'leg_joint_L_1',thighr:'leg_joint_R_1',shinl:'leg_joint_L_2',shinr:'leg_joint_R_2',arml:'Skeleton_arm_joint_L__4_',armr:'Skeleton_arm_joint_R',elbowl:'Skeleton_arm_joint_L__3_',elbowr:'Skeleton_arm_joint_R__2_'};
  if(['hips','thighl','thighr','shinl','shinr'].every(k=>exact.get(profile[k].toLowerCase())))for(const [k,name] of Object.entries(profile))if(override[k]==null)assign(k,exact.get(name.toLowerCase()));
  for(const [slot,names] of Object.entries(aliases13))if(override[slot]==null)for(const name of names){const b=resolve(name);if(b&&!used.has(b)){assign(slot,b);break}}
  function descends(child,parent){for(let n=child.parent;n;n=n.parent)if(n===parent)return true;return false}
  for(const side of ['l','r'])for(const [lower,upper] of [['shin','thigh'],['elbow','arm']]){const a=lower+side,b=upper+side;if(mapping[a]&&mapping[b]&&override[a]==null&&!descends(mapping[a],mapping[b])){delete mapping[a];rejected.push(a)}}
  return {root,skins,mapping,boneCount:bones.size,discovery:{skeletonGroups:groups.length,ambiguous:[...ambiguous],rejected}};
 }
 function bind(input,three,options={}){
  const {root,skins,mapping,boneCount,discovery}=detect(input,options.map),entries={},targets=[],faceTargets=[];
  root.updateWorldMatrix(true,true);const basis=root.getWorldQuaternion(new three.Quaternion());
  const x=new three.Vector3(1,0,0),y=new three.Vector3(0,1,0),z=new three.Vector3(0,0,1),delta=new three.Quaternion();
  for(const [role,bone] of Object.entries(mapping)){const q=bone.getWorldQuaternion(new three.Quaternion()).invert().multiply(basis);entries[role]={bone,rest:bone.quaternion.clone(),x:x.clone().applyQuaternion(q),y:y.clone().applyQuaternion(q),z:z.clone().applyQuaternion(q)}}
  root.traverse(mesh=>{const d=mesh.morphTargetDictionary,v=mesh.morphTargetInfluences;if(!d||!v)return;for(const [name,i] of Object.entries(d)){const n=norm(name);if(['browinnerup','eyesquintl','eyesquintr','eyelookinl','eyelookinr','eyelookoutl','eyelookoutr'].includes(n))faceTargets.push({v,i,rest:v[i],n});if(['jawopen','mouthopen','visemeaa','mouthjawopen'].includes(n)){if(!targets.some(m=>m.v===v))targets.push({v,i,rest:v[i]})}}});
  const activeEntries=Object.values(entries),rootY=root.position.y, scale=Number.isFinite(options.bobScale)?options.bobScale:1, id=Number.isFinite(options.id)?options.id:0;
  const missing=Object.keys(aliases).filter(k=>!entries[k]),walkReady=['thighl','thighr','shinl','shinr'].every(k=>entries[k]);
  const clips=Array.isArray(input?.animations)?input.animations:[], pick=re=>clips.find(c=>re.test(c.name)&&c.duration>0&&c.tracks.length);
  const named={idle:pick(/^(idle|survey)(?:$|[ _.-])/i),walk:pick(/^walk(?:$|[ _.-])/i),run:pick(/^run(?:$|[ _.-])/i)};
  const native=(!walkReady||options.preferClips)&&three.AnimationMixer?Object.entries(named).filter(([,c])=>c):[];
  const mixer=native.length?new three.AnimationMixer(root):null,actions=native.map(([key,clip])=>({key,clip,action:mixer.clipAction(clip)}));
  const report=Object.freeze({locomotion:actions.length?'embedded-clips':walkReady?'procedural-humanoid':'partial-rig',clips:Object.freeze(actions.map(x=>x.key)),boneCount,skinnedMeshes:skins.length,discovery:Object.freeze(discovery),missing:Object.freeze(missing),walkReady,canTalk:!!(entries.jaw||targets.length),mouthMeshes:targets.length});
  function tilt(k,axis,angle){const e=entries[k];if(e&&angle)e.bone.quaternion.multiply(delta.setFromAxisAngle(e[axis],angle))}
  function reset(){if(mixer)mixer.stopAllAction();for(const e of activeEntries)e.bone.quaternion.copy(e.rest);for(const m of targets)m.v[m.i]=m.rest;for(const m of faceTargets)m.v[m.i]=m.rest;if(options.rootBob)root.position.y=rootY}
  function facialCue(gaze,reaction,time){const w=Number.isFinite(time)?Math.max(0,Math.sin(Math.PI*unit(time/1.2))):0;for(const m of faceTargets){const k=m.n;let a=0;if(k==='browinnerup')a=reaction===1?.48*w:0;else if(k.startsWith('eyesquint'))a=reaction===2?.27*w:0;else {const right=k==='eyelookinl'||k==='eyelookoutr';a=right?Math.max(0,gaze):Math.max(0,-gaze)}m.v[m.i]=m.rest+(1-m.rest)*unit(a)}}
  function update(t,state={}){
   if(!Number.isFinite(t))return;const run=unit(state.run),walk=unit(state.walk)*(1-run),talk=unit(state.talk),wave=unit(state.wave),hasLevel=Number.isFinite(state.talkLevel),level=unit(state.talkLevel),gaze=Number.isFinite(state.gaze)?Math.max(-.65,Math.min(.65,state.gaze)):0;
   if(mixer){const w={idle:1-run-walk,walk,run};let sum=0;for(const a of actions)sum+=w[a.key];for(let i=0;i<actions.length;i++){const {key,clip,action}=actions[i];action.play();action.paused=true;action.time=((t%clip.duration)+clip.duration)%clip.duration;action.setEffectiveWeight(sum?w[key]/sum:(i===0?1:0))}mixer.update(0);for(const m of targets)m.v[m.i]=m.rest+(1-m.rest)*(hasLevel?level:talk);facialCue(gaze,state.reaction,state.reactionTime);return;}
   reset();const p=sheruCharacterPoses.castPose(t,id,[1-walk-run,walk,run,wave,talk]);
   const reacting=Number.isInteger(state.reaction)&&state.reaction>=0&&state.reaction<=2&&Number.isFinite(state.reactionTime),a=reacting?sheruCharacterPoses.actingPose(state.reaction,state.reactionTime,id):null;
   for(const [i,side] of [[0,'l'],[1,'r']]){tilt('thigh'+side,'x',p.legs[i]);tilt('shin'+side,'x',p.knees[i]);tilt('arm'+side,'x',p.arms[i]);if(i)tilt('elbowr','x',p.elbow)}
   facialCue(gaze,state.reaction,state.reactionTime);tilt('head','y',gaze);tilt('spine','x',.028*Math.sin(t*1.8+id));if(a){tilt('head','x',Math.max(-.14,Math.min(.14,a.y*.04+a.arm*.003)));tilt('head','z',(a.eye-1)*.05)}
   const jaw=hasLevel?level:unit(p.jaw+(a?Math.max(0,a.jaw-2)*.055:0));if(targets.length){for(const m of targets)m.v[m.i]=m.rest+(1-m.rest)*jaw}else tilt('jaw','x',.28*jaw);
   if(options.rootBob)root.position.y=rootY+p.bob*scale;
  }
  return Object.freeze({report,update,reset});
 }
 return Object.freeze({detect,bind});
})();


// Batch 15: recorded dialogue. Call record() from a user gesture; recordings stay local.
const sheruRecordedDialogue=(()=>{
 const unit=x=>Number.isFinite(x)?Math.min(1,Math.max(0,x)):0;
 async function record(){
  if(!globalThis.navigator?.mediaDevices?.getUserMedia||!globalThis.MediaRecorder)throw Error('Microphone recording is not available');
  const stream=await navigator.mediaDevices.getUserMedia({audio:true});let recorder;
  const close=()=>stream.getTracks().forEach(track=>track.stop());
  try{recorder=new MediaRecorder(stream);const chunks=[];recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
   const done=new Promise((resolve,reject)=>{recorder.onstop=()=>{close();resolve(new Blob(chunks,{type:recorder.mimeType}))};recorder.onerror=e=>{close();reject(e.error||Error('Recording failed'))}});done.catch(()=>{});recorder.start();return Object.freeze({done,stop(){if(recorder.state!=='inactive')recorder.stop();return done}});
  }catch(e){close();throw e}
 }
 function envelope(buffer,hz=30){
  hz=Number.isFinite(hz)?Math.max(10,Math.min(60,hz)):30;
  const rate=buffer.sampleRate,hop=Math.max(1,Math.round(rate/hz)),n=Math.ceil(buffer.length/hop),out=new Float32Array(n+1),channels=[];
  for(let k=0;k<buffer.numberOfChannels;k++)channels.push(buffer.getChannelData(k));
  let prev=0;for(let i=0;i<n;i++){let sq=0,count=0;for(const c of channels)for(let j=i*hop;j<Math.min(c.length,(i+1)*hop);j++){sq+=c[j]*c[j];count++}const v=unit((Math.sqrt(sq/Math.max(1,count))-.017)*5);prev+=(v-prev)*(v>prev?.76:.40);out[i]=prev}
  return Object.freeze({duration:buffer.length/rate,level(t){if(!Number.isFinite(t)||t<0||t>=buffer.length/rate)return 0;const p=t*rate/hop,i=Math.floor(p),u=p-i;return out[i]*(1-u)+out[i+1]*u}});
 }
 async function decode(blob,context){return envelope(await context.decodeAudioData(await blob.arrayBuffer()))}
 // Turns: sorted, non-overlapping {start,end,speaker,audioOffset?,level?,reaction?}.
 function conversation(t,turns,actors){
  let cue=null;for(const item of turns){if(item.start>t)break;if(t<item.end)cue=item}
  const elapsed=cue?t-cue.start:0;
  return actors.map((actor,i)=>{const partner=actors[1-i],speaker=cue?.speaker===i;
   const gaze=partner? sheruCastDialogue.eyeline(actor,partner):0;
   return {gaze,speaking:speaker,talkLevel:speaker?(typeof cue.level==='function'?unit(cue.level(elapsed+(cue.audioOffset||0))):0):0,reaction:cue&&!speaker?cue.reaction:undefined,reactionTime:elapsed};
  });
 }
 return Object.freeze({record,envelope,decode,conversation});
})();

// Batch 16. Dance uses the music player's clock; wardrobe items are supplied by Story.
const sheruDanceWardrobe=(()=>{
 const tau=Math.PI*2,unit=x=>Number.isFinite(x)?Math.max(0,Math.min(1,x)):0;
 function beat(time,bpm=104,offset=0){const rate=Number.isFinite(bpm)?Math.min(240,Math.max(35,bpm)):104,b=(Number.isFinite(time)?time:0)-(Number.isFinite(offset)?offset:0),count=b*rate/60;return {count,phase:count-Math.floor(count),bar:Math.floor(count/4)}}
 function pose(time,{bpm=104,offset=0,style='sheru',weight=1}={}){
  const {count}=beat(time,bpm,offset),u=tau*count,k=unit(weight),s=Math.sin(u/2),f=Math.sin(u),b=Math.sin(u+Math.PI/3);
  if(style==='side-step')return {spine:[0,0,.13*s*k],thighl:[0,0,-.22*s*k],thighr:[0,0,-.22*s*k],shinl:[.20*Math.max(0,s)*k,0,0],shinr:[.20*Math.max(0,-s)*k,0,0],arml:[.16*f*k,0,0],armr:[-.16*f*k,0,0]};
  if(style==='bounce')return {spine:[.12*f*k,0,0],head:[-.08*b*k,0,0],thighl:[.14*b*k,0,0],thighr:[.14*b*k,0,0],shinl:[.26*(1+f)*k,0,0],shinr:[.26*(1+f)*k,0,0],arml:[.48*s*k,0,0],armr:[-.48*s*k,0,0]};
  return {spine:[.06*f*k,.19*s*k,.10*b*k],head:[-.07*f*k,-.10*s*k,0],arml:[.28*s*k,0,-.23*(1+b)*k],armr:[-.28*s*k,0,.23*(1-b)*k],elbowl:[.42*(1+f)*k,0,0],elbowr:[.42*(1-f)*k,0,0],thighl:[.19*s*k,0,0],thighr:[-.19*s*k,0,0]};
 }
 function bindDance(root,three,mapping){
  root.updateWorldMatrix(true,true);const world=root.getWorldQuaternion(new three.Quaternion()),entries={};
  for(const [slot,bone] of Object.entries(mapping)){const q=bone.getWorldQuaternion(new three.Quaternion()).invert().multiply(world);entries[slot]={bone,rest:bone.quaternion.clone(),axes:[[1,0,0],[0,1,0],[0,0,1]].map(v=>new three.Vector3(...v).applyQuaternion(q))}}
  const tmp=new three.Quaternion();function reset(){for(const {bone,rest} of Object.values(entries))bone.quaternion.copy(rest)}
  return Object.freeze({update(time,opts){reset();for(const [slot,angles] of Object.entries(pose(time,opts))){const e=entries[slot];if(e)angles.forEach((a,i)=>{if(a)e.bone.quaternion.multiply(tmp.setFromAxisAngle(e.axes[i],a))})}},reset});
 }
 function wardrobe(groups){const items=Object.entries(groups).map(([name,nodes])=>[name,Array.from(new Set(nodes))]),original=new Map();for(const [,nodes] of items)for(const n of nodes)original.set(n,n.visible);
  return Object.freeze({select(name){if(!items.some(([key])=>key===name))return false;for(const n of original.keys())n.visible=false;for(const [k,nodes] of items)if(k===name)for(const n of nodes)n.visible=true;return true},reset(){for(const [n,v] of original)n.visible=v}});
 }
 function accessory(bone,node,transform={}){if(!bone?.isBone||!node?.isObject3D)return null;for(let p=bone;p;p=p.parent)if(p===node)return null;
  const original={parent:node.parent,p:node.position.clone(),q:node.quaternion.clone(),s:node.scale.clone(),visible:node.visible};
  bone.add(node);if(transform.position)node.position.fromArray(transform.position);if(transform.rotation)node.rotation.set(...transform.rotation);if(transform.scale)node.scale.fromArray(transform.scale);
  return Object.freeze({show(value){node.visible=!!value},reset(){if(original.parent)original.parent.add(node);else node.removeFromParent();node.position.copy(original.p);node.quaternion.copy(original.q);node.scale.copy(original.s);node.visible=original.visible}});
 }
 return Object.freeze({beat,pose,bindDance,wardrobe,accessory});
})();

// Batch 17: non-destructive wardrobe fitting and beat-aligned dance transitions.
const sheruPerformanceTransitions=(()=>{
 const unit=x=>Math.max(0,Math.min(1,x)),smooth=x=>{x=unit(x);return x*x*(3-2*x)};
 function nextBeat(time,bpm,offset=0,beats=1){const grid=Math.max(1,Math.floor(beats)||1),a=sheruDanceWardrobe.beat(time,bpm,offset),per=sheruDanceWardrobe.beat(offset+1,bpm,offset).count;return offset+(Math.floor(a.count/grid+1e-9)+1)*grid/per}
 function blend(time,{from='sheru',to='side-step',start=0,duration=.32,bpm=104,offset=0,weight=1}={}){const w=smooth((time-start)/Math.max(.001,duration)),a=sheruDanceWardrobe.pose(time,{style:from,bpm,offset,weight}),b=sheruDanceWardrobe.pose(time,{style:to,bpm,offset,weight}),out={};for(const k of new Set([...Object.keys(a),...Object.keys(b)])){out[k]=[0,1,2].map(i=>(a[k]?.[i]||0)*(1-w)+(b[k]?.[i]||0)*w)}return out}
 function bind(root,three,mapping){root.updateWorldMatrix(true,true);const base=root.getWorldQuaternion(new three.Quaternion()),delta=new three.Quaternion(),entries=Object.entries(mapping).map(([k,b])=>{const q=b.getWorldQuaternion(new three.Quaternion()).invert().multiply(base);return {k,b,rest:b.quaternion.clone(),axes:[[1,0,0],[0,1,0],[0,0,1]].map(v=>new three.Vector3(...v).applyQuaternion(q))}});return Object.freeze({apply(pose){for(const {k,b,rest,axes} of entries){b.quaternion.copy(rest);for(let i=0;i<3;i++){const a=pose[k]?.[i];if(Number.isFinite(a)&&a!==0)b.quaternion.multiply(delta.setFromAxisAngle(axes[i],a))}}}})}
 function fitAccessory(bone,source,transform){if(!source?.isObject3D)return null;let skinned=false;source.traverse(o=>{if(o.isSkinnedMesh)skinned=true});if(skinned)return null;const copy=source.clone(true),mount=sheruDanceWardrobe.accessory(bone,copy,transform);if(!mount)return null;return Object.freeze({object:copy,show:mount.show,remove(){mount.reset()}})}
 function validateOutfit(root,nodes){const actors=new Set();root.traverse(o=>{if(o.isBone)actors.add(o)});let skins=0,foreign=0;for(const node of nodes)node.traverse(o=>{if(o.isSkinnedMesh){skins++;if(!o.skeleton?.bones?.length||o.skeleton.bones.some(b=>!actors.has(b)))foreign++}});return {skins,foreign,compatible:foreign===0}}
 function wardrobe(root,groups){const reports=Object.fromEntries(Object.entries(groups).map(([k,n])=>[k,validateOutfit(root,n)])),compatible=Object.fromEntries(Object.entries(groups).filter(([k])=>reports[k].compatible)),view=sheruDanceWardrobe.wardrobe(compatible);return Object.freeze({reports,select:view.select,reset:view.reset})}
 return Object.freeze({nextBeat,blend,bind,fitAccessory,validateOutfit,wardrobe});
})();

// Six deliverables: beat transitions, music transport, suit design, glasses design,
// fitted accessory mounting, and skeleton-safe wardrobe swaps.
const sheruMusicGetup=(()=>{
 function music(media,driver,options={}){if(!media||typeof media.play!=='function')throw new TypeError('Pass an audio element');let id=0,enabled=false;const tick=()=>{if(!enabled)return;driver.apply(sheruPerformanceTransitions.blend(media.currentTime,options));id=requestAnimationFrame(tick)};return Object.freeze({async start(){await media.play();if(!enabled){enabled=true;tick()}},pause(){enabled=false;cancelAnimationFrame(id);media.pause()},sync(){driver.apply(sheruPerformanceTransitions.blend(media.currentTime,options))}})}
 function suit(T,{color=0xf3eee3,width=.48,height=.54,depth=.2}={}){const group=new T.Group(),cloth=new T.MeshStandardMaterial({color,roughness:.86}),lapel=new T.MeshStandardMaterial({color,roughness:.65}),metal=new T.MeshStandardMaterial({color:0xb68b3d,metalness:.66,roughness:.35});function piece(w,h,d,x,y,z,m){const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);group.add(o);return o}for(const side of [-1,1]){piece(width*.235,height*.84,depth*.1,side*width*.168,0,depth*.53,cloth);piece(width*.16,height*.54,depth*.12,side*width*.11,height*.17,depth*.61,lapel).rotation.z=side*.34;piece(width*.20,height*.11,depth*.12,side*width*.21,-height*.18,depth*.62,lapel)}for(let i=0;i<3;i++){const b=new T.Mesh(new T.SphereGeometry(width*.024,8,6),metal);b.position.set(0,-height*(.11+i*.13),depth*.63);group.add(b)}return group}
 function sunglasses(T,{width=.18}={}){const group=new T.Group(),frame=new T.MeshStandardMaterial({color:0x18151b,roughness:.3}),lens=new T.MeshStandardMaterial({color:0x353247,metalness:.28,roughness:.20});function box(w,h,d,x,y,z,m){const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);group.add(o);return o}for(const side of [-1,1]){const x=side*width*.275,w=width*.42,h=width*.19;box(w,h,width*.05,x,0,0,lens);for(const y of [-1,1])box(w,width*.036,width*.06,x,y*h/2,0,frame);for(const edge of [-1,1])box(width*.035,h,width*.058,x+edge*w/2,0,0,frame);box(width*.035,width*.04,width*.37,side*width*.48,0,-width*.18,frame)}box(width*.12,width*.035,width*.045,0,0,0,frame);return group}
 return Object.freeze({music,suit,sunglasses});
})();

// Batch 18: native animal clips, including morph-only rigs, sampled from shot time.
const sheruAnimalMotion=(()=>{
 const rules={idle:/idle|survey|stand|rest/i,walk:/walk|trot/i,run:/run|gallop|canter|sprint/i,fly:/fly|flight|flap/i};
 function inspect(gltf,{singleRole,clipNames={}}={}){const clips=(gltf.animations||[]).filter(c=>c.duration>0&&c.tracks.length),roles={};for(const [role,re] of Object.entries(rules)){const c=clips.find(c=>clipNames[role]?c.name===clipNames[role]:re.test(c.name));if(c)roles[role]=c}if(clips.length===1&&Object.hasOwn(rules,singleRole)&&!roles[singleRole])roles[singleRole]=clips[0];return roles}
 function bind(gltf,T,options={}){const root=gltf.scene??gltf,roles=inspect(gltf,options),mixer=new T.AnimationMixer(root),actions=new Map();for(const clip of new Set(Object.values(roles)))actions.set(clip,mixer.clipAction(clip));const available=Object.freeze(Object.keys(roles));let disposed=false;
  function sample(seconds,{mode='idle',from,blend=1,rate=1,phase=0}={}){if(disposed||!Number.isFinite(seconds)||!available.length)return false;const target=roles[mode];if(!target){mixer.stopAllAction();return false}const old=roles[from],w=Number.isFinite(blend)?Math.max(0,Math.min(1,blend)):1,r=Number.isFinite(rate)?Math.max(0,Math.min(4,rate)):1,t=seconds*r+(Number.isFinite(phase)?phase:0);for(const [clip,a] of actions){const weight=old&&old!==target?(clip===target?w:clip===old?1-w:0):clip===target?1:0;if(!weight){a.stop();continue}a.play();a.paused=true;a.time=((t%clip.duration)+clip.duration)%clip.duration;a.setEffectiveWeight(weight)}mixer.update(0);return true}
  return Object.freeze({available,sample,reset(){mixer.stopAllAction()},dispose(){if(disposed)return;mixer.stopAllAction();mixer.uncacheRoot(root);disposed=true}});
 }
 return Object.freeze({inspect,bind});
})();

// Batch 19: multi-gait animal staging, separate from the animated body.
const sheruAnimalStaging=(()=>{
 const profiles=Object.freeze({lion:Object.freeze({downloadUrl:'https://models.vinish.dev/wildlife/lion.glb',credit:'Lion by vinish.dev, CC BY 4.0'}),horse:Object.freeze({downloadUrl:'https://models.vinish.dev/animals/horse.glb',credit:'Horse by vinish.dev, CC BY 4.0'})});
 function attach(gltf,T,profile){const root=gltf.scene,stage=new T.Group();stage.add(root);const anim=sheruAnimalMotion.bind(gltf,T),gaits=new Set(anim.available);let current=gaits.has('idle')?'idle':anim.available[0],from=current,at=0,span=0;
  return Object.freeze({stage,available:anim.available,credit:profiles[profile]?.credit||null,setGait(next,t,duration=.35){if(!gaits.has(next)||!Number.isFinite(t))return false;if(next!==current){from=current;current=next;at=t;span=Math.max(.001,Number.isFinite(duration)?duration:.35)}return true},update(t,mark){if(!Number.isFinite(t))return false;if(mark){if(Number.isFinite(mark.x))stage.position.x=mark.x;if(Number.isFinite(mark.z))stage.position.z=mark.z;if(Number.isFinite(mark.yaw))stage.rotation.y=mark.yaw}const w=span?Math.max(0,Math.min(1,(t-at)/span)):1;return anim.sample(t,{mode:current,from,blend:w*w*(3-2*w)})},dispose(){anim.dispose();stage.remove(root)}})
 }
 return Object.freeze({profiles,attach});
})();

// Batch 20: exaggerated, non-contact screen stunts. No target or hit logic.
const sheruScreenStunts=(()=>{
 const unit=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=unit(x);return x*x*(3-2*x)},arc=x=>Math.sin(Math.PI*unit(x))**2;
 const moves=Object.freeze(['jump','landing','spin','recoil','cartoon-punch','cartoon-kick']);
 function sample(name,t,duration=1){const u=unit((Number.isFinite(t)?t:0)/Math.max(.01,Number.isFinite(duration)?duration:1)),w=arc(u),pose={};let lift=0,yaw=0;
  switch(name){case 'jump':lift=.48*4*u*(1-u);pose.shinl=pose.shinr=[.5*w,0,0];pose.spine=[-.13*w,0,0];break;
  case 'landing':lift=-.12*w;pose.thighl=pose.thighr=[-.32*w,0,0];pose.shinl=pose.shinr=[.56*w,0,0];pose.spine=[.22*w,0,0];break;
  case 'spin':yaw=2*Math.PI*ease(u);lift=.17*w;pose.arml=[0,0,-.40*w];pose.armr=[0,0,.40*w];break;
  case 'recoil':pose.spine=[-.22*w,0,.16*w];pose.head=[.22*w,0,-.18*w];pose.arml=[-.26*w,0,-.39*w];pose.armr=[-.26*w,0,.39*w];break;
  case 'cartoon-punch':pose.armr=[-1.3*w,0,.62*w];pose.elbowr=[.68*w,0,0];pose.spine=[0,.18*w,.13*w];break;
  case 'cartoon-kick':pose.thighl=[-.72*w,0,-.31*w];pose.shinl=[.45*w,0,0];pose.arml=[0,0,-.55*w];pose.armr=[0,0,.55*w];break;}
  return {pose,lift,yaw};
 }
 function bind(root,T,mapping){const driver=sheruPerformanceTransitions.bind(root,T,mapping),baseY=root.position.y,baseYaw=root.rotation.y;return Object.freeze({update(name,t,duration){const a=sample(name,t,duration);driver.apply(a.pose);root.position.y=baseY+a.lift;root.rotation.y=baseYaw+a.yaw},reset(){driver.apply({});root.position.y=baseY;root.rotation.y=baseYaw}})}
 return Object.freeze({moves,sample,bind});
})();

// Batch 21: rigid segmented full suit fitted from rest-pose joint distances.
// Call with a neutral pose, then bind animation; this does not reskin the GLB.
const sheruFullSuit=(()=>{
 const required=['hips','spine','thighl','thighr','shinl','shinr','arml','armr','elbowl','elbowr'];
 function fit(root,T,map,{color=0xf2ede1,shoeColor=0x231c19,scale=1}={}){
  const missing=required.filter(k=>!map[k]?.isBone);if(missing.length)return {ready:false,missing};
  root.updateWorldMatrix(true,true);const cloth=new T.MeshStandardMaterial({color,roughness:.85}),shoe=new T.MeshStandardMaterial({color:shoeColor,roughness:.58}),shirt=new T.MeshStandardMaterial({color:0xf5f2eb,roughness:.9}),parts=[],assets=new Set([cloth,shoe,shirt]);
  const point=b=>b.getWorldPosition(new T.Vector3()),dist=(a,b)=>point(a).distanceTo(point(b)),height=Math.max(.05,dist(map.hips,map.spine)+dist(map.thighl,map.shinl)*2),w=height*.21*Math.max(.3,Math.min(3,Number.isFinite(scale)?scale:1));
  const axes=root.getWorldQuaternion(new T.Quaternion()),front=new T.Vector3(0,0,1).applyQuaternion(axes),up=new T.Vector3(0,1,0).applyQuaternion(axes);
  function add(parent,geo,mat,pos,q){const m=new T.Mesh(geo,mat);assets.add(geo);m.castShadow=true;parent.add(m);m.position.copy(parent.worldToLocal(pos.clone()));m.quaternion.copy(parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(q));const sc=parent.getWorldScale(new T.Vector3());m.scale.set(1/(Math.abs(sc.x)||1),1/(Math.abs(sc.y)||1),1/(Math.abs(sc.z)||1));parts.push(m);return m}
  function sleeve(b,target,r1,r2){const a=point(b),v=target.clone().sub(a),len=v.length();if(len<.001)return;const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return add(b,new T.CylinderGeometry(r2,r1,len*.92,10),cloth,a.lerp(target,.5),q)}
  const hp=point(map.hips),sp=point(map.spine),center=hp.clone().lerp(sp,.67);add(map.spine,new T.BoxGeometry(w*1.92,height*.41,w*.95),cloth,center,axes);add(map.spine,new T.BoxGeometry(w*.68,height*.27,w*.08),shirt,center.clone().addScaledVector(front,w*.49),axes);
  add(map.hips,new T.BoxGeometry(w*1.58,height*.16,w*.90),cloth,hp,axes);
  for(const side of ['l','r']){const a=map['arm'+side],e=map['elbow'+side],t=map['thigh'+side],k=map['shin'+side],arm=point(e).sub(point(a)),leg=point(k).sub(point(t));sleeve(a,point(e),w*.39,w*.31);sleeve(e,point(e).addScaledVector(arm,.87),w*.30,w*.22);sleeve(t,point(k),w*.48,w*.36);const ankle=point(k).addScaledVector(leg,.94);sleeve(k,ankle,w*.36,w*.24);add(k,new T.BoxGeometry(w*.55,w*.33,w*.87),shoe,ankle.clone().addScaledVector(front,w*.16).addScaledVector(up,-w*.12),axes)}
  let disposed=false;return Object.freeze({ready:true,parts:Object.freeze(parts),show(on){if(!disposed)for(const p of parts)p.visible=!!on},dispose(){if(disposed)return;disposed=true;for(const p of parts)p.removeFromParent();for(const a of assets)a.dispose()}});
 }
 return Object.freeze({fit});
})();

// Batch 22: conservative pose repair for already-rigged humanoid GLBs.
const sheruAutoPoseFix=(()=>{
 const chain=[['thighl','shinl'],['thighr','shinr'],['arml','elbowl'],['armr','elbowr']],below=(b,a)=>{for(let p=b?.parent;p;p=p.parent)if(p===a)return true;return false};
 const side=b=>{const n=String(b?.name||'').toLowerCase(),l=/left|(?:^|[_ .:-])l(?:$|[_ .:-]|d)/.test(n),r=/right|(?:^|[_ .:-])r(?:$|[_ .:-]|d)/.test(n);return l===r?null:l?'l':'r'};
 function repair(gltf,override={}){const base=sheruImportedCharacter.detect(gltf),requested=sheruImportedCharacter.detect(gltf,override),map={...base.mapping,...requested.mapping},changes=[],warnings=[];
  for(const role of Object.keys(override))if(!requested.mapping[role])warnings.push('Unresolved override: '+role);
  for(const pair of ['thigh','shin','arm','elbow']){const l=map[pair+'l'],r=map[pair+'r'];if(side(l)==='r'&&side(r)==='l'){map[pair+'l']=r;map[pair+'r']=l;changes.push('Swapped '+pair+' sides')}}
  for(const [upper,lower] of chain){const a=map[upper],b=map[lower];if(!a)continue;if(b&&!below(b,a)){if(base.mapping[lower]&&below(base.mapping[lower],a)){map[lower]=base.mapping[lower];changes.push('Restored '+lower+' chain')}else{delete map[lower];warnings.push('Rejected disconnected '+lower)}}if(!map[lower]){const hint=lower.startsWith('shin')?/shin|calf|tibia|lowerleg/i:/forearm|lowerarm|ulna/i;const ss=(a.children||[]).filter(n=>n.isBone&&hint.test(n.name)&&(!side(n)||side(n)===lower.slice(-1))&&!Object.values(map).includes(n));if(ss.length===1){map[lower]=ss[0];changes.push('Recovered '+lower+' from hierarchy')}else if(ss.length>1)warnings.push('Ambiguous '+lower)}}
  const hard=new Set();for(const [role,b] of Object.entries(map)){if(hard.has(b)){delete map[role];warnings.push('Duplicate bone ignored: '+role)}else hard.add(b)}
  return {mapping:map,changes,warnings};
 }
 function bind(gltf,T,options={}){const fixed=repair(gltf,options.map),root=gltf.scene??gltf,aliases=Object.fromEntries(Object.entries(fixed.mapping).map(([k,b])=>[k,b.name]));const actor=sheruImportedCharacter.bind(gltf,T,{...options,map:aliases}),driver=sheruPerformanceTransitions.bind(root,T,fixed.mapping);const legs=['thighl','thighr','shinl','shinr'].every(k=>fixed.mapping[k]);let previous=null;
  function update(t,mode='idle',params={}){if(!Number.isFinite(t))return false;if(!['idle','walk','run','sit','dance'].includes(mode))return false;if(previous!==mode){actor.reset();driver.apply({});previous=mode}
   if(mode==='sit'){if(!legs)return false;const p=sheruShotMotion.seat(t,params.duration??.8,!!params.rising);driver.apply({thighl:[-p.hipFlex,0,0],thighr:[-p.hipFlex,0,0],shinl:[p.kneeFlex,0,0],shinr:[p.kneeFlex,0,0],spine:[p.torsoForward,0,0]});return true}
   if(mode==='dance'){if(!legs)return false;driver.apply(sheruDanceWardrobe.pose(t,params));return true}
   if((mode==='walk'||mode==='run')&&!actor.report.walkReady&&!actor.report.clips.includes(mode))return false;actor.update(t,{...params,walk:mode==='walk'?1:0,run:mode==='run'?1:0});return true;
  }
  return Object.freeze({report:Object.freeze({...actor.report,sitReady:legs,danceReady:legs,repairs:Object.freeze(fixed.changes),warnings:Object.freeze(fixed.warnings)}),update,reset(){actor.reset();driver.apply({});previous=null}});
 }
 return Object.freeze({repair,bind});
})();

// Batch 23: import preflight for named and ambiguous humanoid rigs.
const sheruPosePreflight=(()=>{
 const sides=['l','r'], legs=sides.flatMap(s=>['thigh'+s,'shin'+s]);
 function inspect(gltf,overrides={}){
  const d=sheruImportedCharacter.detect(gltf),names=new Map();
  for(const skin of d.skins)for(const bone of skin.skeleton.bones){const key=bone.name.toLowerCase();if(!names.has(key))names.set(key,new Set());names.get(key).add(bone)}
  const accepted=Object.create(null),rejected=[];
  for(const [role,name] of Object.entries(overrides)){const n=typeof name==='string'?names.get(name.toLowerCase()):null;if(n?.size===1)accepted[role]=name;else rejected.push(role)}
  const fixed=sheruAutoPoseFix.repair(gltf,accepted),duplicates=[...names].filter(([,bones])=>bones.size>1).map(([name])=>name);
  const missingLegs=legs.filter(k=>!fixed.mapping[k]);
  const clipNames=(gltf.animations||[]).map(c=>c.name);
  return {accepted,rejected,duplicates,missingLegs,clipNames,repairs:fixed.changes,warnings:fixed.warnings};
 }
 function bind(gltf,T,options={}){
  const diagnostics=inspect(gltf,options.map),actor=sheruAutoPoseFix.bind(gltf,T,{...options,map:diagnostics.accepted});
  const modes=Object.freeze({idle:true,walk:actor.report.walkReady||actor.report.clips.includes('walk'),run:actor.report.walkReady||actor.report.clips.includes('run'),sit:actor.report.sitReady,dance:actor.report.danceReady});
  return Object.freeze({diagnostics,report:actor.report,modes,reset:actor.reset,update(t,mode='idle',params){return Object.hasOwn(modes,mode)&&modes[mode]?actor.update(t,mode,params):false}});
 }
 return Object.freeze({inspect,bind});
})();

// Batch 24: local photo overlay, no upload or face recognition.
const sheruPhotoFace=(()=>{
 async function texture(file,T,{crop=[0,0,1,1]}={}){
  if(!(file instanceof Blob)||!/^image\/(png|jpeg|webp)$/.test(file.type)||file.size>12000000)throw new Error('Choose a PNG, JPEG or WebP under 12 MB');
  if(crop.length!==4||!crop.every(Number.isFinite)||crop[0]<0||crop[1]<0||crop[2]<=0||crop[3]<=0||crop[0]+crop[2]>1||crop[1]+crop[3]>1)throw new RangeError('Invalid crop');
  const bitmap=await createImageBitmap(file,{resizeWidth:1024});try{const canvas=document.createElement('canvas');canvas.width=canvas.height=512;const ctx=canvas.getContext('2d'),[x,y,w,h]=crop;let a=w*bitmap.width,b=h*bitmap.height,d=Math.min(a,b);ctx.drawImage(bitmap,x*bitmap.width+(a-d)/2,y*bitmap.height+(b-d)/2,d,d,0,0,512,512);ctx.globalCompositeOperation='destination-in';const mask=ctx.createRadialGradient(256,256,174,256,256,254);mask.addColorStop(0,'white');mask.addColorStop(1,'transparent');ctx.fillStyle=mask;ctx.fillRect(0,0,512,512);const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;return tex}finally{bitmap.close()}}
 function mount(head,T,tex,{width=.21,height=.27,position=[0,0,.15]}={}){if(!head?.isObject3D)throw new Error('A head anchor is required');const mesh=new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}));mesh.position.fromArray(position);head.add(mesh);let disposed=false;return Object.freeze({mesh,align(p,rotation){if(disposed)return;if(p)mesh.position.fromArray(p);if(rotation)mesh.rotation.fromArray(rotation)},show(on){if(!disposed)mesh.visible=!!on},dispose(){if(disposed)return;disposed=true;mesh.removeFromParent();mesh.geometry.dispose();mesh.material.dispose();tex.dispose()}})}
 return Object.freeze({texture,mount});
})();

// Batch 25: local Story picker. Supply getHead for imported actors.
function sheruConnectPhotoPicker({host,three,getHead,fit={}}){
 const row=document.createElement('div'),pick=document.createElement('button'),clear=document.createElement('button'),input=document.createElement('input'),status=document.createElement('small');
 pick.type=clear.type='button';pick.textContent='Choose face photo';clear.textContent='Remove face photo';input.type='file';input.accept='image/png,image/jpeg,image/webp';input.hidden=true;status.setAttribute('role','status');row.append(pick,clear,input,status);host.append(row);
 let current=null,seq=0,disposed=false;pick.onclick=()=>input.click();clear.onclick=()=>{seq++;current?.dispose();current=null;status.textContent='Face photo removed'};
 async function apply(file){const token=++seq,head=getHead();if(!head){status.textContent='Select a character with a head first';return false}let tex;try{tex=await sheruPhotoFace.texture(file,three);if(disposed||token!==seq){tex.dispose();return false}const overlay=sheruPhotoFace.mount(head,three,tex,fit);current?.dispose();current=overlay;status.textContent='Face photo applied locally';return true}catch(e){tex?.dispose();if(token===seq)status.textContent=e.message;return false}}
 input.onchange=()=>{const file=input.files[0];input.value='';if(file)void apply(file)};
 return {apply,dispose(){disposed=true;clear.onclick();row.remove()}};
}
document.addEventListener('DOMContentLoaded',()=>{
 const host=document.querySelector('footer aside');if(!host||typeof hero==='undefined'||typeof T==='undefined')return;
 let head;hero.traverse(o=>{if(!head&&o.isGroup&&o.children.some(c=>c.isInstancedMesh))head=o});
 if(!head)return;
 sheruConnectPhotoPicker({host,three:T,getHead:()=>head,fit:{width:.46,height:.52,position:[0,.25,.375]}});
},{once:true});

// Batch 26: preserve scan proportions and authored skin/hair; never recolor arbitrary meshes.
function sheruFitScannedActor(gltf,T,{height=1.78,skin=[],hair=[]}={}){
 const model=gltf.scene,stage=new T.Group();stage.add(model);stage.updateMatrixWorld(true);
 const box=new T.Box3().setFromObject(model,true),h=box.max.y-box.min.y;
 if(!Number.isFinite(h)||h<=.001||!Number.isFinite(height)||height<=0)throw new Error('Invalid actor height');
 stage.scale.setScalar(height/h);stage.position.y=-box.min.y*height/h;
 const edits=[];model.traverse(o=>{if(!o.isMesh||Array.isArray(o.material)||!o.material?.isMeshStandardMaterial)return;const m=o.material;
 const isSkin=skin.includes(m.name),isHair=hair.includes(m.name);if(!isSkin&&!isHair)return;
 const next=m.clone();next.roughness=isSkin?.53:.72;next.metalness=0;if(isHair&&next.alphaMap){next.alphaTest=.28;next.transparent=false}o.material=next;edits.push([o,m,next]);});
 const authoredWalk=(gltf.animations||[]).some(c=>/^walk(?:$|[ ._-])/i.test(c.name));
 const actor=sheruImportedCharacter.bind(gltf,T,{preferClips:authoredWalk});
 const head=sheruImportedCharacter.detect(gltf).mapping.head;
 return {stage,head,actor,authoredWalk,mountPicker(host,fit){return sheruConnectPhotoPicker({host,three:T,getHead:()=>head,fit})},disposeMaterials(){for(const [o,m,next] of edits){o.material=m;next.dispose()}edits.length=0}};
}

// Batch 27: an optional, pre-compressed Rocketbox human for mobile rehearsals.
const sheruMobileHuman=Object.freeze({
 source:'https://ch-bas.github.io/rocketbox-threejs/Business_Male_01.low.glb',
 credit:'Microsoft Rocketbox, Copyright (c) 2020 Microsoft, MIT; optimized GLB by ch-bas.',
 async load(T,loader){
  const gltf=await loader.loadAsync(this.source),rig=sheruImportedCharacter.detect(gltf,{jaw:'Bip01 MJaw'});
  if(!rig.mapping.head||!rig.mapping.thighl||!rig.mapping.thighr)throw Error('Mobile human rig is incomplete');
  const actor=sheruFitScannedActor(gltf,T,{skin:['m005_head'],hair:['m005_opacity']});
  const motion=sheruImportedCharacter.bind(gltf,T,{map:{jaw:'Bip01 MJaw'}});
  return {...actor,actor:motion,credit:this.credit};
 }
});
