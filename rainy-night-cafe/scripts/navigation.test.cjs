const {GameSimulation,route,STATION_IDS,PLAYER_SPAWN}=require(process.argv[2]);
const test=require('node:test'), assert=require('node:assert/strict');
test('tap-to-walk paths respect collision boxes and reach every station',()=>{
  const s=new GameSimulation({setPaused(){},setRush(){}});
  s.upgrades.extraTable=true;
  for(const id of STATION_IDS){
    const goal=s.stations[id].pos;
    for(const start of [PLAYER_SPAWN,{x:-8,z:6}]){
      let p=start;
      for(const q of route(start,goal,true)){
        const n=Math.ceil(Math.hypot(q.x-p.x,q.z-p.z)*10);
        for(let i=1;i<=n;i++){
          const x=p.x+(q.x-p.x)*i/n,z=p.z+(q.z-p.z)*i/n;
          const r=s.resolveCollisions(x,z);
          assert.ok(Math.hypot(x-r.x,z-r.z)<1e-5,id);
        }
        p=q;
      }
      assert.ok(Math.hypot(p.x-goal.x,p.z-goal.z)<1.4,id);
    }
  }
});
