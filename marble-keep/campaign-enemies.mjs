const NEW_ROWS = [["reed_blade","蘆刃客","Reed Blade","sweep","尾追掃過兩翼；瞄準回中心嘅時機。","Sweeps each flank; lead it back to center.","raider"],["lotus_wisp","蓮影靈","Lotus Wisp","veil","短暫化成水影時避低球；等實體現形。","Turns to water and evades low shots; wait for it to reform.","scout"],["pond_guard","荷盾兵","Lotus Bulwark","side","側盾截波；正中直擊。","Its side shield blocks bank shots; shoot it head-on.","raider"],["ripple_healer","漣漪醫","Ripple Healer","mend","一次治療兩個附近同伴；先擊倒牠。","Heals up to two nearby allies at once; prioritize it.","medic"],["reed_sprinter","蘆梢捷兵","Reed Skimmer","sprint","進入中段直衝；霜燈拖慢。","Sprints across midfield; put Frost on its lane.","scout"],["silt_hopper","泥沙蹦蛛","Silt Hopper","hop","短距離跳躍同時換道；等落地。","Hops across a lane, evading low shots until it lands.","scout"],["sand_crusher","沙槌巨兵","Sand Crusher","heavy","受擊唔會被撞返去；用連發。","Cannot be knocked back; keep multiple shots in play.","raider"],["dune_drone","飛沙蜂","Dune Drone","skim","貼住外側滑行；沿邊牆反彈命中。","Skims the outside wall; line up a side bank.","scout"],["sand_clock","沙漏法師","Hourglass Sage","siphon","附近彈珠會被拖慢；由遠處開高速波。","Drains speed from nearby marbles; start with fast shots.","medic"],["glass_scarab","琉璃甲蟲","Glass Scarab","firstguard","第一次正面低球會被彈開；再擊或者用稜鏡。","Blocks the first low shot; hit twice or use a Prism.","raider"],["breakwater_knight","浪堤騎士","Breakwater Knight","front","低球正面撞盾被擋；斜擊或跳台。","Blocks a low frontal shot; use side angles or a ramp.","raider"],["undertow_eel","回流鰻","Undertow Eel","pull","短暫拉近旁邊彈珠；用呢個吸力引波。","Briefly pulls nearby marbles in; use the pull to guide a shot.","scout"],["net_caster","漁網兵","Net Caster","snare","撞到漁網會短暫減速兼偏軌；唔好由同一路直射。","Its hit slows and skews the marble; vary your angles.","medic"],["foam_splitter","浪沫雙怪","Foam Splitter","fork","倒下會生兩隻小怪；留定後續波。","Splits into two minis on defeat; save follow-up shots.","raider"],["bell_buoy","浮標鐘兵","Bell Buoy","float","忽上忽落；跳台可越過浮動防護。","Bobs above low shots; ramps can reach it in the air.","scout"],["smoke_shade","灰煙影","Smoke Shade","fade","受擊會短暫避低波；改打隔壁目標。","Phases out after a hit; rotate targets before refiring.","scout"],["slag_hulk","爐渣獸","Slag Hulk","fire","唔怕熔岩，急擊會反震波；用稜鏡。","Immune to lava; heavy hits kick the marble back. Use Prism.","raider"],["ember_ward","餘燼術衛","Ember Ward","ward","會俾附近隊長補一塊甲；先打術衛。","Rebuilds one captain plate if close enough; defeat it first.","medic"],["coal_rage","燼炭衝鋒兵","Coal Rager","rage","剩半血會加快同縮短受擊後退；集中火力。","Speeds up and resists knockback below half HP; finish it quickly.","raider"],["fuse_courier","火繩快遞兵","Fuse Courier","blast","倒下會推走附近彈珠；保持第二粒波有距離。","Its death shockwave pushes nearby marbles aside; space out shots.","scout"],["glacier_mite","冰裂蟲","Glacier Mite","low","行低線，跳高嘅波會越過牠；低射。","Hugs the ground; high airborne marbles miss it. Shoot low.","scout"],["rime_lancer","霜矛騎","Rime Lancer","glance","斜擊會滑開波；正面直射。","Glancing hits rarely stick; use a straight shot.","raider"],["chime_mourner","雪鐘使","Snow Chime","toll","倒下會拖慢附近彈珠；疏落開火。","Slows nearby marbles when it dies; stagger your fire.","medic"],["ice_mason","冰磚工匠","Ice Mason","brace","附近低血敵軍獲一次薄護甲；優先擊倒工匠。","Gives nearby wounded foes a one-hit ward; prioritize the mason.","medic"],["snowplow_ox","鏟雪角獸","Snowplow Ox","push","過中路會推進附近同伴；先打角獸。","Shoves nearby allies forward in midfield; stop it early.","raider"],["kite_fox","紙鳶狐","Kite Fox","wind","間歇借風斜飛；瞄準斜飛落點。","Glides diagonally with a gust; lead its landing spot.","scout"],["wind_caller","呼風祭師","Wind Caller","crosswind","氣旋會橫推附近低球；重火力分兩邊。","Crosswind shoves nearby low marbles sideways; fire from both sides.","medic"],["bronze_bobbin","青銅線輪","Bronze Bobbin","orbit","繞住行進線轉圈；等佢靠近中線。","Orbits its march line; intercept when it nears center.","raider"],["sky_ferryman","天橋渡手","Sky Ferryman","swap","同最近同伴交換左右位置；唔好追住舊目標。","Trades lateral positions with the nearest ally; reacquire targets.","medic"],["aerial_ram","空橋翼羊","Skyway Ram","gate","突破扣兩心，入近門會突然提速。","Rushes near the gate and costs two hearts if it breaches.","raider"],["root_beetle","盤根甲蟲","Root Beetle","ferment","頭一擊會紮根短停兼回血一次；連發。","Roots in place and heals once on its first hit; fire in bursts.","raider"],["fern_watcher","蕨葉望卒","Fern Watcher","sidestep","見近距離彈珠會急閃一次；射向側邊。","Dodges the first approaching marble; shoot toward its escape lane.","scout"],["moss_monk","苔鐘僧","Moss Monk","ritual","原地唱誦提高附近敵人移速；先打僧侶。","Stops to rally nearby allies; aim for the stationary monk.","medic"],["thorn_hatch","棘苞芽怪","Thornling","thorn","第一次碰撞會削弱波速再放出小怪；準備第二粒。","The first hit slows the ball and releases a mini; follow up.","raider"],["ivy_duelist","藤環劍客","Ivy Duelist","duel","同邊再次命中減傷；左右交替。","Repeated hits from the same side deal less damage; alternate sides.","raider"],["star_priest","星燈祭司","Star Lantern","rewind","將最前嘅附近受傷同伴拉返後並補血；先打祭司。","Rewinds and heals a nearby wounded leader; take it out first.","medic"],["comet_shepherd","流星牧卒","Comet Shepherd","wake","死後加速附近同伴；清完身邊先擊倒牠。","Nearby enemies speed up when it falls; clear its escort first.","medic"],["prism_drone","星稜飛怪","Star Prism","refract","稜鏡充能會被吸走一次；再充能再打。","Absorbs one Prism charge; recharge and strike again.","scout"],["astral_husk","星影軀殼","Astral Husk","back","背甲反彈後方波；由門口直射。","Rear armor blocks shots from behind; shoot from the gate side.","raider"],["zero_oracle","零點先知","Zero Oracle","bubble","附近彈珠減速並被推向兩旁；用兩路斜擊。","Its field slows marbles and pushes them outward; attack in pairs.","medic"],["royal_oath","誓盾禁軍","Oathguard","plate","要先拆護甲先傷到本體；破甲稜鏡收兩片。","Strip armor before dealing HP damage; Prism removes two plates.","raider"],["court_mirror","御殿鏡師","Court Mirror","echo","受擊會將彈珠加速反向；用低速試探。","Reflects the ball back faster on hit; use controlled shots.","medic"],["throne_beetle","王座鐵蟲","Throne Beetle","inertia","大力波會令牠倒退後反衝；低速命中可避免。","Hard hits knock it back then provoke a counter-rush; lighter hits are safer.","raider"],["crown_dancer","王冠旋影","Crown Dancer","flicker","連續兩次短閃避；趁閃完再出手。","Dashes laterally in pairs; aim after the second dash.","scout"],["final_herald","終幕號官","Final Herald","signal","每次鳴號都讓下一批援兵提早到場；先擊倒號官。","Trumpet calls bring the next reinforcements early; target the herald.","medic"],["black_captain","玄鐵先鋒","Blacksteel Vanguard","paladin","披甲向前、低血衝鋒，破門扣兩心。","An armored last-stage vanguard that rages when wounded and deals two gate damage.","raider"]];
const OLD_ROWS = [["spearman","長矛兵","Spearman","基本直線推進；練習直擊。","Steady straight-line march; line up a direct hit."],["slime","史萊姆","Slime","細粒高速；預留少少提前量。","Small and quick; aim slightly ahead."],["mini_slime","迷你史萊姆","Mini Slime","母體分裂後快步衝門；補多一波。","Rushes the gate after splitting; follow up quickly."],["shield","盾兵","Shield Infantry","正面擋低波；斜射、跳台或稜鏡。","Blocks low frontal shots; use banks, ramps or a Prism."],["split_slime","分裂史萊姆","Split Slime","被擊敗會分成小怪；留後續波。","Splits into minis on death; save a follow-up."],["golem","石甲魔像","Stone Golem","多血又抗推；用高能彈珠連擊。","High HP and resistant to knockback; chain strong hits."],["boss","陶像隊長","Clay Captain","護甲同蓄力衝鋒；先用稜鏡拆甲。","Armored with a charged rush; strip plates with the Prism."],["raider","蛇影兵","Flank Raider","左右搖擺；瞄準往返路線。","Weaves sideways; aim where its lane will return."],["scout","疾行兵","Dash Scout","閃光先衝刺；霜燈慢其腳步。","Flashes before dashing; slow it with Frost."],["medic","鈴醫","Bell Medic","補附近傷兵一心；優先擊倒。","Restores one nearby ally HP; prioritize it."],["war_drummer","擂鼓兵","War Drummer","鼓聲令附近敵兵加速；打斷陣勢。","Rallies nearby foes to move faster; break the formation."],["tunnel_miner","鑿洞兵","Tunnel Miner","進入中場會鑿洞換道。","Burrows to a new lane in midfield."],["mist_sentinel","霧谷哨兵","Mist Sentinel","破門扣兩心；截停喺前面。","Costs two hearts on a breach; intercept early."],["bamboo_ambusher","竹影伏兵","Bamboo Ambusher","跳過低波；等落地。","Leaps over low shots; catch it on landing."],["tide_crab","潮蟹","Tide Crab","縮入硬殼嗰陣擋波；等探頭。","Blocks shots while tucked in its shell; wait for it to emerge."],["forge_carrier","熔爐搬運兵","Forge Carrier","唔受熔岩灼傷；用彈珠打。","Immune to lava damage; take it out with marbles."],["frost_wisp","霜靈","Frost Wisp","受擊拖慢彈珠；用連發。","Chills the marble that hits it; use follow-up shots."],["moon_divider","月影怪","Moon Double","分裂成兩隻小怪；留第二粒。","Splits into two minions; save a second shot."],["silk_mender","絲匠","Silk Mender","補附近傷兵兩心；先打佢。","Patches nearby wounded troops for two HP; target it first."],["crystal_reflector","晶甲獸","Crystal Back","正面擋低速波；加速或側擊。","Reflects slow frontal hits; use speed or side angles."],["storm_runner","雷行兵","Storm Runner","連續提速；用霜燈。","Chains bursts of speed; use Frost Lanterns."],["jade_guard","玉衛","Jade Guard","附近盟友受到較少傷害；拆散佢哋。","Reduces damage to nearby allies; split the formation."],["citadel_acolyte","王城祭衛","Citadel Acolyte","一次復原隊長護甲；前置擊倒。","Restores one captain armor plate; defeat it first."]];
const COLORS=[7916967,15057281,6801375,15895393,10604031,13087482,7911021,11638252,15243665];
const PERIOD = {sweep:2.8,veil:2.4,hop:3.1,skim:2.7,siphon:3.2,pull:2.85,mend:3.5,float:2.6,brace:3.8,wind:2.5,crosswind:3.0,orbit:2.3,swap:4.1,ritual:3.8,rewind:4,bubble:3.4,flicker:2.8,signal:4.2};
const TOUGH=new Set(["heavy","fire","rage","gate","plate","inertia","paladin"]);
export const WAR_ROWS=NEW_ROWS.map(([kind])=>kind);
export const WAR_ENEMIES=Object.fromEntries(NEW_ROWS.map(([kind,nameZh,nameEn,ability,cueZh,cueEn,mesh],i)=>[kind,{
  kind,nameZh,nameEn,ability,cueZh,cueEn,mesh,color:COLORS[Math.floor(i/5)],
  hp:TOUGH.has(ability)?4:mesh==="scout"?2:3,
  speed:mesh==="scout"?.55:mesh==="medic"?.40:.45,radius:mesh==="scout"?.47:.55,
  firstPeriod:PERIOD[ability]||2.7, armor:ability==="plate"||ability==="paladin"?2:0
}]));
const OLD_ENEMIES=Object.fromEntries(OLD_ROWS.map(([kind,nameZh,nameEn,cueZh,cueEn])=>[kind,{kind,nameZh,nameEn,cueZh,cueEn}]));
export const ENEMY_BOOK={...OLD_ENEMIES,...WAR_ENEMIES};
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
const nearby=(a,b,r)=>Math.hypot(a.x-b.x,a.z-b.z)<r;
function pulse(sim,e,color=e.war.color,count=10) { sim.cb.onSpark({x:e.x,y:.58,z:e.z,color,count}); }
function minion(sim,e,dx) {
  const s=sim.createEnemy("mini_slime",e.laneCol,Math.max(-8,e.z-.25));
  s.x=clamp(e.x+dx,-5.02,5.02);s.speed *= sim.chapter.speed;
  sim.enemies.push(s);
}
export function warIgnored(e,m) {
 const a=e.war?.ability;
 return ((a==="veil"||a==="hop"||a==="float")&&e.skillActive>0&&m.hopY<.62) || (a==="low"&&m.hopY>.82) || (a==="fade"&&e.skillActive>0&&m.hopY<.48);
}
export function warGuard(sim,e,m,{nx,nz,spd,piercing,airborne}) {
 const a=e.war?.ability;
 if(e.guardToken && !piercing && !airborne){e.guardToken=0;return true;}
 if(!a) return false;
 if(a==="refract"&&piercing&&!e.usedWar){e.usedWar=true;pulse(sim,e);return true;}
 if(piercing||airborne)return false;
 if(a==="firstguard"&&!e.usedWar&&nz>.12){e.usedWar=true;return true;}
 if(a==="side"&&Math.abs(nx)>.60)return true;
 if(a==="front"&&nz>.54)return true;
 if(a==="back"&&nz<-.55)return true;
 if(a==="glance"&&Math.abs(nx)>.79&&spd<21){m.vx*=.9;m.vz*=.9;return true;}
 return false;
}
export function warHit(sim,e,m,dmg,{nx,nz,spd,piercing}) {
 const a=e.war?.ability;
 if(!a)return dmg;
 switch(a){
 case "snare": m.vx=m.vx*.49+(e.id%2?1:-1)*2.4;m.vz*=.57;break;
 case "fade": e.skillActive=.65;break;
 case "fire": if(!piercing&&spd>19){m.vx*=1.17;m.vz*=1.17;}break;
 case "echo": if(!piercing){m.vx*=1.19;m.vz*=1.19;}break;
 case "inertia": if(spd>18.5){e.skillActive=.76;e.z=Math.max(-8,e.z-.55);}break;
 case "ferment": if(!e.usedWar){e.usedWar=true;e.skillActive=1.3;e.hp=Math.min(e.maxHp,e.hp+1);dmg=Math.max(1,dmg-1);pulse(sim,e);}break;
 case "thorn": if(!e.usedWar){e.usedWar=true;m.vx*=.69;m.vz*=.69;minion(sim,e,nx>.2?-.75:.75);pulse(sim,e);}break;
 case "duel": {const side=Math.abs(nx)>.38?Math.sign(nx):Math.sign(nz)*2;if(side===e.lastWarSide&&!piercing)dmg=Math.max(1,dmg-1);e.lastWarSide=side;break;}
 }
 return dmg;
}
export function warDeath(sim,e) {
 const a=e.war?.ability;
 if(a==="fork"){minion(sim,e,-.68);minion(sim,e,.68);pulse(sim,e);}
 if(a==="wake")for(const b of sim.enemies)if(b.alive&&nearby(e,b,2.65))b.rallyTimer=Math.max(b.rallyTimer||0,1.2);
 if(a==="blast"||a==="toll"){
  for(const m of sim.marbles) if(nearby(m,e,2.25)){
   if(a==="toll"){m.vx*=.61;m.vz*=.61;}
   else {let dx=m.x-e.x,dz=m.z-e.z,n=Math.max(.1,Math.hypot(dx,dz));m.vx+=dx/n*6;m.vz+=dz/n*6;}
  }
  pulse(sim,e);
 }
}
export function warStep(sim,e,move,dt,tileToWorld) {
 const a=e.war?.ability;
 if(!a)return move;
 e.skillActive=Math.max(0,e.skillActive-dt);
 const home=tileToWorld(e.laneCol,0).x;
 const sign=e.id%2?1:-1;
 const ally=(r,fn)=>sim.enemies.filter(b=>b.alive&&b!==e&&nearby(e,b,r)&&fn(b));
 const start=(goal,dur)=>{e.skillGoal=clamp(goal,-5.2,5.2);e.skillActive=dur;pulse(sim,e);};
 if(PERIOD[a]){
   e.skillTimer-=dt;
   if(e.skillTimer<=0){
     e.skillTimer=PERIOD[a];
     switch(a) {
       case "veil":case "float":e.skillActive=.65;pulse(sim,e);break;
       case "hop":case "wind":case "flicker":start(e.x+(e.x>.25?-1:e.x<-.25?1:sign)*(a==="wind"?2.0:a==="hop"?1.55:1.24),a==="wind"?.67:.56);break;
       case "siphon":case "pull":case "crosswind":case "bubble":e.skillActive=.8;pulse(sim,e);break;
       case "mend": {const mates=ally(3.1,b=>b.hp<b.maxHp).sort((l,r)=>l.hp/l.maxHp-r.hp/r.maxHp).slice(0,2);for(const b of mates)b.hp++;if(mates.length)pulse(sim,e);break;}
       case "brace": {const mate=ally(3.1,b=>b.hp<b.maxHp&&!b.guardToken&&!b.receivedBrace).sort((l,r)=>l.hp-r.hp)[0];if(mate){mate.guardToken=1;mate.receivedBrace=true;pulse(sim,e);}break;}
       case "swap": {const mate=ally(3.05,b=>Math.abs(b.x-e.x)>.68&&Math.abs(b.laneCol-e.laneCol)===1).sort((l,r)=>Math.abs(l.x-e.x)-Math.abs(r.x-e.x))[0];if(mate){[e.x,mate.x]=[mate.x,e.x];[e.laneCol,mate.laneCol]=[mate.laneCol,e.laneCol];pulse(sim,e);}break;}
       case "ritual":e.skillActive=.85;for(const b of ally(3.1,()=>true))b.rallyTimer=Math.max(b.rallyTimer||0,.95);pulse(sim,e);break;
       case "rewind": {const mate=ally(3,b=>!b.warRewound&&b.hp<b.maxHp).sort((l,r)=>r.z-l.z)[0];if(mate){mate.warRewound=true;mate.hp++;mate.z=Math.max(-7.8,mate.z-.96);pulse(sim,e);}break;}
       case "signal":if(sim.pendingEnemies>0){sim.waveTime+=.85;pulse(sim,e);}break;
     }
   }
 }
 if(a==="sweep")e.x=clamp(home+Math.sin(e.animPhase*.54)*1.38,-5.07,5.07);
 if(a==="orbit")e.x=clamp(home+Math.cos(e.animPhase*.79)*.98,-5.07,5.07);
 if(a==="skim")e.x+=((e.laneCol<2?-5.03:5.03)-e.x)*Math.min(1,dt*.9);
 if(a==="sprint"&&!e.usedWar&&e.z>-2.7){e.usedWar=true;e.skillActive=.84;pulse(sim,e);}
 if(a==="sprint"&&e.skillActive>0)move*=2.6;
 if(a==="sidestep"&&!e.usedWar&&sim.marbles.some(m=>nearby(m,e,1.5)&&m.vz<0)){e.usedWar=true;start(e.x+(e.x>0?-1:1)*1.4,.46);}
 if(["hop","wind","flicker","sidestep"].includes(a)&&e.skillActive>0){
   const goal=a==="flicker"&&e.skillActive<.25?home:e.skillGoal;
   e.x+=(goal-e.x)*Math.min(1,dt*(a==="wind"?6:13));
   if(a==="wind")move*=1.55;
 }
 if(a==="ward"&&!e.usedWar){
   const captain=ally(3.1,b=>b.kind==="boss"&&b.armor<b.maxArmor)[0];
   if(captain){e.usedWar=true;captain.armor++;pulse(sim,e);}
 }
 if(a==="rage"||a==="paladin"){if(e.hp<=e.maxHp*.5)move*=a==="paladin"?1.56:1.44;}
 if(a==="gate"&&e.z>3.25)move*=1.72;
 if(a==="push"&&!e.usedWar&&e.z>-.75){e.usedWar=true;for(const b of ally(2.4,()=>true))b.z=Math.min(b.z+.62,5.9);pulse(sim,e);}
 if(a==="inertia"&&e.skillActive>0)move*=1.94;
 if((a==="ritual"||a==="ferment")&&e.skillActive>0)move*=.17;
 if(e.skillActive>0&&["siphon","pull","crosswind","bubble"].includes(a)){
  for(const m of sim.marbles){const dx=e.x-m.x,dz=e.z-m.z,r=Math.max(.16,Math.hypot(dx,dz));if(r>2.2||m.hopY>.66)continue;
    if(a==="pull"){m.vx+=dx/r*17*dt;m.vz+=dz/r*17*dt;}
    if(a==="crosswind")m.vx+=sign*19*dt;
    if(a==="siphon"||a==="bubble"){m.vx*=Math.max(.85,1-1.6*dt);m.vz*=Math.max(.85,1-1.6*dt);if(a==="bubble")m.vx-=dx/r*14*dt;}
  }
 }
 return move;
}
