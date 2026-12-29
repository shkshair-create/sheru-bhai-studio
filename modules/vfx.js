// Jigar VFX: deterministic, seekable Canvas 2D overlays for Dastaan.
const TAU = Math.PI * 2;
const unit = x => Math.max(0, Math.min(1, x));
const noise = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };


// Map playback seconds to scene seconds. Each window is {start, duration, rate}
// in playback time; callers must supply non-overlapping windows.
export function sceneTimeAt(time, windows = []) {
  return windows.reduce((scene, {start, duration, rate}) => {
    if (![start, duration, rate].every(Number.isFinite) || duration <= 0) return scene;
    return scene - Math.min(duration, Math.max(0, time - start)) * (1 - unit(rate));
  }, time);
}


// Draw after the scene. Coordinates and radius are in the caller's canvas units.
// Cues: {type: 'blast' | 'bullet-time', start, duration?, x, y, radius?, seed?}.
// Pure in time: renders the same frame during playback, scrubbing or export.
// Estate world coordinates (X/Y/Z). The scene owns the camera and visibility.
// project({x,y,z}, sceneTime, cue) returns canvas {x,y,visible}, or null.
function estateCue(cue, time, project) {
  if (!cue.estateAnchor) return cue;
  if (typeof project !== 'function') return null;
  const y = cue.worldY ?? 0;
  const point = cue.estateAnchor === 'driveway' ? {x:17,y,z:17}
    : cue.estateAnchor === 'main-street' ? {x:cue.worldX,y,z:51} : null;
  if (!point || !Object.values(point).every(Number.isFinite)) return null;
  const screen = project(point,time,cue);
  if (!screen || screen.visible === false) return null;
  return {...cue,x:screen.x,y:screen.y,
    sourceVisible:cue.sourceVisible === true && screen.visible === true};
}

// World-only golden-hour pass. Seeded drift and a common gust field make
// every frame seekable; no scene assets or wall-clock state are needed.
function drawEstateAir(ctx,time,project) {
  const gust=Math.sin(time*.92), drift=time*.32+.26*gust;
  const point=(x,y,z)=>{const p=project({x,y,z},time,{type:'estate-air'});return p&&p.visible!==false&&Number.isFinite(p.x)&&Number.isFinite(p.y)?p:null};
  for(let i=0;i<72;i++){
    const j=227+i*11, phase=((noise(j)+drift*.055)%1+1)%1;
    const x=12+phase*18, y=.22+noise(j+1)*1.7+.13*Math.sin(time*1.7+i), z=14+noise(j+2)*40;
    const p=point(x,y,z), q=point(x,y+.15,z);if(!p||!q)continue;
    const a=(.27+.25*noise(j+3))*Math.sin(Math.PI*phase)**2;
    const r=Math.max(.78,Math.min(2.15,Math.hypot(p.x-q.x,p.y-q.y)*.52));
    ctx.fillStyle='rgba(244,211,158,'+a+')';ctx.beginPath();ctx.arc(p.x,p.y,r,0,TAU);ctx.fill();
  }
  for(let i=0;i<26;i++){
    const j=809+i*9, x=12+noise(j)*18, z=51+(i%2?-1:1)*(3.4+noise(j+1)*.7);
    const h=.14+noise(j+2)*.30, bend=.06+.045*gust+.025*Math.sin(time*1.9+i*.6);
    const a=point(x,0,z), b=point(x+bend*.28,h*.57,z), c=point(x+bend,h,z+.025*gust);if(!a||!b||!c)continue;
    ctx.lineWidth=Math.max(.55,Math.min(1.3,Math.hypot(c.x-a.x,c.y-a.y)*.18));
    ctx.strokeStyle=i%3?'rgba(102,107,59,.34)':'rgba(181,155,88,.32)';
    ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.quadraticCurveTo(b.x,b.y,c.x,c.y);ctx.stroke();
  }
}

export function drawVfx(ctx, time, cues = [], project) {
  ctx.save();
  try {
    if (Number.isFinite(time) && typeof project === 'function' && cues.some(cue=>cue.estateAnchor)) drawEstateAir(ctx,time,project);
    for (const input of cues) {
      const cue = estateCue(input, time, project);
      if (!cue) continue;
      const {type, start, x, y, radius = 72, seed = 1, duration = practicalDuration[type] ?? (type === 'blast' ? 0.8 : 1.2)} = cue;
      if (![time, start, x, y, radius, duration, seed].every(Number.isFinite) || radius <= 0 || duration <= 0) continue;
      const p = (time - start) / duration;
      if (p < 0 || p >= 1) continue;
      const fade = (1 - p) ** 2;
      if (Object.hasOwn(practicalDuration, type)) {
        practical(ctx, cue, p, radius);
      } else if (type === 'blast') {
        const r = radius * (0.15 + p);
        const glow = ctx.createRadialGradient(x, y, 0, x, y, r);
        glow.addColorStop(0, 'rgba(255,245,198,' + fade + ')');
        glow.addColorStop(0.35, 'rgba(255,118,34,' + fade * 0.8 + ')');
        glow.addColorStop(1, 'rgba(255,60,0,0)');
        ctx.fillStyle = glow;
        ctx.fillRect(x-r, y-r, r*2, r*2);
        ctx.fillStyle = 'rgba(255,193,96,' + fade + ')';
        for (let i = 0; i < 28; i++) {
          const a = noise(seed + i * 2) * TAU;
          const d = radius * p * (0.4 + noise(seed + i * 2 + 1));
          ctx.fillRect(x + Math.cos(a)*d, y + Math.sin(a)*d + radius*p*p*0.35, 2, 2);
        }
      } else if (type === 'bullet-time') {
        ctx.lineWidth = 2;
        ctx.strokeStyle = 'rgba(150,224,255,' + Math.sin(Math.PI*p)*0.65 + ')';
        for (let i = 0; i < 3; i++) {
          ctx.beginPath();
          ctx.ellipse(x, y, radius*(0.25+p+i*0.18), radius*(0.12+p*0.35+i*0.08), -0.15, 0, TAU);
          ctx.stroke();
        }
      }
    }
  } finally { ctx.restore(); }
}


// Batch 1. Optional plateFrames: preloaded, alpha-matted practical footage
// frames (CanvasImageSource[]), plateFps, plateWidth, plateHeight. Never sample
// a live video clock. No new repo assets are needed to use the procedural fallback.
const practicalDuration = Object.freeze({explosion: 1.25, smoke: 3, fire: 2,
  sparks: 0.65, debris: 1.1, 'muzzle-flash': 0.075});

function practical(ctx, cue, p, r) {
  const {x,y,type,seed=1,angle=0,plateFrames,plateFps=24,plateWidth,plateHeight} = cue;
  ctx.save();
  try {
    if (cue.occlusionPath) ctx.clip(cue.occlusionPath);
    if (type==='muzzle-flash' && cue.sourceVisible !== true) return;
    ctx.globalAlpha *= Number.isFinite(cue.exposure) ? unit(cue.exposure) : 1;
    ctx.translate(x,y);
    ctx.rotate(Number.isFinite(angle) ? angle : 0);
    r *= Number.isFinite(cue.depthScale) ? Math.max(.05, Math.min(2,cue.depthScale)) : 1;
    const seconds = p * (cue.duration ?? practicalDuration[type]);
    if (Array.isArray(plateFrames) && Number.isFinite(plateFps) && plateFps > 0 && plateFrames.length) {
      const frame = plateFrames[Math.min(plateFrames.length-1,Math.floor(seconds*plateFps))];
      const w = plateWidth ?? 2*r, h = plateHeight ?? 2*r;
      if (frame && Number.isFinite(w) && Number.isFinite(h) && w>0 && h>0) {
        ctx.drawImage(frame,-w/2,-h/2,w,h);
        return;
      }
    }
    const q=(i,j)=>noise(seed+i*13+j*109);
    const puff=(px,py,sz,sx,sy,tone,a)=>{
      ctx.save(); ctx.translate(px,py); ctx.scale(sx,sy);
      const g=ctx.createRadialGradient(0,0,0,0,0,sz);
      g.addColorStop(0,'rgba('+tone+','+unit(a)+')');
      g.addColorStop(.55,'rgba('+tone+','+unit(a*.58)+')');
      g.addColorStop(1,'rgba('+tone+',0)');
      ctx.fillStyle=g; ctx.fillRect(-sz,-sz,sz*2,sz*2); ctx.restore();
    };
    const fade=(1-p)**1.4;
    function spill(strength, spread) {
      ctx.save();
      if (cue.surfacePath) ctx.clip(cue.surfacePath);
      ctx.globalCompositeOperation='screen';
      puff(0,r*.07,r*spread,1,.27,'255,144,56',strength);
      puff(0,r*.03,r*spread*.56,1,.37,'255,207,120',strength*.63);
      ctx.restore();
    }
    if(type==='explosion') spill(.83*Math.exp(-p*7),1.65);
    if(type==='fire') spill(.34*Math.min(1,p*14,(1-p)*8),.93);
    const flicker=(i,t)=>.76+.24*Math.sin(t*39+i*2.13)*Math.sin(t*61+i*.73);
    if (type==='smoke' || type==='explosion') {
      const burst=type==='explosion';
      for(let i=0;i<34;i++) {
        const h=unit((p-q(i,0)*.27)/.73);
        if(!h) continue;
        const a=q(i,1)*TAU, d=r*(.12+.78*h)*(burst ? 1 : .48);
        const gray=43+Math.floor(q(i,2)*39+h*28);
        const bx=Math.cos(a)*d+r*.38*h, by=-r*h*1.17+Math.sin(a)*d;
        const opacity=Math.sin(Math.PI*h)*(1-h)**.65*Math.min(1,fade*2);
        puff(bx+r*.07,by+r*.10,r*(.11+.23*h),1,.82,'24,22,20',opacity*.61);
        puff(bx-r*.06,by-r*.1,r*(.08+.17*h),1,.85,'136,127,115',opacity*.38);
        puff(bx,by,
          r*(.13+.31*h)*(.6+q(i,3)),1,.73+q(i,4)*.4,
          [gray,gray-3,gray-7].join(','),.56*Math.sin(Math.PI*h)*(1-h)**.65*Math.min(1,fade*2));
      }
      if(burst && p<.34) puff(0,-r*p*.6,r*(.25+p*.45),1,.85,'255,245,208',.94*(1-p/.34));
      if(burst && p<.46) for(let i=0;i<15;i++) {
        const a=q(i,6)*TAU, d=r*(.07+p)*q(i,7);
        puff(Math.cos(a)*d,Math.sin(a)*d-r*p*.45,r*(.12+q(i,8)*.27),1,.87,
          i%3===0?'255,229,172':'242,102,36',.63*(1-p/.46)**2);
      }
    } else if (type==='fire') {
      for(let i=0;i<27;i++) {
        const age=(p*(1.2+q(i,0)*1.8)+q(i,1))%1;
        const a=Math.sin(Math.PI*age)*Math.min(1,p*15,(1-p)*9);
        const dx=(q(i,2)-.5)*r*.73*(1-age*.61)+Math.sin(age*7+i)*r*.15;
        if(age<.43) puff(dx,-age*r*1.1,r*(.05+.045*q(i,3)),.75,1.32,'255,239,152',a*.88);
        puff(dx,-age*r*1.34,r*(.08+.13*q(i,3)),.7,1.8,
          age<.37?'255,207,106':'239,97,31',a*.73*flicker(i,p));
      }
    } else if (type==='sparks' || type==='debris') {
      const sparks=type==='sparks';
      if(sparks && p<.19) {spill(.52*(1-p/.19),.82); puff(0,0,r*.19,1,.74,'255,250,226',.95*(1-p/.19));}
      for(let i=0;i<(sparks?68:18);i++) {
        const a=-Math.PI*q(i,0), speed=r*(.4+q(i,1)*1.55);
        const birth=q(i,5)*.10, life=.22+q(i,6)*.78;
        const age=p-birth;
        if (age<0 || age>=life) continue;
        const cool=unit(age/life), light=(1-cool)**1.7;
        const drift=t=>1-Math.exp(-t*1.8);
        const px=t=>Math.cos(a)*speed*drift(t), py=t=>Math.sin(a)*speed*drift(t)+r*t*t*.87;
        if(sparks) {
          const back=Math.max(0,age-.02-q(i,2)*.075);
          ctx.strokeStyle='rgba(255,'+Math.floor(251-163*cool)+','+Math.floor(242-213*cool)+','+light*.99+')';
          ctx.lineWidth=.7+q(i,4)*2.05;
          ctx.beginPath();ctx.moveTo(px(back),py(back));ctx.lineTo(px(age),py(age));ctx.stroke();
          if(cool<.35) puff(px(age),py(age),1.3+q(i,4),1,1,'255,250,224',light*.85);
        } else {
          const w=r*(.014+q(i,2)*.065);
          ctx.save();ctx.translate(px(age),py(age));ctx.rotate(i+p*(q(i,3)-.5)*16);
          ctx.fillStyle='rgba(75,62,50,'+Math.min(1,light*3)+')';
          ctx.beginPath();ctx.moveTo(-w,-w*.36);ctx.lineTo(w,-w*.65);ctx.lineTo(w*.34,w);ctx.lineTo(-w*.67,w*.52);ctx.closePath();ctx.fill();
          ctx.fillStyle='rgba(153,125,94,'+light*.72+')';
          ctx.beginPath();ctx.moveTo(-w,-w*.36);ctx.lineTo(w,-w*.65);ctx.lineTo(w*.17,w*.05);ctx.lineTo(-w*.67,w*.52);ctx.closePath();ctx.fill();ctx.restore();
        }
      }
    } else if(type==='muzzle-flash') {
      const a=(1-p)**5;
      for(let i=0;i<8;i++) puff(r*(.14+q(i,0)*.55),r*(q(i,1)-.5)*.22,
        r*(.10+q(i,2)*.16),1.75,.35+q(i,3)*.36,i%2?'255,225,163':'255,151,64',a*.71);
      puff(r*.13,0,r*.21,1.7,.63,'255,249,221',a*.93);
      ctx.fillStyle='rgba(255,250,229,'+a*.72+')';
      ctx.beginPath();ctx.moveTo(0,0);
      for(let i=0;i<15;i++){
        const u=i/14, sign=i%2?1:-1;
        ctx.lineTo(r*(.05+u*(.34+q(i,8)*.33)),sign*r*(.025+q(i,9)*.11)*(1-u));
      }
      ctx.closePath();ctx.fill();
    }
  } finally { ctx.restore(); }
}
