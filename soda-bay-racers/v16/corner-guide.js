// Local visual coaching only: no input, timing, online or vehicle model dependency.
const coachable = new Set(['race','clean','career','reverse']);
const wrap = (l,s) => ((s%l)+l)%l;
const delta = (l,a,b) => Math.min(wrap(l,a-b),wrap(l,b-a));
const clamp = (x,a,b) => Math.max(a,Math.min(b,x));

export function isCornerGuideVisible(preference, season, state, webgl) {
  const r=state?.racers?.[0];
  return webgl===true&&preference===1&&coachable.has(season.mode)&&
    !season.preview&&!season.playback&&!state?.challenge&&state?.screen==='playing'&&Boolean(r)&&
    !r.onDockCut&&!r.out&&!r.finished;
}

export function isGuidePaintClear(track, s, pad=0) {
  const l=track.length,t=wrap(l,s);
  if(delta(l,t,0)<15+pad || delta(l,t,track.ramp)<17+pad) return false;
  if(track.links.some(link=>delta(l,t,link.sStart)<10+pad||delta(l,t,link.sEnd)<10+pad))return false;
  if(track.itemSpawns.some(box=>delta(l,t,box.s)<2.9+pad))return false;
  if(track.boostStrips.some(strip=>t>=strip.sStart-2-pad&&t<=strip.sEnd+2+pad))return false;
  const sample=track.point(t);
  return Math.abs(sample.tangent.y)<.27&&sample.halfWidth>4.0;
}

/** A suggested approach/apex line, not an optimal lap or speed-sensitive prediction. */
export function buildCornerGuide(track) {
  const l=track.length;
  const stride=l/Math.ceil(l/3);
  const curve=s=>{
    let total=0;
    for(const step of [-7,-3.5,0,3.5,7])total+=track.point(s+step).curvature;
    return total/5;
  };
  const all=Array.from({length:Math.round(l/stride)},(_,i)=>({s:i*stride,c:curve(i*stride)}));
  const ordered=all.map(x=>Math.abs(x.c)).sort((a,b)=>a-b);
  const threshold=Math.max(.0065,ordered[Math.floor(.79*ordered.length)]*1.12);
  const sharp=Math.max(.0115,threshold*1.35);
  const sorted=all.filter((x,i)=>{
    const prev=all[(i+all.length-1)%all.length],next=all[(i+1)%all.length];
    return Math.abs(x.c)>=threshold&&Math.abs(x.c)>=Math.abs(prev.c)&&Math.abs(x.c)>Math.abs(next.c);
  }).sort((a,b)=>Math.abs(b.c)-Math.abs(a.c));
  const corners=[];
  function addCorner(p, canBrake){
    if(corners.length>=18 || corners.some(b=>delta(l,b.apex,p.s)<34)
        || !isGuidePaintClear(track,p.s,2.2))return;
    const direction=Math.sign(p.c), arrows=[], brakes=[];
    const put=(to,offset,fraction,size)=>{
      const s=wrap(l,p.s+offset),sample=track.point(s);
      if(!isGuidePaintClear(track,s,size))return;
      const lateral=clamp(direction*fraction*sample.halfWidth,-sample.halfWidth+1.65,sample.halfWidth-1.65);
      to.push({s,lateral,size});
    };
    for(const [o,f] of [[-9,-.13],[-3,.20],[3,.34],[9,.13]])put(arrows,o,f,2.0);
    if(arrows.length<2)return;
    if(canBrake&&Math.abs(p.c)>=sharp){
      const lead=clamp(15.3+Math.abs(p.c)*310,18,31);
      put(brakes,-lead-1.8,-.34,1.8);
      put(brakes,-lead+1.8,-.32,1.8);
      if(brakes.length!==2)brakes.length=0;
    }
    corners.push({apex:p.s,direction,curve:p.c,arrows,brakes});
  }
  sorted.forEach(candidate=>addCorner(candidate,true));
  if(corners.length===0){
    // On a mild or obstructed route, one safe modest bend gets arrows only.
    const gentle=all.filter(x=>Math.abs(x.c)>=.0042).sort((a,b)=>Math.abs(b.c)-Math.abs(a.c));
    for(const candidate of gentle){
      addCorner(candidate,false);
      if(corners.length)break;
    }
  }
  return corners.sort((a,b)=>a.apex-b.apex);
}

export function cornerGuideGeometry(track, corners=buildCornerGuide(track)) {
  const braking=[],turning=[];
  function triangle(out,marker,aa,bb,cc) {
    for (const [advance,across] of [aa,bb,cc]){
      const q=track.at(marker.s+advance,marker.lateral+across,.13);
      out.push(q.x,q.y,q.z);
    }
  }
  for(const zone of corners) {
    for(const bar of zone.brakes){
      triangle(braking,bar,[-.38,-1.20],[-.38,1.20],[.38,-1.09]);
      triangle(braking,bar,[.38,-1.09],[-.38,1.20],[.38,1.09]);
    }
    for(const arrow of zone.arrows){
      triangle(turning,arrow,[-.78,-.98],[-.46,0],[1.16,0]);
      triangle(turning,arrow,[-.46,0],[-.78,.98],[1.16,0]);
    }
  }
  return {braking,turning,corners};
}
