// Optional distribution adapter. GitHub/Pillowfort builds run without the Bridge.
type Events = { on: (name:string, cb:(value:unknown)=>void)=>void };
type Bridge = {
  initialize: ()=>Promise<unknown>;
  setGameLoadingProgress: (n:number)=>void;
  EVENT_NAME: Record<string,string>;
  platform: Events & { isPaused?:boolean; isAudioEnabled?:boolean; language?:string; sendMessage:(id:string)=>unknown };
  advertisement: Events & { isInterstitialSupported:boolean; showInterstitial:(placement:string)=>unknown };
  storage: {get:(key:string)=>Promise<unknown>;set:(key:string,value:string)=>unknown};
};

const cached = new Map<string,string>();
const settings = ['hk_cafe_lang','hk_cafe_market_v1','hk_cafe_audio_v1'];
let bridge:Bridge|undefined;
let platformPaused = false, muted = false, adState = false, ready = false;
let adTimeout = 0, lastAd = -Infinity;
let listener: (()=>void)|undefined;
const notify = ()=>listener?.();
const bound = async <T>(p:Promise<T>, fallback:T, ms:number) => {
  let timer: ReturnType<typeof setTimeout>;
  try {return await Promise.race([p, new Promise<T>(resolve=>{timer=setTimeout(()=>resolve(fallback),ms)})]);}
  catch {return fallback;}
  finally {clearTimeout(timer!);}
};

export async function initPlaygama() {
  const candidate=(window as Window & {bridge?:Bridge}).bridge;
  if (!candidate) return;
  document.addEventListener('visibilitychange',notify);
  let ok = false;
  try { ok = await bound(Promise.resolve(candidate.initialize()).then(()=>true),false,4200); } catch { /* Play offline. */ }
  if (!ok) return;
  bridge=candidate;
  try {
    platformPaused=bridge.platform.isPaused===true;
    muted=bridge.platform.isAudioEnabled===false;
    const names=bridge.EVENT_NAME;
    bridge.platform.on(names.PAUSE_STATE_CHANGED, value=>{platformPaused=value===true;notify();});
    bridge.platform.on(names.AUDIO_STATE_CHANGED, value=>{muted=value===false;notify();});
    bridge.advertisement.on(names.INTERSTITIAL_STATE_CHANGED, state=>{
      if (state==='opened') {window.clearTimeout(adTimeout);adState=true;notify();}
      if (state==='closed'||state==='failed') closeAd();
    });
    bridge.setGameLoadingProgress(30);
    await Promise.all(settings.map(async key=>{
      try {
        const value=await bound(bridge!.storage.get(key),null,1150);
        if (typeof value==='string') cached.set(key,value);
        else if (value!==null && typeof value==='object') cached.set(key,JSON.stringify(value));
      } catch { /* Local storage remains available. */ }
    }));
  } catch { /* Keep the game playable if the platform omits optional features. */ }
}

export function playgamaLanguage() {return bridge?.platform.language;}
export const isGameBlocked=()=> document.hidden || platformPaused || adState;
export const platformSilent=()=>isGameBlocked()||muted;
export function onPlatformState(fn:()=>void){listener=fn;notify();}

export function readCafeSetting(key:string) {
  if (cached.has(key)) return cached.get(key)!;
  try {return window.localStorage.getItem(key);} catch {return null;}
}
export function writeCafeSetting(key:string, value:string){
  if (readCafeSetting(key)===value) return;
  cached.set(key,value);
  try {window.localStorage.setItem(key,value);} catch {}
  try {if(bridge) void Promise.resolve(bridge.storage.set(key,value)).catch(()=>{});} catch {}
}

export function signalGameReady() {
  if(ready)return;
  ready=true;
  try {bridge?.setGameLoadingProgress(100);bridge?.platform.sendMessage('game_ready');} catch {}
}
function closeAd(){window.clearTimeout(adTimeout);adState=false;notify();}
export function offerBreakAd(placement:'night_completed'|'game_over') {
  if(!ready||isGameBlocked()||performance.now()-lastAd<90000) return;
  try{
    if(!bridge?.advertisement.isInterstitialSupported)return;
    adState=true;lastAd=performance.now();notify();
    adTimeout=window.setTimeout(closeAd,4200);
    void Promise.resolve(bridge.advertisement.showInterstitial(placement)).catch(closeAd);
  } catch {closeAd();}
}
