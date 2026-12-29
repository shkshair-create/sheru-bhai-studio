// Rangrez foyer look-dev. Standalone; not imported by the live scene.
export function createFoyerMaterial(THREE, color, kind) {
  if (kind !== 'wood' && kind !== 'plaster') throw new RangeError('Unknown foyer material');
  const W = 128, heights = new Float32Array(W*W);
  const normal = new Uint8Array(W*W*4), rough = new Uint8Array(W*W*4);
  let seed = 17;
  for (let y=0; y<W; y++) for (let x=0; x<W; x++) {
    seed = (Math.imul(seed,1664525)+1013904223) >>> 0;
    const q = seed/4294967296;
    heights[y*W+x] = kind === 'wood'
      ? .43+.2*Math.sin(x*.49+Math.sin(y*.055)*1.8)+.09*Math.sin(x*1.83+y*.016)+.12*q
      : .35+.26*q+.1*Math.sin(x*.2)*Math.cos(y*.27);
  }
  const at = (x,y) => heights[((y+W)%W)*W+(x+W)%W];
  for (let y=0;y<W;y++) for (let x=0;x<W;x++) {
    const k=(y*W+x)*4, dx=(at(x-1,y)-at(x+1,y))*.63, dy=(at(x,y-1)-at(x,y+1))*.63;
    const z=Math.hypot(dx,dy,1);
    normal.set([128+127*dx/z,128+127*dy/z,128+127/z,255],k);
    const v=(kind==='wood'?122:193)+at(x,y)*48;
    rough.set([v,v,v,255],k);
  }
  const repeat = kind === 'wood' ? [1,2] : [5,4];
  const map = pixels => {
    const t=new THREE.DataTexture(pixels,W,W);
    t.wrapS=t.wrapT=THREE.RepeatWrapping;
    t.repeat.set(...repeat);
    t.magFilter=THREE.LinearFilter;
    t.minFilter=THREE.LinearMipmapLinearFilter;
    t.generateMipmaps=true;
    t.needsUpdate=true;
    return t;
  };
  const m = new THREE.MeshStandardMaterial({color,roughness:1});
  m.normalMap=map(normal);
  m.normalScale.setScalar(kind==='wood'?.32:.48);
  m.roughnessMap=map(rough);
  return m;
}

export const foyerSconcePresets = Object.freeze({
  goldenHour: Object.freeze({emissiveIntensity:.08, pointIntensity:1.2}),
  twilight: Object.freeze({emissiveIntensity:.60, pointIntensity:10}),
});
