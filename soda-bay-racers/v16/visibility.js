// Geometry-only clearance. Track/shortcut physics and decorative objects are
// independent, so scenery is fitted to both ribbons before it is rendered.
const CELL = 8;
const EDGE = .75;
const FLOOR = .27;
const CEILING = 6.2;

export function raceClearance(track) {
  const points = [], grid = new Map();
  const key = (x,z) => x + ':' + z;
  for (const route of [track.samples, ...track.links.map(cut => cut.samples)]) {
    for (let i = 0; i < route.length; i++) {
      const a = route[i], b = route[i + 1] ?? a;
      const span = Math.hypot(b.pos.x-a.pos.x,b.pos.z-a.pos.z);
      const steps = Math.max(1,Math.ceil(span/1.4));
      for (let k=0;k<steps;k++) {
        const t=k/steps, mix=(x,y)=>x+(y-x)*t;
        const c={x:mix(a.pos.x,b.pos.x),y:mix(a.pos.y,b.pos.y),z:mix(a.pos.z,b.pos.z)};
        const r={x:mix(a.right.x,b.right.x),y:mix(a.right.y,b.right.y),z:mix(a.right.z,b.right.z)};
        const w=mix(a.halfWidth,b.halfWidth);
        const n=Math.ceil(w/1.25);
        for(let j=-n;j<=n;j++){
          const l=w*j/n, p={x:c.x+r.x*l,y:c.y+r.y*l,z:c.z+r.z*l};
          points.push(p);
          const id=key(Math.floor(p.x/CELL),Math.floor(p.z/CELL));
          let bucket=grid.get(id);
          if(!bucket)grid.set(id,bucket=[]);
          bucket.push(p);
        }
      }
    }
  }
  function intersects(box, dx=0, dz=0) {
    if(box.max.y-box.min.y<.19)return false; // paint, track markings, FX
    const x0=box.min.x+dx-EDGE,x1=box.max.x+dx+EDGE,z0=box.min.z+dz-EDGE,z1=box.max.z+dz+EDGE;
    for(let x=Math.floor(x0/CELL);x<=Math.floor(x1/CELL);x++){
      for(let z=Math.floor(z0/CELL);z<=Math.floor(z1/CELL);z++){
        for(const p of grid.get(key(x,z))??[]){
          if(p.x>=x0&&p.x<=x1&&p.z>=z0&&p.z<=z1&&box.max.y>p.y+FLOOR&&box.min.y<p.y+CEILING)return true;
        }
      }
    }
    return false;
  }
  function islandCenterY(island) {
    let highest=island.y+island.h/2;
    const r2=(island.rTop+1.4)**2;
    for(const p of points)if((p.x-island.x)**2+(p.z-island.z)**2<=r2)highest=Math.min(highest,p.y-.32);
    return highest-island.h/2;
  }
  function relocate(box) {
    if(!intersects(box))return {x:0,z:0};
    const x=(box.min.x+box.max.x)/2,z=(box.min.z+box.max.z)/2;
    let near=Infinity,angle=0;
    for(const p of points){
      const d=(x-p.x)**2+(z-p.z)**2+Math.min(0,box.max.y-p.y)**2;
      if(d<near){near=d;angle=Math.atan2(z-p.z,x-p.x)}
    }
    for(const radius of [2.5,5,8,12,17,24,34]){
      for(const turn of [0,1,-1,2,-2,3,-3,4]){
        const a=angle+turn*Math.PI/4,dx=radius*Math.cos(a),dz=radius*Math.sin(a);
        if(!intersects(box,dx,dz))return {x:dx,z:dz};
      }
    }
    return null;
  }
  return {intersects,islandCenterY,relocate};
}

// Keep the rendered kart comfortably inside the screen as the preview target
// swings into hairpins. The car and camera are in world space, not HUD space.
export function safeLookWeight(viewportRatio, bend, hasShortcut) {
  const portrait=viewportRatio<1;
  return Math.max(.18, (portrait?.42:.69) - Math.min(.24,Math.abs(bend)*5) - (hasShortcut?.08:0));
}

// Lower detail must not invert the authored linear-fog interval.
export function raceFogRange(palette,level) {
  const cap=level===1?106:level===2?163:260;
  const far=Math.max(30,Math.min(cap,Number.isFinite(palette.fogFar)?palette.fogFar:cap));
  const near=Number.isFinite(palette.fogNear)?Math.max(0,palette.fogNear):far*.62;
  // Keep the authored onset when possible, widening thin valid bands by the least amount.
  return {near:near<far?Math.min(near,far-12):far*.62,far};
}
