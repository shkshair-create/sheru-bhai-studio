/* Sheru Bhai Studio — Props batches 01–80. Load after environment.js.
 * Optional placement overrides: helipad, lamps, pots, chairs, benches, bollards, mat (XYZ coordinates).
 */
(function () {
  'use strict';
  const textureCaches = new WeakMap();
  // Studio World uses metres from the northwest corner (+X east, +Z south).
  // Opt in with {world: true}; legacy scenes keep their local coordinates.
  const worldOrigin = [19, 0, 19];
  const worldAnchors = {
    heroReception: [10, 0, 11],
    heroGate: [20.5, 0, 34.7],
    bollards: [[16.7,0,27],[24.3,0,27],[16.7,0,33],[24.3,0,33]],
    welcome: [16.25, 0, 33],
    hospitality: [25.9, 0, 13.5],
    service: [25.2, 0, 16.5]
  };
  function localWorldAnchor(anchor) {
    if (Array.isArray(anchor[0])) return anchor.map(localWorldAnchor);
    return anchor.map((value, axis) => value - worldOrigin[axis]);
  }
  function install(THREE, scene, layout = {}) {
    const name = 'SheruProps';
    const existing = scene.getObjectByName(name);
    if (existing) return existing;
    const root = new THREE.Group();
    root.name = name;
    if (layout.world === true) {
      const defaults = {};
      for (const [key, anchor] of Object.entries(worldAnchors)) defaults[key] = localWorldAnchor(anchor);
      for (const key of ['helipad','lamps','pots','chairs','benches','bollards','mat','gaddi','hospitality','welcome','dakhni','service','potting','watering','gardenTools','tea','reading','heroGate','heroReception','heroStage']) {
        if (layout[key]) defaults[key] = localWorldAnchor(layout[key]);
      }
      layout = {...layout, ...defaults};
      root.position.set(...worldOrigin);
    }
    const box = new THREE.BoxGeometry();
    const ring = new THREE.RingGeometry(0.94, 1, 32).rotateX(-Math.PI / 2);
    const pot = new THREE.CylinderGeometry(0.5, 0.34, 1, 10);
    const leaf = new THREE.IcosahedronGeometry(0.5, 0);
    const batches = new Map();
    function piece(key, geo, color, x,y,z, sx,sy,sz, tilt=0, glow=0) {
      if (!batches.has(key)) batches.set(key, {geo,color,glow, matrices:[]});
      const dummy = new THREE.Object3D();
      dummy.position.set(x,y,z); dummy.scale.set(sx,sy,sz);
      dummy.rotation.x = tilt; dummy.updateMatrix();
      batches.get(key).matrices.push(dummy.matrix);
    }
    const [hx,hy,hz] = layout.helipad || [-6,5.012,-10];
    piece('ring',ring,0xe8c77a,hx,hy,hz,2.2,1,2.2);
    for (const dx of [-0.49,0.49]) piece('paint',box,0xf7e9c9,hx+dx,hy,hz,.18,.012,1.48);
    piece('paint',box,0xf7e9c9,hx,hy,hz,1.02,.012,.18);
    for (const [x,y,z] of layout.lamps || [[-2.72,0,8],[2.72,0,8]]) {
      piece('bronze',box,0x3f332b,x,y+.50,z,.10,1,.10);
      piece('amber',box,0xffcb84,x,y+1.10,z,.21,.21,.21,0,0xef8b30);
      for (const dy of [0.97,1.23]) piece('bronze',box,0x3f332b,x,y+dy,z,.28,.055,.28);
    }
    for (const [x,y,z] of layout.pots || [[-2.05,.04,-4.8],[2.05,.04,-4.8],[-2.85,0,3],[2.85,0,3]]) {
      piece('terra',pot,0xb36448,x,y+.21,z,.47,.42,.47);
      piece('soil',pot,0x493124,x,y+.423,z,.41,.04,.41);
      for (let j=0;j<5;j++) {
        const angle = j*2.4;
        piece(j%2?'leaf light':'leaf dark',leaf,j%2?0x718745:0x415d2f,x+.14*Math.cos(angle),y+.62+j*.045,z+.14*Math.sin(angle),.21,.37,.24,j*.3);
      }
    }
    // Chair positions are terrace defaults; story can pass actual pool anchors.
    for (const [x,y,z] of layout.chairs || [[10.4,0,-5.3],[11.65,0,-5.3]]) {
      for (const dx of [-.27,.27]) piece('cedar',box,0x855d3d,x+dx,y+.18,z,.07,.36,1.67);
      piece('linen',box,0xe4d5ac,x,y+.41,z+.23,.62,.12,1.13);
      piece('linen',box,0xe4d5ac,x,y+.60,z-.59,.62,.12,.69,.62);
    }
    // Batch 02: four static set-dressing accents sharing batch 01 meshes.
    // Courtyard: two low cedar benches, clear of the central walk.
    for (const [x,y,z] of layout.benches || [[-3.3,0,5.7],[3.3,0,5.7]]) {
      piece('cedar',box,0x855d3d,x,y+.46,z,1.22,.09,.38);
      for (const dx of [-.43,.43]) piece('bronze',box,0x3f332b,x+dx,y+.22,z,.08,.44,.30);
    }
    // Driveway: low amber reflector posts to frame the approach.
    for (const [x,y,z] of layout.bollards || [[-2.8,0,10.5],[2.8,0,10.5],[-2.8,0,12.2],[2.8,0,12.2]]) {
      piece('bronze',box,0x3f332b,x,y+.20,z,.13,.40,.13);
      piece('amber',box,0xffcb84,x,y+.43,z,.135,.05,.135,0,0xef8b30);
    }
    // Mansion: contrasting inset welcome mat under the front doorway.
    {
      const [x,y,z] = layout.mat || [0,.042,-7.62];
      piece('cedar',box,0x855d3d,x,y,z,1.50,.012,.56);
      for (const dz of [-.22,.22]) piece('linen',box,0xe4d5ac,x,y+.007,z+dz,1.35,.004,.025);
    }
    // Rooftop: four capped edge markers around the painted helipad.
    for (const dx of [-1,1]) for (const dz of [-1,1]) {
      piece('bronze',box,0x3f332b,hx+dx*1.82,hy+.035,hz+dz*1.82,.14,.07,.14);
      piece('amber',box,0xffcb84,hx+dx*1.82,hy+.082,hz+dz*1.82,.09,.035,.09,0,0xef8b30);
    }
    // Batch 03: four details on the courtyard and terrace.
    // Brass doorway kickplate.
    piece('amber',box,0xffcb84,0,.19,-7.824,1.42,.16,.018,0,0xef8b30);
    // Small wayfinding sign beside the courtyard approach.
    piece('cedar',box,0x855d3d,3.45,.47,6.8,.11,.94,.11);
    piece('cedar',box,0x855d3d,3.45,.92,6.8,.94,.27,.08);
    piece('linen',box,0xe4d5ac,3.45,.92,6.85,.52,.035,.014);
    // Two folded towels, following the existing configurable chair anchors.
    for (const [x,y,z] of layout.chairs || [[10.4,0,-5.3],[11.65,0,-5.3]]) {
      piece('linen',box,0xe4d5ac,x+.12,y+.496,z+.57,.25,.052,.23);
      piece('cedar',box,0x855d3d,x+.12,y+.524,z+.58,.26,.008,.034);
    }
    // Three service crates against the mansion wing, out of the walkway.
    for (const [x,y,z] of [[-10.8,.22,-8.0],[-10.25,.22,-8.0],[-10.8,.66,-8.0]]) {
      piece('cedar',box,0x855d3d,x,y,z,.49,.44,.47);
      for (const dx of [-.15,.15]) piece('bronze',box,0x3f332b,x+dx,y,z+.24,.038,.40,.02);
    }
    // Batch 03, items 5–6: entry plaque and terrace side tables.
    piece('bronze',box,0x3f332b,1.27,1.46,-7.988,.32,.22,.025);
    piece('amber',box,0xffcb84,1.27,1.46,-7.969,.21,.035,.014,0,0xef8b30);
    for (const [x,y,z] of layout.chairs || [[10.4,0,-5.3],[11.65,0,-5.3]]) {
      piece('cedar',box,0x855d3d,x+.48,y+.45,z-.39,.30,.045,.33);
      piece('bronze',box,0x3f332b,x+.48,y+.22,z-.39,.075,.44,.075);
      piece('cedar',box,0x855d3d,x+.48,y+.035,z-.39,.24,.055,.24);
    }
    // Batch 04: six premium set-dressing details.
    // 1. Burgundy arrival runner with narrow gold binding.
    piece('velvet',box,0x791f30,0,.046,-5.18,1.50,.012,3.95);
    for (const x of [-.72,.72]) piece('brass trim',box,0xb38a51,x,.054,-5.18,.028,.004,3.90);
    // 2. Brushed brass wall sconces with frosted amber shades.
    for (const x of [-1.75,1.75]) {
      piece('brass trim',box,0xb38a51,x,1.93,-7.955,.14,.42,.08);
      piece('amber',box,0xffcb84,x,2.00,-7.865,.16,.26,.13,0,0xef8b30);
      piece('brass trim',box,0xb38a51,x,2.15,-7.865,.20,.04,.17);
    }
    // 3. Low limestone edging frames both courtyard beds.
    for (const x of [-2.61,2.61]) {
      for (let i=0;i<8;i++) piece('limestone',box,0xc6b697,x,.052,-2.80+i*.48,.16,.104,.46);
    }
    // 4. Polished stone threshold with a thin inset brass seam.
    piece('threshold',box,0x5b544d,0,.057,-7.78,1.88,.027,.21);
    piece('brass trim',box,0xb38a51,0,.072,-7.73,1.78,.004,.012);
    // 5. Bronze bench end caps and brass fastener accents.
    for (const [x,y,z] of layout.benches || [[-3.3,0,5.7],[3.3,0,5.7]]) {
      for (const dx of [-.60,.60]) {
        piece('bronze',box,0x3f332b,x+dx,y+.46,z,.034,.094,.385);
        for (const dz of [-.11,.11]) piece('brass trim',box,0xb38a51,x+dx,y+.508,z+dz,.017,.004,.017);
      }
    }
    // 6. Ceramic valet tray and ivory carafe on the first terrace table.
    const trayAnchor = (layout.chairs || [[10.4,0,-5.3],[11.65,0,-5.3]])[0];
    if (trayAnchor) {
      const [x,y,z] = trayAnchor;
      piece('threshold',box,0x5b544d,x+.48,y+.48,z-.39,.20,.016,.22);
      piece('ceramic',pot,0xe4d5ac,x+.49,y+.54,z-.42,.088,.106,.088);
      piece('brass cap',pot,0xb38a51,x+.49,y+.603,z-.42,.046,.021,.046);
    }
    // Batch 05: six premium details, reusing the existing material groups.
    // 1. Fluted limestone entry plinths.
    for (const x of [-3.37,3.37]) {
      piece('limestone',box,0xc6b697,x,.25,-4.9,.35,.50,.35);
      for (const dx of [-.105,0,.105]) piece('limestone',box,0xc6b697,x+dx,.25,-4.716,.047,.40,.035);
      for (const y of [.035,.493]) piece('limestone',box,0xc6b697,x,y,-4.9,.43,.065,.43);
    }
    // 2. Brass collars on the terracotta planters.
    for (const [x,y,z] of layout.pots || [[-2.05,.04,-4.8],[2.05,.04,-4.8],[-2.85,0,3],[2.85,0,3]]) {
      piece('brass cap',pot,0xb38a51,x,y+.397,z,.48,.028,.48);
    }
    // 3. Travertine coasters on the terrace side tables.
    for (const [x,y,z] of layout.chairs || [[10.4,0,-5.3],[11.65,0,-5.3]]) {
      piece('limestone',box,0xc6b697,x+.55,y+.481,z-.31,.083,.012,.083);
    }
    // 4. Brushed brass entrance pull and backplate.
    piece('brass trim',box,0xb38a51,.69,1.05,-7.824,.11,.35,.025);
    for (const y of [.94,1.16]) piece('brass trim',box,0xb38a51,.69,y,-7.785,.05,.04,.07);
    piece('brass trim',box,0xb38a51,.69,1.05,-7.748,.044,.26,.04);
    // 5. Piped courtyard bench cushions.
    for (const [x,y,z] of layout.benches || [[-3.3,0,5.7],[3.3,0,5.7]]) {
      piece('velvet',box,0x791f30,x,y+.53,z,.99,.051,.30);
      for (const dz of [-.144,.144]) piece('linen',box,0xe4d5ac,x,y+.548,z+dz,.97,.009,.011);
    }
    // 6. Charcoal curb inlays at the motor-court edge.
    for (let i=0;i<5;i++) piece('threshold',box,0x5b544d,-2.43,.04,.1+i*.49,.065,.012,.33);
    // Batch 06: six static, close-up set details.
    // 1. Narrow walnut console beside the entrance, clear of the runner.
    piece('cedar',box,0x855d3d,-4.82,.84,-7.75,1.18,.10,.43);
    for (const dx of [-.47,.47]) for (const dz of [-.15,.15])
      piece('bronze',box,0x3f332b,-4.82+dx,.40,-7.75+dz,.057,.80,.057);
    // 2. Porcelain catchall with a dark inset on the console.
    piece('ceramic',pot,0xe4d5ac,-4.98,.922,-7.67,.28,.064,.28);
    piece('threshold',box,0x5b544d,-4.98,.956,-7.67,.18,.009,.15);
    // 3. Separate brass key plate below the mansion door pull.
    piece('brass trim',box,0xb38a51,.69,.78,-7.816,.078,.115,.026);
    piece('bronze',box,0x3f332b,.69,.78,-7.801,.018,.046,.008);
    // 4. Stone pedestal bowl for the courtyard approach.
    piece('limestone',box,0xc6b697,4.4,.065,-3.65,.42,.13,.42);
    piece('limestone',box,0xc6b697,4.4,.385,-3.65,.21,.55,.21);
    piece('ceramic',pot,0xe4d5ac,4.4,.755,-3.65,.48,.23,.48);
    piece('threshold',box,0x5b544d,4.4,.874,-3.65,.31,.01,.23);
    // 5. Woven terrace stool; slats suggest the weave without a texture.
    piece('cedar',box,0x855d3d,12.45,.29,-5.3,.43,.56,.38);
    for(let i=0;i<7;i++) piece('linen',box,0xe4d5ac,12.27+i*.06,.588,-5.3,.043,.046,.39);
    // 6. Limestone nosing with a dark seam at the mansion landing.
    for(const x of [-1.58,1.58]) {
      piece('limestone',box,0xc6b697,x,.073,-7.54,.68,.057,.14);
      piece('threshold',box,0x5b544d,x,.106,-7.49,.61,.008,.024);
    }
    // Batch 07: six premium accents using existing static instance groups.
    // 1. Bronze umbrella stand beside the console.
    piece('brass cap',pot,0xb38a51,-5.55,.24,-7.68,.28,.48,.28);
    piece('threshold',box,0x5b544d,-5.55,.485,-7.68,.15,.01,.15);
    // 2. Slate inset at the entry landing.
    piece('threshold',box,0x5b544d,0,.061,-7.27,.97,.013,.21);
    for(const x of [-.44,.44]) piece('brass trim',box,0xb38a51,x,.07,-7.27,.018,.007,.19);
    // 3. Glazed planter feet, leaving the upper pots untouched.
    for(const [x,y,z] of layout.pots || [[-2.05,.04,-4.8],[2.05,.04,-4.8],[-2.85,0,3],[2.85,0,3]]) {
      for(const dx of [-.14,.14]) for(const dz of [-.10,.10])
        piece('ceramic',pot,0xe4d5ac,x+dx,y+.037,z+dz,.085,.072,.085);
    }
    // 4. Rolled terrace linen on the woven stool.
    piece('ceramic',pot,0xe4d5ac,12.45,.681,-5.30,.13,.25,.13,Math.PI/2);
    piece('brass cap',pot,0xb38a51,12.45,.681,-5.30,.133,.045,.133,Math.PI/2);
    // 5. Brass studs on the main mansion door.
    for(const x of [-.77,.77]) for(let i=0;i<7;i++)
      piece('brass trim',box,0xb38a51,x,.37+i*.235,-7.821,.038,.038,.022);
    // 6. Cut-stone caps on the two courtyard garden-edging ends.
    for(const x of [-2.61,2.61]) {
      piece('limestone',box,0xc6b697,x,.11,-3.25,.30,.22,.37);
      piece('limestone',box,0xc6b697,x,.24,-3.25,.38,.058,.44);
    }
    // Batch 08: six finishing details, no new geometry or material groups.
    // 1. Satin brass end shoes for the bench-side rails.
    for(const [x,y,z] of layout.benches || [[-3.3,0,5.7],[3.3,0,5.7]]) {
      for(const dx of [-.43,.43]) piece('brass trim',box,0xb38a51,x+dx,y+.031,z,.103,.06,.316);
    }
    // 2. Ceramic bowl on the courtyard plinth.
    piece('ceramic',pot,0xe4d5ac,-3.37,.584,-4.90,.28,.114,.28);
    piece('threshold',box,0x5b544d,-3.37,.644,-4.90,.15,.006,.132);
    // 3. Travertine risers at the terrace table bases.
    for(const [x,y,z] of layout.chairs || [[10.4,0,-5.3],[11.65,0,-5.3]]) {
      piece('limestone',box,0xc6b697,x+.48,y+.014,z-.39,.30,.026,.30);
    }
    // 4. Brass fasteners on the mansion kickplate.
    for(const x of [-.61,.61]) for(const y of [.137,.243])
      piece('brass trim',box,0xb38a51,x,y,-7.811,.023,.023,.01);
    // 5. Linen tie tails on the lounge cushion frames.
    for(const [x,y,z] of layout.chairs || [[10.4,0,-5.3],[11.65,0,-5.3]]) {
      for(const dx of [-.316,.316]) piece('linen',box,0xe4d5ac,x+dx,y+.358,z+.39,.025,.10,.031,.2);
    }
    // 6. Pale gravel top dressing, partly visible around planter foliage.
    for(const [x,y,z] of layout.pots || [[-2.05,.04,-4.8],[2.05,.04,-4.8],[-2.85,0,3],[2.85,0,3]]) {
      for(let i=0;i<7;i++) {
        const angle=i*2.4;
        piece('limestone',box,0xc6b697,x+.13*Math.cos(angle),y+.449,z+.13*Math.sin(angle),.046,.017,.035);
      }
    }
    // Batch 09: Sheru Bhai's golden gaddi, six coordinated improvements.
    // Place in the visible mansion forecourt, clear of the arrival runner.
    const [gx,gy,gz] = layout.gaddi || [5.55,0,-5.35];
    // 1. Two-level limestone dais with a gold reveal.
    piece('limestone',box,0xc6b697,gx,gy+.074,gz,1.84,.148,1.47);
    piece('limestone',box,0xc6b697,gx,gy+.185,gz-.13,1.45,.078,1.19);
    piece('brass trim',box,0xb38a51,gx,gy+.166,gz+.467,1.43,.024,.018);
    // 2. Gold throne frame and four squared legs.
    for(const dx of [-.43,.43]) for(const dz of [-.35,.35])
      piece('brass trim',box,0xb38a51,gx+dx,gy+.43,gz+dz,.10,.43,.10);
    piece('brass trim',box,0xb38a51,gx,gy+.66,gz,1.03,.13,.87);
    // 3. Burgundy seat and tall padded backrest.
    piece('velvet',box,0x791f30,gx,gy+.755,gz+.023,.87,.105,.69);
    piece('velvet',box,0x791f30,gx,gy+1.28,gz-.365,.82,1.04,.15);
    // 4. Gilded backrest pilasters and raised crest.
    for(const dx of [-.46,.46]) piece('brass trim',box,0xb38a51,gx+dx,gy+1.27,gz-.36,.09,1.19,.13);
    piece('brass trim',box,0xb38a51,gx,gy+1.84,gz-.36,.98,.12,.15);
    for(const dx of [-.218,0,.218]) piece('brass trim',box,0xb38a51,gx+dx,gy+(dx===0?1.98:1.94),gz-.36,.106,dx===0?.21:.13,.115);
    // 5. Matching armrests with layered caps.
    for(const dx of [-.48,.48]) {
      piece('brass trim',box,0xb38a51,gx+dx,gy+.855,gz+.29,.083,.28,.083);
      piece('brass trim',box,0xb38a51,gx+dx,gy+1.014,gz+.01,.14,.08,.70);
      piece('velvet',box,0x791f30,gx+dx,gy+1.069,gz+.04,.107,.039,.58);
    }
    // 6. Brass rosette accents on the velvet back panel.
    for(const dx of [-.22,0,.22]) for(const dy of [1.06,1.32,1.58])
      piece('brass trim',box,0xb38a51,gx+dx,gy+dy,gz-.283,.042,.042,.019);
    // Batch 10: six golden gaddi finishing details.
    // 1. Carpet inset on the exposed front step.
    piece('velvet',box,0x791f30,gx,gy+.152,gz+.56,.88,.012,.28);
    // 2. Piping around the seat cushion.
    for(const dx of [-.427,.427]) piece('linen',box,0xe4d5ac,gx+dx,gy+.787,gz+.023,.018,.018,.68);
    piece('linen',box,0xe4d5ac,gx,gy+.787,gz+.368,.86,.018,.018);
    // 3. Bronze pads beneath the gilded legs.
    for(const dx of [-.43,.43]) for(const dz of [-.35,.35])
      piece('bronze',box,0x3f332b,gx+dx,gy+.229,gz+dz,.14,.029,.14);
    // 4. Brass medallions on the armrest fronts.
    for(const dx of [-.48,.48]) piece('brass trim',box,0xb38a51,gx+dx,gy+1.012,gz+.366,.084,.058,.016);
    // 5. Ivory highlight in the center crest.
    piece('linen',box,0xe4d5ac,gx,gy+1.998,gz-.297,.041,.089,.014);
    // 6. Brass corner shoes frame the base of the dais.
    for(const dx of [-.87,.87]) for(const dz of [-.68,.68])
      piece('brass trim',box,0xb38a51,gx+dx,gy+.061,gz+dz,.11,.076,.11);
    // Batch 11: six forecourt hospitality details.
    const [sx,sy,sz] = layout.hospitality || [6.9,0,-5.5];
    // 1. Cedar side stand.
    piece('cedar',box,0x855d3d,sx,sy+.68,sz,.54,.09,.42);
    for(const dx of [-.20,.20]) piece('bronze',box,0x3f332b,sx+dx,sy+.344,sz,.06,.60,.32);
    // 2. Brass serving tray.
    piece('brass trim',box,0xb38a51,sx,sy+.738,sz,.42,.026,.29);
    // 3. Ceramic water vessel.
    piece('ceramic',pot,0xe4d5ac,sx-.08,sy+.836,sz-.02,.13,.17,.13);
    // 4. Matching cups.
    for(const dz of [-.07,.07]) piece('ceramic',pot,0xe4d5ac,sx+.11,sy+.784,sz+dz,.072,.055,.072);
    // 5. Folded linen beneath the cups.
    piece('linen',box,0xe4d5ac,sx+.11,sy+.755,sz,.13,.008,.23);
    // 6. Limestone stand footing.
    piece('limestone',box,0xc6b697,sx,sy+.022,sz,.58,.044,.46);
    // Batch 12: six hospitality finishing details.
    // 1. Raised brass tray lip.
    for (const dx of [-.202,.202]) piece('brass trim',box,0xb38a51,sx+dx,sy+.762,sz,.016,.022,.29);
    for (const dz of [-.137,.137]) piece('brass trim',box,0xb38a51,sx,sy+.762,sz+dz,.388,.022,.016);
    // 2. Brass vessel stopper.
    piece('brass cap',pot,0xb38a51,sx-.08,sy+.933,sz-.02,.054,.026,.054);
    // 3. Ivory saucers under the cups.
    for (const dz of [-.07,.07]) piece('ceramic',pot,0xe4d5ac,sx+.11,sy+.761,sz+dz,.108,.013,.108);
    // 4. Folded linen hem.
    piece('linen',box,0xe4d5ac,sx+.11,sy+.761,sz+.111,.13,.007,.012);
    // 5. Cedar apron beneath the stand top.
    piece('cedar',box,0x855d3d,sx,sy+.603,sz+.174,.48,.07,.043);
    // 6. Brass inlay across the exposed limestone footing.
    piece('brass trim',box,0xb38a51,sx,sy+.045,sz+.195,.44,.003,.012);
    // Batch 13: six courtyard welcome station details.
    const [wx,wy,wz] = layout.welcome || [-3.65,0,7.25];
    // 1. Limestone base.
    piece('limestone',box,0xc6b697,wx,wy+.045,wz,.49,.09,.36);
    // 2. Cedar signpost.
    piece('cedar',box,0x855d3d,wx,wy+.52,wz,.082,.88,.082);
    // 3. Dark sign panel.
    piece('threshold',box,0x5b544d,wx,wy+1,wz,.65,.27,.055);
    // 4. Brass border rails.
    for (const dy of [-.116,.116]) piece('brass trim',box,0xb38a51,wx,wy+1+dy,wz+.03,.62,.016,.013);
    // 5. Ivory crest inset.
    piece('linen',box,0xe4d5ac,wx,wy+1.023,wz+.044,.115,.084,.014);
    // 6. Decorative bronze post collar.
    piece('bronze',box,0x3f332b,wx,wy+.16,wz,.13,.13,.13);
    // Batch 15: six Dakhni-inspired courtyard details.
    const [dx15,dy15,dz15] = layout.dakhni || [-5.8,0,-4.6];
    // 1. Dark stone platform.
    piece('threshold',box,0x5b544d,dx15,dy15+.06,dz15,1.05,.12,.56);
    // 2. Cedar jali frame.
    for(const x of [-.43,.43]) piece('cedar',box,0x855d3d,dx15+x,dy15+.67,dz15,.065,1.10,.07);
    for(const y of [.16,1.22]) piece('cedar',box,0x855d3d,dx15,dy15+y,dz15,.91,.07,.07);
    // 3. Open lattice infill.
    for(let i=-2;i<=2;i++) piece('cedar',box,0x855d3d,dx15+i*.14,dy15+.69,dz15,.028,1,.043);
    for(let i=1;i<=5;i++) piece('cedar',box,0x855d3d,dx15,dy15+.18+i*.17,dz15,.81,.025,.043);
    // 4. Brass lota silhouette.
    piece('brass cap',pot,0xb38a51,dx15+.28,dy15+.23,dz15+.15,.19,.22,.19);
    piece('brass cap',pot,0xb38a51,dx15+.28,dy15+.36,dz15+.15,.085,.068,.085);
    // 5. Folded cotton cloth.
    piece('linen',box,0xe4d5ac,dx15-.25,dy15+.136,dz15+.15,.27,.034,.17);
    // 6. Brass corner studs.
    for(const x of [-.43,.43]) for(const y of [.18,1.20]) piece('brass trim',box,0xb38a51,dx15+x,dy15+y,dz15+.041,.028,.028,.013);
    // Batch 16: six details for the jali alcove.
    const [ax,ay,az] = layout.dakhni || [-5.8,0,-4.6];
    // 1. Sandstone sill.
    piece('limestone',box,0xc6b697,ax,ay+.146,az-.12,.78,.052,.21);
    // 2. Cedar header cap.
    piece('cedar',box,0x855d3d,ax,ay+1.27,az,.98,.055,.11);
    // 3. Bronze lower hinge plates.
    for (const x of [-.43,.43]) piece('bronze',box,0x3f332b,ax+x,ay+.37,az+.047,.044,.14,.024);
    // 4. Brass water-vessel resting dish.
    piece('brass cap',pot,0xb38a51,ax+.28,ay+.125,az+.15,.24,.012,.24);
    // 5. Piping on the folded cloth.
    piece('linen',box,0xe4d5ac,ax-.25,ay+.147,az+.237,.26,.011,.015);
    // 6. Stone platform reveal.
    piece('limestone',box,0xc6b697,ax,ay+.096,az+.282,.96,.018,.013);
    // Batch 17: six courtyard entry details.
    piece('limestone',box,0xc6b697,-5.2,.10,-3.7,.42,.20,.42); // Marker plinth
    piece('threshold',box,0x5b544d,-5.2,.34,-3.7,.33,.28,.08); // Stone marker
    piece('brass trim',box,0xb38a51,-5.2,.34,-3.65,.23,.055,.02); // Marker inset
    piece('ceramic',pot,0xe4d5ac,-5.7,.15,-3.7,.29,.30,.29); // Glazed jar
    piece('brass cap',pot,0xb38a51,-5.7,.31,-3.7,.17,.035,.17); // Jar lid
    piece('cedar',box,0x855d3d,-5.7,.034,-3.7,.36,.068,.36); // Jar stand
    // Batch 18: six courtyard utility details.
    piece('limestone',box,0xc6b697,-4.8,.08,-3.05,.66,.16,.52); // Wash platform
    piece('ceramic',pot,0xe4d5ac,-4.8,.23,-3.05,.38,.15,.38); // Basin
    piece('threshold',box,0x5b544d,-4.8,.308,-3.05,.23,.01,.18); // Basin inset
    piece('brass trim',box,0xb38a51,-4.54,.24,-3.25,.05,.17,.04); // Tap pillar
    piece('linen',box,0xe4d5ac,-5.07,.171,-3.04,.104,.026,.18); // Folded handcloth
    piece('cedar',box,0x855d3d,-4.8,.025,-2.67,.36,.05,.16); // Footboard
    // Batch 19: six courtyard service props; reuse existing textures.
    const [ux,uy,uz] = layout.service || [5.4,0,-3.4];
    // 1. Cedar utility shelf.
    piece('cedar',box,0x855d3d,ux,uy+.71,uz,1.28,.08,.39);
    for(const x of [-.54,.54]) piece('bronze',box,0x3f332b,ux+x,uy+.335,uz,.06,.67,.32);
    // 2. Glazed storage crock.
    piece('ceramic',pot,0xe4d5ac,ux-.42,uy+.90,uz,.27,.30,.27);
    piece('ceramic',pot,0xe4d5ac,ux-.42,uy+1.066,uz,.22,.04,.22);
    // 3. Brass measuring cup.
    piece('brass cap',pot,0xb38a51,ux-.13,uy+.807,uz+.055,.12,.115,.12);
    // 4. Folded service towel.
    piece('linen',box,0xe4d5ac,ux+.16,uy+.776,uz+.025,.26,.046,.24);
    // 5. Cedar utensil box.
    piece('cedar',box,0x855d3d,ux+.46,uy+.822,uz,.24,.14,.24);
    piece('brass trim',box,0xb38a51,ux+.46,uy+.834,uz+.125,.052,.036,.019);
    // 6. Limestone drip slab under the station.
    piece('limestone',box,0xc6b697,ux,uy+.027,uz+.22,1.38,.054,.53);
    // Batch 20: six potting-corner props, using existing material batches.
    const [px,py,pz] = layout.potting || [7.7,0,-5.3];
    // 1. Cedar potting bench.
    piece('cedar',box,0x855d3d,px,py+.69,pz,1.3,.085,.48);
    for (const x of [-.53,.53]) for(const z of [-.17,.17])
      piece('cedar',box,0x855d3d,px+x,py+.326,pz+z,.068,.652,.068);
    // 2. Terracotta seed tray.
    piece('terra',pot,0xb36448,px-.42,py+.765,pz,.35,.065,.35);
    // 3. Rolled burlap sack.
    piece('linen',box,0xe4d5ac,px-.07,py+.767,pz+.05,.24,.066,.25);
    // 4. Brass hand scoop.
    piece('brass cap',pot,0xb38a51,px+.22,py+.757,pz-.04,.13,.047,.13);
    piece('brass trim',box,0xb38a51,px+.22,py+.76,pz+.08,.035,.032,.18);
    // 5. Soil crate under the bench.
    piece('cedar',box,0x855d3d,px+.33,py+.145,pz,.34,.29,.28);
    piece('soil',pot,0x493124,px+.33,py+.30,pz,.23,.024,.23);
    // 6. Limestone stepping tile.
    piece('limestone',box,0xc6b697,px,py+.021,pz+.48,.64,.042,.32);
    // Batch 21: six garden watering-station props.
    const [jx,jy,jz] = layout.watering || [8.9,0,-5.3];
    piece('limestone',box,0xc6b697,jx,jy+.075,jz,.46,.15,.46); // Jar plinth
    piece('terra',pot,0xb36448,jx,jy+.40,jz,.40,.50,.40); // Water jar
    piece('cedar',box,0x855d3d,jx,jy+.669,jz,.34,.052,.31); // Fitted cover
    piece('brass cap',pot,0xb38a51,jx,jy+.723,jz,.08,.061,.08); // Cover knob
    piece('brass trim',box,0xb38a51,jx,jy+.30,jz+.21,.049,.042,.13); // Draw tap
    piece('ceramic',pot,0xe4d5ac,jx,jy+.055,jz+.34,.26,.10,.26); // Drip bowl
    // Batch 22: six garden watering station refinements.
    piece('limestone',box,0xc6b697,jx,jy+.015,jz+.35,.36,.03,.30); // Bowl pad
    piece('brass cap',pot,0xb38a51,jx,jy+.56,jz,.396,.028,.396); // Jar collar
    piece('brass trim',box,0xb38a51,jx,jy+.342,jz+.237,.12,.021,.034); // Tap handle
    piece('threshold',box,0x5b544d,jx,jy+.107,jz+.34,.15,.006,.13); // Bowl interior
    piece('cedar',box,0x855d3d,jx+.36,jy+.245,jz,.12,.49,.18); // Towel peg post
    piece('linen',box,0xe4d5ac,jx+.36,jy+.413,jz+.096,.105,.13,.025); // Hand towel
    // Batch 23: six garden maintenance props.
    const [mx,my,mz] = layout.gardenTools || [8.4,0,-6.3];
    piece('cedar',box,0x855d3d,mx,my+.17,mz,.62,.34,.36); // Tool chest
    piece('cedar',box,0x855d3d,mx,my+.363,mz,.66,.048,.40); // Chest lid
    piece('brass trim',box,0xb38a51,mx,my+.29,mz+.188,.104,.09,.025); // Latch plate
    piece('terra',pot,0xb36448,mx+.55,my+.12,mz,.28,.24,.28); // Spare pot
    piece('linen',box,0xe4d5ac,mx-.17,my+.404,mz,.20,.034,.19); // Kneeling pad
    piece('limestone',box,0xc6b697,mx,my+.022,mz+.42,.72,.044,.26); // Work step
    // Batch 24: six garden workbench details.
    // 1. Divided cedar seed organizer on the chest.
    piece('cedar',box,0x855d3d,mx+.15,my+.397,mz,.27,.02,.22);
    for (const z of [-.102,0,.102]) piece('cedar',box,0x855d3d,mx+.15,my+.427,mz+z,.27,.044,.016);
    for (const x of [.023,.277]) piece('cedar',box,0x855d3d,mx+x,my+.427,mz,.016,.044,.22);
    // 2. Cedar plant labels standing inside the pot.
    for (const x of [.49,.59]) piece('cedar',box,0x855d3d,mx+x,my+.303,mz,.042,.16,.013);
    // 3. Brass trowel beside the organizer.
    piece('brass trim',box,0xb38a51,mx-.185,my+.396,mz-.094,.083,.012,.094);
    piece('cedar',box,0x855d3d,mx-.185,my+.396,mz+.012,.028,.018,.125);
    // 4. Coir mat at the work step.
    piece('cedar',box,0x855d3d,mx,my+.012,mz+.70,.56,.024,.23);
    for (const z of [.625,.68,.735,.79]) piece('linen',box,0xe4d5ac,mx,my+.025,mz+z,.52,.004,.012);
    // 5. Terracotta saucer under the spare pot.
    piece('terra',pot,0xb36448,mx+.55,my+.018,mz,.34,.036,.34);
    // 6. Limestone riser for an extra pot.
    piece('limestone',box,0xc6b697,mx+.87,my+.066,mz,.26,.132,.27);
    // Batch 25: six details for a courtyard tea station.
    const [tx25,ty25,tz25] = layout.tea || [4.7,0,-4.45];
    // 1. Cedar tea bench.
    piece('cedar',box,0x855d3d,tx25,ty25+.58,tz25,.88,.067,.46);
    for (const x of [-.35,.35]) piece('bronze',box,0x3f332b,tx25+x,ty25+.276,tz25,.063,.552,.32);
    // 2. Brass tea tray.
    piece('brass trim',box,0xb38a51,tx25,ty25+.628,tz25,.61,.028,.34);
    // 3. Ceramic teapot and lid.
    piece('ceramic',pot,0xe4d5ac,tx25-.17,ty25+.726,tz25,.18,.17,.18);
    piece('ceramic',pot,0xe4d5ac,tx25-.17,ty25+.824,tz25,.13,.031,.13);
    // 4. Pair of cups.
    for (const z of [-.077,.077]) piece('ceramic',pot,0xe4d5ac,tx25+.068,ty25+.677,tz25+z,.083,.069,.083);
    // 5. Folded cloth.
    piece('linen',box,0xe4d5ac,tx25+.219,ty25+.658,tz25,.115,.031,.22);
    // 6. Limestone floor tile under the bench.
    piece('limestone',box,0xc6b697,tx25,ty25+.015,tz25,.98,.03,.54);
    // Batch 26: six tea service refinements.
    for(const z of [-.162,.162]) piece('brass trim',box,0xb38a51,tx25,ty25+.649,tz25+z,.61,.016,.014); // Tray rim
    for(const y of [.697,.756]) piece('ceramic handle',box,0xe4d5ac,tx25-.271,ty25+y,tz25,.055,.019,.027);
    piece('ceramic handle',box,0xe4d5ac,tx25-.295,ty25+.726,tz25,.024,.073,.027); // Teapot handle
    piece('ceramic handle',box,0xe4d5ac,tx25-.167,ty25+.758,tz25+.098,.046,.092,.047,.77); // Spout
    for(const z of [-.077,.077]) piece('ceramic',pot,0xe4d5ac,tx25+.068,ty25+.65,tz25+z,.116,.014,.116); // Saucers
    piece('brass cap',pot,0xb38a51,tx25+.223,ty25+.726,tz25,.082,.107,.082); // Tea tin
    piece('cedar',box,0x855d3d,tx25,ty25+.187,tz25,.74,.039,.34); // Lower shelf
    // Batch 27: six courtyard tea accessories.
    piece('cedar',box,0x855d3d,tx25-.24,ty25+.261,tz25,.22,.105,.18); // Tea box
    piece('brass trim',box,0xb38a51,tx25-.24,ty25+.28,tz25+.096,.044,.019,.012); // Box pull
    piece('linen',box,0xe4d5ac,tx25+.19,ty25+.23,tz25,.22,.045,.18); // Folded spare linens
    piece('brass cap',pot,0xb38a51,tx25-.185,ty25+.858,tz25,.044,.037,.044); // Lid finial
    piece('brass trim',box,0xb38a51,tx25+.14,ty25+.648,tz25+.132,.11,.009,.014); // Serving spoon
    piece('limestone',box,0xc6b697,tx25,ty25+.018,tz25+.46,.42,.036,.22); // Front stepping stone
    // Batch 28: six courtyard reading-nook props.
    const [rx,ry,rz] = layout.reading || [-5.2,0,2.9];
    piece('cedar',box,0x855d3d,rx,ry+.43,rz,.78,.075,.48); // Seat frame
    for(const x of [-.30,.30]) piece('bronze',box,0x3f332b,rx+x,ry+.20,rz,.063,.40,.36);
    piece('linen',box,0xe4d5ac,rx,ry+.495,rz,.71,.064,.41); // Seat cushion
    piece('cedar',box,0x855d3d,rx,ry+.71,rz-.22,.74,.42,.066); // Backrest
    piece('threshold',box,0x5b544d,rx+.67,ry+.43,rz,.31,.062,.31); // Side table
    piece('bronze',box,0x3f332b,rx+.67,ry+.20,rz,.095,.40,.095);
    piece('velvet',box,0x791f30,rx+.67,ry+.478,rz,.18,.031,.115); // Bound book
    piece('ceramic',pot,0xe4d5ac,rx-.66,ry+.13,rz,.25,.26,.25); // Glazed planter
    // Batch 29: six reading-nook finishing details.
    for (const x of [-.39,.39]) piece('cedar',box,0x855d3d,rx+x,ry+.66,rz,.066,.067,.42); // Armrest pair
    piece('linen',box,0xe4d5ac,rx,ry+.526,rz+.205,.69,.009,.014); // Cushion seam
    piece('brass trim',box,0xb38a51,rx+.67,ry+.421,rz+.157,.28,.024,.015); // Table inlay
    piece('linen',box,0xe4d5ac,rx+.67,ry+.478,rz+.057,.16,.019,.01); // Book page edges
    piece('brass trim',box,0xb38a51,rx+.71,ry+.496,rz+.049,.018,.006,.027); // Bookmark tab
    piece('terra',pot,0xb36448,rx-.66,ry+.013,rz,.31,.026,.31); // Planter saucer
    // Batch 30: six hero set pieces; anchors can be moved for story blocking.
    const [ex,ey,ez] = layout.heroGate || [0,0,12.8];
    // 1. Gate arrival pillars with capstones and warm inset panes.
    for (const x of [-3.04,3.04]) {
      piece('limestone',box,0xc6b697,ex+x,ey+.84,ez,.43,1.68,.43);
      piece('threshold',box,0x5b544d,ex+x,ey+1.73,ez,.55,.14,.55);
      piece('amber',box,0xffcb84,ex+x,ey+1.3,ez+.225,.14,.24,.03,0,0xef8b30);
    }
    // 2. Brass estate crest on a dark stone approach marker.
    piece('threshold',box,0x5b544d,ex+3.65,ey+.62,ez-.17,.48,1.24,.24);
    for (const y of [.89,1.13]) piece('brass trim',box,0xb38a51,ex+3.65,ey+y,ez-.038,.35,.028,.022);
    for (const x of [-.09,0,.09]) piece('brass trim',box,0xb38a51,ex+3.65+x,ey+1,ez-.038,.043,.1,.024);
    const [ix,iy,iz] = layout.heroReception || [-6.1,0,-7.32];
    // 3. Mansion reception console with panelled cedar front.
    piece('cedar',box,0x855d3d,ix,iy+.49,iz,1.51,.89,.36);
    if (layout.world === true) {
      piece('cedar',box,0x855d3d,ix,iy+.0225,iz,1.46,.045,.33);
    }
    piece('threshold',box,0x5b544d,ix,iy+.966,iz,1.65,.076,.46);
    for (const x of [-.49,0,.49]) {
      piece('cedar',box,0x855d3d,ix+x,iy+.55,iz+.19,.39,.54,.038);
      piece('brass trim',box,0xb38a51,ix+x,iy+.65,iz+.216,.12,.026,.028);
    }
    // 4. Reception ledger with an inset page block and spine.
    piece('velvet',box,0x791f30,ix-.25,iy+1.024,iz,.33,.034,.25);
    piece('linen',box,0xe4d5ac,ix-.25,iy+1.047,iz,.29,.016,.22);
    piece('brass trim',box,0xb38a51,ix-.409,iy+1.043,iz,.017,.042,.24);
    const [fx,fy,fz] = layout.heroStage || [9.65,0,-6.9];
    // 5. Low stage with dark fascia, brass strip and center step.
    piece('cedar',box,0x855d3d,fx,fy+.12,fz,2.18,.24,1.14);
    piece('threshold',box,0x5b544d,fx,fy+.115,fz+.584,2.19,.20,.035);
    piece('brass trim',box,0xb38a51,fx,fy+.198,fz+.607,2.08,.017,.015);
    piece('limestone',box,0xc6b697,fx,fy+.056,fz+.738,.64,.112,.26);
    // 6. Stage backdrop with deep folds and a gilded crossbar.
    for (const x of [-.94,.94]) piece('bronze',box,0x3f332b,fx+x,fy+1.18,fz-.5,.074,1.88,.074);
    piece('brass trim',box,0xb38a51,fx,fy+2.11,fz-.5,2.06,.069,.072);
    for (let i=0;i<13;i++) piece('velvet',box,0x791f30,fx-.86+i*.143,fy+1.175,fz-.515+(i%2)*.026,.151,1.85,.09);
    // Batch 31: six story-facing hero prop finishes.
    for(const x of [-3.04,3.04]) piece('threshold',box,0x5b544d,ex+x,ey+.09,ez,.52,.18,.52); // Pillar collars
    for(const x of [3.438,3.862]) piece('brass trim',box,0xb38a51,ex+x,ey+1.01,ez-.036,.019,.28,.021); // Crest border
    piece('bronze',box,0x3f332b,ix,iy+.102,iz+.196,1.44,.072,.046); // Kick rail
    piece('brass trim',box,0xb38a51,ix-.108,iy+1.055,iz,.035,.015,.054); // Ledger clasp
    for(const z of [.69,.78]) piece('bronze',box,0x3f332b,fx,fy+.114,fz+z,.57,.005,.022); // Tread strips
    for(const x of [-.80,.80]) piece('brass trim',box,0xb38a51,fx+x,fy+1.05,fz-.423,.22,.051,.072); // Curtain tiebacks
    // Batch 32: readable stage and reception accents for close-ups.
    piece('threshold',box,0x5b544d,fx-.66,fy+.49,fz-.11,.34,.50,.34); // Stage plinth
    piece('brass trim',box,0xb38a51,fx-.66,fy+.755,fz-.11,.37,.032,.37); // Plinth trim
    piece('ceramic',pot,0xe4d5ac,fx-.66,fy+.88,fz-.11,.22,.22,.22); // Display vase
    piece('brass trim',box,0xb38a51,ix+.35,iy+1.02,iz,.26,.026,.19); // Reception tray
    piece('linen',box,0xe4d5ac,ix+.35,iy+1.041,iz,.18,.014,.12); // Calling card
    piece('threshold',box,0x5b544d,ex-3.63,ey+.11,ez,.5,.22,.48); // Gate flank block
    // Batch 33: six close-up finishes for the stage and reception.
    piece('brass cap',pot,0xb38a51,fx-.66,fy+.776,fz-.11,.154,.021,.154); // Vase foot ring
    piece('soil',pot,0x493124,fx-.66,fy+.994,fz-.11,.12,.011,.12); // Vase mouth insert
    for(const x of [-.164,.164]) for(const z of [-.164,.164])
      piece('brass trim',box,0xb38a51,fx-.66+x,fy+.488,fz-.11+z,.041,.42,.041); // Plinth guards
    for(const x of [-.145,.145]) piece('brass trim',box,0xb38a51,ix+.35+x,iy+1.052,iz,.036,.036,.10); // Tray handles
    piece('cedar',box,0x855d3d,ix+.35,iy+1.039,iz-.065,.20,.046,.034); // Card holder
    piece('limestone',box,0xc6b697,ex-3.63,ey+.243,ez,.55,.046,.53); // Gate block cap
    // Batch 34: six close-up accents.
    piece('brass cap',pot,0xb38a51,fx-.66,fy+.941,fz-.11,.215,.018,.215); // Vase shoulder band
    piece('threshold',box,0x5b544d,fx-.66,fy+.768,fz+.017,.24,.012,.11); // Plinth inset
    for(let j=0;j<3;j++) piece('linen',box,0xe4d5ac,ix+.35+j*.007,iy+1.05+j*.004,iz+.011,.16,.004,.09); // Card stack
    for(const x of [-.09,.09]) for(const z of [-.062,.062]) piece('brass trim',box,0xb38a51,ix+.35+x,iy+1.009,iz+z,.025,.018,.025); // Tray feet
    piece('brass trim',box,0xb38a51,ex-3.63,ey+.218,ez+.247,.45,.012,.019); // Gate block reveal
    for(const x of [-.78,0,.78]) piece('limestone',box,0xc6b697,fx+x,fy+.026,fz+.88,.13,.052,.078); // Stage markers
    // Batch 35: six finishes for tighter story framing.
    for (const x of [-.1,.1]) piece('brass trim',box,0xb38a51,fx-.66+x,fy+.756,fz+.067,.07,.012,.018); // Plinth edge tabs
    piece('ceramic',pot,0xe4d5ac,fx-.66,fy+.999,fz-.11,.146,.017,.146); // Vase lip
    piece('threshold',box,0x5b544d,ix+.35,iy+1.043,iz+.068,.17,.008,.029); // Tray liner
    piece('brass trim',box,0xb38a51,ix+.35,iy+1.041,iz-.084,.118,.019,.006); // Holder nameplate
    piece('threshold',box,0x5b544d,ex-3.63,ey+.135,ez+.244,.24,.082,.018); // Gate inset tablet
    piece('brass trim',box,0xb38a51,fx,fy+.053,fz+.88,.09,.008,.048); // Center stage marker cap
    
    // Batch 36: six close-up finishes.
    piece('brass trim',box,0xb38a51,fx-.66,fy+.54,fz+.064,.14,.052,.016); // Plinth badge
    piece('ceramic',pot,0xe4d5ac,fx-.66,fy+.858,fz-.11,.19,.012,.19); // Vase glaze ridge
    piece('cedar',box,0x855d3d,ix+.35,iy+1.045,iz+.086,.21,.018,.015); // Tray front rail
    piece('brass trim',box,0xb38a51,ix+.323,iy+1.066,iz+.013,.026,.005,.022); // Calling-card seal
    for (const x of [-.18,.18]) piece('brass trim',box,0xb38a51,ex-3.63+x,ey+.135,ez+.256,.028,.028,.012); // Gate rivets
    for (const x of [-.78,.78]) piece('brass trim',box,0xb38a51,fx+x,fy+.053,fz+.88,.08,.008,.04); // Side marker caps
    // Batch 37: six reception and stage finishes.
    piece('brass trim',box,0xb38a51,ix+.35,iy+1.045,iz+.095,.095,.01,.006); // Tray rail inlay
    piece('ceramic',pot,0xe4d5ac,fx-.66,fy+.819,fz-.11,.17,.013,.17); // Vase heel ridge
    piece('cedar',box,0x855d3d,ix+.35,iy+1.06,iz-.065,.204,.009,.037); // Card holder top bead
    piece('brass trim',box,0xb38a51,fx-.66,fy+.254,fz+.063,.22,.011,.015); // Plinth toe strip
    piece('limestone',box,0xc6b697,ex-3.63,ey+.27,ez,.32,.011,.31); // Gate cap raised inset
    for(const x of [-.39,.39]) piece('threshold',box,0x5b544d,fx+x,fy+.006,fz+.88,.16,.012,.045); // Stage seam tabs
    // Batch 38: practical close-up details.
    for (const x of [-.047,.047]) piece('brass cap',pot,0xb38a51,fx-.66+x,fy+.54,fz+.074,.008,.008,.008); // Badge fasteners
    piece('soil',pot,0x493124,fx-.66,fy+.771,fz-.11,.145,.007,.145); // Vase felt pad
    piece('linen',box,0xe4d5ac,ix+.35,iy+1.049,iz-.024,.115,.005,.035); // Folded tray cloth
    for (const x of [-.08,.08]) piece('cedar',box,0x855d3d,ix+.35+x,iy+1.04,iz-.043,.014,.015,.028); // Card holder stops
    piece('threshold',box,0x5b544d,ex-3.63,ey+.218,ez-.251,.39,.009,.016); // Rear drip edge
    for (const x of [-.78,.78]) piece('threshold',box,0x5b544d,fx+x,fy+.005,fz+.88,.15,.01,.094); // Marker bedding
    // Batch 39: practical close-up details.
    piece('linen',box,0xe4d5ac,ix+.35,iy+1.053,iz-.038,.112,.004,.006); // Cloth folded hem
    piece('brass trim',box,0xb38a51,ix+.431,iy+1.057,iz-.066,.011,.005,.029); // Holder corner repair plate
    piece('ceramic',pot,0xe4d5ac,fx-.66,fy+.91,fz-.11,.194,.01,.194); // Vase neck transition
    for(const x of [-.10,.10]) piece('soil',box,0x493124,fx-.66+x,fy+.242,fz-.01,.057,.016,.057); // Plinth leveling pads
    piece('limestone',box,0xc6b697,ex-3.63,ey+.269,ez+.20,.41,.009,.018); // Gate cap slope break
    piece('threshold',box,0x5b544d,fx,fy+.005,fz+.88,.15,.01,.094); // Center marker bedding
    // Batch 40: practical close-up details.
    for(const x of [-.086,.086]) piece('brass cap',pot,0xb38a51,ix+.35+x,iy+1.056,iz+.085,.009,.004,.009); // Tray rail pin heads
    piece('soil',pot,0x493124,fx-.66,fy+.998,fz-.11,.09,.016,.09); // Recessed vase throat shadow
    piece('linen',box,0xe4d5ac,ix+.382,iy+1.056,iz-.02,.035,.004,.028); // Cloth turned corner
    piece('cedar',box,0x855d3d,ix+.35,iy+1.038,iz-.084,.156,.018,.008); // Holder rear seam
    for(const x of [-.114,.114]) piece('brass cap',pot,0xb38a51,ex-3.63+x,ey+.163,ez+.256,.01,.007,.01); // Tablet anchor heads
    for(const x of [-.78,0,.78]) piece('threshold',box,0x5b544d,fx+x,fy+.019,fz+.929,.13,.015,.012); // Marker mortar toes
    // Batch 41: practical close-up details.
    piece('cedar',box,0x855d3d,ix+.35,iy+.989,iz,.19,.01,.13); // Tray underside stiffener
    piece('ceramic',pot,0xe4d5ac,fx-.66,fy+.795,fz-.11,.166,.008,.166); // Unglazed foot boundary
    piece('linen',box,0xe4d5ac,ix+.347,iy+1.067,iz+.03,.067,.003,.033); // Card paper insert
    for(const x of [-.10,.10]) piece('threshold',box,0x5b544d,fx-.66+x,fy+.259,fz+.065,.055,.012,.01); // Plinth base joints
    piece('threshold',box,0x5b544d,ex-3.63,ey+.254,ez+.268,.37,.008,.008); // Cap underside shadow joint
    for(const x of [-.78,0,.78]) piece('limestone',box,0xc6b697,fx+x,fy+.031,fz+.842,.105,.009,.012); // Marker rear shoulders
    // Batch 42: practical close-up details.
    piece('cedar',box,0x855d3d,ix+.35,iy+.985,iz+.053,.16,.008,.016); // Tray cross brace
    piece('ceramic',pot,0xe4d5ac,fx-.66,fy+.813,fz-.11,.174,.007,.174); // Foot turning line
    piece('linen',box,0xe4d5ac,ix+.35,iy+1.057,iz-.006,.089,.003,.016); // Cloth folded overlap
    piece('threshold',box,0x5b544d,fx-.66,fy+.435,fz+.061,.213,.01,.013); // Plinth panel lower joint
    for(const x of [-.234,.234]) piece('limestone',box,0xc6b697,ex-3.63+x,ey+.267,ez,.018,.008,.37); // Gate cap side arrises
    for(const x of [-.78,0,.78]) piece('threshold',box,0x5b544d,fx+x,fy+.018,fz+.83,.104,.01,.01); // Marker rear bedding joints
    // Batch 43: practical close-up details.
    for (const x of [-.061,.061]) piece('brass trim',box,0xb38a51,ix+.35+x,iy+.979,iz+.053,.009,.004,.009); // Brace pin plates
    piece('soil',pot,0x493124,fx-.66,fy+.776,fz-.11,.125,.006,.125); // Felt pad shadow line
    piece('linen',box,0xe4d5ac,ix+.376,iy+1.059,iz-.007,.032,.003,.015); // Layered cloth return
    for (const x of [-.107,.107]) piece('threshold',box,0x5b544d,fx-.66+x,fy+.491,fz+.064,.008,.11,.006); // Plinth upright joints
    piece('limestone',box,0xc6b697,ex-3.63,ey+.269,ez-.208,.39,.007,.015); // Rear gate cap bevel ridge
    for (const x of [-.78,0,.78]) piece('threshold',box,0x5b544d,fx+x+.063,fy+.016,fz+.882,.01,.013,.043); // Marker side bedding
    // Batch 44: practical close-up details.
    piece('cedar',box,0x855d3d,ix+.35,iy+.979,iz-.055,.15,.008,.018); // Rear tray brace
    piece('ceramic',pot,0xe4d5ac,fx-.66,fy+.924,fz-.11,.204,.007,.204); // Glaze transition ridge
    piece('linen',box,0xe4d5ac,ix+.369,iy+1.068,iz+.047,.047,.002,.003); // Card edge ply
    piece('threshold',box,0x5b544d,fx-.66,fy+.702,fz+.064,.21,.008,.01); // Plinth upper panel joint
    for(const x of [-.23,.23]) piece('threshold',box,0x5b544d,ex-3.63+x,ey+.221,ez,.012,.008,.35); // Gate cap mortar shoulders
    for(const x of [-.78,0,.78]) piece('threshold',box,0x5b544d,fx+x-.063,fy+.016,fz+.882,.01,.013,.043); // Marker opposite side bedding
    // Batch 45: practical close-up details.
    for(const x of [-.055,.055]) piece('brass trim',box,0xb38a51,ix+.35+x,iy+.974,iz-.055,.009,.005,.009); // Rear brace fasteners
    piece('ceramic',pot,0xe4d5ac,fx-.66,fy+.875,fz-.11,.185,.006,.185); // Subtle wheel throwing line
    piece('linen',box,0xe4d5ac,ix+.316,iy+1.055,iz-.023,.016,.003,.031); // Cloth selvage
    piece('threshold',box,0x5b544d,fx-.66,fy+.484,fz+.068,.18,.04,.007); // Recessed plinth panel field
    piece('threshold',box,0x5b544d,ex-3.63,ey+.222,ez-.218,.37,.007,.011); // Gate cap back mortar seam
    for(const x of [-.78,0,.78]) piece('limestone',box,0xc6b697,fx+x,fy+.041,fz+.916,.103,.007,.015); // Marker front bevel strip
    // Batch 46: practical close-up details.
    piece('cedar',box,0x855d3d,ix+.35,iy+.988,iz,.018,.007,.102); // Tray brace center batten
    piece('ceramic',pot,0xe4d5ac,fx-.66,fy+.982,fz-.11,.135,.006,.135); // Inner lip glaze break
    piece('linen',box,0xe4d5ac,ix+.307,iy+1.054,iz-.023,.006,.003,.024); // Cloth selvedge turnover
    piece('threshold',box,0x5b544d,fx-.66,fy+.245,fz+.065,.19,.008,.01); // Plinth bottom bed joint
    piece('limestone',box,0xc6b697,ex-3.63,ey+.261,ez+.249,.38,.008,.012); // Gate cap front chamfer facet
    for(const x of [-.78,0,.78]) piece('limestone',box,0xc6b697,fx+x,fy+.041,fz+.845,.103,.007,.013); // Marker rear arris
    // Batch 47: practical close-up details.
    piece('brass trim',box,0xb38a51,ix+.35,iy+.983,iz+.012,.021,.005,.015); // Tray batten splice plate
    piece('ceramic',pot,0xe4d5ac,fx-.66,fy+.809,fz-.11,.151,.006,.151); // Vase foot recess edge
    piece('linen',box,0xe4d5ac,ix+.366,iy+1.052,iz-.041,.027,.003,.009); // Cloth tucked underside
    piece('threshold',box,0x5b544d,fx-.66,fy+.255,fz-.274,.208,.009,.009); // Rear plinth base seam
    piece('limestone',box,0xc6b697,ex-3.63,ey+.259,ez-.248,.38,.008,.012); // Gate cap rear chamfer facet
    for(const x of [-.78,0,.78]) piece('threshold',box,0x5b544d,fx+x,fy+.01,fz+.881,.08,.006,.061); // Stage marker seating bed
    // Batch 48: practical close-up details.
    piece('cedar',box,0x855d3d,ix+.35,iy+.982,iz+.015,.145,.006,.017); // Tray underside runner
    piece('ceramic',pot,0xe4d5ac,fx-.66,fy+.967,fz-.11,.162,.006,.162); // Vase shoulder transition
    piece('linen',box,0xe4d5ac,ix+.302,iy+1.053,iz-.031,.013,.004,.018); // Cloth pressed corner
    piece('threshold',box,0x5b544d,fx-.83,fy+.268,fz-.11,.008,.008,.21); // Plinth side base joint
    piece('limestone',box,0xc6b697,ex-3.63,ey+.263,ez+.207,.35,.008,.015); // Gate cap front runoff edge
    for(const x of [-.78,0,.78]) piece('limestone',box,0xc6b697,fx+x,fy+.036,fz+.907,.10,.006,.01); // Marker face edge
    // Batch 49: practical close-up details.
    for(const x of [-.057,.057]) piece('cedar',box,0x855d3d,ix+.35+x,iy+.978,iz+.015,.011,.007,.024); // Tray runner end blocks
    piece('ceramic',pot,0xe4d5ac,fx-.66,fy+.85,fz-.11,.176,.006,.176); // Vase lower glaze break
    piece('linen',box,0xe4d5ac,ix+.337,iy+1.055,iz-.033,.037,.003,.007); // Cloth flat-felled edge
    piece('threshold',box,0x5b544d,fx-.49,fy+.268,fz-.11,.008,.008,.21); // Opposite plinth bed seam
    piece('threshold',box,0x5b544d,ex-3.63,ey+.229,ez+.247,.35,.006,.011); // Gate cap underside drip groove shadow
    for(const x of [-.78,0,.78]) piece('limestone',box,0xc6b697,fx+x,fy+.036,fz+.852,.10,.006,.01); // Marker reverse edge
    // Batch 50: practical close-up details.
    piece('cedar',box,0x855d3d,ix+.35,iy+.992,iz-.075,.134,.007,.012); // Rear tray underside ledge
    piece('ceramic',pot,0xe4d5ac,fx-.66,fy+.938,fz-.11,.193,.008,.193); // Shoulder glaze termination
    piece('linen',box,0xe4d5ac,ix+.342,iy+1.054,iz-.036,.053,.003,.009); // Cloth underside fold
    piece('threshold',box,0x5b544d,fx-.83,fy+.704,fz-.11,.008,.008,.188); // Plinth side upper joint
    piece('limestone',box,0xc6b697,ex-3.63,ey+.262,ez-.201,.35,.008,.012); // Gate cap rear runoff edge
    for(const x of [-.78,0,.78]) piece('limestone',box,0xc6b697,fx+x+.053,fy+.035,fz+.88,.009,.006,.058); // Stage marker right eased edge
    // Batch 51: practical close-up details.
    for(const x of [-.056,.056]) piece('brass trim',box,0xb38a51,ix+.35+x,iy+.987,iz-.075,.008,.003,.008); // Rear ledge fixing heads
    piece('ceramic',pot,0xe4d5ac,fx-.66,fy+.822,fz-.11,.16,.006,.16); // Vase foot tooling ridge
    piece('linen',box,0xe4d5ac,ix+.339,iy+1.058,iz-.035,.045,.002,.004); // Cloth folded seam crest
    piece('threshold',box,0x5b544d,fx-.49,fy+.704,fz-.11,.008,.008,.188); // Opposite plinth upper joint
    piece('threshold',box,0x5b544d,ex-3.63,ey+.231,ez-.246,.35,.006,.01); // Rear drip groove shadow
    for(const x of [-.78,0,.78]) piece('limestone',box,0xc6b697,fx+x-.053,fy+.035,fz+.88,.009,.006,.058); // Stage marker left eased edge
    // Batch 52: practical close-up details.
    piece('cedar',box,0x855d3d,ix+.35,iy+.989,iz+.061,.13,.006,.014); // Tray front underside ledge
    piece('ceramic',pot,0xe4d5ac,fx-.66,fy+.955,fz-.11,.177,.006,.177); // Neck throwing ridge
    piece('linen',box,0xe4d5ac,ix+.392,iy+1.054,iz-.023,.012,.003,.024); // Turned cloth side hem
    piece('threshold',box,0x5b544d,fx-.66,fy+.702,fz-.276,.2,.008,.009); // Plinth rear upper joint
    piece('limestone',box,0xc6b697,ex-3.63,ey+.265,ez+.17,.34,.006,.01); // Gate cap dressed front margin
    for(const x of [-.78,0,.78]) piece('threshold',box,0x5b544d,fx+x,fy+.018,fz+.918,.069,.007,.008); // Marker front bed seam
    // Batch 53: practical close-up details.
    for(const x of [-.052,.052]) piece('brass trim',box,0xb38a51,ix+.35+x,iy+.984,iz+.061,.008,.003,.008); // Front ledge fixing heads
    piece('ceramic',pot,0xe4d5ac,fx-.66,fy+.802,fz-.11,.145,.005,.145); // Vase foot glaze boundary
    piece('linen',box,0xe4d5ac,ix+.391,iy+1.056,iz-.014,.01,.003,.008); // Folded hem corner tuck
    piece('threshold',box,0x5b544d,fx-.66,fy+.494,fz-.275,.16,.008,.008); // Rear plinth panel seam
    piece('limestone',box,0xc6b697,ex-3.63,ey+.265,ez-.17,.34,.006,.01); // Gate cap dressed rear margin
    for(const x of [-.78,0,.78]) piece('threshold',box,0x5b544d,fx+x,fy+.018,fz+.842,.069,.007,.008); // Marker rear bed seam
    // Batch 54: practical close-up details.
    piece('cedar',box,0x855d3d,ix+.35,iy+.986,iz+.029,.14,.009,.018); // Tray center rail
    piece('ceramic',pot,0xe4d5ac,fx-.66,fy+.969,fz-.11,.15,.005,.15); // Neck polish boundary
    piece('linen',box,0xe4d5ac,ix+.314,iy+1.056,iz-.018,.01,.003,.012); // Cloth corner tuck
    piece('threshold',box,0x5b544d,fx-.66,fy+.398,fz-.275,.17,.008,.007); // Rear plinth lower dado
    piece('limestone',box,0xc6b697,ex-3.63,ey+.263,ez+.121,.32,.006,.011); // Gate cap tooling strip
    for(const x of [-.78,0,.78]) piece('threshold',box,0x5b544d,fx+x+.039,fy+.014,fz+.883,.008,.007,.04); // Marker seating seam
    // Batch 55: practical close-up details.
    for(const x of [-.05,.05]) piece('brass trim',box,0xb38a51,ix+.35+x,iy+.981,iz+.029,.007,.003,.008); // Center rail fixing plates
    piece('ceramic',pot,0xe4d5ac,fx-.66,fy+.832,fz-.11,.163,.005,.163); // Low vase turning ridge
    piece('linen',box,0xe4d5ac,ix+.318,iy+1.057,iz-.019,.009,.002,.009); // Tucked cloth overlap
    piece('threshold',box,0x5b544d,fx-.66,fy+.589,fz-.274,.17,.007,.007); // Rear plinth upper dado
    piece('limestone',box,0xc6b697,ex-3.63,ey+.263,ez-.121,.32,.006,.011); // Rear tooling strip
    for(const x of [-.78,0,.78]) piece('threshold',box,0x5b544d,fx+x-.039,fy+.014,fz+.883,.008,.007,.04); // Opposite marker seating seam
    // Batch 56: practical close-up details.
    piece('cedar',box,0x855d3d,ix+.35,iy+.978,iz+.044,.11,.007,.017); // Tray rail saddle
    piece('ceramic',pot,0xe4d5ac,fx-.66,fy+.977,fz-.11,.142,.005,.142); // Vase neck glaze line
    piece('linen',box,0xe4d5ac,ix+.38,iy+1.056,iz-.029,.015,.003,.01); // Cloth folded end return
    piece('threshold',box,0x5b544d,fx-.83,fy+.483,fz-.11,.007,.008,.15); // Left plinth panel join
    piece('limestone',box,0xc6b697,ex-3.63-.18,ey+.264,ez,.011,.006,.23); // Gate cap left dressed strip
    for(const x of [-.78,0,.78]) piece('threshold',box,0x5b544d,fx+x,fy+.014,fz+.91,.08,.007,.007); // Marker front mortar recess
    // Batch 57: practical close-up details.
    for(const x of [-.04,.04]) piece('brass trim',box,0xb38a51,ix+.35+x,iy+.975,iz+.044,.007,.003,.008); // Saddle fixing heads
    piece('ceramic',pot,0xe4d5ac,fx-.66,fy+.794,fz-.11,.144,.005,.144); // Foot sanding boundary
    piece('linen',box,0xe4d5ac,ix+.381,iy+1.058,iz-.031,.012,.002,.007); // Fold overlap crest
    piece('threshold',box,0x5b544d,fx-.49,fy+.483,fz-.11,.007,.008,.15); // Right plinth panel join
    piece('limestone',box,0xc6b697,ex-3.63+.18,ey+.264,ez,.011,.006,.23); // Gate cap right dressed strip
    for(const x of [-.78,0,.78]) piece('threshold',box,0x5b544d,fx+x,fy+.014,fz+.85,.08,.007,.007); // Marker rear mortar recess
    // Batch 58: practical close-up details.
    piece('cedar',box,0x855d3d,ix+.35,iy+.979,iz-.036,.12,.007,.015); // Rear tray saddle
    piece('ceramic',pot,0xe4d5ac,fx-.66,fy+.961,fz-.11,.16,.005,.16); // Neck trimming line
    piece('linen',box,0xe4d5ac,ix+.337,iy+1.056,iz-.03,.031,.003,.006); // Pressed linen seam
    piece('threshold',box,0x5b544d,fx-.83,fy+.405,fz-.11,.007,.008,.14); // Plinth left lower panel seam
    piece('limestone',box,0xc6b697,ex-3.63,ey+.265,ez+.153,.31,.005,.009); // Gate cap front tool pass
    for(const x of [-.78,0,.78]) piece('threshold',box,0x5b544d,fx+x+.045,fy+.011,fz+.885,.007,.006,.037); // Marker right mortar return
    // Batch 59: practical close-up details.
    for(const x of [-.045,.045]) piece('brass trim',box,0xb38a51,ix+.35+x,iy+.975,iz-.036,.007,.003,.007); // Rear saddle fixing heads
    piece('ceramic',pot,0xe4d5ac,fx-.66,fy+.817,fz-.11,.157,.005,.157); // Vase base turning line
    piece('linen',box,0xe4d5ac,ix+.354,iy+1.057,iz-.031,.012,.002,.007); // Linen seam overlap
    piece('threshold',box,0x5b544d,fx-.49,fy+.405,fz-.11,.007,.008,.14); // Plinth right lower panel seam
    piece('limestone',box,0xc6b697,ex-3.63,ey+.265,ez-.153,.31,.005,.009); // Gate cap rear tool pass
    for(const x of [-.78,0,.78]) piece('threshold',box,0x5b544d,fx+x-.045,fy+.011,fz+.885,.007,.006,.037); // Marker left mortar return
    // Batch 60: practical close-up details.
    piece('cedar',box,0x855d3d,ix+.64,iy+1.023,iz-.12,.19,.028,.083); // Reception pen rest
    piece('brass trim',box,0xb38a51,ix+.64,iy+1.041,iz-.12,.118,.011,.013); // Pen barrel
    piece('threshold',box,0x5b544d,ix+.706,iy+1.041,iz-.12,.022,.01,.011); // Pen cap
    piece('linen',box,0xe4d5ac,ix+.6,iy+1.022,iz+.096,.22,.008,.145); // Writing blotter
    piece('cedar',box,0x855d3d,ix+.6,iy+1.015,iz+.096,.228,.012,.153); // Blotter backing
    piece('brass trim',box,0xb38a51,ix+.69,iy+1.028,iz+.148,.032,.005,.028); // Blotter corner clip
    // Batch 61: practical close-up details.
    piece('cedar',box,0x855d3d,ix+.64,iy+1.035,iz-.149,.16,.009,.018); // Pen rest rear lip
    piece('brass trim',box,0xb38a51,ix+.694,iy+1.048,iz-.12,.025,.004,.008); // Pen cap clip
    piece('threshold',box,0x5b544d,ix+.576,iy+1.04,iz-.12,.017,.009,.01); // Pen grip collar
    piece('linen',box,0xe4d5ac,ix+.579,iy+1.029,iz+.08,.125,.003,.078); // Writing paper
    piece('brass trim',box,0xb38a51,ix+.508,iy+1.028,iz+.045,.027,.005,.024); // Opposite blotter clip
    piece('cedar',box,0x855d3d,ix+.64,iy+1.033,iz-.092,.16,.006,.015); // Pen rest front lip
    // Batch 62: practical close-up details.
    piece('cedar',box,0x855d3d,ix+.66,iy+1.022,iz+.246,.171,.02,.11); // Dispatch docket case
    piece('linen',box,0xe4d5ac,ix+.66,iy+1.035,iz+.246,.142,.009,.086); // Folded docket
    piece('brass trim',box,0xb38a51,ix+.66,iy+1.042,iz+.206,.092,.004,.016); // Docket retaining bar
    piece('cedar',box,0x855d3d,ix+.49,iy+1.023,iz+.221,.064,.024,.06); // Seal rest
    piece('brass cap',pot,0xb38a51,ix+.49,iy+1.04,iz+.221,.032,.012,.032); // Seal base
    piece('cedar',pot,0x855d3d,ix+.49,iy+1.055,iz+.221,.023,.022,.023); // Seal handle
    // Batch 63: six finishing details for the dispatch set.
    piece('cedar',box,0x855d3d,ix+.66,iy+1.036,iz+.295,.153,.011,.012); // Case rear stop
    piece('linen',box,0xe4d5ac,ix+.658,iy+1.041,iz+.266,.12,.003,.024); // Docket fold edge
    for(const x of [-.033,.033]) piece('brass trim',box,0xb38a51,ix+.66+x,iy+1.046,iz+.206,.007,.003,.007); // Retainer pins
    piece('linen',box,0xe4d5ac,ix+.49,iy+1.036,iz+.221,.044,.004,.04); // Seal rest lining
    piece('brass cap',pot,0xb38a51,ix+.49,iy+1.046,iz+.221,.022,.004,.022); // Seal neck collar
    piece('cedar',pot,0x855d3d,ix+.49,iy+1.068,iz+.221,.025,.007,.025); // Handle crown
    // Batch 64: six reception details.
    piece('cedar',box,0x855d3d,ix+.88,iy+1.015,iz+.10,.19,.018,.117); // Correspondence tray base
    piece('cedar',box,0x855d3d,ix+.88,iy+1.032,iz+.154,.19,.024,.01); // Tray back rail
    for(const x of [-.089,.089]) piece('cedar',box,0x855d3d,ix+.88+x,iy+1.031,iz+.10,.01,.022,.105); // Tray side rails
    piece('linen',box,0xe4d5ac,ix+.88,iy+1.028,iz+.09,.129,.009,.077); // Letter envelope
    piece('linen',box,0xe4d5ac,ix+.88,iy+1.034,iz+.102,.105,.003,.037); // Envelope flap fold
    piece('brass cap',pot,0xb38a51,ix+.88,iy+1.038,iz+.079,.018,.005,.018); // Seal impression
    // Batch 65: six reception details.
    piece('cedar',box,0x855d3d,ix+.88,iy+1.026,iz+.046,.167,.011,.009); // Tray front lip
    for(const x of [-.07,.07]) piece('brass trim',box,0xb38a51,ix+.88+x,iy+1.021,iz+.045,.008,.006,.005); // Lip pin heads
    piece('linen',box,0xe4d5ac,ix+.88,iy+1.033,iz+.055,.107,.002,.006); // Envelope glued edge
    piece('linen',box,0xe4d5ac,ix+.9,iy+1.025,iz+.113,.091,.004,.061); // Backing note
    piece('cedar',box,0x855d3d,ix+.88,iy+1.004,iz+.122,.15,.006,.015); // Tray underside runner
    piece('cedar',box,0x855d3d,ix+.88,iy+1.003,iz+.073,.15,.006,.015); // Companion runner
    // Batch 66: six reception details.
    piece('cedar',box,0x855d3d,ix+.94,iy+1.017,iz-.15,.168,.019,.091); // Key valet base
    piece('linen',box,0xe4d5ac,ix+.94,iy+1.028,iz-.15,.143,.006,.067); // Felt lining
    piece('brass trim',box,0xb38a51,ix+.924,iy+1.034,iz-.15,.064,.005,.009); // Key shank
    piece('brass cap',pot,0xb38a51,ix+.958,iy+1.035,iz-.15,.024,.006,.024); // Key bow
    piece('brass trim',box,0xb38a51,ix+.897,iy+1.034,iz-.143,.013,.005,.013); // Key bit
    piece('cedar',box,0x855d3d,ix+.94,iy+1.035,iz-.188,.158,.022,.009); // Valet back lip
    // Batch 67: six reception details.
    for(const x of [-.077,.077]) piece('cedar',box,0x855d3d,ix+.94+x,iy+1.033,iz-.15,.009,.019,.071); // Valet end walls
    piece('cedar',box,0x855d3d,ix+.94,iy+1.028,iz-.111,.148,.011,.008); // Low pickup lip
    piece('soil',pot,0x493124,ix+.959,iy+1.039,iz-.15,.011,.003,.011); // Key bow recess
    piece('brass trim',box,0xb38a51,ix+.905,iy+1.036,iz-.141,.008,.005,.011); // Key bit shoulder
    piece('linen',box,0xe4d5ac,ix+.94,iy+1.031,iz-.179,.13,.002,.005); // Folded felt edge
    piece('cedar',box,0x855d3d,ix+.94,iy+1.004,iz-.171,.14,.007,.013); // Underside skid
    // Batch 68: six reception details.
    piece('cedar',box,0x855d3d,ix+.73,iy+1.016,iz-.27,.16,.018,.096); // Visitor badge tray
    piece('linen',box,0xe4d5ac,ix+.73,iy+1.027,iz-.27,.135,.006,.074); // Tray lining
    piece('brass trim',box,0xb38a51,ix+.716,iy+1.033,iz-.267,.052,.006,.035); // Badge backplate
    piece('linen',box,0xe4d5ac,ix+.716,iy+1.037,iz-.267,.041,.003,.026); // Badge paper face
    piece('brass trim',box,0xb38a51,ix+.752,iy+1.034,iz-.267,.024,.007,.012); // Clip tab
    piece('cedar',box,0x855d3d,ix+.73,iy+1.031,iz-.314,.149,.019,.009); // Tray back edge
    // Batch 69: six reception details.
    piece('cedar',box,0x855d3d,ix+.73,iy+1.026,iz-.225,.145,.01,.008); // Low front lip
    for(const x of [-.074,.074]) piece('cedar',box,0x855d3d,ix+.73+x,iy+1.029,iz-.27,.008,.015,.079); // Tray end walls
    piece('linen',box,0xe4d5ac,ix+.716,iy+1.039,iz-.258,.038,.002,.005); // Paper label folded edge
    piece('brass trim',box,0xb38a51,ix+.747,iy+1.04,iz-.267,.009,.004,.01); // Clip hinge block
    piece('soil',pot,0x493124,ix+.754,iy+1.039,iz-.267,.006,.003,.006); // Clip pivot recess
    piece('cedar',box,0x855d3d,ix+.73,iy+1.004,iz-.289,.13,.006,.014); // Undertray runner
    // Batch 70: six reception details.
    piece('cedar',box,0x855d3d,ix+.47,iy+1.012,iz-.23,.116,.014,.103); // Bell base
    piece('brass cap',pot,0xb38a51,ix+.47,iy+1.027,iz-.23,.078,.019,.078); // Bell foot ring
    piece('brass cap',pot,0xb38a51,ix+.47,iy+1.052,iz-.23,.074,.034,.074); // Bell shell
    piece('brass cap',pot,0xb38a51,ix+.47,iy+1.074,iz-.23,.031,.01,.031); // Plunger bushing
    piece('brass trim',box,0xb38a51,ix+.47,iy+1.082,iz-.23,.009,.012,.009); // Plunger stem
    piece('brass cap',pot,0xb38a51,ix+.47,iy+1.091,iz-.23,.024,.009,.024); // Bell button
    // Batch 71: six reception details.
    piece('soil',pot,0x493124,ix+.47,iy+1.036,iz-.23,.066,.006,.066); // Bell shell shadow gap
    piece('brass cap',pot,0xb38a51,ix+.47,iy+1.043,iz-.23,.078,.005,.078); // Rolled shell rim
    piece('brass cap',pot,0xb38a51,ix+.47,iy+1.096,iz-.23,.019,.004,.019); // Button crown
    for(const x of [-.041,.041]) piece('brass trim',box,0xb38a51,ix+.47+x,iy+1.021,iz-.23,.008,.004,.008); // Base fixings
    for(const x of [-.041,.041]) piece('soil',pot,0x493124,ix+.47+x,iy+1.004,iz-.252,.015,.007,.015); // Rear pads
    for(const x of [-.041,.041]) piece('soil',pot,0x493124,ix+.47+x,iy+1.004,iz-.208,.015,.007,.015); // Front pads
    // Batch 72: six desk nameplate details.
    piece('cedar',box,0x855d3d,ix+.24,iy+1.014,iz-.22,.19,.018,.08); // Desk nameplate base
    piece('brass trim',box,0xb38a51,ix+.24,iy+1.049,iz-.22,.166,.053,.008); // Brass face
    piece('cedar',box,0x855d3d,ix+.24,iy+1.048,iz-.227,.17,.055,.009); // Timber backing
    piece('threshold',box,0x5b544d,ix+.24,iy+1.05,iz-.215,.126,.028,.004); // Recessed name field
    for(const x of [-.074,.074]) piece('brass trim',box,0xb38a51,ix+.24+x,iy+1.05,iz-.214,.008,.008,.004); // Face fasteners
    piece('cedar',box,0x855d3d,ix+.24,iy+1.028,iz-.242,.13,.021,.032); // Rear support
    // Batch 73: six desk nameplate details.
    piece('brass trim',box,0xb38a51,ix+.24,iy+1.069,iz-.215,.133,.004,.004); // Face upper bead
    piece('brass trim',box,0xb38a51,ix+.24,iy+1.029,iz-.215,.133,.004,.004); // Face lower bead
    piece('linen',box,0xe4d5ac,ix+.24,iy+1.05,iz-.212,.11,.02,.002); // Replaceable card insert
    piece('cedar',box,0x855d3d,ix+.24,iy+1.025,iz-.24,.11,.008,.009); // Back brace
    for(const x of [-.07,.07]) piece('soil',pot,0x493124,ix+.24+x,iy+1.003,iz-.239,.014,.004,.014); // Rear desk pads
    for(const x of [-.07,.07]) piece('soil',pot,0x493124,ix+.24+x,iy+1.003,iz-.198,.014,.004,.014); // Front desk pads
    // Batch 74: six desk nameplate details.
    piece('cedar',box,0x855d3d,ix+.15,iy+1.016,iz+.23,.15,.019,.1); // Appointment slip holder base
    piece('cedar',box,0x855d3d,ix+.15,iy+1.035,iz+.274,.143,.026,.01); // Rear paper stop
    piece('linen',box,0xe4d5ac,ix+.15,iy+1.03,iz+.23,.111,.009,.068); // Appointment slip stack
    piece('linen',box,0xe4d5ac,ix+.156,iy+1.036,iz+.221,.106,.003,.064); // Offset top slip
    piece('brass trim',box,0xb38a51,ix+.15,iy+1.043,iz+.257,.064,.008,.017); // Paper keeper arm
    piece('brass cap',pot,0xb38a51,ix+.15,iy+1.043,iz+.272,.025,.014,.025); // Keeper pivot housing
    // Batch 75: six desk nameplate details.
    piece('cedar',box,0x855d3d,ix+.15,iy+1.027,iz+.185,.136,.01,.008); // Slip holder front lip
    for(const x of [-.069,.069]) piece('cedar',box,0x855d3d,ix+.15+x,iy+1.031,iz+.23,.008,.016,.081); // Side guides
    piece('linen',box,0xe4d5ac,ix+.158,iy+1.039,iz+.20,.092,.002,.012); // Top slip folded edge
    piece('brass cap',pot,0xb38a51,ix+.15,iy+1.052,iz+.272,.012,.005,.012); // Keeper pivot pin
    piece('soil',box,0x493124,ix+.15,iy+1.037,iz+.251,.049,.004,.01); // Keeper pressure pad
    piece('cedar',box,0x855d3d,ix+.15,iy+1.003,iz+.25,.12,.007,.013); // Holder underside skid
    // Batch 76: six desk nameplate details.
    piece('cedar',box,0x855d3d,ix+.04,iy+1.014,iz+.03,.11,.018,.085); // Calling-card stand base
    piece('cedar',box,0x855d3d,ix+.04,iy+1.042,iz+.058,.096,.048,.012); // Back support
    piece('linen',box,0xe4d5ac,ix+.04,iy+1.047,iz+.048,.084,.041,.005); // Upright card
    piece('brass trim',box,0xb38a51,ix+.04,iy+1.029,iz+.04,.089,.01,.008); // Card retaining lip
    piece('cedar',box,0x855d3d,ix+.04,iy+1.026,iz+.069,.079,.013,.014); // Rear foot rail
    piece('linen',box,0xe4d5ac,ix+.043,iy+1.046,iz+.044,.079,.038,.003); // Second card layer
    // Batch 77: six desk nameplate details.
    piece('cedar',box,0x855d3d,ix+.002,iy+1.03,iz+.055,.009,.02,.034); // Left card guide
    piece('cedar',box,0x855d3d,ix+.079,iy+1.03,iz+.055,.009,.02,.034); // Right card guide
    piece('linen',box,0xe4d5ac,ix+.042,iy+1.064,iz+.041,.066,.003,.003); // Card top ply
    for(const x of [-.032,.032]) piece('brass cap',pot,0xb38a51,ix+.04+x,iy+1.035,iz+.04,.006,.003,.006); // Lip rivets
    piece('cedar',box,0x855d3d,ix+.04,iy+1.037,iz+.064,.073,.009,.009); // Rear brace strip
    for(const x of [-.038,.038]) piece('soil',pot,0x493124,ix+.04+x,iy+1.003,iz+.027,.012,.005,.012); // Desk pads
    // Batch 78: six desk nameplate details.
    piece('cedar',box,0x855d3d,ix-.16,iy+1.016,iz+.16,.148,.022,.11); // Message pad backing
    piece('linen',box,0xe4d5ac,ix-.16,iy+1.031,iz+.16,.123,.008,.086); // Paper block
    piece('linen',box,0xe4d5ac,ix-.158,iy+1.037,iz+.155,.12,.003,.083); // Loose top sheet
    piece('brass trim',box,0xb38a51,ix-.16,iy+1.041,iz+.196,.078,.006,.014); // Top clamp
    piece('brass cap',pot,0xb38a51,ix-.16,iy+1.045,iz+.201,.018,.009,.018); // Clamp knob
    piece('cedar',box,0x855d3d,ix-.16,iy+1.008,iz+.197,.124,.01,.018); // Rear support rail
    // Batch 79: six desk nameplate details.
    piece('cedar',box,0x855d3d,ix-.16,iy+1.028,iz+.109,.124,.009,.008); // Paper stop lip
    piece('linen',box,0xe4d5ac,ix-.16,iy+1.033,iz+.117,.115,.003,.004); // Exposed sheet edge
    piece('brass trim',box,0xb38a51,ix-.16,iy+1.041,iz+.188,.062,.004,.006); // Clamp pressure edge
    piece('soil',pot,0x493124,ix-.16,iy+1.037,iz+.197,.014,.004,.014); // Clamp spacer
    for(const x of [-.049,.049]) piece('brass cap',pot,0xb38a51,ix-.16+x,iy+1.032,iz+.202,.008,.004,.008); // Rail fixings
    for(const x of [-.052,.052]) piece('soil',pot,0x493124,ix-.16+x,iy+1.003,iz+.121,.013,.006,.013); // Front desk pads
    // Batch 80: six reception inkwell details.
    piece('cedar',box,0x855d3d,ix+.24,iy+1.012,iz+.13,.16,.022,.13); // Cedar catch base
    piece('soil',pot,0x493124,ix+.24,iy+1.045,iz+.13,.083,.047,.083); // Dark stoneware bottle
    piece('brass cap',pot,0xb38a51,ix+.24,iy+1.074,iz+.13,.051,.012,.051); // Brass neck ferrule
    piece('soil',pot,0x493124,ix+.24,iy+1.086,iz+.13,.038,.015,.038); // Stopper
    piece('linen',box,0xe4d5ac,ix+.24,iy+1.043,iz+.171,.035,.020,.002); // Paper bottle label
    piece('brass trim',box,0xb38a51,ix+.24,iy+1.015,iz+.196,.094,.006,.004); // Base front binding
    // Batch 14: procedural PBR textures; no image downloads.
    // 1–4. Brushed brass, porous limestone, cedar grain and woven linen.
    const profiles = {
      'brass trim': [.36,.87,.025, (x,y,g) => .52 + .28*g(0,y) + .07*g(x,y)],
      limestone: [.86,0,.032, (x,y,g) => .54 + .18*g(x>>2,y>>2) - .30*(g(x,y)<.13)],
      cedar: [.61,0,.021, (x,y,g) => .53 + .25*Math.sin(y*.46+1.7*Math.sin(x*.09)) + .10*g(x>>2,y)],
      linen: [.92,0,.013, (x,y,g) => .48 + .18*((x%4<2) === (y%4<2)) + .10*g(x,y)]
    };
    // 5. Cache unique maps per material family and renderer namespace.
    const cache = textureCaches.get(THREE) || new Map();
    textureCaches.set(THREE,cache);
    // 6. Mobile uses small albedo-only maps; off disables texture work.
    const quality = layout.materialQuality || (typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches ? 'mobile' : 'full');
    function surface(key) {
      const family = key === 'brass cap' ? 'brass trim' : key;
      const profile = profiles[family];
      if (!profile) return {};
      const [roughness,metalness,bumpScale,pattern] = profile;
      if (quality === 'off') return {roughness,metalness};
      const id = family + ':' + quality;
      if (!cache.has(id)) {
        const size = quality === 'mobile' ? 32 : 128;
        const noise = (x,y) => { const v = Math.sin(x*12.9898+y*78.233+3.7)*43758.5453; return v-Math.floor(v); };
        const pixels = new Uint8Array(size*size*4);
        const height = quality === 'mobile' ? null : new Uint8Array(pixels.length);
        for (let y=0;y<size;y++) for (let x=0;x<size;x++) {
          const v = pattern(x*128/size,y*128/size,noise);
          const p = 4*(y*size+x);
          pixels.fill(Math.min(255,Math.max(0,Math.round(205+50*v))),p,p+3);
          pixels[p+3]=255;
          if (height) { height.fill(Math.min(255,Math.max(0,Math.round(v*255))),p,p+3); height[p+3]=255; }
        }
        function texture(data,srgb) {
          const tex = new THREE.DataTexture(data,size,size);
          if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
          tex.magFilter = THREE.LinearFilter;
          tex.minFilter = THREE.LinearMipmapLinearFilter;
          tex.generateMipmaps = true;
          tex.needsUpdate = true;
          return tex;
        }
        cache.set(id,{map:texture(pixels,true), ...(height ? {bumpMap:texture(height,false),bumpScale} : {})});
      }
      return {roughness,metalness,...cache.get(id)};
    }
    for (const [key,b] of batches) {
      const mat = new THREE.MeshStandardMaterial({color:b.color, roughness:key==='brass trim'? .38 : key==='threshold'? .42 : .88, metalness:key==='brass trim'? .52 : 0, emissive:b.glow, emissiveIntensity:.48,...surface(key)});
      const mesh = new THREE.InstancedMesh(b.geo,mat,b.matrices.length);
      mesh.name=key;
      b.matrices.forEach((m,i)=>mesh.setMatrixAt(i,m));
      mesh.instanceMatrix.needsUpdate=true;
      root.add(mesh);
    }
    scene.add(root);
    return root;
  }
  window.SheruProps = {install};
  if (typeof T !== 'undefined' && typeof S !== 'undefined') install(T,S);
}());

