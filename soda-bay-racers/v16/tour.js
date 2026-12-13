import {season,buildRacerConfigs,driftTier} from './model.js';
import {pack,unpack} from './drive.js';
import {careerPage,objective,initCareer,finishCareer,available} from './career.js';
import {initPilot,preferences,pilotInput,showInstruments,saveClip,review,openReplay} from './pit.js';
import {settings,clamp} from './handling.js';
import {isCornerGuideVisible} from './corner-guide.js?v=1';
const $=s=>document.querySelector(s);
const pages=location.hostname.endsWith('.github.io');
const read=(key,d)=>{try{return JSON.parse(localStorage.getItem('bay16/'+key))??d}catch{return d}};
function save(key,v){try{localStorage.setItem('bay16/'+key,JSON.stringify(v));return true}catch{return false}}
const previous=(key)=>{try{return JSON.parse(localStorage.getItem('bay11/'+key))}catch{return null}};
Object.assign(settings,read('controls',previous('controls')||{}));
settings.cornerGuide=settings.cornerGuide===1?1:0;
const cups=[['香橙盃',0,1,2],['青檸盃',4,3,9],['冰沙盃',5,6,7,8],['世界盃',0,1,2,3,4,5,6,7,8,9]];
const modes={race:'道具賽',clean:'純技術賽',time:'計時賽',drift:'飄移挑戰',knockout:'淘汰賽',reverse:'逆向賽',daily:'每日挑戰',cup:'大獎賽',live:'即時對戰',corner:'一彎挑戰',career:'生涯',double:'雙道具賽'};
const solo=()=>['time','drift','daily'].includes(season.mode);
const profile=read('career',{stars:previous('career')?.stars||0,cups:{},best:{},boards:{}});
initCareer(profile);
let zone=read('zone',0),level=null;
let app,dialog,run,ghost,friend,champ,net,timer,lastScreen='',day;
const clock=t=>Number(t).toFixed(2)+'s';
const q=x=>Math.round(x*1000)/1000;
function sample(p,t,d){return [t,q(d),q(p.pos.x),q(p.pos.y),q(p.pos.z),q(p.yaw)]}
function label(id){return app.tracks.find(t=>t.id===id)?.nameZh}
function start(mode,course=app.sim.track.id){
 closePanel();app.input.clearAll();app.sound.unlock();
 season.mode=mode;season.reverse=mode==='reverse';
 app.switchCourse(course,true);
}
function award(s,p){
 const {mode}=season;
 const key=mode+'/'+s.courseId+(mode==='daily'?'/'+day:'');
 if(mode==='live')return;
 finishCareer(profile,s,p,mode==='career'?level:null);
 if(mode==='cup'){
   for(const r of s.racers)champ.scores[r.config.nameZh]=(champ.scores[r.config.nameZh]||0)+[0,12,9,7,5,3,1][r.rank];
   champ.order=Object.entries(champ.scores).sort((a,b)=>b[1]-a[1]);
   if(champ.round===champ.ids.length-1){
    const place=champ.order.findIndex(([n])=>n===p.config.nameZh)+1;
    profile.cups[champ.name]=Math.min(profile.cups[champ.name]||7,place);
    save('cup',null);
   }else save("cup",{...champ,round:champ.round+1});
 }
 if(mode==='time'&&run.frames.length>1 && run.time<=300){
   const times=profile.boards[s.courseId]||[];
   if(!times.length||run.time<times[0].time){
    if(!save('ghost/'+s.courseId,run))s.noStorage=true;
   }
   profile.boards[s.courseId]=[...times,{time:run.time,name:p.config.nameZh}].sort((a,b)=>a.time-b.time).slice(0,10);
 }
 if(mode!=='race'&&mode!=='cup'&&mode!=='knockout'){
   profile.best[key]=mode==='drift'?Math.max(s.points,profile.best[key]||0):Math.min(s.playerFinishTime,profile.best[key]||Infinity);
   s.personal=profile.best[key];
 }
 s.earned=p.out?0:solo()?1:Math.max(1,4-p.rank);
 profile.stars+=s.earned;
 if(!save('career',profile))s.noStorage=true;
}

export function begin(sim){
 const s=sim.state;
 lastScreen='';
 s.bonus=null;s.photo=null;s.tape=[];s.clipAt=0;season.playback=null;
 if(season.mode==='career'){
   const mission=objective(level);
   s.mission=mission;
   if(mission.type===3){
     const other=app.drivers[mission.rival].id;
     const r=s.racers.find(r=>r.id&&r.config.driverId===other)||s.racers[1];
     if(r.config.driverId!==other){
       const clone=buildRacerConfigs(other)[0];
       r.config={...r.config,driverId:other,nameZh:clone.nameZh,stats:clone.stats,primaryColor:clone.primaryColor,secondaryColor:clone.secondaryColor,accentColor:clone.accentColor};
     }
     r.id=1;r.config.id=1;s.racers=[s.racers[0],r];sim.updateRankings();
   }else if(mission.type!==4){s.racers.length=1;sim.updateRankings()}
 }else s.mission=null;
 Object.assign(s,{points:0,lapStart:0,splits:[],ghostPose:null,delta:null,personal:null,earned:0,noStorage:false,eliminate:12,segment:0,lastSector:0,lastResult:'',finishedRun:false});
 if(!['live','race','cup','reverse','double'].includes(season.mode)&&s.mission?.type!==4)s.itemBoxes=[];
 if(solo()){s.racers.length=1;sim.updateRankings()}
 ghost=season.mode==='time'?(friend?.course===s.courseId?friend:read('ghost/'+s.courseId,null)):null;
 run={frames:[sample(s.racers[0],0,0)],course:s.courseId,driver:s.driverId,proof:{inputs:[],tyre:settings.tyre,assist:settings.assist,recovery:settings.recovery,auto:false}};
}
export function stepClient(sim,dt,input){
 const s=sim.state;
 if(season.mode==='live'&&networkFrame(sim,input,dt))return;
 if(season.mode==='time'&&['countdown','playing'].includes(s.screen)){
   // Record the effective throttle so changing auto-acceleration during a pause is reproducible.
   const n=pack({...input,throttle:input.throttle||(s.screen==='playing'&&s.autoAccel&&!input.brake)}),list=run.proof.inputs,last=list.at(-1);
   if(last&&last[0]===n)last[1]++;else list.push([n,1]);
   sim.step(dt,unpack(n));
 }else sim.step(dt,input);
}
export function finishLap(sim,n){
 const s=sim.state;
 s.splits.push(s.raceTime-s.lapStart);s.lapStart=s.raceTime;
 if(n<3)sim.showToast('第 '+n+' 圈　'+clock(s.splits.at(-1)),1.7);
}
export function tickRace(sim,dt,pose,timeAt){
 const s=sim.state,p=s.racers[0],mode=season.mode;
 if(s.finishedRun)return;
 saveClip(s);
 const end=s.screen==='gameover';
 const progress=end?1:clamp(p.totalDist/(sim.track.length*3),0,.999);
 if(mode==='time'){
   const last=run.frames.at(-1),elapsed=end?p.finishTime:s.raceTime;
   if(end||s.raceTime-last[0]>=.145)run.frames.push(sample(p,elapsed,Math.max(last[1],progress)));
   if(ghost){
     s.ghostPose=pose(ghost,s.raceTime);s.delta=s.raceTime-timeAt(ghost,progress);
   }
   run.time=elapsed;
 }
 if(!end&&progress*9>=s.segment+1){
    const n=++s.segment,sector=(n-1)%3;
    const split=s.raceTime-(s.lastSector||0);s.lastSector=s.raceTime;
    const key="sector/"+mode+"/"+s.courseId+"/"+sector;
    const old=read(key,null);
    if(!old||split<old)save(key,split);
    if(mode==="time"||mode==="clean")sim.showToast("S"+(sector+1)+"  "+clock(split)+(old?"  "+(split>old?"+":"")+clock(split-old):""),1.4);
 }
 if(mode==='knockout'&&s.raceTime>=s.eliminate){
   const active=s.racers.filter(r=>!r.out).sort((a,b)=>b.rank-a.rank);
   const loser=active[0];loser.out=active.length;
   sim.showToast(loser.config.nameZh+' 出局');s.eliminate+=12;
   if(loser===p||active.length<=2){
     s.playerFinishTime=s.raceTime;s.screen='gameover';s.playerFinished=true;sim.sound.playFinish(p.rank);
   }
 }
 if(s.screen==='gameover'){
   s.finishedRun=true;award(s,p);
 }
}
function next(){
 if(season.mode==='career'){
   if(level%6!==5&&available(level+1,profile.log)){level++;start('career',app.tracks[objective(level).course].id)}
   else {app.game.goHome();menu('career')}
   return true;
 }
 if(season.mode==='cup'&&champ.round<champ.ids.length-1){champ.round++;start('cup',champ.ids[champ.round]);return true}
 if(['daily','live','cup','time','reverse'].includes(season.mode)){app.game.goHome();return true}
 return false;
}
const escapeText=v=>String(v).replace(/[&<>"']/g,ch=>'&#'+ch.charCodeAt(0)+';');
const button=(id,text,small='',active=false)=>`<button class="choice ${active?'selected':''}" data-go="${id}">${text}${small?'<small>'+small+'</small>':''}</button>`;
function panel(title,body){
 dialog.innerHTML='<header><h2>'+title+'</h2><button data-go="close" aria-label="關閉">✕</button></header>'+body;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
}
function closePanel(){dialog.close();}
const trackTips=['木橋近路 · 旗門靠左','流動貨櫃 · 連續彎','山道落差 · 早煞車','冰洞路滑 · 早回軚','滾動果實 · 泥地','中央跳台 · 空中特技','礦車橫越 · 多彎','積水區 · 外線避讓','蒸汽口 · 留意警戒','側風區 · 微調方向'];
function menu(id){
 const s=app.sim.state;
 season.preview=false;
 season.garage=id==='garage';
 if(id==='career')panel('汽水灣旅程',careerPage(profile.log,app.tracks,app.drivers,button,zone));
 if(id==='courses')panel('選擇賽道', '<div class="grid tracks">'+app.tracks.map((t,i)=>button('track/'+t.id,app.buildCourseThumbSvg(t.id)+t.numLabel+'　'+t.nameZh,trackTips[i]+(s.bestTimes[t.id]?' · '+clock(s.bestTimes[t.id]):''),t.id===s.courseId)).join('')+'</div>');
 if(id==='drivers')panel('選擇車手','<div class="grid">'+app.drivers.map(d=>button('driver/'+d.id,'<i style="background:'+d.primaryColor+'"></i>'+d.nameZh+'　'+d.traitIcon,d.traitZh+' · '+d.tradeoffZh,d.id===s.driverId)).join('')+'</div>');
 if(id==='modes'){
   const desc=['三圈 · 六車混戰','相同賽道 · 無道具','個人紀錄 · 鬼車','連續飄移儲分','每 12 秒淘汰末位','反向走線 · 新彎位','每日固定車手及賽道'];
   panel('選擇賽制','<div class="grid">'+Object.keys(modes).slice(0,7).map((m,i)=>button('play/'+m,modes[m],desc[i])).join('')+button('play/double','雙道具賽','可保留第二件道具')+button('lab','一彎挑戰','三段訓練 · 鬼車')+button('cups','大獎賽','四項盃賽')+button('online',pages?'好友鬼車':'好友對戰',pages?'本機排名 · 匯入及匯出':'排行榜 · 分享鬼車')+'</div>');
 }
 if(id==='cups'){
   const resume=read('cup',null);
   panel('大獎賽', '<p>名次積分　12 / 9 / 7 / 5 / 3 / 1　·　每站自動儲存</p><div class="grid">'+(resume?button('resume','繼續 '+resume.name,'第 '+(resume.round+1)+' 站',true):'')+cups.map(([name,...ids],i)=>button('cup/'+i,name+(profile.cups[name]?'　最佳 #'+profile.cups[name]:''),ids.map(k=>app.tracks[k].nameZh).join(' · '))).join('')+'</div>');
 }
 if(id==='garage'||id==='setup'){
   const garage=id==='garage';
   const opts=garage?[
     ['rim','輪圈','奶白|櫻紅|碳黑|金黃 ★4'],['wing','尾翼','原裝|加寬|雙層 ★5'],['camo','動態塗裝','關閉|彩虹 ★6|極光 ★10'],['decals','貼紙','無|閃電|星章 ★3'],['outfit','賽車服','原裝|珊瑚紅|薄荷綠 ★5'],
     ['body','車型','經典瓶蓋|飛翼跑車|汽泡船 ★4'],['paint','車身','原色|蜜桃|冰川|提子 ★3|金盃 ★8'],
     ['trim','車花','原裝|青檸|櫻花 ★3'],['tyre','輪胎','平衡|抓地 −極速|極速 −抓地'],
     ['helmet','頭盔','原裝|蜜桃|金色 ★5'],['trail','汽泡尾流','原裝|粉紅|薄荷 ★4'],
     ['engine','引擎聲','原裝|低沉|高音'],['pose','終點動作','搖擺|歡呼 ★2']
   ]:[
     ['keys','鍵盤配置','空格飄移 · E 道具|E 飄移 · 空格道具'],['pad','手掣肩鍵','RB 飄移 · LB 道具|LB 飄移 · RB 道具'],
     ['assist','駕駛輔助','新手|標準|專業'],['difficulty','對手','休閒|標準|高手'],
     ['cornerGuide','3D 彎位引導 · Corner guide','關閉 · Off|顯示 · On'],
     ['travel','滑動滿軚距離','35 px|45 px|60 px',[35,45,60]],
     ['recovery','回軚速度','柔和|標準|快速',[.72,1,1.36]],
     ['left','左右手','正常|對調',[false,true]],['size','按鈕大小','小|中|大',[.85,1,1.12]],
     ['controlsX','左右內移','0|12|24',[0,12,24]],['controlsY','按鈕升高','0|16|32',[0,16,32]],
     ['vibrate','震動','關閉|輕|正常',[0,.5,1]],['detail','畫質','自動|省電|標準|精細|極高'],['fps','幀率上限','30|60|90|120',[30,60,90,120]],['controller','轉向方式','滑動或按鈕|方向盤|傾斜感應'],['hud','儀錶','精簡|完整'],['plates','對手名次','隱藏|顯示']
   ];
   panel(garage?'車房　★ '+profile.stars:'操控與畫面','<p>'+(garage?'完成比賽儲星，前三名額外獲獎。':'方向鍵 / WASD　Esc 暫停。Q 快閃、R 護盾、F 爆汽。跳起後再按飄移做花式。')+'</p><div class="grid">'+opts.map(([key,title,values,v])=>'<label>'+title+'<select data-pref="'+key+'">'+values.split('|').map((title,j)=>{
     const val=v?v[j]:j,lock=Number(title.split('★')[1])>profile.stars;
     return '<option value="'+val+'" '+(settings[key]===val?'selected ':'')+(lock?'disabled':'')+'>'+title+'</option>';
   }).join('')+'</select></label>').join('')+'</div>');
 }
 if(id==='garage'){
   dialog.classList.add('garage16');
   const spin=document.createElement('input');spin.type='range';spin.min=-180;spin.max=180;spin.value=0;spin.setAttribute('aria-label','旋轉車輛');
   spin.oninput=()=>season.spin=Number(spin.value)*Math.PI/180;
   dialog.querySelector('header').after(spin);
 }
 if(id==='online')online();
}
function pref(){
 const hints=document.querySelectorAll("#key-hints .keycap");hints[3].textContent=(settings.keys?"E":"⎵")+" 飄移";hints[4].textContent=(settings.keys?"⎵":"E")+" 道具";
 const e=document.documentElement;
 for(const [k,v] of Object.entries({size:settings.size,x:settings.controlsX+'px',y:settings.controlsY+'px'}))e.style.setProperty('--'+k,v);
 $('#touch-controls').classList.toggle('lefty',settings.left);
}
function action(key){
 const [id,arg]=key.split('/');
 app.sound.unlock();app.sound.playClick();
 if(id==='zone'){zone=+arg;save('zone',zone);return menu('career')}
 if(id==='stage'&&available(+arg,profile.log)){
   level=+arg;
   return start('career',app.tracks[objective(level).course].id)
 }
 if(id==='replay')return openReplay(app.sim.state);
 if(id==='photo'){
   const s=app.sim.state;
   panel('終點相 · '+label(s.courseId)+'　'+clock(s.playerFinishTime),'<img id="finish-photo" alt="衝線時嘅賽車畫面"><a id="download-photo" download="Soda-Bay.jpg">儲存相片 ↓</a>');
   $('#finish-photo').src=$('#download-photo').href=s.photo;return;
 }
 if(id==='cycle'&&net?.watch){net.focus=(net.focus+1)%net.karts.length;return}
 if(id==='retire')return app.game.goHome();
 if(id==='close')return closePanel();
 if(id==='track'||id==='driver'){
   closePanel();
   if(id==='track'){app.switchCourse(arg);season.preview=true}else{app.switchDriver(arg);season.preview=false}
   return;
 }
 if(id==='lab'){closePanel();app.ui.setChooser(true);return}
 if(id==='play'){
   friend=null;
   if(arg==='daily'){
     day=Math.floor(Date.now()/86400000);
     app.switchDriver(app.drivers[day%6].id);start(arg,app.tracks[day%10].id);
   }else start(arg);
   return;
 }
 if(id==='cup'||id==='resume'){
   if(id==='cup'){
     const [name,...indices]=cups[arg];
     champ={name,ids:indices.map(k=>app.tracks[k].id),scores:{},round:0,driver:app.sim.state.driverId};
     save('cup',champ);
   }else{champ=read('cup');app.switchDriver(champ.driver)}
   start('cup',champ.ids[champ.round]);return;
 }
 if(['watch','startroom','reconnect','join','create','upload','ghost','export','import'].includes(id))return connect(id,arg);
 menu(id);
}
async function api(route,body){
 const r=await fetch('/api/'+route,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(4500)});
 if(!r.ok||!r.headers.get('content-type')?.includes('json'))throw Object.assign(Error('未能連線'),{status:r.status});
 return r.json();
}
async function online(){
 const course=app.sim.track.id,best=read('ghost/'+course,null);
 const times=profile.boards[course]||[];
 panel('好友對戰 · '+label(course),`<p>本機三圈計時榜　${times.slice(0,3).map(x=>x.name+' '+clock(x.time)).join('　')||'尚未有紀錄'}</p>
 <div class="grid">${button('play/time','計時挑戰','儲存最快鬼車')}${best?button('export','下載鬼車',clock(best.time)):''}${button('import','匯入好友鬼車','選擇 JSON 檔案')}</div>
 <input hidden id="file" type="file" accept=".json"><div id="server">正在連接賽事伺服器…</div>`);
 $('#file').onchange=async e=>{
   try{
     const f=e.target.files[0];if(!f||f.size>460000)throw Error();
     raceGhost(JSON.parse(await f.text()));
   }catch{$('#server').textContent='鬼車檔案格式不符'}
 };
 const box=$('#server');
 if(pages){
   box.textContent='網頁版可以下載同匯入好友鬼車。多人即時競速同共享排行榜要用 GitHub 專案附帶嘅賽事伺服器。';
   return;
 }
 try{
   const [board,league]=await Promise.all([api('board',{course}),api('league',{})]);
   box.innerHTML=`<h3>2–6 人即時競速</h3><p>同場碰撞 · 房主選擇規則 · 斷線可重連。完成比賽會記錄暱稱及季度積分。</p>
   ${getRoom()?button('reconnect','重新連線'):''}
   <label>房主規則<select id="rule"><option value="race">道具賽</option><option value="clean">純技術賽</option><option value="double">雙道具</option></select></label>
   <div class="grid"><label>暱稱<input id="nick" maxlength="12" value="Racer"></label><label>房號<input id="code" placeholder="8 位房號" maxlength="8"></label>
   ${button('create','開房')}${button('join','加入房間')}${button('watch','觀戰')}</div><p id="notice" role="status"></p>
   <h3>賽季 ${league.season}</h3><p>${league.list.map(x=>escapeText(x.name)+' '+x.pts).join(' · ')||'等待首場賽果'}</p><h3>計時榜 · 伺服器重播驗證</h3><p>上傳會發送駕駛輸入作驗證，公開暱稱、時間及鬼車路線。</p><div class="grid">${best?button('upload','上傳最佳鬼車','分享至此伺服器'):''}
   ${board.map((x,j)=>button('ghost/'+x.id,'#'+(j+1)+' '+escapeText(x.name),clock(x.time)+' · 挑戰')).join('')}</div>`;
 }catch{box.textContent='此版本未連接賽事伺服器。仍可用檔案分享鬼車。'}
}
function raceGhost(g){
 let t=-1,d=0;
 if(!app.tracks.some(x=>x.id===g.course)||!(g.time>=20&&g.time<=300)||!Array.isArray(g.frames)||g.frames.length<2||g.frames.length>2400)throw Error();
 for(const f of g.frames){
   if(!Array.isArray(f)||f.length!==6||!f.every(n=>Number.isFinite(n)&&Math.abs(n)<10000)||f[0]<=t||f[1]<d||f[1]>1)throw Error();
   t=f[0];d=f[1];
 }
 if(d!==1||t!==g.time||g.frames[0][0]!==0)throw Error();
 friend=g;start('time',g.course);
}
// Room tickets stay in the current tab. Only controls leave the client.
const ticket='soda16-session';
let latest=100, queued=0;
const getRoom=()=>{try{return JSON.parse(sessionStorage.getItem(ticket))}catch{return null}};
function persistRoom(data){try{sessionStorage.setItem(ticket,JSON.stringify(data))}catch{}}
export function networkFrame(sim,input,dt){
 if(!net?.launched || season.mode!=='live')return false;
 const s=sim.state;
 const gas=input.throttle||(s.screen==='playing'&&s.autoAccel&&!input.brake);
 latest=pack({...input,throttle:gas});
 if(latest&24576)queued=(queued&2048)|(latest&24576);
 queued|=latest&2048;
 const k=1-Math.exp(-21*dt);
 for(const r of s.racers){
   if(!r.target)continue;
   for(const key of ['x','y','z']){
     r.prevPos[key]=r.pos[key];
     r.pos[key]+=(r.target.pos[key]-r.pos[key])*k;
   }
   r.prevYaw=r.yaw;r.yaw+=Math.atan2(Math.sin(r.target.yaw-r.yaw),Math.cos(r.target.yaw-r.yaw))*k;
   r.prevS=r.s;r.prevLateral=r.lateral;r.prevRoll=r.roll;r.prevPitch=r.pitch;r.prevBodyPitch=r.bodyPitch;
 }
 const p=s.racers[0];sim.sound.updateEngine(p.speed/42,p.drifting,s.screen==='playing',p.speed/45,p.surface,dt);
 return true;
}
function receive(data,reply){
 const packet=reply.state;
 if(!packet)return;
 if(!data.launched){
   data.launched=true;start('live',data.course);
   const s=app.sim.state;
   data.karts=reply.players.map((p,i)=>{
     const kart=s.racers[i];
     kart.config={...buildRacerConfigs(p.driver)[0],id:i,isPlayer:i===reply.slot,nameZh:p.nick};
     return kart;
   });
   latest=100;queued=0;
   data.focus=Math.max(0,reply.slot);
   s.racers=data.karts.slice();if(!packet.boxes)s.itemBoxes=[];
 }
 const s=app.sim.state,old=data.karts[data.focus],fresh=packet.racers[data.focus];
 if(old.target){
   const sound=app.sound;
   if(s.countdownStage!==Math.max(0,Math.ceil(packet.count-.2)))sound.playCountdown(packet.count===0);
   if(fresh.finished&&!old.finished)sound.playFinish(fresh.rank);
   if(fresh.lap>old.lap)sound.playLap();
   if(fresh.boostTimer>old.boostTimer+.1)sound.playBoost();
   if(fresh.shieldTimer>old.shieldTimer)sound.playShieldOn();
   if(fresh.spinoutTimer>old.spinoutTimer)sound.playSpinout();
   if(fresh.itemRouletteTimer>old.itemRouletteTimer)sound.playPickup();
   if(driftTier(fresh.driftCharge)>driftTier(old.driftCharge))sound.playDriftCharge(driftTier(fresh.driftCharge));
 }
 s.time=packet.time;s.raceTime=packet.raceTime;
 s.countdownTimer=packet.count;s.countdownStage=Math.max(0,Math.ceil(packet.count-.2));
 s.screen=packet.ended?'gameover':packet.count>0?'countdown':'playing';
 s.traps=packet.traps;s.speedGates=packet.gates;s.pulseRings=packet.pulses;
 s.itemBoxes.forEach((box,j)=>box.active=packet.boxes[j]==='1');
 packet.racers.forEach((target,i)=>{
   const r=data.karts[i],{pos,yaw,...fields}=target;
   if(!r.target||Math.hypot(r.pos.x-pos.x,r.pos.z-pos.z)>12){
     r.pos={...pos};r.prevPos={...pos};r.yaw=r.prevYaw=yaw;
   }
   Object.assign(r,fields);r.target=target;
 });
 const p=data.karts[data.focus];s.racers=[p,...data.karts.filter(r=>r!==p)];
 s.playerRank=p.rank;s.playerLap=p.lap;s.playerFinished=p.finished;
 s.playerFinishTime=p.finishTime||packet.raceTime;
 if(packet.ended)persistRoom(null);
}
function disconnect(leave=true){
 clearTimeout(timer);
 if(net&&leave)api('leave',{key:net.key,room:net.room}).catch(()=>{});
 net=null;persistRoom(null);
}
async function connect(id,arg){
 const course=app.sim.track.id,name=$('#nick')?.value,room=$('#code')?.value.trim().toUpperCase(),notice=$('#notice');
 if(id==='import')return $('#file').click();
 const best=read('ghost/'+course,null);
 if(id==='export'){
  const a=document.createElement('a');a.download='v16-'+course+'.json';
  a.href=URL.createObjectURL(new Blob([JSON.stringify(best)],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);return;
 }
 try{
  if(id==='ghost'){const g=await api(id,{id:arg});if(dialog.open&&notice?.isConnected)raceGhost(g);return}
  if(id==='upload'){
   notice.textContent='伺服器重播驗證中…';
   const result=await api(id,{course,name,driver:best.driver,proof:best.proof});
   if(dialog.open&&notice.isConnected){await online();if($('#notice'))$('#notice').textContent='已驗證 · '+clock(result.time)}return;
  }
  if(id==='startroom'){if(net)await api('start',{key:net.key,room:net.room});return}
  if(net)return;
  let player=read('player','');
  if(!player){player=Array.from(crypto.getRandomValues(new Uint8Array(12)),v=>v.toString(16).padStart(2,'0')).join('');save('player',player)}
  const data=id==='reconnect'?getRoom():await api(id==='watch'?'join':id,{course,name,room,player,driver:app.sim.state.driverId,rule:$('#rule').value,watch:id==='watch'});
  if(!data||!notice.isConnected||!dialog.open||net)return;
  persistRoom(data);net=data;
  $('#server').innerHTML='<h3>房號 '+escapeText(data.room)+'</h3><p id="roster"></p><div id="room-action"></div>';
  async function poll(){
    if(net!==data)return;
    const keys=(latest&8191)|queued;queued=0;
    try{
     const r=await api('state',{room:data.room,key:data.key,keys});
     if(net!==data)return;
     data.offline=false;data.roster=r.players;
     if(!r.started){
       $('#roster').textContent=label(data.course)+' · '+modes[data.rule]+'　'+r.players.length+'/6　'+r.players.map(p=>p.nick+(p.away?' (離線)':'')).join(' ／ ');
       const html=r.host&&r.players.length>1?button('startroom','開始比賽'):'等候其他車手或房主開始';
       if($('#room-action').innerHTML!==html)$('#room-action').innerHTML=html;
     }else{
       receive(data,r);
       if(r.state.ended)return;
     }
    }catch(err){
      data.offline=true;if(err.status===404){disconnect(false);app.game.goHome();panel('賽事結束','房間已關閉或過期。');return}
      if(!data.launched&&$('#roster'))$('#roster').textContent='正在重連…';
    }
    if(net===data)timer=setTimeout(poll,data.launched?48:480);
  }
  poll();
 }catch{if(notice)notice.textContent=id==='upload'?'未能核實紀錄，請重新完成計時賽。':'房號錯誤、比賽已開始或服務未能連線。'}
}
function mapDraw(sim){
 const s=sim.state,ctx=$('#map11').getContext('2d'),t=sim.track;
 if(!t.mini){
  const pts=t.samples.filter((_,j)=>j%5===0).map(x=>x.pos),xs=pts.map(p=>p.x),zs=pts.map(p=>p.z);
  const minX=Math.min(...xs),maxX=Math.max(...xs),minZ=Math.min(...zs),maxZ=Math.max(...zs);
  const scale=Math.min(214/(maxX-minX),140/(maxZ-minZ));
  const xy=p=>[120+(p.x-(maxX+minX)/2)*scale,85+(p.z-(maxZ+minZ)/2)*scale];
  t.mini={xy,path:pts.map(xy)};
 }
 const {xy,path}=t.mini;
 ctx.clearRect(0,0,240,170);ctx.beginPath();for(const p of path)ctx.lineTo(...p);ctx.closePath();
 ctx.lineJoin='round';ctx.strokeStyle='#14284b';ctx.lineWidth=16;ctx.stroke();ctx.lineWidth=8;ctx.strokeStyle='#fff';ctx.stroke();
 function dot(p,color,r){ctx.beginPath();ctx.arc(...xy(p),r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();ctx.strokeStyle='#14284b';ctx.lineWidth=3;ctx.stroke()}
 for(const cut of t.links){
   ctx.beginPath();for(const v of cut.samples)ctx.lineTo(...xy(v.pos));
   ctx.strokeStyle="#49efc0";ctx.lineWidth=5;ctx.stroke();
 }
 for(const b of s.itemBoxes)if(b.active)dot(b.pos,'#ffdd45',3);
 for(const b of s.traps)dot(b.pos,'#ff355d',5);
 for(const b of t.hazards.list)dot(t.at(b.s,b.lane(s.raceTime,s.fixedEvents?1:s.playerLap)),'#ff678f',4);
 dot(t.samples[0].pos,'#fcd653',7);
 if(s.ghostPose)dot(s.ghostPose,'#8af',10);
 for(const r of [...s.racers].reverse())if(!r.out)dot(r.pos,r.id?'#ff856c':'#47ffe9',r.id?7:12);
}
export function install(args){
 app=args;
 season.prepare=()=>{season.mode='race';season.reverse=false;season.preview=false};
 season.home=()=>{if(net)disconnect();season.playback=null;season.garage=false;friend=null;season.prepare();app.sim.state.ghostPose=null;lastScreen=''};
 season.next=next;
 const title=$('#title-overlay');
 title.insertAdjacentHTML('beforeend',`<nav class="hub">
 <div class="pick">${button('drivers','車手')}${button('courses','賽道')}</div>
 <div class="go"></div>
 <div class="tools">${button('career','生涯')}${button('modes','賽制')}${button('cups','大獎賽')}${button('garage','車房')}${button('online','好友')}${button('setup','操控')}</div>
 </nav>`);
 $('.go').append($('#btn-start'));
 const back='<a class="bay-back" href="../">← 遊樂場</a>';
 title.insertAdjacentHTML('beforeend',back);
 $('#btn-resume').parentElement.insertAdjacentHTML('afterend',back);
 function showDrivingTip(){
   if(read('drivingTip',false))return;
   const tip=document.createElement('div');
   tip.className='driving-tip';
   tip.setAttribute('role','status');
   tip.textContent='自動加速 '+$('#btn-autoaccel-title').textContent+' · 手機轉向 '+$('#btn-steer-title').textContent+'　暫停可更改';
   $('#hud-overlay').append(tip);
   save('drivingTip',true);
   setTimeout(()=>tip.remove(),4800);
 }
 season.showDrivingTip=showDrivingTip;
 document.body.insertAdjacentHTML('beforeend','<dialog id="bay-menu"></dialog>');
 dialog=$('#bay-menu');
 dialog.addEventListener('close',()=>{
  dialog.classList.remove('garage16');season.garage=false;
  if(net&&!net.launched)disconnect();
 });
 dialog.addEventListener('keydown',e=>e.stopPropagation());
 dialog.onchange=e=>{
  const k=e.target.dataset.pref;
  if(k){settings[k]=JSON.parse(e.target.value);pref();preferences(k).then(()=>save('controls',settings))}
 };
 document.addEventListener('click',e=>{
  const a=e.target.closest('[data-go]');if(a)action(a.dataset.go);
 });
 $('#hud-overlay').insertAdjacentHTML('beforeend','<button id="leave11" hidden data-go="retire">退出</button><canvas id="map11" width="240" height="170"></canvas><div id="info11"></div><p id="soda-corner-guide-key" hidden><b class="brake-key">═</b> 煞車 <b class="turn-key">▸</b> 彎線</p><div id="rush"></div>');
 $('#finish-overlay .finish-time-row').insertAdjacentHTML('afterend','<div id="summary"></div>');
 initPilot(app);pref();preferences();
}
let drawAt=0;
export function updateRace(sim){
 const s=sim.state,p=s.racers[0],mode=season.mode,changed=lastScreen!==s.screen;
 lastScreen=s.screen;
 showInstruments(sim,season.mode,net,changed);
 const guideKey=$('#soda-corner-guide-key');
 const showGuideKey=Boolean(isCornerGuideVisible(settings.cornerGuide,season,s,s.rendererMode==='webgl')&&s.raceTime<5);
 if(guideKey.hidden===showGuideKey)guideKey.hidden=!showGuideKey;
 if(s.screen==='title'){
  const key=s.driverId+s.courseId+profile.stars;
  if($('.hub').dataset.key!==key){
   $('.hub').dataset.key=key;
   $('.pick [data-go=drivers]').textContent='車手　'+p.config.nameZh+' ›';
   $('.pick [data-go=courses]').textContent=label(s.courseId)+' ›';
  }
  return;
 }
 if(changed){
  document.body.classList.toggle('solo',s.racers.length===1);
  document.body.classList.toggle('noitem',!s.itemBoxes.length);
  $('#btn-pause').style.visibility=mode==='live'?'hidden':'';
  $('#leave11').hidden=mode!=='live';
  $('#btn-finish-replay').style.display=['cup','live'].includes(mode)?'none':'';
  $('#btn-finish-next .action-text').textContent=mode==='career'?'繼續旅程':mode==='cup'&&champ.round<champ.ids.length-1?'下一站':['cup','daily','time','live','reverse'].includes(mode)?'主頁':'下一關';
  $('#summary').textContent='';
 }
 if(s.screen==='gameover'){
  if(s.challenge)return;
  if(changed){
   $('#summary').textContent=(s.splits.length?'最佳圈 '+clock(Math.min(...s.splits))+'　':'')+(s.noStorage?'儲存空間不足':'★ +'+s.earned);
   if(mode!=='race')$('#finish-best').classList.add('hidden');
   if(mode==='cup')$('#summary').textContent=champ.name+' '+(champ.round+1)+'/'+champ.ids.length+'　'+champ.order.map(([n,v])=>n+v).join(' · ');
   if(solo())$('#finish-rank').textContent=mode==='drift'?Math.round(s.points)+' 分':modes[mode];
   if(s.personal)$('#summary').textContent+='　最佳 '+(mode==='drift'?Math.round(s.personal)+' 分':clock(s.personal));
   if(mode==='career'&&s.racers.length===1)$('#finish-rank').textContent=s.mission.title;
   if(mode==='knockout')$('#finish-rank').textContent=p.out?'第 '+p.out+' 名':'最後勝者';
  }
  if(changed&&mode!=='live')review(s,p);
  if(mode==='live'&&net){
    $('#finish-rank').textContent=p.finished?'第 '+p.rank+' 名':'未完成';
    $('#summary').textContent=s.racers.slice().sort((a,b)=>a.rank-b.rank).map(r=>r.config.nameZh+' '+(r.finished?clock(r.finishTime):'—')).join(' · ');
  }
  return;
 }
 if(s.screen==='paused')return;
 if(changed&&s.screen==='playing'&&mode!=='live')season.showDrivingTip();
 if(changed||s.time>=drawAt){mapDraw(sim);drawAt=s.time+.075}
 const text=[];
 if(mode==='live'&&net){
   text.push(net.offline?'重連中…':p.finished?'已衝線 · 等候賽果':(net.watch?'觀戰 '+p.config.nameZh+' · ':'')+p.rank+'/'+s.racers.length);
 }
 if(mode==='career'&&s.raceTime<5)text.push(s.mission.title+' · '+s.mission.tasks[0][0]);
 if(mode==='cup')text.push(champ.name+' '+(champ.round+1)+'/'+champ.ids.length);
 if(mode==='knockout')text.push(Math.ceil(s.eliminate-s.raceTime)+'s 淘汰');
 if(mode==='drift')text.push(Math.round(s.points)+' 分');
 if(s.delta!=null)text.push('鬼車 '+(s.delta>0?'+':'')+clock(s.delta));
 if(s.courseId==='windmill_causeway'&&p.s/sim.track.length>.3&&p.s/sim.track.length<.72)text.push(Math.sin(p.s*.05)>0?'側風 →':'← 側風');
 const dock=sim.track.nextLink(p.s);
 if(dock&&!s.challenge&&dock.sStart>p.s&&dock.sStart-p.s<66)text.push(dock.lane<0?'← 捷徑':'捷徑 →');
 if(!text.length&&p.rank>1&&!s.challenge&&s.raceTime>4){
   const ahead=s.racers.find(r=>r.rank===p.rank-1);
   if(ahead)text.push(ahead.totalDist-p.totalDist<1?'並排競速':'前車 '+Math.round(ahead.totalDist-p.totalDist)+' m');
 }
 if(p.air)text.push(p.trick?'花式！':'再按飄移');
 else if(p.drifting)text.push(['蓄力','POP','SUPER','彩虹'][p.driftCharge>=.995?3:p.driftCharge>=.61?2:p.driftCharge>=.28?1:0]);
 if(s.pulseRings.some(x=>x.phase==='telegraph'&&x.ownerId!==p.id&&Math.hypot(x.pos.x-p.pos.x,x.pos.z-p.pos.z)<15))text.push('震波將至！');
 if(s.traps.some(x=>{const d=(x.s-p.s+sim.track.length)%sim.track.length;return d<26&&Math.abs(x.lateral-p.lateral)<3}))text.push('前方陷阱');
 if(!text.length&&!s.challenge&&s.raceTime<4)text.push(modes[mode]+' · '+trackTips[sim.track.meta.index-1]);
 $('#info11').classList.toggle('race-gap',text.some(label=>label.startsWith('前車')||label==='並排競速'));
 $('#info11').textContent=text.join('　');
 $('#rush').style.opacity=Math.min(.5,Math.max(0,(p.speed-35)*.019+s.fovKick*.28));
}
