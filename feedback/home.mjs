import {homeText,gameCopy,homeGameLabel,homeDate,languageEvent} from '../shared/home-language.mjs?v=public-1';
import {config} from './config.mjs';
import {games} from './catalog.mjs?v=4';
import {connect,rpc,el} from './client.mjs';

const qas=[...document.querySelectorAll('.game-tile')];
const browserKey='arcade-feedback-browser-v1';
const states=[];
function setNote(view,key){view.noteKey=key;view.note.textContent=homeText(key);}
let client,browserId,proof='',challengeLoader,widget,authJob=null;
const challenge=el('div');
function node(tag,label,css){
 const e=el(tag,label);if(css)e.className=css;return e;
}
function read(key){try{return localStorage.getItem(key);}catch{return null;}}
function save(key,v){try{localStorage.setItem(key,v);}catch{}}
function uniqueBrowser(){
 let id=read(browserKey);
 if(!id||!/^([0-9a-f]{8}-)([0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(id)){id=crypto.randomUUID();save(browserKey,id);}
 return id;
}
function turnstile(){
 if(window.turnstile)return Promise.resolve(window.turnstile);
 if(!challengeLoader)challengeLoader=new Promise((resolve,reject)=>{
  const script=el('script');script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
  script.onload=()=>window.turnstile?resolve(window.turnstile):reject(Error('captcha'));
  script.onerror=()=>{challengeLoader=null;script.remove();reject(Error('captcha'));};
  document.head.append(script);
 });
 return challengeLoader;
}
async function auth(view){
 const {data}=await client.auth.getSession();
 if(data.session)return;
 if(authJob)return authJob;
 authJob=(async()=>{
  const widgetApi=await turnstile();
  await new Promise((resolve,reject)=>{
   view.challengeSlot.append(challenge);
   setNote(view,'challenge');
   const timeout=setTimeout(()=>{reject(Error('captcha'));},90000);
   const finish=(error,value)=>{
    clearTimeout(timeout);if(error)reject(error);else resolve(value);
   };
   if(widget!==undefined){widgetApi.remove(widget);widget=undefined;}
   widget=widgetApi.render(challenge,{
    sitekey:config.captchaSiteKey,
    callback:value=>{proof=value;finish(null,value);},
    'expired-callback':()=>{proof='';finish(Error('captcha'));},
    'error-callback':()=>{proof='';finish(Error('captcha'));}
   });
  });
  const result=await client.auth.signInAnonymously({options:{captchaToken:proof}});
  proof='';if(widget!==undefined){widgetApi.remove(widget);widget=undefined;}challenge.remove();
  if(result.error)throw Error('auth');
 })();
 try{await authJob;}finally{authJob=null;}
}
function render(view,data){
 view.data=data;view.up.textContent='👍 '+data.likes;view.down.textContent='👎 '+data.dislikes;
 view.up.setAttribute('aria-pressed',String(view.vote===1));
 view.down.setAttribute('aria-pressed',String(view.vote===-1));
 if(!view.details.open)return;
 view.list.replaceChildren();
 for(const c of data.comments||[]){
  const row=node('article',undefined,'qa-comment');row.append(el('strong',c.nickname),el('small',homeDate(c.created_at)),el('p',c.body));view.list.append(row);
 }
 if(!view.list.childElementCount)view.list.append(el('p',homeText('empty')));
}
async function refresh(view){
 if(!client)return;
 try{const data=await rpc(client,'arcade_feedback',{p_game:view.slug});if(data)render(view,data);}
 catch{setNote(view,'unreadable');}
}
async function action(view,fn){
 if(view.busy||!client||!config.captchaSiteKey)return;
 view.busy=true;view.bar.setAttribute('aria-busy','true');
 try{await auth(view);await fn();}
 catch(e){
  setNote(view,e.message==='captcha'?'verifyFailed':'failed');
  if(widget!==undefined&&window.turnstile){window.turnstile.remove(widget);widget=undefined;}challenge.remove();proof='';
 }finally{view.busy=false;view.bar.removeAttribute('aria-busy');}
}
function label(key,input){
 const l=el('label'),text=el('span',homeText(key));text.dataset.qaText=key;l.append(text,input);return l;
}
function localize(view){
 const [game]=gameCopy(view.slug);
 view.up.setAttribute('aria-label',homeGameLabel('like',game));
 view.down.setAttribute('aria-label',homeGameLabel('dislike',game));
 view.submit.textContent=homeText('send');
 for(const span of view.details.querySelectorAll('[data-qa-text]'))
  span.textContent=homeText(span.dataset.qaText);
 if(view.noteKey)setNote(view,view.noteKey);
 if(view.data&&view.details.open)render(view,view.data);
}
function build(tile){
 const ref=tile.querySelector('.feedback-link');
 if(!ref)return;
 const slug=new URL(ref.href).searchParams.get('game');
 if(!Object.hasOwn(games,slug))return;
 const bar=node('div',undefined,'qa-bar'),note=node('p',undefined,'qa-state'),details=node('details',undefined,'qa-details');
 note.setAttribute('role','status');
 const up=node('button','👍','qa-vote'),down=node('button','👎','qa-vote');
 for(const btn of [up,down]){btn.type='button';btn.setAttribute('aria-pressed','false');btn.disabled=true;}
 const nickname=el('input'),body=el('textarea'),form=node('form',undefined,'qa-form'),submit=node('button',homeText('send'),'qa-send');
 nickname.maxLength=24;nickname.required=true;nickname.autocomplete='nickname';body.maxLength=500;body.required=true;body.rows=3;
 const list=node('div',undefined,'qa-list'),challengeSlot=node('div',undefined,'qa-challenge');
 submit.disabled=true;form.append(label('nickname',nickname),label('comment',body),submit);
 const summary=el('summary'),bubble=el('span','💬'),comment=el('span',homeText('comments')),privacy=el('small',homeText('privacy'));
 bubble.setAttribute('aria-hidden','true');comment.dataset.qaText='comments';privacy.dataset.qaText='privacy';
 summary.append(bubble,' ',comment);details.append(summary,form,privacy,list);
 bar.append(up,down);ref.after(bar,details,note,challengeSlot);ref.hidden=true;
 const voteKey='arcade-feedback-vote-'+slug;
 const view={slug,bar,note,details,up,down,submit,list,challengeSlot,vote:Number(read(voteKey)||0),busy:false,data:null};
 for(const [button,vote] of [[up,1],[down,-1]])button.addEventListener('click',()=>void action(view,async()=>{
  const next=view.vote===vote?0:vote;
  await rpc(client,'arcade_vote',{p_game:slug,p_vote:next,p_browser:browserId});
  view.vote=next;save(voteKey,String(next));setNote(view,next?'saved':'removed');await refresh(view);
 }));
 details.addEventListener('toggle',()=>{if(details.open){if(view.data)render(view,view.data);void refresh(view);}});
 form.addEventListener('submit',event=>{
  event.preventDefault();const p_nickname=nickname.value.trim(),p_body=body.value.trim();
  if(!p_nickname||!p_body){setNote(view,'fill');return;}
  void action(view,async()=>{
    const r=await rpc(client,'arcade_comment',{p_game:slug,p_nickname,p_body});
    if(r==='published'||r==='pending')body.value='';
    setNote(view,['published','pending','blocked','rate_limited'].includes(r)?r:'failed');
    if(r==='published')await refresh(view);
  });
 });
 localize(view);states.push(view);
}
for(const tile of qas)build(tile);
document.addEventListener(languageEvent,()=>states.forEach(localize));
try{
 client=await connect();
 if(client){
  browserId=uniqueBrowser();
  for(const view of states){
   const writable=Boolean(config.captchaSiteKey);
   view.up.disabled=!writable;view.down.disabled=!writable;view.submit.disabled=!writable;
   void refresh(view);
  }
 }else for(const view of states)setNote(view,'unavailable');
}catch{for(const view of states)setNote(view,'unavailablePlay');}
