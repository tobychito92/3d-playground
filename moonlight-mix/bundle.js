(()=>{var Bd=Object.create;var fh=Object.defineProperty;var Hd=Object.getOwnPropertyDescriptor;var zd=Object.getOwnPropertyNames;var Gd=Object.getPrototypeOf,Vd=Object.prototype.hasOwnProperty;var Wd=(s,e)=>()=>{try{return e||s((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Xd=(s,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of zd(e))!Vd.call(s,i)&&i!==t&&fh(s,i,{get:()=>e[i],enumerable:!(n=Hd(e,i))||n.enumerable});return s};var qd=(s,e,t)=>(t=s!=null?Bd(Gd(s)):{},Xd(e||!s||!s.__esModule?fh(t,"default",{value:s,enumerable:!0}):t,s));var gd=Wd(Fo=>{(function(){"use strict";var s=function(){this.init()};s.prototype={init:function(){var a=this||e;return a._counter=1e3,a._html5AudioPool=[],a.html5PoolSize=10,a._codecs={},a._howls=[],a._muted=!1,a._volume=1,a._canPlayEvent="canplaythrough",a._navigator=typeof window<"u"&&window.navigator?window.navigator:null,a.masterGain=null,a.noAudio=!1,a.usingWebAudio=!0,a.autoSuspend=!0,a.ctx=null,a.autoUnlock=!0,a._setup(),a},volume:function(a){var l=this||e;if(a=parseFloat(a),l.ctx||u(),typeof a<"u"&&a>=0&&a<=1){if(l._volume=a,l._muted)return l;l.usingWebAudio&&l.masterGain.gain.setValueAtTime(a,e.ctx.currentTime);for(var d=0;d<l._howls.length;d++)if(!l._howls[d]._webAudio)for(var f=l._howls[d]._getSoundIds(),p=0;p<f.length;p++){var _=l._howls[d]._soundById(f[p]);_&&_._node&&(_._node.volume=_._volume*a)}return l}return l._volume},mute:function(a){var l=this||e;l.ctx||u(),l._muted=a,l.usingWebAudio&&l.masterGain.gain.setValueAtTime(a?0:l._volume,e.ctx.currentTime);for(var d=0;d<l._howls.length;d++)if(!l._howls[d]._webAudio)for(var f=l._howls[d]._getSoundIds(),p=0;p<f.length;p++){var _=l._howls[d]._soundById(f[p]);_&&_._node&&(_._node.muted=a?!0:_._muted)}return l},stop:function(){for(var a=this||e,l=0;l<a._howls.length;l++)a._howls[l].stop();return a},unload:function(){for(var a=this||e,l=a._howls.length-1;l>=0;l--)a._howls[l].unload();return a.usingWebAudio&&a.ctx&&typeof a.ctx.close<"u"&&(a.ctx.close(),a.ctx=null,u()),a},codecs:function(a){return(this||e)._codecs[a.replace(/^x-/,"")]},_setup:function(){var a=this||e;if(a.state=a.ctx&&a.ctx.state||"suspended",a._autoSuspend(),!a.usingWebAudio)if(typeof Audio<"u")try{var l=new Audio;typeof l.oncanplaythrough>"u"&&(a._canPlayEvent="canplay")}catch{a.noAudio=!0}else a.noAudio=!0;try{var l=new Audio;l.muted&&(a.noAudio=!0)}catch{}return a.noAudio||a._setupCodecs(),a},_setupCodecs:function(){var a=this||e,l=null;try{l=typeof Audio<"u"?new Audio:null}catch{return a}if(!l||typeof l.canPlayType!="function")return a;var d=l.canPlayType("audio/mpeg;").replace(/^no$/,""),f=a._navigator?a._navigator.userAgent:"",p=f.match(/OPR\/(\d+)/g),_=p&&parseInt(p[0].split("/")[1],10)<33,m=f.indexOf("Safari")!==-1&&f.indexOf("Chrome")===-1,g=f.match(/Version\/(.*?) /),S=m&&g&&parseInt(g[1],10)<15;return a._codecs={mp3:!!(!_&&(d||l.canPlayType("audio/mp3;").replace(/^no$/,""))),mpeg:!!d,opus:!!l.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/,""),ogg:!!l.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/,""),oga:!!l.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/,""),wav:!!(l.canPlayType('audio/wav; codecs="1"')||l.canPlayType("audio/wav")).replace(/^no$/,""),aac:!!l.canPlayType("audio/aac;").replace(/^no$/,""),caf:!!l.canPlayType("audio/x-caf;").replace(/^no$/,""),m4a:!!(l.canPlayType("audio/x-m4a;")||l.canPlayType("audio/m4a;")||l.canPlayType("audio/aac;")).replace(/^no$/,""),m4b:!!(l.canPlayType("audio/x-m4b;")||l.canPlayType("audio/m4b;")||l.canPlayType("audio/aac;")).replace(/^no$/,""),mp4:!!(l.canPlayType("audio/x-mp4;")||l.canPlayType("audio/mp4;")||l.canPlayType("audio/aac;")).replace(/^no$/,""),weba:!!(!S&&l.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/,"")),webm:!!(!S&&l.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/,"")),dolby:!!l.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/,""),flac:!!(l.canPlayType("audio/x-flac;")||l.canPlayType("audio/flac;")).replace(/^no$/,"")},a},_unlockAudio:function(){var a=this||e;if(!(a._audioUnlocked||!a.ctx)){a._audioUnlocked=!1,a.autoUnlock=!1,!a._mobileUnloaded&&a.ctx.sampleRate!==44100&&(a._mobileUnloaded=!0,a.unload()),a._scratchBuffer=a.ctx.createBuffer(1,1,22050);var l=function(d){for(;a._html5AudioPool.length<a.html5PoolSize;)try{var f=new Audio;f._unlocked=!0,a._releaseHtml5Audio(f)}catch{a.noAudio=!0;break}for(var p=0;p<a._howls.length;p++)if(!a._howls[p]._webAudio)for(var _=a._howls[p]._getSoundIds(),m=0;m<_.length;m++){var g=a._howls[p]._soundById(_[m]);g&&g._node&&!g._node._unlocked&&(g._node._unlocked=!0,g._node.load())}a._autoResume();var S=a.ctx.createBufferSource();S.buffer=a._scratchBuffer,S.connect(a.ctx.destination),typeof S.start>"u"?S.noteOn(0):S.start(0),typeof a.ctx.resume=="function"&&a.ctx.resume(),S.onended=function(){S.disconnect(0),a._audioUnlocked=!0,document.removeEventListener("touchstart",l,!0),document.removeEventListener("touchend",l,!0),document.removeEventListener("click",l,!0),document.removeEventListener("keydown",l,!0);for(var E=0;E<a._howls.length;E++)a._howls[E]._emit("unlock")}};return document.addEventListener("touchstart",l,!0),document.addEventListener("touchend",l,!0),document.addEventListener("click",l,!0),document.addEventListener("keydown",l,!0),a}},_obtainHtml5Audio:function(){var a=this||e;if(a._html5AudioPool.length)return a._html5AudioPool.pop();var l=new Audio().play();return l&&typeof Promise<"u"&&(l instanceof Promise||typeof l.then=="function")&&l.catch(function(){console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")}),new Audio},_releaseHtml5Audio:function(a){var l=this||e;return a._unlocked&&l._html5AudioPool.push(a),l},_autoSuspend:function(){var a=this;if(!(!a.autoSuspend||!a.ctx||typeof a.ctx.suspend>"u"||!e.usingWebAudio)){for(var l=0;l<a._howls.length;l++)if(a._howls[l]._webAudio){for(var d=0;d<a._howls[l]._sounds.length;d++)if(!a._howls[l]._sounds[d]._paused)return a}return a._suspendTimer&&clearTimeout(a._suspendTimer),a._suspendTimer=setTimeout(function(){if(a.autoSuspend){a._suspendTimer=null,a.state="suspending";var f=function(){a.state="suspended",a._resumeAfterSuspend&&(delete a._resumeAfterSuspend,a._autoResume())};a.ctx.suspend().then(f,f)}},3e4),a}},_autoResume:function(){var a=this;if(!(!a.ctx||typeof a.ctx.resume>"u"||!e.usingWebAudio))return a.state==="running"&&a.ctx.state!=="interrupted"&&a._suspendTimer?(clearTimeout(a._suspendTimer),a._suspendTimer=null):a.state==="suspended"||a.state==="running"&&a.ctx.state==="interrupted"?(a.ctx.resume().then(function(){a.state="running";for(var l=0;l<a._howls.length;l++)a._howls[l]._emit("resume")}),a._suspendTimer&&(clearTimeout(a._suspendTimer),a._suspendTimer=null)):a.state==="suspending"&&(a._resumeAfterSuspend=!0),a}};var e=new s,t=function(a){var l=this;if(!a.src||a.src.length===0){console.error("An array of source files must be passed with any new Howl.");return}l.init(a)};t.prototype={init:function(a){var l=this;return e.ctx||u(),l._autoplay=a.autoplay||!1,l._format=typeof a.format!="string"?a.format:[a.format],l._html5=a.html5||!1,l._muted=a.mute||!1,l._loop=a.loop||!1,l._pool=a.pool||5,l._preload=typeof a.preload=="boolean"||a.preload==="metadata"?a.preload:!0,l._rate=a.rate||1,l._sprite=a.sprite||{},l._src=typeof a.src!="string"?a.src:[a.src],l._volume=a.volume!==void 0?a.volume:1,l._xhr={method:a.xhr&&a.xhr.method?a.xhr.method:"GET",headers:a.xhr&&a.xhr.headers?a.xhr.headers:null,withCredentials:a.xhr&&a.xhr.withCredentials?a.xhr.withCredentials:!1},l._duration=0,l._state="unloaded",l._sounds=[],l._endTimers={},l._queue=[],l._playLock=!1,l._onend=a.onend?[{fn:a.onend}]:[],l._onfade=a.onfade?[{fn:a.onfade}]:[],l._onload=a.onload?[{fn:a.onload}]:[],l._onloaderror=a.onloaderror?[{fn:a.onloaderror}]:[],l._onplayerror=a.onplayerror?[{fn:a.onplayerror}]:[],l._onpause=a.onpause?[{fn:a.onpause}]:[],l._onplay=a.onplay?[{fn:a.onplay}]:[],l._onstop=a.onstop?[{fn:a.onstop}]:[],l._onmute=a.onmute?[{fn:a.onmute}]:[],l._onvolume=a.onvolume?[{fn:a.onvolume}]:[],l._onrate=a.onrate?[{fn:a.onrate}]:[],l._onseek=a.onseek?[{fn:a.onseek}]:[],l._onunlock=a.onunlock?[{fn:a.onunlock}]:[],l._onresume=[],l._webAudio=e.usingWebAudio&&!l._html5,typeof e.ctx<"u"&&e.ctx&&e.autoUnlock&&e._unlockAudio(),e._howls.push(l),l._autoplay&&l._queue.push({event:"play",action:function(){l.play()}}),l._preload&&l._preload!=="none"&&l.load(),l},load:function(){var a=this,l=null;if(e.noAudio){a._emit("loaderror",null,"No audio support.");return}typeof a._src=="string"&&(a._src=[a._src]);for(var d=0;d<a._src.length;d++){var f,p;if(a._format&&a._format[d])f=a._format[d];else{if(p=a._src[d],typeof p!="string"){a._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");continue}f=/^data:audio\/([^;,]+);/i.exec(p),f||(f=/\.([^.]+)$/.exec(p.split("?",1)[0])),f&&(f=f[1].toLowerCase())}if(f||console.warn('No file extension was found. Consider using the "format" property or specify an extension.'),f&&e.codecs(f)){l=a._src[d];break}}if(!l){a._emit("loaderror",null,"No codec support for selected audio sources.");return}return a._src=l,a._state="loading",window.location.protocol==="https:"&&l.slice(0,5)==="http:"&&(a._html5=!0,a._webAudio=!1),new n(a),a._webAudio&&r(a),a},play:function(a,l){var d=this,f=null;if(typeof a=="number")f=a,a=null;else{if(typeof a=="string"&&d._state==="loaded"&&!d._sprite[a])return null;if(typeof a>"u"&&(a="__default",!d._playLock)){for(var p=0,_=0;_<d._sounds.length;_++)d._sounds[_]._paused&&!d._sounds[_]._ended&&(p++,f=d._sounds[_]._id);p===1?a=null:f=null}}var m=f?d._soundById(f):d._inactiveSound();if(!m)return null;if(f&&!a&&(a=m._sprite||"__default"),d._state!=="loaded"){m._sprite=a,m._ended=!1;var g=m._id;return d._queue.push({event:"play",action:function(){d.play(g)}}),g}if(f&&!m._paused)return l||d._loadQueue("play"),m._id;d._webAudio&&e._autoResume();var S=Math.max(0,m._seek>0?m._seek:d._sprite[a][0]/1e3),E=Math.max(0,(d._sprite[a][0]+d._sprite[a][1])/1e3-S),y=E*1e3/Math.abs(m._rate),b=d._sprite[a][0]/1e3,T=(d._sprite[a][0]+d._sprite[a][1])/1e3;m._sprite=a,m._ended=!1;var A=function(){m._paused=!1,m._seek=S,m._start=b,m._stop=T,m._loop=!!(m._loop||d._sprite[a][2])};if(S>=T){d._ended(m);return}var v=m._node;if(d._webAudio){var w=function(){d._playLock=!1,A(),d._refreshBuffer(m);var B=m._muted||d._muted?0:m._volume;v.gain.setValueAtTime(B,e.ctx.currentTime),m._playStart=e.ctx.currentTime,typeof v.bufferSource.start>"u"?m._loop?v.bufferSource.noteGrainOn(0,S,86400):v.bufferSource.noteGrainOn(0,S,E):m._loop?v.bufferSource.start(0,S,86400):v.bufferSource.start(0,S,E),y!==1/0&&(d._endTimers[m._id]=setTimeout(d._ended.bind(d,m),y)),l||setTimeout(function(){d._emit("play",m._id),d._loadQueue()},0)};e.state==="running"&&e.ctx.state!=="interrupted"?w():(d._playLock=!0,d.once("resume",w),d._clearTimer(m._id))}else{var C=function(){v.currentTime=S,v.muted=m._muted||d._muted||e._muted||v.muted,v.volume=m._volume*e.volume(),v.playbackRate=m._rate;try{var B=v.play();if(B&&typeof Promise<"u"&&(B instanceof Promise||typeof B.then=="function")?(d._playLock=!0,A(),B.then(function(){d._playLock=!1,v._unlocked=!0,l?d._loadQueue():d._emit("play",m._id)}).catch(function(){d._playLock=!1,d._emit("playerror",m._id,"Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."),m._ended=!0,m._paused=!0})):l||(d._playLock=!1,A(),d._emit("play",m._id)),v.playbackRate=m._rate,v.paused){d._emit("playerror",m._id,"Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");return}a!=="__default"||m._loop?d._endTimers[m._id]=setTimeout(d._ended.bind(d,m),y):(d._endTimers[m._id]=function(){d._ended(m),v.removeEventListener("ended",d._endTimers[m._id],!1)},v.addEventListener("ended",d._endTimers[m._id],!1))}catch(L){d._emit("playerror",m._id,L)}};v.src==="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA"&&(v.src=d._src,v.load());var N=window&&window.ejecta||!v.readyState&&e._navigator.isCocoonJS;if(v.readyState>=3||N)C();else{d._playLock=!0,d._state="loading";var F=function(){d._state="loaded",C(),v.removeEventListener(e._canPlayEvent,F,!1)};v.addEventListener(e._canPlayEvent,F,!1),d._clearTimer(m._id)}}return m._id},pause:function(a){var l=this;if(l._state!=="loaded"||l._playLock)return l._queue.push({event:"pause",action:function(){l.pause(a)}}),l;for(var d=l._getSoundIds(a),f=0;f<d.length;f++){l._clearTimer(d[f]);var p=l._soundById(d[f]);if(p&&!p._paused&&(p._seek=l.seek(d[f]),p._rateSeek=0,p._paused=!0,l._stopFade(d[f]),p._node))if(l._webAudio){if(!p._node.bufferSource)continue;typeof p._node.bufferSource.stop>"u"?p._node.bufferSource.noteOff(0):p._node.bufferSource.stop(0),l._cleanBuffer(p._node)}else(!isNaN(p._node.duration)||p._node.duration===1/0)&&p._node.pause();arguments[1]||l._emit("pause",p?p._id:null)}return l},stop:function(a,l){var d=this;if(d._state!=="loaded"||d._playLock)return d._queue.push({event:"stop",action:function(){d.stop(a)}}),d;for(var f=d._getSoundIds(a),p=0;p<f.length;p++){d._clearTimer(f[p]);var _=d._soundById(f[p]);_&&(_._seek=_._start||0,_._rateSeek=0,_._paused=!0,_._ended=!0,d._stopFade(f[p]),_._node&&(d._webAudio?_._node.bufferSource&&(typeof _._node.bufferSource.stop>"u"?_._node.bufferSource.noteOff(0):_._node.bufferSource.stop(0),d._cleanBuffer(_._node)):(!isNaN(_._node.duration)||_._node.duration===1/0)&&(_._node.currentTime=_._start||0,_._node.pause(),_._node.duration===1/0&&d._clearSound(_._node))),l||d._emit("stop",_._id))}return d},mute:function(a,l){var d=this;if(d._state!=="loaded"||d._playLock)return d._queue.push({event:"mute",action:function(){d.mute(a,l)}}),d;if(typeof l>"u")if(typeof a=="boolean")d._muted=a;else return d._muted;for(var f=d._getSoundIds(l),p=0;p<f.length;p++){var _=d._soundById(f[p]);_&&(_._muted=a,_._interval&&d._stopFade(_._id),d._webAudio&&_._node?_._node.gain.setValueAtTime(a?0:_._volume,e.ctx.currentTime):_._node&&(_._node.muted=e._muted?!0:a),d._emit("mute",_._id))}return d},volume:function(){var a=this,l=arguments,d,f;if(l.length===0)return a._volume;if(l.length===1||l.length===2&&typeof l[1]>"u"){var p=a._getSoundIds(),_=p.indexOf(l[0]);_>=0?f=parseInt(l[0],10):d=parseFloat(l[0])}else l.length>=2&&(d=parseFloat(l[0]),f=parseInt(l[1],10));var m;if(typeof d<"u"&&d>=0&&d<=1){if(a._state!=="loaded"||a._playLock)return a._queue.push({event:"volume",action:function(){a.volume.apply(a,l)}}),a;typeof f>"u"&&(a._volume=d),f=a._getSoundIds(f);for(var g=0;g<f.length;g++)m=a._soundById(f[g]),m&&(m._volume=d,l[2]||a._stopFade(f[g]),a._webAudio&&m._node&&!m._muted?m._node.gain.setValueAtTime(d,e.ctx.currentTime):m._node&&!m._muted&&(m._node.volume=d*e.volume()),a._emit("volume",m._id))}else return m=f?a._soundById(f):a._sounds[0],m?m._volume:0;return a},fade:function(a,l,d,f){var p=this;if(p._state!=="loaded"||p._playLock)return p._queue.push({event:"fade",action:function(){p.fade(a,l,d,f)}}),p;a=Math.min(Math.max(0,parseFloat(a)),1),l=Math.min(Math.max(0,parseFloat(l)),1),d=parseFloat(d),p.volume(a,f);for(var _=p._getSoundIds(f),m=0;m<_.length;m++){var g=p._soundById(_[m]);if(g){if(f||p._stopFade(_[m]),p._webAudio&&!g._muted){var S=e.ctx.currentTime,E=S+d/1e3;g._volume=a,g._node.gain.setValueAtTime(a,S),g._node.gain.linearRampToValueAtTime(l,E)}p._startFadeInterval(g,a,l,d,_[m],typeof f>"u")}}return p},_startFadeInterval:function(a,l,d,f,p,_){var m=this,g=l,S=d-l,E=Math.abs(S/.01),y=Math.max(4,E>0?f/E:f),b=Date.now();a._fadeTo=d,a._interval=setInterval(function(){var T=(Date.now()-b)/f;b=Date.now(),g+=S*T,g=Math.round(g*100)/100,S<0?g=Math.max(d,g):g=Math.min(d,g),m._webAudio?a._volume=g:m.volume(g,a._id,!0),_&&(m._volume=g),(d<l&&g<=d||d>l&&g>=d)&&(clearInterval(a._interval),a._interval=null,a._fadeTo=null,m.volume(d,a._id),m._emit("fade",a._id))},y)},_stopFade:function(a){var l=this,d=l._soundById(a);return d&&d._interval&&(l._webAudio&&d._node.gain.cancelScheduledValues(e.ctx.currentTime),clearInterval(d._interval),d._interval=null,l.volume(d._fadeTo,a),d._fadeTo=null,l._emit("fade",a)),l},loop:function(){var a=this,l=arguments,d,f,p;if(l.length===0)return a._loop;if(l.length===1)if(typeof l[0]=="boolean")d=l[0],a._loop=d;else return p=a._soundById(parseInt(l[0],10)),p?p._loop:!1;else l.length===2&&(d=l[0],f=parseInt(l[1],10));for(var _=a._getSoundIds(f),m=0;m<_.length;m++)p=a._soundById(_[m]),p&&(p._loop=d,a._webAudio&&p._node&&p._node.bufferSource&&(p._node.bufferSource.loop=d,d&&(p._node.bufferSource.loopStart=p._start||0,p._node.bufferSource.loopEnd=p._stop,a.playing(_[m])&&(a.pause(_[m],!0),a.play(_[m],!0)))));return a},rate:function(){var a=this,l=arguments,d,f;if(l.length===0)f=a._sounds[0]._id;else if(l.length===1){var p=a._getSoundIds(),_=p.indexOf(l[0]);_>=0?f=parseInt(l[0],10):d=parseFloat(l[0])}else l.length===2&&(d=parseFloat(l[0]),f=parseInt(l[1],10));var m;if(typeof d=="number"){if(a._state!=="loaded"||a._playLock)return a._queue.push({event:"rate",action:function(){a.rate.apply(a,l)}}),a;typeof f>"u"&&(a._rate=d),f=a._getSoundIds(f);for(var g=0;g<f.length;g++)if(m=a._soundById(f[g]),m){a.playing(f[g])&&(m._rateSeek=a.seek(f[g]),m._playStart=a._webAudio?e.ctx.currentTime:m._playStart),m._rate=d,a._webAudio&&m._node&&m._node.bufferSource?m._node.bufferSource.playbackRate.setValueAtTime(d,e.ctx.currentTime):m._node&&(m._node.playbackRate=d);var S=a.seek(f[g]),E=(a._sprite[m._sprite][0]+a._sprite[m._sprite][1])/1e3-S,y=E*1e3/Math.abs(m._rate);(a._endTimers[f[g]]||!m._paused)&&(a._clearTimer(f[g]),a._endTimers[f[g]]=setTimeout(a._ended.bind(a,m),y)),a._emit("rate",m._id)}}else return m=a._soundById(f),m?m._rate:a._rate;return a},seek:function(){var a=this,l=arguments,d,f;if(l.length===0)a._sounds.length&&(f=a._sounds[0]._id);else if(l.length===1){var p=a._getSoundIds(),_=p.indexOf(l[0]);_>=0?f=parseInt(l[0],10):a._sounds.length&&(f=a._sounds[0]._id,d=parseFloat(l[0]))}else l.length===2&&(d=parseFloat(l[0]),f=parseInt(l[1],10));if(typeof f>"u")return 0;if(typeof d=="number"&&(a._state!=="loaded"||a._playLock))return a._queue.push({event:"seek",action:function(){a.seek.apply(a,l)}}),a;var m=a._soundById(f);if(m)if(typeof d=="number"&&d>=0){var g=a.playing(f);g&&a.pause(f,!0),m._seek=d,m._ended=!1,a._clearTimer(f),!a._webAudio&&m._node&&!isNaN(m._node.duration)&&(m._node.currentTime=d);var S=function(){g&&a.play(f,!0),a._emit("seek",f)};if(g&&!a._webAudio){var E=function(){a._playLock?setTimeout(E,0):S()};setTimeout(E,0)}else S()}else if(a._webAudio){var y=a.playing(f)?e.ctx.currentTime-m._playStart:0,b=m._rateSeek?m._rateSeek-m._seek:0;return m._seek+(b+y*Math.abs(m._rate))}else return m._node.currentTime;return a},playing:function(a){var l=this;if(typeof a=="number"){var d=l._soundById(a);return d?!d._paused:!1}for(var f=0;f<l._sounds.length;f++)if(!l._sounds[f]._paused)return!0;return!1},duration:function(a){var l=this,d=l._duration,f=l._soundById(a);return f&&(d=l._sprite[f._sprite][1]/1e3),d},state:function(){return this._state},unload:function(){for(var a=this,l=a._sounds,d=0;d<l.length;d++)l[d]._paused||a.stop(l[d]._id),a._webAudio||(a._clearSound(l[d]._node),l[d]._node.removeEventListener("error",l[d]._errorFn,!1),l[d]._node.removeEventListener(e._canPlayEvent,l[d]._loadFn,!1),l[d]._node.removeEventListener("ended",l[d]._endFn,!1),e._releaseHtml5Audio(l[d]._node)),delete l[d]._node,a._clearTimer(l[d]._id);var f=e._howls.indexOf(a);f>=0&&e._howls.splice(f,1);var p=!0;for(d=0;d<e._howls.length;d++)if(e._howls[d]._src===a._src||a._src.indexOf(e._howls[d]._src)>=0){p=!1;break}return i&&p&&delete i[a._src],e.noAudio=!1,a._state="unloaded",a._sounds=[],a=null,null},on:function(a,l,d,f){var p=this,_=p["_on"+a];return typeof l=="function"&&_.push(f?{id:d,fn:l,once:f}:{id:d,fn:l}),p},off:function(a,l,d){var f=this,p=f["_on"+a],_=0;if(typeof l=="number"&&(d=l,l=null),l||d)for(_=0;_<p.length;_++){var m=d===p[_].id;if(l===p[_].fn&&m||!l&&m){p.splice(_,1);break}}else if(a)f["_on"+a]=[];else{var g=Object.keys(f);for(_=0;_<g.length;_++)g[_].indexOf("_on")===0&&Array.isArray(f[g[_]])&&(f[g[_]]=[])}return f},once:function(a,l,d){var f=this;return f.on(a,l,d,1),f},_emit:function(a,l,d){for(var f=this,p=f["_on"+a],_=p.length-1;_>=0;_--)(!p[_].id||p[_].id===l||a==="load")&&(setTimeout(function(m){m.call(this,l,d)}.bind(f,p[_].fn),0),p[_].once&&f.off(a,p[_].fn,p[_].id));return f._loadQueue(a),f},_loadQueue:function(a){var l=this;if(l._queue.length>0){var d=l._queue[0];d.event===a&&(l._queue.shift(),l._loadQueue()),a||d.action()}return l},_ended:function(a){var l=this,d=a._sprite;if(!l._webAudio&&a._node&&!a._node.paused&&!a._node.ended&&a._node.currentTime<a._stop)return setTimeout(l._ended.bind(l,a),100),l;var f=!!(a._loop||l._sprite[d][2]);if(l._emit("end",a._id),!l._webAudio&&f&&l.stop(a._id,!0).play(a._id),l._webAudio&&f){l._emit("play",a._id),a._seek=a._start||0,a._rateSeek=0,a._playStart=e.ctx.currentTime;var p=(a._stop-a._start)*1e3/Math.abs(a._rate);l._endTimers[a._id]=setTimeout(l._ended.bind(l,a),p)}return l._webAudio&&!f&&(a._paused=!0,a._ended=!0,a._seek=a._start||0,a._rateSeek=0,l._clearTimer(a._id),l._cleanBuffer(a._node),e._autoSuspend()),!l._webAudio&&!f&&l.stop(a._id,!0),l},_clearTimer:function(a){var l=this;if(l._endTimers[a]){if(typeof l._endTimers[a]!="function")clearTimeout(l._endTimers[a]);else{var d=l._soundById(a);d&&d._node&&d._node.removeEventListener("ended",l._endTimers[a],!1)}delete l._endTimers[a]}return l},_soundById:function(a){for(var l=this,d=0;d<l._sounds.length;d++)if(a===l._sounds[d]._id)return l._sounds[d];return null},_inactiveSound:function(){var a=this;a._drain();for(var l=0;l<a._sounds.length;l++)if(a._sounds[l]._ended)return a._sounds[l].reset();return new n(a)},_drain:function(){var a=this,l=a._pool,d=0,f=0;if(!(a._sounds.length<l)){for(f=0;f<a._sounds.length;f++)a._sounds[f]._ended&&d++;for(f=a._sounds.length-1;f>=0;f--){if(d<=l)return;a._sounds[f]._ended&&(a._webAudio&&a._sounds[f]._node&&a._sounds[f]._node.disconnect(0),a._sounds.splice(f,1),d--)}}},_getSoundIds:function(a){var l=this;if(typeof a>"u"){for(var d=[],f=0;f<l._sounds.length;f++)d.push(l._sounds[f]._id);return d}else return[a]},_refreshBuffer:function(a){var l=this;return a._node.bufferSource=e.ctx.createBufferSource(),a._node.bufferSource.buffer=i[l._src],a._panner?a._node.bufferSource.connect(a._panner):a._node.bufferSource.connect(a._node),a._node.bufferSource.loop=a._loop,a._loop&&(a._node.bufferSource.loopStart=a._start||0,a._node.bufferSource.loopEnd=a._stop||0),a._node.bufferSource.playbackRate.setValueAtTime(a._rate,e.ctx.currentTime),l},_cleanBuffer:function(a){var l=this,d=e._navigator&&e._navigator.vendor.indexOf("Apple")>=0;if(!a.bufferSource)return l;if(e._scratchBuffer&&a.bufferSource&&(a.bufferSource.onended=null,a.bufferSource.disconnect(0),d))try{a.bufferSource.buffer=e._scratchBuffer}catch{}return a.bufferSource=null,l},_clearSound:function(a){var l=/MSIE |Trident\//.test(e._navigator&&e._navigator.userAgent);l||(a.src="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")}};var n=function(a){this._parent=a,this.init()};n.prototype={init:function(){var a=this,l=a._parent;return a._muted=l._muted,a._loop=l._loop,a._volume=l._volume,a._rate=l._rate,a._seek=0,a._paused=!0,a._ended=!0,a._sprite="__default",a._id=++e._counter,l._sounds.push(a),a.create(),a},create:function(){var a=this,l=a._parent,d=e._muted||a._muted||a._parent._muted?0:a._volume;return l._webAudio?(a._node=typeof e.ctx.createGain>"u"?e.ctx.createGainNode():e.ctx.createGain(),a._node.gain.setValueAtTime(d,e.ctx.currentTime),a._node.paused=!0,a._node.connect(e.masterGain)):e.noAudio||(a._node=e._obtainHtml5Audio(),a._errorFn=a._errorListener.bind(a),a._node.addEventListener("error",a._errorFn,!1),a._loadFn=a._loadListener.bind(a),a._node.addEventListener(e._canPlayEvent,a._loadFn,!1),a._endFn=a._endListener.bind(a),a._node.addEventListener("ended",a._endFn,!1),a._node.src=l._src,a._node.preload=l._preload===!0?"auto":l._preload,a._node.volume=d*e.volume(),a._node.load()),a},reset:function(){var a=this,l=a._parent;return a._muted=l._muted,a._loop=l._loop,a._volume=l._volume,a._rate=l._rate,a._seek=0,a._rateSeek=0,a._paused=!0,a._ended=!0,a._sprite="__default",a._id=++e._counter,a},_errorListener:function(){var a=this;a._parent._emit("loaderror",a._id,a._node.error?a._node.error.code:0),a._node.removeEventListener("error",a._errorFn,!1)},_loadListener:function(){var a=this,l=a._parent;l._duration=Math.ceil(a._node.duration*10)/10,Object.keys(l._sprite).length===0&&(l._sprite={__default:[0,l._duration*1e3]}),l._state!=="loaded"&&(l._state="loaded",l._emit("load"),l._loadQueue()),a._node.removeEventListener(e._canPlayEvent,a._loadFn,!1)},_endListener:function(){var a=this,l=a._parent;l._duration===1/0&&(l._duration=Math.ceil(a._node.duration*10)/10,l._sprite.__default[1]===1/0&&(l._sprite.__default[1]=l._duration*1e3),l._ended(a)),a._node.removeEventListener("ended",a._endFn,!1)}};var i={},r=function(a){var l=a._src;if(i[l]){a._duration=i[l].duration,h(a);return}if(/^data:[^;]+;base64,/.test(l)){for(var d=atob(l.split(",")[1]),f=new Uint8Array(d.length),p=0;p<d.length;++p)f[p]=d.charCodeAt(p);c(f.buffer,a)}else{var _=new XMLHttpRequest;_.open(a._xhr.method,l,!0),_.withCredentials=a._xhr.withCredentials,_.responseType="arraybuffer",a._xhr.headers&&Object.keys(a._xhr.headers).forEach(function(m){_.setRequestHeader(m,a._xhr.headers[m])}),_.onload=function(){var m=(_.status+"")[0];if(m!=="0"&&m!=="2"&&m!=="3"){a._emit("loaderror",null,"Failed loading audio file with status: "+_.status+".");return}c(_.response,a)},_.onerror=function(){a._webAudio&&(a._html5=!0,a._webAudio=!1,a._sounds=[],delete i[l],a.load())},o(_)}},o=function(a){try{a.send()}catch{a.onerror()}},c=function(a,l){var d=function(){l._emit("loaderror",null,"Decoding audio data failed.")},f=function(p){p&&l._sounds.length>0?(i[l._src]=p,h(l,p)):d()};typeof Promise<"u"&&e.ctx.decodeAudioData.length===1?e.ctx.decodeAudioData(a).then(f).catch(d):e.ctx.decodeAudioData(a,f,d)},h=function(a,l){l&&!a._duration&&(a._duration=l.duration),Object.keys(a._sprite).length===0&&(a._sprite={__default:[0,a._duration*1e3]}),a._state!=="loaded"&&(a._state="loaded",a._emit("load"),a._loadQueue())},u=function(){if(e.usingWebAudio){try{typeof AudioContext<"u"?e.ctx=new AudioContext:typeof webkitAudioContext<"u"?e.ctx=new webkitAudioContext:e.usingWebAudio=!1}catch{e.usingWebAudio=!1}e.ctx||(e.usingWebAudio=!1);var a=/iP(hone|od|ad)/.test(e._navigator&&e._navigator.platform),l=e._navigator&&e._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),d=l?parseInt(l[1],10):null;if(a&&d&&d<9){var f=/safari/.test(e._navigator&&e._navigator.userAgent.toLowerCase());e._navigator&&!f&&(e.usingWebAudio=!1)}e.usingWebAudio&&(e.masterGain=typeof e.ctx.createGain>"u"?e.ctx.createGainNode():e.ctx.createGain(),e.masterGain.gain.setValueAtTime(e._muted?0:e._volume,e.ctx.currentTime),e.masterGain.connect(e.ctx.destination)),e._setup()}};typeof define=="function"&&define.amd&&define([],function(){return{Howler:e,Howl:t}}),typeof Fo<"u"&&(Fo.Howler=e,Fo.Howl=t),typeof global<"u"?(global.HowlerGlobal=s,global.Howler=e,global.Howl=t,global.Sound=n):typeof window<"u"&&(window.HowlerGlobal=s,window.Howler=e,window.Howl=t,window.Sound=n)})();(function(){"use strict";HowlerGlobal.prototype._pos=[0,0,0],HowlerGlobal.prototype._orientation=[0,0,-1,0,1,0],HowlerGlobal.prototype.stereo=function(e){var t=this;if(!t.ctx||!t.ctx.listener)return t;for(var n=t._howls.length-1;n>=0;n--)t._howls[n].stereo(e);return t},HowlerGlobal.prototype.pos=function(e,t,n){var i=this;if(!i.ctx||!i.ctx.listener)return i;if(t=typeof t!="number"?i._pos[1]:t,n=typeof n!="number"?i._pos[2]:n,typeof e=="number")i._pos=[e,t,n],typeof i.ctx.listener.positionX<"u"?(i.ctx.listener.positionX.setTargetAtTime(i._pos[0],Howler.ctx.currentTime,.1),i.ctx.listener.positionY.setTargetAtTime(i._pos[1],Howler.ctx.currentTime,.1),i.ctx.listener.positionZ.setTargetAtTime(i._pos[2],Howler.ctx.currentTime,.1)):i.ctx.listener.setPosition(i._pos[0],i._pos[1],i._pos[2]);else return i._pos;return i},HowlerGlobal.prototype.orientation=function(e,t,n,i,r,o){var c=this;if(!c.ctx||!c.ctx.listener)return c;var h=c._orientation;if(t=typeof t!="number"?h[1]:t,n=typeof n!="number"?h[2]:n,i=typeof i!="number"?h[3]:i,r=typeof r!="number"?h[4]:r,o=typeof o!="number"?h[5]:o,typeof e=="number")c._orientation=[e,t,n,i,r,o],typeof c.ctx.listener.forwardX<"u"?(c.ctx.listener.forwardX.setTargetAtTime(e,Howler.ctx.currentTime,.1),c.ctx.listener.forwardY.setTargetAtTime(t,Howler.ctx.currentTime,.1),c.ctx.listener.forwardZ.setTargetAtTime(n,Howler.ctx.currentTime,.1),c.ctx.listener.upX.setTargetAtTime(i,Howler.ctx.currentTime,.1),c.ctx.listener.upY.setTargetAtTime(r,Howler.ctx.currentTime,.1),c.ctx.listener.upZ.setTargetAtTime(o,Howler.ctx.currentTime,.1)):c.ctx.listener.setOrientation(e,t,n,i,r,o);else return h;return c},Howl.prototype.init=(function(e){return function(t){var n=this;return n._orientation=t.orientation||[1,0,0],n._stereo=t.stereo||null,n._pos=t.pos||null,n._pannerAttr={coneInnerAngle:typeof t.coneInnerAngle<"u"?t.coneInnerAngle:360,coneOuterAngle:typeof t.coneOuterAngle<"u"?t.coneOuterAngle:360,coneOuterGain:typeof t.coneOuterGain<"u"?t.coneOuterGain:0,distanceModel:typeof t.distanceModel<"u"?t.distanceModel:"inverse",maxDistance:typeof t.maxDistance<"u"?t.maxDistance:1e4,panningModel:typeof t.panningModel<"u"?t.panningModel:"HRTF",refDistance:typeof t.refDistance<"u"?t.refDistance:1,rolloffFactor:typeof t.rolloffFactor<"u"?t.rolloffFactor:1},n._onstereo=t.onstereo?[{fn:t.onstereo}]:[],n._onpos=t.onpos?[{fn:t.onpos}]:[],n._onorientation=t.onorientation?[{fn:t.onorientation}]:[],e.call(this,t)}})(Howl.prototype.init),Howl.prototype.stereo=function(e,t){var n=this;if(!n._webAudio)return n;if(n._state!=="loaded")return n._queue.push({event:"stereo",action:function(){n.stereo(e,t)}}),n;var i=typeof Howler.ctx.createStereoPanner>"u"?"spatial":"stereo";if(typeof t>"u")if(typeof e=="number")n._stereo=e,n._pos=[e,0,0];else return n._stereo;for(var r=n._getSoundIds(t),o=0;o<r.length;o++){var c=n._soundById(r[o]);if(c)if(typeof e=="number")c._stereo=e,c._pos=[e,0,0],c._node&&(c._pannerAttr.panningModel="equalpower",(!c._panner||!c._panner.pan)&&s(c,i),i==="spatial"?typeof c._panner.positionX<"u"?(c._panner.positionX.setValueAtTime(e,Howler.ctx.currentTime),c._panner.positionY.setValueAtTime(0,Howler.ctx.currentTime),c._panner.positionZ.setValueAtTime(0,Howler.ctx.currentTime)):c._panner.setPosition(e,0,0):c._panner.pan.setValueAtTime(e,Howler.ctx.currentTime)),n._emit("stereo",c._id);else return c._stereo}return n},Howl.prototype.pos=function(e,t,n,i){var r=this;if(!r._webAudio)return r;if(r._state!=="loaded")return r._queue.push({event:"pos",action:function(){r.pos(e,t,n,i)}}),r;if(t=typeof t!="number"?0:t,n=typeof n!="number"?-.5:n,typeof i>"u")if(typeof e=="number")r._pos=[e,t,n];else return r._pos;for(var o=r._getSoundIds(i),c=0;c<o.length;c++){var h=r._soundById(o[c]);if(h)if(typeof e=="number")h._pos=[e,t,n],h._node&&((!h._panner||h._panner.pan)&&s(h,"spatial"),typeof h._panner.positionX<"u"?(h._panner.positionX.setValueAtTime(e,Howler.ctx.currentTime),h._panner.positionY.setValueAtTime(t,Howler.ctx.currentTime),h._panner.positionZ.setValueAtTime(n,Howler.ctx.currentTime)):h._panner.setPosition(e,t,n)),r._emit("pos",h._id);else return h._pos}return r},Howl.prototype.orientation=function(e,t,n,i){var r=this;if(!r._webAudio)return r;if(r._state!=="loaded")return r._queue.push({event:"orientation",action:function(){r.orientation(e,t,n,i)}}),r;if(t=typeof t!="number"?r._orientation[1]:t,n=typeof n!="number"?r._orientation[2]:n,typeof i>"u")if(typeof e=="number")r._orientation=[e,t,n];else return r._orientation;for(var o=r._getSoundIds(i),c=0;c<o.length;c++){var h=r._soundById(o[c]);if(h)if(typeof e=="number")h._orientation=[e,t,n],h._node&&(h._panner||(h._pos||(h._pos=r._pos||[0,0,-.5]),s(h,"spatial")),typeof h._panner.orientationX<"u"?(h._panner.orientationX.setValueAtTime(e,Howler.ctx.currentTime),h._panner.orientationY.setValueAtTime(t,Howler.ctx.currentTime),h._panner.orientationZ.setValueAtTime(n,Howler.ctx.currentTime)):h._panner.setOrientation(e,t,n)),r._emit("orientation",h._id);else return h._orientation}return r},Howl.prototype.pannerAttr=function(){var e=this,t=arguments,n,i,r;if(!e._webAudio)return e;if(t.length===0)return e._pannerAttr;if(t.length===1)if(typeof t[0]=="object")n=t[0],typeof i>"u"&&(n.pannerAttr||(n.pannerAttr={coneInnerAngle:n.coneInnerAngle,coneOuterAngle:n.coneOuterAngle,coneOuterGain:n.coneOuterGain,distanceModel:n.distanceModel,maxDistance:n.maxDistance,refDistance:n.refDistance,rolloffFactor:n.rolloffFactor,panningModel:n.panningModel}),e._pannerAttr={coneInnerAngle:typeof n.pannerAttr.coneInnerAngle<"u"?n.pannerAttr.coneInnerAngle:e._coneInnerAngle,coneOuterAngle:typeof n.pannerAttr.coneOuterAngle<"u"?n.pannerAttr.coneOuterAngle:e._coneOuterAngle,coneOuterGain:typeof n.pannerAttr.coneOuterGain<"u"?n.pannerAttr.coneOuterGain:e._coneOuterGain,distanceModel:typeof n.pannerAttr.distanceModel<"u"?n.pannerAttr.distanceModel:e._distanceModel,maxDistance:typeof n.pannerAttr.maxDistance<"u"?n.pannerAttr.maxDistance:e._maxDistance,refDistance:typeof n.pannerAttr.refDistance<"u"?n.pannerAttr.refDistance:e._refDistance,rolloffFactor:typeof n.pannerAttr.rolloffFactor<"u"?n.pannerAttr.rolloffFactor:e._rolloffFactor,panningModel:typeof n.pannerAttr.panningModel<"u"?n.pannerAttr.panningModel:e._panningModel});else return r=e._soundById(parseInt(t[0],10)),r?r._pannerAttr:e._pannerAttr;else t.length===2&&(n=t[0],i=parseInt(t[1],10));for(var o=e._getSoundIds(i),c=0;c<o.length;c++)if(r=e._soundById(o[c]),r){var h=r._pannerAttr;h={coneInnerAngle:typeof n.coneInnerAngle<"u"?n.coneInnerAngle:h.coneInnerAngle,coneOuterAngle:typeof n.coneOuterAngle<"u"?n.coneOuterAngle:h.coneOuterAngle,coneOuterGain:typeof n.coneOuterGain<"u"?n.coneOuterGain:h.coneOuterGain,distanceModel:typeof n.distanceModel<"u"?n.distanceModel:h.distanceModel,maxDistance:typeof n.maxDistance<"u"?n.maxDistance:h.maxDistance,refDistance:typeof n.refDistance<"u"?n.refDistance:h.refDistance,rolloffFactor:typeof n.rolloffFactor<"u"?n.rolloffFactor:h.rolloffFactor,panningModel:typeof n.panningModel<"u"?n.panningModel:h.panningModel};var u=r._panner;u||(r._pos||(r._pos=e._pos||[0,0,-.5]),s(r,"spatial"),u=r._panner),u.coneInnerAngle=h.coneInnerAngle,u.coneOuterAngle=h.coneOuterAngle,u.coneOuterGain=h.coneOuterGain,u.distanceModel=h.distanceModel,u.maxDistance=h.maxDistance,u.refDistance=h.refDistance,u.rolloffFactor=h.rolloffFactor,u.panningModel=h.panningModel}return e},Sound.prototype.init=(function(e){return function(){var t=this,n=t._parent;t._orientation=n._orientation,t._stereo=n._stereo,t._pos=n._pos,t._pannerAttr=n._pannerAttr,e.call(this),t._stereo?n.stereo(t._stereo):t._pos&&n.pos(t._pos[0],t._pos[1],t._pos[2],t._id)}})(Sound.prototype.init),Sound.prototype.reset=(function(e){return function(){var t=this,n=t._parent;return t._orientation=n._orientation,t._stereo=n._stereo,t._pos=n._pos,t._pannerAttr=n._pannerAttr,t._stereo?n.stereo(t._stereo):t._pos?n.pos(t._pos[0],t._pos[1],t._pos[2],t._id):t._panner&&(t._panner.disconnect(0),t._panner=void 0,n._refreshBuffer(t)),e.call(this)}})(Sound.prototype.reset);var s=function(e,t){t=t||"spatial",t==="spatial"?(e._panner=Howler.ctx.createPanner(),e._panner.coneInnerAngle=e._pannerAttr.coneInnerAngle,e._panner.coneOuterAngle=e._pannerAttr.coneOuterAngle,e._panner.coneOuterGain=e._pannerAttr.coneOuterGain,e._panner.distanceModel=e._pannerAttr.distanceModel,e._panner.maxDistance=e._pannerAttr.maxDistance,e._panner.refDistance=e._pannerAttr.refDistance,e._panner.rolloffFactor=e._pannerAttr.rolloffFactor,e._panner.panningModel=e._pannerAttr.panningModel,typeof e._panner.positionX<"u"?(e._panner.positionX.setValueAtTime(e._pos[0],Howler.ctx.currentTime),e._panner.positionY.setValueAtTime(e._pos[1],Howler.ctx.currentTime),e._panner.positionZ.setValueAtTime(e._pos[2],Howler.ctx.currentTime)):e._panner.setPosition(e._pos[0],e._pos[1],e._pos[2]),typeof e._panner.orientationX<"u"?(e._panner.orientationX.setValueAtTime(e._orientation[0],Howler.ctx.currentTime),e._panner.orientationY.setValueAtTime(e._orientation[1],Howler.ctx.currentTime),e._panner.orientationZ.setValueAtTime(e._orientation[2],Howler.ctx.currentTime)):e._panner.setOrientation(e._orientation[0],e._orientation[1],e._orientation[2])):(e._panner=Howler.ctx.createStereoPanner(),e._panner.pan.setValueAtTime(e._stereo,Howler.ctx.currentTime)),e._panner.connect(e._node),e._paused||e._parent.pause(e._id,!0).play(e._id,!0)}})()});var Qh=0,Dl=1,eu=2;var qi=1,tu=2,Ls=3,Hn=0,Zt=1,Ot=2,zn=0,Ds=1,Us=2,Ul=3,Nl=4,nu=5;var Yi=100,iu=101,su=102,ru=103,au=104,ou=200,lu=201,cu=202,hu=203,Ol=204,Fl=205,uu=206,du=207,fu=208,pu=209,mu=210,gu=211,_u=212,vu=213,xu=214,ma=0,ga=1,_a=2,gs=3,va=4,xa=5,ya=6,Sa=7,kl=0,yu=1,Su=2,An=0,Bl=1,Hl=2,zl=3,Mr=4,Gl=5,Vl=6,Wl=7,yl="attached",bu="detached",Xl=300,Ai=301,$i=302,Ha=303,za=304,Tr=306,ln=1e3,gn=1001,_s=1002,bt=1003,Ga=1004;var Ki=1005;var Mt=1006,Ns=1007;var Rn=1008;var rn=1009,ql=1010,Yl=1011,Os=1012,Va=1013,In=1014,dn=1015,Cn=1016,Wa=1017,Xa=1018,Fs=1020,$l=35902,Kl=35899,jl=1021,Zl=1022,fn=1023,Nn=1026,Ri=1027,qa=1028,Ya=1029,Ii=1030,$a=1031;var Ka=1033,Er=33776,wr=33777,Ar=33778,Rr=33779,ja=35840,Za=35841,Ja=35842,Qa=35843,eo=36196,to=37492,no=37496,io=37488,so=37489,Ir=37490,ro=37491,ao=37808,oo=37809,lo=37810,co=37811,ho=37812,uo=37813,fo=37814,po=37815,mo=37816,go=37817,_o=37818,vo=37819,xo=37820,yo=37821,So=36492,bo=36494,Mo=36495,To=36283,Eo=36284,Cr=36285,wo=36286;var Fi=2300,ki=2301,da=2302,Sl=2303,bl=2400,Ml=2401,Tl=2402,Mu=2500;var Jl=0,Pr=1,ks=2,Tu=3200;var Ao=0,Eu=1,hi="",vt="srgb",Kt="srgb-linear",nr="linear",Qe="srgb";var fa=7680;var wu=519,Au=512,Ru=513,Iu=514,Ro=515,Cu=516,Pu=517,Io=518,Lu=519,Ql=35044;var ec="300 es",Tn=2e3,vs=2001;function Yd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function $d(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function xs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Du(){let s=xs("canvas");return s.style.display="block",s}var ph={},ys=null;function ir(...s){let e="THREE."+s.shift();ys?ys("log",e,...s):console.log(e,...s)}function Uu(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Te(...s){s=Uu(s);let e="THREE."+s.shift();if(ys)ys("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Pe(...s){s=Uu(s);let e="THREE."+s.shift();if(ys)ys("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Oi(...s){let e=s.join(" ");e in ph||(ph[e]=!0,Te(...s))}function Nu(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ou={[ma]:ga,[_a]:ya,[va]:Sa,[gs]:xa,[ga]:ma,[ya]:_a,[Sa]:va,[xa]:gs},On=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mh=1234567,er=Math.PI/180,Bi=180/Math.PI;function En(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zt[s&255]+zt[s>>8&255]+zt[s>>16&255]+zt[s>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]).toLowerCase()}function We(s,e,t){return Math.max(e,Math.min(t,s))}function tc(s,e){return(s%e+e)%e}function Kd(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function jd(s,e,t){return s!==e?(t-s)/(e-s):0}function tr(s,e,t){return(1-t)*s+t*e}function Zd(s,e,t,n){return tr(s,e,1-Math.exp(-t*n))}function Jd(s,e=1){return e-Math.abs(tc(s,e*2)-e)}function Qd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function ef(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function tf(s,e){return s+Math.floor(Math.random()*(e-s+1))}function nf(s,e){return s+Math.random()*(e-s)}function sf(s){return s*(.5-Math.random())}function rf(s){s!==void 0&&(mh=s);let e=mh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function af(s){return s*er}function of(s){return s*Bi}function lf(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function cf(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function hf(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function uf(s,e,t,n,i){let r=Math.cos,o=Math.sin,c=r(t/2),h=o(t/2),u=r((e+n)/2),a=o((e+n)/2),l=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(c*a,h*l,h*d,c*u);break;case"YZY":s.set(h*d,c*a,h*l,c*u);break;case"ZXZ":s.set(h*l,h*d,c*a,c*u);break;case"XZX":s.set(c*a,h*p,h*f,c*u);break;case"YXY":s.set(h*f,c*a,h*p,c*u);break;case"ZYZ":s.set(h*p,h*f,c*a,c*u);break;default:Te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Mn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:case Uint8ClampedArray:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function tt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Vt={DEG2RAD:er,RAD2DEG:Bi,generateUUID:En,clamp:We,euclideanModulo:tc,mapLinear:Kd,inverseLerp:jd,lerp:tr,damp:Zd,pingpong:Jd,smoothstep:Qd,smootherstep:ef,randInt:tf,randFloat:nf,randFloatSpread:sf,seededRandom:rf,degToRad:af,radToDeg:of,isPowerOfTwo:lf,ceilPowerOfTwo:cf,floorPowerOfTwo:hf,setQuaternionFromProperEuler:uf,normalize:tt,denormalize:Mn},Ue=class s{static{s.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},cn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,c){let h=n[i+0],u=n[i+1],a=n[i+2],l=n[i+3],d=r[o+0],f=r[o+1],p=r[o+2],_=r[o+3];if(l!==_||h!==d||u!==f||a!==p){let m=h*d+u*f+a*p+l*_;m<0&&(d=-d,f=-f,p=-p,_=-_,m=-m);let g=1-c;if(m<.9995){let S=Math.acos(m),E=Math.sin(S);g=Math.sin(g*S)/E,c=Math.sin(c*S)/E,h=h*g+d*c,u=u*g+f*c,a=a*g+p*c,l=l*g+_*c}else{h=h*g+d*c,u=u*g+f*c,a=a*g+p*c,l=l*g+_*c;let S=1/Math.sqrt(h*h+u*u+a*a+l*l);h*=S,u*=S,a*=S,l*=S}}e[t]=h,e[t+1]=u,e[t+2]=a,e[t+3]=l}static multiplyQuaternionsFlat(e,t,n,i,r,o){let c=n[i],h=n[i+1],u=n[i+2],a=n[i+3],l=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=c*p+a*l+h*f-u*d,e[t+1]=h*p+a*d+u*l-c*f,e[t+2]=u*p+a*f+c*d-h*l,e[t+3]=a*p-c*l-h*d-u*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,c=Math.cos,h=Math.sin,u=c(n/2),a=c(i/2),l=c(r/2),d=h(n/2),f=h(i/2),p=h(r/2);switch(o){case"XYZ":this._x=d*a*l+u*f*p,this._y=u*f*l-d*a*p,this._z=u*a*p+d*f*l,this._w=u*a*l-d*f*p;break;case"YXZ":this._x=d*a*l+u*f*p,this._y=u*f*l-d*a*p,this._z=u*a*p-d*f*l,this._w=u*a*l+d*f*p;break;case"ZXY":this._x=d*a*l-u*f*p,this._y=u*f*l+d*a*p,this._z=u*a*p+d*f*l,this._w=u*a*l-d*f*p;break;case"ZYX":this._x=d*a*l-u*f*p,this._y=u*f*l+d*a*p,this._z=u*a*p-d*f*l,this._w=u*a*l+d*f*p;break;case"YZX":this._x=d*a*l+u*f*p,this._y=u*f*l+d*a*p,this._z=u*a*p-d*f*l,this._w=u*a*l-d*f*p;break;case"XZY":this._x=d*a*l-u*f*p,this._y=u*f*l-d*a*p,this._z=u*a*p+d*f*l,this._w=u*a*l+d*f*p;break;default:Te("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],c=t[5],h=t[9],u=t[2],a=t[6],l=t[10],d=n+c+l;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(a-h)*f,this._y=(r-u)*f,this._z=(o-i)*f}else if(n>c&&n>l){let f=2*Math.sqrt(1+n-c-l);this._w=(a-h)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+u)/f}else if(c>l){let f=2*Math.sqrt(1+c-n-l);this._w=(r-u)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(h+a)/f}else{let f=2*Math.sqrt(1+l-n-c);this._w=(o-i)/f,this._x=(r+u)/f,this._y=(h+a)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,c=t._x,h=t._y,u=t._z,a=t._w;return this._x=n*a+o*c+i*u-r*h,this._y=i*a+o*h+r*c-n*u,this._z=r*a+o*u+n*h-i*c,this._w=o*a-n*c-i*h-r*u,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,c=this.dot(e);c<0&&(n=-n,i=-i,r=-r,o=-o,c=-c);let h=1-t;if(c<.9995){let u=Math.acos(c),a=Math.sin(u);h=Math.sin(h*u)/a,t=Math.sin(t*u)/a,this._x=this._x*h+n*t,this._y=this._y*h+i*t,this._z=this._z*h+r*t,this._w=this._w*h+o*t,this._onChangeCallback()}else this._x=this._x*h+n*t,this._y=this._y*h+i*t,this._z=this._z*h+r*t,this._w=this._w*h+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class s{static{s.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,c=e.z,h=e.w,u=2*(o*i-c*n),a=2*(c*t-r*i),l=2*(r*n-o*t);return this.x=t+h*u+o*l-c*a,this.y=n+h*a+c*u-r*l,this.z=i+h*l+r*a-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,c=t.y,h=t.z;return this.x=i*h-r*c,this.y=r*o-n*h,this.z=n*c-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jo.copy(this).projectOnVector(e),this.sub(jo)}reflect(e){return this.sub(jo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jo=new R,gh=new cn,Le=class s{static{s.prototype.isMatrix3=!0}constructor(e,t,n,i,r,o,c,h,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,c,h,u)}set(e,t,n,i,r,o,c,h,u){let a=this.elements;return a[0]=e,a[1]=i,a[2]=c,a[3]=t,a[4]=r,a[5]=h,a[6]=n,a[7]=o,a[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],c=n[3],h=n[6],u=n[1],a=n[4],l=n[7],d=n[2],f=n[5],p=n[8],_=i[0],m=i[3],g=i[6],S=i[1],E=i[4],y=i[7],b=i[2],T=i[5],A=i[8];return r[0]=o*_+c*S+h*b,r[3]=o*m+c*E+h*T,r[6]=o*g+c*y+h*A,r[1]=u*_+a*S+l*b,r[4]=u*m+a*E+l*T,r[7]=u*g+a*y+l*A,r[2]=d*_+f*S+p*b,r[5]=d*m+f*E+p*T,r[8]=d*g+f*y+p*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],c=e[5],h=e[6],u=e[7],a=e[8];return t*o*a-t*c*u-n*r*a+n*c*h+i*r*u-i*o*h}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],c=e[5],h=e[6],u=e[7],a=e[8],l=a*o-c*u,d=c*h-a*r,f=u*r-o*h,p=t*l+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=l*_,e[1]=(i*u-a*n)*_,e[2]=(c*n-i*o)*_,e[3]=d*_,e[4]=(a*t-i*h)*_,e[5]=(i*r-c*t)*_,e[6]=f*_,e[7]=(n*h-u*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,c){let h=Math.cos(r),u=Math.sin(r);return this.set(n*h,n*u,-n*(h*o+u*c)+o+e,-i*u,i*h,-i*(-u*o+h*c)+c+t,0,0,1),this}scale(e,t){return Oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zo.makeScale(e,t)),this}rotate(e){return Oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zo.makeRotation(-e)),this}translate(e,t){return Oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Zo=new Le,_h=new Le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vh=new Le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function df(){let s={enabled:!0,workingColorSpace:Kt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Qe&&(i.r=ei(i.r),i.g=ei(i.g),i.b=ei(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Qe&&(i.r=ms(i.r),i.g=ms(i.g),i.b=ms(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===hi?nr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Oi("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Oi("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Kt]:{primaries:e,whitePoint:n,transfer:nr,toXYZ:_h,fromXYZ:vh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:e,whitePoint:n,transfer:Qe,toXYZ:_h,fromXYZ:vh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}}),s}var Be=df();function ei(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ms(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ts,ba=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ts===void 0&&(ts=xs("canvas")),ts.width=e.width,ts.height=e.height;let i=ts.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ts}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ei(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ei(t[n]/255)*255):t[n]=ei(t[n]);return{data:t,width:e.width,height:e.height}}else return Te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ff=0,Ss=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=En(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,c=i.length;o<c;o++)i[o].isDataTexture?r.push(Jo(i[o].image)):r.push(Jo(i[o]))}else r=Jo(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Jo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ba.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Te("Texture: Unable to serialize Texture."),{})}var pf=0,Qo=new R,Ut=class s extends On{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=gn,i=gn,r=Mt,o=Rn,c=fn,h=rn,u=s.DEFAULT_ANISOTROPY,a=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=En(),this.name="",this.source=new Ss(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=h,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=a,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Qo).x}get height(){return this.source.getSize(Qo).y}get depth(){return this.source.getSize(Qo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Te(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Te(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ln:e.x=e.x-Math.floor(e.x);break;case gn:e.x=e.x<0?0:1;break;case _s:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ln:e.y=e.y-Math.floor(e.y);break;case gn:e.y=e.y<0?0:1;break;case _s:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=Xl;Ut.DEFAULT_ANISOTROPY=1;var it=class s{static{s.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,h=e.elements,u=h[0],a=h[4],l=h[8],d=h[1],f=h[5],p=h[9],_=h[2],m=h[6],g=h[10];if(Math.abs(a-d)<.01&&Math.abs(l-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(a+d)<.1&&Math.abs(l+_)<.1&&Math.abs(p+m)<.1&&Math.abs(u+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(u+1)/2,y=(f+1)/2,b=(g+1)/2,T=(a+d)/4,A=(l+_)/4,v=(p+m)/4;return E>y&&E>b?E<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(E),i=T/n,r=A/n):y>b?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=T/i,r=v/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=A/r,i=v/r),this.set(n,i,r,t),this}let S=Math.sqrt((m-p)*(m-p)+(l-_)*(l-_)+(d-a)*(d-a));return Math.abs(S)<.001&&(S=1),this.x=(m-p)/S,this.y=(l-_)/S,this.z=(d-a)/S,this.w=Math.acos((u+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ma=class extends On{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t),this.textures=[];let i={width:e,height:t,depth:n.depth},r=new Ut(i),o=n.count;for(let c=0;c<o;c++)this.textures[c]=r.clone(),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Mt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ss(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qt=class extends Ma{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sr=class extends Ut{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=bt,this.minFilter=bt,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ta=class extends Ut{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=bt,this.minFilter=bt,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ne=class s{static{s.prototype.isMatrix4=!0}constructor(e,t,n,i,r,o,c,h,u,a,l,d,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,c,h,u,a,l,d,f,p,_,m)}set(e,t,n,i,r,o,c,h,u,a,l,d,f,p,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=c,g[13]=h,g[2]=u,g[6]=a,g[10]=l,g[14]=d,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/ns.setFromMatrixColumn(e,0).length(),r=1/ns.setFromMatrixColumn(e,1).length(),o=1/ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),c=Math.sin(n),h=Math.cos(i),u=Math.sin(i),a=Math.cos(r),l=Math.sin(r);if(e.order==="XYZ"){let d=o*a,f=o*l,p=c*a,_=c*l;t[0]=h*a,t[4]=-h*l,t[8]=u,t[1]=f+p*u,t[5]=d-_*u,t[9]=-c*h,t[2]=_-d*u,t[6]=p+f*u,t[10]=o*h}else if(e.order==="YXZ"){let d=h*a,f=h*l,p=u*a,_=u*l;t[0]=d+_*c,t[4]=p*c-f,t[8]=o*u,t[1]=o*l,t[5]=o*a,t[9]=-c,t[2]=f*c-p,t[6]=_+d*c,t[10]=o*h}else if(e.order==="ZXY"){let d=h*a,f=h*l,p=u*a,_=u*l;t[0]=d-_*c,t[4]=-o*l,t[8]=p+f*c,t[1]=f+p*c,t[5]=o*a,t[9]=_-d*c,t[2]=-o*u,t[6]=c,t[10]=o*h}else if(e.order==="ZYX"){let d=o*a,f=o*l,p=c*a,_=c*l;t[0]=h*a,t[4]=p*u-f,t[8]=d*u+_,t[1]=h*l,t[5]=_*u+d,t[9]=f*u-p,t[2]=-u,t[6]=c*h,t[10]=o*h}else if(e.order==="YZX"){let d=o*h,f=o*u,p=c*h,_=c*u;t[0]=h*a,t[4]=_-d*l,t[8]=p*l+f,t[1]=l,t[5]=o*a,t[9]=-c*a,t[2]=-u*a,t[6]=f*l+p,t[10]=d-_*l}else if(e.order==="XZY"){let d=o*h,f=o*u,p=c*h,_=c*u;t[0]=h*a,t[4]=-l,t[8]=u*a,t[1]=d*l+_,t[5]=o*a,t[9]=f*l-p,t[2]=p*l-f,t[6]=c*a,t[10]=_*l+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mf,e,gf)}lookAt(e,t,n){let i=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),pi.crossVectors(n,an),pi.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),pi.crossVectors(n,an)),pi.normalize(),zr.crossVectors(an,pi),i[0]=pi.x,i[4]=zr.x,i[8]=an.x,i[1]=pi.y,i[5]=zr.y,i[9]=an.y,i[2]=pi.z,i[6]=zr.z,i[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],c=n[4],h=n[8],u=n[12],a=n[1],l=n[5],d=n[9],f=n[13],p=n[2],_=n[6],m=n[10],g=n[14],S=n[3],E=n[7],y=n[11],b=n[15],T=i[0],A=i[4],v=i[8],w=i[12],C=i[1],N=i[5],F=i[9],B=i[13],L=i[2],O=i[6],W=i[10],X=i[14],ne=i[3],Y=i[7],Q=i[11],te=i[15];return r[0]=o*T+c*C+h*L+u*ne,r[4]=o*A+c*N+h*O+u*Y,r[8]=o*v+c*F+h*W+u*Q,r[12]=o*w+c*B+h*X+u*te,r[1]=a*T+l*C+d*L+f*ne,r[5]=a*A+l*N+d*O+f*Y,r[9]=a*v+l*F+d*W+f*Q,r[13]=a*w+l*B+d*X+f*te,r[2]=p*T+_*C+m*L+g*ne,r[6]=p*A+_*N+m*O+g*Y,r[10]=p*v+_*F+m*W+g*Q,r[14]=p*w+_*B+m*X+g*te,r[3]=S*T+E*C+y*L+b*ne,r[7]=S*A+E*N+y*O+b*Y,r[11]=S*v+E*F+y*W+b*Q,r[15]=S*w+E*B+y*X+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],c=e[5],h=e[9],u=e[13],a=e[2],l=e[6],d=e[10],f=e[14],p=e[3],_=e[7],m=e[11],g=e[15],S=h*f-u*d,E=c*f-u*l,y=c*d-h*l,b=o*f-u*a,T=o*d-h*a,A=o*l-c*a;return t*(_*S-m*E+g*y)-n*(p*S-m*b+g*T)+i*(p*E-_*b+g*A)-r*(p*y-_*T+m*A)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],c=e[9],h=e[2],u=e[6],a=e[10];return t*(o*a-c*u)-n*(r*a-c*h)+i*(r*u-o*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],c=e[5],h=e[6],u=e[7],a=e[8],l=e[9],d=e[10],f=e[11],p=e[12],_=e[13],m=e[14],g=e[15],S=t*c-n*o,E=t*h-i*o,y=t*u-r*o,b=n*h-i*c,T=n*u-r*c,A=i*u-r*h,v=a*_-l*p,w=a*m-d*p,C=a*g-f*p,N=l*m-d*_,F=l*g-f*_,B=d*g-f*m,L=S*B-E*F+y*N+b*C-T*w+A*v;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/L;return e[0]=(c*B-h*F+u*N)*O,e[1]=(i*F-n*B-r*N)*O,e[2]=(_*A-m*T+g*b)*O,e[3]=(d*T-l*A-f*b)*O,e[4]=(h*C-o*B-u*w)*O,e[5]=(t*B-i*C+r*w)*O,e[6]=(m*y-p*A-g*E)*O,e[7]=(a*A-d*y+f*E)*O,e[8]=(o*F-c*C+u*v)*O,e[9]=(n*C-t*F-r*v)*O,e[10]=(p*T-_*y+g*S)*O,e[11]=(l*y-a*T-f*S)*O,e[12]=(c*w-o*N-h*v)*O,e[13]=(t*N-n*w+i*v)*O,e[14]=(_*E-p*b-m*S)*O,e[15]=(a*b-l*E+d*S)*O,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,c=e.y,h=e.z,u=r*o,a=r*c;return this.set(u*o+n,u*c-i*h,u*h+i*c,0,u*c+i*h,a*c+n,a*h-i*o,0,u*h-i*c,a*h+i*o,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,c=t._z,h=t._w,u=r+r,a=o+o,l=c+c,d=r*u,f=r*a,p=r*l,_=o*a,m=o*l,g=c*l,S=h*u,E=h*a,y=h*l,b=n.x,T=n.y,A=n.z;return i[0]=(1-(_+g))*b,i[1]=(f+y)*b,i[2]=(p-E)*b,i[3]=0,i[4]=(f-y)*T,i[5]=(1-(d+g))*T,i[6]=(m+S)*T,i[7]=0,i[8]=(p+E)*A,i[9]=(m-S)*A,i[10]=(1-(d+_))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=ns.set(i[0],i[1],i[2]).length(),c=ns.set(i[4],i[5],i[6]).length(),h=ns.set(i[8],i[9],i[10]).length();r<0&&(o=-o),yn.copy(this);let u=1/o,a=1/c,l=1/h;return yn.elements[0]*=u,yn.elements[1]*=u,yn.elements[2]*=u,yn.elements[4]*=a,yn.elements[5]*=a,yn.elements[6]*=a,yn.elements[8]*=l,yn.elements[9]*=l,yn.elements[10]*=l,t.setFromRotationMatrix(yn),n.x=o,n.y=c,n.z=h,this}makePerspective(e,t,n,i,r,o,c=Tn,h=!1){let u=this.elements,a=2*r/(t-e),l=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),p,_;if(h)p=r/(o-r),_=o*r/(o-r);else if(c===Tn)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(c===vs)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return u[0]=a,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=l,u[9]=f,u[13]=0,u[2]=0,u[6]=0,u[10]=p,u[14]=_,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,i,r,o,c=Tn,h=!1){let u=this.elements,a=2/(t-e),l=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),p,_;if(h)p=1/(o-r),_=o/(o-r);else if(c===Tn)p=-2/(o-r),_=-(o+r)/(o-r);else if(c===vs)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return u[0]=a,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=l,u[9]=0,u[13]=f,u[2]=0,u[6]=0,u[10]=p,u[14]=_,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ns=new R,yn=new Ne,mf=new R(0,0,0),gf=new R(1,1,1),pi=new R,zr=new R,an=new R,xh=new Ne,yh=new cn,ti=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],c=i[8],h=i[1],u=i[5],a=i[9],l=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(We(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-a,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-We(a,-1,1)),Math.abs(a)<.9999999?(this._y=Math.atan2(c,f),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-l,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-l,f),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-We(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(We(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-a,u),this._y=Math.atan2(-l,r)):(this._x=0,this._y=Math.atan2(c,f));break;case"XZY":this._z=Math.asin(-We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-a,f),this._y=0);break;default:Te("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yh.setFromEuler(this),this.setFromQuaternion(yh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var bs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_f=0,Sh=new R,is=new cn,$n=new Ne,Gr=new R,qs=new R,vf=new R,xf=new cn,bh=new R(1,0,0),Mh=new R(0,1,0),Th=new R(0,0,1),Eh={type:"added"},yf={type:"removed"},ss={type:"childadded",child:null},el={type:"childremoved",child:null},xt=class s extends On{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=En(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new R,t=new ti,n=new cn,i=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ne},normalMatrix:{value:new Le}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.multiply(is),this}rotateOnWorldAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.premultiply(is),this}rotateX(e){return this.rotateOnAxis(bh,e)}rotateY(e){return this.rotateOnAxis(Mh,e)}rotateZ(e){return this.rotateOnAxis(Th,e)}translateOnAxis(e,t){return Sh.copy(e).applyQuaternion(this.quaternion),this.position.add(Sh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bh,e)}translateY(e){return this.translateOnAxis(Mh,e)}translateZ(e){return this.translateOnAxis(Th,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Gr.copy(e):Gr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(qs,Gr,this.up):$n.lookAt(Gr,qs,this.up),this.quaternion.setFromRotationMatrix($n),i&&($n.extractRotation(i.matrixWorld),is.setFromRotationMatrix($n),this.quaternion.premultiply(is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Pe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Eh),ss.child=e,this.dispatchEvent(ss),ss.child=null):Pe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yf),el.child=e,this.dispatchEvent(el),el.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$n.multiply(e.parent.matrixWorld)),e.applyMatrix4($n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Eh),ss.child=e,this.dispatchEvent(ss),ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,e,vf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,xf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,c=r.length;o<c;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(c=>({...c})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(c,h){return c[h.uuid]===void 0&&(c[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let h=c.shapes;if(Array.isArray(h))for(let u=0,a=h.length;u<a;u++){let l=h[u];r(e.shapes,l)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let h=0,u=this.material.length;h<u;h++)c.push(r(e.materials,this.material[h]));i.material=c}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let c=0;c<this.children.length;c++)i.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let c=0;c<this.animations.length;c++){let h=this.animations[c];i.animations.push(r(e.animations,h))}}if(t){let c=o(e.geometries),h=o(e.materials),u=o(e.textures),a=o(e.images),l=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);c.length>0&&(n.geometries=c),h.length>0&&(n.materials=h),u.length>0&&(n.textures=u),a.length>0&&(n.images=a),l.length>0&&(n.shapes=l),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(c){let h=[];for(let u in c){let a=c[u];delete a.metadata,h.push(a)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};xt.DEFAULT_UP=new R(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var nt=class extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sf={type:"move"},Ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,c=this._targetRay,h=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),g=this._getHandJoint(u,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let a=u.joints["index-finger-tip"],l=u.joints["thumb-tip"],d=a.position.distanceTo(l.position),f=.02,p=.005;u.inputState.pinching&&d>f+p?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=f-p&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(c.matrix.fromArray(i.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,i.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(i.linearVelocity)):c.hasLinearVelocity=!1,i.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(i.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Sf)))}return c!==null&&(c.visible=i!==null),h!==null&&(h.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Vr={h:0,s:0,l:0};function tl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Be.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Be.workingColorSpace){return this.r=e,this.g=t,this.b=n,Be.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Be.workingColorSpace){if(e=tc(e,1),t=We(t,0,1),n=We(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=tl(o,r,e+1/3),this.g=tl(o,r,e),this.b=tl(o,r,e-1/3)}return Be.colorSpaceToWorking(this,i),this}setStyle(e,t=vt){function n(r){r!==void 0&&parseFloat(r)<1&&Te("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],c=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Te("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Te("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){let n=Fu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Te("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return Be.workingToColorSpace(Gt.copy(this),e),Math.round(We(Gt.r*255,0,255))*65536+Math.round(We(Gt.g*255,0,255))*256+Math.round(We(Gt.b*255,0,255))}getHexString(e=vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Be.workingColorSpace){Be.workingToColorSpace(Gt.copy(this),t);let n=Gt.r,i=Gt.g,r=Gt.b,o=Math.max(n,i,r),c=Math.min(n,i,r),h,u,a=(c+o)/2;if(c===o)h=0,u=0;else{let l=o-c;switch(u=a<=.5?l/(o+c):l/(2-o-c),o){case n:h=(i-r)/l+(i<r?6:0);break;case i:h=(r-n)/l+2;break;case r:h=(n-i)/l+4;break}h/=6}return e.h=h,e.s=u,e.l=a,e}getRGB(e,t=Be.workingColorSpace){return Be.workingToColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=vt){Be.workingToColorSpace(Gt.copy(this),e);let t=Gt.r,n=Gt.g,i=Gt.b;return e!==vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(Vr);let n=tr(mi.h,Vr.h,t),i=tr(mi.s,Vr.s,t),r=tr(mi.l,Vr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gt=new ge;ge.NAMES=Fu;var rr=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ge(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ar=class extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Sn=new R,Kn=new R,nl=new R,jn=new R,rs=new R,as=new R,wh=new R,il=new R,sl=new R,rl=new R,al=new it,ol=new it,ll=new it,yi=class s{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Sn.subVectors(e,t),i.cross(Sn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Sn.subVectors(i,t),Kn.subVectors(n,t),nl.subVectors(e,t);let o=Sn.dot(Sn),c=Sn.dot(Kn),h=Sn.dot(nl),u=Kn.dot(Kn),a=Kn.dot(nl),l=o*u-c*c;if(l===0)return r.set(0,0,0),null;let d=1/l,f=(u*h-c*a)*d,p=(o*a-c*h)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(e,t,n,i,r,o,c,h){return this.getBarycoord(e,t,n,i,jn)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,jn.x),h.addScaledVector(o,jn.y),h.addScaledVector(c,jn.z),h)}static getInterpolatedAttribute(e,t,n,i,r,o){return al.setScalar(0),ol.setScalar(0),ll.setScalar(0),al.fromBufferAttribute(e,t),ol.fromBufferAttribute(e,n),ll.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(al,r.x),o.addScaledVector(ol,r.y),o.addScaledVector(ll,r.z),o}static isFrontFacing(e,t,n,i){return Sn.subVectors(n,t),Kn.subVectors(e,t),Sn.cross(Kn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),Sn.cross(Kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,c;rs.subVectors(i,n),as.subVectors(r,n),il.subVectors(e,n);let h=rs.dot(il),u=as.dot(il);if(h<=0&&u<=0)return t.copy(n);sl.subVectors(e,i);let a=rs.dot(sl),l=as.dot(sl);if(a>=0&&l<=a)return t.copy(i);let d=h*l-a*u;if(d<=0&&h>=0&&a<=0)return o=h/(h-a),t.copy(n).addScaledVector(rs,o);rl.subVectors(e,r);let f=rs.dot(rl),p=as.dot(rl);if(p>=0&&f<=p)return t.copy(r);let _=f*u-h*p;if(_<=0&&u>=0&&p<=0)return c=u/(u-p),t.copy(n).addScaledVector(as,c);let m=a*p-f*l;if(m<=0&&l-a>=0&&f-p>=0)return wh.subVectors(r,i),c=(l-a)/(l-a+(f-p)),t.copy(i).addScaledVector(wh,c);let g=1/(m+_+d);return o=_*g,c=d*g,t.copy(n).addScaledVector(rs,o).addScaledVector(as,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hn=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,c=r.count;o<c;o++)e.isMesh===!0?e.getVertexPosition(o,bn):bn.fromBufferAttribute(r,o),bn.applyMatrix4(e.matrixWorld),this.expandByPoint(bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wr.copy(n.boundingBox)),Wr.applyMatrix4(e.matrixWorld),this.union(Wr)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bn),bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ys),Xr.subVectors(this.max,Ys),os.subVectors(e.a,Ys),ls.subVectors(e.b,Ys),cs.subVectors(e.c,Ys),gi.subVectors(ls,os),_i.subVectors(cs,ls),Li.subVectors(os,cs);let t=[0,-gi.z,gi.y,0,-_i.z,_i.y,0,-Li.z,Li.y,gi.z,0,-gi.x,_i.z,0,-_i.x,Li.z,0,-Li.x,-gi.y,gi.x,0,-_i.y,_i.x,0,-Li.y,Li.x,0];return!cl(t,os,ls,cs,Xr)||(t=[1,0,0,0,1,0,0,0,1],!cl(t,os,ls,cs,Xr))?!1:(qr.crossVectors(gi,_i),t=[qr.x,qr.y,qr.z],cl(t,os,ls,cs,Xr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zn=[new R,new R,new R,new R,new R,new R,new R,new R],bn=new R,Wr=new hn,os=new R,ls=new R,cs=new R,gi=new R,_i=new R,Li=new R,Ys=new R,Xr=new R,qr=new R,Di=new R;function cl(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Di.fromArray(s,r);let c=i.x*Math.abs(Di.x)+i.y*Math.abs(Di.y)+i.z*Math.abs(Di.z),h=e.dot(Di),u=t.dot(Di),a=n.dot(Di);if(Math.max(-Math.max(h,u,a),Math.min(h,u,a))>c)return!1}return!0}var At=new R,Yr=new Ue,bf=0,mt=class extends On{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ql,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yr.fromBufferAttribute(this,t),Yr.applyMatrix3(e),this.setXY(t,Yr.x,Yr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=tt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Mn(t,this.array)),t}setX(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Mn(t,this.array)),t}setY(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Mn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Mn(t,this.array)),t}setW(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),i=tt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),i=tt(i,this.array),r=tt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var or=class extends mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var lr=class extends mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ct=class extends mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Mf=new hn,$s=new R,hl=new R,en=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Mf.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$s.subVectors(e,this.center);let t=$s.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector($s,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($s.copy(e.center).add(hl)),this.expandByPoint($s.copy(e.center).sub(hl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Tf=0,mn=new Ne,ul=new xt,hs=new R,on=new hn,Ks=new hn,Dt=new R,gt=class s extends On{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=En(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yd(e)?lr:or)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Le().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,n){return mn.makeTranslation(e,t,n),this.applyMatrix4(mn),this}scale(e,t,n){return mn.makeScale(e,t,n),this.applyMatrix4(mn),this}lookAt(e){return ul.lookAt(e),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new en);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(on.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let c=t[r];Ks.setFromBufferAttribute(c),this.morphTargetsRelative?(Dt.addVectors(on.min,Ks.min),on.expandByPoint(Dt),Dt.addVectors(on.max,Ks.max),on.expandByPoint(Dt)):(on.expandByPoint(Ks.min),on.expandByPoint(Ks.max))}on.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Dt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Dt));if(t)for(let r=0,o=t.length;r<o;r++){let c=t[r],h=this.morphTargetsRelative;for(let u=0,a=c.count;u<a;u++)Dt.fromBufferAttribute(c,u),h&&(hs.fromBufferAttribute(e,u),Dt.add(hs)),i=Math.max(i,n.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new mt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let c=[],h=[];for(let v=0;v<n.count;v++)c[v]=new R,h[v]=new R;let u=new R,a=new R,l=new R,d=new Ue,f=new Ue,p=new Ue,_=new R,m=new R;function g(v,w,C){u.fromBufferAttribute(n,v),a.fromBufferAttribute(n,w),l.fromBufferAttribute(n,C),d.fromBufferAttribute(r,v),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,C),a.sub(u),l.sub(u),f.sub(d),p.sub(d);let N=1/(f.x*p.y-p.x*f.y);isFinite(N)&&(_.copy(a).multiplyScalar(p.y).addScaledVector(l,-f.y).multiplyScalar(N),m.copy(l).multiplyScalar(f.x).addScaledVector(a,-p.x).multiplyScalar(N),c[v].add(_),c[w].add(_),c[C].add(_),h[v].add(m),h[w].add(m),h[C].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let v=0,w=S.length;v<w;++v){let C=S[v],N=C.start,F=C.count;for(let B=N,L=N+F;B<L;B+=3)g(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let E=new R,y=new R,b=new R,T=new R;function A(v){b.fromBufferAttribute(i,v),T.copy(b);let w=c[v];E.copy(w),E.sub(b.multiplyScalar(b.dot(w))).normalize(),y.crossVectors(T,w);let N=y.dot(h[v])<0?-1:1;o.setXYZW(v,E.x,E.y,E.z,N)}for(let v=0,w=S.length;v<w;++v){let C=S[v],N=C.start,F=C.count;for(let B=N,L=N+F;B<L;B+=3)A(e.getX(B+0)),A(e.getX(B+1)),A(e.getX(B+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new R,r=new R,o=new R,c=new R,h=new R,u=new R,a=new R,l=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),a.subVectors(o,r),l.subVectors(i,r),a.cross(l),c.fromBufferAttribute(n,p),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,m),c.add(a),h.add(a),u.add(a),n.setXYZ(p,c.x,c.y,c.z),n.setXYZ(_,h.x,h.y,h.z),n.setXYZ(m,u.x,u.y,u.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),a.subVectors(o,r),l.subVectors(i,r),a.cross(l),n.setXYZ(d+0,a.x,a.y,a.z),n.setXYZ(d+1,a.x,a.y,a.z),n.setXYZ(d+2,a.x,a.y,a.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(c,h){let u=c.array,a=c.itemSize,l=c.normalized,d=new u.constructor(h.length*a),f=0,p=0;for(let _=0,m=h.length;_<m;_++){c.isInterleavedBufferAttribute?f=h[_]*c.data.stride+c.offset:f=h[_]*a;for(let g=0;g<a;g++)d[p++]=u[f++]}return new mt(d,a,l)}if(this.index===null)return Te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let c in i){let h=i[c],u=e(h,n);t.setAttribute(c,u)}let r=this.morphAttributes;for(let c in r){let h=[],u=r[c];for(let a=0,l=u.length;a<l;a++){let d=u[a],f=e(d,n);h.push(f)}t.morphAttributes[c]=h}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let u in h)h[u]!==void 0&&(e[u]=h[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let u=n[h];e.data.attributes[h]=u.toJSON(e.data)}let i={},r=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],a=[];for(let l=0,d=u.length;l<d;l++){let f=u[l];a.push(f.toJSON(e.data))}a.length>0&&(i[h]=a,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let u in i){let a=i[u];this.setAttribute(u,a.clone(t))}let r=e.morphAttributes;for(let u in r){let a=[],l=r[u];for(let d=0,f=l.length;d<f;d++)a.push(l[d].clone(t));this.morphAttributes[u]=a}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let u=0,a=o.length;u<a;u++){let l=o[u];this.addGroup(l.start,l.count,l.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ts=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ql,this.updateRanges=[],this.version=0,this.uuid=En()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},Yt=new R,Es=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=tt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Mn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Mn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Mn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Mn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),i=tt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),i=tt(i,this.array),r=tt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ir("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ir("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},dl=new R,Ef=new R,wf=new Le,$t=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=dl.subVectors(n,t).cross(Ef.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(dl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wf.getNormalMatrix(e),i=this.coplanarPoint(dl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Af=0,tn=class extends On{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=En(),this.name="",this.type="Material",this.blending=Ds,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ol,this.blendDst=Fl,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fa,this.stencilZFail=fa,this.stencilZPass=fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Te(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Te(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let c in r){let h=r[c];delete h.metadata,o.push(h)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new $t().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ue().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Jn=new R,fl=new R,$r=new R,Kr=new R,Si=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jn.copy(this.origin).addScaledVector(this.direction,t),Jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){fl.copy(e).add(t).multiplyScalar(.5),$r.copy(t).sub(e).normalize(),Kr.copy(this.origin).sub(fl);let r=e.distanceTo(t)*.5,o=-this.direction.dot($r),c=Kr.dot(this.direction),h=-Kr.dot($r),u=Kr.lengthSq(),a=Math.abs(1-o*o),l,d,f,p;if(a>0)if(l=o*h-c,d=o*c-h,p=r*a,l>=0)if(d>=-p)if(d<=p){let _=1/a;l*=_,d*=_,f=l*(l+o*d+2*c)+d*(o*l+d+2*h)+u}else d=r,l=Math.max(0,-(o*d+c)),f=-l*l+d*(d+2*h)+u;else d=-r,l=Math.max(0,-(o*d+c)),f=-l*l+d*(d+2*h)+u;else d<=-p?(l=Math.max(0,-(-o*r+c)),d=l>0?-r:Math.min(Math.max(-r,-h),r),f=-l*l+d*(d+2*h)+u):d<=p?(l=0,d=Math.min(Math.max(-r,-h),r),f=d*(d+2*h)+u):(l=Math.max(0,-(o*r+c)),d=l>0?r:Math.min(Math.max(-r,-h),r),f=-l*l+d*(d+2*h)+u);else d=o>0?-r:r,l=Math.max(0,-(o*d+c)),f=-l*l+d*(d+2*h)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,l),i&&i.copy(fl).addScaledVector($r,d),f}intersectSphere(e,t){if(e.radius<0)return null;Jn.subVectors(e.center,this.origin);let n=Jn.dot(this.direction),i=Jn.dot(Jn)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),c=n-o,h=n+o;return h<0?null:c<0?this.at(h,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,c,h,u=1/this.direction.x,a=1/this.direction.y,l=1/this.direction.z,d=this.origin;return u>=0?(n=(e.min.x-d.x)*u,i=(e.max.x-d.x)*u):(n=(e.max.x-d.x)*u,i=(e.min.x-d.x)*u),a>=0?(r=(e.min.y-d.y)*a,o=(e.max.y-d.y)*a):(r=(e.max.y-d.y)*a,o=(e.min.y-d.y)*a),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),l>=0?(c=(e.min.z-d.z)*l,h=(e.max.z-d.z)*l):(c=(e.max.z-d.z)*l,h=(e.min.z-d.z)*l),n>h||c>i)||((c>n||n!==n)&&(n=c),(h<i||i!==i)&&(i=h),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Jn)!==null}intersectTriangle(e,t,n,i,r){let o=this.origin,c=this.direction,h=c.x,u=c.y,a=c.z,l=e.x-o.x,d=e.y-o.y,f=e.z-o.z,p=t.x-o.x,_=t.y-o.y,m=t.z-o.z,g=n.x-o.x,S=n.y-o.y,E=n.z-o.z,y=Math.abs(h),b=Math.abs(u),T=Math.abs(a),A,v,w,C,N,F,B,L,O,W,X,ne;if(y>=b&&y>=T?(w=h,F=l,O=p,ne=g,h>=0?(A=u,v=a,C=d,N=f,B=_,L=m,W=S,X=E):(A=a,v=u,C=f,N=d,B=m,L=_,W=E,X=S)):b>=T?(w=u,F=d,O=_,ne=S,u>=0?(A=a,v=h,C=f,N=l,B=m,L=p,W=E,X=g):(A=h,v=a,C=l,N=f,B=p,L=m,W=g,X=E)):(w=a,F=f,O=m,ne=E,a>=0?(A=h,v=u,C=l,N=d,B=p,L=_,W=g,X=S):(A=u,v=h,C=d,N=l,B=_,L=p,W=S,X=g)),w===0)return null;let Y=A/w,Q=v/w,te=1/w,Ie=C-Y*F,Ae=N-Q*F,ht=B-Y*O,qe=L-Q*O,je=W-Y*ne,$=X-Q*ne,J=je*qe-$*ht,xe=Ie*$-Ae*je,De=ht*Ae-qe*Ie;if(i){if(J<0||xe<0||De<0)return null}else if((J<0||xe<0||De<0)&&(J>0||xe>0||De>0))return null;let _e=J+xe+De;if(_e===0)return null;let He=te*(J*F+xe*O+De*ne);return(_e>0?He<0:He>0)?null:this.at(He/_e,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nt=class extends tn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ah=new Ne,Ui=new Si,jr=new en,Rh=new R,Zr=new R,Jr=new R,Qr=new R,pl=new R,ea=new R,Ih=new R,ta=new R,pe=class extends xt{constructor(e=new gt,t=new Nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let c=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let c=this.morphTargetInfluences;if(r&&c){ea.set(0,0,0);for(let h=0,u=r.length;h<u;h++){let a=c[h],l=r[h];a!==0&&(pl.fromBufferAttribute(l,e),o?ea.addScaledVector(pl,a):ea.addScaledVector(pl.sub(t),a))}t.add(ea)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(r),Ui.copy(e.ray).recast(e.near),!(jr.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(jr,Rh)===null||Ui.origin.distanceToSquared(Rh)>(e.far-e.near)**2))&&(Ah.copy(r).invert(),Ui.copy(e.ray).applyMatrix4(Ah),!(n.boundingBox!==null&&Ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ui)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,c=r.index,h=r.attributes.position,u=r.attributes.uv,a=r.attributes.uv1,l=r.attributes.normal,d=r.groups,f=r.drawRange;if(c!==null)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=o[m.materialIndex],S=Math.max(m.start,f.start),E=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=S,b=E;y<b;y+=3){let T=c.getX(y),A=c.getX(y+1),v=c.getX(y+2);i=na(this,g,e,n,u,a,l,T,A,v),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let S=c.getX(m),E=c.getX(m+1),y=c.getX(m+2);i=na(this,o,e,n,u,a,l,S,E,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(h!==void 0)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=o[m.materialIndex],S=Math.max(m.start,f.start),E=Math.min(h.count,Math.min(m.start+m.count,f.start+f.count));for(let y=S,b=E;y<b;y+=3){let T=y,A=y+1,v=y+2;i=na(this,g,e,n,u,a,l,T,A,v),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),_=Math.min(h.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let S=m,E=m+1,y=m+2;i=na(this,o,e,n,u,a,l,S,E,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Rf(s,e,t,n,i,r,o,c){let h;if(e.side===Zt?h=n.intersectTriangle(o,r,i,!0,c):h=n.intersectTriangle(i,r,o,e.side===Hn,c),h===null)return null;ta.copy(c),ta.applyMatrix4(s.matrixWorld);let u=t.ray.origin.distanceTo(ta);return u<t.near||u>t.far?null:{distance:u,point:ta.clone(),object:s}}function na(s,e,t,n,i,r,o,c,h,u){s.getVertexPosition(c,Zr),s.getVertexPosition(h,Jr),s.getVertexPosition(u,Qr);let a=Rf(s,e,t,n,Zr,Jr,Qr,Ih);if(a){let l=new R;yi.getBarycoord(Ih,Zr,Jr,Qr,l),i&&(a.uv=yi.getInterpolatedAttribute(i,c,h,u,l,new Ue)),r&&(a.uv1=yi.getInterpolatedAttribute(r,c,h,u,l,new Ue)),o&&(a.normal=yi.getInterpolatedAttribute(o,c,h,u,l,new R),a.normal.dot(n.direction)>0&&a.normal.multiplyScalar(-1));let d={a:c,b:h,c:u,normal:new R,materialIndex:0};yi.getNormal(Zr,Jr,Qr,d.normal),a.face=d,a.barycoord=l}return a}var js=new it,Ch=new it,Ph=new it,If=new it,Lh=new Ne,ia=new R,ml=new en,Dh=new Ne,gl=new Si,cr=class extends pe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=yl,this.bindMatrix=new Ne,this.bindMatrixInverse=new Ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new hn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ia),this.boundingBox.expandByPoint(ia)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new en),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ia),this.boundingSphere.expandByPoint(ia)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ml.copy(this.boundingSphere),ml.applyMatrix4(i),e.ray.intersectsSphere(ml)!==!1&&(Dh.copy(i).invert(),gl.copy(e.ray).applyMatrix4(Dh),!(this.boundingBox!==null&&gl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,gl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new it,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===yl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===bu?this.bindMatrixInverse.copy(this.bindMatrix).invert():Te("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Ch.fromBufferAttribute(i.attributes.skinIndex,e),Ph.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(js.copy(t),t.set(0,0,0,0)):(js.set(...t,1),t.set(0,0,0)),js.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Ph.getComponent(r);if(o!==0){let c=Ch.getComponent(r);Lh.multiplyMatrices(n.bones[c].matrixWorld,n.boneInverses[c]),t.addScaledVector(If.copy(js).applyMatrix4(Lh),o)}}return t.isVector4&&(t.w=js.w),t.applyMatrix4(this.bindMatrixInverse)}},ws=class extends xt{constructor(){super(),this.isBone=!0,this.type="Bone"}},As=class extends Ut{constructor(e=null,t=1,n=1,i,r,o,c,h,u=bt,a=bt,l,d){super(null,o,c,h,u,a,i,r,l,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Uh=new Ne,Cf=new Ne,hr=class s{constructor(e=[],t=[]){this.uuid=En(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Te("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ne)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ne;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let c=e[r]?e[r].matrixWorld:Cf;Uh.multiplyMatrices(c,t[r]),Uh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new As(t,e,e,fn,dn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(Te("Skeleton: No bone found with UUID:",r),o=new ws),this.bones.push(o),this.boneInverses.push(new Ne().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let c=n[i];e.boneInverses.push(c.toArray())}return e}},ni=class extends mt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},us=new Ne,Nh=new Ne,sa=[],Oh=new hn,Pf=new Ne,Zs=new pe,Js=new en,ur=class extends pe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ni(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Pf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,us),Oh.copy(e.boundingBox).applyMatrix4(us),this.boundingBox.union(Oh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new en),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,us),Js.copy(e.boundingSphere).applyMatrix4(us),this.boundingSphere.union(Js)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let c=0;c<n.length;c++)n[c]=i[o+c]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Zs.geometry=this.geometry,Zs.material=this.material,Zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Js.copy(this.boundingSphere),Js.applyMatrix4(n),e.ray.intersectsSphere(Js)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,us),Nh.multiplyMatrices(n,us),Zs.matrixWorld=Nh,Zs.raycast(e,sa);for(let o=0,c=sa.length;o<c;o++){let h=sa[o];h.instanceId=r,h.object=this,t.push(h)}sa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ni(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new As(new Float32Array(i*this.count),i,this.count,qa,dn));let r=this.morphTexture.source.data.data,o=0;for(let u=0;u<n.length;u++)o+=n[u];let c=this.geometry.morphTargetsRelative?1:1-o,h=i*e;return r[h]=c,r.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ni=new en,Lf=new Ue(.5,.5),ra=new R,Rs=class{constructor(e=new $t,t=new $t,n=new $t,i=new $t,r=new $t,o=new $t){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(i),c[4].copy(r),c[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tn,n=!1){let i=this.planes,r=e.elements,o=r[0],c=r[1],h=r[2],u=r[3],a=r[4],l=r[5],d=r[6],f=r[7],p=r[8],_=r[9],m=r[10],g=r[11],S=r[12],E=r[13],y=r[14],b=r[15];if(i[0].setComponents(u-o,f-a,g-p,b-S).normalize(),i[1].setComponents(u+o,f+a,g+p,b+S).normalize(),i[2].setComponents(u+c,f+l,g+_,b+E).normalize(),i[3].setComponents(u-c,f-l,g-_,b-E).normalize(),n)i[4].setComponents(h,d,m,y).normalize(),i[5].setComponents(u-h,f-d,g-m,b-y).normalize();else if(i[4].setComponents(u-h,f-d,g-m,b-y).normalize(),t===Tn)i[5].setComponents(u+h,f+d,g+m,b+y).normalize();else if(t===vs)i[5].setComponents(h,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ni.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(e){Ni.center.set(0,0,0);let t=Lf.distanceTo(e.center);return Ni.radius=.7071067811865476+t,Ni.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ra.x=i.normal.x>0?e.max.x:e.min.x,ra.y=i.normal.y>0?e.max.y:e.min.y,ra.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var bi=class extends tn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ea=new R,wa=new R,Fh=new Ne,Qs=new Si,aa=new en,_l=new R,kh=new R,Hi=class extends xt{constructor(e=new gt,t=new bi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Ea.fromBufferAttribute(t,i-1),wa.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ea.distanceTo(wa);e.setAttribute("lineDistance",new ct(n,1))}else Te("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(i),aa.radius+=r,e.ray.intersectsSphere(aa)===!1)return;Fh.copy(i).invert(),Qs.copy(e.ray).applyMatrix4(Fh);let c=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,u=this.isLineSegments?2:1,a=n.index,d=n.attributes.position;if(a!==null){let f=Math.max(0,o.start),p=Math.min(a.count,o.start+o.count);for(let _=f,m=p-1;_<m;_+=u){let g=a.getX(_),S=a.getX(_+1),E=oa(this,e,Qs,h,g,S,_);E&&t.push(E)}if(this.isLineLoop){let _=a.getX(p-1),m=a.getX(f),g=oa(this,e,Qs,h,_,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let _=f,m=p-1;_<m;_+=u){let g=oa(this,e,Qs,h,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){let _=oa(this,e,Qs,h,p-1,f,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let c=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function oa(s,e,t,n,i,r,o){let c=s.geometry.attributes.position;if(Ea.fromBufferAttribute(c,i),wa.fromBufferAttribute(c,r),t.distanceSqToSegment(Ea,wa,_l,kh)>n)return;_l.applyMatrix4(s.matrixWorld);let u=e.ray.origin.distanceTo(_l);if(!(u<e.near||u>e.far))return{distance:u,point:kh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Bh=new R,Hh=new R,zi=class extends Hi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Bh.fromBufferAttribute(t,i),Hh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Bh.distanceTo(Hh);e.setAttribute("lineDistance",new ct(n,1))}else Te("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},dr=class extends Hi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Fn=class extends tn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zh=new Ne,El=new Si,la=new en,ca=new R,ii=class extends xt{constructor(e=new gt,t=new Fn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(i),la.radius+=r,e.ray.intersectsSphere(la)===!1)return;zh.copy(i).invert(),El.copy(e.ray).applyMatrix4(zh);let c=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,u=n.index,l=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,_=f;p<_;p++){let m=u.getX(p);ca.fromBufferAttribute(l,m),Gh(ca,m,h,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let p=d,_=f;p<_;p++)ca.fromBufferAttribute(l,p),Gh(ca,p,h,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let c=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function Gh(s,e,t,n,i,r,o){let c=El.distanceSqToPoint(s);if(c<t){let h=new R;El.closestPointToPoint(s,h),h.applyMatrix4(n);let u=i.ray.origin.distanceTo(h);if(u<i.near||u>i.far)return;r.push({distance:u,distanceToRay:Math.sqrt(c),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var fr=class extends Ut{constructor(e=[],t=Ai,n,i,r,o,c,h,u,a){super(e,t,n,i,r,o,c,h,u,a),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Mi=class extends Ut{constructor(e,t,n=In,i,r,o,c=bt,h=bt,u,a=Nn,l=1){if(a!==Nn&&a!==Ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:l};super(d,i,r,o,c,h,a,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ss(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Aa=class extends Mi{constructor(e,t=In,n=Ai,i,r,o=bt,c=bt,h,u=Nn){let a={width:e,height:e,depth:1},l=[a,a,a,a,a,a];super(e,e,t,n,i,r,o,c,h,u),this.image=l,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pr=class extends Ut{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},jt=class s extends gt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let c=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let h=[],u=[],a=[],l=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(h),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(a,3)),this.setAttribute("uv",new ct(l,2));function p(_,m,g,S,E,y,b,T,A,v,w){let C=y/A,N=b/v,F=y/2,B=b/2,L=T/2,O=A+1,W=v+1,X=0,ne=0,Y=new R;for(let Q=0;Q<W;Q++){let te=Q*N-B;for(let Ie=0;Ie<O;Ie++){let Ae=Ie*C-F;Y[_]=Ae*S,Y[m]=te*E,Y[g]=L,u.push(Y.x,Y.y,Y.z),Y[_]=0,Y[m]=0,Y[g]=T>0?1:-1,a.push(Y.x,Y.y,Y.z),l.push(Ie/A),l.push(1-Q/v),X+=1}}for(let Q=0;Q<v;Q++)for(let te=0;te<A;te++){let Ie=d+te+O*Q,Ae=d+te+O*(Q+1),ht=d+(te+1)+O*(Q+1),qe=d+(te+1)+O*Q;h.push(Ie,Ae,qe),h.push(Ae,ht,qe),ne+=6}c.addGroup(f,ne,w),f+=ne,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var rt=class s extends gt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,c=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:c,thetaLength:h};let u=this;i=Math.floor(i),r=Math.floor(r);let a=[],l=[],d=[],f=[],p=0,_=[],m=n/2,g=0;S(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(a),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(d,3)),this.setAttribute("uv",new ct(f,2));function S(){let y=new R,b=new R,T=0,A=(t-e)/n;for(let v=0;v<=r;v++){let w=[],C=v/r,N=C*(t-e)+e;for(let F=0;F<=i;F++){let B=F/i,L=B*h+c,O=Math.sin(L),W=Math.cos(L);b.x=N*O,b.y=-C*n+m,b.z=N*W,l.push(b.x,b.y,b.z),y.set(O,A,W).normalize(),d.push(y.x,y.y,y.z),f.push(B,1-C),w.push(p++)}_.push(w)}for(let v=0;v<i;v++)for(let w=0;w<r;w++){let C=_[w][v],N=_[w+1][v],F=_[w+1][v+1],B=_[w][v+1];(e>0||w!==0)&&(a.push(C,N,B),T+=3),(t>0||w!==r-1)&&(a.push(N,F,B),T+=3)}u.addGroup(g,T,0),g+=T}function E(y){let b=p,T=new Ue,A=new R,v=0,w=y===!0?e:t,C=y===!0?1:-1;for(let F=1;F<=i;F++)l.push(0,m*C,0),d.push(0,C,0),f.push(.5,.5),p++;let N=p;for(let F=0;F<=i;F++){let L=F/i*h+c,O=Math.cos(L),W=Math.sin(L);A.x=w*W,A.y=m*C,A.z=w*O,l.push(A.x,A.y,A.z),d.push(0,C,0),T.x=O*.5+.5,T.y=W*.5*C+.5,f.push(T.x,T.y),p++}for(let F=0;F<i;F++){let B=b+F,L=N+F;y===!0?a.push(L,L+1,B):a.push(L+1,L,B),v+=3}u.addGroup(g,v,y===!0?1:2),g+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Is=class s extends rt{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,c=Math.PI*2){super(0,e,t,n,i,r,o,c),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:c}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var si=class s extends gt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,c=Math.floor(n),h=Math.floor(i),u=c+1,a=h+1,l=e/c,d=t/h,f=[],p=[],_=[],m=[];for(let g=0;g<a;g++){let S=g*d-o;for(let E=0;E<u;E++){let y=E*l-r;p.push(y,-S,0),_.push(0,0,1),m.push(E/c),m.push(1-g/h)}}for(let g=0;g<h;g++)for(let S=0;S<c;S++){let E=S+u*g,y=S+u*(g+1),b=S+1+u*(g+1),T=S+1+u*g;f.push(E,y,T),f.push(y,b,T)}this.setIndex(f),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Gi=class s extends gt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let c=[],h=[],u=[],a=[],l=e,d=(t-e)/i,f=new R,p=new Ue;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){let g=r+m/n*o;f.x=l*Math.cos(g),f.y=l*Math.sin(g),h.push(f.x,f.y,f.z),u.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,a.push(p.x,p.y)}l+=d}for(let _=0;_<i;_++){let m=_*(n+1);for(let g=0;g<n;g++){let S=g+m,E=S,y=S+n+1,b=S+n+2,T=S+1;c.push(E,y,T),c.push(y,b,T)}}this.setIndex(c),this.setAttribute("position",new ct(h,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var nn=class s extends gt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let h=Math.min(o+c,Math.PI),u=0,a=[],l=new R,d=new R,f=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let S=[],E=g/n,y=o+E*c,b=e*Math.cos(y),T=Math.sqrt(e*e-b*b),A=0;g===0&&o===0?A=.5/t:g===n&&h===Math.PI&&(A=-.5/t);for(let v=0;v<=t;v++){let w=v/t,C=i+w*r;l.x=-T*Math.cos(C),l.y=b,l.z=T*Math.sin(C),p.push(l.x,l.y,l.z),d.copy(l).normalize(),_.push(d.x,d.y,d.z),m.push(w+A,1-E),S.push(u++)}a.push(S)}for(let g=0;g<n;g++)for(let S=0;S<t;S++){let E=a[g][S+1],y=a[g][S],b=a[g+1][S],T=a[g+1][S+1];(g!==0||o>0)&&f.push(E,y,T),(g!==n-1||h<Math.PI)&&f.push(y,b,T)}this.setIndex(f),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ti=class s extends gt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,o=0,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:c},n=Math.floor(n),i=Math.floor(i);let h=[],u=[],a=[],l=[],d=new R,f=new R,p=new R;for(let _=0;_<=n;_++){let m=o+_/n*c;for(let g=0;g<=i;g++){let S=g/i*r;f.x=(e+t*Math.cos(m))*Math.cos(S),f.y=(e+t*Math.cos(m))*Math.sin(S),f.z=t*Math.sin(m),u.push(f.x,f.y,f.z),d.x=e*Math.cos(S),d.y=e*Math.sin(S),p.subVectors(f,d).normalize(),a.push(p.x,p.y,p.z),l.push(g/i),l.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=i;m++){let g=(i+1)*_+m-1,S=(i+1)*(_-1)+m-1,E=(i+1)*(_-1)+m,y=(i+1)*_+m;h.push(g,S,y),h.push(S,E,y)}this.setIndex(h),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(a,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ji(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Vh(i))i.isRenderTargetTexture?(Te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Vh(i[0])){let r=[];for(let o=0,c=i.length;o<c;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Wt(s){let e={};for(let t=0;t<s.length;t++){let n=ji(s[t]);for(let i in n)e[i]=n[i]}return e}function Vh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Df(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function nc(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Be.workingColorSpace}var ku={clone:ji,merge:Wt},Uf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,un=class extends tn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uf,this.fragmentShader=Nf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ji(e.uniforms),this.uniformsGroups=Df(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new ge().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ue().fromArray(i.value);break;case"v3":this.uniforms[n].value=new R().fromArray(i.value);break;case"v4":this.uniforms[n].value=new it().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Le().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ne().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ra=class extends un{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$e=class extends tn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},at=class extends $e{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ue(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return We(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ia=class extends tn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ca=class extends tn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xi(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function pa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Of(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Wh(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let c=t[r]*e;for(let h=0;h!==e;++h)i[o++]=s[c+h]}return i}function Ff(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var kn=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let c=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let c=t[1];e<c&&(n=2,r=c);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let c=n+o>>>1;e<t[c]?o=c:n=c+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pa=class extends kn{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bl,endingEnd:bl}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,c=i[r],h=i[o];if(c===void 0)switch(this.getSettings_().endingStart){case Ml:r=e,c=2*t-n;break;case Tl:r=i.length-2,c=t+i[r]-i[r+1];break;default:r=e,c=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Ml:o=e,h=2*n-t;break;case Tl:o=1,h=n+i[1]-i[0];break;default:o=e-1,h=t}let u=(n-t)*.5,a=this.valueSize;this._weightPrev=u/(t-c),this._weightNext=u/(h-n),this._offsetPrev=r*a,this._offsetNext=o*a}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,h=e*c,u=h-c,a=this._offsetPrev,l=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),_=p*p,m=_*p,g=-d*m+2*d*_-d*p,S=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*p+1,E=(-1-f)*m+(1.5+f)*_+.5*p,y=f*m-f*_;for(let b=0;b!==c;++b)r[b]=g*o[a+b]+S*o[u+b]+E*o[h+b]+y*o[l+b];return r}},La=class extends kn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,h=e*c,u=h-c,a=(n-t)/(i-t),l=1-a;for(let d=0;d!==c;++d)r[d]=o[u+d]*l+o[h+d]*a;return r}},Da=class extends kn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Ua=class extends kn{interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,h=e*c,u=h-c,a=this.inTangents,l=this.outTangents;if(!a||!l){let p=(n-t)/(i-t),_=1-p;for(let m=0;m!==c;++m)r[m]=o[u+m]*_+o[h+m]*p;return r}let d=c*2,f=e-1;for(let p=0;p!==c;++p){let _=o[u+p],m=o[h+p],g=f*d+p*2,S=l[g],E=l[g+1],y=e*d+p*2,b=a[y],T=a[y+1],A=Bf(n,t,S,b,i);r[p]=Bu(A,_,E,T,m)}return r}};function Bu(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function kf(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function Bf(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){let c=Bu(r,e,t,n,i)-s;if(Math.abs(c)<1e-10)break;let h=kf(r,e,t,n,i);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-c/h))}return r}var sn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xi(t,this.TimeBufferType),this.values=xi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xi(e.times,Array),values:xi(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),pa(e.settings)&&(n.settings={inTangents:xi(e.settings.inTangents,Array),outTangents:xi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new La(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ua(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Fi:t=this.InterpolantFactoryMethodDiscrete;break;case ki:t=this.InterpolantFactoryMethodLinear;break;case da:t=this.InterpolantFactoryMethodSmooth;break;case Sl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Te("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fi;case this.InterpolantFactoryMethodLinear:return ki;case this.InterpolantFactoryMethodSmooth:return da;case this.InterpolantFactoryMethodBezier:return Sl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;pa(this.settings)&&(Xh(this.settings.inTangents,e),Xh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let c=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*c,o*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Pe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Pe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let c=0;c!==r;c++){let h=n[c];if(typeof h=="number"&&isNaN(h)){Pe("KeyframeTrack: Time is not a valid number.",this,c,h),e=!1;break}if(o!==null&&o>h){Pe("KeyframeTrack: Out of order keys.",this,c,h,o),e=!1;break}o=h}if(i!==void 0&&$d(i))for(let c=0,h=i.length;c!==h;++c){let u=i[c];if(isNaN(u)){Pe("KeyframeTrack: Value is not a valid number.",this,c,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===da,r=e.length-1,o=1;for(let c=1;c<r;++c){let h=!1,u=e[c],a=e[c+1];if(u!==a&&(c!==1||u!==e[0]))if(i)h=!0;else{let l=c*n,d=l-n,f=l+n;for(let p=0;p!==n;++p){let _=t[l+p];if(_!==t[d+p]||_!==t[f+p]){h=!0;break}}}if(h){if(c!==o){e[o]=e[c];let l=c*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[l+f]}++o}}if(r>0){e[o]=e[r];for(let c=r*n,h=o*n,u=0;u!==n;++u)t[h+u]=t[c+u];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,pa(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Xh(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}sn.prototype.ValueTypeName="";sn.prototype.TimeBufferType=Float32Array;sn.prototype.ValueBufferType=Float32Array;sn.prototype.DefaultInterpolation=ki;var ri=class extends sn{constructor(e,t,n){super(e,t,n)}};ri.prototype.ValueTypeName="bool";ri.prototype.ValueBufferType=Array;ri.prototype.DefaultInterpolation=Fi;ri.prototype.InterpolantFactoryMethodLinear=void 0;ri.prototype.InterpolantFactoryMethodSmooth=void 0;var mr=class extends sn{constructor(e,t,n,i){super(e,t,n,i)}};mr.prototype.ValueTypeName="color";var ai=class extends sn{constructor(e,t,n,i){super(e,t,n,i)}};ai.prototype.ValueTypeName="number";var Na=class extends kn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,h=(n-t)/(i-t),u=e*c;for(let a=u+c;u!==a;u+=4)cn.slerpFlat(r,0,o,u-c,o,u,h);return r}},oi=class extends sn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Na(this.times,this.values,this.getValueSize(),e)}};oi.prototype.ValueTypeName="quaternion";oi.prototype.InterpolantFactoryMethodSmooth=void 0;var li=class extends sn{constructor(e,t,n){super(e,t,n)}};li.prototype.ValueTypeName="string";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=Fi;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends sn{constructor(e,t,n,i){super(e,t,n,i)}};Ei.prototype.ValueTypeName="vector";var gr=class{constructor(e="",t=-1,n=[],i=Mu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=En(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,c=n.length;o!==c;++o)t.push(zf(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(sn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let c=0;c<r;c++){let h=[],u=[];h.push((c+r-1)%r,c,(c+1)%r),u.push(0,1,0);let a=Of(h);h=Wh(h,1,a),u=Wh(u,1,a),!i&&h[0]===0&&(h.push(r),u.push(u[0])),o.push(new ai(".morphTargetInfluences["+t[c].name+"]",h,u).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let c=0,h=e.length;c<h;c++){let u=e[c],a=u.name.match(r);if(a&&a.length>1){let l=a[1],d=i[l];d||(i[l]=d=[]),d.push(u)}}let o=[];for(let c in i)o.push(this.CreateFromMorphTargetSequence(c,i[c],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Hf(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ai;case"vector":case"vector2":case"vector3":case"vector4":return Ei;case"color":return mr;case"quaternion":return oi;case"bool":case"boolean":return ri;case"string":return li}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function zf(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Hf(s.type);if(s.times===void 0){let n=[],i=[];Ff(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),pa(s.settings)&&(t.settings={inTangents:xi(s.settings.inTangents,Float32Array),outTangents:xi(s.settings.outTangents,Float32Array)}),t}var Un={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(qh(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!qh(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function qh(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Oa=class{constructor(e,t,n){let i=this,r=!1,o=0,c=0,h,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(a){c++,r===!1&&i.onStart!==void 0&&i.onStart(a,o,c),r=!0},this.itemEnd=function(a){o++,i.onProgress!==void 0&&i.onProgress(a,o,c),o===c&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(a){i.onError!==void 0&&i.onError(a)},this.resolveURL=function(a){return a=a.normalize("NFC"),h?h(a):a},this.setURLModifier=function(a){return h=a,this},this.addHandler=function(a,l){return u.push(a,l),this},this.removeHandler=function(a){let l=u.indexOf(a);return l!==-1&&u.splice(l,2),this},this.getHandler=function(a){for(let l=0,d=u.length;l<d;l+=2){let f=u[l],p=u[l+1];if(f.global&&(f.lastIndex=0),f.test(a))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hu=new Oa,Bn=class{constructor(e){this.manager=e!==void 0?e:Hu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Bn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qn={},wl=class extends Error{constructor(e,t){super(e),this.response=t}},Cs=class extends Bn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Un.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Qn[e]!==void 0){Qn[e].push({onLoad:t,onProgress:n,onError:i});return}Qn[e]=[],Qn[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),c=this.mimeType,h=this.responseType;fetch(o).then(u=>{if(u.status===200||u.status===0){if(u.status===0&&Te("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||u.body===void 0||u.body.getReader===void 0)return u;let a=Qn[e],l=u.body.getReader(),d=u.headers.get("X-File-Size")||u.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,_=0,m=new ReadableStream({start(g){S();function S(){l.read().then(({done:E,value:y})=>{if(E)g.close();else{_+=y.byteLength;let b=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:f});for(let T=0,A=a.length;T<A;T++){let v=a[T];v.onProgress&&v.onProgress(b)}g.enqueue(y),S()}},E=>{g.error(E)})}}});return new Response(m)}else throw new wl(`fetch for "${u.url}" responded with ${u.status}: ${u.statusText}`,u)}).then(u=>{switch(h){case"arraybuffer":return u.arrayBuffer();case"blob":return u.blob();case"document":return u.text().then(a=>new DOMParser().parseFromString(a,c));case"json":return u.json();default:if(c==="")return u.text();{let l=/charset="?([^;"\s]*)"?/i.exec(c),d=l&&l[1]?l[1].toLowerCase():void 0,f=new TextDecoder(d);return u.arrayBuffer().then(p=>f.decode(p))}}}).then(u=>{Un.add(`file:${e}`,u);let a=Qn[e];delete Qn[e];for(let l=0,d=a.length;l<d;l++){let f=a[l];f.onLoad&&f.onLoad(u)}}).catch(u=>{let a=Qn[e];if(a===void 0)throw this.manager.itemError(e),u;delete Qn[e];for(let l=0,d=a.length;l<d;l++){let f=a[l];f.onError&&f.onError(u)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ds=new WeakMap,Fa=class extends Bn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Un.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let l=ds.get(o);l===void 0&&(l=[],ds.set(o,l)),l.push({onLoad:t,onError:i})}return o}let c=xs("img");function h(){a(),t&&t(this);let l=ds.get(this)||[];for(let d=0;d<l.length;d++){let f=l[d];f.onLoad&&f.onLoad(this)}ds.delete(this),r.manager.itemEnd(e)}function u(l){a(),i&&i(l),Un.remove(`image:${e}`);let d=ds.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(l)}ds.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function a(){c.removeEventListener("load",h,!1),c.removeEventListener("error",u,!1)}return c.addEventListener("load",h,!1),c.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),Un.add(`image:${e}`,c),r.manager.itemStart(e),c.src=e,c}};var Vi=class extends Bn{constructor(e){super(e)}load(e,t,n,i){let r=new Ut,o=new Fa(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(c){r.image=c,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Wi=class extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},_r=class extends Wi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},vl=new Ne,Yh=new R,$h=new R,Ps=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rs,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Yh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yh),$h.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($h),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){vl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(vl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,c=i?i.w/r.y:1,h=i?i.x/r.x:0,u=i?i.y/r.y:0;e.coordinateSystem===vs||e.reversedDepth?t.set(.5*o,0,0,.5*o+h,0,.5*c,0,.5*c+u,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+h,0,.5*c,0,.5*c+u,0,0,.5,.5,0,0,0,1),t.multiply(vl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ha=new R,ua=new cn,Dn=new R,vr=class extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ha,ua,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,ua,Dn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ha,ua,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,ua,Dn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},vi=new R,Kh=new Ue,jh=new Ue,Rt=class extends vr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(er*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bi*2*Math.atan(Math.tan(er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vi.x,vi.y).multiplyScalar(-e/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vi.x,vi.y).multiplyScalar(-e/vi.z)}getViewSize(e,t){return this.getViewBounds(e,Kh,jh),t.subVectors(jh,Kh)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(er*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,u=o.fullHeight;r+=o.offsetX*i/h,t-=o.offsetY*n/u,i*=o.width/h,n*=o.height/u}let c=this.filmOffset;c!==0&&(r+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Al=class extends Ps{constructor(){super(new Rt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Bi*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},xr=class extends Wi{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Al}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Rl=class extends Ps{constructor(){super(new Rt(90,1,.5,500)),this.isPointLightShadow=!0}},wn=class extends Wi{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Rl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},wi=class extends vr{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,c=i+t,h=i-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,a=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,c-=a*this.view.offsetY,h=c-a*this.view.height}this.projectionMatrix.makeOrthographic(r,o,c,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Il=class extends Ps{constructor(){super(new wi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xi=class extends Wi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new Il}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ci=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var xl=new WeakMap,yr=class extends Bn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Te("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Te("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Un.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(u=>{xl.has(o)===!0?(i&&i(xl.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(u),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let c={};c.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",c.headers=this.requestHeader,c.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let h=fetch(e,c).then(function(u){return u.blob()}).then(function(u){return createImageBitmap(u,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(u){return Un.add(`image-bitmap:${e}`,u),t&&t(u),r.manager.itemEnd(e),u}).catch(function(u){i&&i(u),xl.set(h,u),Un.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Un.add(`image-bitmap:${e}`,h),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var fs=-90,ps=1,ka=class extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Rt(fs,ps,e,t);i.layers=this.layers,this.add(i);let r=new Rt(fs,ps,e,t);r.layers=this.layers,this.add(r);let o=new Rt(fs,ps,e,t);o.layers=this.layers,this.add(o);let c=new Rt(fs,ps,e,t);c.layers=this.layers,this.add(c);let h=new Rt(fs,ps,e,t);h.layers=this.layers,this.add(h);let u=new Rt(fs,ps,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,c,h]=t;for(let u of t)this.remove(u);if(e===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===vs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,c,h,u,a]=this.children,l=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(l,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ba=class extends Rt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Sr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Gf.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Gf(){this._document.hidden===!1&&this.reset()}var ic="\\[\\]\\.:\\/",Vf=new RegExp("["+ic+"]","g"),sc="[^"+ic+"]",Wf="[^"+ic.replace("\\.","")+"]",Xf=/((?:WC+[\/:])*)/.source.replace("WC",sc),qf=/(WCOD+)?/.source.replace("WCOD",Wf),Yf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sc),$f=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sc),Kf=new RegExp("^"+Xf+qf+Yf+$f+"$"),jf=["material","materials","bones","map"],Cl=class{constructor(e,t,n){let i=n||lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},lt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vf,"")}static parseTrackName(e){let t=Kf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);jf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let c=r[o];if(c.name===t||c.uuid===t)return c;let h=n(c.children);if(h)return h}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Te("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){Pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Pe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Pe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let a=0;a<e.length;a++)if(e[a].name===u){u=a;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Pe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Pe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){Pe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let o=e[i];if(o===void 0){let u=t.nodeName;Pe("PropertyBinding: Trying to update property for track: "+u+"."+i+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lt.Composite=Cl;lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray];lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cv=new Float32Array(1);var Zh=new Ne,br=class{constructor(e,t,n=0,i=1/0){this.ray=new Si(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new bs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Pe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Zh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zh),this}intersectObject(e,t=!0,n=[]){return Pl(e,this,n,t),n.sort(Jh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Pl(e[i],this,n,t);return n.sort(Jh),n}};function Jh(s,e){return s.distance-e.distance}function Pl(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,c=r.length;o<c;o++)Pl(r[o],e,t,!0)}}var Ll=class s{static{s.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};function rc(s,e,t,n){let i=Zf(n);switch(t){case jl:return s*e;case qa:return s*e/i.components*i.byteLength;case Ya:return s*e/i.components*i.byteLength;case Ii:return s*e*2/i.components*i.byteLength;case $a:return s*e*2/i.components*i.byteLength;case Zl:return s*e*3/i.components*i.byteLength;case fn:return s*e*4/i.components*i.byteLength;case Ka:return s*e*4/i.components*i.byteLength;case Er:case wr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ar:case Rr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Za:case Qa:return Math.max(s,16)*Math.max(e,8)/4;case ja:case Ja:return Math.max(s,8)*Math.max(e,8)/2;case eo:case to:case io:case so:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case no:case Ir:case ro:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ao:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case oo:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case lo:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case co:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ho:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case uo:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case fo:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case po:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case mo:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case go:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case _o:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case vo:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case xo:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case yo:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case So:case bo:case Mo:return Math.ceil(s/4)*Math.ceil(e/4)*16;case To:case Eo:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Cr:case wo:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zf(s){switch(s){case rn:case ql:return{byteLength:1,components:1};case Os:case Yl:case Cn:return{byteLength:2,components:1};case Wa:case Xa:return{byteLength:2,components:4};case In:case Va:case dn:return{byteLength:4,components:1};case $l:case Kl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function ld(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Qf(s){let e=new WeakMap;function t(c,h){let u=c.array,a=c.usage,l=u.byteLength,d=s.createBuffer();s.bindBuffer(h,d),s.bufferData(h,u,a),c.onUploadCallback();let f;if(u instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)f=s.HALF_FLOAT;else if(u instanceof Uint16Array)c.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=s.SHORT;else if(u instanceof Uint32Array)f=s.UNSIGNED_INT;else if(u instanceof Int32Array)f=s.INT;else if(u instanceof Int8Array)f=s.BYTE;else if(u instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:l}}function n(c,h,u){let a=h.array,l=h.updateRanges;if(s.bindBuffer(u,c),l.length===0)s.bufferSubData(u,0,a);else{l.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<l.length;f++){let p=l[d],_=l[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,l[d]=_)}l.length=d+1;for(let f=0,p=l.length;f<p;f++){let _=l[f];s.bufferSubData(u,_.start*a.BYTES_PER_ELEMENT,a,_.start,_.count)}h.clearUpdateRanges()}h.onUploadCallback()}function i(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=e.get(c);h&&(s.deleteBuffer(h.buffer),e.delete(c))}function o(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let a=e.get(c);(!a||a.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,h),u.version=c.version}}return{get:i,remove:r,update:o}}var ep=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ip=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ap=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,op=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,cp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,up=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,fp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,pp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Mp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Tp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ep=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ap=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ip=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Dp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Up=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Np=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Op=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Fp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Gp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,qp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Yp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$p=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Jp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Qp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,em=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,tm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nm=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,im=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,om=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,hm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,um=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,_m=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,xm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Em=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Am=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Im=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Cm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Um=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Fm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Bm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Hm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Gm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Wm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ym=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,$m=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Km=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Qm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,eg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ig=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,og=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,lg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,cg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ug=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,fg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,pg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,mg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_g=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,xg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Sg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,bg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Eg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ag=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Ig=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Cg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Lg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Dg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ke={alphahash_fragment:ep,alphahash_pars_fragment:tp,alphamap_fragment:np,alphamap_pars_fragment:ip,alphatest_fragment:sp,alphatest_pars_fragment:rp,aomap_fragment:ap,aomap_pars_fragment:op,batching_pars_vertex:lp,batching_vertex:cp,begin_vertex:hp,beginnormal_vertex:up,bsdfs:dp,iridescence_fragment:fp,bumpmap_pars_fragment:pp,clipping_planes_fragment:mp,clipping_planes_pars_fragment:gp,clipping_planes_pars_vertex:_p,clipping_planes_vertex:vp,color_fragment:xp,color_pars_fragment:yp,color_pars_vertex:Sp,color_vertex:bp,common:Mp,cube_uv_reflection_fragment:Tp,defaultnormal_vertex:Ep,displacementmap_pars_vertex:wp,displacementmap_vertex:Ap,emissivemap_fragment:Rp,emissivemap_pars_fragment:Ip,colorspace_fragment:Cp,colorspace_pars_fragment:Pp,envmap_fragment:Lp,envmap_common_pars_fragment:Dp,envmap_pars_fragment:Up,envmap_pars_vertex:Np,envmap_physical_pars_fragment:qp,envmap_vertex:Op,fog_vertex:Fp,fog_pars_vertex:kp,fog_fragment:Bp,fog_pars_fragment:Hp,gradientmap_pars_fragment:zp,lightmap_pars_fragment:Gp,lights_lambert_fragment:Vp,lights_lambert_pars_fragment:Wp,lights_pars_begin:Xp,lights_toon_fragment:Yp,lights_toon_pars_fragment:$p,lights_phong_fragment:Kp,lights_phong_pars_fragment:jp,lights_physical_fragment:Zp,lights_physical_pars_fragment:Jp,lights_fragment_begin:Qp,lights_fragment_maps:em,lights_fragment_end:tm,lightprobes_pars_fragment:nm,logdepthbuf_fragment:im,logdepthbuf_pars_fragment:sm,logdepthbuf_pars_vertex:rm,logdepthbuf_vertex:am,map_fragment:om,map_pars_fragment:lm,map_particle_fragment:cm,map_particle_pars_fragment:hm,metalnessmap_fragment:um,metalnessmap_pars_fragment:dm,morphinstance_vertex:fm,morphcolor_vertex:pm,morphnormal_vertex:mm,morphtarget_pars_vertex:gm,morphtarget_vertex:_m,normal_fragment_begin:vm,normal_fragment_maps:xm,normal_pars_fragment:ym,normal_pars_vertex:Sm,normal_vertex:bm,normalmap_pars_fragment:Mm,clearcoat_normal_fragment_begin:Tm,clearcoat_normal_fragment_maps:Em,clearcoat_pars_fragment:wm,iridescence_pars_fragment:Am,opaque_fragment:Rm,packing:Im,premultiplied_alpha_fragment:Cm,project_vertex:Pm,dithering_fragment:Lm,dithering_pars_fragment:Dm,roughnessmap_fragment:Um,roughnessmap_pars_fragment:Nm,shadowmap_pars_fragment:Om,shadowmap_pars_vertex:Fm,shadowmap_vertex:km,shadowmask_pars_fragment:Bm,skinbase_vertex:Hm,skinning_pars_vertex:zm,skinning_vertex:Gm,skinnormal_vertex:Vm,specularmap_fragment:Wm,specularmap_pars_fragment:Xm,tonemapping_fragment:qm,tonemapping_pars_fragment:Ym,transmission_fragment:$m,transmission_pars_fragment:Km,uv_pars_fragment:jm,uv_pars_vertex:Zm,uv_vertex:Jm,worldpos_vertex:Qm,background_vert:eg,background_frag:tg,backgroundCube_vert:ng,backgroundCube_frag:ig,cube_vert:sg,cube_frag:rg,depth_vert:ag,depth_frag:og,distance_vert:lg,distance_frag:cg,equirect_vert:hg,equirect_frag:ug,linedashed_vert:dg,linedashed_frag:fg,meshbasic_vert:pg,meshbasic_frag:mg,meshlambert_vert:gg,meshlambert_frag:_g,meshmatcap_vert:vg,meshmatcap_frag:xg,meshnormal_vert:yg,meshnormal_frag:Sg,meshphong_vert:bg,meshphong_frag:Mg,meshphysical_vert:Tg,meshphysical_frag:Eg,meshtoon_vert:wg,meshtoon_frag:Ag,points_vert:Rg,points_frag:Ig,shadow_vert:Cg,shadow_frag:Pg,sprite_vert:Lg,sprite_frag:Dg},he={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Le}},envmap:{envMap:{value:null},envMapRotation:{value:new Le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Le},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new R},probesMax:{value:new R},probesResolution:{value:new R}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0},uvTransform:{value:new Le}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}}},Vn={basic:{uniforms:Wt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:Wt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new ge(0)},envMapIntensity:{value:1}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:Wt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:Wt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:Wt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new ge(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:Wt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:Wt([he.points,he.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:Wt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:Wt([he.common,he.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:Wt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:Wt([he.sprite,he.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Le}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distance:{uniforms:Wt([he.common,he.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distance_vert,fragmentShader:ke.distance_frag},shadow:{uniforms:Wt([he.lights,he.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};Vn.physical={uniforms:Wt([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Le},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Le},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Le},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Le},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Le},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Le}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};var Co={r:0,b:0,g:0},Ug=new Ne,cd=new Le;cd.set(-1,0,0,0,1,0,0,0,1);function Ng(s,e,t,n,i,r){let o=new ge(0),c=i===!0?0:1,h,u,a=null,l=0,d=null;function f(S){let E=S.isScene===!0?S.background:null;if(E&&E.isTexture){let y=S.backgroundBlurriness>0;E=e.get(E,y)}return E}function p(S){let E=!1,y=f(S);y===null?m(o,c):y&&y.isColor&&(m(y,1),E=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(S,E){let y=f(E);y&&(y.isCubeTexture||y.mapping===Tr)?(u===void 0&&(u=new pe(new jt(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:ji(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ug.makeRotationFromEuler(E.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(cd),u.material.toneMapped=Be.getTransfer(y.colorSpace)!==Qe,(a!==y||l!==y.version||d!==s.toneMapping)&&(u.material.needsUpdate=!0,a=y,l=y.version,d=s.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new pe(new si(2,2),new un({name:"BackgroundMaterial",uniforms:ji(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.toneMapped=Be.getTransfer(y.colorSpace)!==Qe,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(a!==y||l!==y.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,a=y,l=y.version,d=s.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null))}function m(S,E){S.getRGB(Co,nc(s)),t.buffers.color.setClear(Co.r,Co.g,Co.b,E,r)}function g(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,E=1){o.set(S),c=E,m(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,m(o,c)},render:p,addToRenderList:_,dispose:g}}function Og(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function c(N,F,B,L,O){let W=!1,X=l(N,L,B,F);r!==X&&(r=X,u(r.object)),W=f(N,L,B,O),W&&p(N,L,B,O),O!==null&&e.update(O,s.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,y(N,F,B,L),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function h(){return s.createVertexArray()}function u(N){return s.bindVertexArray(N)}function a(N){return s.deleteVertexArray(N)}function l(N,F,B,L){let O=L.wireframe===!0,W=n[F.id];W===void 0&&(W={},n[F.id]=W);let X=N.isInstancedMesh===!0?N.id:0,ne=W[X];ne===void 0&&(ne={},W[X]=ne);let Y=ne[B.id];Y===void 0&&(Y={},ne[B.id]=Y);let Q=Y[O];return Q===void 0&&(Q=d(h()),Y[O]=Q),Q}function d(N){let F=[],B=[],L=[];for(let O=0;O<t;O++)F[O]=0,B[O]=0,L[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:B,attributeDivisors:L,object:N,attributes:{},index:null}}function f(N,F,B,L){let O=r.attributes,W=F.attributes,X=0,ne=B.getAttributes();for(let Y in ne)if(ne[Y].location>=0){let te=O[Y],Ie=W[Y];if(Ie===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(Ie=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(Ie=N.instanceColor)),te===void 0||te.attribute!==Ie||Ie&&te.data!==Ie.data)return!0;X++}return r.attributesNum!==X||r.index!==L}function p(N,F,B,L){let O={},W=F.attributes,X=0,ne=B.getAttributes();for(let Y in ne)if(ne[Y].location>=0){let te=W[Y];te===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(te=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(te=N.instanceColor));let Ie={};Ie.attribute=te,te&&te.data&&(Ie.data=te.data),O[Y]=Ie,X++}r.attributes=O,r.attributesNum=X,r.index=L}function _(){let N=r.newAttributes;for(let F=0,B=N.length;F<B;F++)N[F]=0}function m(N){g(N,0)}function g(N,F){let B=r.newAttributes,L=r.enabledAttributes,O=r.attributeDivisors;B[N]=1,L[N]===0&&(s.enableVertexAttribArray(N),L[N]=1),O[N]!==F&&(s.vertexAttribDivisor(N,F),O[N]=F)}function S(){let N=r.newAttributes,F=r.enabledAttributes;for(let B=0,L=F.length;B<L;B++)F[B]!==N[B]&&(s.disableVertexAttribArray(B),F[B]=0)}function E(N,F,B,L,O,W,X){X===!0?s.vertexAttribIPointer(N,F,B,O,W):s.vertexAttribPointer(N,F,B,L,O,W)}function y(N,F,B,L){_();let O=L.attributes,W=B.getAttributes(),X=F.defaultAttributeValues;for(let ne in W){let Y=W[ne];if(Y.location>=0){let Q=O[ne];if(Q===void 0&&(ne==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),ne==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),Q!==void 0){let te=Q.normalized,Ie=Q.itemSize,Ae=e.get(Q);if(Ae===void 0)continue;let ht=Ae.buffer,qe=Ae.type,je=Ae.bytesPerElement,$=qe===s.INT||qe===s.UNSIGNED_INT||Q.gpuType===Va;if(Q.isInterleavedBufferAttribute){let J=Q.data,xe=J.stride,De=Q.offset;if(J.isInstancedInterleavedBuffer){for(let _e=0;_e<Y.locationSize;_e++)g(Y.location+_e,J.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let _e=0;_e<Y.locationSize;_e++)m(Y.location+_e);s.bindBuffer(s.ARRAY_BUFFER,ht);for(let _e=0;_e<Y.locationSize;_e++)E(Y.location+_e,Ie/Y.locationSize,qe,te,xe*je,(De+Ie/Y.locationSize*_e)*je,$)}else{if(Q.isInstancedBufferAttribute){for(let J=0;J<Y.locationSize;J++)g(Y.location+J,Q.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let J=0;J<Y.locationSize;J++)m(Y.location+J);s.bindBuffer(s.ARRAY_BUFFER,ht);for(let J=0;J<Y.locationSize;J++)E(Y.location+J,Ie/Y.locationSize,qe,te,Ie*je,Ie/Y.locationSize*J*je,$)}}else if(X!==void 0){let te=X[ne];if(te!==void 0)switch(te.length){case 2:s.vertexAttrib2fv(Y.location,te);break;case 3:s.vertexAttrib3fv(Y.location,te);break;case 4:s.vertexAttrib4fv(Y.location,te);break;default:s.vertexAttrib1fv(Y.location,te)}}}}S()}function b(){w();for(let N in n){let F=n[N];for(let B in F){let L=F[B];for(let O in L){let W=L[O];for(let X in W)a(W[X].object),delete W[X];delete L[O]}}delete n[N]}}function T(N){if(n[N.id]===void 0)return;let F=n[N.id];for(let B in F){let L=F[B];for(let O in L){let W=L[O];for(let X in W)a(W[X].object),delete W[X];delete L[O]}}delete n[N.id]}function A(N){for(let F in n){let B=n[F];for(let L in B){let O=B[L];if(O[N.id]===void 0)continue;let W=O[N.id];for(let X in W)a(W[X].object),delete W[X];delete O[N.id]}}}function v(N){for(let F in n){let B=n[F],L=N.isInstancedMesh===!0?N.id:0,O=B[L];if(O!==void 0){for(let W in O){let X=O[W];for(let ne in X)a(X[ne].object),delete X[ne];delete O[W]}delete B[L],Object.keys(B).length===0&&delete n[F]}}}function w(){C(),o=!0,r!==i&&(r=i,u(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:c,reset:w,resetDefaultState:C,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfObject:v,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function Fg(s,e,t){let n;function i(h){n=h}function r(h,u){s.drawArrays(n,h,u),t.update(u,n,1)}function o(h,u,a){a!==0&&(s.drawArraysInstanced(n,h,u,a),t.update(u,n,a))}function c(h,u,a){if(a===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,a);let d=0;for(let f=0;f<a;f++)d+=u[f];t.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=c}function kg(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==fn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(A){let v=A===Cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==rn&&A!==dn&&!v&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function h(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",a=h(u);a!==u&&(Te("WebGLRenderer:",u,"not supported, using",a,"instead."),u=a);let l=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&Te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:c,precision:u,logarithmicDepthBuffer:l,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:y,maxSamples:b,samples:T}}function Bg(s){let e=this,t=null,n=0,i=!1,r=!1,o=new $t,c=new Le,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(l,d){let f=l.length!==0||d||n!==0||i;return i=d,n=l.length,f},this.beginShadows=function(){r=!0,a(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(l,d){t=a(l,d,0)},this.setState=function(l,d,f){let p=l.clippingPlanes,_=l.clipIntersection,m=l.clipShadows,g=s.get(l);if(!i||p===null||p.length===0||r&&!m)r?a(null):u();else{let S=r?0:n,E=S*4,y=g.clippingState||null;h.value=y,y=a(p,d,E,f);for(let b=0;b!==E;++b)y[b]=t[b];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function u(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function a(l,d,f,p){let _=l!==null?l.length:0,m=null;if(_!==0){if(m=h.value,p!==!0||m===null){let g=f+_*4,S=d.matrixWorldInverse;c.getNormalMatrix(S),(m===null||m.length<g)&&(m=new Float32Array(g));for(let E=0,y=f;E!==_;++E,y+=4)o.copy(l[E]).applyMatrix4(S,c),o.normal.toArray(m,y),m[y+3]=o.constant}h.value=m,h.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Hs=4,Hg=6,zg=20,Gg=256,Lr=new wi,zu=new ge,ac=null,oc=0,lc=0,cc=!1,Vg=new R,Zi=new R,Lo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:c=Vg}=r;ac=this._renderer.getRenderTarget(),oc=this._renderer.getActiveCubeFace(),lc=this._renderer.getActiveMipmapLevel(),cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,n,i,h,c),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ac,oc,lc),this._renderer.xr.enabled=cc,e.scissorTest=!1,Bs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ai||e.mapping===$i?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ac=this._renderer.getRenderTarget(),oc=this._renderer.getActiveCubeFace(),lc=this._renderer.getActiveMipmapLevel(),cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Mt,minFilter:Mt,generateMipmaps:!1,type:Cn,format:fn,colorSpace:Kt,depthBuffer:!1},i=Gu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gu(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Wg(r)),this._blurMaterial=qg(r,e,t),this._ggxMaterial=Xg(r,e,t)}return i}_compileMaterial(e){let t=new pe(new gt,e);this._renderer.compile(t,Lr)}_sceneToCubeUV(e,t,n,i,r){let h=new Rt(90,1,t,n),u=[1,-1,1,1,1,1],a=[1,1,1,-1,-1,-1],l=this._renderer,d=l.autoClear,f=l.toneMapping;l.getClearColor(zu),l.toneMapping=An,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(i),l.clearDepth(),l.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new pe(new jt,new Nt({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,m=_.material,g=!1,S=e.background;S?S.isColor&&(m.color.copy(S),e.background=null,g=!0):(m.color.copy(zu),g=!0);for(let E=0;E<6;E++){let y=E%3;y===0?(h.up.set(0,u[E],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+a[E],r.y,r.z)):y===1?(h.up.set(0,0,u[E]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+a[E],r.z)):(h.up.set(0,u[E],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+a[E]));let b=this._cubeSize;Bs(i,y*b,E>2?b:0,b,b),l.setRenderTarget(i),g&&l.render(_,h),l.render(e,h)}l.toneMapping=f,l.autoClear=d,e.background=S}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Ai||e.mapping===$i;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vu());let r=i?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let c=r.uniforms;c.envMap.value=e;let h=this._cubeSize;Bs(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(o,Lr)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodMeshes.length;for(let r=1;r<i;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let i=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,c=this._lodMeshes[n];c.material=o;let h=o.uniforms,u=n/(this._lodMeshes.length-1),a=t/(this._lodMeshes.length-1),l=Math.sqrt(u*u-a*a),d=u*1.25,f=l*d,{_lodMax:p}=this,_=this._sizeLods[n],m=3*_*(n>p-Hs?n-p+Hs:0),g=4*(this._cubeSize-_);h.envMap.value=e.texture,h.roughness.value=f,h.mipInt.value=p-t,Bs(r,m,g,3*_,2*_),i.setRenderTarget(r),i.render(c,Lr),h.envMap.value=r.texture,h.roughness.value=0,h.mipInt.value=p-n,Bs(e,m,g,3*_,2*_),i.setRenderTarget(e),i.render(c,Lr)}_blur(e,t,n,i){let r=this._pingPongRenderTarget,o=Math.min(i,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,o),this._blurPass(r,e,n,n,o)}_blurPass(e,t,n,i,r){let o=this._renderer,c=this._blurMaterial,h=this._lodMeshes[i];h.material=c;let u=c.uniforms;u.envMap.value=e.texture,u.sigma.value=r,u.mipInt.value=this._lodMax-n;let a=this._sizeLods[i],l=3*a*(i>this._lodMax-Hs?i-this._lodMax+Hs:0),d=4*(this._cubeSize-a);Bs(t,l,d,3*a,2*a),o.setRenderTarget(t),o.render(h,Lr)}};function Wg(s){let e=[],t=[],n=s,i=s-Hs+1+Hg;for(let r=0;r<i;r++){let o=Math.pow(2,n);e.push(o);let c=1/(o-2),h=-c,u=1+c,a=[h,h,u,h,u,u,h,h,u,u,h,u],l=6,d=6,f=3,p=new Float32Array(f*d*l),_=new Float32Array(f*d*l);for(let g=0;g<l;g++){let S=g%3*2/3-1,E=g>2?0:-1,y=[S,E,0,S+2/3,E,0,S+2/3,E+1,0,S,E,0,S+2/3,E+1,0,S,E+1,0];p.set(y,f*d*g);for(let b=0;b<d;b++){let T=a[b*2]*2-1,A=a[b*2+1]*2-1;g===0?Zi.set(1,A,T):g===1?Zi.set(-T,1,-A):g===2?Zi.set(-T,A,1):g===3?Zi.set(-1,A,-T):g===4?Zi.set(-T,-1,A):Zi.set(T,A,-1),Zi.toArray(_,(g*d+b)*f)}}let m=new gt;m.setAttribute("position",new mt(p,f)),m.setAttribute("outputDirection",new mt(_,f)),t.push(new pe(m,null)),n>Hs&&n--}return{lodMeshes:t,sizeLods:e}}function Gu(s,e,t){let n=new Qt(s,e,t);return n.texture.mapping=Tr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Bs(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Xg(s,e,t){return new un({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Gg,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:No(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function qg(s,e,t){return new un({name:"SphericalGaussianBlur",defines:{SAMPLES:zg,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:No(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Vu(){return new un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:No(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Wu(){return new un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:No(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function No(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Do=class extends Qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new fr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new jt(5,5,5),r=new un({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:zn});r.uniforms.tEquirect.value=t;let o=new pe(i,r),c=t.minFilter;return t.minFilter===Rn&&(t.minFilter=Mt),new ka(1,10,this).update(e,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}};function Yg(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ha||f===za)if(e.has(d)){let p=e.get(d).texture;return c(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new Do(p.height);return _.fromEquirectangularTexture(s,d),e.set(d,_),d.addEventListener("dispose",u),c(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){let f=d.mapping,p=f===Ha||f===za,_=f===Ai||f===$i;if(p||_){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Lo(s)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let S=d.image;return p&&S&&S.height>0||_&&S&&h(S)?(n===null&&(n=new Lo(s)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",a),m.texture):null}}}return d}function c(d,f){return f===Ha?d.mapping=Ai:f===za&&(d.mapping=$i),d}function h(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function a(d){let f=d.target;f.removeEventListener("dispose",a);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function l(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:l}}function $g(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Oi("WebGLRenderer: "+n+" extension not supported."),i}}}function Kg(s,e,t,n){let i={},r=new WeakMap;function o(l){let d=l.target;d.index!==null&&e.remove(d.index);for(let p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function c(l,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function h(l){let d=l.attributes;for(let f in d)e.update(d[f],s.ARRAY_BUFFER)}function u(l){let d=[],f=l.index,p=l.attributes.position,_=0;if(p===void 0)return;if(f!==null){let S=f.array;_=f.version;for(let E=0,y=S.length;E<y;E+=3){let b=S[E+0],T=S[E+1],A=S[E+2];d.push(b,T,T,A,A,b)}}else{let S=p.array;_=p.version;for(let E=0,y=S.length/3-1;E<y;E+=3){let b=E+0,T=E+1,A=E+2;d.push(b,T,T,A,A,b)}}let m=new(p.count>=65535?lr:or)(d,1);m.version=_;let g=r.get(l);g&&e.remove(g),r.set(l,m)}function a(l){let d=r.get(l);if(d){let f=l.index;f!==null&&d.version<f.version&&u(l)}else u(l);return r.get(l)}return{get:c,update:h,getWireframeAttribute:a}}function jg(s,e,t){let n;function i(l){n=l}let r,o;function c(l){r=l.type,o=l.bytesPerElement}function h(l,d){s.drawElements(n,d,r,l*o),t.update(d,n,1)}function u(l,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,l*o,f),t.update(d,n,f))}function a(l,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,l,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];t.update(_,n,1)}this.setMode=i,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=a}function Zg(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,c){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=c*(r/3);break;case s.LINES:t.lines+=c*(r/2);break;case s.LINE_STRIP:t.lines+=c*(r-1);break;case s.LINE_LOOP:t.lines+=c*r;break;case s.POINTS:t.points+=c*r;break;default:Pe("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Jg(s,e,t){let n=new WeakMap,i=new it;function r(o,c,h){let u=o.morphTargetInfluences,a=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,l=a!==void 0?a.length:0,d=n.get(c);if(d===void 0||d.count!==l){let w=function(){A.dispose(),n.delete(c),c.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=c.morphAttributes.position!==void 0,p=c.morphAttributes.normal!==void 0,_=c.morphAttributes.color!==void 0,m=c.morphAttributes.position||[],g=c.morphAttributes.normal||[],S=c.morphAttributes.color||[],E=0;f===!0&&(E=1),p===!0&&(E=2),_===!0&&(E=3);let y=c.attributes.position.count*E,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*b*4*l),A=new sr(T,y,b,l);A.type=dn,A.needsUpdate=!0;let v=E*4;for(let C=0;C<l;C++){let N=m[C],F=g[C],B=S[C],L=y*b*4*C;for(let O=0;O<N.count;O++){let W=O*v;f===!0&&(i.fromBufferAttribute(N,O),T[L+W+0]=i.x,T[L+W+1]=i.y,T[L+W+2]=i.z,T[L+W+3]=0),p===!0&&(i.fromBufferAttribute(F,O),T[L+W+4]=i.x,T[L+W+5]=i.y,T[L+W+6]=i.z,T[L+W+7]=0),_===!0&&(i.fromBufferAttribute(B,O),T[L+W+8]=i.x,T[L+W+9]=i.y,T[L+W+10]=i.z,T[L+W+11]=B.itemSize===4?i.w:1)}}d={count:l,texture:A,size:new Ue(y,b)},n.set(c,d),c.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<u.length;_++)f+=u[_];let p=c.morphTargetsRelative?1:1-f;h.getUniforms().setValue(s,"morphTargetBaseInfluence",p),h.getUniforms().setValue(s,"morphTargetInfluences",u)}h.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Qg(s,e,t,n,i){let r=new WeakMap;function o(u){let a=i.render.frame,l=u.geometry,d=e.get(u,l);if(r.get(d)!==a&&(e.update(d),r.set(d,a)),u.isInstancedMesh&&(u.hasEventListener("dispose",h)===!1&&u.addEventListener("dispose",h),r.get(u)!==a&&(t.update(u.instanceMatrix,s.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,s.ARRAY_BUFFER),r.set(u,a))),u.isSkinnedMesh){let f=u.skeleton;r.get(f)!==a&&(f.update(),r.set(f,a))}return d}function c(){r=new WeakMap}function h(u){let a=u.target;a.removeEventListener("dispose",h),n.releaseStatesOfObject(a),t.remove(a.instanceMatrix),a.instanceColor!==null&&t.remove(a.instanceColor)}return{update:o,dispose:c}}var e0={[Bl]:"LINEAR_TONE_MAPPING",[Hl]:"REINHARD_TONE_MAPPING",[zl]:"CINEON_TONE_MAPPING",[Mr]:"ACES_FILMIC_TONE_MAPPING",[Vl]:"AGX_TONE_MAPPING",[Wl]:"NEUTRAL_TONE_MAPPING",[Gl]:"CUSTOM_TONE_MAPPING"};function t0(s,e,t,n,i,r){let o=new Qt(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,h=null,u=new gt;u.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ct([0,2,0,0,2,0],2));let a=new Ra({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),l=new pe(u,a),d=new wi(-1,1,1,-1,0,1),f=null,p=null,_=!1,m,g=null,S=[],E=!1;this.setSize=function(y,b){o.setSize(y,b),c!==null&&c.setSize(y,b),h!==null&&h.setSize(y,b);for(let T=0;T<S.length;T++){let A=S[T];A.setSize&&A.setSize(y,b)}},this.setEffects=function(y){S=y,E=S.length>0&&S[0].isRenderPass===!0;let b=o.width,T=o.height;S.length>0&&c===null&&(c=new Qt(b,T,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),h=new Qt(b,T,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<S.length;A++){let v=S[A];v.setSize&&v.setSize(b,T)}},this.begin=function(y,b){if(_||y.toneMapping===An&&S.length===0)return!1;if(g=b,b!==null){let T=b.width,A=b.height;(o.width!==T||o.height!==A)&&this.setSize(T,A)}return E===!1&&y.setRenderTarget(o),m=y.toneMapping,y.toneMapping=An,!0},this.hasRenderPass=function(){return E},this.end=function(y,b){y.toneMapping=m,_=!0;let T=o,A=c;for(let v=0;v<S.length;v++){let w=S[v];w.enabled!==!1&&(w.render(y,A,T,b),w.needsSwap!==!1&&(T=A,A=A===c?h:c))}if(f!==y.outputColorSpace||p!==y.toneMapping){f=y.outputColorSpace,p=y.toneMapping,a.defines={},Be.getTransfer(f)===Qe&&(a.defines.SRGB_TRANSFER="");let v=e0[p];v&&(a.defines[v]=""),a.needsUpdate=!0}a.uniforms.tDiffuse.value=T.texture,y.setRenderTarget(g),y.render(l,d),g=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),u.dispose(),a.dispose()}}var hd=new Ut,dc=new Mi(1,1),ud=new sr,dd=new Ta,fd=new fr,Xu=[],qu=[],Yu=new Float32Array(16),$u=new Float32Array(9),Ku=new Float32Array(4);function Gs(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Xu[i];if(r===void 0&&(r=new Float32Array(i),Xu[i]=r),e!==0){n.toArray(r,0);for(let o=1,c=0;o!==e;++o)c+=t,s[o].toArray(r,c)}return r}function Ct(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Pt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Oo(s,e){let t=qu[e];t===void 0&&(t=new Int32Array(e),qu[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function n0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function i0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2fv(this.addr,e),Pt(t,e)}}function s0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;s.uniform3fv(this.addr,e),Pt(t,e)}}function r0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4fv(this.addr,e),Pt(t,e)}}function a0(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,n))return;Ku.set(n),s.uniformMatrix2fv(this.addr,!1,Ku),Pt(t,n)}}function o0(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,n))return;$u.set(n),s.uniformMatrix3fv(this.addr,!1,$u),Pt(t,n)}}function l0(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,n))return;Yu.set(n),s.uniformMatrix4fv(this.addr,!1,Yu),Pt(t,n)}}function c0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function h0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2iv(this.addr,e),Pt(t,e)}}function u0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;s.uniform3iv(this.addr,e),Pt(t,e)}}function d0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4iv(this.addr,e),Pt(t,e)}}function f0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function p0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2uiv(this.addr,e),Pt(t,e)}}function m0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;s.uniform3uiv(this.addr,e),Pt(t,e)}}function g0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4uiv(this.addr,e),Pt(t,e)}}function _0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(dc.compareFunction=t.isReversedDepthBuffer()?Io:Ro,r=dc):r=hd,t.setTexture2D(e||r,i)}function v0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||dd,i)}function x0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||fd,i)}function y0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ud,i)}function S0(s){switch(s){case 5126:return n0;case 35664:return i0;case 35665:return s0;case 35666:return r0;case 35674:return a0;case 35675:return o0;case 35676:return l0;case 5124:case 35670:return c0;case 35667:case 35671:return h0;case 35668:case 35672:return u0;case 35669:case 35673:return d0;case 5125:return f0;case 36294:return p0;case 36295:return m0;case 36296:return g0;case 35678:case 36198:case 36298:case 36306:case 35682:return _0;case 35679:case 36299:case 36307:return v0;case 35680:case 36300:case 36308:case 36293:return x0;case 36289:case 36303:case 36311:case 36292:return y0}}function b0(s,e){s.uniform1fv(this.addr,e)}function M0(s,e){let t=Gs(e,this.size,2);s.uniform2fv(this.addr,t)}function T0(s,e){let t=Gs(e,this.size,3);s.uniform3fv(this.addr,t)}function E0(s,e){let t=Gs(e,this.size,4);s.uniform4fv(this.addr,t)}function w0(s,e){let t=Gs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function A0(s,e){let t=Gs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function R0(s,e){let t=Gs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function I0(s,e){s.uniform1iv(this.addr,e)}function C0(s,e){s.uniform2iv(this.addr,e)}function P0(s,e){s.uniform3iv(this.addr,e)}function L0(s,e){s.uniform4iv(this.addr,e)}function D0(s,e){s.uniform1uiv(this.addr,e)}function U0(s,e){s.uniform2uiv(this.addr,e)}function N0(s,e){s.uniform3uiv(this.addr,e)}function O0(s,e){s.uniform4uiv(this.addr,e)}function F0(s,e,t){let n=this.cache,i=e.length,r=Oo(t,i);Ct(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=dc:o=hd;for(let c=0;c!==i;++c)t.setTexture2D(e[c]||o,r[c])}function k0(s,e,t){let n=this.cache,i=e.length,r=Oo(t,i);Ct(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||dd,r[o])}function B0(s,e,t){let n=this.cache,i=e.length,r=Oo(t,i);Ct(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||fd,r[o])}function H0(s,e,t){let n=this.cache,i=e.length,r=Oo(t,i);Ct(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||ud,r[o])}function z0(s){switch(s){case 5126:return b0;case 35664:return M0;case 35665:return T0;case 35666:return E0;case 35674:return w0;case 35675:return A0;case 35676:return R0;case 5124:case 35670:return I0;case 35667:case 35671:return C0;case 35668:case 35672:return P0;case 35669:case 35673:return L0;case 5125:return D0;case 36294:return U0;case 36295:return N0;case 36296:return O0;case 35678:case 36198:case 36298:case 36306:case 35682:return F0;case 35679:case 36299:case 36307:return k0;case 35680:case 36300:case 36308:case 36293:return B0;case 36289:case 36303:case 36311:case 36292:return H0}}var fc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=S0(t.type)}},pc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=z0(t.type)}},mc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let c=i[r];c.setValue(e,t[c.id],n)}}},hc=/(\w+)(\])?(\[|\.)?/g;function ju(s,e){s.seq.push(e),s.map[e.id]=e}function G0(s,e,t){let n=s.name,i=n.length;for(hc.lastIndex=0;;){let r=hc.exec(n),o=hc.lastIndex,c=r[1],h=r[2]==="]",u=r[3];if(h&&(c=c|0),u===void 0||u==="["&&o+2===i){ju(t,u===void 0?new fc(c,s,e):new pc(c,s,e));break}else{let l=t.map[c];l===void 0&&(l=new mc(c),ju(t,l)),t=l}}}var zs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let c=e.getActiveUniform(t,o),h=e.getUniformLocation(t,c.name);G0(c,h,this)}let i=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let c=t[r],h=n[c.id];h.needsUpdate!==!1&&c.setValue(e,h.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Zu(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var V0=37297,W0=0;function X0(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let c=o+1;n.push(`${c===e?">":" "} ${c}: ${t[o]}`)}return n.join(`
`)}var Ju=new Le;function q0(s){Be._getMatrix(Ju,Be.workingColorSpace,s);let e=`mat3( ${Ju.elements.map(t=>t.toFixed(4))} )`;switch(Be.getTransfer(s)){case nr:return[e,"LinearTransferOETF"];case Qe:return[e,"sRGBTransferOETF"];default:return Te("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Qu(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let c=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+X0(s.getShaderSource(e),c)}else return r}function Y0(s,e){let t=q0(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var $0={[Bl]:"Linear",[Hl]:"Reinhard",[zl]:"Cineon",[Mr]:"ACESFilmic",[Vl]:"AgX",[Wl]:"Neutral",[Gl]:"Custom"};function K0(s,e){let t=$0[e];return t===void 0?(Te("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Po=new R;function j0(){Be.getLuminanceCoefficients(Po);let s=Po.x.toFixed(4),e=Po.y.toFixed(4),t=Po.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ur).join(`
`)}function J0(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Q0(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,c=1;r.type===s.FLOAT_MAT2&&(c=2),r.type===s.FLOAT_MAT3&&(c=3),r.type===s.FLOAT_MAT4&&(c=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:c}}return t}function Ur(s){return s!==""}function ed(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function td(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var e_=/^[ \t]*#include +<([\w\d./]+)>/gm;function gc(s){return s.replace(e_,n_)}var t_=new Map;function n_(s,e){let t=ke[e];if(t===void 0){let n=t_.get(e);if(n!==void 0)t=ke[n],Te('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return gc(t)}var i_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nd(s){return s.replace(i_,s_)}function s_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function id(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var r_={[qi]:"SHADOWMAP_TYPE_PCF",[Ls]:"SHADOWMAP_TYPE_VSM"};function a_(s){return r_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var o_={[Ai]:"ENVMAP_TYPE_CUBE",[$i]:"ENVMAP_TYPE_CUBE",[Tr]:"ENVMAP_TYPE_CUBE_UV"};function l_(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":o_[s.envMapMode]||"ENVMAP_TYPE_CUBE"}var c_={[$i]:"ENVMAP_MODE_REFRACTION"};function h_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":c_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var u_={[kl]:"ENVMAP_BLENDING_MULTIPLY",[yu]:"ENVMAP_BLENDING_MIX",[Su]:"ENVMAP_BLENDING_ADD"};function d_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":u_[s.combine]||"ENVMAP_BLENDING_NONE"}function f_(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function p_(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,c=t.fragmentShader,h=a_(t),u=l_(t),a=h_(t),l=d_(t),d=f_(t),f=Z0(t),p=J0(r),_=i.createProgram(),m,g,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ur).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ur).join(`
`),g.length>0&&(g+=`
`)):(m=[id(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+a:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ur).join(`
`),g=[id(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+a:"",t.envMap?"#define "+l:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==An?"#define TONE_MAPPING":"",t.toneMapping!==An?ke.tonemapping_pars_fragment:"",t.toneMapping!==An?K0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,Y0("linearToOutputTexel",t.outputColorSpace),j0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ur).join(`
`)),o=gc(o),o=ed(o,t),o=td(o,t),c=gc(c),c=ed(c,t),c=td(c,t),o=nd(o),c=nd(c),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let E=S+m+o,y=S+g+c,b=Zu(i,i.VERTEX_SHADER,E),T=Zu(i,i.FRAGMENT_SHADER,y);i.attachShader(_,b),i.attachShader(_,T),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(N){if(s.debug.checkShaderErrors){let F=i.getProgramInfoLog(_)||"",B=i.getShaderInfoLog(b)||"",L=i.getShaderInfoLog(T)||"",O=F.trim(),W=B.trim(),X=L.trim(),ne=!0,Y=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(ne=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,b,T);else{let Q=Qu(i,b,"vertex"),te=Qu(i,T,"fragment");Pe("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+O+`
`+Q+`
`+te)}else O!==""?Te("WebGLProgram: Program Info Log:",O):(W===""||X==="")&&(Y=!1);Y&&(N.diagnostics={runnable:ne,programLog:O,vertexShader:{log:W,prefix:m},fragmentShader:{log:X,prefix:g}})}i.deleteShader(b),i.deleteShader(T),v=new zs(i,_),w=Q0(i,_)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(_,V0)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=W0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=T,this}var m_=0,_c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vc(e),t.set(e,n)),n}},vc=class{constructor(e){this.id=m_++,this.code=e,this.usedTimes=0}};function g_(s){return s===Ii||s===Ir||s===Cr}function __(s,e,t,n,i,r){let o=new bs,c=new _c,h=new Set,u=[],a=new Map,l=n.logarithmicDepthBuffer,d=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return h.add(v),v===0?"uv":`uv${v}`}function _(v,w,C,N,F,B){let L=N.fog,O=F.geometry,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?N.environment:null,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,ne=e.get(v.envMap||W,X),Y=ne&&ne.mapping===Tr?ne.image.height:null,Q=f[v.type];v.precision!==null&&(d=n.getMaxPrecision(v.precision),d!==v.precision&&Te("WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let te=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Ie=te!==void 0?te.length:0,Ae=0;O.morphAttributes.position!==void 0&&(Ae=1),O.morphAttributes.normal!==void 0&&(Ae=2),O.morphAttributes.color!==void 0&&(Ae=3);let ht,qe,je,$;if(Q){let dt=Vn[Q];ht=dt.vertexShader,qe=dt.fragmentShader}else{ht=v.vertexShader,qe=v.fragmentShader;let dt=c.getVertexShaderStage(v),Ze=c.getFragmentShaderStage(v);c.update(v,dt,Ze),je=dt.id,$=Ze.id}let J=s.getRenderTarget(),xe=s.state.buffers.depth.getReversed(),De=F.isInstancedMesh===!0,_e=F.isBatchedMesh===!0,He=!!v.map,It=!!v.matcap,Ge=!!ne,Ke=!!v.aoMap,ut=!!v.lightMap,Xe=!!v.bumpMap&&v.wireframe===!1,_t=!!v.normalMap,Lt=!!v.displacementMap,Jt=!!v.emissiveMap,yt=!!v.metalnessMap,Et=!!v.roughnessMap,U=v.anisotropy>0,Bt=v.clearcoat>0,et=v.dispersion>0,I=v.retroreflectivity>0,x=v.iridescence>0,k=v.sheen>0,G=v.transmission>0,q=U&&!!v.anisotropyMap,ie=Bt&&!!v.clearcoatMap,se=Bt&&!!v.clearcoatNormalMap,K=Bt&&!!v.clearcoatRoughnessMap,Z=x&&!!v.iridescenceMap,re=x&&!!v.iridescenceThicknessMap,Ee=k&&!!v.sheenColorMap,ce=k&&!!v.sheenRoughnessMap,ae=!!v.specularMap,we=!!v.specularColorMap,Ce=!!v.specularIntensityMap,Oe=G&&!!v.transmissionMap,D=G&&!!v.thicknessMap,oe=!!v.gradientMap,j=!!v.alphaMap,le=v.alphaTest>0,fe=!!v.alphaHash,ee=!!v.extensions,Re=An;v.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Re=s.toneMapping);let be={shaderID:Q,shaderType:v.type,shaderName:v.name,vertexShader:ht,fragmentShader:qe,defines:v.defines,customVertexShaderID:je,customFragmentShaderID:$,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:_e,batchingColor:_e&&F._colorsTexture!==null,instancing:De,instancingColor:De&&F.instanceColor!==null,instancingMorph:De&&F.morphTexture!==null,outputColorSpace:J===null?s.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Be.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:He,matcap:It,envMap:Ge,envMapMode:Ge&&ne.mapping,envMapCubeUVHeight:Y,aoMap:Ke,lightMap:ut,bumpMap:Xe,normalMap:_t,displacementMap:Lt,emissiveMap:Jt,normalMapObjectSpace:_t&&v.normalMapType===Eu,normalMapTangentSpace:_t&&v.normalMapType===Ao,packedNormalMap:_t&&v.normalMapType===Ao&&g_(v.normalMap.format),metalnessMap:yt,roughnessMap:Et,anisotropy:U,anisotropyMap:q,clearcoat:Bt,clearcoatMap:ie,clearcoatNormalMap:se,clearcoatRoughnessMap:K,dispersion:et,retroreflection:I,iridescence:x,iridescenceMap:Z,iridescenceThicknessMap:re,sheen:k,sheenColorMap:Ee,sheenRoughnessMap:ce,specularMap:ae,specularColorMap:we,specularIntensityMap:Ce,transmission:G,transmissionMap:Oe,thicknessMap:D,gradientMap:oe,opaque:v.transparent===!1&&v.blending===Ds&&v.alphaToCoverage===!1,alphaMap:j,alphaTest:le,alphaHash:fe,combine:v.combine,mapUv:He&&p(v.map.channel),aoMapUv:Ke&&p(v.aoMap.channel),lightMapUv:ut&&p(v.lightMap.channel),bumpMapUv:Xe&&p(v.bumpMap.channel),normalMapUv:_t&&p(v.normalMap.channel),displacementMapUv:Lt&&p(v.displacementMap.channel),emissiveMapUv:Jt&&p(v.emissiveMap.channel),metalnessMapUv:yt&&p(v.metalnessMap.channel),roughnessMapUv:Et&&p(v.roughnessMap.channel),anisotropyMapUv:q&&p(v.anisotropyMap.channel),clearcoatMapUv:ie&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:se&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&p(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Z&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:re&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:ce&&p(v.sheenRoughnessMap.channel),specularMapUv:ae&&p(v.specularMap.channel),specularColorMapUv:we&&p(v.specularColorMap.channel),specularIntensityMapUv:Ce&&p(v.specularIntensityMap.channel),transmissionMapUv:Oe&&p(v.transmissionMap.channel),thicknessMapUv:D&&p(v.thicknessMap.channel),alphaMapUv:j&&p(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(_t||U),vertexNormals:!!O.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!O.attributes.uv&&(He||j),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||O.attributes.normal===void 0&&_t===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:l,reversedDepthBuffer:xe,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Ie,morphTextureStride:Ae,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:B.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:Re,decodeVideoTexture:He&&v.map.isVideoTexture===!0&&Be.getTransfer(v.map.colorSpace)===Qe,decodeVideoTextureEmissive:Jt&&v.emissiveMap.isVideoTexture===!0&&Be.getTransfer(v.emissiveMap.colorSpace)===Qe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ot,flipSided:v.side===Zt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ee&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&v.extensions.multiDraw===!0||_e)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return be.vertexUv1s=h.has(1),be.vertexUv2s=h.has(2),be.vertexUv3s=h.has(3),h.clear(),be}function m(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)w.push(C),w.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(g(w,v),S(w,v),w.push(s.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function g(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapCubeUVHeight),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.morphAttributeCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function S(v,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function E(v){let w=f[v.type],C;if(w){let N=Vn[w];C=ku.clone(N.uniforms)}else C=v.uniforms;return C}function y(v,w){let C=a.get(w);return C!==void 0?++C.usedTimes:(C=new p_(s,w,v,i),u.push(C),a.set(w,C)),C}function b(v){if(--v.usedTimes===0){let w=u.indexOf(v);u[w]=u[u.length-1],u.pop(),a.delete(v.cacheKey),v.destroy()}}function T(v){c.remove(v)}function A(){c.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:E,acquireProgram:y,releaseProgram:b,releaseShaderCache:T,programs:u,dispose:A}}function v_(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let c=s.get(o);return c===void 0&&(c={},s.set(o,c)),c}function n(o){s.delete(o)}function i(o,c,h){s.get(o)[c]=h}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function x_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function sd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function rd(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function c(d,f,p,_,m,g){let S=s[e];return S===void 0?(S={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:g},s[e]=S):(S.id=d.id,S.object=d,S.geometry=f,S.material=p,S.materialVariant=o(d),S.groupOrder=_,S.renderOrder=d.renderOrder,S.z=m,S.group=g),e++,S}function h(d,f,p,_,m,g,S){S.reversedDepth===!0&&(m=-m);let E=c(d,f,p,_,m,g);p.transmission>0?n.push(E):p.transparent===!0?i.push(E):t.push(E)}function u(d,f,p,_,m,g){let S=c(d,f,p,_,m,g);p.transmission>0?n.unshift(S):p.transparent===!0?i.unshift(S):t.unshift(S)}function a(d,f){t.length>1&&t.sort(d||x_),n.length>1&&n.sort(f||sd),i.length>1&&i.sort(f||sd)}function l(){for(let d=e,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:h,unshift:u,finish:l,sort:a}}function y_(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new rd,s.set(n,[o])):i>=r.length?(o=new rd,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function S_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new R,color:new ge};break;case"SpotLight":t={position:new R,direction:new R,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":t={color:new ge,position:new R,halfWidth:new R,halfHeight:new R};break}return s[e.id]=t,t}}}function b_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var M_=0;function T_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function E_(s){let e=new S_,t=b_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new R);let i=new R,r=new Ne,o=new Ne;function c(u){let a=0,l=0,d=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let f=0,p=0,_=0,m=0,g=0,S=0,E=0,y=0,b=0,T=0,A=0,v=0,w=0,C=0;u.sort(T_);for(let F=0,B=u.length;F<B;F++){let L=u[F],O=L.color,W=L.intensity,X=L.distance,ne=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ii?ne=L.shadow.map.texture:ne=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)a+=O.r*W,l+=O.g*W,d+=O.b*W;else if(L.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(L.sh.coefficients[Y],W);C++}else if(L.isSunLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Q=L.shadow,te=t.get(L);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[p]=te,n.sunShadowMap[p]=ne;let Ie=Q.getViewportCount();for(let Ae=0;Ae<Ie;Ae++)n.sunShadowMatrix[_+Ae]=Q.getMatrix(Ae),n.sunShadowCascade[_+Ae]=Q._cascadeData[Ae];_+=Ie,p++}n.sun[f]=Y,f++}else if(L.isDirectionalLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Q=L.shadow,te=t.get(L);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,n.directionalShadow[m]=te,n.directionalShadowMap[m]=ne,n.directionalShadowMatrix[m]=L.shadow.matrix,b++}n.directional[m]=Y,m++}else if(L.isSpotLight){let Y=e.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(O).multiplyScalar(W),Y.distance=X,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,n.spot[S]=Y;let Q=L.shadow;if(L.map&&(n.spotLightMap[v]=L.map,v++,Q.updateMatrices(L),L.castShadow&&w++),n.spotLightMatrix[S]=Q.matrix,L.castShadow){let te=t.get(L);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,n.spotShadow[S]=te,n.spotShadowMap[S]=ne,A++}S++}else if(L.isRectAreaLight){let Y=e.get(L);Y.color.copy(O).multiplyScalar(W),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),n.rectArea[E]=Y,E++}else if(L.isPointLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){let Q=L.shadow,te=t.get(L);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,te.shadowCameraNear=Q.camera.near,te.shadowCameraFar=Q.camera.far,n.pointShadow[g]=te,n.pointShadowMap[g]=ne,n.pointShadowMatrix[g]=L.shadow.matrix,T++}n.point[g]=Y,g++}else if(L.isHemisphereLight){let Y=e.get(L);Y.skyColor.copy(L.color).multiplyScalar(W),Y.groundColor.copy(L.groundColor).multiplyScalar(W),n.hemi[y]=Y,y++}}E>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=a,n.ambient[1]=l,n.ambient[2]=d;let N=n.hash;(N.sunLength!==f||N.directionalLength!==m||N.pointLength!==g||N.spotLength!==S||N.rectAreaLength!==E||N.hemiLength!==y||N.numSunShadows!==p||N.numDirectionalShadows!==b||N.numPointShadows!==T||N.numSpotShadows!==A||N.numSpotMaps!==v||N.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=m,n.spot.length=S,n.rectArea.length=E,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=A,n.spotShadowMap.length=A,n.spotLightMatrix.length=A+v-w,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,N.sunLength=f,N.directionalLength=m,N.pointLength=g,N.spotLength=S,N.rectAreaLength=E,N.hemiLength=y,N.numSunShadows=p,N.numDirectionalShadows=b,N.numPointShadows=T,N.numSpotShadows=A,N.numSpotMaps=v,N.numLightProbes=C,n.version=M_++)}function h(u,a){let l=0,d=0,f=0,p=0,_=0,m=0,g=a.matrixWorldInverse;for(let S=0,E=u.length;S<E;S++){let y=u[S];if(y.isSunLight){let b=n.sun[l];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),l++}else if(y.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(g),d++}else if(y.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let b=n.rectArea[_];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:c,setupView:h,state:n}}function ad(s){let e=new E_(s),t=[],n=[],i=[];function r(d){l.camera=d,t.length=0,n.length=0,i.length=0}function o(d){t.push(d)}function c(d){n.push(d)}function h(d){i.push(d)}function u(){e.setup(t)}function a(d){e.setupView(t,d)}let l={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:l,setupLights:u,setupLightsView:a,pushLight:o,pushShadow:c,pushLightProbeGrid:h}}function w_(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),c;return o===void 0?(c=new ad(s),e.set(i,[c])):r>=o.length?(c=new ad(s),o.push(c)):c=o[r],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var A_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,I_=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],C_=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],od=new Ne,Dr=new R,uc=new R;function P_(s,e,t){let n=new Rs,i=new Ue,r=new Ue,o=new it,c=new Ia,h=new Ca,u={},a=t.maxTextureSize,l={[Hn]:Zt,[Zt]:Hn,[Ot]:Ot},d=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:A_,fragmentShader:R_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new gt;p.setAttribute("position",new mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new pe(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qi;let g=this.type;this.render=function(T,A,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===tu&&(Te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qi);let w=s.getRenderTarget(),C=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),F=s.state;F.setBlending(zn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let B=g!==this.type;B&&A.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(O=>O.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,O=T.length;L<O;L++){let W=T[L],X=W.shadow;if(X===void 0){Te("WebGLShadowMap:",W,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);let ne=X.getFrameExtents();i.multiply(ne),r.copy(X.mapSize),(i.x>a||i.y>a)&&(i.x>a&&(r.x=Math.floor(a/ne.x),i.x=r.x*ne.x,X.mapSize.x=r.x),i.y>a&&(r.y=Math.floor(a/ne.y),i.y=r.y*ne.y,X.mapSize.y=r.y));let Y=s.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Y,X.map===null||B===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Ls){if(W.isPointLight){Te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Qt(i.x,i.y,{format:Ii,type:Cn,minFilter:Mt,magFilter:Mt,generateMipmaps:!1}),X.map.texture.name=W.name+".shadowMap",X.map.depthTexture=new Mi(i.x,i.y,dn),X.map.depthTexture.name=W.name+".shadowMapDepth",X.map.depthTexture.format=Nn,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=bt,X.map.depthTexture.magFilter=bt}else W.isPointLight?(X.map=new Do(i.x),X.map.depthTexture=new Aa(i.x,In)):(X.map=new Qt(i.x,i.y),X.map.depthTexture=new Mi(i.x,i.y,In)),X.map.depthTexture.name=W.name+".shadowMap",X.map.depthTexture.format=Nn,this.type===qi?(X.map.depthTexture.compareFunction=Y?Io:Ro,X.map.depthTexture.minFilter=Mt,X.map.depthTexture.magFilter=Mt):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=bt,X.map.depthTexture.magFilter=bt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==i.x||X.map.height!==i.y)&&X.map.setSize(i.x,i.y);let Q=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();W.isPointLight!==!0&&X.updateMatrices(W,v);for(let te=0;te<Q;te++){let Ie=X.getCamera(te);if(W.isPointLight){let Ae=X.camera,ht=X.matrix,qe=W.distance||Ae.far;qe!==Ae.far&&(Ae.far=qe,Ae.updateProjectionMatrix()),Dr.setFromMatrixPosition(W.matrixWorld),Ae.position.copy(Dr),uc.copy(Ae.position),uc.add(I_[te]),Ae.up.copy(C_[te]),Ae.lookAt(uc),Ae.updateMatrixWorld(),ht.makeTranslation(-Dr.x,-Dr.y,-Dr.z),od.multiplyMatrices(Ae.projectionMatrix,Ae.matrixWorldInverse),X._frustum.setFromProjectionMatrix(od,Ae.coordinateSystem,Ae.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)s.setRenderTarget(X.map,te),s.clear();else{te===0&&(s.setRenderTarget(X.map),s.clear());let Ae=X.getViewport(te);o.set(r.x*Ae.x,r.y*Ae.y,r.x*Ae.z,r.y*Ae.w),F.viewport(o)}n=X.getFrustum(te),y(A,v,Ie,W,this.type)}X.isPointLightShadow!==!0&&this.type===Ls&&S(X,v),X.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(w,C,N)};function S(T,A){let v=e.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Qt(i.x,i.y,{format:Ii,type:Cn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(A,null,v,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(A,null,v,f,_,null)}function E(T,A,v,w){let C=null,N=v.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)C=N;else if(C=v.isPointLight===!0?h:c,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let F=C.uuid,B=A.uuid,L=u[F];L===void 0&&(L={},u[F]=L);let O=L[B];O===void 0&&(O=C.clone(),L[B]=O,A.addEventListener("dispose",b)),C=O}if(C.visible=A.visible,C.wireframe=A.wireframe,w===Ls?C.side=A.shadowSide!==null?A.shadowSide:A.side:C.side=A.shadowSide!==null?A.shadowSide:l[A.side],C.alphaMap=A.alphaMap,C.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,C.map=A.map,C.clipShadows=A.clipShadows,C.clippingPlanes=A.clippingPlanes,C.clipIntersection=A.clipIntersection,C.displacementMap=A.displacementMap,C.displacementScale=A.displacementScale,C.displacementBias=A.displacementBias,C.wireframeLinewidth=A.wireframeLinewidth,C.linewidth=A.linewidth,v.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=s.properties.get(C);F.light=v}return C}function y(T,A,v,w,C){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&C===Ls)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,T.matrixWorld);let B=e.update(T),L=T.material;if(Array.isArray(L)){let O=B.groups;for(let W=0,X=O.length;W<X;W++){let ne=O[W],Y=L[ne.materialIndex];if(Y&&Y.visible){let Q=E(T,Y,w,C);T.onBeforeShadow(s,T,A,v,B,Q,ne),s.renderBufferDirect(v,null,B,Q,T,ne),T.onAfterShadow(s,T,A,v,B,Q,ne)}}}else if(L.visible){let O=E(T,L,w,C);T.onBeforeShadow(s,T,A,v,B,O,null),s.renderBufferDirect(v,null,B,O,T,null),T.onAfterShadow(s,T,A,v,B,O,null)}}let F=T.children;for(let B=0,L=F.length;B<L;B++)y(F[B],A,v,w,C)}function b(T){T.target.removeEventListener("dispose",b);for(let v in u){let w=u[v],C=T.target.uuid;C in w&&(w[C].dispose(),delete w[C])}}}function L_(s,e){function t(){let D=!1,oe=new it,j=null,le=new it(0,0,0,0);return{setMask:function(fe){j!==fe&&!D&&(s.colorMask(fe,fe,fe,fe),j=fe)},setLocked:function(fe){D=fe},setClear:function(fe,ee,Re,be,dt){dt===!0&&(fe*=be,ee*=be,Re*=be),oe.set(fe,ee,Re,be),le.equals(oe)===!1&&(s.clearColor(fe,ee,Re,be),le.copy(oe))},reset:function(){D=!1,j=null,le.set(-1,0,0,0)}}}function n(){let D=!1,oe=!1,j=null,le=null,fe=null;return{setReversed:function(ee){if(oe!==ee){let Re=e.get("EXT_clip_control");ee?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),oe=ee;let be=fe;fe=null,this.setClear(be)}},getReversed:function(){return oe},setTest:function(ee){ee?J(s.DEPTH_TEST):xe(s.DEPTH_TEST)},setMask:function(ee){j!==ee&&!D&&(s.depthMask(ee),j=ee)},setFunc:function(ee){if(oe&&(ee=Ou[ee]),le!==ee){switch(ee){case ma:s.depthFunc(s.NEVER);break;case ga:s.depthFunc(s.ALWAYS);break;case _a:s.depthFunc(s.LESS);break;case gs:s.depthFunc(s.LEQUAL);break;case va:s.depthFunc(s.EQUAL);break;case xa:s.depthFunc(s.GEQUAL);break;case ya:s.depthFunc(s.GREATER);break;case Sa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}le=ee}},setLocked:function(ee){D=ee},setClear:function(ee){fe!==ee&&(fe=ee,oe&&(ee=1-ee),s.clearDepth(ee))},reset:function(){D=!1,j=null,le=null,fe=null,oe=!1}}}function i(){let D=!1,oe=null,j=null,le=null,fe=null,ee=null,Re=null,be=null,dt=null;return{setTest:function(Ze){D||(Ze?J(s.STENCIL_TEST):xe(s.STENCIL_TEST))},setMask:function(Ze){oe!==Ze&&!D&&(s.stencilMask(Ze),oe=Ze)},setFunc:function(Ze,xn,Pn){(j!==Ze||le!==xn||fe!==Pn)&&(s.stencilFunc(Ze,xn,Pn),j=Ze,le=xn,fe=Pn)},setOp:function(Ze,xn,Pn){(ee!==Ze||Re!==xn||be!==Pn)&&(s.stencilOp(Ze,xn,Pn),ee=Ze,Re=xn,be=Pn)},setLocked:function(Ze){D=Ze},setClear:function(Ze){dt!==Ze&&(s.clearStencil(Ze),dt=Ze)},reset:function(){D=!1,oe=null,j=null,le=null,fe=null,ee=null,Re=null,be=null,dt=null}}}let r=new t,o=new n,c=new i,h=new WeakMap,u=new WeakMap,a={},l={},d={},f=new WeakMap,p=[],_=null,m=!1,g=null,S=null,E=null,y=null,b=null,T=null,A=null,v=new ge(0,0,0),w=0,C=!1,N=null,F=null,B=null,L=null,O=null,W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ne=0,Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(Y)[1]),X=ne>=1):Y.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),X=ne>=2);let Q=null,te={},Ie=s.getParameter(s.SCISSOR_BOX),Ae=s.getParameter(s.VIEWPORT),ht=new it().fromArray(Ie),qe=new it().fromArray(Ae);function je(D,oe,j,le){let fe=new Uint8Array(4),ee=s.createTexture();s.bindTexture(D,ee),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Re=0;Re<j;Re++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(oe,0,s.RGBA,1,1,le,0,s.RGBA,s.UNSIGNED_BYTE,fe):s.texImage2D(oe+Re,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,fe);return ee}let $={};$[s.TEXTURE_2D]=je(s.TEXTURE_2D,s.TEXTURE_2D,1),$[s.TEXTURE_CUBE_MAP]=je(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[s.TEXTURE_2D_ARRAY]=je(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),$[s.TEXTURE_3D]=je(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),c.setClear(0),J(s.DEPTH_TEST),o.setFunc(gs),Xe(!1),_t(Dl),J(s.CULL_FACE),Ke(zn);function J(D){a[D]!==!0&&(s.enable(D),a[D]=!0)}function xe(D){a[D]!==!1&&(s.disable(D),a[D]=!1)}function De(D,oe){return d[D]!==oe?(s.bindFramebuffer(D,oe),d[D]=oe,D===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=oe),D===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=oe),!0):!1}function _e(D,oe){let j=p,le=!1;if(D){j=f.get(oe),j===void 0&&(j=[],f.set(oe,j));let fe=D.textures;if(j.length!==fe.length||j[0]!==s.COLOR_ATTACHMENT0){for(let ee=0,Re=fe.length;ee<Re;ee++)j[ee]=s.COLOR_ATTACHMENT0+ee;j.length=fe.length,le=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,le=!0);le&&s.drawBuffers(j)}function He(D){return _!==D?(s.useProgram(D),_=D,!0):!1}let It={[Yi]:s.FUNC_ADD,[iu]:s.FUNC_SUBTRACT,[su]:s.FUNC_REVERSE_SUBTRACT};It[ru]=s.MIN,It[au]=s.MAX;let Ge={[ou]:s.ZERO,[lu]:s.ONE,[cu]:s.SRC_COLOR,[Ol]:s.SRC_ALPHA,[mu]:s.SRC_ALPHA_SATURATE,[fu]:s.DST_COLOR,[uu]:s.DST_ALPHA,[hu]:s.ONE_MINUS_SRC_COLOR,[Fl]:s.ONE_MINUS_SRC_ALPHA,[pu]:s.ONE_MINUS_DST_COLOR,[du]:s.ONE_MINUS_DST_ALPHA,[gu]:s.CONSTANT_COLOR,[_u]:s.ONE_MINUS_CONSTANT_COLOR,[vu]:s.CONSTANT_ALPHA,[xu]:s.ONE_MINUS_CONSTANT_ALPHA};function Ke(D,oe,j,le,fe,ee,Re,be,dt,Ze){if(D===zn){m===!0&&(xe(s.BLEND),m=!1);return}if(m===!1&&(J(s.BLEND),m=!0),D!==nu){if(D!==g||Ze!==C){if((S!==Yi||b!==Yi)&&(s.blendEquation(s.FUNC_ADD),S=Yi,b=Yi),Ze)switch(D){case Ds:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Us:s.blendFunc(s.ONE,s.ONE);break;case Ul:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Nl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Pe("WebGLState: Invalid blending: ",D);break}else switch(D){case Ds:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Us:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ul:Pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nl:Pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pe("WebGLState: Invalid blending: ",D);break}E=null,y=null,T=null,A=null,v.set(0,0,0),w=0,g=D,C=Ze}return}fe=fe||oe,ee=ee||j,Re=Re||le,(oe!==S||fe!==b)&&(s.blendEquationSeparate(It[oe],It[fe]),S=oe,b=fe),(j!==E||le!==y||ee!==T||Re!==A)&&(s.blendFuncSeparate(Ge[j],Ge[le],Ge[ee],Ge[Re]),E=j,y=le,T=ee,A=Re),(be.equals(v)===!1||dt!==w)&&(s.blendColor(be.r,be.g,be.b,dt),v.copy(be),w=dt),g=D,C=!1}function ut(D,oe){D.side===Ot?xe(s.CULL_FACE):J(s.CULL_FACE);let j=D.side===Zt;oe&&(j=!j),Xe(j),D.blending===Ds&&D.transparent===!1?Ke(zn):Ke(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let le=D.stencilWrite;c.setTest(le),le&&(c.setMask(D.stencilWriteMask),c.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),c.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Jt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?J(s.SAMPLE_ALPHA_TO_COVERAGE):xe(s.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(D){N!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),N=D)}function _t(D){D!==Qh?(J(s.CULL_FACE),D!==F&&(D===Dl?s.cullFace(s.BACK):D===eu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):xe(s.CULL_FACE),F=D}function Lt(D){D!==B&&(X&&s.lineWidth(D),B=D)}function Jt(D,oe,j){D?(J(s.POLYGON_OFFSET_FILL),(L!==oe||O!==j)&&(L=oe,O=j,o.getReversed()&&(oe=-oe),s.polygonOffset(oe,j))):xe(s.POLYGON_OFFSET_FILL)}function yt(D){D?J(s.SCISSOR_TEST):xe(s.SCISSOR_TEST)}function Et(D){D===void 0&&(D=s.TEXTURE0+W-1),Q!==D&&(s.activeTexture(D),Q=D)}function U(D,oe,j){j===void 0&&(Q===null?j=s.TEXTURE0+W-1:j=Q);let le=te[j];le===void 0&&(le={type:void 0,texture:void 0},te[j]=le),(le.type!==D||le.texture!==oe)&&(Q!==j&&(s.activeTexture(j),Q=j),s.bindTexture(D,oe||$[D]),le.type=D,le.texture=oe)}function Bt(){let D=te[Q];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function et(){try{s.compressedTexImage2D(...arguments)}catch(D){Pe("WebGLState:",D)}}function I(){try{s.compressedTexImage3D(...arguments)}catch(D){Pe("WebGLState:",D)}}function x(){try{s.texSubImage2D(...arguments)}catch(D){Pe("WebGLState:",D)}}function k(){try{s.texSubImage3D(...arguments)}catch(D){Pe("WebGLState:",D)}}function G(){try{s.compressedTexSubImage2D(...arguments)}catch(D){Pe("WebGLState:",D)}}function q(){try{s.compressedTexSubImage3D(...arguments)}catch(D){Pe("WebGLState:",D)}}function ie(){try{s.texStorage2D(...arguments)}catch(D){Pe("WebGLState:",D)}}function se(){try{s.texStorage3D(...arguments)}catch(D){Pe("WebGLState:",D)}}function K(){try{s.texImage2D(...arguments)}catch(D){Pe("WebGLState:",D)}}function Z(){try{s.texImage3D(...arguments)}catch(D){Pe("WebGLState:",D)}}function re(D){return l[D]!==void 0?l[D]:s.getParameter(D)}function Ee(D,oe){l[D]!==oe&&(s.pixelStorei(D,oe),l[D]=oe)}function ce(D){ht.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),ht.copy(D))}function ae(D){qe.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),qe.copy(D))}function we(D,oe){let j=u.get(oe);j===void 0&&(j=new WeakMap,u.set(oe,j));let le=j.get(D);le===void 0&&(le=s.getUniformBlockIndex(oe,D.name),j.set(D,le))}function Ce(D,oe){let le=u.get(oe).get(D);h.get(oe)!==le&&(s.uniformBlockBinding(oe,le,D.__bindingPointIndex),h.set(oe,le))}function Oe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),a={},l={},Q=null,te={},d={},f=new WeakMap,p=[],_=null,m=!1,g=null,S=null,E=null,y=null,b=null,T=null,A=null,v=new ge(0,0,0),w=0,C=!1,N=null,F=null,B=null,L=null,O=null,ht.set(0,0,s.canvas.width,s.canvas.height),qe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),c.reset()}return{buffers:{color:r,depth:o,stencil:c},enable:J,disable:xe,bindFramebuffer:De,drawBuffers:_e,useProgram:He,setBlending:Ke,setMaterial:ut,setFlipSided:Xe,setCullFace:_t,setLineWidth:Lt,setPolygonOffset:Jt,setScissorTest:yt,activeTexture:Et,bindTexture:U,unbindTexture:Bt,compressedTexImage2D:et,compressedTexImage3D:I,texImage2D:K,texImage3D:Z,pixelStorei:Ee,getParameter:re,updateUBOMapping:we,uniformBlockBinding:Ce,texStorage2D:ie,texStorage3D:se,texSubImage2D:x,texSubImage3D:k,compressedTexSubImage2D:G,compressedTexSubImage3D:q,scissor:ce,viewport:ae,reset:Oe}}function D_(s,e,t,n,i,r,o){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ue,a=new WeakMap,l=new Set,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,x){return p?new OffscreenCanvas(I,x):xs("canvas")}function m(I,x,k){let G=1,q=et(I);if((q.width>k||q.height>k)&&(G=k/Math.max(q.width,q.height)),G<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ie=Math.floor(G*q.width),se=Math.floor(G*q.height);d===void 0&&(d=_(ie,se));let K=x?_(ie,se):d;return K.width=ie,K.height=se,K.getContext("2d").drawImage(I,0,0,ie,se),Te("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+ie+"x"+se+")."),K}else return"data"in I&&Te("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),I;return I}function g(I){return I.generateMipmaps}function S(I){s.generateMipmap(I)}function E(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(I,x,k,G,q,ie=!1){if(I!==null){if(s[I]!==void 0)return s[I];Te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let se;G&&(se=e.get("EXT_texture_norm16"),se||Te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=x;if(x===s.RED&&(k===s.FLOAT&&(K=s.R32F),k===s.HALF_FLOAT&&(K=s.R16F),k===s.UNSIGNED_BYTE&&(K=s.R8),k===s.UNSIGNED_SHORT&&se&&(K=se.R16_EXT),k===s.SHORT&&se&&(K=se.R16_SNORM_EXT)),x===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.R8UI),k===s.UNSIGNED_SHORT&&(K=s.R16UI),k===s.UNSIGNED_INT&&(K=s.R32UI),k===s.BYTE&&(K=s.R8I),k===s.SHORT&&(K=s.R16I),k===s.INT&&(K=s.R32I)),x===s.RG&&(k===s.FLOAT&&(K=s.RG32F),k===s.HALF_FLOAT&&(K=s.RG16F),k===s.UNSIGNED_BYTE&&(K=s.RG8),k===s.UNSIGNED_SHORT&&se&&(K=se.RG16_EXT),k===s.SHORT&&se&&(K=se.RG16_SNORM_EXT)),x===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.RG8UI),k===s.UNSIGNED_SHORT&&(K=s.RG16UI),k===s.UNSIGNED_INT&&(K=s.RG32UI),k===s.BYTE&&(K=s.RG8I),k===s.SHORT&&(K=s.RG16I),k===s.INT&&(K=s.RG32I)),x===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.RGB8UI),k===s.UNSIGNED_SHORT&&(K=s.RGB16UI),k===s.UNSIGNED_INT&&(K=s.RGB32UI),k===s.BYTE&&(K=s.RGB8I),k===s.SHORT&&(K=s.RGB16I),k===s.INT&&(K=s.RGB32I)),x===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),k===s.UNSIGNED_INT&&(K=s.RGBA32UI),k===s.BYTE&&(K=s.RGBA8I),k===s.SHORT&&(K=s.RGBA16I),k===s.INT&&(K=s.RGBA32I)),x===s.RGB&&(k===s.UNSIGNED_SHORT&&se&&(K=se.RGB16_EXT),k===s.SHORT&&se&&(K=se.RGB16_SNORM_EXT),k===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),x===s.RGBA){let Z=ie?nr:Be.getTransfer(q);k===s.FLOAT&&(K=s.RGBA32F),k===s.HALF_FLOAT&&(K=s.RGBA16F),k===s.UNSIGNED_BYTE&&(K=Z===Qe?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT&&se&&(K=se.RGBA16_EXT),k===s.SHORT&&se&&(K=se.RGBA16_SNORM_EXT),k===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function b(I,x){let k;return I?x===null||x===In||x===Fs?k=s.DEPTH24_STENCIL8:x===dn?k=s.DEPTH32F_STENCIL8:x===Os&&(k=s.DEPTH24_STENCIL8,Te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===In||x===Fs?k=s.DEPTH_COMPONENT24:x===dn?k=s.DEPTH_COMPONENT32F:x===Os&&(k=s.DEPTH_COMPONENT16),k}function T(I,x){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==bt&&I.minFilter!==Mt?Math.log2(Math.max(x.width,x.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?x.mipmaps.length:1}function A(I){let x=I.target;x.removeEventListener("dispose",A),w(x),x.isVideoTexture&&a.delete(x),x.isHTMLTexture&&l.delete(x)}function v(I){let x=I.target;x.removeEventListener("dispose",v),N(x)}function w(I){let x=n.get(I);if(x.__webglInit===void 0)return;let k=I.source,G=f.get(k);if(G){let q=G[x.__cacheKey];q.usedTimes--,q.usedTimes===0&&C(I),Object.keys(G).length===0&&f.delete(k)}n.remove(I)}function C(I){let x=n.get(I);s.deleteTexture(x.__webglTexture);let k=I.source,G=f.get(k);delete G[x.__cacheKey],o.memory.textures--}function N(I){let x=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(x.__webglFramebuffer[G]))for(let q=0;q<x.__webglFramebuffer[G].length;q++)s.deleteFramebuffer(x.__webglFramebuffer[G][q]);else s.deleteFramebuffer(x.__webglFramebuffer[G]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[G])}else{if(Array.isArray(x.__webglFramebuffer))for(let G=0;G<x.__webglFramebuffer.length;G++)s.deleteFramebuffer(x.__webglFramebuffer[G]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let G=0;G<x.__webglColorRenderbuffer.length;G++)x.__webglColorRenderbuffer[G]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[G]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let k=I.textures;for(let G=0,q=k.length;G<q;G++){let ie=n.get(k[G]);ie.__webglTexture&&(s.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove(k[G])}n.remove(I)}let F=0;function B(){F=0}function L(){return F}function O(I){F=I}function W(){let I=F;return I>=i.maxTextures&&Te("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+i.maxTextures),F+=1,I}function X(I){let x=[];return x.push(I.wrapS),x.push(I.wrapT),x.push(I.wrapR||0),x.push(I.magFilter),x.push(I.minFilter),x.push(I.anisotropy),x.push(I.internalFormat),x.push(I.format),x.push(I.type),x.push(I.generateMipmaps),x.push(I.premultiplyAlpha),x.push(I.flipY),x.push(I.unpackAlignment),x.push(I.colorSpace),x.join()}function ne(I,x){let k=n.get(I);if(I.isVideoTexture&&U(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&k.__version!==I.version){let G=I.image;if(G===null)Te("WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)Te("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(k,I,x);return}}else I.isExternalTexture&&(k.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+x)}function Y(I,x){let k=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){xe(k,I,x);return}else I.isExternalTexture&&(k.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+x)}function Q(I,x){let k=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){xe(k,I,x);return}t.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+x)}function te(I,x){let k=n.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&k.__version!==I.version){De(k,I,x);return}t.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+x)}let Ie={[ln]:s.REPEAT,[gn]:s.CLAMP_TO_EDGE,[_s]:s.MIRRORED_REPEAT},Ae={[bt]:s.NEAREST,[Ga]:s.NEAREST_MIPMAP_NEAREST,[Ki]:s.NEAREST_MIPMAP_LINEAR,[Mt]:s.LINEAR,[Ns]:s.LINEAR_MIPMAP_NEAREST,[Rn]:s.LINEAR_MIPMAP_LINEAR},ht={[Au]:s.NEVER,[Lu]:s.ALWAYS,[Ru]:s.LESS,[Ro]:s.LEQUAL,[Iu]:s.EQUAL,[Io]:s.GEQUAL,[Cu]:s.GREATER,[Pu]:s.NOTEQUAL};function qe(I,x){if(x.type===dn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Mt||x.magFilter===Ns||x.magFilter===Ki||x.magFilter===Rn||x.minFilter===Mt||x.minFilter===Ns||x.minFilter===Ki||x.minFilter===Rn)&&Te("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,Ie[x.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,Ie[x.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,Ie[x.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,Ae[x.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,Ae[x.minFilter]),x.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,ht[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===bt||x.minFilter!==Ki&&x.minFilter!==Rn||x.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function je(I,x){let k=!1;I.__webglInit===void 0&&(I.__webglInit=!0,x.addEventListener("dispose",A));let G=x.source,q=f.get(G);q===void 0&&(q={},f.set(G,q));let ie=X(x);if(ie!==I.__cacheKey){q[ie]===void 0&&(q[ie]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,k=!0),q[ie].usedTimes++;let se=q[I.__cacheKey];se!==void 0&&(q[I.__cacheKey].usedTimes--,se.usedTimes===0&&C(x)),I.__cacheKey=ie,I.__webglTexture=q[ie].texture}return k}function $(I,x,k){return Math.floor(Math.floor(I/k)/x)}function J(I,x,k,G){let ie=I.updateRanges;if(ie.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,x.width,x.height,k,G,x.data);else{ie.sort((Ee,ce)=>Ee.start-ce.start);let se=0;for(let Ee=1;Ee<ie.length;Ee++){let ce=ie[se],ae=ie[Ee],we=ce.start+ce.count,Ce=$(ae.start,x.width,4),Oe=$(ce.start,x.width,4);ae.start<=we+1&&Ce===Oe&&$(ae.start+ae.count-1,x.width,4)===Ce?ce.count=Math.max(ce.count,ae.start+ae.count-ce.start):(++se,ie[se]=ae)}ie.length=se+1;let K=t.getParameter(s.UNPACK_ROW_LENGTH),Z=t.getParameter(s.UNPACK_SKIP_PIXELS),re=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,x.width);for(let Ee=0,ce=ie.length;Ee<ce;Ee++){let ae=ie[Ee],we=Math.floor(ae.start/4),Ce=Math.ceil(ae.count/4),Oe=we%x.width,D=Math.floor(we/x.width),oe=Ce,j=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Oe),t.pixelStorei(s.UNPACK_SKIP_ROWS,D),t.texSubImage2D(s.TEXTURE_2D,0,Oe,D,oe,j,k,G,x.data)}I.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,K),t.pixelStorei(s.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(s.UNPACK_SKIP_ROWS,re)}}function xe(I,x,k){let G=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(G=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&(G=s.TEXTURE_3D);let q=je(I,x),ie=x.source;t.bindTexture(G,I.__webglTexture,s.TEXTURE0+k);let se=n.get(ie);if(ie.version!==se.__version||q===!0){if(t.activeTexture(s.TEXTURE0+k),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let j=Be.getPrimaries(Be.workingColorSpace),le=x.colorSpace===hi?null:Be.getPrimaries(x.colorSpace),fe=x.colorSpace===hi||j===le?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe)}t.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment);let Z=m(x.image,!1,i.maxTextureSize);Z=Bt(x,Z);let re=r.convert(x.format,x.colorSpace),Ee=r.convert(x.type),ce=y(x.internalFormat,re,Ee,x.normalized,x.colorSpace,x.isVideoTexture);qe(G,x);let ae,we=x.mipmaps,Ce=x.isVideoTexture!==!0,Oe=se.__version===void 0||q===!0,D=ie.dataReady,oe=T(x,Z);if(x.isDepthTexture)ce=b(x.format===Ri,x.type),Oe&&(Ce?t.texStorage2D(s.TEXTURE_2D,1,ce,Z.width,Z.height):t.texImage2D(s.TEXTURE_2D,0,ce,Z.width,Z.height,0,re,Ee,null));else if(x.isDataTexture)if(we.length>0){Ce&&Oe&&t.texStorage2D(s.TEXTURE_2D,oe,ce,we[0].width,we[0].height);for(let j=0,le=we.length;j<le;j++)ae=we[j],Ce?D&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,ae.width,ae.height,re,Ee,ae.data):t.texImage2D(s.TEXTURE_2D,j,ce,ae.width,ae.height,0,re,Ee,ae.data);x.generateMipmaps=!1}else Ce?(Oe&&t.texStorage2D(s.TEXTURE_2D,oe,ce,Z.width,Z.height),D&&J(x,Z,re,Ee)):t.texImage2D(s.TEXTURE_2D,0,ce,Z.width,Z.height,0,re,Ee,Z.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Ce&&Oe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,oe,ce,we[0].width,we[0].height,Z.depth);for(let j=0,le=we.length;j<le;j++)if(ae=we[j],x.format!==fn)if(re!==null)if(Ce){if(D)if(x.layerUpdates.size>0){let fe=rc(ae.width,ae.height,x.format,x.type);for(let ee of x.layerUpdates){let Re=ae.data.subarray(ee*fe/ae.data.BYTES_PER_ELEMENT,(ee+1)*fe/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,ee,ae.width,ae.height,1,re,Re)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,ae.width,ae.height,Z.depth,re,ae.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,j,ce,ae.width,ae.height,Z.depth,0,ae.data,0,0);else Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?D&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,ae.width,ae.height,Z.depth,re,Ee,ae.data):t.texImage3D(s.TEXTURE_2D_ARRAY,j,ce,ae.width,ae.height,Z.depth,0,re,Ee,ae.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{Ce&&Oe&&t.texStorage2D(s.TEXTURE_2D,oe,ce,we[0].width,we[0].height);for(let j=0,le=we.length;j<le;j++)ae=we[j],x.format!==fn?re!==null?Ce?D&&t.compressedTexSubImage2D(s.TEXTURE_2D,j,0,0,ae.width,ae.height,re,ae.data):t.compressedTexImage2D(s.TEXTURE_2D,j,ce,ae.width,ae.height,0,ae.data):Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?D&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,ae.width,ae.height,re,Ee,ae.data):t.texImage2D(s.TEXTURE_2D,j,ce,ae.width,ae.height,0,re,Ee,ae.data)}else if(x.isDataArrayTexture)if(Ce){if(Oe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,oe,ce,Z.width,Z.height,Z.depth),D)if(x.layerUpdates.size>0){let j=rc(Z.width,Z.height,x.format,x.type);for(let le of x.layerUpdates){let fe=Z.data.subarray(le*j/Z.data.BYTES_PER_ELEMENT,(le+1)*j/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,le,Z.width,Z.height,1,re,Ee,fe)}x.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,re,Ee,Z.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ce,Z.width,Z.height,Z.depth,0,re,Ee,Z.data);else if(x.isData3DTexture)Ce?(Oe&&t.texStorage3D(s.TEXTURE_3D,oe,ce,Z.width,Z.height,Z.depth),D&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,re,Ee,Z.data)):t.texImage3D(s.TEXTURE_3D,0,ce,Z.width,Z.height,Z.depth,0,re,Ee,Z.data);else if(x.isFramebufferTexture){if(Oe)if(Ce)t.texStorage2D(s.TEXTURE_2D,oe,ce,Z.width,Z.height);else{let j=Z.width,le=Z.height;for(let fe=0;fe<oe;fe++)t.texImage2D(s.TEXTURE_2D,fe,ce,j,le,0,re,Ee,null),j>>=1,le>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in s){let j=s.canvas;if(j.hasAttribute("layoutsubtree")||j.setAttribute("layoutsubtree","true"),Z.parentNode!==j){j.appendChild(Z),l.add(x),j.onpaint=le=>{let fe=le.changedElements;for(let ee of l)fe.includes(ee.image)&&(ee.needsUpdate=!0)},j.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Z);else{let fe=s.RGBA,ee=s.RGBA,Re=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,fe,ee,Re,Z)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(we.length>0){if(Ce&&Oe){let j=et(we[0]);t.texStorage2D(s.TEXTURE_2D,oe,ce,j.width,j.height)}for(let j=0,le=we.length;j<le;j++)ae=we[j],Ce?D&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,re,Ee,ae):t.texImage2D(s.TEXTURE_2D,j,ce,re,Ee,ae);x.generateMipmaps=!1}else if(Ce){if(Oe){let j=et(Z);t.texStorage2D(s.TEXTURE_2D,oe,ce,j.width,j.height)}D&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,re,Ee,Z)}else t.texImage2D(s.TEXTURE_2D,0,ce,re,Ee,Z);g(x)&&S(G),se.__version=ie.version,x.onUpdate&&x.onUpdate(x)}I.__version=x.version}function De(I,x,k){if(x.image.length!==6)return;let G=je(I,x),q=x.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+k);let ie=n.get(q);if(q.version!==ie.__version||G===!0){t.activeTexture(s.TEXTURE0+k);let se=Be.getPrimaries(Be.workingColorSpace),K=x.colorSpace===hi?null:Be.getPrimaries(x.colorSpace),Z=x.colorSpace===hi||se===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let re=x.isCompressedTexture||x.image[0].isCompressedTexture,Ee=x.image[0]&&x.image[0].isDataTexture,ce=[];for(let ee=0;ee<6;ee++)!re&&!Ee?ce[ee]=m(x.image[ee],!0,i.maxCubemapSize):ce[ee]=Ee?x.image[ee].image:x.image[ee],ce[ee]=Bt(x,ce[ee]);let ae=ce[0],we=r.convert(x.format,x.colorSpace),Ce=r.convert(x.type),Oe=y(x.internalFormat,we,Ce,x.normalized,x.colorSpace),D=x.isVideoTexture!==!0,oe=ie.__version===void 0||G===!0,j=q.dataReady,le=T(x,ae);qe(s.TEXTURE_CUBE_MAP,x);let fe;if(re){D&&oe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,le,Oe,ae.width,ae.height);for(let ee=0;ee<6;ee++){fe=ce[ee].mipmaps;for(let Re=0;Re<fe.length;Re++){let be=fe[Re];x.format!==fn?we!==null?D?j&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Re,0,0,be.width,be.height,we,be.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Re,Oe,be.width,be.height,0,be.data):Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Re,0,0,be.width,be.height,we,Ce,be.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Re,Oe,be.width,be.height,0,we,Ce,be.data)}}}else{if(fe=x.mipmaps,D&&oe){fe.length>0&&le++;let ee=et(ce[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,le,Oe,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(Ee){D?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ce[ee].width,ce[ee].height,we,Ce,ce[ee].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Oe,ce[ee].width,ce[ee].height,0,we,Ce,ce[ee].data);for(let Re=0;Re<fe.length;Re++){let dt=fe[Re].image[ee].image;D?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Re+1,0,0,dt.width,dt.height,we,Ce,dt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Re+1,Oe,dt.width,dt.height,0,we,Ce,dt.data)}}else{D?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,we,Ce,ce[ee]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Oe,we,Ce,ce[ee]);for(let Re=0;Re<fe.length;Re++){let be=fe[Re];D?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Re+1,0,0,we,Ce,be.image[ee]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Re+1,Oe,we,Ce,be.image[ee])}}}g(x)&&S(s.TEXTURE_CUBE_MAP),ie.__version=q.version,x.onUpdate&&x.onUpdate(x)}I.__version=x.version}function _e(I,x,k,G,q,ie){let se=r.convert(k.format,k.colorSpace),K=r.convert(k.type),Z=y(k.internalFormat,se,K,k.normalized,k.colorSpace),re=n.get(x),Ee=n.get(k);if(Ee.__renderTarget=x,!re.__hasExternalTextures){let ce=Math.max(1,x.width>>ie),ae=Math.max(1,x.height>>ie);q===s.TEXTURE_3D||q===s.TEXTURE_2D_ARRAY?t.texImage3D(q,ie,Z,ce,ae,x.depth,0,se,K,null):t.texImage2D(q,ie,Z,ce,ae,0,se,K,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),Et(x)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,G,q,Ee.__webglTexture,0,yt(x)):(q===s.TEXTURE_2D||q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,G,q,Ee.__webglTexture,ie),t.bindFramebuffer(s.FRAMEBUFFER,null)}function He(I,x,k){if(s.bindRenderbuffer(s.RENDERBUFFER,I),x.depthBuffer){let G=x.depthTexture,q=G&&G.isDepthTexture?G.type:null,ie=b(x.stencilBuffer,q),se=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Et(x)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,yt(x),ie,x.width,x.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,yt(x),ie,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,ie,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,I)}else{let G=x.textures;for(let q=0;q<G.length;q++){let ie=G[q],se=r.convert(ie.format,ie.colorSpace),K=r.convert(ie.type),Z=y(ie.internalFormat,se,K,ie.normalized,ie.colorSpace);Et(x)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,yt(x),Z,x.width,x.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,yt(x),Z,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,Z,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function It(I,x,k){let G=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let q=n.get(x.depthTexture);if(q.__renderTarget=x,(!q.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),G){if(q.__webglInit===void 0&&(q.__webglInit=!0,x.depthTexture.addEventListener("dispose",A)),q.__webglTexture===void 0){q.__webglTexture=s.createTexture(),t.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),qe(s.TEXTURE_CUBE_MAP,x.depthTexture);let re=r.convert(x.depthTexture.format),Ee=r.convert(x.depthTexture.type),ce;x.depthTexture.format===Nn?ce=s.DEPTH_COMPONENT24:x.depthTexture.format===Ri&&(ce=s.DEPTH24_STENCIL8);for(let ae=0;ae<6;ae++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,ce,x.width,x.height,0,re,Ee,null)}}else ne(x.depthTexture,0);let ie=q.__webglTexture,se=yt(x),K=G?s.TEXTURE_CUBE_MAP_POSITIVE_X+k:s.TEXTURE_2D,Z=x.depthTexture.format===Ri?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(x.depthTexture.format===Nn)Et(x)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,K,ie,0,se):s.framebufferTexture2D(s.FRAMEBUFFER,Z,K,ie,0);else if(x.depthTexture.format===Ri)Et(x)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,K,ie,0,se):s.framebufferTexture2D(s.FRAMEBUFFER,Z,K,ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ge(I){let x=n.get(I),k=I.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==I.depthTexture){let G=I.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),G){let q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,G.removeEventListener("dispose",q)};G.addEventListener("dispose",q),x.__depthDisposeCallback=q}x.__boundDepthTexture=G}if(I.depthTexture&&!x.__autoAllocateDepthBuffer)if(k)for(let G=0;G<6;G++)It(x.__webglFramebuffer[G],I,G);else{let G=I.texture.mipmaps;G&&G.length>0?It(x.__webglFramebuffer[0],I,0):It(x.__webglFramebuffer,I,0)}else if(k){x.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[G]),x.__webglDepthbuffer[G]===void 0)x.__webglDepthbuffer[G]=s.createRenderbuffer(),He(x.__webglDepthbuffer[G],I,!1);else{let q=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ie=x.__webglDepthbuffer[G];s.bindRenderbuffer(s.RENDERBUFFER,ie),s.framebufferRenderbuffer(s.FRAMEBUFFER,q,s.RENDERBUFFER,ie)}}else{let G=I.texture.mipmaps;if(G&&G.length>0?t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=s.createRenderbuffer(),He(x.__webglDepthbuffer,I,!1);else{let q=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ie=x.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ie),s.framebufferRenderbuffer(s.FRAMEBUFFER,q,s.RENDERBUFFER,ie)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ke(I,x,k){let G=n.get(I);x!==void 0&&_e(G.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&Ge(I)}function ut(I){let x=I.texture,k=n.get(I),G=n.get(x);I.addEventListener("dispose",v);let q=I.textures,ie=I.isWebGLCubeRenderTarget===!0,se=q.length>1;if(se||(G.__webglTexture===void 0&&(G.__webglTexture=s.createTexture()),G.__version=x.version,o.memory.textures++),ie){k.__webglFramebuffer=[];for(let K=0;K<6;K++)if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer[K]=[];for(let Z=0;Z<x.mipmaps.length;Z++)k.__webglFramebuffer[K][Z]=s.createFramebuffer()}else k.__webglFramebuffer[K]=s.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer=[];for(let K=0;K<x.mipmaps.length;K++)k.__webglFramebuffer[K]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(se)for(let K=0,Z=q.length;K<Z;K++){let re=n.get(q[K]);re.__webglTexture===void 0&&(re.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&Et(I)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let K=0;K<q.length;K++){let Z=q[K];k.__webglColorRenderbuffer[K]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[K]);let re=r.convert(Z.format,Z.colorSpace),Ee=r.convert(Z.type),ce=y(Z.internalFormat,re,Ee,Z.normalized,Z.colorSpace,I.isXRRenderTarget===!0),ae=yt(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,ae,ce,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,k.__webglColorRenderbuffer[K])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),He(k.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ie){t.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture),qe(s.TEXTURE_CUBE_MAP,x);for(let K=0;K<6;K++)if(x.mipmaps&&x.mipmaps.length>0)for(let Z=0;Z<x.mipmaps.length;Z++)_e(k.__webglFramebuffer[K][Z],I,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Z);else _e(k.__webglFramebuffer[K],I,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);g(x)&&S(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(se){for(let K=0,Z=q.length;K<Z;K++){let re=q[K],Ee=n.get(re),ce=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ce=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ce,Ee.__webglTexture),qe(ce,re),_e(k.__webglFramebuffer,I,re,s.COLOR_ATTACHMENT0+K,ce,0),g(re)&&S(ce)}t.unbindTexture()}else{let K=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(K=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(K,G.__webglTexture),qe(K,x),x.mipmaps&&x.mipmaps.length>0)for(let Z=0;Z<x.mipmaps.length;Z++)_e(k.__webglFramebuffer[Z],I,x,s.COLOR_ATTACHMENT0,K,Z);else _e(k.__webglFramebuffer,I,x,s.COLOR_ATTACHMENT0,K,0);g(x)&&S(K),t.unbindTexture()}I.depthBuffer&&Ge(I)}function Xe(I){let x=I.textures;for(let k=0,G=x.length;k<G;k++){let q=x[k];if(g(q)){let ie=E(I),se=n.get(q).__webglTexture;t.bindTexture(ie,se),S(ie),t.unbindTexture()}}}let _t=[],Lt=[];function Jt(I){if(I.samples>0){if(Et(I)===!1){let x=I.textures,k=I.width,G=I.height,q=s.COLOR_BUFFER_BIT,ie=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,se=n.get(I),K=x.length>1;if(K)for(let re=0;re<x.length;re++)t.bindFramebuffer(s.FRAMEBUFFER,se.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+re,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,se.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+re,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer);let Z=I.texture.mipmaps;Z&&Z.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,se.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let re=0;re<x.length;re++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(q|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(q|=s.STENCIL_BUFFER_BIT)),K){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,se.__webglColorRenderbuffer[re]);let Ee=n.get(x[re]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ee,0)}s.blitFramebuffer(0,0,k,G,0,0,k,G,q,s.NEAREST),h===!0&&(_t.length=0,Lt.length=0,_t.push(s.COLOR_ATTACHMENT0+re),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&(_t.push(ie),Lt.push(ie),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Lt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,_t))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),K)for(let re=0;re<x.length;re++){t.bindFramebuffer(s.FRAMEBUFFER,se.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+re,s.RENDERBUFFER,se.__webglColorRenderbuffer[re]);let Ee=n.get(x[re]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,se.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+re,s.TEXTURE_2D,Ee,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&h){let x=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function yt(I){return Math.min(i.maxSamples,I.samples)}function Et(I){let x=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function U(I){let x=o.render.frame;a.get(I)!==x&&(a.set(I,x),I.update())}function Bt(I,x){let k=I.colorSpace,G=I.format,q=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||k!==Kt&&k!==hi&&(Be.getTransfer(k)===Qe?(G!==fn||q!==rn)&&Te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pe("WebGLTextures: Unsupported texture color space:",k)),x}function et(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(u.width=I.naturalWidth||I.width,u.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(u.width=I.displayWidth,u.height=I.displayHeight):(u.width=I.width,u.height=I.height),u}this.allocateTextureUnit=W,this.resetTextureUnits=B,this.getTextureUnits=L,this.setTextureUnits=O,this.setTexture2D=ne,this.setTexture2DArray=Y,this.setTexture3D=Q,this.setTextureCube=te,this.rebindTextures=Ke,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Et,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function U_(s,e){function t(n,i=hi){let r,o=Be.getTransfer(i);if(n===rn)return s.UNSIGNED_BYTE;if(n===Wa)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Xa)return s.UNSIGNED_SHORT_5_5_5_1;if(n===$l)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Kl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===ql)return s.BYTE;if(n===Yl)return s.SHORT;if(n===Os)return s.UNSIGNED_SHORT;if(n===Va)return s.INT;if(n===In)return s.UNSIGNED_INT;if(n===dn)return s.FLOAT;if(n===Cn)return s.HALF_FLOAT;if(n===jl)return s.ALPHA;if(n===Zl)return s.RGB;if(n===fn)return s.RGBA;if(n===Nn)return s.DEPTH_COMPONENT;if(n===Ri)return s.DEPTH_STENCIL;if(n===qa)return s.RED;if(n===Ya)return s.RED_INTEGER;if(n===Ii)return s.RG;if(n===$a)return s.RG_INTEGER;if(n===Ka)return s.RGBA_INTEGER;if(n===Er||n===wr||n===Ar||n===Rr)if(o===Qe)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ja||n===Za||n===Ja||n===Qa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===eo||n===to||n===no||n===io||n===so||n===Ir||n===ro)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===eo||n===to)return o===Qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===no)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===io)return r.COMPRESSED_R11_EAC;if(n===so)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ir)return r.COMPRESSED_RG11_EAC;if(n===ro)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ao||n===oo||n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===_o||n===vo||n===xo||n===yo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ao)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oo)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lo)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===co)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ho)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uo)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fo)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===po)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===mo)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===go)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_o)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vo)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xo)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yo)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===So||n===bo||n===Mo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===So)return o===Qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Mo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===To||n===Eo||n===Cr||n===wo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===To)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Eo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var N_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,O_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,xc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new un({vertexShader:N_,fragmentShader:O_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pe(new si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yc=class extends On{constructor(e,t){super();let n=this,i=null,r=1,o=null,c="local-floor",h=1,u=null,a=null,l=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new xc,g={},S=t.getContextAttributes(),E=null,y=null,b=[],T=[],A=new Ue,v=null,w=null,C=new Rt;C.viewport=new it;let N=new Rt;N.viewport=new it;let F=[C,N],B=new Ba,L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let J=b[$];return J===void 0&&(J=new Ms,b[$]=J),J.getTargetRaySpace()},this.getControllerGrip=function($){let J=b[$];return J===void 0&&(J=new Ms,b[$]=J),J.getGripSpace()},this.getHand=function($){let J=b[$];return J===void 0&&(J=new Ms,b[$]=J),J.getHandSpace()};function W($){let J=T.indexOf($.inputSource);if(J===-1)return;let xe=b[J];xe!==void 0&&(xe.update($.inputSource,$.frame,u||o),xe.dispatchEvent({type:$.type,data:$.inputSource}))}function X(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",ne);for(let $=0;$<b.length;$++){let J=T[$];J!==null&&(T[$]=null,b[$].disconnect(J))}L=null,O=null,m.reset();for(let $ in g)delete g[$];if(e.setRenderTarget(E),f=null,d=null,l=null,i=null,y=null,je.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(A.width,A.height,!1),w!==null){let $=w.camera;$.fov=w.fov,$.zoom=w.zoom,$.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){c=$,n.isPresenting===!0&&Te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function($){u=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return l===null&&_&&(l=new XRWebGLBinding(i,t)),l},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(E=e.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",X),i.addEventListener("inputsourceschange",ne),S.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,De=null,_e=null;S.depth&&(_e=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=S.stencil?Ri:Nn,De=S.stencil?Fs:In);let He={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};l=this.getBinding(),d=l.createProjectionLayer(He),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Qt(d.textureWidth,d.textureHeight,{format:fn,type:rn,depthTexture:new Mi(d.textureWidth,d.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let xe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,xe),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Qt(f.framebufferWidth,f.framebufferHeight,{format:fn,type:rn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),u=null,o=await i.requestReferenceSpace(c),je.setContext(i),je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ne($){for(let J=0;J<$.removed.length;J++){let xe=$.removed[J],De=T.indexOf(xe);De>=0&&(T[De]=null,b[De].disconnect(xe))}for(let J=0;J<$.added.length;J++){let xe=$.added[J],De=T.indexOf(xe);if(De===-1){for(let He=0;He<b.length;He++)if(He>=T.length){T.push(xe),De=He;break}else if(T[He]===null){T[He]=xe,De=He;break}if(De===-1)break}let _e=b[De];_e&&_e.connect(xe)}}let Y=new R,Q=new R;function te($,J,xe){Y.setFromMatrixPosition(J.matrixWorld),Q.setFromMatrixPosition(xe.matrixWorld);let De=Y.distanceTo(Q),_e=J.projectionMatrix.elements,He=xe.projectionMatrix.elements,It=_e[14]/(_e[10]-1),Ge=_e[14]/(_e[10]+1),Ke=(_e[9]+1)/_e[5],ut=(_e[9]-1)/_e[5],Xe=(_e[8]-1)/_e[0],_t=(He[8]+1)/He[0],Lt=It*Xe,Jt=It*_t,yt=De/(-Xe+_t),Et=yt*-Xe;if(J.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Et),$.translateZ(yt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),_e[10]===-1)$.projectionMatrix.copy(J.projectionMatrix),$.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let U=It+yt,Bt=Ge+yt,et=Lt-Et,I=Jt+(De-Et),x=Ke*Ge/Bt*U,k=ut*Ge/Bt*U;$.projectionMatrix.makePerspective(et,I,x,k,U,Bt),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Ie($,J){J===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(J.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let J=$.near,xe=$.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(xe=m.depthFar)),B.near=N.near=C.near=J,B.far=N.far=C.far=xe,(L!==B.near||O!==B.far)&&(i.updateRenderState({depthNear:B.near,depthFar:B.far}),L=B.near,O=B.far),B.layers.mask=$.layers.mask|6,C.layers.mask=B.layers.mask&-5,N.layers.mask=B.layers.mask&-3;let De=$.parent,_e=B.cameras;Ie(B,De);for(let He=0;He<_e.length;He++)Ie(_e[He],De);_e.length===2?te(B,C,N):B.projectionMatrix.copy(C.projectionMatrix),w===null&&$.isPerspectiveCamera&&(w={camera:$,fov:$.fov,zoom:$.zoom}),Ae($,B,De)};function Ae($,J,xe){xe===null?$.matrix.copy(J.matrixWorld):($.matrix.copy(xe.matrixWorld),$.matrix.invert(),$.matrix.multiply(J.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(J.projectionMatrix),$.projectionMatrixInverse.copy(J.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Bi*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&f===null))return h},this.setFoveation=function($){h=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function($){return g[$]};let ht=null;function qe($,J){if(a=J.getViewerPose(u||o),p=J,a!==null){let xe=a.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let De=!1;xe.length!==B.cameras.length&&(B.cameras.length=0,De=!0);for(let Ge=0;Ge<xe.length;Ge++){let Ke=xe[Ge],ut=null;if(f!==null)ut=f.getViewport(Ke);else{let _t=l.getViewSubImage(d,Ke);ut=_t.viewport,Ge===0&&(e.setRenderTargetTextures(y,_t.colorTexture,_t.depthStencilTexture),e.setRenderTarget(y))}let Xe=F[Ge];Xe===void 0&&(Xe=new Rt,Xe.layers.enable(Ge),Xe.viewport=new it,F[Ge]=Xe),Xe.matrix.fromArray(Ke.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(Ke.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(ut.x,ut.y,ut.width,ut.height),Ge===0&&(B.matrix.copy(Xe.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),De===!0&&B.cameras.push(Xe)}let _e=i.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){l=n.getBinding();let Ge=l.getDepthInformation(xe[0]);Ge&&Ge.isValid&&Ge.texture&&m.init(Ge,i.renderState)}if(_e&&_e.includes("camera-access")&&_){e.state.unbindTexture(),l=n.getBinding();for(let Ge=0;Ge<xe.length;Ge++){let Ke=xe[Ge].camera;if(Ke){let ut=g[Ke];ut||(ut=new pr,g[Ke]=ut);let Xe=l.getCameraImage(Ke);ut.sourceTexture=Xe}}}}for(let xe=0;xe<b.length;xe++){let De=T[xe],_e=b[xe];De!==null&&_e!==void 0&&_e.update(De,J,u||o)}ht&&ht($,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),p=null}let je=new ld;je.setAnimationLoop(qe),this.setAnimationLoop=function($){ht=$},this.dispose=function(){}}},F_=new Ne,pd=new Le;pd.set(-1,0,0,0,1,0,0,0,1);function k_(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,nc(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,S,E,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),l(m,g)):g.isMeshPhongMaterial?(r(m,g),a(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&c(m,g)):g.isPointsMaterial?h(m,g,S,E):g.isSpriteMaterial?u(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Zt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Zt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let S=e.get(g),E=S.envMap,y=S.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(F_.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(pd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function c(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function h(m,g,S,E){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*S,m.scale.value=E*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function a(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function l(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,S){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Zt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let S=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function B_(s,e,t,n){let i={},r={},o=[],c=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function h(y,b){let T=b.program;n.uniformBlockBinding(y,T)}function u(y,b){let T=i[y.id];T===void 0&&(m(y),T=a(y),i[y.id]=T,y.addEventListener("dispose",S));let A=b.program;n.updateUBOMapping(y,A);let v=e.render.frame;r[y.id]!==v&&(d(y),r[y.id]=v)}function a(y){let b=l();y.__bindingPointIndex=b;let T=s.createBuffer(),A=y.__size,v=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,A,v),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,T),T}function l(){for(let y=0;y<c;y++)if(o.indexOf(y)===-1)return o.push(y),y;return Pe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let b=i[y.id],T=y.uniforms,A=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let v=0,w=T.length;v<w;v++){let C=T[v];if(Array.isArray(C))for(let N=0,F=C.length;N<F;N++)f(C[N],v,N,A);else f(C,v,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,b,T,A){if(_(y,b,T,A)===!0){let v=y.__offset,w=y.value;if(Array.isArray(w)){let C=0;for(let N=0;N<w.length;N++){let F=w[N],B=g(F);p(F,y.__data,C),typeof F!="number"&&typeof F!="boolean"&&!F.isMatrix3&&!ArrayBuffer.isView(F)&&(C+=B.storage/Float32Array.BYTES_PER_ELEMENT)}}else p(w,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,v,y.__data)}}function p(y,b,T){typeof y=="number"||typeof y=="boolean"?b[0]=y:y.isMatrix3?(b[0]=y.elements[0],b[1]=y.elements[1],b[2]=y.elements[2],b[3]=0,b[4]=y.elements[3],b[5]=y.elements[4],b[6]=y.elements[5],b[7]=0,b[8]=y.elements[6],b[9]=y.elements[7],b[10]=y.elements[8],b[11]=0):ArrayBuffer.isView(y)?b.set(new y.constructor(y.buffer,y.byteOffset,b.length)):y.toArray(b,T)}function _(y,b,T,A){let v=y.value,w=b+"_"+T;if(A[w]===void 0)return typeof v=="number"||typeof v=="boolean"?A[w]=v:ArrayBuffer.isView(v)?A[w]=v.slice():A[w]=v.clone(),!0;{let C=A[w];if(typeof v=="number"||typeof v=="boolean"){if(C!==v)return A[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(C.equals(v)===!1)return C.copy(v),!0}}return!1}function m(y){let b=y.uniforms,T=0,A=16;for(let w=0,C=b.length;w<C;w++){let N=Array.isArray(b[w])?b[w]:[b[w]];for(let F=0,B=N.length;F<B;F++){let L=N[F],O=Array.isArray(L.value)?L.value:[L.value];for(let W=0,X=O.length;W<X;W++){let ne=O[W],Y=g(ne),Q=T%A,te=Q%Y.boundary,Ie=Q+te;T+=te,Ie!==0&&A-Ie<Y.storage&&(T+=A-Ie),L.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=T,T+=Y.storage}}}let v=T%A;return v>0&&(T+=A-v),y.__size=T,y.__cache={},this}function g(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?Te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Te("WebGLRenderer: Unsupported uniform value type.",y),b}function S(y){let b=y.target;b.removeEventListener("dispose",S);let T=o.indexOf(b.__bindingPointIndex);o.splice(T,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function E(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:h,update:u,dispose:E}}var H_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gn=null;function z_(){return Gn===null&&(Gn=new As(H_,16,16,Ii,Cn),Gn.name="DFG_LUT",Gn.minFilter=Mt,Gn.magFilter=Mt,Gn.wrapS=gn,Gn.wrapT=gn,Gn.generateMipmaps=!1,Gn.needsUpdate=!0),Gn}var Uo=class{constructor(e={}){let{canvas:t=Du(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:a="default",failIfMajorPerformanceCaveat:l=!1,reversedDepthBuffer:d=!1,outputBufferType:f=rn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=f,m=new Set([Ka,$a,Ya]),g=new Set([rn,In,Os,Fs,Wa,Xa]),S=new Uint32Array(4),E=new Int32Array(4),y=new R,b=null,T=null,A=[],v=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=An,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,F=null,B=null,L=null,O=null;this._outputColorSpace=vt;let W=0,X=0,ne=null,Y=-1,Q=null,te=new it,Ie=new it,Ae=null,ht=new ge(0),qe=0,je=t.width,$=t.height,J=1,xe=null,De=null,_e=new it(0,0,je,$),He=new it(0,0,je,$),It=!1,Ge=new Rs,Ke=!1,ut=!1,Xe=new Ne,_t=new R,Lt=new it,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yt=!1;function Et(){return ne===null?J:1}let U=n;function Bt(M,P){return t.getContext(M,P)}let et,I,x,k,G,q,ie,se,K,Z,re,Ee,ce,ae,we,Ce,Oe,D,oe,j,le,fe,ee;try{let M={alpha:!0,depth:i,stencil:r,antialias:c,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:a,failIfMajorPerformanceCaveat:l};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",dt,!1),t.addEventListener("webglcontextrestored",Ze,!1),t.addEventListener("webglcontextcreationerror",xn,!1),U===null){let P="webgl2";if(U=Bt(P,M),U===null)throw Bt(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Re()}catch(M){throw t.removeEventListener("webglcontextlost",dt,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",xn,!1),Pe("WebGLRenderer: "+M.message),M}function Re(){et=new $g(U),et.init(),le=new U_(U,et),I=new kg(U,et,e,le),x=new L_(U,et),I.reversedDepthBuffer&&d&&x.buffers.depth.setReversed(!0),B=U.createFramebuffer(),L=U.createFramebuffer(),O=U.createFramebuffer(),k=new Zg(U),G=new v_,q=new D_(U,et,x,G,I,le,k),ie=new Yg(C),se=new Qf(U),fe=new Og(U,se),K=new Kg(U,se,k,fe),Z=new Qg(U,K,se,fe,k),D=new Jg(U,I,q),we=new Bg(G),re=new __(C,ie,et,I,fe,we),Ee=new k_(C,G),ce=new y_,ae=new w_(et),Oe=new Ng(C,ie,x,Z,p,h),Ce=new P_(C,Z,I),ee=new B_(U,k,I,x),oe=new Fg(U,et,k),j=new jg(U,et,k),k.programs=re.programs,C.capabilities=I,C.extensions=et,C.properties=G,C.renderLists=ce,C.shadowMap=Ce,C.state=x,C.info=k}_!==rn&&(w=new t0(_,t.width,t.height,c,i,r));let be=new yc(C,U);this.xr=be,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let M=et.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=et.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(M){M!==void 0&&(J=M,this.setSize(je,$,!1))},this.getSize=function(M){return M.set(je,$)},this.setSize=function(M,P,V=!0){if(be.isPresenting){Te("WebGLRenderer: Can't change size while VR device is presenting.");return}je=M,$=P,t.width=Math.floor(M*J),t.height=Math.floor(P*J),V===!0&&(t.style.width=M+"px",t.style.height=P+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,M,P)},this.getDrawingBufferSize=function(M){return M.set(je*J,$*J).floor()},this.setDrawingBufferSize=function(M,P,V){je=M,$=P,J=V,t.width=Math.floor(M*V),t.height=Math.floor(P*V),this.setViewport(0,0,M,P)},this.setEffects=function(M){if(_===rn){Pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let P=0;P<M.length;P++)if(M[P].isOutputPass===!0){Te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(te)},this.getViewport=function(M){return M.copy(_e)},this.setViewport=function(M,P,V,H){M.isVector4?_e.set(M.x,M.y,M.z,M.w):_e.set(M,P,V,H),x.viewport(te.copy(_e).multiplyScalar(J).round())},this.getScissor=function(M){return M.copy(He)},this.setScissor=function(M,P,V,H){M.isVector4?He.set(M.x,M.y,M.z,M.w):He.set(M,P,V,H),x.scissor(Ie.copy(He).multiplyScalar(J).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(M){x.setScissorTest(It=M)},this.setOpaqueSort=function(M){xe=M},this.setTransparentSort=function(M){De=M},this.getClearColor=function(M){return M.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(M=!0,P=!0,V=!0){let H=0;if(M){let z=!1;if(ne!==null){let de=ne.texture.format;z=m.has(de)}if(z){let de=ne.texture.type,ve=g.has(de),ue=Oe.getClearColor(),ye=Oe.getClearAlpha(),Me=ue.r,Fe=ue.g,Ve=ue.b;ve?(S[0]=Me,S[1]=Fe,S[2]=Ve,S[3]=ye,U.clearBufferuiv(U.COLOR,0,S)):(E[0]=Me,E[1]=Fe,E[2]=Ve,E[3]=ye,U.clearBufferiv(U.COLOR,0,E))}else H|=U.COLOR_BUFFER_BIT}P&&(H|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(H|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&U.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),F=M},this.dispose=function(){t.removeEventListener("webglcontextlost",dt,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",xn,!1),Oe.dispose(),ce.dispose(),ae.dispose(),G.dispose(),ie.dispose(),Z.dispose(),fe.dispose(),ee.dispose(),re.dispose(),be.dispose(),be.removeEventListener("sessionstart",sh),be.removeEventListener("sessionend",rh),Pi.stop()};function dt(M){M.preventDefault(),ir("WebGLRenderer: Context Lost."),N=!0}function Ze(){ir("WebGLRenderer: Context Restored."),N=!1;let M=k.autoReset,P=Ce.enabled,V=Ce.autoUpdate,H=Ce.needsUpdate,z=Ce.type;Re(),k.autoReset=M,Ce.enabled=P,Ce.autoUpdate=V,Ce.needsUpdate=H,Ce.type=z}function xn(M){Pe("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Pn(M){let P=M.target;P.removeEventListener("dispose",Pn),Ld(P)}function Ld(M){Dd(M),G.remove(M)}function Dd(M){let P=G.get(M).programs;P!==void 0&&(P.forEach(function(V){re.releaseProgram(V)}),M.isShaderMaterial&&re.releaseShaderCache(M))}this.renderBufferDirect=function(M,P,V,H,z,de){P===null&&(P=Jt);let ve=z.isMesh&&z.matrixWorld.determinantAffine()<0,ue=Od(M,P,V,H,z);x.setMaterial(H,ve);let ye=V.index,Me=1;if(H.wireframe===!0){if(ye=K.getWireframeAttribute(V),ye===void 0)return;Me=2}let Fe=V.drawRange,Ve=V.attributes.position,Se=Fe.start*Me,Je=(Fe.start+Fe.count)*Me;de!==null&&(Se=Math.max(Se,de.start*Me),Je=Math.min(Je,(de.start+de.count)*Me)),ye!==null?(Se=Math.max(Se,0),Je=Math.min(Je,ye.count)):Ve!=null&&(Se=Math.max(Se,0),Je=Math.min(Je,Ve.count));let wt=Je-Se;if(wt<0||wt===1/0)return;fe.setup(z,H,ue,V,ye);let pt,ot=oe;if(ye!==null&&(pt=se.get(ye),ot=j,ot.setIndex(pt)),z.isMesh)H.wireframe===!0?(x.setLineWidth(H.wireframeLinewidth*Et()),ot.setMode(U.LINES)):ot.setMode(U.TRIANGLES);else if(z.isLine){let Ht=H.linewidth;Ht===void 0&&(Ht=1),x.setLineWidth(Ht*Et()),z.isLineSegments?ot.setMode(U.LINES):z.isLineLoop?ot.setMode(U.LINE_LOOP):ot.setMode(U.LINE_STRIP)}else z.isPoints?ot.setMode(U.POINTS):z.isSprite&&ot.setMode(U.TRIANGLES);if(z.isBatchedMesh)if(et.get("WEBGL_multi_draw"))ot.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ht=z._multiDrawStarts,me=z._multiDrawCounts,qt=z._multiDrawCount,Ye=ye?se.get(ye).bytesPerElement:1,pn=G.get(H).currentProgram.getUniforms();for(let Ln=0;Ln<qt;Ln++)pn.setValue(U,"_gl_DrawID",Ln),ot.render(Ht[Ln]/Ye,me[Ln])}else if(z.isInstancedMesh)ot.renderInstances(Se,wt,z.count);else if(V.isInstancedBufferGeometry){let Ht=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,me=Math.min(V.instanceCount,Ht);ot.renderInstances(Se,wt,me)}else ot.render(Se,wt)};function ih(M,P,V,H){F!==null&&M.isNodeMaterial&&F.setObject(H,M),Ke===!0&&we.setState(M,V,!1),M.transparent===!0&&M.side===Ot&&M.forceSinglePass===!1?(M.side=Zt,M.needsUpdate=!0,Hr(M,P,H),M.side=Hn,M.needsUpdate=!0,Hr(M,P,H),M.side=Ot):Hr(M,P,H)}this.compile=function(M,P,V=null){V===null&&(V=M),F!==null&&F.renderStart(M,P,V),T=ae.get(V),T.init(P),v.push(T),V.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(T.pushLight(z),z.castShadow&&T.pushShadow(z))}),M!==V&&M.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(T.pushLight(z),z.castShadow&&T.pushShadow(z))}),T.setupLights(),F!==null&&F.updateLights(T.state.lightsArray),ut=this.localClippingEnabled,Ke=we.init(this.clippingPlanes,ut),Ke===!0&&we.setGlobalState(this.clippingPlanes,P),F!==null&&Ce.render(T.state.shadowsArray,V,P);let H=new Set;return M.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let de=z.material;if(de)if(Array.isArray(de))for(let ve=0;ve<de.length;ve++){let ue=de[ve];ih(ue,V,P,z),H.add(ue)}else ih(de,V,P,z),H.add(de)}),T=v.pop(),F!==null&&F.renderEnd(),H},this.compileAsync=function(M,P,V=null){let H=this.compile(M,P,V);return new Promise(z=>{function de(){if(H.forEach(function(ve){let ye=G.get(ve).currentProgram;(ye===void 0||ye.isReady())&&H.delete(ve)}),H.size===0){z(M);return}setTimeout(de,10)}et.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let $o=null;function Ud(M){$o&&$o(M)}function sh(){Pi.stop()}function rh(){Pi.start()}let Pi=new ld;Pi.setAnimationLoop(Ud),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(M){$o=M,be.setAnimationLoop(M),M===null?Pi.stop():Pi.start()},be.addEventListener("sessionstart",sh),be.addEventListener("sessionend",rh),this.render=function(M,P){if(P!==void 0&&P.isCamera!==!0){Pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;F!==null&&F.renderStart(M,P);let V=be.enabled===!0&&be.isPresenting===!0,H=w!==null&&(ne===null||V)&&w.begin(C,ne);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(be.cameraAutoUpdate===!0&&be.updateCamera(P),P=be.getCamera()),M.isScene===!0&&M.onBeforeRender(C,M,P,ne),T=ae.get(M,v.length),T.init(P),T.state.textureUnits=q.getTextureUnits(),v.push(T),Xe.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),Ge.setFromProjectionMatrix(Xe,Tn,P.reversedDepth),ut=this.localClippingEnabled,Ke=we.init(this.clippingPlanes,ut),b=ce.get(M,A.length),b.init(),A.push(b),be.enabled===!0&&be.isPresenting===!0){let ve=C.xr.getDepthSensingMesh();ve!==null&&Ko(ve,P,-1/0,C.sortObjects)}Ko(M,P,0,C.sortObjects),b.finish(),F!==null&&F.updateLights(T.state.lightsArray),C.sortObjects===!0&&b.sort(xe,De),yt=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,yt&&Oe.addToRenderList(b,M),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Ke===!0&&we.beginShadows();let z=T.state.shadowsArray;if(Ce.render(z,M,P),Ke===!0&&we.endShadows(),(H&&w.hasRenderPass())===!1){let ve=b.opaque,ue=b.transmissive;if(T.setupLights(),P.isArrayCamera){let ye=P.cameras;if(ue.length>0)for(let Me=0,Fe=ye.length;Me<Fe;Me++){let Ve=ye[Me];oh(ve,ue,M,Ve)}yt&&Oe.render(M);for(let Me=0,Fe=ye.length;Me<Fe;Me++){let Ve=ye[Me];ah(b,M,Ve,Ve.viewport)}}else ue.length>0&&oh(ve,ue,M,P),yt&&Oe.render(M),ah(b,M,P)}ne!==null&&X===0&&(q.updateMultisampleRenderTarget(ne),q.updateRenderTargetMipmap(ne)),H&&w.end(C),M.isScene===!0&&M.onAfterRender(C,M,P),fe.resetDefaultState(),Y=-1,Q=null,v.pop(),v.length>0?(T=v[v.length-1],q.setTextureUnits(T.state.textureUnits),Ke===!0&&we.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,A.pop(),A.length>0?b=A[A.length-1]:b=null,F!==null&&F.renderEnd()};function Ko(M,P,V,H){if(M.visible===!1)return;if(M.layers.test(P.layers)){if(M.isGroup)V=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(P);else if(M.isLightProbeGrid)T.pushLightProbeGrid(M);else if(M.isLight)T.pushLight(M),M.castShadow&&T.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||M.intersectsFrustum(Ge)){H&&Lt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Xe);let ve=Z.update(M),ue=M.material;ue.visible&&b.push(M,ve,ue,V,Lt.z,null,P)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||M.intersectsFrustum(Ge))){let ve=Z.update(M),ue=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Lt.copy(M.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Lt.copy(ve.boundingSphere.center)),Lt.applyMatrix4(M.matrixWorld).applyMatrix4(Xe)),Array.isArray(ue)){let ye=ve.groups;for(let Me=0,Fe=ye.length;Me<Fe;Me++){let Ve=ye[Me],Se=ue[Ve.materialIndex];Se&&Se.visible&&b.push(M,ve,Se,V,Lt.z,Ve,P)}}else ue.visible&&b.push(M,ve,ue,V,Lt.z,null,P)}}let de=M.children;for(let ve=0,ue=de.length;ve<ue;ve++)Ko(de[ve],P,V,H)}function ah(M,P,V,H){let{opaque:z,transmissive:de,transparent:ve}=M;T.setupLightsView(V),Ke===!0&&we.setGlobalState(C.clippingPlanes,V),H&&x.viewport(te.copy(H)),z.length>0&&Br(z,P,V),de.length>0&&Br(de,P,V),ve.length>0&&Br(ve,P,V),x.buffers.depth.setTest(!0),x.buffers.depth.setMask(!0),x.buffers.color.setMask(!0),x.setPolygonOffset(!1)}function oh(M,P,V,H){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[H.id]===void 0){let Se=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[H.id]=new Qt(1,1,{generateMipmaps:!0,type:Se?Cn:rn,minFilter:Rn,samples:Math.max(4,I.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Be.workingColorSpace})}let de=T.state.transmissionRenderTarget[H.id],ve=H.viewport||te;de.setSize(ve.z*C.transmissionResolutionScale,ve.w*C.transmissionResolutionScale);let ue=C.getRenderTarget(),ye=C.getActiveCubeFace(),Me=C.getActiveMipmapLevel();C.setRenderTarget(de),C.getClearColor(ht),qe=C.getClearAlpha(),qe<1&&C.setClearColor(16777215,.5),C.clear(),yt&&Oe.render(V);let Fe=C.toneMapping;C.toneMapping=An;let Ve=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),T.setupLightsView(H),Ke===!0&&we.setGlobalState(C.clippingPlanes,H),Br(M,V,H),q.updateMultisampleRenderTarget(de),q.updateRenderTargetMipmap(de),et.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let Je=0,wt=P.length;Je<wt;Je++){let pt=P[Je],{object:ot,geometry:Ht,material:me,group:qt}=pt;if(me.side===Ot&&ot.layers.test(H.layers)){let Ye=me.side;me.side=Zt,me.needsUpdate=!0,lh(ot,V,H,Ht,me,qt),me.side=Ye,me.needsUpdate=!0,Se=!0}}Se===!0&&(q.updateMultisampleRenderTarget(de),q.updateRenderTargetMipmap(de))}C.setRenderTarget(ue,ye,Me),C.setClearColor(ht,qe),Ve!==void 0&&(H.viewport=Ve),C.toneMapping=Fe}function Br(M,P,V){let H=P.isScene===!0?P.overrideMaterial:null;for(let z=0,de=M.length;z<de;z++){let ve=M[z],{object:ue,geometry:ye,group:Me}=ve,Fe=ve.material;Fe.allowOverride===!0&&H!==null&&(Fe=H),ue.layers.test(V.layers)&&lh(ue,P,V,ye,Fe,Me)}}function lh(M,P,V,H,z,de){F!==null&&z.isNodeMaterial&&F.setObject(M,z),M.onBeforeRender(C,P,V,H,z,de),M.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),z.onBeforeRender(C,P,V,H,M,de),z.transparent===!0&&z.side===Ot&&z.forceSinglePass===!1?(z.side=Zt,z.needsUpdate=!0,C.renderBufferDirect(V,P,H,z,M,de),z.side=Hn,z.needsUpdate=!0,C.renderBufferDirect(V,P,H,z,M,de),z.side=Ot):C.renderBufferDirect(V,P,H,z,M,de),M.onAfterRender(C,P,V,H,z,de)}function Hr(M,P,V){P.isScene!==!0&&(P=Jt);let H=G.get(M),z=T.state.lights,de=T.state.shadowsArray,ve=z.state.version,ue=re.getParameters(M,z.state,de,P,V,T.state.lightProbeGridArray),ye=re.getProgramCacheKey(ue),Me=H.programs;H.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?P.environment:null,H.fog=P.fog;let Fe=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;H.envMap=ie.get(M.envMap||H.environment,Fe),H.envMapRotation=H.environment!==null&&M.envMap===null?P.environmentRotation:M.envMapRotation,Me===void 0&&(M.addEventListener("dispose",Pn),Me=new Map,H.programs=Me);let Ve=Me.get(ye);if(Ve!==void 0){if(H.currentProgram===Ve&&H.lightsStateVersion===ve)return hh(M,ue),Ve}else ue.uniforms=re.getUniforms(M),F!==null&&M.isNodeMaterial&&F.build(M,V,ue),M.onBeforeCompile(ue,C),Ve=re.acquireProgram(ue,ye),Me.set(ye,Ve),H.uniforms=ue.uniforms;let Se=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Se.clippingPlanes=we.uniform),hh(M,ue),H.needsLights=kd(M),H.lightsStateVersion=ve,H.needsLights&&(Se.ambientLightColor.value=z.state.ambient,Se.lightProbe.value=z.state.probe,Se.sunLights.value=z.state.sun,Se.sunLightShadows.value=z.state.sunShadow,Se.directionalLights.value=z.state.directional,Se.directionalLightShadows.value=z.state.directionalShadow,Se.spotLights.value=z.state.spot,Se.spotLightShadows.value=z.state.spotShadow,Se.rectAreaLights.value=z.state.rectArea,Se.ltc_1.value=z.state.rectAreaLTC1,Se.ltc_2.value=z.state.rectAreaLTC2,Se.pointLights.value=z.state.point,Se.pointLightShadows.value=z.state.pointShadow,Se.hemisphereLights.value=z.state.hemi,Se.sunShadowMatrix.value=z.state.sunShadowMatrix,Se.sunShadowCascade.value=z.state.sunShadowCascade,Se.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Se.spotLightMatrix.value=z.state.spotLightMatrix,Se.spotLightMap.value=z.state.spotLightMap,Se.pointShadowMatrix.value=z.state.pointShadowMatrix),H.lightProbeGrid=T.state.lightProbeGridArray.length>0,H.currentProgram=Ve,H.uniformsList=null,Ve}function ch(M){if(M.uniformsList===null){let P=M.currentProgram.getUniforms();M.uniformsList=zs.seqWithValue(P.seq,M.uniforms)}return M.uniformsList}function hh(M,P){let V=G.get(M);V.outputColorSpace=P.outputColorSpace,V.batching=P.batching,V.batchingColor=P.batchingColor,V.instancing=P.instancing,V.instancingColor=P.instancingColor,V.instancingMorph=P.instancingMorph,V.skinning=P.skinning,V.morphTargets=P.morphTargets,V.morphNormals=P.morphNormals,V.morphColors=P.morphColors,V.morphTargetsCount=P.morphTargetsCount,V.numClippingPlanes=P.numClippingPlanes,V.numIntersection=P.numClipIntersection,V.vertexAlphas=P.vertexAlphas,V.vertexTangents=P.vertexTangents,V.toneMapping=P.toneMapping}function Nd(M,P){if(M.length===0)return null;if(M.length===1)return M[0].texture!==null?M[0]:null;y.setFromMatrixPosition(P.matrixWorld);for(let V=0,H=M.length;V<H;V++){let z=M[V];if(z.texture!==null&&z.boundingBox.containsPoint(y))return z}return null}function Od(M,P,V,H,z){P.isScene!==!0&&(P=Jt),q.resetTextureUnits();let de=P.fog,ve=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?P.environment:null,ue=ne===null?C.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Be.workingColorSpace,ye=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Me=ie.get(H.envMap||ve,ye),Fe=H.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ve=!!V.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Se=!!V.morphAttributes.position,Je=!!V.morphAttributes.normal,wt=!!V.morphAttributes.color,pt=An;H.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(pt=C.toneMapping);let ot=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ht=ot!==void 0?ot.length:0,me=G.get(H),qt=T.state.lights;if(Ke===!0&&(ut===!0||M!==Q)){let ft=M===Q&&H.id===Y;we.setState(H,M,ft)}let Ye=!1;H.version===me.__version?(me.needsLights&&me.lightsStateVersion!==qt.state.version||me.outputColorSpace!==ue||z.isBatchedMesh&&me.batching===!1||!z.isBatchedMesh&&me.batching===!0||z.isBatchedMesh&&me.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&me.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&me.instancing===!1||!z.isInstancedMesh&&me.instancing===!0||z.isSkinnedMesh&&me.skinning===!1||!z.isSkinnedMesh&&me.skinning===!0||z.isInstancedMesh&&me.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&me.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&me.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&me.instancingMorph===!1&&z.morphTexture!==null||me.envMap!==Me||H.fog===!0&&me.fog!==de||me.numClippingPlanes!==void 0&&(me.numClippingPlanes!==we.numPlanes||me.numIntersection!==we.numIntersection)||me.vertexAlphas!==Fe||me.vertexTangents!==Ve||me.morphTargets!==Se||me.morphNormals!==Je||me.morphColors!==wt||me.toneMapping!==pt||me.morphTargetsCount!==Ht||!!me.lightProbeGrid!=T.state.lightProbeGridArray.length>0)&&(Ye=!0):(Ye=!0,me.__version=H.version);let pn=me.currentProgram;Ye===!0&&(pn=Hr(H,P,z),F&&H.isNodeMaterial&&F.onUpdateProgram(H,pn,me));let Ln=!1,ui=!1,Qi=!1,st=pn.getUniforms(),St=me.uniforms;if(x.useProgram(pn.program)&&(Ln=!0,ui=!0,Qi=!0),H.id!==Y&&(Y=H.id,ui=!0),me.needsLights){let ft=Nd(T.state.lightProbeGridArray,z);me.lightProbeGrid!==ft&&(me.lightProbeGrid=ft,ui=!0)}if(Ln||Q!==M){x.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),st.setValue(U,"projectionMatrix",M.projectionMatrix),st.setValue(U,"viewMatrix",M.matrixWorldInverse);let fi=st.map.cameraPosition;fi!==void 0&&fi.setValue(U,_t.setFromMatrixPosition(M.matrixWorld)),I.logarithmicDepthBuffer&&st.setValue(U,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&st.setValue(U,"isOrthographic",M.isOrthographicCamera===!0),Q!==M&&(Q=M,ui=!0,Qi=!0)}if(me.needsLights&&(qt.state.sunShadowMap.length>0&&st.setValue(U,"sunShadowMap",qt.state.sunShadowMap,q),qt.state.directionalShadowMap.length>0&&st.setValue(U,"directionalShadowMap",qt.state.directionalShadowMap,q),qt.state.spotShadowMap.length>0&&st.setValue(U,"spotShadowMap",qt.state.spotShadowMap,q),qt.state.pointShadowMap.length>0&&st.setValue(U,"pointShadowMap",qt.state.pointShadowMap,q)),z.isSkinnedMesh){st.setOptional(U,z,"bindMatrix"),st.setOptional(U,z,"bindMatrixInverse");let ft=z.skeleton;ft&&(ft.boneTexture===null&&ft.computeBoneTexture(),st.setValue(U,"boneTexture",ft.boneTexture,q))}z.isBatchedMesh&&(st.setOptional(U,z,"batchingTexture"),st.setValue(U,"batchingTexture",z._matricesTexture,q),st.setOptional(U,z,"batchingIdTexture"),st.setValue(U,"batchingIdTexture",z._indirectTexture,q),st.setOptional(U,z,"batchingColorTexture"),z._colorsTexture!==null&&st.setValue(U,"batchingColorTexture",z._colorsTexture,q));let di=V.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&D.update(z,V,pn),(ui||me.receiveShadow!==z.receiveShadow)&&(me.receiveShadow=z.receiveShadow,st.setValue(U,"receiveShadow",z.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&P.environment!==null&&(St.envMapIntensity.value=P.environmentIntensity),St.dfgLUT!==void 0&&(St.dfgLUT.value=z_()),ui){if(st.setValue(U,"toneMappingExposure",C.toneMappingExposure),me.needsLights&&Fd(St,Qi),de&&H.fog===!0&&Ee.refreshFogUniforms(St,de),Ee.refreshMaterialUniforms(St,H,J,$,T.state.transmissionRenderTarget[M.id]),me.needsLights&&me.lightProbeGrid){let ft=me.lightProbeGrid;St.probesSH.value=ft.texture,St.probesMin.value.copy(ft.boundingBox.min),St.probesMax.value.copy(ft.boundingBox.max),St.probesResolution.value.copy(ft.resolution)}zs.upload(U,ch(me),St,q)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(zs.upload(U,ch(me),St,q),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&st.setValue(U,"center",z.center),st.setValue(U,"modelViewMatrix",z.modelViewMatrix),st.setValue(U,"normalMatrix",z.normalMatrix),st.setValue(U,"modelMatrix",z.matrixWorld),H.uniformsGroups!==void 0){let ft=H.uniformsGroups;for(let fi=0,es=ft.length;fi<es;fi++){let dh=ft[fi];ee.update(dh,pn),ee.bind(dh,pn)}}return pn}function Fd(M,P){M.ambientLightColor.needsUpdate=P,M.lightProbe.needsUpdate=P,M.sunLights.needsUpdate=P,M.sunLightShadows.needsUpdate=P,M.directionalLights.needsUpdate=P,M.directionalLightShadows.needsUpdate=P,M.pointLights.needsUpdate=P,M.pointLightShadows.needsUpdate=P,M.spotLights.needsUpdate=P,M.spotLightShadows.needsUpdate=P,M.rectAreaLights.needsUpdate=P,M.hemisphereLights.needsUpdate=P}function kd(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(M,P,V){let H=G.get(M);H.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),G.get(M.texture).__webglTexture=P,G.get(M.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:V,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,P){let V=G.get(M);V.__webglFramebuffer=P,V.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(M,P=0,V=0){ne=M,W=P,X=V;let H=null,z=!1,de=!1;if(M){let ue=G.get(M);if(ue.__useDefaultFramebuffer!==void 0){x.bindFramebuffer(U.FRAMEBUFFER,ue.__webglFramebuffer),te.copy(M.viewport),Ie.copy(M.scissor),Ae=M.scissorTest,x.viewport(te),x.scissor(Ie),x.setScissorTest(Ae),Y=-1;return}else if(ue.__webglFramebuffer===void 0)q.setupRenderTarget(M);else if(ue.__hasExternalTextures)q.rebindTextures(M,G.get(M.texture).__webglTexture,G.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Fe=M.depthTexture;if(ue.__boundDepthTexture!==Fe){if(Fe!==null&&G.has(Fe)&&(M.width!==Fe.image.width||M.height!==Fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");q.setupDepthRenderbuffer(M)}}let ye=M.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(de=!0);let Me=G.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Me[P])?H=Me[P][V]:H=Me[P],z=!0):M.samples>0&&q.useMultisampledRTT(M)===!1?H=G.get(M).__webglMultisampledFramebuffer:Array.isArray(Me)?H=Me[V]:H=Me,te.copy(M.viewport),Ie.copy(M.scissor),Ae=M.scissorTest}else te.copy(_e).multiplyScalar(J).floor(),Ie.copy(He).multiplyScalar(J).floor(),Ae=It;if(V!==0&&(H=B),x.bindFramebuffer(U.FRAMEBUFFER,H)&&x.drawBuffers(M,H),x.viewport(te),x.scissor(Ie),x.setScissorTest(Ae),z){let ue=G.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+P,ue.__webglTexture,V)}else if(de){let ue=P;for(let ye=0;ye<M.textures.length;ye++){let Me=G.get(M.textures[ye]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+ye,Me.__webglTexture,V,ue)}}else if(M!==null&&V!==0){let ue=G.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ue.__webglTexture,V)}Y=-1};function uh(M){let P=G.get(M);return(P.__readFormat!==M.format||P.__readType!==M.type)&&(P.__readFormat=M.format,P.__readType=M.type,P.__formatReadable=I.textureFormatReadable(M.format),P.__typeReadable=I.textureTypeReadable(M.type)),P}this.readRenderTargetPixels=function(M,P,V,H,z,de,ve,ue=0){if(!(M&&M.isWebGLRenderTarget)){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=G.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ve!==void 0&&(ye=ye[ve]),ye){x.bindFramebuffer(U.FRAMEBUFFER,ye);try{let Me=M.textures[ue],Fe=Me.format,Ve=Me.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ue);let Se=uh(Me);if(Se.__formatReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=M.width-H&&V>=0&&V<=M.height-z&&U.readPixels(P,V,H,z,le.convert(Fe),le.convert(Ve),de)}finally{let Me=ne!==null?G.get(ne).__webglFramebuffer:null;x.bindFramebuffer(U.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(M,P,V,H,z,de,ve,ue=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=G.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ve!==void 0&&(ye=ye[ve]),ye)if(P>=0&&P<=M.width-H&&V>=0&&V<=M.height-z){x.bindFramebuffer(U.FRAMEBUFFER,ye);let Me=M.textures[ue],Fe=Me.format,Ve=Me.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ue);let Se=uh(Me);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Je),U.bufferData(U.PIXEL_PACK_BUFFER,de.byteLength,U.STREAM_READ),U.readPixels(P,V,H,z,le.convert(Fe),le.convert(Ve),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let wt=ne!==null?G.get(ne).__webglFramebuffer:null;x.bindFramebuffer(U.FRAMEBUFFER,wt);let pt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Nu(U,pt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Je),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,de),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Je),U.deleteSync(pt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,P=null,V=0){let H=Math.pow(2,-V),z=Math.floor(M.image.width*H),de=Math.floor(M.image.height*H),ve=P!==null?P.x:0,ue=P!==null?P.y:0;q.setTexture2D(M,0),U.copyTexSubImage2D(U.TEXTURE_2D,V,0,0,ve,ue,z,de),x.unbindTexture()},this.copyTextureToTexture=function(M,P,V=null,H=null,z=0,de=0){let ve,ue,ye,Me,Fe,Ve,Se,Je,wt,pt=M.isCompressedTexture?M.mipmaps[de]:M.image;if(V!==null)ve=V.max.x-V.min.x,ue=V.max.y-V.min.y,ye=V.isBox3?V.max.z-V.min.z:1,Me=V.min.x,Fe=V.min.y,Ve=V.isBox3?V.min.z:0;else{let St=Math.pow(2,-z);ve=Math.floor(pt.width*St),ue=Math.floor(pt.height*St),M.isDataArrayTexture?ye=pt.depth:M.isData3DTexture?ye=Math.floor(pt.depth*St):ye=1,Me=0,Fe=0,Ve=0}H!==null?(Se=H.x,Je=H.y,wt=H.z):(Se=0,Je=0,wt=0);let ot=le.convert(P.format),Ht=le.convert(P.type),me;P.isData3DTexture?(q.setTexture3D(P,0),me=U.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(q.setTexture2DArray(P,0),me=U.TEXTURE_2D_ARRAY):(q.setTexture2D(P,0),me=U.TEXTURE_2D),x.activeTexture(U.TEXTURE0),x.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,P.flipY),x.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),x.pixelStorei(U.UNPACK_ALIGNMENT,P.unpackAlignment);let qt=x.getParameter(U.UNPACK_ROW_LENGTH),Ye=x.getParameter(U.UNPACK_IMAGE_HEIGHT),pn=x.getParameter(U.UNPACK_SKIP_PIXELS),Ln=x.getParameter(U.UNPACK_SKIP_ROWS),ui=x.getParameter(U.UNPACK_SKIP_IMAGES);x.pixelStorei(U.UNPACK_ROW_LENGTH,pt.width),x.pixelStorei(U.UNPACK_IMAGE_HEIGHT,pt.height),x.pixelStorei(U.UNPACK_SKIP_PIXELS,Me),x.pixelStorei(U.UNPACK_SKIP_ROWS,Fe),x.pixelStorei(U.UNPACK_SKIP_IMAGES,Ve);let Qi=M.isDataArrayTexture||M.isData3DTexture,st=P.isDataArrayTexture||P.isData3DTexture;if(M.isDepthTexture){let St=G.get(M),di=G.get(P),ft=G.get(St.__renderTarget),fi=G.get(di.__renderTarget);x.bindFramebuffer(U.READ_FRAMEBUFFER,ft.__webglFramebuffer),x.bindFramebuffer(U.DRAW_FRAMEBUFFER,fi.__webglFramebuffer);for(let es=0;es<ye;es++)Qi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,G.get(M).__webglTexture,z,Ve+es),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,G.get(P).__webglTexture,de,wt+es)),U.blitFramebuffer(Me,Fe,ve,ue,Se,Je,ve,ue,U.DEPTH_BUFFER_BIT,U.NEAREST);x.bindFramebuffer(U.READ_FRAMEBUFFER,null),x.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(z!==0||M.isRenderTargetTexture||G.has(M)){let St=G.get(M),di=G.get(P);x.bindFramebuffer(U.READ_FRAMEBUFFER,L),x.bindFramebuffer(U.DRAW_FRAMEBUFFER,O);for(let ft=0;ft<ye;ft++)Qi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,St.__webglTexture,z,Ve+ft):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,St.__webglTexture,z),st?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,di.__webglTexture,de,wt+ft):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,di.__webglTexture,de),z!==0?U.blitFramebuffer(Me,Fe,ve,ue,Se,Je,ve,ue,U.COLOR_BUFFER_BIT,U.NEAREST):st?U.copyTexSubImage3D(me,de,Se,Je,wt+ft,Me,Fe,ve,ue):U.copyTexSubImage2D(me,de,Se,Je,Me,Fe,ve,ue);x.bindFramebuffer(U.READ_FRAMEBUFFER,null),x.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else st?M.isDataTexture||M.isData3DTexture?U.texSubImage3D(me,de,Se,Je,wt,ve,ue,ye,ot,Ht,pt.data):P.isCompressedArrayTexture?U.compressedTexSubImage3D(me,de,Se,Je,wt,ve,ue,ye,ot,pt.data):U.texSubImage3D(me,de,Se,Je,wt,ve,ue,ye,ot,Ht,pt):M.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,de,Se,Je,ve,ue,ot,Ht,pt.data):M.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,de,Se,Je,pt.width,pt.height,ot,pt.data):U.texSubImage2D(U.TEXTURE_2D,de,Se,Je,ve,ue,ot,Ht,pt);x.pixelStorei(U.UNPACK_ROW_LENGTH,qt),x.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ye),x.pixelStorei(U.UNPACK_SKIP_PIXELS,pn),x.pixelStorei(U.UNPACK_SKIP_ROWS,Ln),x.pixelStorei(U.UNPACK_SKIP_IMAGES,ui),de===0&&P.generateMipmaps&&U.generateMipmap(me),x.unbindTexture()},this.initRenderTarget=function(M){G.get(M).__webglFramebuffer===void 0&&q.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?q.setTextureCube(M,0):M.isData3DTexture?q.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?q.setTexture2DArray(M,0):q.setTexture2D(M,0),x.unbindTexture()},this.resetState=function(){W=0,X=0,ne=null,x.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Be._getDrawingBufferColorSpace(e),t.unpackColorSpace=Be._getUnpackColorSpace()}};var Wn=qd(gd()),ko=class{bgm=null;rain=null;sfx={};pourSoundId=null;unlocked=!1;muted=!1;init(e){this.muted=e,Wn.Howler.mute(this.muted),this.bgm=new Wn.Howl({src:["lounge_bgm.mp3"],loop:!0,volume:.34,preload:!0}),this.rain=new Wn.Howl({src:["rain_loop.wav"],loop:!0,volume:.14,preload:!0});let t={ice_clink:{path:"ice_clink.wav",vol:.58},pour:{path:"pour.wav",vol:.48,loop:!0},shake:{path:"shake.wav",vol:.55},stir:{path:"stir.wav",vol:.52},garnish:{path:"garnish.wav",vol:.54},serve_good:{path:"serve_good.wav",vol:.62},coin:{path:"coin.wav",vol:.56},tap:{path:"tap.wav",vol:.45},undo:{path:"undo.wav",vol:.48}};for(let[n,i]of Object.entries(t))this.sfx[n]=new Wn.Howl({src:[i.path],volume:i.vol,loop:!!i.loop,preload:!0})}unlockAndStartAmbience(){if(!this.unlocked){this.unlocked=!0;try{Wn.Howler.ctx&&Wn.Howler.ctx.state==="suspended"&&Wn.Howler.ctx.resume().catch(()=>{}),this.bgm&&!this.bgm.playing()&&this.bgm.play(),this.rain&&!this.rain.playing()&&this.rain.play()}catch{}}}setMuted(e){this.muted=e,Wn.Howler.mute(e)}isMuted(){return this.muted}play(e){if(this.unlocked||this.unlockAndStartAmbience(),this.muted)return;let t=this.sfx[e];if(t)try{t.play()}catch{}}setPouring(e){!this.unlocked&&e&&this.unlockAndStartAmbience();let t=this.sfx.pour;if(t)try{e?this.pourSoundId===null&&!this.muted&&(this.pourSoundId=t.play()):this.pourSoundId!==null&&(t.stop(this.pourSoundId),this.pourSoundId=null)}catch{this.pourSoundId=null}}};function Xt(s,e){return(s.ingredientFills[e]??0)>=.5}function vd(s,e){let t=s.ingredientFills[e]??0;return t>=.74&&t<=.86}
function moonQuality(recipe,work,precision){
 const fills=Object.values(work.ingredientFills??{});
 if(fills.some(x=>x>.91)||(work.extraShakeSwings??0)>=2||recipe.mixMethod==="layer"&&work.topLayerFill>.87)return "off";
 return recipe.ingredients.every(x=>precision(work,x))?"perfect":"standard";
}
const moonClues={
 harbor_ginger:["落雨有啲凍，想飲杯有薑味嘅。","Something gingery for this rainy night."],
 moonlit_fizz:["想要酸酸哋、有氣，又唔想飲酒。","Something tart and fizzy, with no alcohol."],
 amber_plum:["想飲啲梅香，帶少少桂花。","Something plummy, with a hint of osmanthus."],
 midnight_gt:["想飲杯乾身、有氈酒香嘅。","Something dry with a gin aroma."],
};
function moonClueText(lang,recipe){return moonClues[recipe]?.[lang==="en"?1:0]??""}
function moonGradeLabel(lang,grade){return (lang==="en"?{perfect:"Perfect",standard:"Standard",off:"Off balance"}:{perfect:"完美",standard:"標準",off:"走樣"})[grade]}
function moonPourValue(step,work,key){return step==="layer_pour"?(work.topLayerFill??0):(work.ingredientFills[key]??0)}
function moonRecipeBar(order){
 const w=order.work,r=Ft[order.recipeId],pieces=[];
 if(r.mixMethod==="shake")pieces.push(w.shakerSelected);
 if(r.needsIce)pieces.push(w.hasIce);
 for(const key of r.ingredients)pieces.push(Xt(w,key));
 if(r.mixMethod==="muddle")pieces.push(w.muddleProgress>=.99);
 if(r.mixMethod==="shake")pieces.push(w.shakerLidClosed,w.mixProgress>=.99,w.strainProgress>=.8);
 if(r.mixMethod==="stir")pieces.push(w.mixProgress>=.99);
 pieces.push(w.garnish===r.garnish,order.step==="serve");
 return `<div class="moon-recipe-bar" aria-label="${pieces.filter(Boolean).length}/${pieces.length}">${pieces.map(v=>`<i class="${v?"done":""}"></i>`).join("")}</div>`;
}function Bo(s,e){if(s.mixMethod==="layer"){let i=e.ingredientFills[s.ingredients[0]]??0,r=e.ingredientFills[s.ingredients[1]]??0;e.fillLevel=Math.min(.5,i*.48),e.topLayerFill=Math.min(1,r);return}let t=Math.max(1,s.ingredients.length),n=0;for(let i of Object.values(e.ingredientFills))typeof i=="number"&&Number.isFinite(i)&&(n+=i);e.fillLevel=Math.min(.95,n/t*.9),e.topLayerFill=0}var Sc={may:{id:"may",favoriteRecipeId:"moonlit_fizz"},ken:{id:"ken",favoriteRecipeId:"amber_plum"},siulan:{id:"siulan",favoriteRecipeId:"osmanthus_mist"},wing:{id:"wing",favoriteRecipeId:"harbor_ginger"},mina:{id:"mina",favoriteRecipeId:"jade_oolong"}},Ft={moonlit_fizz:{id:"moonlit_fizz",glass:"highball",zeroProof:!0,ingredients:["soda","citrus"],needsIce:!0,mixMethod:"build",garnish:"mint",baseTip:24,liquidColor:"#d9f2b4"},harbor_ginger:{id:"harbor_ginger",glass:"highball",zeroProof:!0,ingredients:["ginger","soda"],needsIce:!0,mixMethod:"build",garnish:"citrus_peel",baseTip:24,liquidColor:"#e9b05a"},amber_plum:{id:"amber_plum",glass:"rocks",zeroProof:!1,ingredients:["plum_wine","osmanthus"],needsIce:!0,mixMethod:"stir",garnish:"star_anise",baseTip:32,liquidColor:"#c86c36"},midnight_gt:{id:"midnight_gt",glass:"highball",zeroProof:!1,ingredients:["gin","tonic"],needsIce:!0,mixMethod:"build",garnish:"cherry",baseTip:28,liquidColor:"#a6d8e8"},osmanthus_mist:{id:"osmanthus_mist",glass:"coupe",zeroProof:!0,ingredients:["osmanthus","citrus"],needsIce:!0,mixMethod:"shake",garnish:"citrus_peel",baseTip:38,liquidColor:"#f5c96b",isSpecial:!0},jade_oolong:{id:"jade_oolong",glass:"coupe",zeroProof:!1,ingredients:["gin","oolong"],needsIce:!0,mixMethod:"shake",garnish:"mint",baseTip:40,liquidColor:"#98c78a",isSpecial:!0},night_muddle:{id:"night_muddle",glass:"rocks",zeroProof:!0,ingredients:["citrus","soda"],needsIce:!0,mixMethod:"muddle",garnish:"mint",baseTip:34,liquidColor:"#b9e8a8",isSpecial:!0,requiresUpgrade:"muddle_kit"},moonrise_layer:{id:"moonrise_layer",glass:"highball",zeroProof:!1,ingredients:["osmanthus","plum_wine"],needsIce:!0,mixMethod:"layer",garnish:"star_anise",baseTip:42,liquidColor:"#f2be5c",topLayerColor:"#b83c34",isSpecial:!0,requiresUpgrade:"layer_spout"}},_n={soda:"#c8ecff",citrus:"#ffd052",osmanthus:"#f5b841",oolong:"#7fb36e",gin:"#cce7f0",plum_wine:"#b83c34",ginger:"#e89d3e",tonic:"#a9e2f5"},Ho=["soda","citrus","osmanthus","oolong","gin","plum_wine","ginger","tonic"],bc=["mint","citrus_peel","star_anise","cherry"],Mc=["moonlit_fizz","harbor_ginger","amber_plum","midnight_gt","osmanthus_mist","jade_oolong"],_d=[{id:"rainy_opening",index:0,maxConcurrent:2,hasRushPeriod:!1,orders:[{patronId:"may",recipeId:"moonlit_fizz"},{patronId:"wing",recipeId:"harbor_ginger",waitAfterPrevious:!0},{patronId:"may",recipeId:"moonlit_fizz",isReorder:!0}]},{id:"lantern_night",index:1,maxConcurrent:2,hasRushPeriod:!1,orders:[{patronId:"ken",recipeId:"amber_plum"},{patronId:"may",recipeId:"moonlit_fizz"},{patronId:"wing",recipeId:"midnight_gt"},{patronId:"ken",recipeId:"amber_plum",isReorder:!0}]},{id:"rooftop_blue",index:2,maxConcurrent:3,hasRushPeriod:!0,orders:[{patronId:"siulan",recipeId:"osmanthus_mist"},{patronId:"ken",recipeId:"amber_plum"},{patronId:"mina",recipeId:"jade_oolong",isRush:!0},{patronId:"siulan",recipeId:"midnight_gt",isReorder:!0,isRush:!0}]}];function Nr(s,e,t){let n=e.includes("window_seat");if(s<_d.length){let u=_d[s];return{...u,maxConcurrent:n?Math.max(u.maxConcurrent,4):u.maxConcurrent}}let i=["osmanthus_mist","jade_oolong"].filter(u=>t.includes(u));t.includes("night_muddle")&&i.push("night_muddle"),t.includes("moonrise_layer")&&i.push("moonrise_layer");let r=["moonlit_fizz","harbor_ginger","amber_plum","midnight_gt"],o=["may","ken","siulan","wing","mina"],c=[],h=n?5:4;for(let u=0;u<h;u++){let a=o[(s+u)%o.length],d=u%2===0&&i.length>0?i:r,f=d[(s+u)%d.length];c.push({patronId:a,recipeId:f,isRush:u>=h-2,isReorder:u===h-1})}return{id:"moonlight_encore",index:s,maxConcurrent:n?4:3,hasRushPeriod:!0,orders:c}}var zo=[{id:"lantern",price:45},{id:"turntable",price:55},{id:"bonsai",price:65}],Vs=[{id:"window_seat",category:"seat",price:110,minCompletedShiftIndex:2},{id:"muddle_kit",category:"gear",price:60,minCompletedShiftIndex:0,unlocksRecipe:"night_muddle"},{id:"layer_spout",category:"gear",price:75,minCompletedShiftIndex:1,unlocksRecipe:"moonrise_layer"},{id:"assistant",category:"seat",price:160,minCompletedShiftIndex:2,requiresUpgrade:"window_seat"},{id:"precision_spout",category:"gear",price:95,minCompletedShiftIndex:2}];var G_={zh:{title:"\u6708\u5149\u5C0F\u914C",subtitle:"\u9999\u6E2F\u8857\u89D2\u5FAE\u91BA\u591C\u8A9E",play:"\u958B\u59CB\u71DF\u696D",continuePlay:"\u7E7C\u7E8C\u71DF\u696D",paused:"\u66AB\u505C\u8207\u8A2D\u5B9A",settings:"\u8A2D\u5B9A",resume:"\u7E7C\u7E8C\u8ABF\u9152",backToTitle:"\u8FD4\u56DE\u4E3B\u9801",shop:"\u5C0F\u5E97\u5347\u7D1A",close:"\u95DC\u9589",buy:"\u89E3\u9396",owned:"\u5DF2\u555F\u7528",locked:"\u672A\u958B\u653E",notEnoughCoins:"\u5C0F\u8CBB\u4E0D\u8DB3",nextShift:"\u9032\u5165\u4E0B\u4E00\u591C",replayShift:"\u518D\u71DF\u696D\u4E00\u591C",shiftComplete:"\u4ECA\u591C\u5713\u6EFF\u6253\u70CA",savedNote:"\u5B58\u6A94\u9032\u5EA6\u5DF2\u81EA\u52D5\u4FDD\u5B58",drinksServed:"\u5B8C\u6210\u98F2\u54C1",baseIncome:"\u98F2\u54C1\u6536\u5165",bonusTipsEarned:"小費",precisionTips:"量度",favoriteTips:"最愛",rushTips:"快手",assistantTips:"助手",tipsEarned:"\u672C\u591C\u7E3D\u5165\u5E33",totalCoins:"\u73FE\u6709\u5C0F\u8CBB",receiptTitle:"\u6253\u70CA\u5C0F\u7968",unlockHighlight:"\u5C0F\u5E97\u52D5\u614B",zeroProof:"\u7121\u9152\u7CBE",cocktail:"\u5FAE\u91BA",houseSpecial:"\u7279\u8ABF",reorderTag:"\u7E8C\u676F",favoriteTag:"\u6700\u611B",rushBadge:"\u6DF1\u591C\u9AD8\u5CF0",rushMode:"\u6DF1\u591C\u5C0F\u9AD8\u5CF0\u52A0\u58D3",rushDesc:"\u958B\u555F\u5F8C\u65BC\u9AD8\u5CF0\u6642\u6BB5\u8A08\u5165\u5FC3\u60C5\u52A0\u78BC\u5C0F\u8CBB\uFF0C\u5E73\u5E38\u6642\u6BB5\u4ECD\u8F15\u9B06\u7121\u5012\u6578\u5931\u6557",queueWaiting:s=>`\u5019\u4F4D ${s}`,undo:"\u5FA9\u539F",reset:"\u91CD\u4F86",serve:"\u7AEF\u4E0A\u676F\u588A",serveToPatron:s=>`\u7AEF\u7D66 ${s}`,serveAriaLabel:(s,e)=>`\u5C07\u5B8C\u6210\u7684${s}\u7AEF\u7D66${e}`,ice:"\u51B0\u584A",shakerLabel:"\u96EA\u514B\u676F",shakerLidLabel:"\u96EA\u514B\u676F\u84CB",strainerLabel:"\u6FFE\u51B0\u5668",barspoonLabel:"\u5427\u5319",muddlerLabel:"\u6417\u68D2",cupLabel:"\u8ABF\u9152\u676F",windowSeatLabel:"\u9760\u7A97\u96C5\u5EA7",assistantServing:s=>`\u963F\u6674\u70BA\u300C${s}\u300D\u9001\u4E0A\u5E38\u898F\u98F2\u54C1`,shopTabs:{seats:"\u5EA7\u4F4D\u8207\u5E6B\u624B",gear:"\u5668\u5177\u8207\u9152\u55AE",decor:"\u5E97\u5167\u4F48\u7F6E"},steps:{select_shaker:"\u53D6\u7528\u96EA\u514B\u676F",ingredients:"\u52A0\u51B0\u659F\u9152",close_lid:"\u84CB\u4E0A\u676F\u84CB",muddle:"\u6417\u788E\u9BAE\u6750",mix:"\u8ABF\u548C",strain:"\u6FFE\u51B0\u5165\u676F",layer_pour:"\u7DE9\u659F\u5206\u5C64",garnish:"\u9EDE\u7DB4\u88DD\u98FE",serve:"\u7AEF\u4E0A\u676F\u588A"},tooltips:{selectShaker:"\u9EDE\u64CA\u96EA\u514B\u676F\u6E96\u5099\u7279\u8ABF",addIce:"\u9EDE\u64CA\u51B0\u6876\uFF0F\u51B0\u584A\u52A0\u51B0",addIceShaker:"\u9EDE\u64CA\u51B0\u6876\u52A0\u51B0\u9032\u96EA\u514B\u676F",pourBottle:s=>`\u9078\u53D6\u300C${s}\u300D\u6216\u76F4\u63A5\u6309\u4F4F\u659F\u5165\u676F\u4E2D`,pourBottleSelected:s=>`\u5DF2\u9078\u300C${s}\u300D\uFF1A\u9EDE\u6309\u6216\u6309\u4F4F\u9152\u676F\u659F\u9152`,pourShaker:s=>`\u9078\u53D6\u300C${s}\u300D\u6216\u6309\u4F4F\u659F\u5165\u96EA\u514B\u676F`,pourShakerSelected:s=>`\u5DF2\u9078\u300C${s}\u300D\uFF1A\u9EDE\u6309\u6216\u6309\u4F4F\u96EA\u514B\u676F\u659F\u9152`,closeLid:"\u9EDE\u64CA\u96EA\u514B\u676F\u84CB\u5C07\u676F\u53E3\u84CB\u7DCA",muddle:"\u9EDE\u64CA\u6417\u68D2\u4E26\u5728\u676F\u4E2D\u4E0A\u4E0B\u6309\u58D3",stirCircles:"\u9EDE\u9078\u5427\u5319\uFF0C\u6CBF\u676F\u7DE3\u756B\u5708\u652A\u62CC",shakeSwipe:"\u5DE6\u53F3\u4F86\u56DE\u6ED1\u52D5\u6416\u76EA\u96EA\u514B\u676F",selectStrainer:"\u5148\u9EDE\u64CA\u6FFE\u51B0\u5668\u88DD\u4E0A\u96EA\u514B\u676F",strainPour:"\u6309\u4F4F\u6216\u9EDE\u64CA\u9AD8\u8173\u676F\u6FFE\u5165\u51B0\u93AE\u9152\u6DB2",layerPour:s=>`\u7DE9\u7DE9\u6309\u4F4F\u300C${s}\u300D\u659F\u81F3\u5206\u5C64\u7DDA`,garnish:s=>`\u9EDE\u9078\u6216\u62D6\u653E\u300C${s}\u300D\u88DD\u98FE`,serveCoaster:s=>`\u9EDE\u64CA\u300C${s}\u300D\u6216\u62D6\u9152\u676F\u5230\u676F\u588A`},mixMethods:{build:"\u76F4\u8ABF\u8D77\u6CE1",stir:"\u5427\u5319\u756B\u5708",shake:"\u6416\u76EA\u6FFE\u51B0",muddle:"\u6417\u788E\u52A0\u6EFF",layer:"\u7DE9\u659F\u96D9\u5C64"},ingredients:{soda:"\u6C23\u6CE1\u6C34",citrus:"\u9BAE\u67D1\u6A58",osmanthus:"\u6842\u82B1\u871C",oolong:"\u51B7\u70CF\u9F8D",gin:"\u8349\u672C\u7434\u9152",plum_wine:"\u9673\u6885\u9152",ginger:"\u8001\u8591\u6C41",tonic:"\u901A\u5BE7\u6C34"},garnishes:{mint:"\u8584\u8377\u8449",citrus_peel:"\u9999\u6A59\u76AE",star_anise:"\u661F\u516B\u89D2",cherry:"\u6AFB\u6843"},drinks:{moonlit_fizz:"\u6708\u5149\u6C23\u6CE1\u98F2",osmanthus_mist:"\u6842\u82B1\u8584\u9727\u7279\u8ABF",harbor_ginger:"\u6D77\u6E2F\u8591\u6C41\u9AD8\u7403",night_muddle:"\u591C\u5E02\u9BAE\u8584\u8377\u7279\u8ABF",moonrise_layer:"\u7DAD\u6E2F\u6708\u5347\u96D9\u5C64",jade_oolong:"\u7FE1\u7FE0\u70CF\u9F8D\u99AC\u4E01\u5C3C",amber_plum:"\u7425\u73C0\u6885\u9152\u53E4\u5178",midnight_gt:"\u5348\u591C\u7434\u901A\u5BE7"},shifts:{rainy_opening:"\u96E8\u591C\u958B\u5E55",lantern_night:"\u71C8\u7C60\u591C",rooftop_blue:"\u5929\u53F0\u85CD",moonlight_encore:"\u6708\u8272\u5EF6\u7E8C\u591C"},patrons:{may:"\u963F\u7F8E",ken:"\u963F\u5065",siulan:"\u5C0F\u862D",wing:"\u963F\u69AE",mina:"\u7F8E\u5A1C"},decorations:{lantern:"\u6708\u5F71\u7D19\u71C8",turntable:"\u9ED1\u81A0\u5531\u76E4",bonsai:"\u91D1\u6854\u76C6\u666F"},upgrades:{window_seat:{name:"\u9760\u7A97\u96C5\u5EA7",desc:"\u96E8\u7A97\u65C1\u65B0\u589E\u7B2C 4 \u500B\u771F\u5BE6\u5EA7\u4F4D\u8207\u9EDE\u55AE\u683C",lockHint:"\u5B8C\u6210\u7B2C 3 \u591C\u958B\u653E"},muddle_kit:{name:"\u80E1\u6843\u6728\u6417\u68D2\u7D44",desc:"\u89E3\u9396\u300C\u591C\u5E02\u9BAE\u8584\u8377\u7279\u8ABF\u300D\u6417\u788E\u914D\u65B9",lockHint:"\u5B8C\u6210\u7B2C 1 \u591C\u958B\u653E"},layer_spout:{name:"\u7DE9\u659F\u7D30\u5634",desc:"\u89E3\u9396\u300C\u7DAD\u6E2F\u6708\u5347\u96D9\u5C64\u300D\u5206\u5C64\u914D\u65B9",lockHint:"\u5B8C\u6210\u7B2C 2 \u591C\u958B\u653E"},assistant:{name:"\u898B\u7FD2\u8ABF\u9152\u5E2B\u963F\u6674",desc:"\u81EA\u52D5\u63A5\u624B\u4E26\u9001\u4E0A\u666E\u901A\u76F4\u8ABF\uFF0F\u652A\u62CC\u98F2\u54C1\uFF0C\u8B93\u4F60\u5C08\u5FC3\u7279\u8ABF",lockHint:"\u9700\u5148\u89E3\u9396\u9760\u7A97\u96C5\u5EA7"}},feedback:{perfect:"\u7CBE\u6E96\u6EFF\u5206\uFF0C\u592A\u7642\u7652\u4E86\uFF01",quick:"\u54C7\uFF0C\u9001\u5F97\u771F\u5FEB\uFF0C\u5514\u8A72\uFF01",good:"\u9806\u53E3\u53C8\u6EAB\u6696\uFF0C\u8B1D\u8B1D\uFF01",favorite:"\u300C\u9019\u6B63\u662F\u6211\u6700\u611B\u7684\u90A3\u4E00\u676F\uFF01\u300D",reorderArrived:s=>`${s} \u60F3\u5728\u5EA7\u4F4D\u518D\u7E8C\u4E00\u676F\uFF01`,stirDone:"\u51B0\u584A\u5747\u52FB\u8FF4\u65CB\u5B8C\u7562",shakeDone:"\u6416\u76EA\u5B8C\u6210\uFF0C\u6E96\u5099\u6FFE\u51B0\uFF01",wrongGuest:"\u9019\u676F\u662F\u53E6\u4E00\u4F4D\u5BA2\u4EBA\u7684\u5594\uFF01",wrongIngredient:"\u914D\u65B9\u9084\u5C11\u6750\u6599\u6216\u6BD4\u4F8B\u4E0D\u5C0D\uFF0C\u53EF\u9EDE\u5FA9\u539F\u8ABF\u6574",missingIce:"\u8A18\u5F97\u5148\u52A0\u9EDE\u51B0\u584A\u5594",needsMix:"\u9084\u5DEE\u4E00\u9EDE\u9EDE\u652A\u62CC\uFF0F\u6416\u76EA\u5594",needsMuddle:"\u5148\u7528\u6417\u68D2\u8F15\u58D3\u9BAE\u6750\u5427",needsStrain:"\u8A18\u5F97\u5148\u88DD\u6FFE\u51B0\u5668\u4E26\u6FFE\u5165\u676F\u4E2D\u5594",needsLid:"\u8A18\u5F97\u5148\u84CB\u4E0A\u96EA\u514B\u676F\u84CB\u5594",needsPour:"\u518D\u659F\u591A\u4E00\u9EDE\u5230\u76EE\u6A19\u7DDA\u5427",wrongGarnish:"\u88DD\u98FE\u597D\u50CF\u653E\u932F\u4E86\u5594"},nightLabel:s=>`\u7B2C ${s} \u591C`},en:{title:"Moonlight Mix",subtitle:"Quiet Corner Lounge",play:"Open Bar",continuePlay:"Continue",paused:"Pause & Settings",settings:"Settings",resume:"Resume",backToTitle:"Title",shop:"Shop",close:"Close",buy:"Unlock",owned:"Active",locked:"Locked",notEnoughCoins:"Need coins",nextShift:"Next Night",replayShift:"Next Evening",shiftComplete:"Night Complete",savedNote:"Progress Saved",drinksServed:"Drinks Served",baseIncome:"Drink Base",bonusTipsEarned:"Tips",precisionTips:"Pour",favoriteTips:"Favorite",rushTips:"Speed",assistantTips:"Assistant",tipsEarned:"Night Total",totalCoins:"Wallet",receiptTitle:"Closing Receipt",unlockHighlight:"Lounge Note",zeroProof:"Zero-Proof",cocktail:"Cocktail",houseSpecial:"Special",reorderTag:"Reorder",favoriteTag:"Fav",rushBadge:"Late Rush",rushMode:"Late Rush Pressure",rushDesc:"Adds optional speed bonus pressure during marked rush waves; normal service has no hard fail",queueWaiting:s=>`Wait ${s}`,undo:"Undo",reset:"Reset",serve:"Serve",serveToPatron:s=>`Serve ${s}`,serveAriaLabel:(s,e)=>`Serve completed ${s} to ${e}`,ice:"Ice",shakerLabel:"Shaker",shakerLidLabel:"Shaker Lid",strainerLabel:"Strainer",barspoonLabel:"Bar Spoon",muddlerLabel:"Muddler",cupLabel:"Glass",windowSeatLabel:"Window Seat",assistantServing:s=>`Ching served ${s}'s regular order`,shopTabs:{seats:"Seats & Staff",gear:"Gear & Recipes",decor:"Decor"},steps:{select_shaker:"Pick Shaker",ingredients:"Ice & Pour",close_lid:"Close Lid",muddle:"Muddle",mix:"Mix",strain:"Strain & Pour",layer_pour:"Float Layer",garnish:"Garnish",serve:"Serve"},tooltips:{selectShaker:"Tap the 3D shaker to begin the special",addIce:"Tap ice bucket to add ice",addIceShaker:"Tap ice bucket to add ice to shaker",pourBottle:s=>`Select or hold ${s} to pour`,pourBottleSelected:s=>`${s} selected: hold or tap glass to pour`,pourShaker:s=>`Select or hold ${s} to pour in shaker`,pourShakerSelected:s=>`${s} selected: hold or tap shaker to pour`,closeLid:"Tap shaker lid to seal it shut",muddle:"Tap muddler and press down in glass",stirCircles:"Tap bar spoon & trace circles around rim",shakeSwipe:"Swipe shaker side-to-side to chill",selectStrainer:"Tap the Hawthorne strainer first",strainPour:"Hold or tap glass to strain from shaker",layerPour:s=>`Hold ${s} gently to the layer line`,garnish:s=>`Tap or drag ${s} onto glass`,serveCoaster:s=>`Tap ${s} or drag glass to coaster`},mixMethods:{build:"Build",stir:"Stir",shake:"Shake & Strain",muddle:"Muddle",layer:"Two-Layer"},ingredients:{soda:"Soda",citrus:"Citrus",osmanthus:"Osmanthus",oolong:"Oolong",gin:"Gin",plum_wine:"Plum Wine",ginger:"Ginger",tonic:"Tonic"},garnishes:{mint:"Mint",citrus_peel:"Orange Peel",star_anise:"Star Anise",cherry:"Cherry"},drinks:{moonlit_fizz:"Moonlit Fizz",osmanthus_mist:"Osmanthus Mist",harbor_ginger:"Harbor Ginger",night_muddle:"Night Market Mint",moonrise_layer:"Moonrise Layer",jade_oolong:"Jade Oolong",amber_plum:"Amber Plum",midnight_gt:"Midnight G&T"},shifts:{rainy_opening:"Rainy Opening",lantern_night:"Lantern Night",rooftop_blue:"Rooftop Blue",moonlight_encore:"Moonlit Encore"},patrons:{may:"May",ken:"Ken",siulan:"Siu-Lan",wing:"Wing",mina:"Mina"},decorations:{lantern:"Moon Lantern",turntable:"Vinyl Player",bonsai:"Citrus Bonsai"},upgrades:{window_seat:{name:"Window Seat",desc:"Adds a real 4th seat & order slot by the rainy window",lockHint:"Finish Night 3"},muddle_kit:{name:"Walnut Muddle Kit",desc:"Unlocks Night Market Mint muddled recipe",lockHint:"Finish Night 1"},layer_spout:{name:"Precision Pourer",desc:"Unlocks Moonrise Layer two-tone recipe",lockHint:"Finish Night 2"},assistant:{name:"Assistant Ching",desc:"Auto-serves ordinary build/stir orders while you craft specials",lockHint:"Requires Window Seat"}},feedback:{perfect:"Precision pour! So soothing!",quick:"That was quick, thanks!",good:"Warm and crisp, thank you!",favorite:'"My absolute favorite drink!"',reorderArrived:s=>`${s} would like one more round!`,stirDone:"Nicely stirred!",shakeDone:"Chilled! Ready to strain!",wrongGuest:"That order belongs to another guest!",wrongIngredient:"Missing or off ingredient \u2014 use Undo",missingIce:"Could use ice first!",needsMix:"Needs a bit more mixing!",needsMuddle:"Muddle the base first!",needsStrain:"Select strainer and pour into glass!",needsLid:"Close the shaker lid first!",needsPour:"Pour up to the target line!",wrongGarnish:"Try the matching garnish!"},nightLabel:s=>`Night ${s}`}};G_.zh.upgrades.precision_spout={name:"熟手量嘴",desc:"第 4 晚起，雙撳酒樽定量，不適用於分層",lockHint:"完成第 3 晚"};
G_.en.upgrades.precision_spout={name:"Quick measure",desc:"From Night 4, double-tap bottles for a measured pour (not layers)",lockHint:"Finish Night 3"};
function kt(s){return G_[s]}var Xn="moonlight_mix_save_v1",V_=new Set(["lantern","turntable","bonsai"]),W_=new Set(["window_seat","muddle_kit","layer_spout","assistant","precision_spout"]),xd=new Set(["may","ken","siulan","wing","mina"]);function Fr(){return{schemaVersion:3,coins:0,shiftIndex:0,completedShifts:[],paidOrders:[],unlockedDecorations:[],unlockedUpgrades:[],unlockedRecipes:[...Mc],patronVisits:{},patronFavoritesFound:[],totalDrinksServed:0,lang:"zh",muted:!1,rushEnabled:!0,assistantMode:"ice"}}var gS=Fr(),Tc=new Map;function X_(){try{let s=window.localStorage.getItem(Xn);if(s)return JSON.parse(s)}catch{let s=Tc.get(Xn);if(s)try{return JSON.parse(s)}catch{return null}}return null}function yd(s){let e=JSON.stringify(s);Tc.set(Xn,e);try{window.localStorage.setItem(Xn,e)}catch{}}function q_(){Tc.delete(Xn);try{window.localStorage.removeItem(Xn)}catch{}}function Or(s){if(!s||typeof s!="object")return Fr();let e=s,t=e.lang==="en"?"en":"zh",n=Array.isArray(e.unlockedDecorations)?e.unlockedDecorations.filter(l=>typeof l=="string"&&V_.has(l)):[],i=Array.isArray(e.unlockedUpgrades)?e.unlockedUpgrades.filter(l=>typeof l=="string"&&W_.has(l)):[],r=Array.isArray(e.completedShifts)?e.completedShifts.filter(l=>typeof l=="number"&&Number.isFinite(l)&&l>=0):[],o=new Set(Mc);if(Array.isArray(e.unlockedRecipes))for(let l of e.unlockedRecipes)typeof l=="string"&&l.length>0&&o.add(l);for(let l of i){let d=Vs.find(f=>f.id===l);d?.unlocksRecipe&&o.add(d.unlocksRecipe)}let c={};if(e.patronVisits&&typeof e.patronVisits=="object")for(let[l,d]of Object.entries(e.patronVisits))xd.has(l)&&typeof d=="number"&&Number.isFinite(d)&&d>=0&&(c[l]=Math.floor(d));let h=Array.isArray(e.patronFavoritesFound)?e.patronFavoritesFound.filter(l=>typeof l=="string"&&xd.has(l)):[],u=typeof e.busyMode=="boolean"?e.busyMode:!0,a=typeof e.rushEnabled=="boolean"?e.rushEnabled:u;return{schemaVersion:3,coins:typeof e.coins=="number"&&Number.isFinite(e.coins)&&e.coins>=0?Math.floor(e.coins):0,shiftIndex:typeof e.shiftIndex=="number"&&Number.isFinite(e.shiftIndex)&&e.shiftIndex>=0?Math.min(99,Math.floor(e.shiftIndex)):0,completedShifts:Array.from(new Set(r)),paidOrders:Array.isArray(e.paidOrders)?[...new Set(e.paidOrders.filter(k=>typeof k==="string"&&/^(0|[1-9]\d{0,2}):([0-9]|1[0-9])$/.test(k)))].slice(-2000):[],unlockedDecorations:Array.from(new Set(n)),unlockedUpgrades:Array.from(new Set(i)),unlockedRecipes:Array.from(o),patronVisits:c,patronFavoritesFound:Array.from(new Set(h)),totalDrinksServed:typeof e.totalDrinksServed=="number"&&Number.isFinite(e.totalDrinksServed)?Math.max(0,Math.floor(e.totalDrinksServed)):0,lang:t,muted:!!e.muted,rushEnabled:a,assistantMode:e.assistantMode==="serve"?"serve":"ice"}}async function Sd(){let s=window.pillowfort?.storage;if(s)try{let e=await Promise.race([s.get(Xn,null),new Promise(t=>setTimeout(()=>t(null),300))]);if(e)return Or(e)}catch{}return Or(X_())}function bd(s){let e=Or(s);yd(e);let t=window.pillowfort?.storage;t&&t.set(Xn,e).catch(()=>{})}function Md(){q_();let s=window.pillowfort?.storage;s&&s.delete(Xn).catch(()=>{})}function Td(s){let e=window.pillowfort?.storage;if(e?.onAutoSave)return e.onAutoSave(()=>({[Xn]:Or(s())}),{intervalMs:1e4});let t=()=>yd(Or(s()));return window.addEventListener("pagehide",t),()=>window.removeEventListener("pagehide",t)}function Ec(s,e){if(e===Jl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===ks||e===Pr){let t=s.getIndex();if(t===null){let r=[],o=s.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)r.push(c);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===ks)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Ed(s){let e=new Map,t=new Map,n=s.clone();return wd(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),c=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=c.map(function(h){return t.get(h)}),r.bind(r.skeleton,r.bindMatrix)}),n}function wd(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)wd(s.children[n],e.children[n],t)}var Go=class extends Bn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Lc(t)}),this.register(function(t){return new Dc(t)}),this.register(function(t){return new Gc(t)}),this.register(function(t){return new Vc(t)}),this.register(function(t){return new Wc(t)}),this.register(function(t){return new Nc(t)}),this.register(function(t){return new Oc(t)}),this.register(function(t){return new Fc(t)}),this.register(function(t){return new kc(t)}),this.register(function(t){return new Pc(t)}),this.register(function(t){return new Bc(t)}),this.register(function(t){return new Uc(t)}),this.register(function(t){return new zc(t)}),this.register(function(t){return new Hc(t)}),this.register(function(t){return new Ic(t)}),this.register(function(t){return new Vo(t,ze.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Vo(t,ze.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Xc(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let u=ci.extractUrlBase(e);o=ci.resolveURL(u,this.path)}else o=ci.extractUrlBase(e);this.manager.itemStart(e);let c=function(u){i?i(u):console.error(u),r.manager.itemError(e),r.manager.itemEnd(e)},h=new Cs(this.manager);h.setPath(this.path),h.setResponseType("arraybuffer"),h.setRequestHeader(this.requestHeader),h.setWithCredentials(this.withCredentials),h.load(e,function(u){try{r.parse(u,o,function(a){t(a),r.manager.itemEnd(e)},c)}catch(a){c(a)}},n,c)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},c={},h=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(h.decode(new Uint8Array(e,0,4))===Pd){try{o[ze.KHR_BINARY_GLTF]=new qc(e)}catch(l){i&&i(l);return}r=JSON.parse(o[ze.KHR_BINARY_GLTF].content)}else r=JSON.parse(h.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let u=new Qc(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});u.fileLoader.setRequestHeader(this.requestHeader);for(let a=0;a<this.pluginCallbacks.length;a++){let l=this.pluginCallbacks[a](u);l.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),c[l.name]=l,o[l.name]=!0}if(r.extensionsUsed)for(let a=0;a<r.extensionsUsed.length;++a){let l=r.extensionsUsed[a],d=r.extensionsRequired||[];switch(l){case ze.KHR_MATERIALS_UNLIT:o[l]=new Cc;break;case ze.KHR_DRACO_MESH_COMPRESSION:o[l]=new Yc(r,this.dracoLoader);break;case ze.KHR_TEXTURE_TRANSFORM:o[l]=new $c;break;case ze.KHR_MESH_QUANTIZATION:o[l]=new Kc;break;default:d.indexOf(l)>=0&&c[l]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+l+'".')}}u.setExtensions(o),u.setPlugins(c),u.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Y_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Tt(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ze={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ic=class{constructor(e){this.parser=e,this.name=ze.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,h=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],u,a=new ge(16777215);h.color!==void 0&&a.setRGB(h.color[0],h.color[1],h.color[2],Kt);let l=h.range!==void 0?h.range:0;switch(h.type){case"directional":u=new Xi(a),u.target.position.set(0,0,-1),u.add(u.target);break;case"point":u=new wn(a),u.distance=l;break;case"spot":u=new xr(a),u.distance=l,h.spot=h.spot||{},h.spot.innerConeAngle=h.spot.innerConeAngle!==void 0?h.spot.innerConeAngle:0,h.spot.outerConeAngle=h.spot.outerConeAngle!==void 0?h.spot.outerConeAngle:Math.PI/4,u.angle=h.spot.outerConeAngle,u.penumbra=1-h.spot.innerConeAngle/h.spot.outerConeAngle,u.target.position.set(0,0,-1),u.add(u.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+h.type)}return u.position.set(0,0,0),qn(u,h),h.intensity!==void 0&&(u.intensity=h.intensity),u.name=t.createUniqueName(h.name||"light_"+e),i=Promise.resolve(u),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],c=(r.extensions&&r.extensions[this.name]||{}).light;return c===void 0?null:this._loadLight(c).then(function(h){return n._getNodeRef(t.cache,c,h)})}},Cc=class{constructor(){this.name=ze.KHR_MATERIALS_UNLIT}getMaterialType(){return Nt}extendParams(e,t,n){let i=[];e.color=new ge(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Kt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,vt))}return Promise.all(i)}},Pc=class{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Lc=class{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?at:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ue(r,r)}return Promise.all(i)}},Dc=class{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?at:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Uc=class{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?at:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Nc=class{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_SHEEN}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?at:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new ge(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Kt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,vt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Oc=class{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?at:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Fc=class{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_VOLUME}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?at:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new ge().setRGB(r[0],r[1],r[2],Kt),Promise.all(i)}},kc=class{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_IOR}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?at:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Bc=class{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?at:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new ge().setRGB(r[0],r[1],r[2],Kt),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,vt)),Promise.all(i)}},Hc=class{constructor(e){this.parser=e,this.name=ze.EXT_MATERIALS_BUMP}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?at:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},zc=class{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?at:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Gc=class{constructor(e){this.parser=e,this.name=ze.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Vc=class{constructor(e){this.parser=e,this.name=ze.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],c=i.images[o.source],h=n.textureLoader;if(c.uri){let u=n.options.manager.getHandler(c.uri);u!==null&&(h=u)}return n.loadTextureImage(e,o.source,h)}},Wc=class{constructor(e){this.parser=e,this.name=ze.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],c=i.images[o.source],h=n.textureLoader;if(c.uri){let u=n.options.manager.getHandler(c.uri);u!==null&&(h=u)}return n.loadTextureImage(e,o.source,h)}},Vo=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(c){let h=i.byteOffset||0,u=i.byteLength||0,a=i.count,l=i.byteStride,d=new Uint8Array(c,h,u);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(a,l,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(a*l);return o.decodeGltfBuffer(new Uint8Array(f),a,l,d,i.mode,i.filter),f})})}else return null}},Xc=class{constructor(e){this.name=ze.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let u of i.primitives)if(u.mode!==vn.TRIANGLES&&u.mode!==vn.TRIANGLE_STRIP&&u.mode!==vn.TRIANGLE_FAN&&u.mode!==void 0)return null;let o=n.extensions[this.name].attributes,c=[],h={};for(let u in o)c.push(this.parser.getDependency("accessor",o[u]).then(a=>(h[u]=a,h[u])));return c.length<1?null:(c.push(this.parser.createNodeMesh(e)),Promise.all(c).then(u=>{let a=u.pop(),l=a.isGroup?a.children:[a],d=u[0].count,f=[];for(let p of l){let _=new Ne,m=new R,g=new cn,S=new R(1,1,1),E=new ur(p.geometry,p.material,d);for(let b=0;b<d;b++)h.TRANSLATION&&m.fromBufferAttribute(h.TRANSLATION,b),h.ROTATION&&g.fromBufferAttribute(h.ROTATION,b),h.SCALE&&S.fromBufferAttribute(h.SCALE,b),E.setMatrixAt(b,_.compose(m,g,S));let y=null;for(let b in h)if(b==="_COLOR_0"){let T=h[b];E.instanceColor=new ni(T.array,T.itemSize,T.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"){if(y===null){let A=E.geometry;y=new gt,y.name=A.name;for(let v in A.attributes)y.setAttribute(v,A.attributes[v]);for(let v in A.morphAttributes)y.morphAttributes[v]=A.morphAttributes[v];A.index!==null&&y.setIndex(A.index),y.morphTargetsRelative=A.morphTargetsRelative;for(let v of A.groups)y.addGroup(v.start,v.count,v.materialIndex);A.boundingBox!==null&&(y.boundingBox=A.boundingBox.clone()),A.boundingSphere!==null&&(y.boundingSphere=A.boundingSphere.clone()),y.drawRange.start=A.drawRange.start,y.drawRange.count=A.drawRange.count,y.userData=Object.assign({},A.userData),E.geometry=y}let T=h[b];y.setAttribute(b,new ni(T.array,T.itemSize,T.normalized))}xt.prototype.copy.call(E,p),this.parser.assignFinalMaterial(E),f.push(E)}return a.isGroup?(a.clear(),a.add(...f),a):f[0]}))}},Pd="glTF",kr=12,Ad={JSON:1313821514,BIN:5130562},qc=class{constructor(e){this.name=ze.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,kr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Pd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-kr,r=new DataView(e,kr),o=0;for(;o<i;){let c=r.getUint32(o,!0);o+=4;let h=r.getUint32(o,!0);if(o+=4,h===Ad.JSON){let u=new Uint8Array(e,kr+o,c);this.content=n.decode(u)}else if(h===Ad.BIN){let u=kr+o;this.body=e.slice(u,u+c)}o+=c}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Yc=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ze.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,c={},h={},u={};for(let a in o){let l=Zc[a]||a.toLowerCase();c[l]=o[a]}for(let a in e.attributes){let l=Zc[a]||a.toLowerCase();if(o[a]!==void 0){let d=n.accessors[e.attributes[a]],f=Ws[d.componentType];u[l]=f.name,h[l]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(a){return new Promise(function(l,d){i.decodeDracoFile(a,function(f){for(let p in f.attributes){let _=f.attributes[p],m=h[p];m!==void 0&&(_.normalized=m)}l(f)},c,u,Kt,d)})})}},$c=class{constructor(){this.name=ze.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Kc=class{constructor(){this.name=ze.KHR_MESH_QUANTIZATION}},Wo=class extends kn{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,h=c*2,u=c*3,a=i-t,l=(n-t)/a,d=l*l,f=d*l,p=e*u,_=p-u,m=-2*f+3*d,g=f-d,S=1-m,E=g-d+l;for(let y=0;y!==c;y++){let b=o[_+y+c],T=o[_+y+h]*a,A=o[p+y+c],v=o[p+y]*a;r[y]=S*b+E*T+m*A+g*v}return r}},$_=new cn,jc=class extends Wo{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return $_.fromArray(r).normalize().toArray(r),r}},vn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ws={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Rd={9728:bt,9729:Mt,9984:Ga,9985:Ns,9986:Ki,9987:Rn},Id={33071:gn,33648:_s,10497:ln},wc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ci={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},K_={CUBICSPLINE:void 0,LINEAR:ki,STEP:Fi},Ac={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function j_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new $e({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Hn})),s.DefaultMaterial}function Ji(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function qn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Z_(s,e,t){let n=!1,i=!1,r=!1;for(let u=0,a=e.length;u<a;u++){let l=e[u];if(l.POSITION!==void 0&&(n=!0),l.NORMAL!==void 0&&(i=!0),l.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],c=[],h=[];for(let u=0,a=e.length;u<a;u++){let l=e[u];if(n){let d=l.POSITION!==void 0?t.getDependency("accessor",l.POSITION):s.attributes.position;o.push(d)}if(i){let d=l.NORMAL!==void 0?t.getDependency("accessor",l.NORMAL):s.attributes.normal;c.push(d)}if(r){let d=l.COLOR_0!==void 0?t.getDependency("accessor",l.COLOR_0):s.attributes.color;h.push(d)}}return Promise.all([Promise.all(o),Promise.all(c),Promise.all(h)]).then(function(u){let a=u[0],l=u[1],d=u[2];return n&&(s.morphAttributes.position=a),i&&(s.morphAttributes.normal=l),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function J_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Q_(s){let e,t=s.extensions&&s.extensions[ze.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Rc(t.attributes):e=s.indices+":"+Rc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Rc(s.targets[n]);return e}function Rc(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Jc(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ev(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var tv=new Ne,Qc=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Y_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let c=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(c)===!0;let h=c.match(/Version\/(\d+)/);i=n&&h?parseInt(h[1],10):-1,r=c.indexOf("Firefox")>-1,o=r?c.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Vi(this.options.manager):this.textureLoader=new yr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Cs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let c={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ji(r,c,i),qn(c,i),Promise.all(n._invokeAll(function(h){return h.afterRoot&&h.afterRoot(c)})).then(function(){for(let h of c.scenes)h.updateMatrixWorld();e(c)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let c=0,h=o.length;c<h;c++)e[o[c]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,c)=>{let h=this.associations.get(o);h!=null&&this.associations.set(c,h);for(let[u,a]of o.children.entries())r(a,c.children[u])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ze.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(ci.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=wc[i.type],c=Ws[i.componentType],h=i.normalized===!0,u=new c(i.count*o);return Promise.resolve(new mt(u,o,h))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let c=o[0],h=wc[i.type],u=Ws[i.componentType],a=u.BYTES_PER_ELEMENT,l=a*h,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,_,m;if(f&&f!==l){let g=Math.floor(d/f),S="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count,E=t.cache.get(S);E||(_=new u(c,g*f,i.count*f/a),E=new Ts(_,f/a),t.cache.add(S,E)),m=new Es(E,h,d%f/a,p)}else c===null?_=new u(i.count*h):_=new u(c,d,i.count*h),m=new mt(_,h,p);if(i.sparse!==void 0){let g=wc.SCALAR,S=Ws[i.sparse.indices.componentType],E=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,b=new S(o[1],E,i.sparse.count*g),T=new u(o[2],y,i.sparse.count*h);c!==null&&(m=new mt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,v=b.length;A<v;A++){let w=b[A];if(m.setX(w,T[A*h]),h>=2&&m.setY(w,T[A*h+1]),h>=3&&m.setZ(w,T[A*h+2]),h>=4&&m.setW(w,T[A*h+3]),h>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],c=this.textureLoader;if(o.uri){let h=n.manager.getHandler(o.uri);h!==null&&(c=h)}return this.loadTextureImage(e,r,c)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],c=r.images[t],h=(c.uri||c.bufferView)+":"+o.sampler;if(this.textureCache[h])return this.textureCache[h];let u=this.loadImageSource(t,n).then(function(a){a.flipY=!1,a.name=o.name||c.name||"",a.name===""&&typeof c.uri=="string"&&c.uri.startsWith("data:image/")===!1&&(a.name=c.uri);let d=(r.samplers||{})[o.sampler]||{};return a.magFilter=Rd[d.magFilter]||Mt,a.minFilter=Rd[d.minFilter]||Rn,a.wrapS=Id[d.wrapS]||ln,a.wrapT=Id[d.wrapT]||ln,a.generateMipmaps=!a.isCompressedTexture&&a.minFilter!==bt&&a.minFilter!==Mt,i.associations.set(a,{textures:e}),a}).catch(function(){return null});return this.textureCache[h]=u,u}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(l=>l.clone());let o=i.images[e],c=self.URL||self.webkitURL,h=o.uri||"",u=!1;if(o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(l){u=!0;let d=new Blob([l],{type:o.mimeType});return h=c.createObjectURL(d),h});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let a=Promise.resolve(h).then(function(l){return new Promise(function(d,f){let p=d;t.isImageBitmapLoader===!0&&(p=function(_){let m=new Ut(_);m.needsUpdate=!0,d(m)}),t.load(ci.resolveURL(l,r.path),p,void 0,f)})}).then(function(l){return u===!0&&c.revokeObjectURL(h),qn(l,o),l.userData.mimeType=o.mimeType||ev(o.uri),l}).catch(function(l){throw console.error("THREE.GLTFLoader: Couldn't load texture",h),l});return this.sourceCache[e]=a,a}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ze.KHR_TEXTURE_TRANSFORM]){let c=n.extensions!==void 0?n.extensions[ze.KHR_TEXTURE_TRANSFORM]:void 0;if(c){let h=r.associations.get(o);o=r.extensions[ze.KHR_TEXTURE_TRANSFORM].extendTexture(o,c),r.associations.set(o,h)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let c="PointsMaterial:"+n.uuid,h=this.cache.get(c);h||(h=new Fn,tn.prototype.copy.call(h,n),h.color.copy(n.color),h.map=n.map,h.sizeAttenuation=!1,this.cache.add(c,h)),n=h}else if(e.isLine){let c="LineBasicMaterial:"+n.uuid,h=this.cache.get(c);h||(h=new bi,tn.prototype.copy.call(h,n),h.color.copy(n.color),h.map=n.map,this.cache.add(c,h)),n=h}if(i||r||o){let c="ClonedMaterial:"+n.uuid+":";i&&(c+="derivative-tangents:"),r&&(c+="vertex-colors:"),o&&(c+="flat-shading:");let h=this.cache.get(c);h||(h=n.clone(),r&&(h.vertexColors=!0),o&&(h.flatShading=!0),i&&(h.normalScale&&(h.normalScale.y*=-1),h.clearcoatNormalScale&&(h.clearcoatNormalScale.y*=-1)),this.cache.add(c,h),this.associations.set(h,this.associations.get(n))),n=h}e.material=n}getMaterialType(){return $e}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,c={},h=r.extensions||{},u=[];if(h[ze.KHR_MATERIALS_UNLIT]){let l=i[ze.KHR_MATERIALS_UNLIT];o=l.getMaterialType(),u.push(l.extendParams(c,r,t))}else{let l=r.pbrMetallicRoughness||{};if(c.color=new ge(1,1,1),c.opacity=1,Array.isArray(l.baseColorFactor)){let d=l.baseColorFactor;c.color.setRGB(d[0],d[1],d[2],Kt),c.opacity=d[3]}l.baseColorTexture!==void 0&&u.push(t.assignTexture(c,"map",l.baseColorTexture,vt)),c.metalness=l.metallicFactor!==void 0?l.metallicFactor:1,c.roughness=l.roughnessFactor!==void 0?l.roughnessFactor:1,l.metallicRoughnessTexture!==void 0&&(u.push(t.assignTexture(c,"metalnessMap",l.metallicRoughnessTexture)),u.push(t.assignTexture(c,"roughnessMap",l.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),u.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,c)})))}r.doubleSided===!0&&(c.side=Ot);let a=r.alphaMode||Ac.OPAQUE;if(a===Ac.BLEND?(c.transparent=!0,c.depthWrite=!1):(c.transparent=!1,a===Ac.MASK&&(c.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Nt&&(u.push(t.assignTexture(c,"normalMap",r.normalTexture)),c.normalScale=new Ue(1,1),r.normalTexture.scale!==void 0)){let l=r.normalTexture.scale;c.normalScale.set(l,l)}if(r.occlusionTexture!==void 0&&o!==Nt&&(u.push(t.assignTexture(c,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(c.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Nt){let l=r.emissiveFactor;c.emissive=new ge().setRGB(l[0],l[1],l[2],Kt)}return r.emissiveTexture!==void 0&&o!==Nt&&u.push(t.assignTexture(c,"emissiveMap",r.emissiveTexture,vt)),Promise.all(u).then(function(){let l=new o(c);return r.name&&(l.name=r.name),qn(l,r),t.associations.set(l,{materials:e}),r.extensions&&Ji(i,l,r),l})}createUniqueName(e){let t=lt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(c){return n[ze.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,t).then(function(h){return Cd(h,c,t)})}let o=[];for(let c=0,h=e.length;c<h;c++){let u=e[c],a=Q_(u),l=i[a];if(l)o.push(l.promise);else{let d;u.extensions&&u.extensions[ze.KHR_DRACO_MESH_COMPRESSION]?d=r(u):d=Cd(new gt,u,t),u.mode===vn.TRIANGLE_STRIP?d=d.then(f=>Ec(f,Pr)):u.mode===vn.TRIANGLE_FAN&&(d=d.then(f=>Ec(f,ks))),i[a]={primitive:u,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,c=[];for(let h=0,u=o.length;h<u;h++){let a=o[h].material===void 0?j_(this.cache):this.getDependency("material",o[h].material);c.push(a)}return c.push(t.loadGeometries(o)),Promise.all(c).then(async function(h){let u=h.slice(0,h.length-1),a=h[h.length-1],l=[];for(let f=0,p=a.length;f<p;f++){let _=a[f],m=o[f],g,S=u[f];if(m.mode===vn.TRIANGLES||m.mode===vn.TRIANGLE_STRIP||m.mode===vn.TRIANGLE_FAN||m.mode===void 0){let E=r.isSkinnedMesh===!0,y=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");E&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=E&&y?new cr(_,S):new pe(_,S),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===vn.LINES)g=new zi(_,S);else if(m.mode===vn.LINE_STRIP)g=new Hi(_,S);else if(m.mode===vn.LINE_LOOP)g=new dr(_,S);else if(m.mode===vn.POINTS)g=new ii(_,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&J_(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),qn(g,r),m.extensions&&Ji(i,g,m),t.assignFinalMaterial(g),l.push(g)}for(let f=0,p=l.length;f<p;f++)t.associations.set(l[f],{meshes:e,primitives:f});if(l.length===1)return r.extensions&&Ji(i,l[0],r),l[0];let d=new nt;r.extensions&&Ji(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=l.length;f<p;f++)d.add(l[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Rt(Vt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new wi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),qn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,c=[],h=[];for(let u=0,a=o.length;u<a;u++){let l=o[u];if(l){c.push(l);let d=new Ne;r!==null&&d.fromArray(r.array,u*16),h.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[u])}return new hr(c,h)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],c=[],h=[],u=[],a=[];for(let l=0,d=i.channels.length;l<d;l++){let f=i.channels[l],p=i.samplers[f.sampler],_=f.target,m=_.node,g=i.parameters!==void 0?i.parameters[p.input]:p.input,S=i.parameters!==void 0?i.parameters[p.output]:p.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),c.push(this.getDependency("accessor",g)),h.push(this.getDependency("accessor",S)),u.push(p),a.push(_))}return Promise.all([Promise.all(o),Promise.all(c),Promise.all(h),Promise.all(u),Promise.all(a)]).then(function(l){let d=l[0],f=l[1],p=l[2],_=l[3],m=l[4],g=[];for(let E=0,y=d.length;E<y;E++){let b=d[E],T=f[E],A=p[E],v=_[E],w=m[E];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let C=n._createAnimationTracks(b,T,A,v,w);if(C)for(let N=0;N<C.length;N++)g.push(C[N])}let S=new gr(r,void 0,g);return qn(S,i),S})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(c){if(c.isMesh)for(let h=0,u=i.weights.length;h<u;h++)c.morphTargetInfluences[h]=i.weights[h]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],c=i.children||[];for(let u=0,a=c.length;u<a;u++)o.push(n.getDependency("node",c[u]));let h=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),h]).then(function(u){let a=u[0],l=u[1],d=u[2];d!==null&&a.traverse(function(f){f.isSkinnedMesh&&f.bind(d,tv)});for(let f=0,p=l.length;f<p;f++)a.add(l[f]);if(a.userData.pivot!==void 0&&l.length>0){let f=a.userData.pivot,p=l[0];a.pivot=new R().fromArray(f),a.position.x-=f[0],a.position.y-=f[1],a.position.z-=f[2],p.position.set(0,0,0),delete a.userData.pivot}return a})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",c=[],h=i._invokeOne(function(u){return u.createNodeMesh&&u.createNodeMesh(e)});return h&&c.push(h),r.camera!==void 0&&c.push(i.getDependency("camera",r.camera).then(function(u){return i._getNodeRef(i.cameraCache,r.camera,u)})),i._invokeAll(function(u){return u.createNodeAttachment&&u.createNodeAttachment(e)}).forEach(function(u){c.push(u)}),this.nodeCache[e]=Promise.all(c).then(function(u){let a;if(r.isBone===!0?a=new ws:u.length>1?a=new nt:u.length===1?a=u[0]:a=new xt,a!==u[0])for(let l=0,d=u.length;l<d;l++)a.add(u[l]);if(r.name&&(a.userData.name=r.name,a.name=o),qn(a,r),r.extensions&&Ji(n,a,r),r.matrix!==void 0){let l=new Ne;l.fromArray(r.matrix),a.applyMatrix4(l)}else r.translation!==void 0&&a.position.fromArray(r.translation),r.rotation!==void 0&&a.quaternion.fromArray(r.rotation),r.scale!==void 0&&a.scale.fromArray(r.scale);if(!i.associations.has(a))i.associations.set(a,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let l=i.associations.get(a);i.associations.set(a,{...l})}return i.associations.get(a).nodes=e,a}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new nt;n.name&&(r.name=i.createUniqueName(n.name)),qn(r,n),n.extensions&&Ji(t,r,n);let o=n.nodes||[],c=[];for(let h=0,u=o.length;h<u;h++)c.push(i.getDependency("node",o[h]));return Promise.all(c).then(function(h){for(let a=0,l=h.length;a<l;a++){let d=h[a];d.parent!==null?r.add(Ed(d)):r.add(d)}let u=a=>{let l=new Map;for(let[d,f]of i.associations)(d instanceof tn||d instanceof Ut)&&l.set(d,f);return a.traverse(d=>{let f=i.associations.get(d);f!=null&&l.set(d,f)}),l};return i.associations=u(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],c=e.name?e.name:e.uuid,h=[];function u(f){f.morphTargetInfluences&&h.push(f.name?f.name:f.uuid)}Ci[r.path]===Ci.weights?(u(e),e.isGroup&&e.children.forEach(u)):h.push(c);let a;switch(Ci[r.path]){case Ci.weights:a=ai;break;case Ci.rotation:a=oi;break;case Ci.translation:case Ci.scale:a=Ei;break;default:n.itemSize===1?a=ai:a=Ei;break}let l=i.interpolation!==void 0?K_[i.interpolation]:ki,d=this._getArrayFromAccessor(n);for(let f=0,p=h.length;f<p;f++){let _=new a(h[f]+"."+Ci[r.path],t.array,d,l);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Jc(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof oi?jc:Wo;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function nv(s,e,t){let n=e.attributes,i=new hn;if(n.POSITION!==void 0){let c=t.json.accessors[n.POSITION],h=c.min,u=c.max;if(h!==void 0&&u!==void 0){if(i.set(new R(h[0],h[1],h[2]),new R(u[0],u[1],u[2])),c.normalized){let a=Jc(Ws[c.componentType]);i.min.multiplyScalar(a),i.max.multiplyScalar(a)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let c=new R,h=new R;for(let u=0,a=r.length;u<a;u++){let l=r[u];if(l.POSITION!==void 0){let d=t.json.accessors[l.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(h.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),h.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),h.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let _=Jc(Ws[d.componentType]);h.multiplyScalar(_)}c.max(h)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(c)}s.boundingBox=i;let o=new en;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Cd(s,e,t){let n=e.attributes,i=[];function r(o,c){return t.getDependency("accessor",o).then(function(h){s.setAttribute(c,h)})}for(let o in n){let c=Zc[o]||o.toLowerCase();c in s.attributes||i.push(r(n[o],c))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(c){s.setIndex(c)});i.push(o)}return Be.workingColorSpace!==Kt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Be.workingColorSpace}" not supported.`),qn(s,e),nv(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Z_(s,e.targets,t):s})}var eh="http://www.w3.org/2000/svg",Xo=class{layer;svg;entries=new Map;lastDebugRects=[];needsMeasure=!0;lastViewportW=0;onPointerDownCb;constructor(e,t){this.onPointerDownCb=t,this.layer=document.createElement("div"),this.layer.className="plaque-layer",this.layer.style.display="none",this.svg=document.createElementNS(eh,"svg"),this.svg.setAttribute("class","plaque-svg"),this.layer.appendChild(this.svg),e.appendChild(this.layer)}invalidateMetrics(){this.needsMeasure=!0}getOrCreateEntry(e){let t=this.entries.get(e.id);if(!t){let n=document.createElement("div");n.className="ingredient-plaque",n.dataset.plaqueId=e.id,n.setAttribute("role","button"),n.setAttribute("aria-label",e.text),n.addEventListener("pointerdown",h=>{this.onPointerDownCb&&this.onPointerDownCb(e.id,h)});let i=document.createElement("span");i.className="plaque-swatch",i.style.background=e.swatch;let r=document.createElement("span");r.className="plaque-text",r.textContent=e.text,n.append(i,r),this.layer.appendChild(n);let o=document.createElementNS(eh,"line");o.setAttribute("class","plaque-line"),this.svg.appendChild(o);let c=document.createElementNS(eh,"circle");c.setAttribute("class","plaque-anchor-dot"),c.setAttribute("r","3"),this.svg.appendChild(c),t={el:n,swatchEl:i,textEl:r,lineEl:o,dotEl:c,lastText:e.text,lastSwatch:e.swatch,w:0,h:0},this.entries.set(e.id,t),this.needsMeasure=!0}return t.lastText!==e.text&&(t.textEl.textContent=e.text,t.el.setAttribute("aria-label",e.text),t.lastText=e.text,this.needsMeasure=!0),t.lastSwatch!==e.swatch&&(t.swatchEl.style.background=e.swatch,t.lastSwatch=e.swatch),t}update(e,t,n,i){if(!e||i.length===0||t<=0||n<=0){this.layer.style.display="none",this.lastDebugRects=[];return}this.layer.style.display==="none"&&(this.layer.style.display="block",this.needsMeasure=!0),Math.abs(t-this.lastViewportW)>2&&(this.lastViewportW=t,this.needsMeasure=!0);let r=new Set,o=[];for(let S of i){r.add(S.id);let E=this.getOrCreateEntry(S);E.el.style.display="inline-flex",E.lineEl.style.display="",E.dotEl.style.display="",E.el.classList.toggle("active",S.active),E.el.classList.toggle("selected",!!S.selected),E.el.classList.toggle("hovered",!S.active&&!S.selected&&S.hovered),E.lineEl.classList.toggle("active",S.active||!!S.selected),E.lineEl.classList.toggle("hovered",!S.active&&S.hovered),E.dotEl.classList.toggle("active",S.active||!!S.selected),E.dotEl.setAttribute("r",S.active||S.selected?"4":"2.8"),o.push({item:S,entry:E,x:0,y:0,w:E.w,h:E.h})}for(let[S,E]of this.entries)r.has(S)||(E.el.style.display="none",E.lineEl.style.display="none",E.dotEl.style.display="none");if(this.needsMeasure){for(let S of o){let E=Math.ceil(S.entry.el.offsetWidth),y=Math.ceil(S.entry.el.offsetHeight);E>0&&y>0&&(S.entry.w=E,S.entry.h=y,S.w=E,S.h=y)}this.needsMeasure=!1}let c=t<760,h=c?14:12,u=c?14:12,a=Math.min(c?255:215,n*.3),l=14,d=Math.max(h+40,t-u),f=Math.max(a+40,n-l);for(let S of o){let{item:E,w:y,h:b}=S,T=c?b+8:b+10,A=(E.staggerRow??0)*T,v=c?E.preferDir==="down"?34:24:26;S.x=E.anchorX-y*.5,E.preferDir==="up"?S.y=E.anchorY-v-b-A:S.y=E.anchorY+v+A,S.x=Math.max(h,Math.min(d-y,S.x)),S.y=Math.max(a,Math.min(f-b,S.y))}let p=c?5:7,_=c?5:6,m=28;for(let S=0;S<m;S++){let E=!1;for(let y=0;y<o.length;y++){let b=o[y];for(let T=y+1;T<o.length;T++){let A=o[T],v=Math.min(b.x+b.w+p,A.x+A.w+p)-Math.max(b.x,A.x),w=Math.min(b.y+b.h+_,A.y+A.h+_)-Math.max(b.y,A.y);if(v>0&&w>0){E=!0;let C=b.x+b.w*.5,N=A.x+A.w*.5,F=b.y+b.h*.5,B=A.y+A.h*.5;if(c?w*1.35<=v:w<=v){let O=w*.52+.5;F<=B?(b.y-=O,A.y+=O):(b.y+=O,A.y-=O)}else{let O=v*.52+.5;C<=N?(b.x-=O,A.x+=O):(b.x+=O,A.x-=O)}}}}for(let y of o)y.x=Math.max(h,Math.min(d-y.w,y.x)),y.y=Math.max(a,Math.min(f-y.h,y.y));if(!E)break}let g=c?13.5:15.5;this.lastDebugRects=[];for(let S of o){let E=Math.round(S.x),y=Math.round(S.y);S.entry.el.style.transform=`translate3d(${E}px, ${y}px, 0)`;let b=E+S.w*.5,T=y+S.h*.5,A=S.item.anchorX,v=S.item.anchorY,w=Math.max(E+8,Math.min(E+S.w-8,A)),C=v<T?y:y+S.h;S.entry.lineEl.setAttribute("x1",String(Math.round(w))),S.entry.lineEl.setAttribute("y1",String(Math.round(C))),S.entry.lineEl.setAttribute("x2",String(Math.round(A))),S.entry.lineEl.setAttribute("y2",String(Math.round(v))),S.entry.dotEl.setAttribute("cx",String(Math.round(A))),S.entry.dotEl.setAttribute("cy",String(Math.round(v))),this.lastDebugRects.push({id:S.item.id,text:S.item.text,active:S.item.active,fontSize:g,rect:{x:E,y,w:S.w,h:S.h},anchor:{x:Math.round(A),y:Math.round(v)}})}}getDebugRects(){return this.lastDebugRects}dispose(){this.layer.remove()}};var qo=class{renderer;scene;camera;canvas;loader=new Go;texLoader=new Vi;cb;hemiLight;moonDirLight;pendantLights=[];lanternLight=null;rainLines;rainPositions;bokehPoints;bokehBaseY;sparkles;sparkleVel=[];sparkleLife=0;patronTemplates={};seats=[];queueVisuals=[];boothPatrons=[];assistantRig=null;assistantAnimTimer=0;assistantTargetX=-1.66;activeOrderUid=null;activeSeatIndex=1;entrancePos=new R(2.85,.8,-.92);serveTargetLayer;serveTargetBtn;serveTargetTextEl;serveTargetOrderUid=null;serveTargetRect=null;interactiveHits=[];bottles={};bottleTemplate=null;iceBucketObj=null;iceBucketGlowMats=[];iceScoopObj=null;scoopIceMesh;fallingIceMesh;fallingIceAnim=0;fallingIceTarget=new R;scoopTapAnim=0;shakerGroup=new nt;shakerTinObj=null;shakerLidObj=null;shakerLidHitMesh=null;shakerLiquidMesh;shakerLiquidMat;shakerIceCubes=[];shakerSelected=!1;shakerLidClosed=!0;strainerSelected=!1;strainerObj=null;barspoonObj=null;barspoonInGlass=!1;muddlerObj=null;garnishTrayObj=null;garnishStations={};dragGarnishGhost;iceBucketHome=new R(-1.34,1.085,.34);iceScoopHome=new R(-1.32,1.24,.36);shakerHome=new R(-.02,1.085,.28);shakerLidOpenPos=new R(-.18,1.085,.42);strainerHome=new R(-.02,1.09,.48);prepPos=new R(.26,1.085,.28);barspoonHome=new R(.5,1.095,.3);muddlerHome=new R(.72,1.085,.32);garnishBoardHome=new R(1.11,1.085,.21);plaqueOverlay;plaquesVisible=!1;activePromptKey=null;hoveredKey=null;decorObjs={};windowSeatObj=null;windowSeatUnlocked=!1;assistantUnlocked=!1;vinylPlatter=null;glassGroup=new nt;glassHitMesh;glassMeshes={};currentGlassType="highball";liquidMesh;liquidMat;topLayerMesh;topLayerMat;stirSwirlMesh;stirSwirlMat;targetLineRing;targetLineMat;iceGroup=new nt;iceCubes=[];muddleGroup=new nt;fizzPoints;fizzBaseY;garnishGroup=new nt;garnishMeshes={};pourStreamMesh;pourStreamMat;highlightRing;highlightMat;highlightTargetPos=new R(.26,1.092,.28);elapsed=0;currentMixMethod="build";currentStep="ingredients";currentRecipeId=null;currentLang="zh";isTitleScreen=!0;selectedBottleId=null;isPouring=!1;pouringBottleId=null;cupTapPourActive=!1;strainTapPourActive=!1;isStraining=!1;targetFill=0;visualFill=0;targetTopFill=0;visualTopFill=0;shakerTargetFill=0;shakerVisualFill=0;shakerIceCount=0;stirSwirlAngle=0;stirSwirlVel=0;glassSelectedForServe=!1;serveSlideProgress=0;isServingSlide=!1;serveTargetPos=new R(0,1.085,-.32);raycaster=new br;pointerNdc=new Ue;dragPlane=new $t(new R(0,1,0),-1.25);dragWorldPt=new R;activePointerId=null;pointerCaptureEl=null;drag={kind:"none"};boundResize;boundContextLost;boundPointerDown;boundPointerMove;boundPointerUp;boundWindowBlur;constructor(e,t){this.canvas=e,this.cb=t,this.renderer=new Uo({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.outputColorSpace=vt,this.renderer.toneMapping=Mr,this.renderer.toneMappingExposure=1.14,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=qi,this.scene=new ar,this.scene.background=new ge("#0c1424"),this.scene.fog=new rr("#0d1629",.068),this.camera=new Rt(44,16/9,.1,30),this.plaqueOverlay=new Xo(e.parentElement??document.body,(i,r)=>this.handlePlaquePointerDown(i,r)),this.serveTargetLayer=document.createElement("div"),this.serveTargetLayer.className="serve-target-layer",this.serveTargetBtn=document.createElement("button"),this.serveTargetBtn.type="button",this.serveTargetBtn.className="coaster-serve-target",this.serveTargetBtn.dataset.action="serve-coaster",this.serveTargetBtn.dataset.testid="coaster-serve-target",this.serveTargetBtn.style.display="none";let n=document.createElement("span");n.className="coaster-serve-badge",n.setAttribute("aria-hidden","true"),this.serveTargetTextEl=document.createElement("span"),this.serveTargetTextEl.className="coaster-serve-text",this.serveTargetBtn.append(n,this.serveTargetTextEl),this.serveTargetBtn.addEventListener("pointerdown",i=>{i.stopPropagation()}),this.serveTargetBtn.addEventListener("click",i=>{i.preventDefault(),i.stopPropagation(),this.serveTargetOrderUid&&(this.glassSelectedForServe=!1,this.cb.onServeOrder(this.serveTargetOrderUid))}),this.serveTargetLayer.appendChild(this.serveTargetBtn),(e.parentElement??document.body).appendChild(this.serveTargetLayer),this.dragGarnishGhost=new pe(new nn(.032,12,10),new $e({color:"#4cc76c",emissive:"#225522",roughness:.4})),this.dragGarnishGhost.visible=!1,this.scene.add(this.dragGarnishGhost),this.setupLights(),this.setupBackdropAndFloor(),this.setupSeatCoasters(),this.setupRainAndBokeh(),this.setupHeroGlassAssembly(),this.setupHighlightRing(),this.setupSparkles(),this.boundResize=()=>this.resize(),this.boundContextLost=i=>i.preventDefault(),this.boundPointerDown=i=>this.handlePointerDown(i),this.boundPointerMove=i=>this.handlePointerMove(i),this.boundPointerUp=i=>this.handlePointerUp(i),this.boundWindowBlur=()=>this.forceReleasePointer(),window.addEventListener("resize",this.boundResize),e.addEventListener("webglcontextlost",this.boundContextLost),e.addEventListener("pointerdown",this.boundPointerDown),window.addEventListener("pointermove",this.boundPointerMove),window.addEventListener("pointerup",this.boundPointerUp),window.addEventListener("pointercancel",this.boundPointerUp),window.addEventListener("blur",this.boundWindowBlur),this.resize()}createHitMesh(e,t,n,i){let r=new Nt({visible:!1}),o=new pe(e,r);return i&&o.position.copy(i),o.userData=t,n.add(o),this.interactiveHits.push(o),o}setLanguage(e){this.currentLang!==e&&(this.currentLang=e,this.plaqueOverlay.invalidateMetrics())}setPlaquesVisible(e){this.plaquesVisible=e,e||(this.plaqueOverlay.update(!1,0,0,[]),this.hideServeCoasterTarget())}getPlaqueRects(){return this.plaqueOverlay.getDebugRects()}setSelectedBottle(e){this.selectedBottleId=e}async loadAssets(){let[e,t,n,i,r]=await Promise.all([this.loader.loadAsync("bar_environment.glb"),this.loader.loadAsync("bar_tools.glb"),loadBarAsset(this.loader,"patrons.glb"),this.loader.loadAsync("decorations.glb"),loadBarAsset(this.texLoader,"walnut_wood.png")]);r.colorSpace=vt,r.wrapS=ln,r.wrapT=ln,r.repeat.set(2.6,1),e.scene.traverse(b=>{if(b instanceof pe&&(b.castShadow=!0,b.receiveShadow=!0,b.name.includes("Pendant")&&(b.position.y-=.22),b.name.includes("CounterTop"))){let T=b.material.clone();T.map=r,T.color.set("#b98c68"),T.roughness=.28,T.metalness=.06,b.material=T}}),this.scene.add(e.scene);let o=t.scene;o.traverse(b=>{b instanceof pe&&(b.castShadow=!0,b.receiveShadow=!0)});let c=b=>{let T=o.getObjectByName(b);return T?T.clone(!0):null};this.iceBucketObj=c("ToolIceBucket"),this.iceBucketObj&&(this.iceBucketObj.position.copy(this.iceBucketHome),this.iceBucketObj.scale.setScalar(1.08),this.iceBucketGlowMats=[],this.iceBucketObj.traverse(b=>{b instanceof pe&&b.material instanceof $e&&(b.material=b.material.clone(),(b.name.includes("BucketIce")||b.name.includes("IceBucketShell"))&&this.iceBucketGlowMats.push(b.material))}),this.scene.add(this.iceBucketObj),this.createHitMesh(new rt(.16,.16,.32,12),{toolKind:"ice_scoop"},this.iceBucketObj,new R(0,.13,0))),this.iceScoopObj=c("ToolIceScoop"),this.iceScoopObj&&(this.iceScoopObj.position.copy(this.iceScoopHome),this.iceScoopObj.rotation.set(.3,.4,.2),this.iceScoopObj.scale.setScalar(1.15),this.scoopIceMesh=new pe(new jt(.038,.038,.038),new at({color:"#e6f7ff",emissive:"#a6dfff",emissiveIntensity:.2,roughness:.1,transparent:!0,opacity:.88})),this.scoopIceMesh.position.set(0,.035,.02),this.scoopIceMesh.visible=!1,this.iceScoopObj.add(this.scoopIceMesh),this.scene.add(this.iceScoopObj)),this.fallingIceMesh=new pe(new jt(.044,.044,.044),new at({color:"#e8f8ff",emissive:"#bde8ff",emissiveIntensity:.22,roughness:.1,transparent:!0,opacity:.9})),this.fallingIceMesh.visible=!1,this.scene.add(this.fallingIceMesh),this.shakerGroup.position.copy(this.shakerHome),this.scene.add(this.shakerGroup),this.shakerTinObj=c("ToolShakerTin")??c("ToolShaker"),this.shakerTinObj&&(this.shakerTinObj.scale.setScalar(1.06),this.shakerGroup.add(this.shakerTinObj),this.createHitMesh(new rt(.115,.115,.34,12),{toolKind:"shaker"},this.shakerGroup,new R(0,.16,0)));let h=new rt(.062,.048,.16,20);h.translate(0,.08,0),this.shakerLiquidMat=new at({color:"#f5c96b",emissive:"#f5c96b",emissiveIntensity:.22,roughness:.15,transparent:!0,opacity:.92}),this.shakerLiquidMesh=new pe(h,this.shakerLiquidMat),this.shakerLiquidMesh.position.y=.028,this.shakerLiquidMesh.scale.set(1,.01,1),this.shakerLiquidMesh.visible=!1,this.shakerGroup.add(this.shakerLiquidMesh);let u=new at({color:"#e6f7ff",emissive:"#bde8ff",emissiveIntensity:.18,roughness:.1,transparent:!0,opacity:.88}),a=[new R(-.015,.14,.012),new R(.018,.16,-.01),new R(-.004,.175,-.012)];for(let b of a){let T=new pe(new jt(.036,.036,.036),u);T.position.copy(b),T.rotation.set(.3,.5,.2),T.visible=!1,this.shakerGroup.add(T),this.shakerIceCubes.push(T)}this.shakerLidObj=c("ToolShakerLid"),this.shakerLidObj&&(this.shakerLidObj.scale.setScalar(1.06),this.shakerLidObj.position.set(this.shakerHome.x,this.shakerHome.y+.19*1.06,this.shakerHome.z),this.scene.add(this.shakerLidObj),this.shakerLidHitMesh=this.createHitMesh(new rt(.105,.105,.18,12),{toolKind:"shaker_lid"},this.shakerLidObj,new R(0,.06,0))),this.strainerObj=c("ToolStrainer"),this.strainerObj&&(this.strainerObj.position.copy(this.strainerHome),this.strainerObj.scale.setScalar(1.18),this.scene.add(this.strainerObj),this.createHitMesh(new rt(.1,.1,.14,12),{toolKind:"strainer"},this.strainerObj,new R(0,.04,0))),this.barspoonObj=c("ToolBarspoon"),this.barspoonObj&&(this.barspoonObj.position.copy(this.barspoonHome),this.barspoonObj.rotation.set(.08,0,-.14),this.barspoonObj.scale.setScalar(1.12),this.scene.add(this.barspoonObj),this.createHitMesh(new rt(.095,.095,.36,10),{toolKind:"barspoon"},this.barspoonObj,new R(0,.16,0))),this.muddlerObj=c("ToolMuddler"),this.muddlerObj&&(this.muddlerObj.position.copy(this.muddlerHome),this.muddlerObj.scale.setScalar(1.15),this.scene.add(this.muddlerObj),this.createHitMesh(new rt(.095,.095,.32,12),{toolKind:"muddler"},this.muddlerObj,new R(0,.14,0))),this.garnishTrayObj=c("ToolGarnishTray"),this.setupGarnishStations(this.garnishTrayObj),this.bottleTemplate=c("ToolBottleTemplate"),this.setupCounterBottles();let l=new at({color:new ge("#eef7ff"),roughness:.06,metalness:.05,transparent:!0,opacity:.34,reflectivity:.92,clearcoat:1,clearcoatRoughness:.05,depthWrite:!1,side:Ot}),d=[["highball","GlassHighball",1.28],["coupe","GlassCoupe",1.24],["rocks","GlassRocks",1.28]];for(let[b,T,A]of d){let v=c(T);v&&(v.scale.setScalar(A),v.traverse(w=>{w instanceof pe&&(w.material=l,w.castShadow=!1,w.renderOrder=3)}),v.visible=b==="highball",this.glassGroup.add(v),this.glassMeshes[b]=v)}let f=[["may","Patron_May"],["ken","Patron_Ken"],["siulan","Patron_SiuLan"],["wing","Patron_Wing"],["mina","Patron_Mina"],["assistant","Patron_Assistant"]];for(let[b,T]of f){let A=n.scene.getObjectByName(T);A&&(A.position.set(0,0,0),this.patronTemplates[b]=A)}let p=this.patronTemplates.assistant;if(p){let b=p.clone(!0);b.position.set(-1.66,.72,.38),b.scale.setScalar(.96),b.rotation.y=Math.PI-.35,b.visible=!1,b.traverse(T=>{T instanceof pe&&(T.castShadow=!0,T.receiveShadow=!0)}),this.scene.add(b),this.assistantRig={root:b,head:b.getObjectByName(`${p.name}_Head`)??null,eyeL:b.getObjectByName(`${p.name}_EyeL`)??null,eyeR:b.getObjectByName(`${p.name}_EyeR`)??null,mouth:b.getObjectByName(`${p.name}_Mouth`)??null,baseY:.72}}let _=[{pid:"wing",pos:new R(-2.22,.56,-2.06),rotY:.35},{pid:"mina",pos:new R(2.22,.56,-2.06),rotY:-.35}];for(let b of _){let T=this.spawnPatronRig(b.pid,b.pos,.96);T&&(T.root.rotation.y=b.rotY,this.boothPatrons.push(T))}let m=i.scene,g=m.getObjectByName("Decor_Lantern")?.clone(!0);g&&(g.position.set(1.52,2.28,-1.95),g.scale.setScalar(1.15),g.visible=!1,this.scene.add(g),this.decorObjs.lantern=g,this.lanternLight=new wn("#ffbb66",0,4.5,1.8),this.lanternLight.position.set(1.52,2.15,-1.85),this.scene.add(this.lanternLight));let S=m.getObjectByName("Decor_Turntable")?.clone(!0);S&&(S.position.set(-1.78,1.085,-.18),S.rotation.y=.25,S.scale.setScalar(1.06),S.visible=!1,this.scene.add(S),this.decorObjs.turntable=S,this.vinylPlatter=S.getObjectByName("TurntableVinyl")??null);let E=m.getObjectByName("Decor_Bonsai")?.clone(!0);E&&(E.position.set(1.94,1.085,-.02),E.rotation.y=-.35,E.scale.setScalar(1.08),E.visible=!1,this.scene.add(E),this.decorObjs.bonsai=E);let y=m.getObjectByName("Decor_WindowSeat")?.clone(!0);y&&(y.position.set(1.56,0,-1.24),y.rotation.y=-.24,y.visible=!1,y.traverse(b=>{b instanceof pe&&(b.castShadow=!0,b.receiveShadow=!0)}),this.scene.add(y),this.windowSeatObj=y)}setupCounterBottles(){let e=new pe(new jt(.86,.105,.15),new $e({color:"#3b1f13",roughness:.42}));e.position.set(-.6,1.137,-.02),e.receiveShadow=!0,e.castShadow=!0,this.scene.add(e);let t=new pe(new jt(.87,.012,.012),new $e({color:"#d8ab4c",roughness:.28,metalness:.85}));t.position.set(-.6,1.186,.056),this.scene.add(t);let n=[{id:"soda",x:-1.04,y:1.085,z:.24,row:"front",colIdx:0},{id:"citrus",x:-.82,y:1.085,z:.24,row:"front",colIdx:1},{id:"osmanthus",x:-.6,y:1.085,z:.24,row:"front",colIdx:2},{id:"ginger",x:-.38,y:1.085,z:.24,row:"front",colIdx:3},{id:"gin",x:-.93,y:1.19,z:-.02,row:"back",colIdx:0},{id:"oolong",x:-.71,y:1.19,z:-.02,row:"back",colIdx:1},{id:"plum_wine",x:-.49,y:1.19,z:-.02,row:"back",colIdx:2},{id:"tonic",x:-.27,y:1.19,z:-.02,row:"back",colIdx:3}];for(let i of n){let r=new nt,o=new R(i.x,i.y,i.z);r.position.copy(o);let c=null;if(this.bottleTemplate){let l=this.bottleTemplate.clone(!0);l.scale.setScalar(1.02);let d=new ge(_n[i.id]);l.traverse(f=>{f instanceof pe&&f.name.includes("BottleBody")&&(c=new at({color:d,emissive:d,emissiveIntensity:.14,roughness:.16,metalness:.04,transparent:!0,opacity:.92,clearcoat:.9}),f.material=c)}),r.add(l)}let h=new pe(new rt(.039,.039,.022,20),new $e({color:"#d8ab4c",roughness:.28,metalness:.82}));h.position.set(0,.095,0),r.add(h);let u=new nt;u.position.copy(o),this.scene.add(u);let a=this.createHitMesh(new rt(.095,.095,.32,12),{toolKind:"bottle",ingredientId:i.id},u,new R(0,.15,0));this.scene.add(r),this.bottles[i.id]={id:i.id,group:r,homePos:o,bodyMat:c,row:i.row,colIdx:i.colIdx,hitMesh:a}}}setupGarnishStations(e){let t=this.garnishBoardHome,n=new pe(new jt(.52,.022,.38),new $e({color:"#3b1f13",roughness:.44}));n.position.set(t.x,t.y+.011,t.z),n.receiveShadow=!0,n.castShadow=!0,this.scene.add(n);let i=new pe(new jt(.535,.008,.395),new $e({color:"#cfa144",roughness:.3,metalness:.85}));i.position.set(t.x,t.y+.005,t.z),this.scene.add(i);let r=new $e({color:"#d4a64a",metalness:.82,roughness:.28}),o=new R(.96,t.y+.024,.08),c=new nt;c.position.copy(o);let h=[];c.add(new pe(new rt(.052,.042,.012,18),r));let u=new $e({color:"#f58b1f",emissive:"#ff9d2e",emissiveIntensity:.08,roughness:.45}),a=new $e({color:"#6ec438",emissive:"#6ec438",emissiveIntensity:.05,roughness:.48});h.push(u,a);let l=new pe(new nn(.036,16,12),u);l.position.set(-.012,.036,0);let d=new pe(new nn(.028,16,12),a);d.position.set(.024,.028,.012),c.add(l,d),this.scene.add(c);let f=new R(1.24,t.y+.024,.08),p=new nt;p.position.copy(f);let _=[],m=new $e({color:"#9abfb2",roughness:.35}),g=new pe(new rt(.042,.036,.058,18),m);g.position.y=.029,p.add(g);let S=new $e({color:"#2b9e4b",emissive:"#3ad465",emissiveIntensity:.08,roughness:.5});_.push(S);for(let O=0;O<5;O++){let W=O/5*Math.PI*2,X=new pe(new nn(.022,12,8),S);X.scale.set(1.2,.42,.72),X.position.set(Math.cos(W)*.022,.068+O%2*.01,Math.sin(W)*.022),X.rotation.set(.3,W,.35),p.add(X)}this.scene.add(p);let E=new R(.98,t.y+.024,.34),y=new nt;y.position.copy(E);let b=[];y.add(new pe(new rt(.048,.038,.014,18),r));let T=new $e({color:"#7a3818",emissive:"#c86c36",emissiveIntensity:.08,roughness:.55});b.push(T);for(let O=0;O<6;O++){let W=O/6*Math.PI*2,X=new pe(new Is(.011,.034,6),T);X.rotation.z=Math.PI/2,X.rotation.y=W,X.position.set(Math.cos(W)*.016,.022,Math.sin(W)*.016),y.add(X)}this.scene.add(y);let A=new R(1.26,t.y+.024,.34),v=new nt;v.position.copy(A);let w=[],C=new pe(new rt(.038,.038,.062,18),new at({color:"#e8f4ff",transparent:!0,opacity:.45,roughness:.1}));C.position.y=.031,v.add(C);let N=new $e({color:"#c41630",emissive:"#ff3654",emissiveIntensity:.1,roughness:.18});w.push(N);let F=new pe(new nn(.022,14,10),N);F.position.set(-.008,.036,.004);let B=new pe(new nn(.02,14,10),N);B.position.set(.012,.026,-.006),v.add(F,B),this.scene.add(v);let L=[{id:"citrus_peel",group:c,pos:o.clone().add(new R(0,.04,0)),glowMats:h,row:"back",colIdx:0},{id:"mint",group:p,pos:f.clone().add(new R(0,.07,0)),glowMats:_,row:"back",colIdx:1},{id:"star_anise",group:y,pos:E.clone().add(new R(0,.03,0)),glowMats:b,row:"front",colIdx:0},{id:"cherry",group:v,pos:A.clone().add(new R(0,.04,0)),glowMats:w,row:"front",colIdx:1}];for(let O of L){let W=this.createHitMesh(new nn(.105,12,10),{toolKind:"garnish",garnishId:O.id},O.group,new R(0,.04,0));this.garnishStations[O.id]={id:O.id,mesh:O.group,worldPos:O.pos,glowMats:O.glowMats,row:O.row,colIdx:O.colIdx,hitMesh:W}}}spawnPatronRig(e,t,n=1.02){let i=this.patronTemplates[e];if(!i)return null;let r=i.clone(!0);r.position.copy(t),r.scale.setScalar(n),r.traverse(c=>{c instanceof pe&&(c.castShadow=!0,c.receiveShadow=!0)}),this.scene.add(r);let o=i.name;return{root:r,head:r.getObjectByName(`${o}_Head`)??null,eyeL:r.getObjectByName(`${o}_EyeL`)??null,eyeR:r.getObjectByName(`${o}_EyeR`)??null,mouth:r.getObjectByName(`${o}_Mouth`)??null,baseY:t.y}}setupLights(){this.hemiLight=new _r("#6f92c8","#3d2416",1.32),this.scene.add(this.hemiLight),this.moonDirLight=new Xi("#7fa8e8",1.55),this.moonDirLight.position.set(-1.2,3.6,-3.5),this.moonDirLight.castShadow=!0,this.moonDirLight.shadow.mapSize.set(1024,1024),this.moonDirLight.shadow.camera.near=.5,this.moonDirLight.shadow.camera.far=11,this.moonDirLight.shadow.camera.left=-3.8,this.moonDirLight.shadow.camera.right=3.8,this.moonDirLight.shadow.camera.top=3.5,this.moonDirLight.shadow.camera.bottom=-2.2,this.moonDirLight.shadow.bias=-.001,this.scene.add(this.moonDirLight);for(let n of[-1.35,0,1.35]){let i=new wn("#ffae52",3.4,5.5,1.55);i.position.set(n,2.24,-.02),this.scene.add(i),this.pendantLights.push(i)}for(let n of[-2.25,2.25]){let i=new wn("#ffb962",2.2,3.6,1.6);i.position.set(n,1.25,-1.72),this.scene.add(i)}let e=new wn("#ffca7a",2.4,3.8,1.6);e.position.set(3.05,2.1,-.65),this.scene.add(e);let t=new wn("#ffdca8",2,4.5,1.7);t.position.set(.15,2,1.45),this.scene.add(t)}setupBackdropAndFloor(){let e=this.texLoader.load("terrazzo_tile.png");e.colorSpace=vt,e.wrapS=ln,e.wrapT=ln,e.repeat.set(6,6);let t=new pe(new si(14,14),new $e({map:e,roughness:.72,metalness:.05}));t.rotation.x=-Math.PI/2,t.receiveShadow=!0,this.scene.add(t);let n=this.texLoader.load("city_night_window.png");n.colorSpace=vt;let i=new pe(new si(6.2,2.55),new Nt({map:n}));i.position.set(0,2.22,-2.78),this.scene.add(i);let r=new pe(new si(5.8,2.2),new at({color:"#203860",roughness:.12,metalness:.1,transparent:!0,opacity:.14}));r.position.set(0,2.2,-2.54),this.scene.add(r);let o=new rt(.11,.115,.014,24),c=new $e({color:"#472515",roughness:.45}),h=new Ti(.112,.006,10,28),u=new $e({color:"#d8ab4c",roughness:.25,metalness:.85}),a=new pe(o,c);a.position.set(this.prepPos.x,1.082,this.prepPos.z),a.receiveShadow=!0,this.scene.add(a);let l=new pe(h,u);l.position.set(this.prepPos.x,1.089,this.prepPos.z),l.rotation.x=Math.PI/2,this.scene.add(l)}setupSeatCoasters(){let e=[{seatIndex:0,cx:-.92,cz:-.32,sx:-.92,sz:-.98,enabled:!0},{seatIndex:1,cx:0,cz:-.32,sx:0,sz:-.98,enabled:!0},{seatIndex:2,cx:.92,cz:-.32,sx:.92,sz:-.98,enabled:!0},{seatIndex:3,cx:1.54,cz:-.44,sx:1.56,sz:-1.24,enabled:!1}],t=new rt(.112,.118,.014,24),n=new $e({color:"#472515",roughness:.45}),i=new Ti(.114,.006,10,28),r=new $e({color:"#d8ab4c",roughness:.25,metalness:.85});for(let o of e){let c=new R(o.cx,1.085,o.cz),h=new R(o.sx,.8,o.sz),u=new pe(t,n);u.position.set(o.cx,1.082,o.cz),u.receiveShadow=!0,u.visible=o.enabled,this.scene.add(u);let a=new pe(i,r);a.position.set(o.cx,1.089,o.cz),a.rotation.x=Math.PI/2,a.visible=o.enabled,this.scene.add(a);let l=new Nt({color:"#ffd670",transparent:!0,opacity:0,side:Ot}),d=new pe(new Gi(.125,.165,32),l);d.rotation.x=-Math.PI/2,d.position.set(o.cx,1.092,o.cz),d.visible=o.enabled,this.scene.add(d);let f=new nt;f.position.copy(c),this.scene.add(f);let p=this.createHitMesh(new rt(.25,.25,.32,12),{toolKind:"seat_coaster",seatIndex:o.seatIndex,orderUid:null},f,new R(0,.11,0)),_=new nt;_.position.copy(h),this.scene.add(_);let m=this.createHitMesh(new rt(.32,.34,1.05,12),{toolKind:"seat_patron",seatIndex:o.seatIndex,orderUid:null},_,new R(0,.5,0));this.seats.push({seatIndex:o.seatIndex,coasterPos:c,stoolPos:h,coasterMesh:u,coasterRim:a,coasterRingMat:l,coasterRing:d,hitMesh:p,patronHitMesh:m,patronRig:null,orderUid:null,patronId:null,recipeId:null,reaction:"idle",reactionTimer:0,arrivalT:1,leavingT:0,status:"empty",enabled:o.enabled})}}setupRainAndBokeh(){this.rainPositions=new Float32Array(660);for(let a=0;a<110;a++){let l=(Math.random()-.5)*5.8,d=1.1+Math.random()*2.2,f=-2.64+(Math.random()-.5)*.12,p=.12+Math.random()*.1;this.rainPositions[a*6+0]=l,this.rainPositions[a*6+1]=d,this.rainPositions[a*6+2]=f,this.rainPositions[a*6+3]=l-.025,this.rainPositions[a*6+4]=d-p,this.rainPositions[a*6+5]=f}let t=new gt;t.setAttribute("position",new mt(this.rainPositions,3));let n=new bi({color:"#a8c8f0",transparent:!0,opacity:.38});this.rainLines=new zi(t,n),this.scene.add(this.rainLines);let i=28,r=new Float32Array(i*3),o=new Float32Array(i*3);this.bokehBaseY=new Float32Array(i);let c=[new ge("#ffcf75"),new ge("#7ee8c8"),new ge("#ff9d5c")];for(let a=0;a<i;a++){r[a*3+0]=(Math.random()-.5)*5.2;let l=1.25+Math.random()*1.9;r[a*3+1]=l,this.bokehBaseY[a]=l,r[a*3+2]=-2.68;let d=c[a%c.length];o[a*3+0]=d.r,o[a*3+1]=d.g,o[a*3+2]=d.b}let h=new gt;h.setAttribute("position",new mt(r,3)),h.setAttribute("color",new mt(o,3));let u=new Fn({size:.095,vertexColors:!0,transparent:!0,opacity:.72,blending:Us,depthWrite:!1});this.bokehPoints=new ii(h,u),this.scene.add(this.bokehPoints)}setupHeroGlassAssembly(){this.glassGroup.position.copy(this.prepPos),this.scene.add(this.glassGroup),this.glassHitMesh=this.createHitMesh(new rt(.13,.13,.32,12),{toolKind:"glass"},this.glassGroup,new R(0,.14,0)),this.createHitMesh(new rt(.28,.28,.26,14),{toolKind:"stir_rim"},this.glassGroup,new R(0,.13,0));let e=new rt(.054,.046,.21,24);e.translate(0,.105,0),this.liquidMat=new at({color:new ge("#d9f2b4"),emissive:new ge("#d9f2b4"),emissiveIntensity:.22,roughness:.14,transparent:!0,opacity:.88}),this.liquidMesh=new pe(e,this.liquidMat),this.liquidMesh.position.y=.032,this.liquidMesh.scale.set(1,.001,1),this.liquidMesh.visible=!1,this.liquidMesh.renderOrder=2,this.glassGroup.add(this.liquidMesh);let t=new rt(.056,.052,.14,24);t.translate(0,.07,0),this.topLayerMat=new at({color:new ge("#b83c34"),emissive:new ge("#b83c34"),emissiveIntensity:.26,roughness:.14,transparent:!0,opacity:.9}),this.topLayerMesh=new pe(t,this.topLayerMat),this.topLayerMesh.position.y=.12,this.topLayerMesh.scale.set(1,.001,1),this.topLayerMesh.visible=!1,this.topLayerMesh.renderOrder=2,this.glassGroup.add(this.topLayerMesh),this.stirSwirlMat=new Nt({color:"#fff6d1",transparent:!0,opacity:0,side:Ot}),this.stirSwirlMesh=new pe(new Gi(.022,.052,24,1,0,Math.PI*1.4),this.stirSwirlMat),this.stirSwirlMesh.rotation.x=-Math.PI/2,this.stirSwirlMesh.position.y=.15,this.stirSwirlMesh.visible=!1,this.glassGroup.add(this.stirSwirlMesh),this.targetLineMat=new Nt({color:"#ffe082",transparent:!0,opacity:.85,side:Ot}),this.targetLineRing=new pe(new Ti(.072,.004,8,28),this.targetLineMat),this.targetLineRing.rotation.x=Math.PI/2,this.targetLineRing.position.y=.2,this.targetLineRing.visible=!1,this.glassGroup.add(this.targetLineRing);let n=new at({color:"#e6f7ff",emissive:"#bde8ff",emissiveIntensity:.16,roughness:.1,transparent:!0,opacity:.86,clearcoat:1});[new R(-.015,.072,.012),new R(.018,.112,-.01),new R(-.006,.15,-.014)].forEach((S,E)=>{let y=new pe(new jt(.04,.04,.04),n);y.position.copy(S),y.rotation.set(.35+E*.6,.5+E*.9,.25*E),y.renderOrder=2,y.visible=!1,this.iceGroup.add(y),this.iceCubes.push(y)}),this.glassGroup.add(this.iceGroup);let r=new $e({color:"#2b8f48",roughness:.6}),o=new $e({color:"#f7c844",roughness:.5});for(let S=0;S<8;S++){let E=S/8*Math.PI*2,y=new pe(new nn(.014,8,6),S%2===0?r:o);y.scale.set(1.2,.45,.9),y.position.set(Math.cos(E)*.026,.042+S%2*.008,Math.sin(E)*.026),this.muddleGroup.add(y)}this.muddleGroup.visible=!1,this.glassGroup.add(this.muddleGroup);let c=16,h=new Float32Array(c*3);this.fizzBaseY=new Float32Array(c);for(let S=0;S<c;S++){let E=Math.random()*Math.PI*2,y=Math.random()*.036;h[S*3+0]=Math.cos(E)*y;let b=.05+Math.random()*.14;h[S*3+1]=b,this.fizzBaseY[S]=b,h[S*3+2]=Math.sin(E)*y}let u=new gt;u.setAttribute("position",new mt(h,3)),this.fizzPoints=new ii(u,new Fn({color:"#ffffff",size:.012,transparent:!0,opacity:.72})),this.fizzPoints.visible=!1,this.glassGroup.add(this.fizzPoints),this.glassGroup.add(this.garnishGroup);let a=new nt,l=new $e({color:"#2b8a44",roughness:.55});for(let S=0;S<4;S++){let E=new pe(new nn(.024,10,8),l);E.scale.set(1.25,.38,.72);let y=S/4*Math.PI*2;E.position.set(Math.cos(y)*.02,.011*S,Math.sin(y)*.02),E.rotation.set(.3,y,.4),a.add(E)}a.visible=!1,this.garnishGroup.add(a),this.garnishMeshes.mint=a;let d=new nt,f=new pe(new Ti(.034,.01,10,18,Math.PI*1.45),new $e({color:"#f28b1f",roughness:.45}));f.rotation.set(.5,.4,.2),d.add(f),d.visible=!1,this.garnishGroup.add(d),this.garnishMeshes.citrus_peel=d;let p=new nt,_=new $e({color:"#6b3216",roughness:.62});for(let S=0;S<6;S++){let E=new pe(new Is(.01,.032,6),_),y=S/6*Math.PI*2;E.rotation.z=Math.PI/2,E.rotation.y=y,E.position.set(Math.cos(y)*.015,0,Math.sin(y)*.015),p.add(E)}p.visible=!1,this.garnishGroup.add(p),this.garnishMeshes.star_anise=p;let m=new nt;m.add(new pe(new nn(.022,14,10),new at({color:"#a81428",roughness:.16,clearcoat:.9})));let g=new pe(new rt(.003,.003,.1,8),new $e({color:"#e0b858",metalness:.85,roughness:.25}));g.rotation.z=-.45,g.position.set(.016,.022,0),m.add(g),m.visible=!1,this.garnishGroup.add(m),this.garnishMeshes.cherry=m,this.pourStreamMat=new at({color:"#ffe6a0",transparent:!0,opacity:.84,roughness:.1}),this.pourStreamMesh=new pe(new rt(.007,.011,.3,10),this.pourStreamMat),this.pourStreamMesh.visible=!1,this.scene.add(this.pourStreamMesh)}setupHighlightRing(){let e=new Gi(.088,.122,32);this.highlightMat=new Nt({color:"#ffcf66",transparent:!0,opacity:.78,side:Ot}),this.highlightRing=new pe(e,this.highlightMat),this.highlightRing.rotation.x=-Math.PI/2,this.highlightRing.position.copy(this.highlightTargetPos),this.scene.add(this.highlightRing)}setupSparkles(){let t=new Float32Array(72),n=new gt;n.setAttribute("position",new mt(t,3));let i=new Fn({color:"#ffe28a",size:.08,transparent:!0,opacity:0,blending:Us,depthWrite:!1});this.sparkles=new ii(n,i),this.sparkles.visible=!1,this.scene.add(this.sparkles);for(let r=0;r<24;r++)this.sparkleVel.push(new R)}triggerCelebrationSparkles(e=new R(0,1.42,-.55)){let t=this.sparkles.geometry.getAttribute("position");for(let n=0;n<this.sparkleVel.length;n++)t.setXYZ(n,e.x+(Math.random()-.5)*.2,e.y,e.z+(Math.random()-.5)*.2),this.sparkleVel[n].set((Math.random()-.5)*.9,.65+Math.random()*.8,(Math.random()-.5)*.6);t.needsUpdate=!0,this.sparkleLife=1.2,this.sparkles.visible=!0}triggerAssistantServe(e){let t=this.seats[e];t&&(this.assistantAnimTimer=1.5,this.assistantTargetX=Vt.clamp(t.coasterPos.x*.55-.6,-1.66,.9),this.triggerCelebrationSparkles(new R(t.coasterPos.x,1.38,t.coasterPos.z)))}triggerIceDropAnimation(){let e=this.currentMixMethod==="shake"&&this.currentStep==="ingredients";this.fallingIceTarget.copy(e?this.shakerHome:this.prepPos),this.fallingIceAnim=.01,this.scoopTapAnim=.55,this.fallingIceMesh.visible=!0}triggerStirSuccessFeedback(){this.stirSwirlVel=Math.max(this.stirSwirlVel,11),this.triggerCelebrationSparkles(new R(this.prepPos.x,1.38,this.prepPos.z))}triggerShakeSuccessFeedback(){this.triggerCelebrationSparkles(new R(this.shakerHome.x,1.45,this.shakerHome.z))}setShiftMood(e){let t=e%3;t===0?(this.scene.background=new ge("#0c1424"),this.moonDirLight.color.set("#7fa8e8"),this.pendantLights.forEach(n=>n.color.set("#ffae52"))):t===1?(this.scene.background=new ge("#131122"),this.moonDirLight.color.set("#a892e0"),this.pendantLights.forEach(n=>n.color.set("#ff9b42"))):(this.scene.background=new ge("#0a192e"),this.moonDirLight.color.set("#8ec9ff"),this.pendantLights.forEach(n=>n.color.set("#ffc26e")))}setDecorations(e){let t=new Set(e);for(let n of["lantern","turntable","bonsai"]){let i=this.decorObjs[n];i&&(i.visible=t.has(n))}this.lanternLight&&(this.lanternLight.intensity=t.has("lantern")?3.2:0)}setUpgrades(e){let t=new Set(e);this.windowSeatUnlocked=t.has("window_seat"),this.assistantUnlocked=t.has("assistant"),this.windowSeatObj&&(this.windowSeatObj.visible=this.windowSeatUnlocked);let n=this.seats[3];n&&(n.enabled=this.windowSeatUnlocked,n.coasterMesh.visible=this.windowSeatUnlocked,n.coasterRim.visible=this.windowSeatUnlocked,n.coasterRing.visible=this.windowSeatUnlocked,n.hitMesh.visible=this.windowSeatUnlocked,n.patronHitMesh.visible=this.windowSeatUnlocked),this.assistantRig&&(this.assistantRig.root.visible=this.assistantUnlocked)}setTitleMode(e){this.isTitleScreen=e,e&&(this.forceReleasePointer(),this.glassSelectedForServe=!1)}syncOrdersAndQueue(e,t,n,i){this.activeOrderUid=n,this.activeSeatIndex=i;let r=new Map;for(let c of e)r.set(c.seatIndex,c);for(let c of this.seats){let h=r.get(c.seatIndex)??null;if(!h){c.patronRig&&(this.scene.remove(c.patronRig.root),c.patronRig=null),c.orderUid=null,c.patronId=null,c.recipeId=null,c.status="empty",c.hitMesh.userData.orderUid=null,c.patronHitMesh.userData.orderUid=null;continue}if(c.orderUid!==h.orderUid||c.patronId!==h.patronId){c.patronRig&&this.scene.remove(c.patronRig.root);let u=h.status==="arriving"?this.entrancePos.clone():c.stoolPos.clone();c.patronRig=this.spawnPatronRig(h.patronId,u,1.04),c.orderUid=h.orderUid,c.patronId=h.patronId,c.arrivalT=h.status==="arriving"?0:1,c.leavingT=0,c.reaction="idle",c.reactionTimer=0}c.recipeId=h.recipeId,c.status=h.status,c.hitMesh.userData.orderUid=h.orderUid,c.patronHitMesh.userData.orderUid=h.orderUid}let o=new Set(t.slice(0,2).map(c=>c.orderUid));this.queueVisuals=this.queueVisuals.filter(c=>o.has(c.orderUid)?!0:(this.scene.remove(c.rig.root),!1)),t.slice(0,2).forEach((c,h)=>{let u=this.queueVisuals.find(a=>a.orderUid===c.orderUid);if(u)u.slotIndex=h;else{let a=new R(2.68+h*.36,.86,-.78-h*.34),l=this.spawnPatronRig(c.patronId,a,.98);l&&(l.root.rotation.y=-.55,this.queueVisuals.push({orderUid:c.orderUid,patronId:c.patronId,rig:l,slotIndex:h}))}})}triggerSeatReaction(e,t){let n=this.seats[e];n&&(n.reaction=t,n.reactionTimer=t==="happy"?1.8:1.1,t==="happy"&&(this.triggerCelebrationSparkles(new R(n.coasterPos.x,1.52,n.coasterPos.z-.3)),this.serveTargetPos.copy(n.coasterPos),this.isServingSlide=!0,this.serveSlideProgress=0))}resetServeSlide(){this.isServingSlide=!1,this.serveSlideProgress=0,this.glassSelectedForServe=!1,this.barspoonInGlass=!1,this.cupTapPourActive=!1,this.strainTapPourActive=!1,this.glassGroup.position.copy(this.prepPos)}syncDrinkVisuals(e,t,n,i,r){this.currentRecipeId=e,this.currentStep=n,n!=="serve"&&this.isServingSlide&&this.resetServeSlide(),this.pouringBottleId=i,this.isPouring=i!==null,this.isStraining=r,this.isPouring||(this.cupTapPourActive=!1),this.isStraining||(this.strainTapPourActive=!1);let o=e?Ft[e]:null,c=o?.glass??"highball";if(this.currentMixMethod=o?.mixMethod??"build",this.shakerSelected=t.shakerSelected,this.shakerLidClosed=this.currentMixMethod==="shake"?t.shakerLidClosed:!0,this.strainerSelected=t.strainerSelected,c!==this.currentGlassType){this.currentGlassType=c;for(let[a,l]of Object.entries(this.glassMeshes))l&&(l.visible=a===c)}if(this.glassGroup.visible=o!==null,o?.mixMethod==="layer"){let a=_n[o.ingredients[0]],l=o.topLayerColor??_n[o.ingredients[1]];this.liquidMat.color.set(a),this.liquidMat.emissive.set(a),this.topLayerMat.color.set(l),this.topLayerMat.emissive.set(l),this.pourStreamMat.color.set(i?_n[i]:a)}else if(t.ingredients.length>0){let a=new ge(_n[t.ingredients[0]]);for(let l=1;l<t.ingredients.length;l++)a.lerp(new ge(_n[t.ingredients[l]]),.5);this.liquidMat.color.copy(a),this.liquidMat.emissive.copy(a),this.shakerLiquidMat&&(this.shakerLiquidMat.color.copy(a),this.shakerLiquidMat.emissive.copy(a)),this.pourStreamMat.color.set(i?_n[i]:"#"+a.getHexString())}else o&&(this.liquidMat.color.set(o.liquidColor),this.liquidMat.emissive.set(o.liquidColor),this.shakerLiquidMat&&(this.shakerLiquidMat.color.set(o.liquidColor),this.shakerLiquidMat.emissive.set(o.liquidColor)),this.pourStreamMat.color.set(i?_n[i]:o.liquidColor));o?.mixMethod==="shake"?(this.shakerTargetFill=t.fillLevel*(1-t.strainProgress*.85),this.shakerIceCount=t.iceCount,this.targetFill=t.strainProgress,this.targetTopFill=0):(this.shakerTargetFill=0,this.shakerIceCount=0,this.targetFill=t.fillLevel,this.targetTopFill=t.topLayerFill),c==="coupe"?(this.liquidMesh.position.y=.16,this.liquidMesh.scale.x=1.24,this.liquidMesh.scale.z=1.24,this.iceGroup.visible=!1,this.garnishGroup.position.set(.03,.235,.01),this.targetLineRing.position.y=.21):c==="rocks"?(this.liquidMesh.position.y=.032,this.liquidMesh.scale.x=1.12,this.liquidMesh.scale.z=1.12,this.iceGroup.visible=t.iceCount>0,this.iceGroup.position.y=-.02,this.garnishGroup.position.set(.02,.175,.01),this.targetLineRing.position.y=.14,this.stirSwirlMesh.position.y=.11):(this.liquidMesh.position.y=.032,this.liquidMesh.scale.x=.96,this.liquidMesh.scale.z=.96,this.iceGroup.visible=t.iceCount>0,this.iceGroup.position.y=0,this.garnishGroup.position.set(.02,.26,.01),this.targetLineRing.position.y=.215,this.stirSwirlMesh.position.y=.16),this.iceCubes.forEach((a,l)=>{a.visible=l<t.iceCount}),this.shakerIceCubes.forEach((a,l)=>{a.visible=o?.mixMethod==="shake"&&!this.shakerLidClosed&&l<t.iceCount}),this.muddleGroup.visible=o?.mixMethod==="muddle"&&(t.muddleProgress>.05||t.ingredients.length>0);let h=.65+t.muddleProgress*.45;this.muddleGroup.scale.set(h,Math.max(.5,1.15-t.muddleProgress*.5),h),this.fizzPoints.visible=(o?.mixMethod==="build"||o?.id==="moonlit_fizz")&&this.targetFill>.22,this.targetLineRing.visible=n==="layer_pour"||this.isPouring&&o?.mixMethod!=="shake";for(let[a,l]of Object.entries(this.garnishMeshes))l&&(l.visible=t.garnish===a);let u=this.isPouring||this.isStraining;if(this.pourStreamMesh.visible=u,u){let a=o?.mixMethod==="shake"&&!this.isStraining?this.shakerHome:this.prepPos;this.pourStreamMesh.position.set(a.x,a.y+.34,a.z)}n!=="mix"&&(this.barspoonInGlass=!1),this.updateNextToolGlow(o,t,n)}updateNextToolGlow(e,t,n){if(!e){this.highlightRing.visible=!1,this.activePromptKey=null;return}if(n==="select_shaker"){this.activePromptKey="shaker",this.highlightTargetPos.set(this.shakerHome.x,1.095,this.shakerHome.z);return}if(n==="close_lid"){this.activePromptKey="shaker_lid",this.highlightTargetPos.set(this.shakerLidOpenPos.x,1.095,this.shakerLidOpenPos.z);return}if(n==="muddle"){if(Xt(t,e.ingredients[0]))this.activePromptKey="muddler",this.highlightTargetPos.set(this.muddlerHome.x,1.095,this.muddlerHome.z);else{let i=this.bottles[e.ingredients[0]];this.activePromptKey=`bottle:${e.ingredients[0]}`,i&&this.highlightTargetPos.set(i.homePos.x,i.homePos.y+.008,i.homePos.z)}return}if(n==="ingredients"){if(this.selectedBottleId){let i=e.mixMethod==="shake"?this.shakerHome:this.prepPos;this.activePromptKey=e.mixMethod==="shake"?"shaker":"glass",this.highlightTargetPos.set(i.x,1.095,i.z);return}if(e.needsIce&&!t.hasIce)this.activePromptKey="ice",this.highlightTargetPos.set(this.iceBucketHome.x,1.095,this.iceBucketHome.z);else{let i=e.mixMethod==="layer"?e.ingredients[0]:e.ingredients.find(o=>!Xt(t,o)),r=i?this.bottles[i]:null;this.activePromptKey=i?`bottle:${i}`:null,r&&this.highlightTargetPos.set(r.homePos.x,r.homePos.y+.008,r.homePos.z)}return}if(n==="mix"){e.mixMethod==="shake"?(this.activePromptKey="shaker",this.highlightTargetPos.set(this.shakerHome.x,1.095,this.shakerHome.z)):this.barspoonInGlass?(this.activePromptKey="glass",this.highlightTargetPos.set(this.prepPos.x,1.095,this.prepPos.z)):(this.activePromptKey="barspoon",this.highlightTargetPos.set(this.barspoonHome.x,1.095,this.barspoonHome.z));return}if(n==="strain"){t.strainerSelected?(this.activePromptKey="glass",this.highlightTargetPos.set(this.prepPos.x,1.095,this.prepPos.z)):(this.activePromptKey="strainer",this.highlightTargetPos.set(this.strainerHome.x,1.095,this.strainerHome.z));return}if(n==="layer_pour"){let i=e.ingredients[1];if(this.selectedBottleId===i)this.activePromptKey="glass",this.highlightTargetPos.set(this.prepPos.x,1.095,this.prepPos.z);else{let r=this.bottles[i];this.activePromptKey=`bottle:${i}`,r&&this.highlightTargetPos.set(r.homePos.x,r.homePos.y+.008,r.homePos.z)}return}if(n==="garnish"){let i=this.garnishStations[e.garnish];this.activePromptKey=`garnish:${e.garnish}`,i&&this.highlightTargetPos.set(i.worldPos.x,1.115,i.worldPos.z);return}if(n==="serve")if(this.activePromptKey="glass",this.glassSelectedForServe&&this.activeSeatIndex!==null){let i=this.seats[this.activeSeatIndex]?.coasterPos;i&&this.highlightTargetPos.set(i.x,1.095,i.z)}else this.highlightTargetPos.set(this.prepPos.x,1.095,this.prepPos.z)}updatePointerNdc(e,t){let n=this.canvas.getBoundingClientRect();this.pointerNdc.x=(e-n.left)/n.width*2-1,this.pointerNdc.y=-((t-n.top)/n.height)*2+1}projectToScreen(e){let t=e.clone().project(this.camera),n=this.canvas.getBoundingClientRect();return{x:n.left+(t.x*.5+.5)*n.width,y:n.top+(-t.y*.5+.5)*n.height}}getToolScreenPos(e){if(e==="ice_scoop")return this.projectToScreen(this.iceBucketHome.clone().add(new R(0,.12,0)));if(e==="shaker")return this.projectToScreen(this.shakerHome.clone().add(new R(0,.14,0)));if(e==="shaker_lid"){let t=this.shakerLidClosed?this.shakerHome.clone().add(new R(0,.24,0)):this.shakerLidOpenPos.clone().add(new R(0,.06,0));return this.projectToScreen(t)}if(e==="strainer")return this.projectToScreen(this.strainerHome.clone().add(new R(0,.04,0)));if(e==="barspoon")return this.projectToScreen(this.barspoonHome.clone().add(new R(0,.16,0)));if(e==="muddler")return this.projectToScreen(this.muddlerHome.clone().add(new R(0,.12,0)));if(e==="glass")return this.projectToScreen(this.prepPos.clone().add(new R(0,.14,0)));if(e.startsWith("bottle:")){let t=e.slice(7),n=this.bottles[t];return n?this.projectToScreen(n.homePos.clone().add(new R(0,.14,0))):null}if(e.startsWith("garnish:")){let t=e.slice(8),n=this.garnishStations[t];return n?this.projectToScreen(n.worldPos):null}return null}getSeatCoasterScreenPos(e){let t=this.seats[e];return t&&t.enabled?this.projectToScreen(t.coasterPos.clone().add(new R(0,.05,0))):null}getSeatPatronScreenPos(e){let t=this.seats[e];return t&&t.enabled?this.projectToScreen(t.stoolPos.clone().add(new R(0,.56,0))):null}getServeCoasterTargetRect(){return this.serveTargetRect}isSeatCraftable(e){return!!(e&&e.enabled&&e.orderUid!==null&&e.status!=="empty"&&e.status!=="happy_leaving"&&e.status!=="sipping_before_reorder")}forceReleasePointer(){if(this.pointerCaptureEl&&this.activePointerId!==null)try{this.pointerCaptureEl.hasPointerCapture?.(this.activePointerId)&&this.pointerCaptureEl.releasePointerCapture(this.activePointerId)}catch{}this.pointerCaptureEl=null,this.activePointerId=null;let e=this.drag;this.drag={kind:"none"},e.kind==="bottle"&&e.pouring?this.cb.onBottlePourEnd():e.kind==="cup_pour"&&!this.cupTapPourActive?this.cb.onBottlePourEnd():e.kind==="strain"&&!this.strainTapPourActive&&this.cb.onStrainEnd(),this.scoopIceMesh&&(this.scoopIceMesh.visible=!1),this.dragGarnishGhost.visible=!1,this.cb.onToolStateChange(null)}beginCapture(e,t){this.activePointerId=t,this.pointerCaptureEl=e;try{e.setPointerCapture(t)}catch{}}handlePlaquePointerDown(e,t){if(this.isTitleScreen)return;this.activePointerId!==null&&this.forceReleasePointer(),t.preventDefault(),t.stopPropagation();let n=t.currentTarget??this.canvas;if(this.beginCapture(n,t.pointerId),e==="ice"){this.startIceInteraction(t.clientX,t.clientY);return}if(e.startsWith("bottle:")){let i=e.slice(7);this.startBottleInteraction(i,t.clientX,t.clientY);return}if(e.startsWith("garnish:")){let i=e.slice(8);this.startGarnishInteraction(i,t.clientX,t.clientY);return}if(e==="shaker"){this.startShakerInteraction(t.clientX,t.clientY,t.pointerType==="touch");return}if(e==="shaker_lid"){this.cb.onCloseShakerLid(),this.forceReleasePointer();return}if(e==="strainer"){this.startStrainerInteraction();return}if(e==="barspoon"){this.startStirInteraction(t.clientX,t.clientY,t.pointerType==="touch");return}e==="muddler"&&this.startMuddleInteraction(t.clientY)}startIceInteraction(e,t){this.drag={kind:"ice_scoop",startX:e,startY:t,moved:!1},this.scoopIceMesh.visible=!0,this.cb.onToolStateChange("ice_scoop")}startBottleInteraction(e,t,n){this.selectedBottleId=e,this.cupTapPourActive=!1,this.cb.onSelectBottle(e),this.cb.onToolStateChange(`bottle:${e}`),this.drag={kind:"bottle",id:e,startX:t,startY:n,downWallMs:performance.now(),pouring:!1,movedToVessel:!1}}startShakerInteraction(e,t,n){if(this.currentStep==="select_shaker"){this.cb.onSelectShaker(),this.activePointerId=null,this.pointerCaptureEl=null;return}if(this.currentStep==="ingredients"&&this.currentMixMethod==="shake"){this.selectedBottleId?this.startVesselPourInteraction(this.selectedBottleId):(this.activePointerId=null,this.pointerCaptureEl=null);return}if(this.currentStep==="close_lid"){this.cb.onCloseShakerLid(),this.activePointerId=null,this.pointerCaptureEl=null;return}if(this.currentStep==="strain"){this.strainerSelected?this.startStrainInteraction():(this.cb.onSelectStrainer(),this.activePointerId=null,this.pointerCaptureEl=null);return}this.drag={kind:"shake",lastX:e,lastDir:0,accum:0,isTouch:n},this.cb.onToolStateChange("shaker")}startStrainerInteraction(){if(this.currentStep==="strain"&&!this.strainerSelected){this.cb.onSelectStrainer(),this.activePointerId=null,this.pointerCaptureEl=null;return}this.startStrainInteraction()}startStrainInteraction(){if(this.strainTapPourActive){this.strainTapPourActive=!1,this.cb.onStrainEnd(),this.drag={kind:"strain",downWallMs:performance.now(),wasTapTogglingOff:!0};return}this.drag={kind:"strain",downWallMs:performance.now(),wasTapTogglingOff:!1},this.cb.onToolStateChange("strainer"),this.cb.onStrainStart()}startVesselPourInteraction(e){if(this.cupTapPourActive){this.cupTapPourActive=!1,this.cb.onBottlePourEnd(),this.drag={kind:"cup_pour",id:e,downWallMs:performance.now(),wasTapTogglingOff:!0};return}this.drag={kind:"cup_pour",id:e,downWallMs:performance.now(),wasTapTogglingOff:!1},this.cb.onToolStateChange(`bottle:${e}`),this.cb.onBottlePourStart(e)}startStirInteraction(e,t,n){this.barspoonInGlass=!0;let i=this.projectToScreen(this.prepPos),r=e-i.x,o=t-i.y,c=Math.hypot(r,o)>6?Math.atan2(o,r):null;this.drag={kind:"stir",prevAngle:c,lastX:e,lastY:t,isTouch:n},this.cb.onToolStateChange("barspoon")}startMuddleInteraction(e){this.drag={kind:"muddle",lastY:e,lastDir:0,accum:0,depth:.6},this.cb.onToolStateChange("muddler"),this.cb.onMuddlePress()}startGarnishInteraction(e,t,n){this.drag={kind:"garnish",id:e,startX:t,startY:n};let i={mint:"#3db85e",citrus_peel:"#f58b22",star_anise:"#7d3a1a",cherry:"#c41832"};this.dragGarnishGhost.material.color.set(i[e]),this.dragGarnishGhost.visible=!0,this.cb.onToolStateChange(`garnish:${e}`)}handlePointerDown(e){if(this.isTitleScreen)return;this.activePointerId!==null&&this.forceReleasePointer(),e.preventDefault(),this.beginCapture(this.canvas,e.pointerId),this.updatePointerNdc(e.clientX,e.clientY),this.raycaster.setFromCamera(this.pointerNdc,this.camera);let t=this.interactiveHits.filter(h=>{if(h.userData.toolKind==="seat_coaster"||h.userData.toolKind==="seat_patron"){let u=this.seats[h.userData.seatIndex];return this.isSeatCraftable(u)}return h.userData.toolKind==="stir_rim"?this.currentStep==="mix"&&this.currentMixMethod==="stir":!0}),n=this.raycaster.intersectObjects(t,!1);if(n.length===0){if(this.currentStep==="mix"&&this.currentMixMethod==="stir"&&this.barspoonInGlass){let h=this.projectToScreen(this.prepPos);if(Math.hypot(e.clientX-h.x,e.clientY-h.y)<170){this.startStirInteraction(e.clientX,e.clientY,e.pointerType==="touch");return}}this.glassSelectedForServe=!1,this.forceReleasePointer();return}let i=new Set;this.currentStep==="serve"?(i.add("glass"),i.add("seat_coaster"),i.add("seat_patron")):this.currentStep==="select_shaker"?i.add("shaker"):this.currentStep==="close_lid"?(i.add("shaker_lid"),i.add("shaker")):this.currentStep==="mix"&&this.currentMixMethod==="stir"?(i.add("barspoon"),i.add("glass"),i.add("stir_rim")):this.currentStep==="mix"&&this.currentMixMethod==="shake"?i.add("shaker"):this.currentStep==="strain"?this.strainerSelected?(i.add("glass"),i.add("strainer"),i.add("shaker")):i.add("strainer"):this.currentStep==="muddle"?(i.add("muddler"),i.add("glass")):this.currentStep==="garnish"?i.add("garnish"):(this.currentStep==="ingredients"||this.currentStep==="layer_pour")&&this.selectedBottleId&&(this.currentMixMethod==="shake"?i.add("shaker"):i.add("glass"));let r=n.find(h=>i.has(h.object.userData.toolKind))??n[0];if(this.currentStep==="serve"&&this.activeOrderUid){let h=n.find(a=>a.object.userData.toolKind==="glass"),u=n.find(a=>(a.object.userData.toolKind==="seat_coaster"||a.object.userData.toolKind==="seat_patron")&&a.object.userData.orderUid===this.activeOrderUid);h&&(!u||h.distance<u.distance)?r=h:u&&(r=u)}let o=r.object.userData,c=o.toolKind;if(c==="seat_coaster"||c==="seat_patron"){let h=o.seatIndex,u=this.seats[h],a=o.orderUid??u?.orderUid??null;this.currentStep==="serve"&&a?(this.glassSelectedForServe=!1,this.cb.onServeOrder(a)):a?this.cb.onSelectOrder(a):this.cb.onSelectSeat(h),this.forceReleasePointer();return}if(c==="ice_scoop"){this.startIceInteraction(e.clientX,e.clientY);return}if(c==="bottle"){this.startBottleInteraction(o.ingredientId,e.clientX,e.clientY);return}if(c==="shaker_lid"){this.cb.onCloseShakerLid(),this.forceReleasePointer();return}if(c==="shaker"){this.startShakerInteraction(e.clientX,e.clientY,e.pointerType==="touch");return}if(c==="strainer"){this.startStrainerInteraction();return}if(c==="barspoon"||c==="stir_rim"||c==="glass"&&this.currentStep==="mix"&&this.currentMixMethod==="stir"){this.startStirInteraction(e.clientX,e.clientY,e.pointerType==="touch");return}if(c==="muddler"||c==="glass"&&this.currentStep==="muddle"&&!this.selectedBottleId){this.startMuddleInteraction(e.clientY);return}if(c==="garnish"){this.startGarnishInteraction(o.garnishId,e.clientX,e.clientY);return}if(c==="glass"){if(this.currentStep==="strain"&&this.strainerSelected){this.startStrainInteraction();return}if((this.currentStep==="ingredients"||this.currentStep==="muddle"||this.currentStep==="layer_pour")&&this.selectedBottleId){this.startVesselPourInteraction(this.selectedBottleId);return}this.currentStep==="serve"?(this.drag={kind:"serve_glass",startX:e.clientX,startY:e.clientY,lastX:e.clientX,lastY:e.clientY,moved:!1},this.cb.onToolStateChange("glass")):this.forceReleasePointer()}}isPointerOverTargetVessel(e,t){let n=this.currentMixMethod==="shake"&&this.currentStep==="ingredients"?this.shakerHome:this.prepPos,i=this.projectToScreen(n.clone().add(new R(0,.14,0)));return Math.hypot(e-i.x,t-i.y)<120}handlePointerMove(e){if(this.activePointerId===null||this.drag.kind==="none"){if(!this.isTitleScreen&&this.plaquesVisible&&e.pointerType!=="touch"){this.updatePointerNdc(e.clientX,e.clientY),this.raycaster.setFromCamera(this.pointerNdc,this.camera);let t=this.raycaster.intersectObjects(this.interactiveHits,!1);if(t.length>0){let n=t[0].object.userData,i=n.toolKind;i==="bottle"?this.hoveredKey=`bottle:${n.ingredientId}`:i==="ice_scoop"?this.hoveredKey="ice":i==="garnish"?this.hoveredKey=`garnish:${n.garnishId}`:this.hoveredKey=i,this.canvas.style.cursor="pointer"}else this.hoveredKey=null,this.canvas.style.cursor=""}return}if(this.activePointerId===e.pointerId){if(this.updatePointerNdc(e.clientX,e.clientY),this.raycaster.setFromCamera(this.pointerNdc,this.camera),this.raycaster.ray.intersectPlane(this.dragPlane,this.dragWorldPt),this.drag.kind==="bottle"){let t=Math.hypot(e.clientX-this.drag.startX,e.clientY-this.drag.startY);(this.isPointerOverTargetVessel(e.clientX,e.clientY)||t>26)&&(this.drag.movedToVessel=!0),!this.drag.pouring&&(this.drag.movedToVessel||performance.now()-this.drag.downWallMs>=110)&&(this.drag.pouring=!0,this.cb.onBottlePourStart(this.drag.id)),this.drag.movedToVessel&&!this.drag.pouring&&(this.drag.pouring=!0,this.cb.onBottlePourStart(this.drag.id))}else if(this.drag.kind==="ice_scoop")Math.hypot(e.clientX-this.drag.startX,e.clientY-this.drag.startY)>10&&(this.drag.moved=!0),this.iceScoopObj&&this.iceScoopObj.position.set(Vt.clamp(this.dragWorldPt.x,-1.55,1.35),1.34,Vt.clamp(this.dragWorldPt.z,-.35,.58));else if(this.drag.kind==="stir"){if(Math.hypot(e.clientX-this.drag.lastX,e.clientY-this.drag.lastY)<(this.drag.isTouch?3:4))return;this.drag.lastX=e.clientX,this.drag.lastY=e.clientY;let n=this.projectToScreen(this.prepPos),i=e.clientX-n.x,r=e.clientY-n.y;if(Math.hypot(i,r)<6)return;let c=Math.atan2(r,i);if(this.drag.prevAngle!==null){let h=c-this.drag.prevAngle;h>Math.PI&&(h-=Math.PI*2),h<-Math.PI&&(h+=Math.PI*2);let u=Math.min(Math.abs(h),1.2);if(u>.028){this.stirSwirlAngle=c,this.stirSwirlVel=Math.min(14,this.stirSwirlVel+u*5.2);let a=this.drag.isTouch?1.25:1;this.cb.onStirAngle(u*a)}}this.drag.prevAngle=c}else if(this.drag.kind==="shake"){let t=e.clientX-this.drag.lastX;if(this.drag.lastX=e.clientX,Math.abs(t)<2)return;let n=Math.sign(t),i=this.drag.isTouch?10:13;this.drag.lastDir===0?(this.drag.lastDir=n,this.drag.accum=Math.abs(t)):n===this.drag.lastDir?this.drag.accum+=Math.abs(t):(this.drag.accum>=i&&this.cb.onShakeSwing(),this.drag.lastDir=n,this.drag.accum=Math.abs(t)),this.shakerGroup.position.set(Vt.clamp(this.dragWorldPt.x,-.7,.6),1.34+Math.sin(this.elapsed*28)*.03,this.shakerHome.z),this.shakerGroup.rotation.z=Vt.clamp(-t*.025,-.45,.45)}else if(this.drag.kind==="muddle"){let t=e.clientY-this.drag.lastY;if(this.drag.lastY=e.clientY,Math.abs(t)<2)return;let n=Math.sign(t);this.drag.lastDir===0||n===this.drag.lastDir?(this.drag.lastDir=n,this.drag.accum+=Math.abs(t)):(this.drag.accum>=12&&(this.cb.onMuddlePress(),this.drag.depth=n>0?1:.2),this.drag.lastDir=n,this.drag.accum=Math.abs(t))}else if(this.drag.kind==="garnish")this.dragGarnishGhost.position.set(Vt.clamp(this.dragWorldPt.x,-1.4,1.45),1.32,Vt.clamp(this.dragWorldPt.z,-.4,.55));else if(this.drag.kind==="serve_glass"&&(this.drag.lastX=e.clientX,this.drag.lastY=e.clientY,Math.hypot(e.clientX-this.drag.startX,e.clientY-this.drag.startY)>12&&(this.drag.moved=!0),this.drag.moved)){let t=new $t(new R(0,1,0),-1.09),n=new R;if(!this.raycaster.ray.intersectPlane(t,n)){let r=new $t(new R(0,0,1),.32);this.raycaster.ray.intersectPlane(r,n),n.z=-.32}this.glassGroup.position.set(Vt.clamp(n.x,-1.35,1.75),1.15,Vt.clamp(n.z,-.7,.45))}}}resolveServeDropOrderUid(e,t){let n=this.seats.filter(a=>this.isSeatCraftable(a));if(n.length===0)return null;this.updatePointerNdc(e,t),this.raycaster.setFromCamera(this.pointerNdc,this.camera);let i=[];for(let a of n)i.push(a.hitMesh,a.patronHitMesh);let r=this.raycaster.intersectObjects(i,!1);if(r.length>0){if(this.activeOrderUid&&r.find(d=>d.object.userData.orderUid===this.activeOrderUid))return this.activeOrderUid;let a=r[0].object.userData.orderUid;if(a)return a}if(this.serveTargetRect&&this.serveTargetOrderUid){let a=this.serveTargetRect,l=26;if(e>=a.x-l&&e<=a.x+a.w+l&&t>=a.y-l&&t<=a.y+a.h+l)return this.serveTargetOrderUid}let o=null,c=105;for(let a of n){if(!a.orderUid)continue;let l=this.projectToScreen(a.coasterPos.clone().add(new R(0,.05,0))),d=this.projectToScreen(a.stoolPos.clone().add(new R(0,.56,0))),f=Math.min(Math.hypot(e-l.x,t-l.y),Math.hypot(e-d.x,t-d.y));f<c&&(c=f,o=a.orderUid)}if(o)return o;let h=null,u=.78;for(let a of n){if(!a.orderUid)continue;let l=Math.hypot(this.glassGroup.position.x-a.coasterPos.x,this.glassGroup.position.z-a.coasterPos.z);l<u&&(u=l,h=a.orderUid)}return h}handlePointerUp(e){if(this.activePointerId!==e.pointerId)return;if(this.pointerCaptureEl)try{this.pointerCaptureEl.hasPointerCapture?.(e.pointerId)&&this.pointerCaptureEl.releasePointerCapture(e.pointerId)}catch{}this.pointerCaptureEl=null,this.activePointerId=null;let t=this.drag;if(this.drag={kind:"none"},this.cb.onToolStateChange(null),t.kind==="ice_scoop")this.scoopIceMesh.visible=!1,this.cb.onAddIce(),this.triggerIceDropAnimation();else if(t.kind==="bottle")t.pouring&&this.cb.onBottlePourEnd();else if(t.kind==="cup_pour")t.wasTapTogglingOff||(performance.now()-t.downWallMs<210&&this.isPouring?this.cupTapPourActive=!0:(this.cupTapPourActive=!1,this.cb.onBottlePourEnd()));else if(t.kind==="strain")t.wasTapTogglingOff||(performance.now()-t.downWallMs<210&&this.isStraining?this.strainTapPourActive=!0:(this.strainTapPourActive=!1,this.cb.onStrainEnd()));else if(t.kind==="garnish")this.dragGarnishGhost.visible=!1,this.cb.onSelectGarnish(t.id);else if(t.kind==="serve_glass")if(!t.moved)this.glassSelectedForServe=!this.glassSelectedForServe,this.glassGroup.position.copy(this.prepPos);else{let n=e.clientX===0&&e.clientY===0?t.lastX:e.clientX,i=e.clientX===0&&e.clientY===0?t.lastY:e.clientY,r=this.resolveServeDropOrderUid(n,i);r?this.cb.onServeOrder(r):this.glassGroup.position.copy(this.prepPos)}}update(e){this.elapsed+=e,this.drag.kind==="bottle"&&!this.drag.pouring&&performance.now()-this.drag.downWallMs>=110&&(this.drag.pouring=!0,this.cb.onBottlePourStart(this.drag.id));let t=this.canvas.clientWidth/Math.max(1,this.canvas.clientHeight),n=t<.85,i,r;if(n){let f=Vt.degToRad(this.camera.fov),_=(this.windowSeatUnlocked?1.72:1.58)/(Math.tan(f/2)*Math.max(.38,t)),m=Vt.clamp(_*.94,3.95,5.65),g=Vt.clamp(2.45+(m-3.85)*.28,2.45,3.05);i=new R(this.windowSeatUnlocked?.08:-.04,g,m),r=new R(this.windowSeatUnlocked?.08:-.04,1.12,.04)}else i=new R(this.windowSeatUnlocked?.08:-.02,2.28,this.windowSeatUnlocked?2.86:2.72),r=new R(this.windowSeatUnlocked?.08:-.02,1.16,-.18);let o=this.isTitleScreen?.08:.01;this.camera.position.set(i.x+Math.sin(this.elapsed*.45)*o,i.y+Math.cos(this.elapsed*.35)*(o*.35),i.z),this.camera.lookAt(r),this.visualFill+=(this.targetFill-this.visualFill)*Math.min(1,e*14),this.visualTopFill+=(this.targetTopFill-this.visualTopFill)*Math.min(1,e*14),this.shakerVisualFill+=(this.shakerTargetFill-this.shakerVisualFill)*Math.min(1,e*14);let c=this.currentGlassType==="coupe"?.34:this.currentGlassType==="rocks"?.58:.96;if(this.visualFill>.01?(this.liquidMesh.visible=!0,this.liquidMesh.scale.y=Math.max(.02,this.visualFill*c)):this.liquidMesh.visible=!1,this.visualTopFill>.01?(this.topLayerMesh.visible=!0,this.topLayerMesh.position.y=this.liquidMesh.position.y+this.visualFill*c*.21,this.topLayerMesh.scale.y=Math.max(.02,this.visualTopFill*.82)):this.topLayerMesh.visible=!1,this.shakerVisualFill>.01&&!this.shakerLidClosed?(this.shakerLiquidMesh.visible=!0,this.shakerLiquidMesh.scale.y=Math.max(.04,this.shakerVisualFill*.92)):this.shakerLiquidMesh.visible=!1,this.stirSwirlVel>.05?(this.stirSwirlVel*=Math.max(0,1-e*3.2),this.iceGroup.rotation.y+=this.stirSwirlVel*e*.82,this.stirSwirlMesh.visible=!0,this.stirSwirlMesh.rotation.z+=this.stirSwirlVel*e*1.4,this.stirSwirlMat.opacity=Math.min(.65,this.stirSwirlVel*.12)):(this.stirSwirlMesh.visible=!1,this.iceGroup.visible&&(this.iceGroup.rotation.y+=Math.sin(this.elapsed*.9)*.002)),this.fizzPoints.visible){let f=this.fizzPoints.geometry.getAttribute("position");for(let p=0;p<this.fizzBaseY.length;p++){let _=f.getY(p)+e*.14;_>.22&&(_=.04),f.setY(p,_)}f.needsUpdate=!0}if(this.fallingIceAnim>0)if(this.fallingIceAnim+=e*2.8,this.fallingIceAnim>=1)this.fallingIceAnim=0,this.fallingIceMesh.visible=!1;else{let f=this.fallingIceAnim;this.fallingIceMesh.position.set(this.fallingIceTarget.x,this.fallingIceTarget.y+.42*(1-f*f)+.08,this.fallingIceTarget.z),this.fallingIceMesh.rotation.x+=e*8,this.fallingIceMesh.rotation.y+=e*6}if(this.iceScoopObj&&this.drag.kind!=="ice_scoop")if(this.scoopTapAnim>0){this.scoopTapAnim=Math.max(0,this.scoopTapAnim-e);let f=Math.sin((1-this.scoopTapAnim/.55)*Math.PI),p=this.fallingIceTarget;this.iceScoopObj.position.lerpVectors(this.iceScoopHome,new R(p.x,1.48,p.z),f),this.iceScoopObj.rotation.z=f*.9}else this.iceScoopObj.position.lerp(this.iceScoopHome,Math.min(1,e*10)),this.iceScoopObj.rotation.z+=(.2-this.iceScoopObj.rotation.z)*Math.min(1,e*10);let h=this.currentMixMethod==="shake"&&this.currentStep==="ingredients"?this.shakerHome:this.prepPos;for(let f of Ho){let p=this.bottles[f];if(p)if(this.pouringBottleId===f){let _=new R(h.x-.14,h.y+.42,h.z+.02);p.group.position.lerp(_,Math.min(1,e*14)),p.group.rotation.z+=(-1.95-p.group.rotation.z)*Math.min(1,e*14)}else if(this.selectedBottleId===f&&!this.isTitleScreen){let _=new R(p.homePos.x,p.homePos.y+.075,p.homePos.z+.04);p.group.position.lerp(_,Math.min(1,e*12)),p.group.rotation.z+=(-.18-p.group.rotation.z)*Math.min(1,e*12)}else p.group.position.lerp(p.homePos,Math.min(1,e*10)),p.group.rotation.z+=(0-p.group.rotation.z)*Math.min(1,e*10)}if(this.pourStreamMesh.visible){let f=.85+Math.sin(this.elapsed*32)*.18;this.pourStreamMesh.scale.set(f,1,f)}if(this.barspoonObj)if(this.drag.kind==="stir"||this.barspoonInGlass){let p=new R(this.prepPos.x+Math.cos(this.stirSwirlAngle)*.026,this.prepPos.y+.08,this.prepPos.z+Math.sin(this.stirSwirlAngle)*.026);this.barspoonObj.position.lerp(p,Math.min(1,e*18)),this.barspoonObj.rotation.x+=(.14-this.barspoonObj.rotation.x)*Math.min(1,e*14),this.barspoonObj.rotation.z+=(.1-this.barspoonObj.rotation.z)*Math.min(1,e*14),this.barspoonObj.rotation.y=this.stirSwirlAngle}else this.barspoonObj.position.lerp(this.barspoonHome,Math.min(1,e*9)),this.barspoonObj.rotation.x+=(.08-this.barspoonObj.rotation.x)*Math.min(1,e*9),this.barspoonObj.rotation.z+=(-.14-this.barspoonObj.rotation.z)*Math.min(1,e*9);if(this.drag.kind!=="shake")if(this.isStraining){let f=new R(this.prepPos.x-.14,this.prepPos.y+.42,this.prepPos.z);this.shakerGroup.position.lerp(f,Math.min(1,e*14)),this.shakerGroup.rotation.z+=(-1.9-this.shakerGroup.rotation.z)*Math.min(1,e*14)}else{let f=this.shakerSelected&&this.currentMixMethod==="shake"?new R(this.shakerHome.x,this.shakerHome.y+.015,this.shakerHome.z+.03):this.shakerHome;this.shakerGroup.position.lerp(f,Math.min(1,e*10)),this.shakerGroup.rotation.z*=Math.max(0,1-e*10)}if(this.shakerLidObj)if(this.shakerLidClosed&&!this.strainerSelected&&!this.isStraining){let f=new R(this.shakerGroup.position.x,this.shakerGroup.position.y+.20352,this.shakerGroup.position.z);this.shakerLidObj.position.lerp(f,Math.min(1,e*16)),this.shakerLidObj.rotation.z=this.shakerGroup.rotation.z}else this.shakerLidObj.position.lerp(this.shakerLidOpenPos,Math.min(1,e*12)),this.shakerLidObj.rotation.z*=Math.max(0,1-e*12);if(this.strainerObj)if(this.isStraining){let f=new R(this.prepPos.x-.02,this.prepPos.y+.36,this.prepPos.z);this.strainerObj.position.lerp(f,Math.min(1,e*16)),this.strainerObj.rotation.z+=(-1.2-this.strainerObj.rotation.z)*Math.min(1,e*14)}else if(this.strainerSelected&&this.currentStep==="strain"){let f=new R(this.shakerGroup.position.x,this.shakerGroup.position.y+.205,this.shakerGroup.position.z);this.strainerObj.position.lerp(f,Math.min(1,e*14)),this.strainerObj.rotation.z*=Math.max(0,1-e*14)}else this.strainerObj.position.lerp(this.strainerHome,Math.min(1,e*10)),this.strainerObj.rotation.z*=Math.max(0,1-e*10);if(this.muddlerObj)if(this.drag.kind==="muddle"){let f=.07+(1-this.drag.depth)*.09;this.muddlerObj.position.lerp(new R(this.prepPos.x,this.prepPos.y+f,this.prepPos.z),Math.min(1,e*18))}else this.muddlerObj.position.lerp(this.muddlerHome,Math.min(1,e*10));if(this.isServingSlide){this.serveSlideProgress=Math.min(1,this.serveSlideProgress+e*2.4);let f=1-Math.pow(1-this.serveSlideProgress,3);this.glassGroup.position.lerpVectors(this.prepPos,this.serveTargetPos,f)}else if(this.drag.kind!=="serve_glass"){let f=this.glassSelectedForServe?this.prepPos.y+.055:this.prepPos.y;this.glassGroup.position.lerp(new R(this.prepPos.x,f,this.prepPos.z),Math.min(1,e*12))}this.highlightRing.visible=!this.isTitleScreen&&this.currentRecipeId!==null,this.highlightRing.position.lerp(this.highlightTargetPos,Math.min(1,e*12));let u=1+Math.sin(this.elapsed*4.5)*.1;this.highlightRing.scale.setScalar(u),this.highlightMat.opacity=.55+Math.sin(this.elapsed*4.5)*.25;for(let f of this.seats){if(!f.enabled)continue;let p=this.isSeatCraftable(f),_=f.orderUid!==null&&f.orderUid===this.activeOrderUid,m=this.currentStep==="serve"&&(this.glassSelectedForServe||this.drag.kind==="serve_glass");!this.isTitleScreen&&p&&(_||m)?(f.coasterRingMat.color.set(_?"#ffd875":"#85e6bd"),f.coasterRingMat.opacity=_?.65+Math.sin(this.elapsed*4)*.22:.48):f.coasterRingMat.opacity=0}for(let f=0;f<this.rainPositions.length;f+=6){let p=e*2.8;if(this.rainPositions[f+1]-=p,this.rainPositions[f+4]-=p,this.rainPositions[f+0]-=p*.12,this.rainPositions[f+3]-=p*.12,this.rainPositions[f+1]<1.05){let _=(Math.random()-.5)*5.8,m=3.25+Math.random()*.4,g=.12+Math.random()*.1;this.rainPositions[f+0]=_,this.rainPositions[f+1]=m,this.rainPositions[f+3]=_-.025,this.rainPositions[f+4]=m-g}}this.rainLines.geometry.attributes.position.needsUpdate=!0;let a=this.bokehPoints.geometry.getAttribute("position");for(let f=0;f<this.bokehBaseY.length;f++)a.setY(f,this.bokehBaseY[f]+Math.sin(this.elapsed*.8+f*1.3)*.08);if(a.needsUpdate=!0,this.sparkleLife>0){this.sparkleLife=Math.max(0,this.sparkleLife-e);let f=this.sparkles.geometry.getAttribute("position");for(let p=0;p<this.sparkleVel.length;p++){let _=this.sparkleVel[p];f.setXYZ(p,f.getX(p)+_.x*e,f.getY(p)+_.y*e,f.getZ(p)+_.z*e),_.y-=e*.9}f.needsUpdate=!0,this.sparkles.material.opacity=Math.min(1,this.sparkleLife),this.sparkleLife<=0&&(this.sparkles.visible=!1)}for(let f of this.seats){let p=f.patronRig;if(p){if(f.status==="arriving"){f.arrivalT=Math.min(1,f.arrivalT+e*.85);let _=1-Math.pow(1-f.arrivalT,3);p.root.position.lerpVectors(this.entrancePos,f.stoolPos,_),p.root.position.y=f.stoolPos.y+Math.abs(Math.sin(f.arrivalT*Math.PI*5))*.04}else if(f.status==="happy_leaving"){if(f.leavingT=Math.min(1,f.leavingT+e*.72),f.leavingT>.35){let _=(f.leavingT-.35)/.65;p.root.position.lerpVectors(f.stoolPos,this.entrancePos,_),p.root.position.y=f.stoolPos.y+Math.abs(Math.sin(_*Math.PI*5))*.04}}else p.root.position.x=f.stoolPos.x,p.root.position.z=f.stoolPos.z,p.root.position.y=p.baseY+Math.sin(this.elapsed*1.8+f.seatIndex*1.4)*.012;f.reactionTimer>0&&(f.reactionTimer=Math.max(0,f.reactionTimer-e),f.reactionTimer<=0&&(f.reaction="idle")),this.animatePatronFace(p,f.reaction,f.seatIndex*1.7,e)}}this.assistantRig&&this.assistantUnlocked&&(this.assistantAnimTimer>0?(this.assistantAnimTimer=Math.max(0,this.assistantAnimTimer-e),this.assistantRig.root.position.x+=(this.assistantTargetX-this.assistantRig.root.position.x)*Math.min(1,e*5),this.assistantRig.root.position.y=this.assistantRig.baseY+Math.abs(Math.sin(this.elapsed*8))*.03,this.animatePatronFace(this.assistantRig,"happy",2,e)):(this.assistantRig.root.position.x+=(-1.66-this.assistantRig.root.position.x)*Math.min(1,e*4),this.assistantRig.root.position.y=this.assistantRig.baseY+Math.sin(this.elapsed*1.5)*.01,this.animatePatronFace(this.assistantRig,"idle",2,e)));for(let f of this.queueVisuals){let p=new R(2.65+f.slotIndex*.36,.84,-.78-f.slotIndex*.34);f.rig.root.position.lerp(p,Math.min(1,e*4)),f.rig.root.position.y=.84+Math.sin(this.elapsed*1.6+f.slotIndex)*.014,this.animatePatronFace(f.rig,"idle",f.slotIndex+3.2,e)}for(let f=0;f<this.boothPatrons.length;f++){let p=this.boothPatrons[f];p.root.position.y=p.baseY+Math.sin(this.elapsed*1.2+f*2.1)*.01,this.animatePatronFace(p,"idle",f+5,e)}this.vinylPlatter&&this.decorObjs.turntable?.visible&&(this.vinylPlatter.rotation.y+=e*1.4),this.decorObjs.lantern?.visible&&(this.decorObjs.lantern.rotation.z=Math.sin(this.elapsed*1.2)*.045);let l=.5+.5*Math.sin(this.elapsed*5.2),d=!this.isTitleScreen&&this.plaquesVisible;for(let f of Ho){let p=this.bottles[f];if(!p)continue;let _=`bottle:${f}`,m=d&&this.activePromptKey===_,g=d&&this.selectedBottleId===f,S=d&&this.hoveredKey===_;p.bodyMat&&(p.bodyMat.emissiveIntensity=g?.65:m?.45+l*.35:S?.3:.12);let E=g?1.08:m?1.05+l*.03:S?1.04:1,y=p.group.scale.x+(E-p.group.scale.x)*Math.min(1,e*12);p.group.scale.setScalar(y)}if(this.iceBucketObj){let f=d&&this.activePromptKey==="ice",p=d&&this.hoveredKey==="ice";for(let g of this.iceBucketGlowMats)g.emissive.set(f?"#ffd978":"#7ac8ff"),g.emissiveIntensity=f?.34+l*.28:p?.2:.04;let _=f?1.12+l*.03:p?1.11:1.08,m=this.iceBucketObj.scale.x+(_-this.iceBucketObj.scale.x)*Math.min(1,e*12);this.iceBucketObj.scale.setScalar(m)}for(let f of bc){let p=this.garnishStations[f];if(!p)continue;let _=`garnish:${f}`,m=d&&this.activePromptKey===_,g=d&&this.hoveredKey===_;for(let y of p.glowMats)y.emissiveIntensity=m?.48+l*.36:g?.28:.08;let S=m?1.1+l*.04:g?1.07:1,E=p.mesh.scale.x+(S-p.mesh.scale.x)*Math.min(1,e*12);p.mesh.scale.setScalar(E)}this.paintMoonPourGauge(),this.updatePlaques()}paintMoonPourGauge(){
 const el=document.getElementById("moon-glass-gauge");if(!el)return;
 const active=!!this.pouringBottleId&&!this.isTitleScreen&&this.plaquesVisible;
 el.hidden=!active;if(!active)return;
 const p=this.projectToScreen(this.glassGroup.position.clone().add(new R(.16,.14,0)));
 const value=Math.max(0,Math.min(1,this.moonPourFill??0));
 el.style.left=Math.max(12,Math.min(this.canvas.clientWidth-20,p.x))+"px";el.style.top=Math.max(64,Math.min(this.canvas.clientHeight-58,p.y))+"px";
 el.firstElementChild.style.height=value*100+"%";
 el.dataset.good=String(value>=.74&&value<=.86);
 }updatePlaques(){if(!(!this.isTitleScreen&&this.plaquesVisible)){this.plaqueOverlay.update(!1,0,0,[]),this.hideServeCoasterTarget();return}let t=this.canvas.clientWidth,n=this.canvas.clientHeight,i=t<760,r=kt(this.currentLang),o=[];this.camera.updateMatrixWorld();let c=this.projectToScreen(new R(this.iceBucketHome.x,this.iceBucketHome.y+.04,this.iceBucketHome.z+.06));o.push({id:"ice",text:r.ice,swatch:"#bce8ff",anchorX:c.x,anchorY:c.y,preferDir:"down",staggerRow:0,active:this.activePromptKey==="ice",hovered:this.hoveredKey==="ice"});for(let u of Ho){let a=this.bottles[u];if(!a)continue;let l=a.row==="back",d=l?new R(a.homePos.x,a.homePos.y+.28,a.homePos.z):new R(a.homePos.x,a.homePos.y+.02,a.homePos.z+.05),f=this.projectToScreen(d),p=i?l?a.colIdx%2:(a.colIdx+1)%2:0;o.push({id:`bottle:${u}`,text:r.ingredients[u],swatch:_n[u],anchorX:f.x,anchorY:f.y,preferDir:l?"up":"down",staggerRow:p,active:this.activePromptKey===`bottle:${u}`,selected:this.selectedBottleId===u,hovered:this.hoveredKey===`bottle:${u}`})}if(this.currentStep==="select_shaker"||this.currentMixMethod==="shake"&&this.currentStep==="mix"){let u=this.projectToScreen(this.shakerHome.clone().add(new R(0,.26,0)));o.push({id:"shaker",text:r.shakerLabel,swatch:"#dce8f2",anchorX:u.x,anchorY:u.y,preferDir:"up",active:this.activePromptKey==="shaker",hovered:this.hoveredKey==="shaker"})}else if(this.currentStep==="close_lid"){let u=this.projectToScreen(this.shakerLidOpenPos.clone().add(new R(0,.06,0)));o.push({id:"shaker_lid",text:r.shakerLidLabel,swatch:"#f5d27a",anchorX:u.x,anchorY:u.y,preferDir:"down",active:this.activePromptKey==="shaker_lid",hovered:this.hoveredKey==="shaker_lid"})}else if(this.currentStep==="strain"&&!this.strainerSelected){let u=this.projectToScreen(this.strainerHome.clone().add(new R(0,.04,0)));o.push({id:"strainer",text:r.strainerLabel,swatch:"#e8eef5",anchorX:u.x,anchorY:u.y,preferDir:"down",active:this.activePromptKey==="strainer",hovered:this.hoveredKey==="strainer"})}else if(this.currentStep==="mix"&&this.currentMixMethod==="stir"&&!this.barspoonInGlass){let u=this.projectToScreen(this.barspoonHome.clone().add(new R(0,.28,0)));o.push({id:"barspoon",text:r.barspoonLabel,swatch:"#dfa94c",anchorX:u.x,anchorY:u.y,preferDir:"up",active:this.activePromptKey==="barspoon",hovered:this.hoveredKey==="barspoon"})}else if(this.currentStep==="muddle"){let u=this.projectToScreen(this.muddlerHome.clone().add(new R(0,.24,0)));o.push({id:"muddler",text:r.muddlerLabel,swatch:"#9c633a",anchorX:u.x,anchorY:u.y,preferDir:"up",active:this.activePromptKey==="muddler",hovered:this.hoveredKey==="muddler"})}let h={mint:"#3ad465",citrus_peel:"#f58b1f",star_anise:"#b05a28",cherry:"#e02844"};for(let u of bc){let a=this.garnishStations[u];if(!a)continue;let l=a.row==="back",d=l?new R(a.worldPos.x,a.worldPos.y+.06,a.worldPos.z):new R(a.worldPos.x,a.worldPos.y-.01,a.worldPos.z+.04),f=this.projectToScreen(d),p=i?a.colIdx%2:0;o.push({id:`garnish:${u}`,text:r.garnishes[u],swatch:h[u],anchorX:f.x,anchorY:f.y,preferDir:l?"up":"down",staggerRow:p,active:this.activePromptKey===`garnish:${u}`,hovered:this.hoveredKey===`garnish:${u}`})}this.plaqueOverlay.update(!0,t,n,o),this.updateServeCoasterTarget(t,n)}hideServeCoasterTarget(){this.serveTargetBtn.style.display="none",this.serveTargetOrderUid=null,this.serveTargetRect=null}updateServeCoasterTarget(e,t){if(this.isTitleScreen||!this.plaquesVisible||this.currentStep!=="serve"||!this.activeOrderUid||e<=0||t<=0){this.hideServeCoasterTarget();return}let n=this.seats.find(m=>this.isSeatCraftable(m)&&m.orderUid===this.activeOrderUid);if(!n||!n.patronId||!n.orderUid){this.hideServeCoasterTarget();return}let i=kt(this.currentLang),r=i.patrons[n.patronId],o=n.recipeId?i.drinks[n.recipeId]??"":"",c=i.serveToPatron(r),h=i.serveAriaLabel(o,r);this.serveTargetTextEl.textContent!==c&&(this.serveTargetTextEl.textContent=c),this.serveTargetBtn.getAttribute("aria-label")!==h&&this.serveTargetBtn.setAttribute("aria-label",h),this.serveTargetBtn.dataset.orderUid=n.orderUid,this.serveTargetBtn.dataset.ticketId=n.orderUid,this.serveTargetBtn.dataset.seat=String(n.seatIndex),this.serveTargetOrderUid=n.orderUid,this.serveTargetBtn.style.display==="none"&&(this.serveTargetBtn.style.display="inline-flex");let u=Math.max(96,Math.ceil(this.serveTargetBtn.offsetWidth)),a=Math.max(44,Math.ceil(this.serveTargetBtn.offsetHeight)),l=this.projectToScreen(n.coasterPos.clone().add(new R(0,.08,0))),f=e<760?Math.min(220,t*.28):Math.min(185,t*.26),p=Math.round(Math.max(10,Math.min(e-u-10,l.x-u*.5))),_=Math.round(Math.max(f,Math.min(t-a-12,l.y-a*.5)));this.serveTargetBtn.style.transform=`translate3d(${p}px, ${_}px, 0)`,this.serveTargetRect={x:p,y:_,w:u,h:a,orderUid:n.orderUid,seatIndex:n.seatIndex}}animatePatronFace(e,t,n,i){if(e.head)if(t==="happy")e.head.rotation.x=Math.sin(this.elapsed*12)*.14,e.head.rotation.z=Math.sin(this.elapsed*6)*.1,e.eyeL&&e.eyeR&&(e.eyeL.scale.set(1.25,.42,1),e.eyeR.scale.set(1.25,.42,1)),e.mouth&&e.mouth.scale.set(1.9,1.2,1);else if(t==="curious")e.head.rotation.z=.22,e.head.rotation.x=-.05,e.eyeL&&e.eyeR&&(e.eyeL.scale.set(1.05,1.15,1),e.eyeR.scale.set(1.05,1.15,1)),e.mouth&&e.mouth.scale.set(.85,.95,1);else{e.head.rotation.x+=(Math.sin(this.elapsed*1+n)*.03-e.head.rotation.x)*Math.min(1,i*6),e.head.rotation.z+=(Math.sin(this.elapsed*.65+n)*.04-e.head.rotation.z)*Math.min(1,i*6);let r=Math.sin(this.elapsed*.85+n)>.985?.18:1;e.eyeL&&e.eyeR&&(e.eyeL.scale.set(1,r,1),e.eyeR.scale.set(1,r,1)),e.mouth&&e.mouth.scale.set(1,1,1)}}render(){this.renderer.render(this.scene,this.camera)}resize(){let e=this.canvas.parentElement,t=e?e.clientWidth:window.innerWidth,n=e?e.clientHeight:window.innerHeight,i=t/Math.max(1,n);this.camera.aspect=i,this.camera.fov=i<.85?64:44,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,n,!1),this.plaqueOverlay.invalidateMetrics()}dispose(){window.removeEventListener("resize",this.boundResize),this.canvas.removeEventListener("webglcontextlost",this.boundContextLost),this.canvas.removeEventListener("pointerdown",this.boundPointerDown),window.removeEventListener("pointermove",this.boundPointerMove),window.removeEventListener("pointerup",this.boundPointerUp),window.removeEventListener("pointercancel",this.boundPointerUp),window.removeEventListener("blur",this.boundWindowBlur),this.plaqueOverlay.dispose(),this.serveTargetLayer.remove(),this.renderer.dispose()}};function Yn(s,e="#f6d28b"){switch(s){case"moon":return`<svg viewBox="0 0 32 32" width="22" height="22" fill="none"><path d="M21.5 18.8A8.8 8.8 0 0 1 13.2 7a9.4 9.4 0 1 0 11.8 11.8 8.9 8.9 0 0 1-3.5 0Z" fill="${e}"/></svg>`;case"stir":return'<svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M6 17c2.5 2 9.5 2 12 0" stroke="#f6d28b" stroke-width="1.8" stroke-linecap="round"/><path d="M16 4l-5.5 13" stroke="#f6d28b" stroke-width="2" stroke-linecap="round"/></svg>';case"shake":return'<svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M9 7h6l-1.2 12h-3.6L9 7Z" fill="#dce8f2" stroke="#f6d28b" stroke-width="1.4"/><path d="M4 10l2 2m14-2l-2 2" stroke="#f6d28b" stroke-width="1.6" stroke-linecap="round"/></svg>';case"build":return'<svg viewBox="0 0 24 24" width="18" height="18" fill="none"><circle cx="9" cy="14" r="2" fill="#9ce6ff"/><circle cx="14" cy="10" r="2.4" fill="#c7f2ff"/><circle cx="11" cy="7" r="1.4" fill="#fff"/></svg>';case"muddle":return'<svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M12 4v12" stroke="#d99a54" stroke-width="3.2" stroke-linecap="round"/><path d="M7 18h10" stroke="#5bd47a" stroke-width="2.5" stroke-linecap="round"/></svg>';case"layer":return'<svg viewBox="0 0 24 24" width="18" height="18" fill="none"><rect x="6" y="12" width="12" height="7" rx="1.5" fill="#f5b841"/><rect x="6" y="6" width="12" height="6" rx="1.5" fill="#c4453a"/></svg>';case"coin":return'<svg viewBox="0 0 24 24" width="15" height="15" fill="none"><circle cx="12" cy="12" r="9" fill="#f5c35b" stroke="#fff0c2" stroke-width="1.5"/><circle cx="12" cy="12" r="5" stroke="#8a5a18" stroke-width="1.3"/></svg>';case"shop":return'<svg viewBox="0 0 24 24" width="15" height="15" fill="none"><ellipse cx="12" cy="12" rx="6" ry="5.5" fill="#ffd27a" stroke="#dfa94c" stroke-width="1.4"/><path d="M12 3v3.5M12 17.5V21" stroke="#dfa94c" stroke-width="1.8" stroke-linecap="round"/></svg>';case"sound":return'<svg viewBox="0 0 24 24" width="15" height="15" fill="none"><path d="M5 9.5h3.5L13 5.5v13l-4.5-4H5v-5Z" fill="#faf1df"/><path d="M16.5 8.5a4.8 4.8 0 0 1 0 7" stroke="#ffd985" stroke-width="1.8" stroke-linecap="round"/></svg>';case"mute":return'<svg viewBox="0 0 24 24" width="15" height="15" fill="none"><path d="M5 9.5h3.5L13 5.5v13l-4.5-4H5v-5Z" fill="#faf1df" opacity="0.6"/><path d="M16 9l5 6m0-6-5 6" stroke="#ff9478" stroke-width="1.8" stroke-linecap="round"/></svg>';case"pause":return'<svg viewBox="0 0 24 24" width="15" height="15" fill="none"><rect x="6" y="5" width="4" height="14" rx="1.5" fill="#faf1df"/><rect x="14" y="5" width="4" height="14" rx="1.5" fill="#faf1df"/></svg>';case"lantern":return'<svg viewBox="0 0 32 32" width="28" height="28" fill="none"><ellipse cx="16" cy="15" rx="8" ry="7" fill="#ffd482" stroke="#d4933b" stroke-width="1.5"/><path d="M16 4v4m0 14v6" stroke="#d4933b" stroke-width="2" stroke-linecap="round"/></svg>';case"turntable":return'<svg viewBox="0 0 32 32" width="28" height="28" fill="none"><rect x="5" y="9" width="22" height="15" rx="3" fill="#6b3b23" stroke="#e3b65d" stroke-width="1.5"/><circle cx="14" cy="16.5" r="5" fill="#181a20"/><circle cx="14" cy="16.5" r="1.8" fill="#e88a38"/></svg>';case"bonsai":return'<svg viewBox="0 0 32 32" width="28" height="28" fill="none"><path d="M10 22h12l-1.5 5h-9L10 22Z" fill="#4f948e"/><path d="M16 22v-6" stroke="#7a4c2d" stroke-width="2.6"/><circle cx="16" cy="12" r="6" fill="#3a8a4b"/><circle cx="13.5" cy="11.5" r="1.4" fill="#ffb838"/><circle cx="18.5" cy="12.5" r="1.4" fill="#ffb838"/></svg>';case"window_seat":return'<svg viewBox="0 0 32 32" width="28" height="28" fill="none"><rect x="5" y="6" width="22" height="12" rx="2" fill="#1b3152" stroke="#dfa94c" stroke-width="1.5"/><path d="M16 6v12" stroke="#dfa94c" stroke-width="1.2"/><ellipse cx="16" cy="23" rx="7" ry="3.5" fill="#2c5385" stroke="#dfa94c" stroke-width="1.3"/></svg>';case"assistant":return'<svg viewBox="0 0 32 32" width="28" height="28" fill="none"><circle cx="16" cy="11" r="5" fill="#f2cbb2"/><path d="M9 26c0-4.2 3.1-7 7-7s7 2.8 7 7" fill="#2b6152" stroke="#f6d28b" stroke-width="1.3"/></svg>';case"muddle_kit":return'<svg viewBox="0 0 32 32" width="28" height="28" fill="none"><path d="M16 6v16" stroke="#b57444" stroke-width="4" stroke-linecap="round"/><circle cx="16" cy="23" r="4" fill="#4cb86b"/></svg>';case"layer_spout":return'<svg viewBox="0 0 32 32" width="28" height="28" fill="none"><rect x="10" y="16" width="12" height="9" rx="2" fill="#f5b841"/><rect x="10" y="9" width="12" height="7" rx="2" fill="#b83c34"/><path d="M16 4v5" stroke="#dfa94c" stroke-width="2" stroke-linecap="round"/></svg>';default:return`<svg viewBox="0 0 24 24" width="16" height="16" fill="none"><circle cx="12" cy="12" r="6" fill="${e}"/></svg>`}}var Yo=class{root;cb;titleLayer;hudLayer;modalLayer;lastStateKey="";constructor(e,t){this.root=e,this.cb=t,this.buildShell()}buildShell(){this.root.innerHTML="",this.titleLayer=document.createElement("div"),this.titleLayer.className="layer-title",this.hudLayer=document.createElement("div"),this.hudLayer.className="layer-hud",this.modalLayer=document.createElement("div"),this.modalLayer.className="layer-modal",this.root.append(this.titleLayer,this.hudLayer,this.modalLayer)}render(e){let t=kt(e.lang),n=e.activeOrders.find(l=>l.orderUid===e.activeOrderUid)??null,i=e.activeOrders.map(l=>{let d=Ft[l.recipeId],f=d?d.ingredients.map(p=>Xt(l.work,p)?"1":"0").join(""):"";return[l.orderUid,l.seatIndex,l.step,l.status,l.isRush?"R":"",l.isReorder?"O":"",l.recipeId,l.mysteryLocked?"M":"",l.work.iceCount,f,l.work.shakerSelected?"S":"",l.work.shakerLidClosed?"L":"",l.work.strainerSelected?"T":"",l.work.garnish??""].join(":")}).join(";"),r=[e.screen,e.lang,e.muted?"1":"0",e.rushEnabled?"1":"0",e.coins,e.shiftIndex,e.ordersCompleted,e.activeOrderUid??"",e.activeSeatIndex??-1,e.queueCount,e.isRushActive?"1":"0",e.selectedBottle??"",e.pouringBottle??"",e.isStraining?"1":"0",i,e.feedbackText??"",e.shopOpen?"1":"0",e.shopTab,e.assistantMode,e.unlockedDecorations.join(","),e.unlockedUpgrades.join(",")].join("|");if(r===this.lastStateKey){this.patchLiveMeters(e,n);return}if(this.lastStateKey=r,e.screen==="title"){this.titleLayer.style.display="flex",this.hudLayer.style.display="none",this.modalLayer.style.display="none",this.titleLayer.innerHTML=`
        <div class="title-top-bar">
          <button class="pill-btn" data-action="lang" aria-label="Language">\u7E41\u4E2D / EN</button>
          <button class="pill-btn icon-only" data-action="mute" aria-label="Mute">${Yn(e.muted?"mute":"sound")}</button>
        </div>
        <div class="title-emblem">
          <div class="moon-crest">${Yn("moon","#ffcf70")}</div>
          <h1 class="game-title">${t.title}</h1>
          <p class="game-subtitle">${t.subtitle}</p>
          <button id="start-btn" class="primary-coaster-btn" data-action="start" aria-label="Play">
            <span>${e.hasSaveProgress?t.continuePlay:t.play}</span>
          </button>
        </div>
      `,this.bindTitleEvents();return}this.titleLayer.style.display="none",this.hudLayer.style.display="flex";let o=Nr(e.shiftIndex,e.unlockedUpgrades,e.unlockedRecipes),c=t.shifts[o.id]??o.id,h=`
      <div class="hud-top">
        <div class="hud-left">
          <div class="brass-pill night-pill">
            <span class="night-dot"></span>
            <span>${t.nightLabel(e.shiftIndex+1)} \xB7 ${c}</span>
            <span class="order-count">${e.ordersCompleted}/${e.shiftTotalOrders}</span>
          </div>
          <div class="brass-pill coin-pill" data-testid="coin-counter">
            ${Yn("coin")}
            <span class="coin-val">${e.coins}</span>
          </div>
          ${e.isRushActive?`<div class="brass-pill rush-pill">\u{1F525} ${t.rushBadge}</div>`:""}
          ${e.queueCount>0?`<div class="brass-pill queue-pill">\u{1F6AA} ${t.queueWaiting(e.queueCount)}</div>`:""}
          <button class="pill-btn shop-btn" data-action="open-shop">${Yn("shop")}<span>${t.shop}</span></button>
        </div>
        <div class="hud-right">
          <button class="pill-btn" data-action="lang">\u7E41\u4E2D / EN</button>
          <button class="pill-btn icon-only" data-action="mute" aria-label="Mute">${Yn(e.muted?"mute":"sound")}</button>
          <button class="pill-btn icon-only" data-action="pause" aria-label="Pause">${Yn("pause")}</button>
        </div>
      </div>
    `,u=e.activeOrders.filter(l=>l.status!=="happy_leaving"&&l.status!=="sipping_before_reorder").map(l=>{let d=Ft[l.recipeId],f=l.orderUid===e.activeOrderUid,p=l.step==="serve",_=Math.round(l.patience*100),m=l.patience>.45?"good":"warm",g=l.seatIndex===3?"\u{1FA9F}":`${l.seatIndex+1}`;return`
          <button class="guest-ticket-chip ${f?"selected":""} ${p?"ready":""} ${l.isRush?"rush":""}" data-action="select-seat" data-seat="${l.seatIndex}" data-order-uid="${l.orderUid}" data-ticket-id="${l.orderUid}">
            <span class="ticket-dot" style="background:${d.liquidColor}"></span>
            <span class="ticket-chip-text">
              <strong>${g}\xB7${t.patrons[l.patronId]}${l.isFavorite?" \u2665":""}${l.isReorder?` \xB7 ${t.reorderTag}`:""}</strong>
              <small>${l.mystery?moonClueText(e.lang,l.mysteryTarget):t.drinks[l.recipeId]}</small>
            </span>
            ${l.isRush&&e.rushEnabled?`<span class="patience-bar"><i class="patience-fill ${m}" data-patience-uid="${l.orderUid}" style="width:${_}%"></i></span>`:""}
          </button>
        `}).join(""),a="";if(e.screen==="playing"&&n&&n.status!=="happy_leaving"&&n.status!=="sipping_before_reorder"){let l=Ft[n.recipeId],d=n.work,f=this.computeTooltip(e.lang,n,e.selectedBottle),p=this.computeLiveProgressPct(n,e.pouringBottle),_=l.ingredients.map(y=>`<span class="mini-chip ${Xt(d,y)?"done":""}" data-ing-chip="${y}">
            <i class="dot" style="background:${_n[y]}"></i>${t.ingredients[y]}
          </span>`).join(""),m=l.needsIce?`<span class="mini-chip ${d.hasIce?"done":""}">\u2744\uFE0F${t.ice}</span>`:"",g=l.mixMethod==="shake"?`<span class="mini-chip ${d.shakerSelected?"done":""}">\u{1F378}${t.shakerLabel}</span>`:"",S=l.mixMethod==="shake"?`<span class="mini-chip ${d.shakerLidClosed?"done":""}">\xB7 ${t.steps.close_lid}</span>`:"",E=l.mixMethod==="build"?!0:l.mixMethod==="muddle"?d.muddleProgress>=.99:l.mixMethod==="layer"?d.topLayerFill>=.55:l.mixMethod==="shake"?d.mixProgress>=.99&&d.strainProgress>=.8:d.mixProgress>=.99;a=`
        <div class="compact-recipe-dock">
          <div class="recipe-card">
            <div class="recipe-head">
              <span class="recipe-thumb">${n.mystery&&!n.mysteryLocked?"?":Yn(l.mixMethod)}</span>
              <div class="recipe-title-col">
                <div class="recipe-name">
                  ${n.mystery&&!n.mysteryLocked?"?":t.drinks[l.id]}
                  ${n.mystery&&!n.mysteryLocked?"":`<span class="method-badge">${t.mixMethods[l.mixMethod]}</span>`}
                  ${(!n.mystery||n.mysteryLocked)&&l.isSpecial?`<span class="special-badge">${t.houseSpecial}</span>`:""}
                </div>
                <div class="recipe-steps-row">
                  ${n.mystery&&!n.mysteryLocked?"":g+m+_+S}
                  ${(!n.mystery||n.mysteryLocked)&&l.mixMethod!=="build"?`<span class="mini-chip ${E?"done":""}">\xB7 ${t.mixMethods[l.mixMethod]}</span>`:""}
                  ${n.mystery&&!n.mysteryLocked?"":`<span class="mini-chip ${d.garnish===l.garnish?"done":""}">· ${t.garnishes[l.garnish]}</span>`}
                </div>
              </div>
              <div class="recipe-util-btns">
                <button class="mini-util-btn" data-action="undo" title="${t.undo}" aria-label="${t.undo}">\u21A9</button>
                <button class="mini-util-btn" data-action="reset" title="${t.reset}" aria-label="${t.reset}">\u21BA</button>
              </div>
            </div>
            ${n.mystery&&!n.mysteryLocked?`<div class="moon-mystery"><p>${moonClueText(e.lang,n.mysteryTarget)}</p><div>${n.mysteryOptions.map(v=>`<button type="button" class="mini-util-btn" data-mystery-recipe="${v}">${t.drinks[v]}</button>`).join("")}</div></div>`:moonRecipeBar(n)}
            ${p!==null?`<div class="live-progress-track ${e.pouringBottle?"moon-pour-zone":""}"><div class="live-progress-fill" style="width:${p}%"></div>${e.pouringBottle?`<i aria-hidden="true" style="left:74%;width:12%"></i>`:""}</div>`:""}
            ${e.unlockedUpgrades.includes("assistant")?`<button type="button" class="mini-util-btn moon-assistant" data-action="assistant-mode">${e.assistantMode==="serve"?(e.lang==="en"?"☻ A-Ching · Regular orders":"☻ 阿晴 · 常規單"):(e.lang==="en"?"❄ A-Ching · Prepare ice":"❄ 阿晴 · 預備冰杯")}</button>`:""}
          </div>
          <div class="short-tooltip">${f}</div>
          ${e.feedbackText?`<div class="feedback-toast ${e.feedbackGood?"good":"hint"}">${e.feedbackText}</div>`:""}
        </div>
      `}else e.feedbackText&&(a=`<div class="compact-recipe-dock"><div class="feedback-toast ${e.feedbackGood?"good":"hint"}">${e.feedbackText}</div></div>`);this.hudLayer.innerHTML=`
      ${h}
      <div class="hud-mid">
        ${u?`<div class="ticket-strip">${u}</div>`:""}
        ${a}
      </div>
    `,this.bindHudEvents(),e.shopOpen?(this.modalLayer.style.display="flex",this.renderShopModal(e)):e.screen==="shift_end"?(this.modalLayer.style.display="flex",this.renderShiftEndModal(e)):e.screen==="paused"?(this.modalLayer.style.display="flex",this.renderPauseModal(e)):(this.modalLayer.style.display="none",this.modalLayer.innerHTML="")}computeTooltip(e,t,n){let i=kt(e),r=Ft[t.recipeId],o=t.work;if(t.mystery&&!t.mysteryLocked)return e==="en"?"Choose a drink from the clue":"聽客人提示，揀一杯";if(t.step==="select_shaker")return i.tooltips.selectShaker;if(t.step==="close_lid")return i.tooltips.closeLid;if(t.step==="muddle")return Xt(o,r.ingredients[0])?i.tooltips.muddle:n===r.ingredients[0]?i.tooltips.pourBottleSelected(i.ingredients[r.ingredients[0]]):i.tooltips.pourBottle(i.ingredients[r.ingredients[0]]);if(t.step==="ingredients"){if(n)return r.mixMethod==="shake"?i.tooltips.pourShakerSelected(i.ingredients[n]):i.tooltips.pourBottleSelected(i.ingredients[n]);if(r.needsIce&&!o.hasIce)return r.mixMethod==="shake"?i.tooltips.addIceShaker:i.tooltips.addIce;let c=r.mixMethod==="layer"?r.ingredients[0]:r.ingredients.find(h=>!Xt(o,h));if(c)return r.mixMethod==="shake"?i.tooltips.pourShaker(i.ingredients[c]):i.tooltips.pourBottle(i.ingredients[c])}return t.step==="mix"?r.mixMethod==="shake"?i.tooltips.shakeSwipe:i.tooltips.stirCircles:t.step==="strain"?o.strainerSelected?i.tooltips.strainPour:i.tooltips.selectStrainer:t.step==="layer_pour"?i.tooltips.layerPour(i.ingredients[r.ingredients[1]]):t.step==="garnish"?i.tooltips.garnish(i.garnishes[r.garnish]):i.tooltips.serveCoaster(i.patrons[t.patronId])}computeLiveProgressPct(e,bottle){let t=e.work;if(bottle)return Math.round(moonPourValue(e.step,t,bottle)*100);return e.step==="muddle"?Math.round(t.muddleProgress*100):e.step==="mix"?Math.round(t.mixProgress*100):e.step==="strain"?Math.round(t.strainProgress*100):e.step==="layer_pour"?Math.round(t.topLayerFill*100):e.step==="ingredients"&&t.fillLevel>.01?Math.round(t.fillLevel*100):null}patchLiveMeters(e,t){for(let n of e.activeOrders){let i=this.hudLayer.querySelector(`[data-patience-uid="${n.orderUid}"]`);i&&(i.style.width=`${Math.round(n.patience*100)}%`,i.className=`patience-fill ${n.patience>.45?"good":"warm"}`)}if(t){let n=this.computeLiveProgressPct(t,e.pouringBottle),i=this.hudLayer.querySelector(".live-progress-fill");i&&n!==null&&(i.style.width=`${n}%`)}}renderShopModal(e){let t=kt(e.lang),n=e.completedShifts.length>0?Math.max(...e.completedShifts):-1,i=`
      <div class="shop-tabs">
        <button class="shop-tab ${e.shopTab==="seats"?"active":""}" data-action="shop-tab" data-tab="seats">${t.shopTabs.seats}</button>
        <button class="shop-tab ${e.shopTab==="gear"?"active":""}" data-action="shop-tab" data-tab="gear">${t.shopTabs.gear}</button>
        <button class="shop-tab ${e.shopTab==="decor"?"active":""}" data-action="shop-tab" data-tab="decor">${t.shopTabs.decor}</button>
      </div>
    `,r="";if(e.shopTab==="decor")r=zo.map(o=>{let c=e.unlockedDecorations.includes(o.id),h=e.coins>=o.price;return`
          <div class="shop-card ${c?"owned":""}">
            <div class="shop-ico">${Yn(o.id)}</div>
            <div class="shop-name">${t.decorations[o.id]}</div>
            <div class="shop-price">\u{1FA99} ${o.price}</div>
            <button class="modal-action-btn ${c?"muted":""}" data-action="buy-decor" data-id="${o.id}" ${c||!h?"disabled":""}>
              ${c?t.owned:h?t.buy:t.notEnoughCoins}
            </button>
          </div>
        `}).join("");else{let o=e.shopTab==="seats"?"seat":"gear";r=Vs.filter(h=>h.category===o).map(h=>{let u=e.unlockedUpgrades.includes(h.id),a=n>=h.minCompletedShiftIndex,l=!h.requiresUpgrade||e.unlockedUpgrades.includes(h.requiresUpgrade),d=a&&l,f=d&&e.coins>=h.price,p=t.upgrades[h.id],_=u?t.owned:d?f?t.buy:t.notEnoughCoins:p.lockHint;return`
            <div class="shop-card wide ${u?"owned":""} ${d?"":"locked"}">
              <div class="shop-ico">${Yn(h.id)}</div>
              <div class="shop-name">${p.name}</div>
              <div class="shop-desc">${p.desc}</div>
              <div class="shop-price">\u{1FA99} ${h.price}</div>
              <button class="modal-action-btn ${u?"muted":""}" data-action="buy-upgrade" data-id="${h.id}" ${u||!f?"disabled":""}>
                ${_}
              </button>
            </div>
          `}).join("")}this.modalLayer.innerHTML=`
      <div class="cozy-modal">
        <div class="modal-head">
          <h2>${t.shop}</h2>
          <span class="modal-coins">\u{1FA99} ${e.coins}</span>
        </div>
        ${i}
        <div class="shop-grid ${e.shopTab==="decor"?"":"two-col"}">${r}</div>
        <button class="modal-close-btn" data-action="close-shop">${t.close}</button>
      </div>
    `,this.bindModalEvents()}renderShiftEndModal(e){let t=kt(e.lang),n=Nr(e.shiftIndex,e.unlockedUpgrades,e.unlockedRecipes),i=e.receipt,r=i?e.lang==="zh"?i.unlockNoteZh:i.unlockNoteEn:null;this.modalLayer.innerHTML=`
      <div class="cozy-modal receipt-modal">
        <div class="moon-crest small">${Yn("moon","#ffcf70")}</div>
        <h2>${t.receiptTitle}</h2>
        <div class="modal-sub">${t.nightLabel(e.shiftIndex+1)} \xB7 ${t.shifts[n.id]??n.id}</div>
        <div class="payout-stats receipt-paper">
          <div class="stat-row"><span>${t.drinksServed}</span><strong>${i?.drinksServed??e.shiftTotalOrders}</strong></div>
          <div class="stat-row"><span>${t.baseIncome}</span><strong>+\u{1FA99} ${i?.baseEarned??0}</strong></div>
          <div class="stat-row"><span>${t.bonusTipsEarned}</span><strong>+🪙 ${i?.bonusTipsEarned??0}</strong></div>
          ${i ? `<div class="tip-breakdown" style="display:flex;flex-wrap:wrap;gap:.3rem .75rem;justify-content:space-between;font-size:.84em">${[[t.precisionTips,i.precisionEarned],[t.favoriteTips,i.favoriteEarned],[t.rushTips,i.rushEarned],[t.assistantTips,i.assistantEarned]].filter(([,amount])=>amount>0).map(([label,amount])=>`<span>${label} +${amount}</span>`).join("")}</div>` : ""}
          <div class="receipt-divider"></div>
          <div class="stat-row total"><span>${t.tipsEarned}</span><strong>+\u{1FA99} ${i?.totalEarned??0}</strong></div>
          <div class="stat-row"><span>${t.totalCoins}</span><strong>\u{1FA99} ${e.coins}</strong></div>
        </div>
        ${r?`<div class="unlock-callout">\u2728 ${r}</div>`:""}
        <div class="saved-badge">\u2713 ${t.savedNote}</div>
        <div class="modal-btn-row">
          <button class="modal-secondary-btn" data-action="open-shop">\u{1F3EE} ${t.shop}</button>
          <button class="modal-primary-btn" data-action="next-shift">${e.shiftIndex<2?t.nextShift:t.replayShift}</button>
        </div>
      </div>
    `,this.bindModalEvents()}renderPauseModal(e){let t=kt(e.lang);this.modalLayer.innerHTML=`
      <div class="cozy-modal compact">
        <h2>${t.paused}</h2>
        <div class="pause-toggles">
          <button class="pill-btn" data-action="lang">\u7E41\u4E2D / EN</button>
          <button class="pill-btn" data-action="mute">${e.muted?"\u{1F507}":"\u{1F50A}"}</button>
        </div>
        <div class="settings-list">
          <button class="setting-row ${e.rushEnabled?"on":""}" data-action="toggle-rush">
            <span class="setting-copy">
              <strong>${t.rushMode}</strong>
              <small>${t.rushDesc}</small>
            </span>
            <span class="toggle-pill">${e.rushEnabled?"ON":"OFF"}</span>
          </button>
        </div>
        <div class="modal-btn-col">
          <button class="modal-primary-btn" data-action="resume">${t.resume}</button>
          <button class="modal-primary-btn" data-action="restart-night">${document.documentElement.lang.startsWith("en")?"Restart night":"重開今夜"}</button>
          <button class="modal-secondary-btn" data-action="open-shop">\u{1F3EE} ${t.shop}</button>
          <button class="modal-close-btn" data-action="back-title">${t.backToTitle}</button>
        </div>
      </div>
    `,this.bindModalEvents()}bindTitleEvents(){this.titleLayer.querySelector('[data-action="start"]')?.addEventListener("click",()=>this.cb.onStart()),this.titleLayer.querySelector('[data-action="lang"]')?.addEventListener("click",()=>this.cb.onToggleLang()),this.titleLayer.querySelector('[data-action="mute"]')?.addEventListener("click",()=>this.cb.onToggleMute())}bindHudEvents(){this.hudLayer.querySelectorAll("[data-mystery-recipe]").forEach(btn=>btn.addEventListener("click",()=>this.cb.onChooseMystery(btn.dataset.mysteryRecipe)));this.hudLayer.querySelector('[data-action="assistant-mode"]')?.addEventListener("click",()=>this.cb.onAssistantMode());this.hudLayer.querySelector('[data-action="lang"]')?.addEventListener("click",()=>this.cb.onToggleLang()),this.hudLayer.querySelector('[data-action="mute"]')?.addEventListener("click",()=>this.cb.onToggleMute()),this.hudLayer.querySelector('[data-action="pause"]')?.addEventListener("click",()=>this.cb.onTogglePause()),this.hudLayer.querySelector('[data-action="open-shop"]')?.addEventListener("click",()=>this.cb.onToggleShop(!0)),this.hudLayer.querySelector('[data-action="undo"]')?.addEventListener("click",()=>this.cb.onUndo()),this.hudLayer.querySelector('[data-action="reset"]')?.addEventListener("click",()=>this.cb.onReset()),this.hudLayer.querySelectorAll('[data-action="select-seat"]').forEach(e=>{e.addEventListener("click",()=>{let t=e.getAttribute("data-order-uid");if(t){this.cb.onSelectOrder(t);return}let n=Number(e.getAttribute("data-seat"));(n===0||n===1||n===2||n===3)&&this.cb.onSelectSeat(n)})})}bindModalEvents(){this.modalLayer.querySelector('[data-action="restart-night"]')?.addEventListener("click",()=>this.cb.onRestart());this.modalLayer.querySelector('[data-action="close-shop"]')?.addEventListener("click",()=>this.cb.onToggleShop(!1)),this.modalLayer.querySelector('[data-action="open-shop"]')?.addEventListener("click",()=>this.cb.onToggleShop(!0)),this.modalLayer.querySelector('[data-action="next-shift"]')?.addEventListener("click",()=>this.cb.onNextShift()),this.modalLayer.querySelector('[data-action="resume"]')?.addEventListener("click",()=>this.cb.onTogglePause()),this.modalLayer.querySelector('[data-action="back-title"]')?.addEventListener("click",()=>this.cb.onBackToTitle()),this.modalLayer.querySelector('[data-action="lang"]')?.addEventListener("click",()=>this.cb.onToggleLang()),this.modalLayer.querySelector('[data-action="mute"]')?.addEventListener("click",()=>this.cb.onToggleMute()),this.modalLayer.querySelector('[data-action="toggle-rush"]')?.addEventListener("click",()=>this.cb.onToggleRush()),this.modalLayer.querySelectorAll('[data-action="shop-tab"]').forEach(e=>{e.addEventListener("click",()=>{let t=e.getAttribute("data-tab");(t==="seats"||t==="gear"||t==="decor")&&this.cb.onSelectShopTab(t)})}),this.modalLayer.querySelectorAll('[data-action="buy-decor"]').forEach(e=>{e.addEventListener("click",()=>{let t=e.getAttribute("data-id");t&&this.cb.onBuyDecor(t)})}),this.modalLayer.querySelectorAll('[data-action="buy-upgrade"]').forEach(e=>{e.addEventListener("click",()=>{let t=e.getAttribute("data-id");t&&this.cb.onBuyUpgrade(t)})})}};function Xs(){return{ingredients:[],ingredientFills:{},iceCount:0,hasIce:!1,shakerSelected:!1,shakerLidClosed:!1,strainerSelected:!1,muddleProgress:0,mixProgress:0,strainProgress:0,fillLevel:0,topLayerFill:0,garnish:null,actionHistory:[]}}function th(s){let e=Ft[s];return e?.mixMethod==="shake"?"select_shaker":e?.mixMethod==="muddle"?"muddle":"ingredients"}var sv=[1,0,2],nh=class{scene3d;audio=new ko;ui;timer=new Sr;save=Fr();screen="title";shiftBaseEarned=0;shiftBonusTipsEarned=0;shiftPrecisionEarned=0;shiftFavoriteEarned=0;shiftRushEarned=0;shiftAssistantEarned=0;ordersCompleted=0;orderSeq=1;receipt=null;activeOrders=[];queue=[];activeOrderUid=null;servedOrderUids=new Set;nextArrivalTimer=0;activeTool=null;selectedBottle=null;pouringBottle=null;pouringOrderUid=null;pourLastWallMs=0;pourUsedSim=!1;pourSnapshotFill=0;pourSnapshotIngredients=[];isStraining=!1;strainingOrderUid=null;strainLastWallMs=0;strainUsedSim=!1;lastWallMs=0;stirAudioAccum=0;feedbackText=null;feedbackGood=!0;feedbackTimer=0;shopOpen=!1;shopTab="seats";constructor(e,t){this.audio.init(!1),this.scene3d=new qo(e,{onSelectOrder:n=>this.selectOrderByUid(n),onSelectSeat:n=>this.selectOrder(n),onSelectBottle:n=>this.selectBottle(n),onAddIce:()=>this.addIce(),onSelectShaker:()=>this.selectShaker(),onCloseShakerLid:()=>this.closeShakerLid(),onSelectStrainer:()=>this.selectStrainer(),onBottlePourStart:n=>this.startBottlePour(n),onBottlePourEnd:()=>this.stopBottlePour(),onStirAngle:n=>this.addStirAngle(n),onShakeSwing:()=>this.addShakeSwing(),onMuddlePress:()=>this.addMuddlePress(),onStrainStart:()=>this.startStrainPour(),onStrainEnd:()=>this.stopStrainPour(),onSelectGarnish:n=>this.setGarnish(n),onServeOrder:n=>this.serveOrder(n),onServeToSeat:n=>this.serveToSeat(n),onToolStateChange:n=>{this.activeTool=n}}),this.ui=new Yo(t,{onStart:()=>this.startGame(),onRestart:()=>this.restartNight(),onToggleLang:()=>this.toggleLang(),onToggleMute:()=>this.toggleMute(),onTogglePause:()=>this.togglePause(),onBackToTitle:()=>this.goToTitle(),onToggleShop:n=>this.setShopOpen(n),onSelectShopTab:n=>{this.audio.play("tap"),this.shopTab=n,this.renderUi()},onBuyDecor:n=>this.buyDecoration(n),onBuyUpgrade:n=>this.buyUpgrade(n),onToggleRush:()=>this.setRushEnabled(!this.save.rushEnabled),onSelectOrder:n=>this.selectOrderByUid(n),onSelectSeat:n=>this.selectOrder(n),onUndo:()=>this.undo(),onReset:()=>this.resetDrink(),onChooseMystery:e=>this.chooseMoonRecipe(e),onAssistantMode:()=>this.toggleMoonAssistant(),onNextShift:()=>this.nextShift()}),this.exposeGlobalHandle()}async boot(){let e=this.scene3d.loadAssets().catch(t=>{console.error("Failed to load 3D assets:",t)});this.save=await Sd(),document.documentElement.lang=this.save.lang==="zh"?"zh-Hant":"en",this.audio.setMuted(this.save.muted),this.scene3d.setLanguage(this.save.lang),this.scene3d.setShiftMood(this.save.shiftIndex),this.renderUi(),this.syncGlobalState(),await e,this.scene3d.setDecorations(this.save.unlockedDecorations),this.scene3d.setUpgrades(this.save.unlockedUpgrades),this.scene3d.setShiftMood(this.save.shiftIndex),this.screen==="title"&&this.setupShiftQueue(),this.syncVisuals(),Td(()=>this.save),this.renderUi(),this.syncGlobalState(),this.timer.connect(document),this.lastWallMs=performance.now(),requestAnimationFrame(t=>this.loop(t))}getCurrentShift(){return Nr(this.save.shiftIndex,this.save.unlockedUpgrades,this.save.unlockedRecipes)}isOrderCraftable(e){return!!(e&&e.status!=="happy_leaving"&&e.status!=="sipping_before_reorder"&&!this.servedOrderUids.has(e.orderUid))}getActiveOrder(){return this.activeOrderUid?this.activeOrders.find(e=>e.orderUid===this.activeOrderUid)??null:null}getActiveSeatIndex(){return this.getActiveOrder()?.seatIndex??null}getOrderByUid(e){return e?this.activeOrders.find(t=>t.orderUid===e)??null:null}getSeatPriority(){return this.save.unlockedUpgrades.includes("window_seat")?[1,0,2,3]:sv}setupShiftQueue(){let e=this.getCurrentShift();this.activeOrders=[],this.activeOrderUid=null,this.servedOrderUids.clear(),this.queue=e.orders.map((t,i)=>({mystery:this.save.shiftIndex>=3&&i===0&&!t.isReorder&&[t.recipeId,...Object.keys(moonClues)].some(v=>moonClues[v]&&this.save.unlockedRecipes.includes(v)),orderUid:`ord_${this.orderSeq++}`,slot:i,patronId:t.patronId,recipeId:t.recipeId,isRush:!!t.isRush,isReorder:!!t.isReorder})),this.ordersCompleted=0,this.shiftBaseEarned=0,this.shiftBonusTipsEarned=0,this.shiftPrecisionEarned=0,this.shiftFavoriteEarned=0,this.shiftRushEarned=0,this.shiftAssistantEarned=0,this.receipt=null,this.selectedBottle=null,this.scene3d.setSelectedBottle(null),this.seatNextGuestFromQueue(!0),this.save.shiftIndex>=1?(this.seatNextGuestFromQueue(!0),this.nextArrivalTimer=this.save.shiftIndex>=2?3.5:5):this.nextArrivalTimer=999}seatNextGuestFromQueue(e=!1){if(this.queue.length===0)return!1;let t=this.getCurrentShift(),n=this.queue[0];if(n.isReorder&&this.activeOrders.find(a=>a.patronId===n.patronId&&a.status!=="happy_leaving")||this.activeOrders.filter(u=>u.status!=="happy_leaving").length>=t.maxConcurrent)return!1;let r=this.getSeatPriority().find(u=>!this.activeOrders.some(a=>a.seatIndex===u));if(r===void 0)return!1;let o=this.queue.shift();if(o.mystery&&!moonClues[o.recipeId])o.recipeId=Object.keys(moonClues).find(v=>this.save.unlockedRecipes.includes(v))??o.recipeId;
 let c=Sc[o.patronId]?.favoriteRecipeId===o.recipeId,h={mystery:o.mystery,mysteryTarget:o.mystery?o.recipeId:null,mysteryLocked:!1,mysteryOptions:o.mystery?Object.keys(moonClues).filter(v=>this.save.unlockedRecipes.includes(v)).slice(0,4):[],orderUid:o.orderUid,slot:o.slot,seatIndex:r,patronId:o.patronId,recipeId:o.recipeId,patience:1,maxPatienceSec:o.isRush?55:180,isRush:o.isRush,isReorder:o.isReorder,isFavorite:c,status:e?"seated":"arriving",work:Xs(),step:th(o.recipeId),animTimer:e?0:1.1,assistantTimer:0};return this.activeOrders.push(h),this.isOrderCraftable(this.getActiveOrder())||(this.activeOrderUid=h.orderUid),!0}syncVisuals(){this.scene3d.setShiftMood(this.save.shiftIndex),this.scene3d.setDecorations(this.save.unlockedDecorations),this.scene3d.setUpgrades(this.save.unlockedUpgrades);let e=this.getActiveOrder(),t=this.isOrderCraftable(e)?e:null;this.scene3d.moonPourFill=t&&this.pouringBottle?moonPourValue(t.step,t.work,this.pouringBottle):0;this.scene3d.syncOrdersAndQueue(this.activeOrders,this.queue,t?.orderUid??null,t?.seatIndex??null),t?this.scene3d.syncDrinkVisuals(t.recipeId,t.work,t.step,this.pouringBottle,this.isStraining):this.scene3d.syncDrinkVisuals(null,Xs(),"ingredients",null,!1)}saveNow(){bd(this.save)}showFeedback(e,t,n=2.2){this.feedbackText=e,this.feedbackGood=t,this.feedbackTimer=n,this.renderUi()}startGame(){this.audio.unlockAndStartAmbience(),this.audio.play("tap"),this.screen="playing",this.shopOpen=!1,this.feedbackText=null,this.pouringBottle=null,this.pouringOrderUid=null,this.isStraining=!1,this.strainingOrderUid=null,this.selectedBottle=null,this.scene3d.setSelectedBottle(null),this.scene3d.setTitleMode(!1),this.scene3d.resetServeSlide(),this.setupShiftQueue(),this.syncVisuals(),this.renderUi(),this.syncGlobalState()}confirmShiftReset(restart){
 const en=this.save.lang==="en";
 const question=restart?(en?"Restart this night?":"重開今夜？"):(en?"Return to the title?":"返回主畫面？");
 const rule=en?" Banked coins, decorations and upgrades stay. In-progress drinks and this attempt’s receipt reset. A paid order cannot pay again.":" 已入帳嘅收入、裝飾同升級會保留。未完成飲品同今次收據會重置；已收錢嘅訂單唔會再派錢。";
 return window.confirm(question+rule);
}
restartNight(){if(this.screen==="paused"&&this.confirmShiftReset(true))this.startGame()}
goToTitle(){if(this.screen==="paused"&&!this.confirmShiftReset(false))return;
this.audio.play("tap"),this.stopBottlePour(),this.stopStrainPour(),this.screen="title",this.shopOpen=!1,this.scene3d.setTitleMode(!0),this.renderUi()}toggleLang(){this.audio.play("tap"),this.setLang(this.save.lang==="zh"?"en":"zh")}setLang(e){this.save.lang=e,document.documentElement.lang=e==="zh"?"zh-Hant":"en",this.scene3d.setLanguage(e),this.saveNow(),this.renderUi()}setRushEnabled(e){this.audio.play("tap"),this.save.rushEnabled=e,this.saveNow(),this.renderUi()}toggleMute(){this.save.muted=!this.save.muted,this.audio.setMuted(this.save.muted),this.save.muted||(this.audio.unlockAndStartAmbience(),this.audio.play("tap")),this.saveNow(),this.renderUi()}togglePause(){this.screen==="playing"?(this.stopBottlePour(),this.stopStrainPour(),this.audio.play("tap"),this.screen="paused",this.renderUi()):this.screen==="paused"&&(this.audio.play("tap"),this.screen="playing",this.shopOpen=!1,this.renderUi())}setShopOpen(e){this.audio.play("tap"),this.stopBottlePour(),this.stopStrainPour(),this.shopOpen=e,this.renderUi()}buyDecoration(e){let t=zo.find(n=>n.id===e);return!t||this.save.unlockedDecorations.includes(e)||this.save.coins<t.price?!1:(this.save.coins-=t.price,this.save.unlockedDecorations.push(e),this.audio.play("coin"),this.scene3d.setDecorations(this.save.unlockedDecorations),this.scene3d.triggerCelebrationSparkles(new R(0,1.5,-.5)),this.saveNow(),this.renderUi(),this.syncGlobalState(),!0)}buyUpgrade(e){let t=Vs.find(i=>i.id===e);return!t||this.save.unlockedUpgrades.includes(e)||(this.save.completedShifts.length>0?Math.max(...this.save.completedShifts):-1)<t.minCompletedShiftIndex||t.requiresUpgrade&&!this.save.unlockedUpgrades.includes(t.requiresUpgrade)||this.save.coins<t.price?!1:(this.save.coins-=t.price,this.save.unlockedUpgrades.push(e),t.unlocksRecipe&&!this.save.unlockedRecipes.includes(t.unlocksRecipe)&&this.save.unlockedRecipes.push(t.unlocksRecipe),this.audio.play("serve_good"),this.audio.play("coin"),this.scene3d.setUpgrades(this.save.unlockedUpgrades),this.scene3d.triggerCelebrationSparkles(new R(1.4,1.5,-.5)),this.saveNow(),this.renderUi(),this.syncGlobalState(),!0)}selectOrderByUid(e){if(this.screen!=="playing"||this.shopOpen)return;let t=this.activeOrders.find(n=>n.orderUid===e&&this.isOrderCraftable(n));if(t){if(this.activeOrderUid===t.orderUid){t.step==="serve"&&this.serveOrder(t.orderUid);return}this.stopBottlePour(),this.stopStrainPour(),this.selectedBottle=null,this.scene3d.setSelectedBottle(null),this.audio.play("tap"),this.activeOrderUid=t.orderUid,this.scene3d.resetServeSlide(),this.feedbackText=null,this.syncVisuals(),this.renderUi(),this.syncGlobalState()}}selectOrder(e){if(this.screen!=="playing"||this.shopOpen)return;let t=this.activeOrders.find(n=>n.seatIndex===e&&this.isOrderCraftable(n));t&&this.selectOrderByUid(t.orderUid)}chooseMoonRecipe(e){const t=this.getActiveOrder();if(this.screen!=="playing"||this.shopOpen||!t?.mystery||t.mysteryLocked||!t.mysteryOptions.includes(e))return;this.stopBottlePour();t.recipeId=e;t.step=th(e);t.work=Xs();t.mysteryLocked=!0;this.scene3d.resetServeSlide();this.syncVisuals();this.renderUi();this.syncGlobalState()}
toggleMoonAssistant(){if(!this.save.unlockedUpgrades.includes("assistant"))return;this.save.assistantMode=this.save.assistantMode==="serve"?"ice":"serve";this.saveNow();this.renderUi()}
moonQuickMeasure(e){const t=this.getActiveOrder();if(!e||!t||t.mystery&&!t.mysteryLocked||this.screen!=="playing"||this.shopOpen||this.save.shiftIndex<3||!this.save.unlockedUpgrades.includes("precision_spout")||t.step!=="ingredients"||!Ft[t.recipeId].ingredients.includes(e)||Xt(t.work,e)||this.pouringBottle)return false;const now=performance.now(),key=t.orderUid+":"+e;if(this.quickKey!==key||now-this.quickAt>420){this.quickAt=now;this.quickKey=key;return false}this.quickKey=null;const w=t.work;w.actionHistory.push({type:"ingredient",id:e,prevIngredientFill:w.ingredientFills[e]??0,prevIngredients:[...w.ingredients]});w.ingredientFills[e]=.8;if(!w.ingredients.includes(e))w.ingredients.push(e);Bo(Ft[t.recipeId],w);this.audio.play("pour");this.selectedBottle=null;this.scene3d.setSelectedBottle(null);this.advanceOrderStepIfReady(t);this.syncVisuals();this.renderUi();this.syncGlobalState();return true}
selectBottle(e){if(this.moonQuickMeasure(e))return;this.screen!=="playing"||this.shopOpen||(this.selectedBottle=e,this.scene3d.setSelectedBottle(e),e&&(this.audio.unlockAndStartAmbience(),this.audio.play("tap")),this.syncVisuals(),this.renderUi(),this.syncGlobalState())}selectShaker(){if(this.screen!=="playing"||this.shopOpen)return;let e=this.getActiveOrder();!e||e.step!=="select_shaker"||(this.audio.unlockAndStartAmbience(),this.audio.play("tap"),e.work.actionHistory.push({type:"select_shaker",prev:e.work.shakerSelected}),e.work.shakerSelected=!0,e.work.shakerLidClosed=!1,this.advanceOrderStepIfReady(e),this.syncVisuals(),this.renderUi(),this.syncGlobalState())}closeShakerLid(){if(this.screen!=="playing"||this.shopOpen)return;let e=this.getActiveOrder();!e||e.step!=="close_lid"||(this.audio.unlockAndStartAmbience(),this.audio.play("ice_clink"),e.work.actionHistory.push({type:"close_lid",prev:e.work.shakerLidClosed}),e.work.shakerLidClosed=!0,this.advanceOrderStepIfReady(e),this.syncVisuals(),this.renderUi(),this.syncGlobalState())}selectStrainer(){if(this.screen!=="playing"||this.shopOpen)return;let e=this.getActiveOrder();!e||e.step!=="strain"||e.work.strainerSelected||(this.audio.unlockAndStartAmbience(),this.audio.play("tap"),e.work.actionHistory.push({type:"select_strainer",prev:e.work.strainerSelected}),e.work.strainerSelected=!0,this.syncVisuals(),this.renderUi(),this.syncGlobalState())}addIce(){if(this.screen!=="playing"||this.shopOpen)return;let e=this.getActiveOrder();!e||e.mystery&&!e.mysteryLocked||e.status==="happy_leaving"||e.status==="sipping_before_reorder"||e.step!=="ingredients"&&e.step!=="muddle"||e.work.iceCount>=3||(this.audio.unlockAndStartAmbience(),this.audio.play("ice_clink"),e.work.actionHistory.push({type:"ice",prevCount:e.work.iceCount}),e.work.iceCount=Math.min(3,e.work.iceCount+1),e.work.hasIce=!0,this.advanceOrderStepIfReady(e),this.syncVisuals(),this.renderUi(),this.syncGlobalState())}startBottlePour(e){if(this.screen!=="playing"||this.shopOpen)return;let t=this.getActiveOrder();!t||t.mystery&&!t.mysteryLocked||t.status==="happy_leaving"||t.status==="sipping_before_reorder"||t.step!=="ingredients"&&t.step!=="muddle"&&t.step!=="layer_pour"||this.pouringBottle===e&&this.pouringOrderUid===t.orderUid||(this.pouringBottle&&this.stopBottlePour(),this.audio.unlockAndStartAmbience(),this.selectedBottle=e,this.scene3d.setSelectedBottle(e),this.pouringBottle=e,this.pouringOrderUid=t.orderUid,this.pourLastWallMs=performance.now(),this.pourUsedSim=!1,this.pourSnapshotFill=t.work.ingredientFills[e]??0,this.pourSnapshotIngredients=[...t.work.ingredients],this.audio.setPouring(!0),this.syncVisuals(),this.renderUi())}toggleCupPour(){this.pouringBottle?this.stopBottlePour():this.selectedBottle&&this.startBottlePour(this.selectedBottle)}stopBottlePour(){if(!this.pouringBottle||(this.pourUsedSim||this.advancePourByRealTime(void 0,!0),!this.pouringBottle))return;let e=this.pouringBottle,t=this.pouringOrderUid;this.pouringBottle=null,this.pouringOrderUid=null,this.audio.setPouring(!1);let n=this.getOrderByUid(t);if(n&&n.status!=="happy_leaving"&&n.status!=="sipping_before_reorder"){let i=Ft[n.recipeId];(n.work.ingredientFills[e]??0)>this.pourSnapshotFill+.02&&(n.work.ingredients.includes(e)||n.work.ingredients.push(e),n.work.actionHistory.push({type:"ingredient",id:e,prevIngredientFill:this.pourSnapshotFill,prevIngredients:this.pourSnapshotIngredients}),Bo(i,n.work)),Xt(n.work,e)&&(this.selectedBottle===e&&(this.selectedBottle=null,this.scene3d.setSelectedBottle(null)),i.ingredients.includes(e)||this.showFeedback(kt(this.save.lang).feedback.wrongIngredient,!1,2)),this.advanceOrderStepIfReady(n)}this.syncVisuals(),this.renderUi(),this.syncGlobalState()}advancePourByRealTime(e,t=!1){if(!this.pouringBottle||this.screen!=="playing")return;let n=this.getOrderByUid(this.pouringOrderUid);if(!n||n.status==="happy_leaving"||n.status==="sipping_before_reorder"){this.pouringBottle=null,this.pouringOrderUid=null,this.audio.setPouring(!1);return}e!==void 0&&(this.pourUsedSim=!0);let i=performance.now(),r=e!==void 0?e:Math.min(Math.max((i-this.pourLastWallMs)/1e3,0),2);if(this.pourLastWallMs=i,r<=0)return;let o=Ft[n.recipeId],c=this.pouringBottle,h=n.work.ingredientFills[c]??0,u=n.step==="layer_pour"?.65:.9,a=Math.min(1,h+r*u);if(n.work.ingredientFills[c]=a,!n.work.ingredients.includes(c)&&a>.08&&n.work.ingredients.push(c),Bo(o,n.work),!t&&a>=.99){this.stopBottlePour();return}t||(this.syncVisuals(),this.renderUi())}addStirAngle(e){if(this.screen!=="playing"||this.shopOpen)return;let t=this.getActiveOrder();if(!t||t.step!=="mix"||Ft[t.recipeId].mixMethod!=="stir")return;this.audio.unlockAndStartAmbience();let i=t.work.mixProgress,r=Math.PI*2.9;t.work.mixProgress=Math.min(1,t.work.mixProgress+e/r),i===0&&t.work.mixProgress>0&&t.work.actionHistory.push({type:"mix",prev:0}),this.stirAudioAccum+=e,this.stirAudioAccum>=1.2&&(this.stirAudioAccum=0,this.audio.play("stir")),i<1&&t.work.mixProgress>=.99&&(this.audio.play("garnish"),this.scene3d.triggerStirSuccessFeedback(),this.showFeedback(kt(this.save.lang).feedback.stirDone,!0,1.5)),this.advanceOrderStepIfReady(t),this.syncVisuals(),this.renderUi(),this.syncGlobalState()}addShakeSwing(){if(this.screen!=="playing"||this.shopOpen)return;let e=this.getActiveOrder();if(e&&e.step==="strain"&&Ft[e.recipeId].mixMethod==="shake"){e.work.extraShakeSwings=(e.work.extraShakeSwings??0)+1;return}if(!e||e.step!=="mix"||Ft[e.recipeId].mixMethod!=="shake")return;this.audio.unlockAndStartAmbience();let n=e.work.mixProgress;e.work.mixProgress=Math.min(1,e.work.mixProgress+.26),n===0&&e.work.actionHistory.push({type:"mix",prev:0}),this.audio.play("shake"),n<1&&e.work.mixProgress>=.99&&(this.scene3d.triggerShakeSuccessFeedback(),this.showFeedback(kt(this.save.lang).feedback.shakeDone,!0,1.6)),this.advanceOrderStepIfReady(e),this.syncVisuals(),this.renderUi(),this.syncGlobalState()}addMuddlePress(){if(this.screen!=="playing"||this.shopOpen)return;let e=this.getActiveOrder();if(!e||e.step!=="muddle")return;this.audio.unlockAndStartAmbience();let t=e.work.muddleProgress;e.work.muddleProgress=Math.min(1,e.work.muddleProgress+.34),t===0&&e.work.actionHistory.push({type:"muddle",prev:0}),this.audio.play("tap"),this.advanceOrderStepIfReady(e),this.syncVisuals(),this.renderUi(),this.syncGlobalState()}startStrainPour(){if(this.screen!=="playing"||this.shopOpen)return;let e=this.getActiveOrder();if(!(!e||e.step!=="strain")){if(!e.work.strainerSelected){this.selectStrainer();return}this.audio.unlockAndStartAmbience(),this.isStraining=!0,this.strainingOrderUid=e.orderUid,this.strainLastWallMs=performance.now(),this.strainUsedSim=!1,this.audio.setPouring(!0),this.syncVisuals(),this.renderUi()}}stopStrainPour(){if(!this.isStraining||(this.strainUsedSim||this.advanceStrainByRealTime(void 0,!0),!this.isStraining))return;let e=this.strainingOrderUid;this.isStraining=!1,this.strainingOrderUid=null,this.audio.setPouring(!1);let t=this.getOrderByUid(e);t&&t.step==="strain"&&this.advanceOrderStepIfReady(t),this.syncVisuals(),this.renderUi(),this.syncGlobalState()}advanceStrainByRealTime(e,t=!1){if(!this.isStraining||this.screen!=="playing")return;let n=this.getOrderByUid(this.strainingOrderUid);if(!n||n.step!=="strain"){this.isStraining=!1,this.strainingOrderUid=null,this.audio.setPouring(!1);return}e!==void 0&&(this.strainUsedSim=!0);let i=performance.now(),r=e!==void 0?e:Math.min(Math.max((i-this.strainLastWallMs)/1e3,0),2);if(this.strainLastWallMs=i,r<=0)return;let o=n.work.strainProgress;if(n.work.strainProgress=Math.min(1,n.work.strainProgress+r*.92),o===0&&n.work.strainProgress>0&&n.work.actionHistory.push({type:"strain",prev:0}),!t&&n.work.strainProgress>=.96){n.work.strainProgress=1,this.stopStrainPour();return}t||(this.syncVisuals(),this.renderUi())}setGarnish(e){if(this.screen!=="playing"||this.shopOpen)return;let t=this.getActiveOrder();!t||t.status==="happy_leaving"||t.status==="sipping_before_reorder"||t.step!=="garnish"&&t.step!=="serve"||(this.audio.unlockAndStartAmbience(),this.audio.play("garnish"),t.work.actionHistory.push({type:"garnish",prev:t.work.garnish}),t.work.garnish=e,t.step="serve",this.syncVisuals(),this.renderUi(),this.syncGlobalState())}advanceOrderStepIfReady(e){let t=Ft[e.recipeId],n=e.work;if(e.step==="select_shaker"){n.shakerSelected&&(e.step="ingredients");return}if(e.step==="muddle"){Xt(n,t.ingredients[0])&&n.muddleProgress>=.99&&(e.step="ingredients");return}if(e.step==="ingredients"){if(t.mixMethod==="layer"){(!t.needsIce||n.hasIce)&&Xt(n,t.ingredients[0])&&(e.step="layer_pour");return}t.ingredients.every(r=>Xt(n,r))&&(!t.needsIce||n.hasIce)&&(t.mixMethod==="shake"?e.step=n.shakerLidClosed?"mix":"close_lid":t.mixMethod==="build"||t.mixMethod==="muddle"?e.step="garnish":e.step="mix");return}if(e.step==="close_lid"){n.shakerLidClosed&&(e.step="mix");return}if(e.step==="mix"){n.mixProgress>=.99&&(n.mixProgress=1,e.step=t.mixMethod==="shake"?"strain":"garnish");return}if(e.step==="strain"){n.strainProgress>=.72&&(e.step="garnish");return}e.step==="layer_pour"&&Xt(n,t.ingredients[1])&&(e.step="garnish")}completeOrderServe(e,t=!1){if(this.servedOrderUids.has(e.orderUid))return;this.servedOrderUids.add(e.orderUid);let n=Ft[e.recipeId],i=e.work,r=kt(this.save.lang),o=n.baseTip,grade=t?"standard":moonQuality(n,i,vd),precision=t||grade==="off"?0:grade==="perfect"?6:2,mysteryMatched=!t&&e.mystery&&e.recipeId===e.mysteryTarget,favorite=mysteryMatched?9:!t&&e.isFavorite&&!e.mystery?6:0,rush=!t&&e.isRush&&this.save.rushEnabled&&e.patience>.45?5:0,assistant=t?2:0,c=precision+favorite+rush+assistant;
const paymentId=Number.isInteger(e.slot)&&e.slot>=0&&e.slot<20?this.save.shiftIndex+":"+e.slot:null;
this.save.paidOrders??=[];
// Old completed nights already paid, even if the previous build did not record individual tickets.
const isFirstPayment=paymentId===null||(!(this.save.completedShifts??[]).includes(this.save.shiftIndex)&&!this.save.paidOrders.includes(paymentId));
if(isFirstPayment&&paymentId!==null)this.save.paidOrders.push(paymentId);
if(isFirstPayment&&favorite&&!this.save.patronFavoritesFound.includes(e.patronId))this.save.patronFavoritesFound.push(e.patronId);
const h=isFirstPayment?o+c:0;
if(isFirstPayment){
 this.shiftPrecisionEarned+=precision;this.shiftFavoriteEarned+=favorite;this.shiftRushEarned+=rush;this.shiftAssistantEarned+=assistant;
 this.save.coins+=h;this.shiftBaseEarned+=o;this.shiftBonusTipsEarned+=c;this.save.totalDrinksServed+=1;
 this.save.patronVisits[e.patronId]=(this.save.patronVisits[e.patronId]??0)+1;
}
this.ordersCompleted+=1;this.saveNow();let u=this.queue.findIndex(a=>a.isReorder&&a.patronId===e.patronId);if(u!==-1&&!t){let a=this.queue.splice(u,1)[0];e.status="sipping_before_reorder",e.animTimer=1.65,e.pendingReorderRecipeId=a.recipeId,e.pendingReorderSlot=a.slot}else e.status="happy_leaving",e.animTimer=1.55;if(this.save.shiftIndex===0&&this.ordersCompleted===1&&(this.nextArrivalTimer=.8),this.activeOrderUid===e.orderUid){let a=this.activeOrders.find(l=>l.orderUid!==e.orderUid&&this.isOrderCraftable(l));this.activeOrderUid=a?a.orderUid:null}if(this.audio.play("serve_good"),isFirstPayment&&setTimeout(()=>this.audio.play("coin"),180),!isFirstPayment){this.scene3d.triggerSeatReaction(e.seatIndex,"happy");this.showFeedback(this.save.lang==="en"?"Already paid":"呢張單已入帳",!0,2.1)}else if(t)this.scene3d.triggerAssistantServe(e.seatIndex),this.scene3d.triggerSeatReaction(e.seatIndex,"happy"),this.showFeedback(`${r.assistantServing(r.patrons[e.patronId])} +\u{1FA99}${h}`,!0,2.2);else{this.scene3d.triggerSeatReaction(e.seatIndex,"happy");let a=mysteryMatched?`${this.save.lang==="en"?"That’s exactly what I needed.":"啱晒，正係想飲呢杯。"} +\u{1FA99}${h}`:e.isFavorite&&!e.mystery?`${r.feedback.favorite} +\u{1FA99}${h}`:`${grade==="perfect"?r.feedback.perfect:rush?r.feedback.quick:r.feedback.good} +\u{1FA99}${h}`;this.showFeedback(`${a} · ${moonGradeLabel(this.save.lang,grade)}`,grade!=="off",2.1)}this.selectedBottle=null,this.scene3d.setSelectedBottle(null),this.syncVisuals(),this.renderUi(),this.syncGlobalState()}serveOrder(e){if(this.screen!=="playing"||this.shopOpen||!e||this.servedOrderUids.has(e))return!1;let t=this.getActiveOrder();if(!this.isOrderCraftable(t))return!1;let n=kt(this.save.lang),i=this.activeOrders.find(h=>h.orderUid===e&&this.isOrderCraftable(h));if(!i||i.orderUid!==t.orderUid)return this.audio.play("undo"),i&&this.scene3d.triggerSeatReaction(i.seatIndex,"curious"),this.showFeedback(n.feedback.wrongGuest,!1,2.2),this.scene3d.resetServeSlide(),!1;let r=Ft[t.recipeId],o=t.work;return r.ingredients.every(h=>Xt(o,h))?r.needsIce&&!o.hasIce?(this.audio.play("undo"),this.scene3d.triggerSeatReaction(t.seatIndex,"curious"),this.showFeedback(n.feedback.missingIce,!1,2.3),this.scene3d.resetServeSlide(),!1):r.mixMethod==="muddle"&&o.muddleProgress<.85?(this.audio.play("undo"),this.showFeedback(n.feedback.needsMuddle,!1,2.3),this.scene3d.resetServeSlide(),!1):r.mixMethod==="shake"&&!o.shakerLidClosed?(this.audio.play("undo"),this.showFeedback(n.feedback.needsLid,!1,2.3),this.scene3d.resetServeSlide(),!1):(r.mixMethod==="stir"||r.mixMethod==="shake")&&o.mixProgress<.85?(this.audio.play("undo"),this.showFeedback(n.feedback.needsMix,!1,2.3),this.scene3d.resetServeSlide(),!1):r.mixMethod==="shake"&&o.strainProgress<.7?(this.audio.play("undo"),this.showFeedback(n.feedback.needsStrain,!1,2.3),this.scene3d.resetServeSlide(),!1):r.mixMethod==="layer"&&!Xt(o,r.ingredients[1])?(this.audio.play("undo"),this.showFeedback(n.feedback.needsPour,!1,2.3),this.scene3d.resetServeSlide(),!1):o.garnish!==r.garnish?(this.audio.play("undo"),this.scene3d.triggerSeatReaction(t.seatIndex,"curious"),this.showFeedback(n.feedback.wrongGarnish,!1,2.3),this.scene3d.resetServeSlide(),!1):t.step!=="serve"?(this.scene3d.resetServeSlide(),!1):(this.stopBottlePour(),this.stopStrainPour(),this.completeOrderServe(t,!1),!0):(this.audio.play("undo"),this.scene3d.triggerSeatReaction(t.seatIndex,"curious"),this.showFeedback(n.feedback.wrongIngredient,!1,2.3),this.scene3d.resetServeSlide(),!1)}serveToSeat(e){if(this.screen!=="playing"||this.shopOpen)return!1;let t=this.activeOrders.find(n=>n.seatIndex===e&&this.isOrderCraftable(n));return t?this.serveOrder(t.orderUid):(this.isOrderCraftable(this.getActiveOrder())&&(this.audio.play("undo"),this.showFeedback(kt(this.save.lang).feedback.wrongGuest,!1,2.2),this.scene3d.resetServeSlide()),!1)}undo(){if(this.screen!=="playing")return;let e=this.getActiveOrder();if(!e||e.status==="happy_leaving"||e.status==="sipping_before_reorder")return;this.stopBottlePour(),this.stopStrainPour();let t=e.work.actionHistory.pop();if(!t){this.resetDrink();return}this.audio.play("undo");let n=e.work,i=Ft[e.recipeId];t.type==="garnish"?(n.garnish=t.prev,e.step="garnish"):t.type==="strain"?(n.strainProgress=t.prev,e.step="strain"):t.type==="select_strainer"?(n.strainerSelected=t.prev,e.step="strain"):t.type==="mix"?(n.mixProgress=t.prev,e.step="mix"):t.type==="close_lid"?(n.shakerLidClosed=t.prev,e.step="close_lid"):t.type==="select_shaker"?(n.shakerSelected=t.prev,e.step="select_shaker"):t.type==="muddle"?(n.muddleProgress=t.prev,e.step="muddle"):t.type==="ice"?(n.iceCount=t.prevCount,n.hasIce=n.iceCount>0,e.step="ingredients"):t.type==="ingredient"&&(t.prevIngredientFill<=0?delete n.ingredientFills[t.id]:n.ingredientFills[t.id]=t.prevIngredientFill,n.ingredients=[...t.prevIngredients],Bo(i,n),e.step=i.mixMethod==="muddle"&&n.muddleProgress<.99?"muddle":"ingredients"),this.feedbackText=null,this.syncVisuals(),this.renderUi(),this.syncGlobalState()}resetDrink(){if(this.screen!=="playing")return;let e=this.getActiveOrder();!e||e.status==="happy_leaving"||e.status==="sipping_before_reorder"||(this.stopBottlePour(),this.stopStrainPour(),this.selectedBottle=null,this.scene3d.setSelectedBottle(null),this.audio.play("undo"),e.work=Xs(),e.step=th(e.recipeId),this.feedbackText=null,this.scene3d.resetServeSlide(),this.syncVisuals(),this.renderUi(),this.syncGlobalState())}nextShift(){this.audio.play("tap"),this.save.shiftIndex+=1,this.saveNow(),this.startGame()}resetSave(){Md(),this.save=Fr(),this.scene3d.setLanguage(this.save.lang),this.scene3d.setDecorations([]),this.scene3d.setUpgrades([]),this.startGame()}buildShiftReceipt(){let e=this.save.shiftIndex,t=this.save.unlockedUpgrades.includes("window_seat"),n=null,i=null;return e===0?(n="\u5C0F\u5E97\u5347\u7D1A\u958B\u653E\uFF1A\u80E1\u6843\u6728\u6417\u68D2\u7D44\u3001\u6708\u5F71\u7D19\u71C8\uFF1B\u7B2C 2 \u591C\u5C07\u89E3\u9396\u5427\u5319\u652A\u62CC\uFF01",i="Shop unlocked: Walnut Muddle Kit & Moon Lantern; Night 2 brings Stirred drinks!"):e===1?(n="\u5C0F\u5E97\u5347\u7D1A\u958B\u653E\uFF1A\u7DE9\u659F\u7D30\u5634\uFF1B\u7B2C 3 \u591C\u5C07\u89E3\u9396\u6416\u76EA\u7279\u8ABF\uFF01",i="Shop unlocked: Precision Pourer; Night 3 brings Shaken Specials!"):e===2&&!t?(n="\u5DF2\u9054\u6210\u7B2C 3 \u591C\uFF01\u5C0F\u5E97\u5347\u7D1A\u5DF2\u958B\u653E\u300C\u9760\u7A97\u96C5\u5EA7\u300D\uFF08\u65B0\u589E\u7B2C 4 \u500B\u771F\u5BE6\u5EA7\u4F4D\uFF09\uFF01",i='Night 3 Complete! "Window Seat" (real 4th seat) is now ready in the Shop!'):t&&!this.save.unlockedUpgrades.includes("assistant")&&(n="\u9760\u7A97\u96C5\u5EA7\u71DF\u696D\u4E2D\uFF01\u5B58\u5920\u5C0F\u8CBB\u53EF\u8058\u8ACB\u300C\u898B\u7FD2\u8ABF\u9152\u5E2B\u963F\u6674\u300D\u5E6B\u5FD9\u9001\u51FA\u5E38\u898F\u98F2\u54C1",i="Window Seat active! Hire Assistant Ching in the Shop to auto-serve regular drinks"),{shiftIndex:e,drinksServed:this.ordersCompleted,baseEarned:this.shiftBaseEarned,bonusTipsEarned:this.shiftBonusTipsEarned,precisionEarned:this.shiftPrecisionEarned,favoriteEarned:this.shiftFavoriteEarned,rushEarned:this.shiftRushEarned,assistantEarned:this.shiftAssistantEarned,totalEarned:this.shiftBaseEarned+this.shiftBonusTipsEarned,totalCoins:this.save.coins,unlockNoteZh:n,unlockNoteEn:i}}stepSimulation(e,t){if(this.pouringBottle&&this.advancePourByRealTime(t),this.isStraining&&this.advanceStrainByRealTime(t),this.feedbackTimer>0&&(this.feedbackTimer=Math.max(0,this.feedbackTimer-e),this.feedbackTimer<=0&&this.feedbackText&&(this.feedbackText=null,this.renderUi())),this.screen==="playing"&&!this.shopOpen){let n=!1,i=kt(this.save.lang);this.queue.length>0&&(this.nextArrivalTimer-=e,this.nextArrivalTimer<=0&&(this.seatNextGuestFromQueue(!1)?(n=!0,this.nextArrivalTimer=5):this.nextArrivalTimer=1.4));let r=this.save.unlockedUpgrades.includes("assistant");for(let h=this.activeOrders.length-1;h>=0;h--){let u=this.activeOrders[h];if(u.status==="arriving")u.animTimer-=e,u.animTimer<=0&&(u.status="seated",n=!0);else if(u.status==="sipping_before_reorder")u.animTimer-=e,u.animTimer<=0&&u.pendingReorderRecipeId&&(u.orderUid=`ord_${this.orderSeq++}`,u.recipeId=u.pendingReorderRecipeId,u.slot=u.pendingReorderSlot,u.pendingReorderRecipeId=void 0,u.pendingReorderSlot=void 0,u.mystery=!1,u.mysteryTarget=null,u.isReorder=!0,u.isFavorite=Sc[u.patronId]?.favoriteRecipeId===u.recipeId,u.status="seated",u.work=Xs(),u.step=th(u.recipeId),u.patience=1,u.assistantTimer=0,this.activeOrderUid=u.orderUid,this.scene3d.resetServeSlide(),this.showFeedback(i.feedback.reorderArrived(i.patrons[u.patronId]),!0,2.2),n=!0);else if(u.status==="happy_leaving"){if(u.animTimer-=e,u.animTimer<=0){let a=this.activeOrderUid===u.orderUid;if(this.activeOrders.splice(h,1),n=!0,this.seatNextGuestFromQueue(!1),a||!this.isOrderCraftable(this.getActiveOrder())){let l=this.activeOrders.find(d=>this.isOrderCraftable(d));this.activeOrderUid=l?l.orderUid:null,this.scene3d.resetServeSlide()}}}else if(u.status==="seated"){u.isRush&&this.save.rushEnabled&&(u.patience=Math.max(.18,u.patience-e/u.maxPatienceSec));let a=Ft[u.recipeId],l=a&&(a.mixMethod==="build"||a.mixMethod==="stir"),d=u.orderUid===this.activeOrderUid&&(u.work.hasIce||u.work.ingredients.length>0||u.work.mixProgress>0);if(r&&!u.mystery){
       if(this.save.assistantMode==="serve"&&l&&!d&&u.orderUid!==this.activeOrderUid){u.assistantTimer+=e;if(u.assistantTimer>=4.2){this.completeOrderServe(u,!0);n=!0}}
       else if(this.save.assistantMode!=="serve"&&a?.needsIce&&!u.work.hasIce&&u.orderUid!==this.activeOrderUid&&u.step==="ingredients"&&!u.work.ingredients.length){u.assistantTimer+=e;if(u.assistantTimer>=2.5){u.work.hasIce=!0;u.work.iceCount=1;u.work.actionHistory.push({type:"ice",prevCount:0});this.advanceOrderStepIfReady(u);n=!0}}
       else u.assistantTimer=0;
     }}}let o=this.getActiveOrder();if(!this.isOrderCraftable(o)){let h=this.activeOrders.find(u=>this.isOrderCraftable(u));h&&(this.activeOrderUid=h.orderUid,this.scene3d.resetServeSlide(),n=!0)}let c=this.getCurrentShift();this.ordersCompleted>=c.orders.length&&this.activeOrders.length===0&&(this.save.completedShifts.includes(this.save.shiftIndex)||this.save.completedShifts.push(this.save.shiftIndex),this.receipt=this.buildShiftReceipt(),this.saveNow(),this.screen="shift_end",n=!0),n&&this.syncVisuals(),this.renderUi()}this.scene3d.update(e),this.syncGlobalState()}loop(e){this.timer.update(e);let t=Math.min(this.timer.getDelta(),.05),n=performance.now();this.lastWallMs=n,this.stepSimulation(t),this.scene3d.render(),requestAnimationFrame(i=>this.loop(i))}renderUi(){let e=this.getCurrentShift(),t=this.activeOrders.some(i=>i.isRush&&this.isOrderCraftable(i));this.scene3d.setPlaquesVisible(this.screen==="playing"&&!this.shopOpen);let n=this.isOrderCraftable(this.getActiveOrder())?this.getActiveOrder():null;this.ui.render({screen:this.screen,lang:this.save.lang,muted:this.save.muted,rushEnabled:this.save.rushEnabled,coins:this.save.coins,shiftIndex:this.save.shiftIndex,completedShifts:this.save.completedShifts,ordersCompleted:this.ordersCompleted,shiftTotalOrders:e.orders.length,hasSaveProgress:this.save.totalDrinksServed>0||this.save.coins>0||this.save.shiftIndex>0,assistantMode:this.save.assistantMode,activeOrders:this.activeOrders,activeOrderUid:n?.orderUid??null,activeSeatIndex:n?.seatIndex??null,queueCount:this.queue.length,isRushActive:t,activeTool:this.activeTool,selectedBottle:this.selectedBottle,pouringBottle:this.pouringBottle,isStraining:this.isStraining,feedbackText:this.feedbackText,feedbackGood:this.feedbackGood,unlockedDecorations:this.save.unlockedDecorations,unlockedUpgrades:this.save.unlockedUpgrades,unlockedRecipes:this.save.unlockedRecipes,shopOpen:this.shopOpen,shopTab:this.shopTab,receipt:this.receipt})}syncGlobalState(){if(!window.game)return;let e=this.isOrderCraftable(this.getActiveOrder())?this.getActiveOrder():null,t=this.getCurrentShift(),n=this.activeOrders.some(i=>i.isRush&&this.isOrderCraftable(i));window.game.state={screen:this.screen,step:e?.step??"ingredients",score:this.save.coins,coins:this.save.coins,shiftIndex:this.save.shiftIndex,ordersCompleted:this.ordersCompleted,shiftTotalOrders:t.orders.length,activeOrderUid:e?.orderUid??null,activeTicketId:e?.orderUid??null,activeSeatIndex:e?.seatIndex??null,activeRecipeId:e?.recipeId??null,activeOrdersCount:this.activeOrders.filter(i=>i.status!=="happy_leaving").length,queueCount:this.queue.length,isRushActive:n,selectedBottle:this.selectedBottle,pouringBottle:this.pouringBottle,isStraining:this.isStraining,windowSeatUnlocked:this.save.unlockedUpgrades.includes("window_seat"),assistantUnlocked:this.save.unlockedUpgrades.includes("assistant"),activeOrders:this.activeOrders.map(i=>({orderUid:i.orderUid,ticketId:i.orderUid,seatIndex:i.seatIndex,patronId:i.patronId,recipeId:i.mystery&&!i.mysteryLocked?null:i.recipeId,mystery:!!i.mystery,mysteryLocked:!!i.mysteryLocked,step:i.step,patience:Math.round(i.patience*100)/100,isRush:i.isRush,isReorder:i.isReorder,isFavorite:i.isFavorite,status:i.status,work:{hasIce:i.work.hasIce,iceCount:i.work.iceCount,ingredients:[...i.work.ingredients],ingredientFills:{...i.work.ingredientFills},shakerSelected:i.work.shakerSelected,shakerLidClosed:i.work.shakerLidClosed,strainerSelected:i.work.strainerSelected,mixProgress:Math.round(i.work.mixProgress*100)/100,strainProgress:Math.round(i.work.strainProgress*100)/100,fillLevel:Math.round(i.work.fillLevel*100)/100,garnish:i.work.garnish}})),lang:this.save.lang,muted:this.save.muted,rushEnabled:this.save.rushEnabled,activeTool:this.activeTool,work:e?{...e.work,ingredients:[...e.work.ingredients],ingredientFills:{...e.work.ingredientFills},actionHistory:[...e.work.actionHistory]}:Xs(),unlockedDecorations:[...this.save.unlockedDecorations],unlockedUpgrades:[...this.save.unlockedUpgrades],unlockedRecipes:[...this.save.unlockedRecipes],completedShifts:[...this.save.completedShifts],lives:3,player:{x:.26,y:1.085,z:.28}}}exposeGlobalHandle(){let e={state:{screen:this.screen,step:"ingredients",score:this.save.coins,coins:this.save.coins,shiftIndex:this.save.shiftIndex,ordersCompleted:0,shiftTotalOrders:3,activeOrderUid:null,activeTicketId:null,activeSeatIndex:null,activeRecipeId:null,activeOrdersCount:0,queueCount:0,isRushActive:!1,selectedBottle:null,pouringBottle:null,isStraining:!1,windowSeatUnlocked:!1,assistantUnlocked:!1,activeOrders:[],lang:this.save.lang,muted:this.save.muted,rushEnabled:this.save.rushEnabled,activeTool:null,work:Xs(),unlockedDecorations:[],unlockedUpgrades:[],unlockedRecipes:[],completedShifts:[],lives:3,player:{x:.26,y:1.085,z:.28}},sim:t=>{let n=Math.max(1,Math.round(t*60));for(let i=0;i<n;i++)this.stepSimulation(.016666666666666666,.016666666666666666);this.scene3d.render()},pause:()=>{this.screen==="playing"&&this.togglePause()},resume:()=>{this.screen==="paused"&&this.togglePause()},startGame:()=>this.startGame(),selectOrder:t=>this.selectOrder(t),selectOrderByUid:t=>this.selectOrderByUid(t),selectBottle:t=>this.selectBottle(t),addIce:()=>{this.addIce(),this.scene3d.triggerIceDropAnimation()},selectShaker:()=>this.selectShaker(),closeShakerLid:()=>this.closeShakerLid(),selectStrainer:()=>this.selectStrainer(),startBottlePour:t=>this.startBottlePour(t),stopBottlePour:()=>this.stopBottlePour(),toggleCupPour:()=>this.toggleCupPour(),addStirAngle:t=>this.addStirAngle(t),addShakeSwing:()=>this.addShakeSwing(),addMuddlePress:()=>this.addMuddlePress(),startStrainPour:()=>this.startStrainPour(),stopStrainPour:()=>this.stopStrainPour(),setGarnish:t=>this.setGarnish(t),serveOrder:t=>this.serveOrder(t),serveToSeat:t=>this.serveToSeat(t),undo:()=>this.undo(),resetDrink:()=>this.resetDrink(),setLang:t=>this.setLang(t),setRushEnabled:t=>this.setRushEnabled(t),buyDecoration:t=>this.buyDecoration(t),buyUpgrade:t=>this.buyUpgrade(t),nextShift:()=>this.nextShift(),resetSave:()=>this.resetSave(),getToolScreenPos:t=>this.scene3d.getToolScreenPos(t),getSeatCoasterScreenPos:t=>this.scene3d.getSeatCoasterScreenPos(t),getSeatPatronScreenPos:t=>this.scene3d.getSeatPatronScreenPos(t),getServeCoasterTargetRect:()=>this.scene3d.getServeCoasterTargetRect(),getPlaqueRects:()=>this.scene3d.getPlaqueRects()};window.game=e}},rv=document.getElementById("game-canvas"),av=document.getElementById("ui-root"),ov=new nh(rv,av);ov.boot();})();
/*! Bundled license information:

howler/dist/howler.js:
  (*!
   *  howler.js v2.2.4
   *  howlerjs.com
   *
   *  (c) 2013-2020, James Simpson of GoldFire Studios
   *  goldfirestudios.com
   *
   *  MIT License
   *)
  (*!
   *  Spatial Plugin - Adds support for stereo and 3D audio where Web Audio is supported.
   *  
   *  howler.js v2.2.4
   *  howlerjs.com
   *
   *  (c) 2013-2020, James Simpson of GoldFire Studios
   *  goldfirestudios.com
   *
   *  MIT License
   *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

async function loadBarAsset(loader, file) {
  const url = new URL(file, import.meta.url);
  try { return await loader.loadAsync(url.href); }
  catch {
    url.searchParams.set('retry', '1');
    return loader.loadAsync(url.href);
  }
}
