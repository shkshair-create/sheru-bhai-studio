/* Sheru Bhai Studio — Props batch 01. Load after environment.js.
 * Optional placement overrides: helipad, lamps, pots, chairs (XYZ arrays).
 */
(function () {
  'use strict';
  function install(THREE, scene, layout = {}) {
    const name = 'SheruProps';
    const existing = scene.getObjectByName(name);
    if (existing) return existing;
    const root = new THREE.Group();
    root.name = name;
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
    for (const [key,b] of batches) {
      const mat = new THREE.MeshStandardMaterial({color:b.color, roughness:.88, emissive:b.glow, emissiveIntensity:.48});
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
