/** Driver preferences for the virtual dial. Profiles never affect steering limits or scoring. */
const gains=Object.freeze({fine:.62,normal:1,quick:1.44});
const returns=Object.freeze({slow:.52,normal:1,fast:1.78});
export const wheelSensitivity=value=>typeof value==='string'&&Object.hasOwn(gains,value)?value:'normal';
export const wheelReturn=value=>typeof value==='string'&&Object.hasOwn(returns,value)?value:'normal';

export function virtualWheelTarget(current,previousAngle,nextAngle,profile){
  if(![current,previousAngle,nextAngle].every(Number.isFinite))return 0;
  let delta=nextAngle-previousAngle;
  // Browser atan2 samples lie on either side of ±π at a full rotation.
  if(delta>Math.PI)delta-=2*Math.PI;
  else if(delta<-Math.PI)delta+=2*Math.PI;
  return Math.max(-1,Math.min(1,current-delta/2.2*gains[wheelSensitivity(profile)]));
}

export function virtualWheelRecenter(profile,lastSteeringWasWheel){
  return lastSteeringWasWheel?returns[wheelReturn(profile)]:1;
}
