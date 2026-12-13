export function trapDuration(kind){
 return kind==='boss'||kind==='foundry_boss'?2.8:4.5;
}
export function bubbleCaptureCue(target,playing,now,focusUntil){
 if(!playing||!target?.alive)return null;
 if(target.trappedTimer>0){
  const left=Math.min(target.trappedTimer,trapDuration(target.kind));
  return {value:Math.max(1,Math.round(100*left/trapDuration(target.kind))),seconds:Math.ceil(left),warning:left<=1.15};
 }
 if(now<focusUntil&&target.trapMeter>0)return {value:Math.round(Math.min(100,target.trapMeter)),seconds:null,warning:false};
 return null;
}
