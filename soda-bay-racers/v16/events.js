import {earn} from './drive.js';
export const eventNames=['漲潮','吊臂貨櫃','山坡落石','冰層裂開','收割果車','升降台','轉軌礦車','水位上升','活塞','側風'];
export function obstacles(t){
 const i=t.meta.index-1,list=[];
 const kinds=['wave','box','rock','crack','orb','lift','cart','pool','piston','flag'];
 const fractions=[[.17,.74],[.32,.67],[.31,.74],[.24,.66],[.32,.67],[.35,.71],[.32,.67],[.23,.42,.7],[.21,.58],[.35,.6]];
 for(const [j,k] of fractions[i].entries()){
   const sign=j%2?1:-1;
   const lane=(time,lap=1)=>{
     switch(i){
       case 0:return sign*(7-lap*1.25+Math.cos(time*.83)*1.1);
       case 3:return sign*(6-lap*1.5);
       case 5:return sign*(lap===3?1.75:3);
       case 6:return Math.sin(time*1.6+j+lap*1.3)*5.3;
       case 7:return sign*(5.8-lap*1.15);
       case 8:return sign*2.9;
       case 9:return sign*(t.point(t.length*k).halfWidth+1);
       default:return Math.sin(time*(1.1+i*.12+(lap===3?.23:0))+j*4)*5.3;
     }
   };
   const height=(time,lap=1)=>i===8?3.6+3.45*Math.sin(time*(lap===3?3:2.4)+j):i===5?.5+.45*Math.cos(time*2+j):0;
   list.push({s:k*t.length,kind:kinds[i],lane,height,width:[3.3,2.45,2.15,2.9,2.1,2.9,2.5,3.45,2.6,0][i]});
 }
 return {list,tick(r,prev,st){
   const time=st.raceTime,lap=st.fixedEvents?1:r.lap;
   for(const ob of list){
    if(i===9||prev>=ob.s||r.s<ob.s||r.s-prev>6||r.onDockCut||r.air>.6)continue;
    const dx=r.lateral-ob.lane(time,lap),gap=Math.abs(dx)-ob.width;
    if(i===8&&ob.height(time,lap)>2.35)continue;
    if(gap>=0&&gap<1.25&&r.speed>18){
      r.near=(r.near||0)+1;earn({state:st,host:true},r,14);
      if(r.config.isPlayer){st.hudToastText='擦身而過 +14';st.hudToastTimer=.78}
    }else if(gap<0){
      if(i===5){r.air=.03;r.vy=5+ob.height(time,lap)*3;r.trick=false;r.airPitch=0;continue}
      if(r.shieldTimer||r.foamBumperTimer||r.disruptImmunityTimer>0)continue;
      const wet=[0,3,7].includes(i);r.mud=wet?1.1:.36;
      r.speed*=wet?.88:.76;r.lateralVel+=Math.sign(dx||1)*3.3;r.disruptImmunityTimer=1.1;
      if(r.config.isPlayer)st.cameraShake=.21;
    }
   }
 }};
}
