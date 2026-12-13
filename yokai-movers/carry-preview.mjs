const LOOK_AHEAD_STEPS = [0.2,0.4,0.6,0.8];
const MEANINGFUL_CONTACT = 0.025;

// Hint only: query the regular game solver without moving anything or scoring an impact.
export function previewCarryApproach(cargo, player, velocity, angleStep, checks) {
  const speed=Math.hypot(velocity.x,velocity.z);
  if(speed<.45)return null;
  const ux=velocity.x/speed, uz=velocity.z/speed;
  function obstruction(box,mover){
    for(const step of LOOK_AHEAD_STEPS){
      const dx=ux*step,dz=uz*step;
      if(!checks.playerClear({x:mover.x+dx,z:mover.z+dz}))return {contact:null};
      const result=checks.resolveCargo({...box,x:box.x+dx,z:box.z+dz});
      if(result.maxDepth>MEANINGFUL_CONTACT)return {contact:result.contact};
    }
    return null;
  }
  const blocked=obstruction(cargo,player);
  if(!blocked?.contact)return null;
  const turns=[];
  for(const dir of [-1,1]){
    const angle=cargo.angle+dir*angleStep;
    const turned=checks.rotate(cargo,angle);
    if(!turned.allowed)continue;
    const mover={x:player.x+turned.x-cargo.x,z:player.z+turned.z-cargo.z};
    if(!checks.playerClear(mover))continue;
    if(!obstruction({...cargo,x:turned.x,z:turned.z,angle},mover)){
      turns.push({x:turned.x,z:turned.z,angle,dir,allowed:true});
    }
  }
  turns.sort((a,b)=>Math.hypot(a.x-cargo.x,a.z-cargo.z)-Math.hypot(b.x-cargo.x,b.z-cargo.z));
  const shift=turns.length?null:doorwaySlide(cargo,player,ux,uz,blocked.contact,checks);
  return {corner:blocked.contact,shift,turn:turns[0]??{x:cargo.x,z:cargo.z,angle:cargo.angle,dir:null,allowed:false},
    halfW:cargo.halfW,halfD:cargo.halfD};
}

// Fallback for an off-centre approach: both 15° turns still clip a jamb.
// Find an actual opening between facing ends of two solid wall segments,
// then dry-run a sideways translation followed by the full crossing. This is
// presentation only: never snap, change velocity, award points or mask damage.
function doorwaySlide(cargo,player,ux,uz,contact,checks){
  if(!contact.wallId || !checks.walls || !(checks.playerRadius>0))return null;
  const alongZ=Math.abs(uz)>.985;
  if(!alongZ && Math.abs(ux)<=.985)return null;
  const [side,forward]=alongZ?['x','z']:['z','x'];
  const sideMin=alongZ?'minX':'minZ', sideMax=alongZ?'maxX':'maxZ';
  const near=alongZ?'minZ':'minX', far=alongZ?'maxZ':'maxX';
  const direction=Math.sign(alongZ?uz:ux);
  const solid=w=>w.active!==false&&!w.isGate&&!w.isElevatorDoor&&!w.isInvisible;
  const wall=checks.walls.find(w=>w.id===contact.wallId && solid(w));
  if(!wall || wall[far]-wall[near]>.65)return null;
  const toLeft=cargo[side]<wall[sideMin];
  if(!toLeft && cargo[side]<=wall[sideMax])return null;
  const opposite=checks.walls.filter(w=>solid(w) && w!==wall &&
    Math.abs(w[near]-wall[near])<.05 && Math.abs(w[far]-wall[far])<.05 &&
    (toLeft?w[sideMax]<cargo[side]:w[sideMin]>cargo[side]));
  if(!opposite.length)return null;
  const low=toLeft?Math.max(...opposite.map(w=>w[sideMax])):wall[sideMax];
  const high=toLeft?wall[sideMin]:Math.min(...opposite.map(w=>w[sideMin]));
  if(high-low>3.6)return null;
  const cos=Math.abs(Math.cos(cargo.angle)),sin=Math.abs(Math.sin(cargo.angle));
  const xReach=cos*cargo.halfW+sin*cargo.halfD;
  const zReach=sin*cargo.halfW+cos*cargo.halfD;
  const width=alongZ?xReach:zReach, depth=alongZ?zReach:xReach;
  const r=checks.playerRadius, offset=player[side]-cargo[side];
  const lower=low+Math.max(width,r-offset), upper=high-Math.max(width,r+offset);
  if(upper-lower<.14)return null;
  const delta=(lower+upper)/2-cargo[side];
  if(Math.abs(delta)<.09 || Math.abs(delta)>1.1)return null;
  const exit=direction>0?wall[far]:wall[near];
  const reach=Math.max(direction*(exit-cargo[forward])+depth,
    direction*(exit-player[forward])+r)+.08;
  if(reach<=0 || reach>3.4)return null;
  function clear(lateral,advance){
    const dx=alongZ?lateral:direction*advance, dz=alongZ?direction*advance:lateral;
    return checks.playerClear({x:player.x+dx,z:player.z+dz},.001) &&
      checks.resolveCargo({...cargo,x:cargo.x+dx,z:cargo.z+dz}).maxDepth<=.001;
  }
  const steps=Math.ceil(Math.abs(delta)/.1), passes=Math.ceil(reach/.1);
  for(let i=1;i<=steps;i++)if(!clear(delta*i/steps,0))return null;
  for(let i=1;i<=passes;i++)if(!clear(delta,reach*i/passes))return null;
  return alongZ?{x:delta,z:0}:{x:0,z:delta};
}
