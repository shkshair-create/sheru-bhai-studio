// Street-level Look 02 market row overlay.
export function addBazaarDetails(box){
  // Market rows retain their original Position 01 envelopes: X 69..76 and 89..96, Z 29..44.
  for(const side of [1,-1]){
    const face=side===1?76:89;
    const strip=(z,w,y,h,d,c,o=0)=>box(side===1?face+o:face-o-d,z,d,w,h,y,c);
    const awnings=side===1?[0x8b5347,0x646f60,0x9c825a]:[0x5f6c66,0x9c7551,0x795850];
    for(let i=0;i<3;i++){
      const z=29.2+4.8*i,accent=awnings[i];
      strip(z+.25,4.0,.10,2.64,.045,0xa79987);
      strip(z+.43,3.62,.17,2.30,.036,0x373d3d,.045);
      strip(z+.56,1.05,.17,2.25,.035,0x55554a,.081);
      strip(z+1.76,2.07,.84,1.52,.029,0x667573,.081);
      strip(z+2.76,.048,.84,1.52,.045,0xb7ab96,.11);
      strip(z+1.78,2.05,.82,.075,.11,0x9f927c,.085);
      strip(z+.34,3.85,2.51,.27,.072,accent,.055);
      strip(z+.35,3.81,2.48,.06,.86,accent,.12);
      strip(z+.35,3.81,2.37,.16,.055,accent,.93);
      for(let j=0;j<7;j++)strip(z+.39+j*.53,.24,2.38,.13,.05,0xb9ac91,.985);
      strip(z+.48,3.43,.018,.08,.26,0xa49782);
      if(i!==1){strip(z+3.08,.69,.08,.42,.37,0x867455,.20);strip(z+3.12,.61,.50,.12,.30,0x6b7754,.22)}
    }
    // Frames above the storefronts on the inner face.
    for(const z of [30.1,34.9,39.7]){
      strip(z,1.25,3.94,1.04,.050,0x9b8c78);
      strip(z+.08,1.09,4.02,.88,.027,0x515b60,.05);
      strip(z+.61,.047,4.02,.88,.035,0xb8ac98,.075);
      strip(z-.06,1.37,3.89,.075,.14,0xb0a087);
    }
  }
}
