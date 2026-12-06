import {config} from './config.mjs';
import {connect,rpc,el,stamp} from './client.mjs';
const q=id=>document.getElementById(id);
const note=s=>{q('message').textContent=s;};
let client,factor,before=null,busy=false,captcha='',widget;
function clear(){
 for(const k of ['dashboard','mfa','logout']) q(k).hidden=true;
 for(const k of ['stats','daily','queue','enroll']) q(k).replaceChildren();
 q('password').value='';q('code').value='';
 before=null;factor=undefined;
}
async function logout(message='已登出。'){
 clear();q('signin').hidden=false;
 try{await client.auth.signOut({scope:'local'});}catch{}
 note(message);
}
function paragraph(title,content){
 const item=el('article');item.append(el('strong',title),el('p',content));return item;
}
function dates(row){
 const item=paragraph(row.day,`投票 ${row.votes} · 留言 ${row.comments}`);
 const p=el('progress');p.value=Number(row.votes)+Number(row.comments);p.max=Math.max(p.value,12);p.setAttribute('aria-label','互動數');item.append(p);return item;
}
async function load(append=false){
 const data=await rpc(client,'arcade_admin',{p_status:q('filter').value,p_before:append?before:null});
 q('dashboard').hidden=false;
 q('stats').replaceChildren(...data.stats.map(x=>{
   const sum=Number(x.likes)+Number(x.dislikes);
   return paragraph(x.title,`👍 ${x.likes} · 👎 ${x.dislikes} · 正評 ${sum?Math.round(x.likes/sum*100)+'%':'未有'} · 待審 ${x.pending}`);
 }));
 q('daily').replaceChildren(...data.daily.map(dates));
 if(!append) q('queue').replaceChildren();
 for(const row of data.comments){
  const item=paragraph(`${data.stats.find(x=>x.game===row.game)?.title||row.game} · ${row.nickname}`,row.body);
  item.append(el('small',[stamp(row.created_at),row.reason].filter(Boolean).join(' · ')));
  const next=row.status==='published'?'hidden':'published';
  const button=el('button',next==='hidden'?'隱藏':'批准公開');
  button.addEventListener('click',()=>run(async()=>{await rpc(client,'arcade_moderate',{p_id:row.id,p_status:next});await load();}));
  item.append(button);
  if(row.status==='pending'){
   const hide=el('button','隱藏');
   hide.addEventListener('click',()=>run(async()=>{await rpc(client,'arcade_moderate',{p_id:row.id,p_status:'hidden'});await load();}));
   item.append(hide);
  }
  q('queue').append(item);
 }
 if(!append&&!data.comments.length) q('queue').append(el('p','未有留言。'));
 before=data.comments.at(-1)?.id??null;q('more').hidden=data.comments.length<50;
 note('');
}
async function run(action){
 if(busy)return;busy=true;
 try{await action();}catch(e){
   if(e?.code==='42501'||e?.status===403||e?.status===401) await logout('冇管理權限，或者登入已過期。');
   else note('未能完成，請檢查輸入再試。');
 }finally{busy=false;}
}
q('login').addEventListener('submit',event=>{
 event.preventDefault();
 void run(async()=>{
   if(config.captchaSiteKey && !captcha){note('請先完成驗證。');return;}
   const email=q('email').value.trim(),password=q('password').value;q('password').value='';
   const res=await client.auth.signInWithPassword({email,password,options:{captchaToken:captcha||undefined}});
   captcha=''; if(widget!==undefined) window.turnstile.reset(widget);
   if(res.error){note('登入唔成功。');return;}
   if(!await rpc(client,'arcade_is_owner',{})){await logout('冇管理權限。');return;}
   q('signin').hidden=true;q('logout').hidden=false;
   const listed=await client.auth.mfa.listFactors();if(listed.error)throw listed.error;
   factor=listed.data.totp[0]?.id;
   if(!factor){
    for(const f of listed.data.all.filter(x=>x.factor_type==='totp'&&x.status==='unverified')){
     const removed=await client.auth.mfa.unenroll({factorId:f.id});if(removed.error)throw removed.error;
    }
    const e=await client.auth.mfa.enroll({factorType:'totp',friendlyName:'3D Playground'});
    if(e.error)throw e.error;
    factor=e.data.id;
    q('enroll').append(el('p','首次登入：用驗證器 App 掃描二維碼，再輸入 6 位數字。'));
    const img=el('img');img.alt='驗證器設定二維碼';img.width=200;img.height=200;
    if(e.data.totp.qr_code.startsWith('data:image/svg+xml;')){img.src=e.data.totp.qr_code;q('enroll').append(img);}
    q('enroll').append(el('p','手動設定碼：'+e.data.totp.secret));
   }
   q('mfa').hidden=false;note('請輸入驗證器代碼。');q('code').focus();
 });
});
q('verify').addEventListener('submit',event=>{
 event.preventDefault();
 void run(async()=>{
  const code=q('code').value;q('code').value='';
  const res=await client.auth.mfa.challengeAndVerify({factorId:factor,code});
  if(res.error){note('驗證唔成功，請試新代碼。');return;}
  q('mfa').hidden=true;q('enroll').replaceChildren();await load();
 });
});
q('logout').addEventListener('click',()=>void run(()=>logout()));
q('filter').addEventListener('change',()=>void run(()=>load()));
q('more').addEventListener('click',()=>void run(()=>load(true)));
try{client=await connect();if(client){q('signin').hidden=false;note('');
 if(config.captchaSiteKey){const script=el('script');script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
 script.onerror=()=>note('防洗版驗證暫時未能載入，請重新整理。');
 script.onload=()=>{widget=window.turnstile.render(q('admin-captcha'),{sitekey:config.captchaSiteKey,callback:value=>{captcha=value;},'expired-callback':()=>{captcha='';}});};
 document.head.append(script);}
}else note('管理頁未連接資料庫。');}
catch{note('管理頁暫時未能載入。');}
