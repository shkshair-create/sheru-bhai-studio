// Studio shared shadow-map settings. Call before the renderer's first frame.
export const shadowProfiles = Object.freeze({
  mobile: {mapSize: 512, pointMapSize: 256, normalBias: 0.025},
  desktop: {mapSize: 1024, pointMapSize: 512, normalBias: 0.018},
});

export function configureSoftShadows(THREE, renderer, scene, {quality='desktop', staticScene=false}={}) {
  const profile=shadowProfiles[quality];
  if (!profile || !renderer?.shadowMap || !scene?.traverse) throw new TypeError('Invalid shadow configuration');
  const max=renderer.capabilities?.maxTextureSize ?? 1024;
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate=!staticScene;
  let configured=0;
  scene.traverse(light=>{
    if (!(light.isDirectionalLight || light.isSpotLight || light.isPointLight) || !light.castShadow || !light.shadow) return;
    const shadow=light.shadow;
    // Point lights use a 4x2 cube-face atlas in this Three.js renderer.
    const size=Math.max(1,Math.min(light.isPointLight?profile.pointMapSize:profile.mapSize,Math.floor(max/(light.isPointLight?4:1))));
    if(shadow.map && (shadow.mapSize.x!==size || shadow.mapSize.y!==size)){
      shadow.map.dispose();
      shadow.map=null;
    }
    shadow.mapSize.set(size,size);
    shadow.normalBias=profile.normalBias;
    shadow.needsUpdate=true;
    configured++;
  });
  renderer.shadowMap.needsUpdate=true;
  return {configured, invalidate(){renderer.shadowMap.needsUpdate=true;}};
}
