import { collectStaticObstacles, PLAYER_RADIUS, WALK_BOUNDS } from './layout';
import type { Vec2 } from './types';

// A small grid keeps tap destinations reachable even when a booth blocks the direct line.
export function route(start:Vec2, goal:Vec2, extra:boolean):Vec2[] {
  const unit=.25, obstacles=collectStaticObstacles(extra);
  const key=(x:number,z:number)=>x*128+z;
  const queue=[{...start,parent:-1}], visited=new Set<number>();
  let best=0, distance=Infinity;
  for(let i=0;i<queue.length;i++){
    const p=queue[i], d=Math.hypot(goal.x-p.x,goal.z-p.z);
    if(d<distance){distance=d;best=i}
    if(d<.17)break;
    for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){
      const x=p.x+dx*unit,z=p.z+dz*unit;
      if(x<WALK_BOUNDS.minX||x>WALK_BOUNDS.maxX||z<WALK_BOUNDS.minZ||z>WALK_BOUNDS.maxZ)continue;
      const id=key(Math.round(x/unit),Math.round(z/unit));
      if(visited.has(id))continue;
      visited.add(id);
      if(obstacles.some(o=>Math.abs(x-o.pos.x)<o.halfSize.x+PLAYER_RADIUS+.05 &&
                            Math.abs(z-o.pos.z)<o.halfSize.z+PLAYER_RADIUS+.05))continue;
      queue.push({x,z,parent:i});
    }
  }
  const points:Vec2[]=[];
  for(let n=best;n>0;n=queue[n].parent){
    const {x,z}=queue[n], prev=queue[queue[n].parent], last=points.at(-1);
    if(last && (last.x===x && x===prev.x || last.z===z && z===prev.z))continue;
    points.push({x,z});
  }
  return points.reverse();
}
