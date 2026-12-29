// Look 02 street-level facade overlay. Supply the scene box factory.
export function addGaliDetails(box){
  // Locked facade planes: west block x=42, east block x=50; both span z=25..39.
  for(const side of [1,-1]){
    const face=side===1?42:50;
    const strip=(z,w,y,h,depth,color,offset=0)=>box(side===1?face+offset:face-offset-depth,z,depth,w,h,y,color);
    const tints=side===1?[0xb0a28f,0xc2b5a2,0xa99b89]:[0x9f9789,0xb9aa99,0xac9d8d];
    for(let i=0;i<3;i++){
      const z=25+i*4.65;
      strip(z,4.63,0,3.2,.022,tints[i]);
      strip(z,4.63,.035,.39,.036,side===1?0x81786c:0x716b63);
      strip(z+.05,.05,.44,2.66,.034,0x94887a);
      const door=z+(i%2?2.85:.45), win=z+(i%2?.65:2.55);
      strip(door,1.22,.055,2.29,.05,0x958574,.022);
      strip(door+.10,1.02,.08,2.12,.033,side===1?0x4b453b:0x596366,.072);
      strip(door+.16,.86,.24,.74,.012,side===1?0x60564a:0x687071,.105);
      strip(door+.87,.08,1.06,.045,.04,0x9b8c6c,.105);
      strip(door-.04,1.3,.005,.07,.17,0xa29685);
      for(const y of [1.14,4.3]){
        strip(win,1.34,y,1.18,.062,0x918676,.022);
        strip(win+.085,1.17,y+.085,1.0,.022,0x424e53,.084);
        strip(win+.64,.065,y+.085,1,.029,0xa29987,.105);
        strip(win+.085,1.17,y+.60,.05,.028,0xa29987,.105);
        strip(win-.055,1.46,y-.055,.075,.15,0xc0b39e,.021);
      }
    }
    for(const z of (side===1?[25.25,35.13]:[27.52,38.6]))strip(z,.075,.18,6.55,.09,0x6e6e65,.065);
    for(let i=0;i<14;i++){
      const z=25.21+i*.96,y=.46+((i*13)%7)*.17;
      strip(z,.19+(i%4)*.11,y,.045+(i%3)*.042,.006,tints[(i+1)%3],.023);
    }
  }
}
