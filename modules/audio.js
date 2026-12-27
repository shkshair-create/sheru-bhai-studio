// Call unlock() from a tap before triggering cues. No external assets.
export function createAudioLane() {
  let ctx, bus, noise, wind, motor, rotor, fountain;
  let engineKind = 'car';
  const voices = new Set();
  const feet = [[92,520],[115,650],[75,360],[132,780]];
  async function unlock() {
    const Audio = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!Audio) return false;
    if (!ctx) {
      ctx = new Audio(); bus = ctx.createGain(); bus.gain.value = .55;
      bus.connect(ctx.destination);
      noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const data = noise.getChannelData(0);
      for (let i=0;i<data.length;i++) data[i] = Math.random()*2-1;
    }
    await ctx.resume(); return ctx.state === 'running';
  }
  function voice(type, from, to, duration, volume, delay=0, loop=false) {
    if (ctx?.state !== 'running' || voices.size >= 24) return;
    const at=ctx.currentTime+delay, end=at+duration;
    const src=type==='noise'?ctx.createBufferSource():ctx.createOscillator();
    const gain=ctx.createGain(); let filter;
    if(type==='noise') {
      src.buffer=noise; src.loop=loop;
      filter=ctx.createBiquadFilter(); filter.type='bandpass'; filter.Q.value=.6;
      src.connect(filter); filter.connect(gain);
    } else { src.type=type; src.connect(gain); }
    const freq=filter?filter.frequency:src.frequency;
    freq.setValueAtTime(from,at); freq.exponentialRampToValueAtTime(to,end);
    gain.gain.setValueAtTime(.0001,at);
    gain.gain.exponentialRampToValueAtTime(volume,at+Math.min(.08,duration/3));
    if(!loop) gain.gain.exponentialRampToValueAtTime(.0001,end);
    gain.connect(bus); voices.add(src); src.onended=()=>{voices.delete(src);src.disconnect();filter?.disconnect();gain.disconnect();};
    src.start(at); if(!loop) src.stop(end);
    return {src,gain,freq};
  }
  function fade(v) {
    if(!v) return;
    const t=ctx.currentTime;
    v.gain.gain.cancelScheduledValues(t); v.gain.gain.setTargetAtTime(.0001,t,.04); v.src.stop(t+.22);
  }
  function stopEngine(){fade(motor);motor=null;}
  function stopAmbience(){fade(wind);wind=null;}
  return {unlock,
    startEngine(kind='car') {
      if(ctx?.state !== 'running') return;
      stopEngine(); engineKind = kind; const base=kind==='bike'?92:48;
      voice('noise',210,490,.31,.13);
      voice('sawtooth',base*.6,base*1.5,.45,.12);
      motor=voice('triangle',base*1.5,base,.3,.16,0,true);
    }, stopEngine,
    // Feed actual RPM from the vehicle controller; smooth noisy frame updates.
    setEngineRPM(rpm) {
      if (!motor || !Number.isFinite(rpm)) return;
      const bike = engineKind === 'bike';
      const revs = Math.max(0, Math.min(1, (rpm - (bike ? 1100 : 700)) / (bike ? 9500 : 6000)));
      const t = ctx.currentTime;
      motor.freq.cancelScheduledValues(t);
      motor.freq.setTargetAtTime((bike ? 92 : 48) * (1 + 2.7 * revs), t, .075);
    },
    startRotor() {
      if (rotor) return;
      const blade = voice('triangle',27,31,.65,.10,0,true);
      if (!blade) return;
      const air = voice('noise',320,470,.6,.065,0,true);
      rotor = [blade, air];
    },
    stopRotor() { rotor?.forEach(fade); rotor=null; },
    startFountain() { if (!fountain) fountain=voice('noise',1250,1480,.7,.09,0,true); },
    stopFountain() { fade(fountain); fountain=null; },
    horn(kind='car') {
      const root = kind === 'bike' ? 490 : 370;
      voice('triangle',root,root*.99,.32,.15);
      voice('triangle',root*1.25,root*1.24,.32,.09);
    },
    footstep(character=0){
      const [pitch,texture]=feet[character]||feet[0];
      voice('sine',pitch,pitch*.62,.105,.19);
      voice('noise',texture,texture*.57,.146,.25);
    },
    startAmbience(){if(!wind) wind=voice('noise',280,420,1,.16,0,true);}, stopAmbience,
    bird(){voice('sine',2340,3420,.14,.05);voice('sine',3100,2200,.17,.038,.19);},
    whoosh(){voice('noise',380,2400,.19,.35);voice('noise',2200,270,.29,.29,.12);},
    stop(){stopEngine();stopAmbience();rotor?.forEach(fade);rotor=null;fade(fountain);fountain=null;}
  };
}
