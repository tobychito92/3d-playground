import {config} from './config.mjs';
import {games} from './catalog.mjs?v=scrap-v6';
import {connect,rpc,el,stamp} from './client.mjs';
const q=id=>document.getElementById(id);
const id=new URLSearchParams(location.search).get('game');
const enabled=Object.hasOwn(games,id);
let client,widget,token='',browserId,current=0,busy=false;
const message=s=>{q('status').textContent=s;};
function enable(on){for(const key of ['like','dislike','fields']) q(key).disabled=!on;}
if(enabled){q('title').textContent=games[id][0];q('play').href=games[id][1];}
function cookieId(){
  const key='arcade-feedback-browser-v1';
  let value=localStorage.getItem(key);
  if(!value || !/^[\da-f-]{36}$/i.test(value)){value=crypto.randomUUID();localStorage.setItem(key,value);}
  return value;
}
async function refresh(){
  const state=await rpc(client,'arcade_feedback',{p_game:id});
  if(!state) throw Error('Unavailable');
  q('like').textContent='👍 喜歡 '+state.likes;
  q('dislike').textContent='👎 唔喜歡 '+state.dislikes;
  q('like').setAttribute('aria-pressed',String(current===1));
  q('dislike').setAttribute('aria-pressed',String(current===-1));
  const out=q('comments'); out.replaceChildren();
  q('empty').textContent=state.comments.length?'':'暫時未有留言。';
  for(const entry of state.comments){
    const row=el('article');row.append(el('strong',entry.nickname),el('small',stamp(entry.created_at)),el('p',entry.body));out.append(row);
  }
}
async function auth(){
  const {data}=await client.auth.getSession();
  if(data.session) return true;
  if(config.captchaSiteKey && !token){message('請先完成下方驗證，再試一次。');return false;}
  const result=await client.auth.signInAnonymously({options:{captchaToken:token||undefined}});
  token=''; if(widget!==undefined) window.turnstile.reset(widget);
  if(result.error) throw result.error;
  return true;
}
async function act(action){
  if(busy) return;
  busy=true; enable(false);
  try{if(await auth()) await action();}
  catch {message('暫時提交唔到，請遲啲再試。');}
  finally{busy=false;enable(true);}
}
for(const [button,vote] of [['like',1],['dislike',-1]])q(button).addEventListener('click',()=>act(async()=>{
  const next=current===vote?0:vote;
  await rpc(client,'arcade_vote',{p_game:id,p_vote:next,p_browser:browserId});
  current=next;localStorage.setItem('arcade-feedback-vote-'+id,String(next));
  message(next?'已記錄，可隨時改票。':'已取消投票。');await refresh();
}));
q('post').addEventListener('submit',event=>{
  event.preventDefault();
  const p_nickname=q('nickname').value.trim(),p_body=q('body').value.trim();
  if(!p_nickname||!p_body){message('請填暱稱同留言。');return;}
  void act(async()=>{
    const result=await rpc(client,'arcade_comment',{p_game:id,p_nickname,p_body});
    if(result==='published'||result==='pending')q('body').value='';
    message({published:'留言已出。',pending:'已提交，待管理員審批。',blocked:'未能提交，請避免重複內容或多條連結。',rate_limited:'留言太密，請遲啲再試。'}[result]||'暫時提交唔到。');
    if(result==='published')await refresh();
  });
});
async function init(){
 if(!enabled){message('搵唔到呢隻遊戲。');return;}
 try{
  client=await connect(); if(!client){message('回饋功能未啟用，遊戲可以照玩。');return;}
  browserId=cookieId();current=Number(localStorage.getItem('arcade-feedback-vote-'+id)||0);
  await refresh();
  if(!config.captchaSiteKey){message('暫時只可以睇回饋，未開放提交。');return;}
  message('');enable(true);
  if(config.captchaSiteKey){
   const script=el('script');script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
   script.onerror=()=>{message('防洗版驗證暫時未能載入，請重新整理。');};
   script.onload=()=>{widget=window.turnstile.render(q('captcha'),{
     sitekey:config.captchaSiteKey,callback:value=>{token=value;},'expired-callback':()=>{token='';}
   });};document.head.append(script);
  }
 }catch{message('回饋暫時未能載入，遊戲可以照玩。');}
}
void init();
