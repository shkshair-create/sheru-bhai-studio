// Call unlock() from a tap before triggering cues. No external assets.
export function createAudioLane() {
  let ctx, bus, noise, wind, motor, rotor, fountain, room, roomSend, duck, ambientMix, cueMix;
  let windDetail, duckUntil=0;
  const mix={master:.55, ambience:1, cues:1, room:.16};
  const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
  let engineKind = 'car';
  const voices = new Set();
  const strides=new Map();
  const feet = [[92,520],[115,650],[75,360],[132,780]];
  async function unlock() {
    const Audio = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!Audio) return false;
    if (!ctx) {
      ctx = new Audio(); bus = ctx.createGain(); bus.gain.value = mix.master;
      const peak=ctx.createDynamicsCompressor();
      peak.threshold.value=-9; peak.knee.value=8; peak.ratio.value=6;
      peak.attack.value=.004; peak.release.value=.16;
      bus.connect(peak).connect(ctx.destination);
      ambientMix=ctx.createGain(); cueMix=ctx.createGain(); duck=ctx.createGain();
      ambientMix.gain.value=mix.ambience; cueMix.gain.value=mix.cues;
      ambientMix.connect(duck).connect(bus); cueMix.connect(bus);
      room=ctx.createGain(); room.gain.value=mix.room; roomSend=ctx.createGain(); roomSend.gain.value=mix.cues; roomSend.connect(room);
      for(const [seconds,level] of [[.061,.48],[.113,.29],[.173,.17]]) {
        const tap=ctx.createDelay(.25), reflection=ctx.createGain();
        tap.delayTime.value=seconds; reflection.gain.value=level;
        room.connect(tap).connect(reflection).connect(bus);
      }
      noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const data = noise.getChannelData(0);
      for (let i=0;i<data.length;i++) data[i] = Math.random()*2-1;
    }
    await ctx.resume(); return ctx.state === 'running';
  }
  function voice(type, from, to, duration, volume, delay=0, loop=false, options={}) {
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
    const spatial=ctx.createGain(), ambient=options.ambient===true;
    const position=options.position || {};
    const distance=Number.isFinite(position.distance)?Math.max(0,position.distance):0;
    spatial.gain.value=1/(1+distance/7);
    const pan=typeof ctx.createStereoPanner==='function' && Number.isFinite(position.pan)?ctx.createStereoPanner():null;
    let air;
    if(distance>0) {
      air=ctx.createBiquadFilter(); air.type='lowpass';
      air.frequency.value=Math.max(650,12000/(1+distance*.21));
      gain.connect(air).connect(spatial);
    } else gain.connect(spatial);
    if(pan){pan.pan.value=clamp(position.pan,-1,1);spatial.connect(pan);}
    (pan||spatial).connect(ambient?ambientMix:cueMix);
    if(!ambient && !loop) (pan||spatial).connect(roomSend);
    if(options.duck && at+duration>duckUntil) {
      duckUntil=at+duration;
      duck.gain.cancelScheduledValues(at);
      duck.gain.setTargetAtTime(.48,at,.025);
      duck.gain.setTargetAtTime(1,duckUntil,.18);
    }
    voices.add(src); src.onended=()=>{voices.delete(src);src.disconnect();filter?.disconnect();gain.disconnect();spatial.disconnect();air?.disconnect();pan?.disconnect();};
    src.start(at); if(!loop) src.stop(end);
    return {src,gain,freq};
  }
  function fade(v) {
    if(!v) return;
    const t=ctx.currentTime;
    v.gain.gain.cancelScheduledValues(t); v.gain.gain.setTargetAtTime(.0001,t,.04); v.src.stop(t+.22);
  }
  function stopEngine(){fade(motor);motor=null;}
  function stopAmbience(){fade(wind);fade(windDetail);wind=windDetail=null;}
  function footstep(character=0,surface='stone',position={},strength=1) {
    const [pitch,texture]=feet[character]||feet[0];
    const grass=surface==='grass', scale=grass?.63:surface==='wood'?1.32:1;
    const level=Number.isFinite(strength)?clamp(strength,.3,1):1;
    voice('sine',pitch,pitch*.62,.105,.19*level,0,false,{position});
    voice('noise',texture*scale*(.91+Math.random()*.18),texture*scale*.57,.146,(grass?.16:.25)*level,0,false,{position});
  }
  return {unlock,
    setMix(levels={}) {
      for(const name of Object.keys(mix)) {
        if(!Number.isFinite(levels[name])) continue;
        mix[name]=clamp(levels[name],0,1);
        if(ctx) ({master:bus,ambience:ambientMix,cues:cueMix,room})[name].gain.setTargetAtTime(mix[name],ctx.currentTime,.04);
        if(ctx && name==='cues') roomSend.gain.setTargetAtTime(mix.cues,ctx.currentTime,.04);
      }
    },
    startEngine(kind='car') {
      if(ctx?.state !== 'running') return;
      stopEngine(); engineKind = kind; const base=kind==='bike'?92:48;
      voice('noise',210,490,.31,.13);
      voice('sawtooth',base*.6,base*1.5,.45,.12);
      motor=voice('triangle',base*1.5,base,.3,.16,0,true);
      if(motor && 'detune' in motor.src) {
        const lfo=ctx.createOscillator(), depth=ctx.createGain();
        lfo.frequency.value=kind==='bike'?4.1:2.7; depth.gain.value=kind==='bike'?8:5;
        lfo.connect(depth).connect(motor.src.detune); lfo.start();
        const src=motor.src, cleanup=src.onended;
        src.onended=()=>{lfo.stop();lfo.disconnect();depth.disconnect();cleanup();};
      }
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
    startFountain() { if (!fountain) fountain=voice('noise',1250,1480,.7,.09,0,true,{ambient:true}); },
    stopFountain() { fade(fountain); fountain=null; },
    horn(kind='car', position={}) {
      if(kind==='bike') {
        voice('square',525,515,.105,.071,0,false,{position,duck:true});
        voice('square',550,525,.12,.064,.14,false,{position,duck:true});
      } else {
        voice('triangle',347,340,.33,.16,0,false,{position,duck:true});
        voice('triangle',429,422,.33,.12,0,false,{position});
      }
    },
    updateFootsteps(character, speed, dt, surface='stone', position={}) {
      if(!Number.isInteger(character)||character<0||character>=feet.length)return false;
      if(ctx?.state!=='running'||!Number.isFinite(speed)||speed<.12){strides.delete(character);return false;}
      if(!Number.isFinite(dt)||dt<=0)return false;
      const run=clamp((speed-1.5)/3,0,1), rate=clamp(1.05+speed*.63,1.05,4.4);
      const phase=(strides.get(character)??.75)+Math.min(dt,.25)*rate;
      strides.set(character,phase%1);
      if(phase<1)return false;
      footstep(character,surface,position,.65+.35*run);return true;
    },
    applause(position={}) {
      for(let i=0;i<9;i++)voice('noise',1800+i*90,700,.085,.093,i*.086+Math.random()*.022,false,{position});
    },
    crowdWhistle(position={}) {
      voice('sine',1020,2180,.26,.09,0,false,{position});
      voice('sine',2190,1500,.28,.073,.2,false,{position});
    },
    crowdCheer(position={}) {
      voice('noise',490,910,.85,.13,0,false,{position});
      voice('noise',940,670,.68,.094,.31,false,{position});
      voice('triangle',155,232,.41,.045,.17,false,{position});
    },
    footstep,
    startAmbience(){
      if(!wind) wind=voice('noise',280,420,1,.13,0,true,{ambient:true});
      if(!windDetail) windDetail=voice('noise',1050,780,1.5,.045,0,true,{ambient:true});
    }, stopAmbience,
    bird(call='chirp') {
      const low=call==='coo';
      voice('sine',low?410:2340,low?540:3420,low?.23:.14,.05);
      voice('sine',low?560:3100,low?390:2200,low?.29:.17,.038,low?.27:.19);
    },
    doorCreak(closing=false) {
      voice('triangle',260,closing?145:460,.48,.08);
      voice('noise',820,400,.35,.095);
      if(closing) voice('sine',100,54,.12,.15,.43);
    },
    doorLatch(position={}) {
      voice('noise',2400,920,.065,.16,0,false,{position});
      voice('triangle',300,120,.1,.1,.03,false,{position});
    },
    gravelRoll(position={}) {
      for(let i=0;i<4;i++) voice('noise',1250-i*155,480,.14,.081-i*.013,i*.085,false,{position});
    },
    brakeHiss(position={}) {
      voice('noise',2100,680,.34,.17,0,false,{position,duck:true});
    },
    reveal(position={}) {
      [220,330,440].forEach((f,i)=>voice('sine',f,f,.55,.079,i*.115,false,{position,duck:true}));
    },
    raindrop(position={}) {
      voice('sine',920,530,.085,.085,0,false,{position});
      voice('noise',3900,1400,.075,.049,0,false,{position});
    },
    swagEntry(position={}) {
      voice('sine',66,38,.38,.24,0,false,{position,duck:true});
      voice('noise',450,1350,.24,.085,.12,false,{position});
      [147,196,294].forEach((f,i)=>voice('triangle',f,f,.28,.065,.24+i*.085,false,{position}));
    },
    clothSnap(position={}) { voice('noise',2300,480,0.19,0.16,0,false,{position}); },
    switchToggle(position={}) { voice('triangle',950,310,0.072,0.11,0,false,{position}); },
    notificationChime(position={}) { voice('sine',710,890,0.31,0.105,0,false,{position}); },
    woodKnock(position={}) { voice('triangle',211,89,0.15,0.15,0,false,{position}); },
    softImpact(position={}) { voice('sine',110,37,0.31,0.21,0,false,{position}); },
    suspenseRise(position={}) { voice('triangle',92,173,0.92,0.13,0,false,{position}); },
    radioClick(position={}) { voice('noise',2100,360,0.12,0.13,0,false,{position}); },
    dispatchTone(position={}) { voice('sine',540,730,0.27,0.105,0,false,{position}); },
    garageRattle(position={}) { voice('noise',980,245,0.55,0.14,0,false,{position}); },
    walkieStatic(position={}) { voice('noise',1530,1400,0.32,0.12,0,false,{position}); },
    streetSignal(position={}) { voice('triangle',810,650,0.18,0.095,0,false,{position}); },
    policeSiren(position={}) {
      for(let i=0;i<2;i++) {
        voice('triangle',475,925,.52,.115,i*.98,false,{position,duck:true});
        voice('triangle',925,480,.58,.105,i*.98+.41,false,{position,duck:true});
      }
    },
    stairRail(position={}) { voice('triangle',410,130,0.18,0.12,0,false,{position}); },
    bagSetdown(position={}) { voice('sine',97,44,0.23,0.17,0,false,{position}); },
    paperTurn(position={}) { voice('noise',1900,810,0.24,0.105,0,false,{position}); },
    curtainDraw(position={}) { voice('noise',860,350,0.46,0.1,0,false,{position}); },
    glassTap(position={}) { voice('sine',1350,1260,0.21,0.09,0,false,{position}); },
    gateSlide(position={}) { voice('noise',570,910,0.59,0.13,0,false,{position}); },
    dholEntry(position={}) {
      for(const [at,hz] of [[0,105],[.19,185],[.36,112],[.53,175],[.69,103],[.82,190]]){
        voice('sine',hz,hz*.57,.16,.16,at,false,{position,duck:at===0});
        voice('noise',hz*8,hz*4,.09,.09,at,false,{position});
      }
    },
    horseHooves(position={}) {
      for(const at of [0,.13,.29,.40]){
        voice('triangle',151,71,.12,.11,at,false,{position});
        voice('noise',895,390,.08,.13,at,false,{position});
      }
    },
    courtyardBreeze(position={}) {voice('noise',350,760,1.8,.09,0,false,{position,ambient:true});},
    nightCrickets(position={}) {
      for(const at of [0,.095,.19,.75,.845,.94])voice('sine',2860,3190,.067,.035,at,false,{position,ambient:true});
    },
    distantThunder(position={}) {voice('noise',165,56,2.2,.17,0,false,{position,ambient:true});},
    stableBell(position={}) {
      for(const hz of [620,935,1438])voice('sine',hz,hz*.997,.65,.048,0,false,{position});
    },
    leatherCreak(position={}) { voice('noise',380,750,0.25,0.1,0,false,{position}); },
    lanternTap(position={}) { voice('sine',820,710,0.22,0.09,0,false,{position}); },
    chainRattle(position={}) { voice('triangle',960,440,0.24,0.07,0,false,{position}); },
    woodenWheel(position={}) { voice('triangle',116,78,0.32,0.1,0,false,{position}); },
    waterSplash(position={}) { voice('noise',1550,390,0.31,0.12,0,false,{position}); },
    windGust(position={}) { voice('noise',430,1100,1.1,0.12,0,false,{position}); },
    lanternIgnite(position={}) { voice('noise',2100,390,0.19,0.1,0,false,{position}); },
    stoneDebris(position={}) { voice('noise',930,290,0.38,0.12,0,false,{position}); },
    metalGateRing(position={}) { voice('sine',990,972,0.48,0.072,0,false,{position}); },
    canvasFlap(position={}) { voice('noise',640,190,0.32,0.11,0,false,{position}); },
    ceramicClink(position={}) { voice('triangle',1720,1280,0.14,0.08,0,false,{position}); },
    ropeTension(position={}) { voice('triangle',240,120,0.26,0.07,0,false,{position}); },
    matchStrike(position={}) { voice('noise',3700,810,0.24,0.13,0,false,{position}); },
    drawerShut(position={}) { voice('triangle',185,66,0.19,0.13,0,false,{position}); },
    coinSpin(position={}) { voice('sine',1900,1100,0.44,0.08,0,false,{position}); },
    shoeScuff(position={}) { voice('noise',960,310,0.22,0.12,0,false,{position}); },
    distantCrow(position={}) { voice('triangle',720,410,0.38,0.075,0,false,{position}); },
    windowRattle(position={}) { voice('triangle',345,220,0.24,0.068,0,false,{position}); },
    zipperPull(position={}) { voice('noise',2900,740,0.24,0.11,0,false,{position}); },
    bookSetdown(position={}) { voice('sine',125,49,0.16,0.14,0,false,{position}); },
    umbrellaOpen(position={}) { voice('noise',1100,240,0.29,0.12,0,false,{position}); },
    bicycleBell(position={}) { voice('sine',1630,1550,0.35,0.081,0,false,{position}); },
    looseFloorboard(position={}) { voice('triangle',310,110,0.35,0.09,0,false,{position}); },
    porchChime(position={}) { voice('sine',1280,1220,0.58,0.07,0,false,{position}); },
    glovePull(position={}) { voice('noise',820,300,0.19,0.094,0,false,{position}); },
    woodenCrate(position={}) { voice('triangle',168,68,0.27,0.12,0,false,{position}); },
    stoneSkip(position={}) { voice('sine',680,350,0.11,0.09,0,false,{position}); },
    fountainValve(position={}) { voice('noise',1930,420,0.35,0.11,0,false,{position}); },
    brassDoorbell(position={}) { voice('triangle',780,773,0.49,0.075,0,false,{position}); },
    bambooChime(position={}) { voice('sine',510,494,0.32,0.09,0,false,{position}); },
    coatButton(position={}) { voice('noise',1800,720,0.073,0.09,0,false,{position}); },
    teacupSetdown(position={}) { voice('sine',1190,1020,0.16,0.09,0,false,{position}); },
    wickerFlex(position={}) { voice('noise',650,260,0.31,0.1,0,false,{position}); },
    mailSlot(position={}) { voice('triangle',520,140,0.18,0.1,0,false,{position}); },
    pondBubble(position={}) { voice('sine',290,540,0.12,0.08,0,false,{position}); },
    shedHinge(position={}) { voice('triangle',205,405,0.37,0.075,0,false,{position}); },
    gardenShears(position={}) { voice('noise',2800,650,0.15,0.1,0,false,{position}); },
    hoseCoupling(position={}) { voice('triangle',540,150,0.19,0.09,0,false,{position}); },
    brickSetdown(position={}) { voice('sine',155,53,0.16,0.14,0,false,{position}); },
    dryTwig(position={}) { voice('noise',1700,390,0.1,0.11,0,false,{position}); },
    birdbathDrip(position={}) { voice('sine',860,480,0.12,0.084,0,false,{position}); },
    gardenLatch(position={}) { voice('triangle',640,220,0.15,0.08,0,false,{position}); },
    suitcaseRoll(position={}) { voice('noise',490,220,0.46,0.11,0,false,{position}); },
    ticketTear(position={}) { voice('noise',2600,800,0.16,0.1,0,false,{position}); },
    benchCreak(position={}) { voice('triangle',220,96,0.32,0.08,0,false,{position}); },
    thermosCap(position={}) { voice('triangle',690,245,0.14,0.081,0,false,{position}); },
    platformBell(position={}) { voice('sine',1040,1020,0.54,0.08,0,false,{position}); },
    awningFlutter(position={}) { voice('noise',930,410,0.49,0.11,0,false,{position}); },
    chalkStroke(position={}) { voice('noise',2100,710,0.24,0.095,0,false,{position}); },
    chalkTap(position={}) { voice('triangle',840,345,0.082,0.088,0,false,{position}); },
    deskDrawer(position={}) { voice('noise',510,235,0.32,0.1,0,false,{position}); },
    pencilDrop(position={}) { voice('triangle',1130,320,0.12,0.085,0,false,{position}); },
    schoolBell(position={}) { voice('sine',880,850,0.79,0.085,0,false,{position}); },
    notebookClose(position={}) { voice('noise',690,210,0.19,0.12,0,false,{position}); },
    oarDip(position={}) { voice('noise',1250,310,0.32,0.12,0,false,{position}); },
    dockRope(position={}) { voice('noise',540,300,0.26,0.09,0,false,{position}); },
    buoyBell(position={}) { voice('sine',540,521,0.74,0.09,0,false,{position}); },
    boatCabinLatch(position={}) { voice('triangle',570,160,0.14,0.098,0,false,{position}); },
    smallWaveBreak(position={}) { voice('noise',910,210,0.67,0.14,0,false,{position}); },
    dockBoardKnock(position={}) { voice('triangle',186,74,0.22,0.12,0,false,{position}); },
    marketBasket(position={}) { voice('noise',760,300,0.22,0.1,0,false,{position}); },
    scaleTick(position={}) { voice('triangle',1180,470,0.09,0.083,0,false,{position}); },
    paperBag(position={}) { voice('noise',1810,640,0.31,0.11,0,false,{position}); },
    produceSetdown(position={}) { voice('sine',139,54,0.18,0.12,0,false,{position}); },
    shopBell(position={}) { voice('sine',1480,1400,0.49,0.08,0,false,{position}); },
    stallShutter(position={}) { voice('noise',550,230,0.61,0.12,0,false,{position}); },
    socketClick(position={}) { voice('triangle',970,310,0.1,0.09,0,false,{position}); },
    toolboxSetdown(position={}) { voice('sine',135,49,0.26,0.15,0,false,{position}); },
    sandpaperPass(position={}) { voice('noise',2200,650,0.36,0.095,0,false,{position}); },
    workbenchVise(position={}) { voice('triangle',280,150,0.3,0.08,0,false,{position}); },
    measuringTapeRetract(position={}) { voice('noise',2980,760,0.23,0.11,0,false,{position}); },
    spannerRing(position={}) { voice('sine',1320,1270,0.42,0.077,0,false,{position}); },
    tripodClamp(position={}) { voice('triangle',740,280,0.12,0.09,0,false,{position}); },
    filmCanister(position={}) { voice('sine',1210,790,0.22,0.085,0,false,{position}); },
    boomPoleSlide(position={}) { voice('noise',960,460,0.31,0.1,0,false,{position}); },
    slateClap(position={}) { voice('noise',2800,570,0.08,0.12,0,false,{position}); },
    lensCapSnap(position={}) { voice('triangle',1430,460,0.085,0.095,0,false,{position}); },
    lightStandFoot(position={}) { voice('sine',147,55,0.2,0.13,0,false,{position}); },
    ticketTear(position={}) { voice('sawtooth',710,170,0.13,0.045,0,false,{position}); },
    turnstileClick(position={}) { voice('square',450,240,0.07,0.035,0,false,{position}); },
    platformChime(position={}) { voice('sine',650,910,0.4,0.13,0,false,{position}); },
    luggageLatch(position={}) { voice('triangle',420,120,0.12,0.11,0,false,{position}); },
    trainAirBrake(position={}) { voice('sawtooth',290,63,0.45,0.036,0,false,{position}); },
    stationBell(position={}) { voice('sine',980,970,0.55,0.15,0,false,{position}); },
    bookSetdown(position={}) { voice('triangle',210,75,0.18,0.12,0,false,{position}); },
    pageFlick(position={}) { voice('sawtooth',490,150,0.1,0.028,0,false,{position}); },
    deskDrawerSlide(position={}) { voice('triangle',175,95,0.33,0.1,0,false,{position}); },
    pencilTap(position={}) { voice('square',1140,690,0.055,0.024,0,false,{position}); },
    cardCatalogClick(position={}) { voice('square',360,240,0.08,0.032,0,false,{position}); },
    readingLampSwitch(position={}) { voice('triangle',870,340,0.075,0.08,0,false,{position}); },
    shopDoorBell(position={}) { voice('sine',1250,1100,0.46,0.12,0,false,{position}); },
    registerLatch(position={}) { voice('square',520,210,0.08,0.035,0,false,{position}); },
    coinTrayPing(position={}) { voice('sine',1750,1500,0.26,0.105,0,false,{position}); },
    paperBagCrinkle(position={}) { voice('sawtooth',620,140,0.17,0.035,0,false,{position}); },
    glassBottleSet(position={}) { voice('triangle',880,310,0.18,0.09,0,false,{position}); },
    shopShutterRattle(position={}) { voice('sawtooth',290,70,0.38,0.043,0,false,{position}); },
    galleyPanSet(position={}) { voice('triangle',550,155,0.19,0.12,0,false,{position}); },
    ovenTimerPing(position={}) { voice('sine',1480,1470,0.41,0.13,0,false,{position}); },
    cuttingBoardChop(position={}) { voice('square',220,81,0.065,0.043,0,false,{position}); },
    ceramicPlateClink(position={}) { voice('sine',2040,1690,0.19,0.09,0,false,{position}); },
    kettleRise(position={}) { voice('sine',780,1650,0.45,0.08,0,false,{position}); },
    stoveDialTick(position={}) { voice('square',660,400,0.06,0.028,0,false,{position}); },
    dockCleatRing(position={}) { voice('triangle',960,490,0.22,0.09,0,false,{position}); },
    mooringRopeCreak(position={}) { voice('sawtooth',201,95,0.36,0.032,0,false,{position}); },
    woodPierStep(position={}) { voice('triangle',210,74,0.14,0.11,0,false,{position}); },
    harborFenderThump(position={}) { voice('sine',130,48,0.21,0.11,0,false,{position}); },
    oarWaterDip(position={}) { voice('sawtooth',330,72,0.25,0.03,0,false,{position}); },
    gangwayClank(position={}) { voice('square',460,190,0.16,0.035,0,false,{position}); },
    theaterSeatFold(position={}) { voice('triangle',270,86,0.18,0.1,0,false,{position}); },
    velvetCurtainPull(position={}) { voice('sawtooth',390,105,0.35,0.027,0,false,{position}); },
    stageTrapLatch(position={}) { voice('square',460,185,0.08,0.041,0,false,{position}); },
    projectorSwitch(position={}) { voice('triangle',930,400,0.075,0.075,0,false,{position}); },
    ticketScannerBeep(position={}) { voice('sine',1380,1380,0.093,0.095,0,false,{position}); },
    backstageCueBuzzer(position={}) { voice('square',288,282,0.19,0.034,0,false,{position}); },
    wetGravelScuff(position={}) { voice('noise',2550*(0.94+Math.random()*0.12),835,0.18*(0.92+Math.random()*0.16),0.15,0,false,{position}); },
    raincoatSleeveBrush(position={}) { voice('noise',1850*(0.94+Math.random()*0.12),510,0.26*(0.92+Math.random()*0.16),0.105,0,false,{position}); },
    puddleToeSplash(position={}) { voice('noise',3160*(0.94+Math.random()*0.12),480,0.21*(0.92+Math.random()*0.16),0.17,0,false,{position}); },
    soakedMatPress(position={}) { voice('noise',485*(0.94+Math.random()*0.12),135,0.22*(0.92+Math.random()*0.16),0.13,0,false,{position}); },
    drainGrateRunoff(position={}) { voice('noise',1920*(0.94+Math.random()*0.12),1110,0.62*(0.92+Math.random()*0.16),0.12,0,false,{position}); },
    umbrellaShakeSpray(position={}) { voice('noise',4250*(0.94+Math.random()*0.12),1050,0.29*(0.92+Math.random()*0.16),0.14,0,false,{position}); },
    dryReedBrush(position={}) { voice('noise',3000*(0.94+Math.random()*0.12),1560,0.29*(0.92+Math.random()*0.16),0.12,0,false,{position}); },
    leafLitterToe(position={}) { voice('noise',2430*(0.94+Math.random()*0.12),620,0.16*(0.92+Math.random()*0.16),0.15,0,false,{position}); },
    gravelSlopeSkid(position={}) { voice('noise',3400*(0.94+Math.random()*0.12),980,0.36*(0.92+Math.random()*0.16),0.15,0,false,{position}); },
    pineNeedleScuff(position={}) { voice('noise',1670*(0.94+Math.random()*0.12),530,0.24*(0.92+Math.random()*0.16),0.11,0,false,{position}); },
    looseBarkScrape(position={}) { voice('noise',1100*(0.94+Math.random()*0.12),350,0.31*(0.92+Math.random()*0.16),0.11,0,false,{position}); },
    dryTwigCrush(position={}) { voice('noise',3750*(0.94+Math.random()*0.12),840,0.105*(0.92+Math.random()*0.16),0.14,0,false,{position}); },
    canvasTentFlap(position={}) { voice('noise',1300*(0.94+Math.random()*0.12),360,0.48*(0.92+Math.random()*0.16),0.14,0,false,{position}); },
    tentZipPull(position={}) { voice('noise',3200*(0.94+Math.random()*0.12),1550,0.35*(0.92+Math.random()*0.16),0.13,0,false,{position}); },
    sleepingBagShift(position={}) { voice('noise',1400*(0.94+Math.random()*0.12),370,0.35*(0.92+Math.random()*0.16),0.12,0,false,{position}); },
    campTarpDrag(position={}) { voice('noise',2250*(0.94+Math.random()*0.12),655,0.56*(0.92+Math.random()*0.16),0.14,0,false,{position}); },
    campStoveGasHiss(position={}) { voice('noise',4100*(0.94+Math.random()*0.12),3050,0.59*(0.92+Math.random()*0.16),0.105,0,false,{position}); },
    campfireEmberSnap(position={}) { voice('noise',5320*(0.94+Math.random()*0.12),1120,0.07*(0.92+Math.random()*0.16),0.18,0,false,{position}); },
    marketJuteSackShift(position={}) { voice('noise',1020*(0.94+Math.random()*0.12),360,0.32*(0.92+Math.random()*0.16),0.12,0,false,{position}); },
    marketWickerFlex(position={}) { voice('noise',1860*(0.94+Math.random()*0.12),550,0.2*(0.92+Math.random()*0.16),0.12,0,false,{position}); },
    marketProduceCrateDrag(position={}) { voice('noise',860*(0.94+Math.random()*0.12),190,0.48*(0.92+Math.random()*0.16),0.14,0,false,{position}); },
    marketWaxPaperTwist(position={}) { voice('noise',3720*(0.94+Math.random()*0.12),1240,0.23*(0.92+Math.random()*0.16),0.12,0,false,{position}); },
    marketCanvasAwningFlap(position={}) { voice('noise',1600*(0.94+Math.random()*0.12),495,0.38*(0.92+Math.random()*0.16),0.11,0,false,{position}); },
    marketDryBeansPour(position={}) { voice('noise',4540*(0.94+Math.random()*0.12),1700,0.52*(0.92+Math.random()*0.16),0.14,0,false,{position}); },
    laundryLinenUnfold(position={}) { voice('noise',1840*(0.94+Math.random()*0.12),490,0.36*(0.92+Math.random()*0.16),0.14,0,false,{position}); },
    laundryBristleScrub(position={}) { voice('noise',2900*(0.94+Math.random()*0.12),830,0.32*(0.92+Math.random()*0.16),0.13,0,false,{position}); },
    laundryWickerSetdown(position={}) { voice('noise',970*(0.94+Math.random()*0.12),190,0.16*(0.92+Math.random()*0.16),0.15,0,false,{position}); },
    laundryTowelTwist(position={}) { voice('noise',1400*(0.94+Math.random()*0.12),580,0.31*(0.92+Math.random()*0.16),0.11,0,false,{position}); },
    laundryTapRinse(position={}) { voice('noise',4000*(0.94+Math.random()*0.12),1700,0.54*(0.92+Math.random()*0.16),0.135,0,false,{position}); },
    laundrySheetSnap(position={}) { voice('noise',3600*(0.94+Math.random()*0.12),710,0.15*(0.92+Math.random()*0.16),0.17,0,false,{position}); },
    gardenSeedPacketShake(position={}) { voice('noise',3880*(0.94+Math.random()*0.12),1390,0.26*(0.92+Math.random()*0.16),0.13,0,false,{position}); },
    gardenPottingSoilPour(position={}) { voice('noise',2330*(0.94+Math.random()*0.12),625,0.54*(0.92+Math.random()*0.16),0.15,0,false,{position}); },
    gardenHoseSprayPass(position={}) { voice('noise',4800*(0.94+Math.random()*0.12),2090,0.66*(0.92+Math.random()*0.16),0.11,0,false,{position}); },
    gardenMulchRakePull(position={}) { voice('noise',1720*(0.94+Math.random()*0.12),570,0.43*(0.92+Math.random()*0.16),0.14,0,false,{position}); },
    gardenGlovePull(position={}) { voice('noise',1020*(0.94+Math.random()*0.12),420,0.19*(0.92+Math.random()*0.16),0.11,0,false,{position}); },
    gardenLeafSnip(position={}) { voice('noise',4680*(0.94+Math.random()*0.12),870,0.084*(0.92+Math.random()*0.16),0.17,0,false,{position}); },
    atelierTracingPaperLift(position={}) { voice('noise',3460*(0.94+Math.random()*0.12),1280,0.24*(0.92+Math.random()*0.16),0.12,0,false,{position}); },
    atelierGraphiteStroke(position={}) { voice('noise',2120*(0.94+Math.random()*0.12),640,0.34*(0.92+Math.random()*0.16),0.125,0,false,{position}); },
    atelierCanvasStretch(position={}) { voice('noise',1420*(0.94+Math.random()*0.12),405,0.31*(0.92+Math.random()*0.16),0.14,0,false,{position}); },
    atelierBrushAcrossCanvas(position={}) { voice('noise',2780*(0.94+Math.random()*0.12),950,0.37*(0.92+Math.random()*0.16),0.12,0,false,{position}); },
    atelierChalkRub(position={}) { voice('noise',4150*(0.94+Math.random()*0.12),1600,0.27*(0.92+Math.random()*0.16),0.11,0,false,{position}); },
    atelierMaskingTapePeel(position={}) { voice('noise',3710*(0.94+Math.random()*0.12),820,0.42*(0.92+Math.random()*0.16),0.15,0,false,{position}); },
    sewingDenimFold(position={}) { voice('noise',1590*(0.94+Math.random()*0.12),460,0.32*(0.92+Math.random()*0.16),0.13,0,false,{position}); },
    sewingThreadSpoolRoll(position={}) { voice('noise',1950*(0.94+Math.random()*0.12),530,0.31*(0.92+Math.random()*0.16),0.11,0,false,{position}); },
    sewingPatternPaperCrumple(position={}) { voice('noise',3410*(0.94+Math.random()*0.12),1120,0.38*(0.92+Math.random()*0.16),0.13,0,false,{position}); },
    sewingFabricShear(position={}) { voice('noise',5100*(0.94+Math.random()*0.12),1600,0.15*(0.92+Math.random()*0.16),0.14,0,false,{position}); },
    sewingVelcroPeel(position={}) { voice('noise',4090*(0.94+Math.random()*0.12),690,0.3*(0.92+Math.random()*0.16),0.16,0,false,{position}); },
    sewingIronSteamBurst(position={}) { voice('noise',4420*(0.94+Math.random()*0.12),2200,0.53*(0.92+Math.random()*0.16),0.12,0,false,{position}); },
    bikeWorkshopRagWipe(position={}) { voice('noise',2200*(0.94+Math.random()*0.12),660,0.36*(0.92+Math.random()*0.16),0.13,0,false,{position}); },
    bikeWorkshopChainBrush(position={}) { voice('noise',3600*(0.94+Math.random()*0.12),1400,0.32*(0.92+Math.random()*0.16),0.12,0,false,{position}); },
    bikeWorkshopTireBeadUnseat(position={}) { voice('noise',1750*(0.94+Math.random()*0.12),230,0.105*(0.92+Math.random()*0.16),0.18,0,false,{position}); },
    bikeWorkshopFloorPumpStroke(position={}) { voice('noise',3170*(0.94+Math.random()*0.12),890,0.44*(0.92+Math.random()*0.16),0.13,0,false,{position}); },
    bikeWorkshopValveCapTwist(position={}) { voice('noise',2430*(0.94+Math.random()*0.12),1040,0.19*(0.92+Math.random()*0.16),0.1,0,false,{position}); },
    bikeWorkshopGravelTireRoll(position={}) { voice('noise',1950*(0.94+Math.random()*0.12),520,0.57*(0.92+Math.random()*0.16),0.15,0,false,{position}); },
    bakeryFlourSift(position={}) { voice('noise',3820*(0.94+Math.random()*0.12),1270,0.58*(0.92+Math.random()*0.16),0.12,0,false,{position}); },
    bakeryDoughFold(position={}) { voice('noise',920*(0.94+Math.random()*0.12),235,0.23*(0.92+Math.random()*0.16),0.15,0,false,{position}); },
    bakeryRollingPinPass(position={}) { voice('noise',1650*(0.94+Math.random()*0.12),450,0.39*(0.92+Math.random()*0.16),0.13,0,false,{position}); },
    bakeryParchmentCrinkle(position={}) { voice('noise',4710*(0.94+Math.random()*0.12),1500,0.29*(0.92+Math.random()*0.16),0.13,0,false,{position}); },
    bakeryOvenMittBrush(position={}) { voice('noise',1860*(0.94+Math.random()*0.12),610,0.31*(0.92+Math.random()*0.16),0.11,0,false,{position}); },
    bakeryCoolingRackSet(position={}) { voice('noise',2800*(0.94+Math.random()*0.12),580,0.14*(0.92+Math.random()*0.16),0.15,0,false,{position}); },
    deliveryCardboardFlap(position={}) { voice('noise',2200*(0.94+Math.random()*0.12),510,0.26*(0.92+Math.random()*0.16),0.14,0,false,{position}); },
    deliveryBubbleWrapPop(position={}) { voice('noise',4900*(0.94+Math.random()*0.12),800,0.06*(0.92+Math.random()*0.16),0.17,0,false,{position}); },
    deliveryPackingTapePull(position={}) { voice('noise',4100*(0.94+Math.random()*0.12),1370,0.44*(0.92+Math.random()*0.16),0.13,0,false,{position}); },
    deliveryKraftFillerRustle(position={}) { voice('noise',3490*(0.94+Math.random()*0.12),1040,0.33*(0.92+Math.random()*0.16),0.12,0,false,{position}); },
    deliveryCartWheelRumble(position={}) { voice('noise',720*(0.94+Math.random()*0.12),165,0.61*(0.92+Math.random()*0.16),0.14,0,false,{position}); },
    deliveryFoamInsertSlide(position={}) { voice('noise',1600*(0.94+Math.random()*0.12),530,0.37*(0.92+Math.random()*0.16),0.11,0,false,{position}); },
    potteryClaySlap(position={}) { voice('noise',1220*(0.94+Math.random()*0.12),195,0.13*(0.92+Math.random()*0.16),0.17,0,false,{position}); },
    potteryWetSpongeWipe(position={}) { voice('noise',2940*(0.94+Math.random()*0.12),840,0.39*(0.92+Math.random()*0.16),0.12,0,false,{position}); },
    potteryTrimShavingCurl(position={}) { voice('noise',3220*(0.94+Math.random()*0.12),1250,0.25*(0.92+Math.random()*0.16),0.11,0,false,{position}); },
    potteryFootRingScrape(position={}) { voice('noise',2160*(0.94+Math.random()*0.12),620,0.32*(0.92+Math.random()*0.16),0.13,0,false,{position}); },
    potteryKilnShelfSlide(position={}) { voice('noise',970*(0.94+Math.random()*0.12),280,0.48*(0.92+Math.random()*0.16),0.12,0,false,{position}); },
    potteryGlazeStir(position={}) { voice('noise',1880*(0.94+Math.random()*0.12),770,0.51*(0.92+Math.random()*0.16),0.11,0,false,{position}); },
    cafeTeaLeavesScoop(position={}) { voice('noise',3450*(0.94+Math.random()*0.12),1030,0.23*(0.92+Math.random()*0.16),0.13,0,false,{position}); },
    cafeTeaStreamPour(position={}) { voice('noise',2660*(0.94+Math.random()*0.12),1220,0.58*(0.92+Math.random()*0.16),0.14,0,false,{position}); },
    cafeSteamWandPurge(position={}) { voice('noise',4910*(0.94+Math.random()*0.12),2300,0.34*(0.92+Math.random()*0.16),0.12,0,false,{position}); },
    cafeCoffeeGrindBurst(position={}) { voice('noise',1650*(0.94+Math.random()*0.12),590,0.53*(0.92+Math.random()*0.16),0.13,0,false,{position}); },
    cafeNapkinUnfold(position={}) { voice('noise',3790*(0.94+Math.random()*0.12),1150,0.27*(0.92+Math.random()*0.16),0.12,0,false,{position}); },
    cafeCupSetOnCork(position={}) { voice('noise',735*(0.94+Math.random()*0.12),160,0.12*(0.92+Math.random()*0.16),0.15,0,false,{position}); },
    stationeryEnvelopeFlapLift(position={}) { voice('noise',3030*(0.94+Math.random()*0.12),730,0.24*(0.92+Math.random()*0.16),0.13,0,false,{position}); },
    stationeryAdhesiveSealPress(position={}) { voice('noise',1200*(0.94+Math.random()*0.12),290,0.17*(0.92+Math.random()*0.16),0.14,0,false,{position}); },
    stationeryMarkerCapPull(position={}) { voice('noise',2900*(0.94+Math.random()*0.12),540,0.09*(0.92+Math.random()*0.16),0.14,0,false,{position}); },
    stationeryEraserAcrossPaper(position={}) { voice('noise',1490*(0.94+Math.random()*0.12),560,0.36*(0.92+Math.random()*0.16),0.12,0,false,{position}); },
    stationeryStaplerStrike(position={}) { voice('noise',3440*(0.94+Math.random()*0.12),360,0.1*(0.92+Math.random()*0.16),0.16,0,false,{position}); },
    stationeryCardstockShuffle(position={}) { voice('noise',4050*(0.94+Math.random()*0.12),1370,0.38*(0.92+Math.random()*0.16),0.12,0,false,{position}); },
    aquariumGravelScoop(position={}) { voice('noise',3200*(0.94+Math.random()*0.12),920,0.29*(0.92+Math.random()*0.16),0.14,0,false,{position}); },
    aquariumFilterOutflow(position={}) { voice('noise',2100*(0.94+Math.random()*0.12),1320,0.68*(0.92+Math.random()*0.16),0.105,0,false,{position}); },
    aquariumNetLift(position={}) { voice('noise',4700*(0.94+Math.random()*0.12),960,0.19*(0.92+Math.random()*0.16),0.12,0,false,{position}); },
    aquariumAirBubbleBurst(position={}) { voice('noise',5100*(0.94+Math.random()*0.12),1900,0.092*(0.92+Math.random()*0.16),0.13,0,false,{position}); },
    aquariumGlassSqueegee(position={}) { voice('noise',1660*(0.94+Math.random()*0.12),420,0.37*(0.92+Math.random()*0.16),0.11,0,false,{position}); },
    aquariumLidLower(position={}) { voice('noise',1070*(0.94+Math.random()*0.12),230,0.12*(0.92+Math.random()*0.16),0.14,0,false,{position}); },
    museumVelvetRopeLift(position={}) { voice('noise',1380*(0.94+Math.random()*0.12),370,0.23*(0.92+Math.random()*0.16),0.11,0,false,{position}); },
    museumDisplayCaseSlide(position={}) { voice('noise',2340*(0.94+Math.random()*0.12),580,0.41*(0.92+Math.random()*0.16),0.13,0,false,{position}); },
    museumDustBrushSweep(position={}) { voice('noise',3400*(0.94+Math.random()*0.12),1040,0.33*(0.92+Math.random()*0.16),0.12,0,false,{position}); },
    museumArchiveTissueLift(position={}) { voice('noise',4640*(0.94+Math.random()*0.12),1350,0.25*(0.92+Math.random()*0.16),0.11,0,false,{position}); },
    museumPlinthPadPress(position={}) { voice('noise',810*(0.94+Math.random()*0.12),165,0.12*(0.92+Math.random()*0.16),0.13,0,false,{position}); },
    museumMarbleHeelTap(position={}) { voice('noise',2940*(0.94+Math.random()*0.12),540,0.11*(0.92+Math.random()*0.16),0.16,0,false,{position}); },
    shoeShopSuedeBrush(position={}) { voice('noise',2160*(0.94+Math.random()*0.12),650,0.33*(0.92+Math.random()*0.16),0.12,0,false,{position}); },
    shoeShopLacePull(position={}) { voice('noise',3100*(0.94+Math.random()*0.12),950,0.19*(0.92+Math.random()*0.16),0.13,0,false,{position}); },
    shoeShopHeelSet(position={}) { voice('noise',990*(0.94+Math.random()*0.12),170,0.115*(0.92+Math.random()*0.16),0.15,0,false,{position}); },
    shoeShopTissueLift(position={}) { voice('noise',4500*(0.94+Math.random()*0.12),1570,0.25*(0.92+Math.random()*0.16),0.11,0,false,{position}); },
    shoeShopRubberSoleBend(position={}) { voice('noise',1790*(0.94+Math.random()*0.12),450,0.3*(0.92+Math.random()*0.16),0.12,0,false,{position}); },
    shoeShopBoxLidSlide(position={}) { voice('noise',2680*(0.94+Math.random()*0.12),790,0.39*(0.92+Math.random()*0.16),0.13,0,false,{position}); },
    greenhousePropagationTrayFlex(position={}) { voice('noise',2570*(0.94+Math.random()*0.12),620,0.24*(0.92+Math.random()*0.16),0.13,0,false,{position}); },
    greenhouseMisterSpritz(position={}) { voice('noise',5500*(0.94+Math.random()*0.12),1790,0.19*(0.92+Math.random()*0.16),0.13,0,false,{position}); },
    greenhousePerliteScoop(position={}) { voice('noise',3590*(0.94+Math.random()*0.12),1210,0.34*(0.92+Math.random()*0.16),0.12,0,false,{position}); },
    greenhouseShadeClothSlide(position={}) { voice('noise',1550*(0.94+Math.random()*0.12),455,0.43*(0.92+Math.random()*0.16),0.11,0,false,{position}); },
    greenhousePlantLabelInsert(position={}) { voice('noise',2200*(0.94+Math.random()*0.12),540,0.13*(0.92+Math.random()*0.16),0.13,0,false,{position}); },
    greenhouseTerracottaSet(position={}) { voice('noise',1240*(0.94+Math.random()*0.12),195,0.14*(0.92+Math.random()*0.16),0.16,0,false,{position}); },
    woodshopPlanerPass(position={}) { voice('noise',2400*(0.94+Math.random()*0.12),680,0.47*(0.92+Math.random()*0.16),0.14,0,false,{position}); },
    woodshopChiselTap(position={}) { voice('noise',3950*(0.94+Math.random()*0.12),650,0.098*(0.92+Math.random()*0.16),0.17,0,false,{position}); },
    woodshopDowelSeat(position={}) { voice('noise',1250*(0.94+Math.random()*0.12),250,0.13*(0.92+Math.random()*0.16),0.14,0,false,{position}); },
    woodshopSawdustBrush(position={}) { voice('noise',2890*(0.94+Math.random()*0.12),1270,0.41*(0.92+Math.random()*0.16),0.11,0,false,{position}); },
    woodshopBoardAcrossBench(position={}) { voice('noise',1050*(0.94+Math.random()*0.12),310,0.45*(0.92+Math.random()*0.16),0.125,0,false,{position}); },
    woodshopGlueBottleSqueeze(position={}) { voice('noise',1770*(0.94+Math.random()*0.12),520,0.26*(0.92+Math.random()*0.16),0.1,0,false,{position}); },
    beachTowelSandShake(position={}) { voice('noise',3100*(0.94+Math.random()*0.12),960,0.39*(0.92+Math.random()*0.16),0.13,0,false,{position}); },
    beachShellScoop(position={}) { voice('noise',3980*(0.94+Math.random()*0.12),1520,0.25*(0.92+Math.random()*0.16),0.13,0,false,{position}); },
    beachSandPailTip(position={}) { voice('noise',2530*(0.94+Math.random()*0.12),780,0.52*(0.92+Math.random()*0.16),0.14,0,false,{position}); },
    beachFlipFlopStep(position={}) { voice('noise',1670*(0.94+Math.random()*0.12),360,0.14*(0.92+Math.random()*0.16),0.14,0,false,{position}); },
    beachFoamWashRetreat(position={}) { voice('noise',2830*(0.94+Math.random()*0.12),1400,0.72*(0.92+Math.random()*0.16),0.12,0,false,{position}); },
    beachUmbrellaFabricFlutter(position={}) { voice('noise',1550*(0.94+Math.random()*0.12),470,0.38*(0.92+Math.random()*0.16),0.11,0,false,{position}); },
    underpassDrainDribble(position={}) { voice('noise',2650*(0.94+Math.random()*0.12),1120,0.66*(0.92+Math.random()*0.16),0.12,0,false,{position}); },
    underpassTireSprayPass(position={}) { voice('noise',3380*(0.94+Math.random()*0.12),1230,0.7*(0.92+Math.random()*0.16),0.14,0,false,{position}); },
    underpassLoosePaperSkitter(position={}) { voice('noise',4280*(0.94+Math.random()*0.12),1340,0.35*(0.92+Math.random()*0.16),0.11,0,false,{position}); },
    underpassConcreteHeel(position={}) { voice('noise',1600*(0.94+Math.random()*0.12),280,0.15*(0.92+Math.random()*0.16),0.15,0,false,{position}); },
    underpassRailRattle(position={}) { voice('noise',2970*(0.94+Math.random()*0.12),530,0.36*(0.92+Math.random()*0.16),0.12,0,false,{position}); },
    underpassTrafficWash(position={}) { voice('noise',930*(0.94+Math.random()*0.12),260,0.82*(0.92+Math.random()*0.16),0.11,0,false,{position}); },
    concourseCoatBrush(position={}) { voice('noise',2180*(0.94+Math.random()*0.12),570,0.29*(0.92+Math.random()*0.16),0.12,0,false,{position:{pan:-0.38,distance:1,...position},ambient:false}); },
    concourseSuitcaseRoll(position={}) { voice('noise',1120*(0.94+Math.random()*0.12),295,0.69*(0.92+Math.random()*0.16),0.13,0,false,{position:{pan:0.48,distance:3,...position},ambient:false}); },
    concourseVentWash(position={}) { voice('noise',880*(0.94+Math.random()*0.12),330,0.88*(0.92+Math.random()*0.16),0.105,0,false,{position:{pan:-0.67,distance:4,...position},ambient:true}); },
    concourseDistantFootfall(position={}) { voice('noise',1250*(0.94+Math.random()*0.12),260,0.16*(0.92+Math.random()*0.16),0.145,0,false,{position:{pan:0.54,distance:5,...position},ambient:false}); },
    concourseDoorAirRush(position={}) { voice('noise',3720*(0.94+Math.random()*0.12),1260,0.56*(0.92+Math.random()*0.16),0.13,0,false,{position:{pan:-0.45,distance:2,...position},ambient:false}); },
    concourseCrowdWash(position={}) { voice('noise',720*(0.94+Math.random()*0.12),450,0.96*(0.92+Math.random()*0.16),0.11,0,false,{position:{pan:0.66,distance:5,...position},ambient:true}); },
    garageRollerDoorTravel(position={}) { voice('noise',1150*(0.94+Math.random()*0.12),290,0.76*(0.92+Math.random()*0.16),0.13,0,false,{position:{pan:-0.45,distance:4,...position},ambient:false}); },
    garageConcreteSoleScuff(position={}) { voice('noise',2450*(0.94+Math.random()*0.12),740,0.23*(0.92+Math.random()*0.16),0.14,0,false,{position:{pan:0.25,distance:1,...position},ambient:false}); },
    garageRainGrateDrip(position={}) { voice('noise',3990*(0.94+Math.random()*0.12),1140,0.16*(0.92+Math.random()*0.16),0.13,0,false,{position:{pan:-0.62,distance:3,...position},ambient:false}); },
    garageCartCasterTurn(position={}) { voice('noise',2980*(0.94+Math.random()*0.12),620,0.33*(0.92+Math.random()*0.16),0.12,0,false,{position:{pan:0.48,distance:2,...position},ambient:false}); },
    garageVentFanWash(position={}) { voice('noise',780*(0.94+Math.random()*0.12),325,0.94*(0.92+Math.random()*0.16),0.11,0,false,{position:{pan:-0.65,distance:5,...position},ambient:true}); },
    garageFarRoadWash(position={}) { voice('noise',980*(0.94+Math.random()*0.12),280,0.92*(0.92+Math.random()*0.16),0.11,0,false,{position:{pan:0.65,distance:6,...position},ambient:true}); },
    courtyardStoneStep(position={}) { voice('noise',2100*(0.94+Math.random()*0.12),420,0.16*(0.92+Math.random()*0.16),0.15,0,false,{position:{pan:-0.3,distance:1,...position},ambient:false}); },
    courtyardFountainEdgeSplash(position={}) { voice('noise',4460*(0.94+Math.random()*0.12),1030,0.27*(0.92+Math.random()*0.16),0.13,0,false,{position:{pan:0.45,distance:2,...position},ambient:false}); },
    courtyardIronGateSwing(position={}) { voice('noise',1720*(0.94+Math.random()*0.12),430,0.62*(0.92+Math.random()*0.16),0.12,0,false,{position:{pan:-0.52,distance:3,...position},ambient:false}); },
    courtyardClayPotScrape(position={}) { voice('noise',2990*(0.94+Math.random()*0.12),740,0.28*(0.92+Math.random()*0.16),0.13,0,false,{position:{pan:0.32,distance:2,...position},ambient:false}); },
    courtyardCanopyWind(position={}) { voice('noise',1580*(0.94+Math.random()*0.12),550,0.9*(0.92+Math.random()*0.16),0.11,0,false,{position:{pan:-0.67,distance:4,...position},ambient:true}); },
    courtyardWaterChannelWash(position={}) { voice('noise',2200*(0.94+Math.random()*0.12),1010,0.91*(0.92+Math.random()*0.16),0.11,0,false,{position:{pan:0.68,distance:4,...position},ambient:true}); },
    gymRubberSolePivot(position={}) { voice('noise',2350*(0.94+Math.random()*0.12),620,0.2*(0.92+Math.random()*0.16),0.14,0,false,{position:{pan:-0.33,distance:1,...position},ambient:false}); },
    gymBenchVinylShift(position={}) { voice('noise',1250*(0.94+Math.random()*0.12),350,0.24*(0.92+Math.random()*0.16),0.12,0,false,{position:{pan:0.4,distance:2,...position},ambient:false}); },
    gymMatUnroll(position={}) { voice('noise',2450*(0.94+Math.random()*0.12),810,0.52*(0.92+Math.random()*0.16),0.13,0,false,{position:{pan:-0.48,distance:2,...position},ambient:false}); },
    gymWeightPlateSetdown(position={}) { voice('noise',2650*(0.94+Math.random()*0.12),390,0.14*(0.92+Math.random()*0.16),0.15,0,false,{position:{pan:0.52,distance:3,...position},ambient:false}); },
    gymVentBackground(position={}) { voice('noise',760*(0.94+Math.random()*0.12),310,0.87*(0.92+Math.random()*0.16),0.11,0,false,{position:{pan:-0.64,distance:5,...position},ambient:true}); },
    gymFarTreadmillWash(position={}) { voice('noise',1040*(0.94+Math.random()*0.12),460,0.86*(0.92+Math.random()*0.16),0.11,0,false,{position:{pan:0.65,distance:6,...position},ambient:true}); },
    atticWoodRafterCreak(position={}) { voice('noise',1230*(0.94+Math.random()*0.12),260,0.48*(0.92+Math.random()*0.16),0.13,0,false,{position:{pan:-0.44,distance:3,...position},ambient:false}); },
    atticCardboardDrag(position={}) { voice('noise',1910*(0.94+Math.random()*0.12),560,0.41*(0.92+Math.random()*0.16),0.13,0,false,{position:{pan:0.39,distance:2,...position},ambient:false}); },
    atticDustClothSweep(position={}) { voice('noise',3730*(0.94+Math.random()*0.12),1150,0.36*(0.92+Math.random()*0.16),0.11,0,false,{position:{pan:-0.31,distance:1,...position},ambient:false}); },
    atticTrunkLatchClick(position={}) { voice('noise',4410*(0.94+Math.random()*0.12),610,0.093*(0.92+Math.random()*0.16),0.145,0,false,{position:{pan:0.46,distance:2,...position},ambient:false}); },
    atticRoofRainWash(position={}) { voice('noise',3050*(0.94+Math.random()*0.12),1340,0.96*(0.92+Math.random()*0.16),0.11,0,false,{position:{pan:-0.66,distance:5,...position},ambient:true}); },
    atticWindowDraft(position={}) { voice('noise',1140*(0.94+Math.random()*0.12),480,0.83*(0.92+Math.random()*0.16),0.105,0,false,{position:{pan:0.65,distance:4,...position},ambient:true}); },
    poolLaneRopeRattle(position={}) { voice('noise',2650*(0.94+Math.random()*0.12),740,0.36*(0.92+Math.random()*0.16),0.12,0,false,{position:{pan:-0.46,distance:3,...position},ambient:false}); },
    poolTileBarefootStep(position={}) { voice('noise',1800*(0.94+Math.random()*0.12),290,0.14*(0.92+Math.random()*0.16),0.15,0,false,{position:{pan:0.24,distance:1,...position},ambient:false}); },
    poolLadderWaterDrip(position={}) { voice('noise',4250*(0.94+Math.random()*0.12),1020,0.16*(0.92+Math.random()*0.16),0.14,0,false,{position:{pan:0.46,distance:2,...position},ambient:false}); },
    poolKickboardSetdown(position={}) { voice('noise',1550*(0.94+Math.random()*0.12),310,0.17*(0.92+Math.random()*0.16),0.14,0,false,{position:{pan:-0.38,distance:2,...position},ambient:false}); },
    poolFarWaterWash(position={}) { voice('noise',2340*(0.94+Math.random()*0.12),1100,0.94*(0.92+Math.random()*0.16),0.11,0,false,{position:{pan:-0.64,distance:5,...position},ambient:true}); },
    poolAirHandlerWash(position={}) { voice('noise',810*(0.94+Math.random()*0.12),300,0.85*(0.92+Math.random()*0.16),0.105,0,false,{position:{pan:0.66,distance:6,...position},ambient:true}); },
    lockerBenchSlide(position={}) { voice('noise',1440*(0.94+Math.random()*0.12),360,0.41*(0.92+Math.random()*0.16),0.13,0,false,{position:{pan:-0.36,distance:2,...position},ambient:false}); },
    lockerDoorLatch(position={}) { voice('noise',3330*(0.94+Math.random()*0.12),640,0.12*(0.92+Math.random()*0.16),0.14,0,false,{position:{pan:0.41,distance:2,...position},ambient:false}); },
    lockerDuffleSetdown(position={}) { voice('noise',1280*(0.94+Math.random()*0.12),270,0.21*(0.92+Math.random()*0.16),0.14,0,false,{position:{pan:-0.49,distance:1,...position},ambient:false}); },
    lockerWetTowelDrop(position={}) { voice('noise',2330*(0.94+Math.random()*0.12),580,0.18*(0.92+Math.random()*0.16),0.13,0,false,{position:{pan:0.31,distance:1,...position},ambient:false}); },
    lockerDistantShowerWash(position={}) { voice('noise',2920*(0.94+Math.random()*0.12),1420,0.96*(0.92+Math.random()*0.16),0.11,0,false,{position:{pan:-0.66,distance:5,...position},ambient:true}); },
    lockerExhaustWash(position={}) { voice('noise',890*(0.94+Math.random()*0.12),300,0.9*(0.92+Math.random()*0.16),0.105,0,false,{position:{pan:0.62,distance:5,...position},ambient:true}); },
    ferryRampFootfall(position={}) { voice('noise',1800*(0.94+Math.random()*0.12),420,0.15*(0.92+Math.random()*0.16),0.14,0,false,{position:{pan:-0.3,distance:2,...position},ambient:false}); },
    ferrySeatVinylRub(position={}) { voice('noise',1400*(0.94+Math.random()*0.12),480,0.22*(0.92+Math.random()*0.16),0.11,0,false,{position:{pan:0.32,distance:1,...position},ambient:false}); },
    ferryWindowLatch(position={}) { voice('noise',3600*(0.94+Math.random()*0.12),650,0.1*(0.92+Math.random()*0.16),0.14,0,false,{position:{pan:-0.42,distance:2,...position},ambient:false}); },
    ferryDeckSpray(position={}) { voice('noise',4200*(0.94+Math.random()*0.12),1700,0.53*(0.92+Math.random()*0.16),0.13,0,false,{position:{pan:0.5,distance:3,...position},ambient:false}); },
    ferryCabinVent(position={}) { voice('noise',790*(0.94+Math.random()*0.12),320,0.85*(0.92+Math.random()*0.16),0.11,0,false,{position:{pan:-0.64,distance:5,...position},ambient:true}); },
    ferryWakeWash(position={}) { voice('noise',2200*(0.94+Math.random()*0.12),870,0.98*(0.92+Math.random()*0.16),0.12,0,false,{position:{pan:0.66,distance:6,...position},ambient:true}); },
    tramDoorSealRelease(position={}) { voice('noise',2650*(0.94+Math.random()*0.12),820,0.39*(0.92+Math.random()*0.16),0.13,0,false,{position:{pan:-0.45,distance:2,...position},ambient:false}); },
    tramHandrailGrip(position={}) { voice('noise',1640*(0.94+Math.random()*0.12),470,0.18*(0.92+Math.random()*0.16),0.12,0,false,{position:{pan:0.31,distance:1,...position},ambient:false}); },
    tramSeatFabricScuff(position={}) { voice('noise',2160*(0.94+Math.random()*0.12),670,0.27*(0.92+Math.random()*0.16),0.13,0,false,{position:{pan:-0.36,distance:1,...position},ambient:false}); },
    tramWheelFlangeScrape(position={}) { voice('noise',4400*(0.94+Math.random()*0.12),1350,0.56*(0.92+Math.random()*0.16),0.12,0,false,{position:{pan:0.46,distance:4,...position},ambient:false}); },
    tramCabinBlower(position={}) { voice('noise',790*(0.94+Math.random()*0.12),345,0.91*(0.92+Math.random()*0.16),0.11,0,false,{position:{pan:-0.64,distance:5,...position},ambient:true}); },
    tramDistantTrackWash(position={}) { voice('noise',1110*(0.94+Math.random()*0.12),445,0.95*(0.92+Math.random()*0.16),0.11,0,false,{position:{pan:0.65,distance:6,...position},ambient:true}); },
    amphitheaterStoneTread(position={}) { voice('noise',1900*(0.94+Math.random()*0.12),380,0.16*(0.92+Math.random()*0.16),0.14,0,false,{position:{pan:-0.35,distance:2,...position},ambient:false}); },
    amphitheaterProgramFold(position={}) { voice('noise',3900*(0.94+Math.random()*0.12),1110,0.27*(0.92+Math.random()*0.16),0.12,0,false,{position:{pan:0.29,distance:1,...position},ambient:false}); },
    amphitheaterSeatHinge(position={}) { voice('noise',2750*(0.94+Math.random()*0.12),570,0.24*(0.92+Math.random()*0.16),0.13,0,false,{position:{pan:0.44,distance:2,...position},ambient:false}); },
    amphitheaterRigFabricPull(position={}) { voice('noise',1530*(0.94+Math.random()*0.12),420,0.49*(0.92+Math.random()*0.16),0.12,0,false,{position:{pan:-0.47,distance:3,...position},ambient:false}); },
    amphitheaterFarAudienceWash(position={}) { voice('noise',920*(0.94+Math.random()*0.12),460,0.92*(0.92+Math.random()*0.16),0.11,0,false,{position:{pan:-0.65,distance:5,...position},ambient:true}); },
    amphitheaterTreeLineWind(position={}) { voice('noise',1740*(0.94+Math.random()*0.12),620,0.96*(0.92+Math.random()*0.16),0.11,0,false,{position:{pan:0.65,distance:6,...position},ambient:true}); },
    observatoryDomeTrack(position={}) { voice('noise',1200*(0.94+Math.random()*0.12),390,0.73*(0.92+Math.random()*0.16),0.13,0,false,{position:{pan:-0.43,distance:3,...position},ambient:false}); },
    observatoryTripodFoot(position={}) { voice('noise',1360*(0.94+Math.random()*0.12),250,0.15*(0.92+Math.random()*0.16),0.14,0,false,{position:{pan:0.37,distance:2,...position},ambient:false}); },
    observatoryChartUnroll(position={}) { voice('noise',3100*(0.94+Math.random()*0.12),950,0.41*(0.92+Math.random()*0.16),0.12,0,false,{position:{pan:-0.32,distance:1,...position},ambient:false}); },
    observatoryEyepieceCap(position={}) { voice('noise',4700*(0.94+Math.random()*0.12),650,0.075*(0.92+Math.random()*0.16),0.14,0,false,{position:{pan:0.45,distance:1,...position},ambient:false}); },
    observatoryExteriorWind(position={}) { voice('noise',1350*(0.94+Math.random()*0.12),490,1.02*(0.92+Math.random()*0.16),0.11,0,false,{position:{pan:-0.62,distance:6,...position},ambient:true}); },
    observatoryFarVent(position={}) { voice('noise',760*(0.94+Math.random()*0.12),305,0.92*(0.92+Math.random()*0.16),0.1,0,false,{position:{pan:0.64,distance:5,...position},ambient:true}); },
    lighthouseStairTread(position={}) { voice('noise',1830*(0.94+Math.random()*0.12),390,0.19*(0.92+Math.random()*0.16),0.14,0,false,{position:{pan:-0.32,distance:2,...position},ambient:false}); },
    lighthouseLensCoverLift(position={}) { voice('noise',2480*(0.94+Math.random()*0.12),690,0.28*(0.92+Math.random()*0.16),0.13,0,false,{position:{pan:0.36,distance:1,...position},ambient:false}); },
    lighthouseWindowRainTick(position={}) { voice('noise',4460*(0.94+Math.random()*0.12),1100,0.12*(0.92+Math.random()*0.16),0.13,0,false,{position:{pan:0.43,distance:3,...position},ambient:false}); },
    lighthouseRailingRub(position={}) { voice('noise',1740*(0.94+Math.random()*0.12),460,0.31*(0.92+Math.random()*0.16),0.12,0,false,{position:{pan:-0.42,distance:2,...position},ambient:false}); },
    lighthouseCliffSurf(position={}) { voice('noise',1800*(0.94+Math.random()*0.12),710,0.99*(0.92+Math.random()*0.16),0.11,0,false,{position:{pan:-0.65,distance:6,...position},ambient:true}); },
    lighthouseTowerDraft(position={}) { voice('noise',970*(0.94+Math.random()*0.12),405,0.92*(0.92+Math.random()*0.16),0.11,0,false,{position:{pan:0.66,distance:5,...position},ambient:true}); },
    canalLockGateTimber(position={}) { voice('noise',1600*(0.94+Math.random()*0.12),370,0.53*(0.92+Math.random()*0.16),0.14,0,false,{position:{pan:-0.43,distance:3,...position},ambient:false}); },
    canalLockChainGuide(position={}) { voice('noise',2900*(0.94+Math.random()*0.12),680,0.28*(0.92+Math.random()*0.16),0.14,0,false,{position:{pan:0.44,distance:2,...position},ambient:false}); },
    canalLockStoneTread(position={}) { voice('noise',1980*(0.94+Math.random()*0.12),410,0.16*(0.92+Math.random()*0.16),0.15,0,false,{position:{pan:-0.31,distance:1,...position},ambient:false}); },
    canalLockBoatFenderRub(position={}) { voice('noise',1320*(0.94+Math.random()*0.12),350,0.4*(0.92+Math.random()*0.16),0.13,0,false,{position:{pan:0.35,distance:2,...position},ambient:false}); },
    canalLockSluiceWash(position={}) { voice('noise',2440*(0.94+Math.random()*0.12),1040,0.95*(0.92+Math.random()*0.16),0.11,0,false,{position:{pan:-0.63,distance:5,...position},ambient:true}); },
    canalLockBankReedWind(position={}) { voice('noise',1840*(0.94+Math.random()*0.12),570,0.94*(0.92+Math.random()*0.16),0.105,0,false,{position:{pan:0.64,distance:6,...position},ambient:true}); },
    cameraShutter(position={}) {
      voice('noise',3000,900,.065,.135,0,false,{position});
      voice('noise',1900,620,.055,.08,.087,false,{position});
    },
    fabricRustle(position={}) {
      voice('noise',740,520,.21,.085,0,false,{position});
      voice('noise',1150,420,.15,.07,.095,false,{position});
    },
    puddleStep(position={}) {
      voice('noise',1360,530,.21,.16,0,false,{position});
      voice('sine',440,215,.095,.067,.07,false,{position});
      voice('sine',625,335,.09,.048,.13,false,{position});
    },
    keyJingle(position={}) {
      [1770,2320,2820].forEach((f,i)=>voice('sine',f,f*.985,.14,.062,i*.047,false,{position}));
    },
    sceneResolve(position={}) {
      [196,246.94,293.66].forEach((f,i)=>voice('triangle',f,f,.76,.054,i*.08,false,{position,duck:i===2}));
    },
    uiClick() { voice('triangle',1100,620,.075,.08); },
    tireSkid(position={}, intensity=1) {
      const level=Number.isFinite(intensity)?clamp(intensity,.2,1):1;
      voice('noise',1800,530,.52,.17*level,0,false,{position});
      voice('triangle',490,300,.31,.045*level,0,false,{position});
    },
    headlightSwitch(on,position={}) {
      voice('noise',on?2200:1300,450,.075,.09,0,false,{position});
    },
    landing(weight=1) {
      const w=Number.isFinite(weight)?Math.max(.25,Math.min(1,weight)):1;
      voice('sine',85,38,.24,.27*w);
      voice('noise',510,125,.21,.2*w);
    },
    whoosh(position={}){voice('noise',380,2400,.19,.35,0,false,{position,duck:true});voice('noise',2200,270,.29,.29,.12,false,{position,duck:true});},
    stop(){strides.clear();stopEngine();stopAmbience();rotor?.forEach(fade);rotor=null;fade(fountain);fountain=null;}
  };
}

// Browser speech does not expose PCM. onJaw receives an estimated 0–1 envelope.
export function createDialogueLane() {
  const synth=globalThis.speechSynthesis, Utterance=globalThis.SpeechSynthesisUtterance;
  let active, echoTimer, echoUtterance;
  const styles={villain:{pitch:.57,rate:.78},robot:{pitch:1.2,rate:.83},swag:{pitch:.91,rate:1.12},announcer:{pitch:1.06,rate:.92},villainEcho:{pitch:.59,rate:.81}};
  const romanHindi={namaste:"नमस्ते",aap:"आप",kaise:"कैसे",hain:"हैं",hai:"है",main:"मैं",mein:"में",hoon:"हूँ",chalo:"चलो",bhai:"भाई",sheru:"शेरू",theek:"ठीक",shukriya:"शुक्रिया"};
  const voices=()=>synth?.getVoices()?.slice()||[];
  const limit=(v,lo,hi,def)=>Number.isFinite(v)?Math.min(hi,Math.max(lo,v)):def;
  const emit=(fn,...args)=>{try{fn?.(...args);}catch{ /* consumer callback */ }};
  function stop() {
    const hadEcho=!!echoUtterance;
    clearTimeout(echoTimer); echoUtterance=null;
    if(active||hadEcho) {
      const line=active; synth.cancel(); line?.finish('cancelled');
    }
  }
  // Invoke from a user gesture. Hindi pronunciation of Roman text is device dependent.
  function speak(text, options={}) {
    if(options.style!=null&&!Object.hasOwn(styles,options.style)&&options.style!=='natural')return {started:false,reason:'unknown-style'};
    if(!synth || !Utterance) return {started:false,reason:'unsupported'};
    if(typeof text!=='string' || !text.trim() || text.length>1000) return {started:false,reason:'invalid-text'};
    const {character=0,onJaw,onState,voiceURI,mode='hindi'}=options;
    let spoken=text.trim();
    if(mode==='hinglish' && options.normalizeHindi!==false) spoken=spoken.replace(/[A-Za-z]+/g,w=>Object.hasOwn(romanHindi,w.toLowerCase())?romanHindi[w.toLowerCase()]:w);
    if(options.pronunciations && typeof options.pronunciations==='object') {
      spoken=spoken.replace(/[A-Za-z]+/g,w=>{const key=w.toLowerCase(), map=options.pronunciations;return Object.hasOwn(map,key)&&typeof map[key]==='string'?map[key].slice(0,80):w;});
    }
    if(!spoken.trim()||spoken.length>2000)return {started:false,reason:'invalid-pronunciation'};
    const lang=mode==='hinglish' && !/[\u0900-\u097f]/.test(spoken)?'en-IN':'hi-IN';
    const list=voices().filter(v=>!options.localOnly||v.localService), same=list.filter(v=>v.lang.toLowerCase().split(/[-_]/)[0]===lang.slice(0,2));
    const voice=list.find(v=>v.voiceURI===voiceURI)||same.find(v=>v.localService&&v.lang.toLowerCase()===lang.toLowerCase())||same.find(v=>v.localService)||same.find(v=>v.lang.toLowerCase()===lang.toLowerCase())||same[0];
    if(options.localOnly && !voice) return {started:false,reason:'local-voice-unavailable'};
    stop();
    const u=new Utterance(spoken); u.lang=voice?.lang||lang;
    if(voice) u.voice=voice;
    const style=Object.hasOwn(styles,options.style)?styles[options.style]:{};
    if(options.style==='robot') u.text=u.text.replace(/[;:]+/g,', ').replace(/\s+/g,' ');
    const presets=[1,.91,1.12,1.04];
    u.pitch=limit(options.pitch,.5,1.7,style.pitch??(presets[character]||1));
    u.rate=limit(options.rate,.65,1.45,style.rate??.96);
    u.volume=limit(options.volume,0,1,1);
    let timer, watchdog, start=0, boundary=-1, expiry=0, baseline=0, wordEnd=0, jaw=0;
    const line={finish(state,detail) {
      if(active!==line) return;
      active=null;clearInterval(timer);clearTimeout(watchdog);
      emit(onJaw,0,character);emit(onState,state,{character,detail});
    }};
    active=line;
    function tick() {
      if(active!==line) return;
      const t=performance.now(), seconds=(t-start)/1000;
      const index=boundary<0?Math.floor(seconds*10*u.rate):Math.min(wordEnd-1,baseline+Math.floor((t-boundary)*.011*u.rate));
      const ch=u.text[index]||'';
      const gate=/[\s.,!?।]/.test(ch)||!ch||(boundary>=0&&t>expiry);
      const pulse=Math.max(0,Math.sin(seconds*34*u.rate));
      const amp=gate?0:(.12+.66*pulse)*(t<expiry?1:.65)*u.volume;
      jaw+=(amp-jaw)*(amp>jaw?.74:.47);
      emit(onJaw,jaw<.008?0:jaw,character);
    }
    u.onstart=()=>{if(active!==line)return;clearTimeout(watchdog);watchdog=setTimeout(()=>{if(active===line){line.finish('error','timeout');synth.cancel();}},Math.max(15000,u.text.length*450));start=performance.now();timer=setInterval(tick,40);emit(onState,'speaking',{character,lang:u.lang,voice:voice?.name||null});tick();};
    u.onboundary=e=>{if(active!==line)return;boundary=performance.now();baseline=e.charIndex;
      const len=e.charLength>0?e.charLength:(u.text.slice(baseline).match(/^\S+/)?.[0].length||1);
      wordEnd=Math.min(u.text.length,baseline+len);
      expiry=boundary+Math.min(850,Math.max(160,len*72/u.rate));};
    u.onend=()=>{
      if(active!==line)return;
      if(options.style==='villainEcho'&&u.volume>0) {
        // Browser speech cannot be routed through DelayNode. Replay a quiet tail instead.
        const tail=u.text.match(/[^\s.,!?।]+(?=[\s.,!?।]*$)/)?.[0];
        if(tail) {
          const e=new Utterance(tail);echoUtterance=e;e.lang=u.lang;
          if(voice)e.voice=voice;e.pitch=u.pitch;e.rate=u.rate;e.volume=u.volume*.28;
          e.onend=e.onerror=()=>{if(echoUtterance===e)echoUtterance=null;};
          echoTimer=setTimeout(()=>{if(echoUtterance===e)try{synth.speak(e);}catch{echoUtterance=null;}},190);
        }
      }
      line.finish('ended');
    };
    u.onerror=e=>line.finish('error',e.error);
    watchdog=setTimeout(()=>{if(active===line){line.finish('error','start-timeout');synth.cancel();}},8000);
    try{synth.speak(u);}catch{line.finish('error','speech-failed');return {started:false,reason:'speech-failed'};}
    return {started:true,lang:u.lang,voice:voice?.name||null};
  }
  return {supported:!!(synth&&Utterance),voices,onVoicesChanged(callback){
    if(!synth || typeof callback!=='function')return ()=>{};
    const listener=()=>emit(callback,voices());
    synth.addEventListener('voiceschanged',listener);listener();
    return ()=>synth.removeEventListener('voiceschanged',listener);
  },speak,stop};
}

// Call once per studio frame with movement state; this bridge owns no render loop.
export function createStudioMotionAudio(audio=createAudioLane(), readStory=()=>
  typeof playing==='boolean' && typeof st==='number' ? {playing,time:st} : null) {
  const score=[[.4,'courtyardBreeze'],[4.3,'stableBell'],[5.4,'horseHooves'],[8.1,'dholEntry'],[12.2,'nightCrickets'],[16.2,'distantThunder']];
  let previousStory=-1;
  function scoreFrame(night) {
    const state=readStory();
    if(!state||!Number.isFinite(state.time))return;
    const time=state.time;
    const before=time<previousStory?-1:previousStory;
    previousStory=time;
    if(!state.playing || (before>=0&&time-before>1.25))return;
    for(const [at,cue] of score)if(at>before&&at<=time&&(before>=0||time-at<.9)&&
      (cue!=='nightCrickets'||night))audio[cue]?.();
  }
  const lights=new Map(), tires=new Map();
  return {unlock:()=>audio.unlock(),
    update(frame,dt){
      if(!Number.isFinite(dt)||dt<=0||!frame)return;
      scoreFrame(frame.night);
      const seen=new Set();
      for(const c of frame.characters||[]){
        seen.add(c.index);
        audio.updateFootsteps(c.index,c.speed,dt,c.surface,c.position);
      }
      for(let i=0;i<4;i++)if(!seen.has(i))audio.updateFootsteps(i,0,dt);
      const vehicles=new Set();
      for(const v of frame.vehicles||[]){
        if(v.id==null)continue;
        vehicles.add(v.id);
        const intensity=Number.isFinite(v.tireScrub)?v.tireScrub:0;
        let remaining=(tires.get(v.id)||0)-Math.min(dt,.25);
        if(intensity>=.35&&remaining<=0){audio.tireSkid(v.position,intensity);remaining=.58;}
        tires.set(v.id,intensity>=.35?remaining:0);
        const on=!!v.headlights;
        if(frame.night&&lights.has(v.id)&&lights.get(v.id)!==on)audio.headlightSwitch(on,v.position);
        lights.set(v.id,on);
      }
      for(const id of lights.keys())if(!vehicles.has(id)){lights.delete(id);tires.delete(id);}
    },
    reset(){previousStory=-1;lights.clear();tires.clear();audio.stop();}
  };
}
