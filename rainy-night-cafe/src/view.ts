import type { PerspectiveCamera } from 'three';
import { CAMERA_CONFIG } from './layout';
import type { Vec2 } from './types';

// Let the player see ahead on a phone while keeping their immediate work area legible.
export function frameCafe(camera:PerspectiveCamera,player:Vec2,yaw:number,zoom:number){
  const {lookAt:target,pos}=CAMERA_CONFIG;
  const a=yaw*Math.PI/180;
  const x=pos.x-target.x,z=pos.z-target.z;
  const portrait=Math.min(.72,Math.max(0,1-camera.aspect/.96));
  const follow=Math.max(portrait,1-1/zoom);
  const tx=target.x+player.x*follow,tz=target.z+player.z*follow;
  camera.position.set(tx+x*Math.cos(a)+z*Math.sin(a),pos.y,tz+z*Math.cos(a)-x*Math.sin(a));
  camera.lookAt(tx,target.y,tz);
  if(camera.zoom!==zoom){camera.zoom=zoom;camera.updateProjectionMatrix()}
}
