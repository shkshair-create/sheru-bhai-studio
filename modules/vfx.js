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
export function drawVfx(ctx, time, cues = []) {
  ctx.save();
  try {
    for (const cue of cues) {
      const {type, start, x, y, radius = 72, seed = 1, duration = type === 'blast' ? 0.8 : 1.2} = cue;
      if (![time, start, x, y, radius, duration, seed].every(Number.isFinite) || radius <= 0 || duration <= 0) continue;
      const p = (time - start) / duration;
      if (p < 0 || p >= 1) continue;
      const fade = (1 - p) ** 2;
      if (type === 'blast') {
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
