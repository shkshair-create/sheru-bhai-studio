// Shared PBR material library. Pass the Studio's existing THREE instance.
const root = new URL('../materials/textures/', import.meta.url);
const slots = Object.freeze({baseColor:'map',normal:'normalMap',roughness:'roughnessMap',metalness:'metalnessMap',ao:'aoMap'});
export const materialPresets = Object.freeze({wood:{color:0x99714e,roughness:.62},stone:{color:0x92908a,roughness:.85},metal:{color:0xaaaaaa,roughness:.35,metalness:1},marble:{color:0xe1ddd0,roughness:.3},fabric:{color:0xa29383,roughness:.95},brick:{color:0x965c48,roughness:.88}});
export async function loadMaterial(THREE, id, {maps={}, repeat=[1,1], flipY=true}={}) {
  if (!Object.hasOwn(materialPresets,id)) throw new Error('Unknown material: '+id);
  const params = {...materialPresets[id], metalness:materialPresets[id].metalness ?? 0};
  const loader = new THREE.TextureLoader();
  const results = await Promise.allSettled(Object.entries(maps).map(async ([key,file]) => {
    if (!Object.hasOwn(slots,key) || typeof file !== 'string' || !/^[a-z0-9_-]+\.(png|jpg|jpeg|webp)$/i.test(file)) throw new Error('Invalid map: '+key);
    const texture = await loader.loadAsync(new URL(id+'/'+file,root).href);
    texture.colorSpace = key==='baseColor' ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(...repeat);
    texture.flipY = flipY;
    return [key,texture];
  }));
  const failed = results.find(result=>result.status==='rejected');
  if (failed) {
    for (const result of results) if (result.status==='fulfilled') result.value[1].dispose();
    throw failed.reason;
  }
  for (const {value:[key,texture]} of results) params[slots[key]]=texture;
  if (params.map) params.color=0xffffff;
  if (params.roughnessMap) params.roughness=1;
  if (params.metalnessMap) params.metalness=1;
  const material = new THREE.MeshStandardMaterial(params);
  return {material, dispose(){material.dispose(); for (const {value:[,texture]} of results) texture.dispose();}};
}
