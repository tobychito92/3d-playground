import {bubbleCaptureCue,trapDuration} from "../bubble-capture.mjs?v=1";
async function loadBubbleMap(loader, name) {
  const prefix="assets/textures/"+name;
  try { return await loader.loadAsync(prefix+".webp"); }
  catch { return loader.loadAsync(prefix+".png"); }
}
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// ../home/sandbox/node_modules/howler/dist/howler.js
var require_howler = __commonJS({
  "../home/sandbox/node_modules/howler/dist/howler.js"(exports) {
    (function() {
      "use strict";
      var HowlerGlobal2 = function() {
        this.init();
      };
      HowlerGlobal2.prototype = {
        /**
         * Initialize the global Howler object.
         * @return {Howler}
         */
        init: function() {
          var self = this || Howler3;
          self._counter = 1e3;
          self._html5AudioPool = [];
          self.html5PoolSize = 10;
          self._codecs = {};
          self._howls = [];
          self._muted = false;
          self._volume = 1;
          self._canPlayEvent = "canplaythrough";
          self._navigator = typeof window !== "undefined" && window.navigator ? window.navigator : null;
          self.masterGain = null;
          self.noAudio = false;
          self.usingWebAudio = true;
          self.autoSuspend = true;
          self.ctx = null;
          self.autoUnlock = true;
          self._setup();
          return self;
        },
        /**
         * Get/set the global volume for all sounds.
         * @param  {Float} vol Volume from 0.0 to 1.0.
         * @return {Howler/Float}     Returns self or current volume.
         */
        volume: function(vol) {
          var self = this || Howler3;
          vol = parseFloat(vol);
          if (!self.ctx) {
            setupAudioContext();
          }
          if (typeof vol !== "undefined" && vol >= 0 && vol <= 1) {
            self._volume = vol;
            if (self._muted) {
              return self;
            }
            if (self.usingWebAudio) {
              self.masterGain.gain.setValueAtTime(vol, Howler3.ctx.currentTime);
            }
            for (var i = 0; i < self._howls.length; i++) {
              if (!self._howls[i]._webAudio) {
                var ids = self._howls[i]._getSoundIds();
                for (var j = 0; j < ids.length; j++) {
                  var sound = self._howls[i]._soundById(ids[j]);
                  if (sound && sound._node) {
                    sound._node.volume = sound._volume * vol;
                  }
                }
              }
            }
            return self;
          }
          return self._volume;
        },
        /**
         * Handle muting and unmuting globally.
         * @param  {Boolean} muted Is muted or not.
         */
        mute: function(muted) {
          var self = this || Howler3;
          if (!self.ctx) {
            setupAudioContext();
          }
          self._muted = muted;
          if (self.usingWebAudio) {
            self.masterGain.gain.setValueAtTime(muted ? 0 : self._volume, Howler3.ctx.currentTime);
          }
          for (var i = 0; i < self._howls.length; i++) {
            if (!self._howls[i]._webAudio) {
              var ids = self._howls[i]._getSoundIds();
              for (var j = 0; j < ids.length; j++) {
                var sound = self._howls[i]._soundById(ids[j]);
                if (sound && sound._node) {
                  sound._node.muted = muted ? true : sound._muted;
                }
              }
            }
          }
          return self;
        },
        /**
         * Handle stopping all sounds globally.
         */
        stop: function() {
          var self = this || Howler3;
          for (var i = 0; i < self._howls.length; i++) {
            self._howls[i].stop();
          }
          return self;
        },
        /**
         * Unload and destroy all currently loaded Howl objects.
         * @return {Howler}
         */
        unload: function() {
          var self = this || Howler3;
          for (var i = self._howls.length - 1; i >= 0; i--) {
            self._howls[i].unload();
          }
          if (self.usingWebAudio && self.ctx && typeof self.ctx.close !== "undefined") {
            self.ctx.close();
            self.ctx = null;
            setupAudioContext();
          }
          return self;
        },
        /**
         * Check for codec support of specific extension.
         * @param  {String} ext Audio file extention.
         * @return {Boolean}
         */
        codecs: function(ext) {
          return (this || Howler3)._codecs[ext.replace(/^x-/, "")];
        },
        /**
         * Setup various state values for global tracking.
         * @return {Howler}
         */
        _setup: function() {
          var self = this || Howler3;
          self.state = self.ctx ? self.ctx.state || "suspended" : "suspended";
          self._autoSuspend();
          if (!self.usingWebAudio) {
            if (typeof Audio !== "undefined") {
              try {
                var test = new Audio();
                if (typeof test.oncanplaythrough === "undefined") {
                  self._canPlayEvent = "canplay";
                }
              } catch (e) {
                self.noAudio = true;
              }
            } else {
              self.noAudio = true;
            }
          }
          try {
            var test = new Audio();
            if (test.muted) {
              self.noAudio = true;
            }
          } catch (e) {
          }
          if (!self.noAudio) {
            self._setupCodecs();
          }
          return self;
        },
        /**
         * Check for browser support for various codecs and cache the results.
         * @return {Howler}
         */
        _setupCodecs: function() {
          var self = this || Howler3;
          var audioTest = null;
          try {
            audioTest = typeof Audio !== "undefined" ? new Audio() : null;
          } catch (err) {
            return self;
          }
          if (!audioTest || typeof audioTest.canPlayType !== "function") {
            return self;
          }
          var mpegTest = audioTest.canPlayType("audio/mpeg;").replace(/^no$/, "");
          var ua = self._navigator ? self._navigator.userAgent : "";
          var checkOpera = ua.match(/OPR\/(\d+)/g);
          var isOldOpera = checkOpera && parseInt(checkOpera[0].split("/")[1], 10) < 33;
          var checkSafari = ua.indexOf("Safari") !== -1 && ua.indexOf("Chrome") === -1;
          var safariVersion = ua.match(/Version\/(.*?) /);
          var isOldSafari = checkSafari && safariVersion && parseInt(safariVersion[1], 10) < 15;
          self._codecs = {
            mp3: !!(!isOldOpera && (mpegTest || audioTest.canPlayType("audio/mp3;").replace(/^no$/, ""))),
            mpeg: !!mpegTest,
            opus: !!audioTest.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!audioTest.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!audioTest.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(audioTest.canPlayType('audio/wav; codecs="1"') || audioTest.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!audioTest.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!audioTest.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(audioTest.canPlayType("audio/x-m4a;") || audioTest.canPlayType("audio/m4a;") || audioTest.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(audioTest.canPlayType("audio/x-m4b;") || audioTest.canPlayType("audio/m4b;") || audioTest.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(audioTest.canPlayType("audio/x-mp4;") || audioTest.canPlayType("audio/mp4;") || audioTest.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !!(!isOldSafari && audioTest.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !!(!isOldSafari && audioTest.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!audioTest.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(audioTest.canPlayType("audio/x-flac;") || audioTest.canPlayType("audio/flac;")).replace(/^no$/, "")
          };
          return self;
        },
        /**
         * Some browsers/devices will only allow audio to be played after a user interaction.
         * Attempt to automatically unlock audio on the first user interaction.
         * Concept from: http://paulbakaus.com/tutorials/html5/web-audio-on-ios/
         * @return {Howler}
         */
        _unlockAudio: function() {
          var self = this || Howler3;
          if (self._audioUnlocked || !self.ctx) {
            return;
          }
          self._audioUnlocked = false;
          self.autoUnlock = false;
          if (!self._mobileUnloaded && self.ctx.sampleRate !== 44100) {
            self._mobileUnloaded = true;
            self.unload();
          }
          self._scratchBuffer = self.ctx.createBuffer(1, 1, 22050);
          var unlock = function(e) {
            while (self._html5AudioPool.length < self.html5PoolSize) {
              try {
                var audioNode = new Audio();
                audioNode._unlocked = true;
                self._releaseHtml5Audio(audioNode);
              } catch (e2) {
                self.noAudio = true;
                break;
              }
            }
            for (var i = 0; i < self._howls.length; i++) {
              if (!self._howls[i]._webAudio) {
                var ids = self._howls[i]._getSoundIds();
                for (var j = 0; j < ids.length; j++) {
                  var sound = self._howls[i]._soundById(ids[j]);
                  if (sound && sound._node && !sound._node._unlocked) {
                    sound._node._unlocked = true;
                    sound._node.load();
                  }
                }
              }
            }
            self._autoResume();
            var source = self.ctx.createBufferSource();
            source.buffer = self._scratchBuffer;
            source.connect(self.ctx.destination);
            if (typeof source.start === "undefined") {
              source.noteOn(0);
            } else {
              source.start(0);
            }
            if (typeof self.ctx.resume === "function") {
              self.ctx.resume();
            }
            source.onended = function() {
              source.disconnect(0);
              self._audioUnlocked = true;
              document.removeEventListener("touchstart", unlock, true);
              document.removeEventListener("touchend", unlock, true);
              document.removeEventListener("click", unlock, true);
              document.removeEventListener("keydown", unlock, true);
              for (var i2 = 0; i2 < self._howls.length; i2++) {
                self._howls[i2]._emit("unlock");
              }
            };
          };
          document.addEventListener("touchstart", unlock, true);
          document.addEventListener("touchend", unlock, true);
          document.addEventListener("click", unlock, true);
          document.addEventListener("keydown", unlock, true);
          return self;
        },
        /**
         * Get an unlocked HTML5 Audio object from the pool. If none are left,
         * return a new Audio object and throw a warning.
         * @return {Audio} HTML5 Audio object.
         */
        _obtainHtml5Audio: function() {
          var self = this || Howler3;
          if (self._html5AudioPool.length) {
            return self._html5AudioPool.pop();
          }
          var testPlay = new Audio().play();
          if (testPlay && typeof Promise !== "undefined" && (testPlay instanceof Promise || typeof testPlay.then === "function")) {
            testPlay.catch(function() {
              console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.");
            });
          }
          return new Audio();
        },
        /**
         * Return an activated HTML5 Audio object to the pool.
         * @return {Howler}
         */
        _releaseHtml5Audio: function(audio) {
          var self = this || Howler3;
          if (audio._unlocked) {
            self._html5AudioPool.push(audio);
          }
          return self;
        },
        /**
         * Automatically suspend the Web Audio AudioContext after no sound has played for 30 seconds.
         * This saves processing/energy and fixes various browser-specific bugs with audio getting stuck.
         * @return {Howler}
         */
        _autoSuspend: function() {
          var self = this;
          if (!self.autoSuspend || !self.ctx || typeof self.ctx.suspend === "undefined" || !Howler3.usingWebAudio) {
            return;
          }
          for (var i = 0; i < self._howls.length; i++) {
            if (self._howls[i]._webAudio) {
              for (var j = 0; j < self._howls[i]._sounds.length; j++) {
                if (!self._howls[i]._sounds[j]._paused) {
                  return self;
                }
              }
            }
          }
          if (self._suspendTimer) {
            clearTimeout(self._suspendTimer);
          }
          self._suspendTimer = setTimeout(function() {
            if (!self.autoSuspend) {
              return;
            }
            self._suspendTimer = null;
            self.state = "suspending";
            var handleSuspension = function() {
              self.state = "suspended";
              if (self._resumeAfterSuspend) {
                delete self._resumeAfterSuspend;
                self._autoResume();
              }
            };
            self.ctx.suspend().then(handleSuspension, handleSuspension);
          }, 3e4);
          return self;
        },
        /**
         * Automatically resume the Web Audio AudioContext when a new sound is played.
         * @return {Howler}
         */
        _autoResume: function() {
          var self = this;
          if (!self.ctx || typeof self.ctx.resume === "undefined" || !Howler3.usingWebAudio) {
            return;
          }
          if (self.state === "running" && self.ctx.state !== "interrupted" && self._suspendTimer) {
            clearTimeout(self._suspendTimer);
            self._suspendTimer = null;
          } else if (self.state === "suspended" || self.state === "running" && self.ctx.state === "interrupted") {
            self.ctx.resume().then(function() {
              self.state = "running";
              for (var i = 0; i < self._howls.length; i++) {
                self._howls[i]._emit("resume");
              }
            });
            if (self._suspendTimer) {
              clearTimeout(self._suspendTimer);
              self._suspendTimer = null;
            }
          } else if (self.state === "suspending") {
            self._resumeAfterSuspend = true;
          }
          return self;
        }
      };
      var Howler3 = new HowlerGlobal2();
      var Howl3 = function(o) {
        var self = this;
        if (!o.src || o.src.length === 0) {
          console.error("An array of source files must be passed with any new Howl.");
          return;
        }
        self.init(o);
      };
      Howl3.prototype = {
        /**
         * Initialize a new Howl group object.
         * @param  {Object} o Passed in properties for this group.
         * @return {Howl}
         */
        init: function(o) {
          var self = this;
          if (!Howler3.ctx) {
            setupAudioContext();
          }
          self._autoplay = o.autoplay || false;
          self._format = typeof o.format !== "string" ? o.format : [o.format];
          self._html5 = o.html5 || false;
          self._muted = o.mute || false;
          self._loop = o.loop || false;
          self._pool = o.pool || 5;
          self._preload = typeof o.preload === "boolean" || o.preload === "metadata" ? o.preload : true;
          self._rate = o.rate || 1;
          self._sprite = o.sprite || {};
          self._src = typeof o.src !== "string" ? o.src : [o.src];
          self._volume = o.volume !== void 0 ? o.volume : 1;
          self._xhr = {
            method: o.xhr && o.xhr.method ? o.xhr.method : "GET",
            headers: o.xhr && o.xhr.headers ? o.xhr.headers : null,
            withCredentials: o.xhr && o.xhr.withCredentials ? o.xhr.withCredentials : false
          };
          self._duration = 0;
          self._state = "unloaded";
          self._sounds = [];
          self._endTimers = {};
          self._queue = [];
          self._playLock = false;
          self._onend = o.onend ? [{ fn: o.onend }] : [];
          self._onfade = o.onfade ? [{ fn: o.onfade }] : [];
          self._onload = o.onload ? [{ fn: o.onload }] : [];
          self._onloaderror = o.onloaderror ? [{ fn: o.onloaderror }] : [];
          self._onplayerror = o.onplayerror ? [{ fn: o.onplayerror }] : [];
          self._onpause = o.onpause ? [{ fn: o.onpause }] : [];
          self._onplay = o.onplay ? [{ fn: o.onplay }] : [];
          self._onstop = o.onstop ? [{ fn: o.onstop }] : [];
          self._onmute = o.onmute ? [{ fn: o.onmute }] : [];
          self._onvolume = o.onvolume ? [{ fn: o.onvolume }] : [];
          self._onrate = o.onrate ? [{ fn: o.onrate }] : [];
          self._onseek = o.onseek ? [{ fn: o.onseek }] : [];
          self._onunlock = o.onunlock ? [{ fn: o.onunlock }] : [];
          self._onresume = [];
          self._webAudio = Howler3.usingWebAudio && !self._html5;
          if (typeof Howler3.ctx !== "undefined" && Howler3.ctx && Howler3.autoUnlock) {
            Howler3._unlockAudio();
          }
          Howler3._howls.push(self);
          if (self._autoplay) {
            self._queue.push({
              event: "play",
              action: function() {
                self.play();
              }
            });
          }
          if (self._preload && self._preload !== "none") {
            self.load();
          }
          return self;
        },
        /**
         * Load the audio file.
         * @return {Howler}
         */
        load: function() {
          var self = this;
          var url = null;
          if (Howler3.noAudio) {
            self._emit("loaderror", null, "No audio support.");
            return;
          }
          if (typeof self._src === "string") {
            self._src = [self._src];
          }
          for (var i = 0; i < self._src.length; i++) {
            var ext, str;
            if (self._format && self._format[i]) {
              ext = self._format[i];
            } else {
              str = self._src[i];
              if (typeof str !== "string") {
                self._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                continue;
              }
              ext = /^data:audio\/([^;,]+);/i.exec(str);
              if (!ext) {
                ext = /\.([^.]+)$/.exec(str.split("?", 1)[0]);
              }
              if (ext) {
                ext = ext[1].toLowerCase();
              }
            }
            if (!ext) {
              console.warn('No file extension was found. Consider using the "format" property or specify an extension.');
            }
            if (ext && Howler3.codecs(ext)) {
              url = self._src[i];
              break;
            }
          }
          if (!url) {
            self._emit("loaderror", null, "No codec support for selected audio sources.");
            return;
          }
          self._src = url;
          self._state = "loading";
          if (window.location.protocol === "https:" && url.slice(0, 5) === "http:") {
            self._html5 = true;
            self._webAudio = false;
          }
          new Sound2(self);
          if (self._webAudio) {
            loadBuffer(self);
          }
          return self;
        },
        /**
         * Play a sound or resume previous playback.
         * @param  {String/Number} sprite   Sprite name for sprite playback or sound id to continue previous.
         * @param  {Boolean} internal Internal Use: true prevents event firing.
         * @return {Number}          Sound ID.
         */
        play: function(sprite, internal) {
          var self = this;
          var id = null;
          if (typeof sprite === "number") {
            id = sprite;
            sprite = null;
          } else if (typeof sprite === "string" && self._state === "loaded" && !self._sprite[sprite]) {
            return null;
          } else if (typeof sprite === "undefined") {
            sprite = "__default";
            if (!self._playLock) {
              var num = 0;
              for (var i = 0; i < self._sounds.length; i++) {
                if (self._sounds[i]._paused && !self._sounds[i]._ended) {
                  num++;
                  id = self._sounds[i]._id;
                }
              }
              if (num === 1) {
                sprite = null;
              } else {
                id = null;
              }
            }
          }
          var sound = id ? self._soundById(id) : self._inactiveSound();
          if (!sound) {
            return null;
          }
          if (id && !sprite) {
            sprite = sound._sprite || "__default";
          }
          if (self._state !== "loaded") {
            sound._sprite = sprite;
            sound._ended = false;
            var soundId = sound._id;
            self._queue.push({
              event: "play",
              action: function() {
                self.play(soundId);
              }
            });
            return soundId;
          }
          if (id && !sound._paused) {
            if (!internal) {
              self._loadQueue("play");
            }
            return sound._id;
          }
          if (self._webAudio) {
            Howler3._autoResume();
          }
          var seek = Math.max(0, sound._seek > 0 ? sound._seek : self._sprite[sprite][0] / 1e3);
          var duration = Math.max(0, (self._sprite[sprite][0] + self._sprite[sprite][1]) / 1e3 - seek);
          var timeout = duration * 1e3 / Math.abs(sound._rate);
          var start = self._sprite[sprite][0] / 1e3;
          var stop = (self._sprite[sprite][0] + self._sprite[sprite][1]) / 1e3;
          sound._sprite = sprite;
          sound._ended = false;
          var setParams = function() {
            sound._paused = false;
            sound._seek = seek;
            sound._start = start;
            sound._stop = stop;
            sound._loop = !!(sound._loop || self._sprite[sprite][2]);
          };
          if (seek >= stop) {
            self._ended(sound);
            return;
          }
          var node = sound._node;
          if (self._webAudio) {
            var playWebAudio = function() {
              self._playLock = false;
              setParams();
              self._refreshBuffer(sound);
              var vol = sound._muted || self._muted ? 0 : sound._volume;
              node.gain.setValueAtTime(vol, Howler3.ctx.currentTime);
              sound._playStart = Howler3.ctx.currentTime;
              if (typeof node.bufferSource.start === "undefined") {
                sound._loop ? node.bufferSource.noteGrainOn(0, seek, 86400) : node.bufferSource.noteGrainOn(0, seek, duration);
              } else {
                sound._loop ? node.bufferSource.start(0, seek, 86400) : node.bufferSource.start(0, seek, duration);
              }
              if (timeout !== Infinity) {
                self._endTimers[sound._id] = setTimeout(self._ended.bind(self, sound), timeout);
              }
              if (!internal) {
                setTimeout(function() {
                  self._emit("play", sound._id);
                  self._loadQueue();
                }, 0);
              }
            };
            if (Howler3.state === "running" && Howler3.ctx.state !== "interrupted") {
              playWebAudio();
            } else {
              self._playLock = true;
              self.once("resume", playWebAudio);
              self._clearTimer(sound._id);
            }
          } else {
            var playHtml5 = function() {
              node.currentTime = seek;
              node.muted = sound._muted || self._muted || Howler3._muted || node.muted;
              node.volume = sound._volume * Howler3.volume();
              node.playbackRate = sound._rate;
              try {
                var play = node.play();
                if (play && typeof Promise !== "undefined" && (play instanceof Promise || typeof play.then === "function")) {
                  self._playLock = true;
                  setParams();
                  play.then(function() {
                    self._playLock = false;
                    node._unlocked = true;
                    if (!internal) {
                      self._emit("play", sound._id);
                    } else {
                      self._loadQueue();
                    }
                  }).catch(function() {
                    self._playLock = false;
                    self._emit("playerror", sound._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                    sound._ended = true;
                    sound._paused = true;
                  });
                } else if (!internal) {
                  self._playLock = false;
                  setParams();
                  self._emit("play", sound._id);
                }
                node.playbackRate = sound._rate;
                if (node.paused) {
                  self._emit("playerror", sound._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  return;
                }
                if (sprite !== "__default" || sound._loop) {
                  self._endTimers[sound._id] = setTimeout(self._ended.bind(self, sound), timeout);
                } else {
                  self._endTimers[sound._id] = function() {
                    self._ended(sound);
                    node.removeEventListener("ended", self._endTimers[sound._id], false);
                  };
                  node.addEventListener("ended", self._endTimers[sound._id], false);
                }
              } catch (err) {
                self._emit("playerror", sound._id, err);
              }
            };
            if (node.src === "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA") {
              node.src = self._src;
              node.load();
            }
            var loadedNoReadyState = window && window.ejecta || !node.readyState && Howler3._navigator.isCocoonJS;
            if (node.readyState >= 3 || loadedNoReadyState) {
              playHtml5();
            } else {
              self._playLock = true;
              self._state = "loading";
              var listener = function() {
                self._state = "loaded";
                playHtml5();
                node.removeEventListener(Howler3._canPlayEvent, listener, false);
              };
              node.addEventListener(Howler3._canPlayEvent, listener, false);
              self._clearTimer(sound._id);
            }
          }
          return sound._id;
        },
        /**
         * Pause playback and save current position.
         * @param  {Number} id The sound ID (empty to pause all in group).
         * @return {Howl}
         */
        pause: function(id) {
          var self = this;
          if (self._state !== "loaded" || self._playLock) {
            self._queue.push({
              event: "pause",
              action: function() {
                self.pause(id);
              }
            });
            return self;
          }
          var ids = self._getSoundIds(id);
          for (var i = 0; i < ids.length; i++) {
            self._clearTimer(ids[i]);
            var sound = self._soundById(ids[i]);
            if (sound && !sound._paused) {
              sound._seek = self.seek(ids[i]);
              sound._rateSeek = 0;
              sound._paused = true;
              self._stopFade(ids[i]);
              if (sound._node) {
                if (self._webAudio) {
                  if (!sound._node.bufferSource) {
                    continue;
                  }
                  if (typeof sound._node.bufferSource.stop === "undefined") {
                    sound._node.bufferSource.noteOff(0);
                  } else {
                    sound._node.bufferSource.stop(0);
                  }
                  self._cleanBuffer(sound._node);
                } else if (!isNaN(sound._node.duration) || sound._node.duration === Infinity) {
                  sound._node.pause();
                }
              }
            }
            if (!arguments[1]) {
              self._emit("pause", sound ? sound._id : null);
            }
          }
          return self;
        },
        /**
         * Stop playback and reset to start.
         * @param  {Number} id The sound ID (empty to stop all in group).
         * @param  {Boolean} internal Internal Use: true prevents event firing.
         * @return {Howl}
         */
        stop: function(id, internal) {
          var self = this;
          if (self._state !== "loaded" || self._playLock) {
            self._queue.push({
              event: "stop",
              action: function() {
                self.stop(id);
              }
            });
            return self;
          }
          var ids = self._getSoundIds(id);
          for (var i = 0; i < ids.length; i++) {
            self._clearTimer(ids[i]);
            var sound = self._soundById(ids[i]);
            if (sound) {
              sound._seek = sound._start || 0;
              sound._rateSeek = 0;
              sound._paused = true;
              sound._ended = true;
              self._stopFade(ids[i]);
              if (sound._node) {
                if (self._webAudio) {
                  if (sound._node.bufferSource) {
                    if (typeof sound._node.bufferSource.stop === "undefined") {
                      sound._node.bufferSource.noteOff(0);
                    } else {
                      sound._node.bufferSource.stop(0);
                    }
                    self._cleanBuffer(sound._node);
                  }
                } else if (!isNaN(sound._node.duration) || sound._node.duration === Infinity) {
                  sound._node.currentTime = sound._start || 0;
                  sound._node.pause();
                  if (sound._node.duration === Infinity) {
                    self._clearSound(sound._node);
                  }
                }
              }
              if (!internal) {
                self._emit("stop", sound._id);
              }
            }
          }
          return self;
        },
        /**
         * Mute/unmute a single sound or all sounds in this Howl group.
         * @param  {Boolean} muted Set to true to mute and false to unmute.
         * @param  {Number} id    The sound ID to update (omit to mute/unmute all).
         * @return {Howl}
         */
        mute: function(muted, id) {
          var self = this;
          if (self._state !== "loaded" || self._playLock) {
            self._queue.push({
              event: "mute",
              action: function() {
                self.mute(muted, id);
              }
            });
            return self;
          }
          if (typeof id === "undefined") {
            if (typeof muted === "boolean") {
              self._muted = muted;
            } else {
              return self._muted;
            }
          }
          var ids = self._getSoundIds(id);
          for (var i = 0; i < ids.length; i++) {
            var sound = self._soundById(ids[i]);
            if (sound) {
              sound._muted = muted;
              if (sound._interval) {
                self._stopFade(sound._id);
              }
              if (self._webAudio && sound._node) {
                sound._node.gain.setValueAtTime(muted ? 0 : sound._volume, Howler3.ctx.currentTime);
              } else if (sound._node) {
                sound._node.muted = Howler3._muted ? true : muted;
              }
              self._emit("mute", sound._id);
            }
          }
          return self;
        },
        /**
         * Get/set the volume of this sound or of the Howl group. This method can optionally take 0, 1 or 2 arguments.
         *   volume() -> Returns the group's volume value.
         *   volume(id) -> Returns the sound id's current volume.
         *   volume(vol) -> Sets the volume of all sounds in this Howl group.
         *   volume(vol, id) -> Sets the volume of passed sound id.
         * @return {Howl/Number} Returns self or current volume.
         */
        volume: function() {
          var self = this;
          var args = arguments;
          var vol, id;
          if (args.length === 0) {
            return self._volume;
          } else if (args.length === 1 || args.length === 2 && typeof args[1] === "undefined") {
            var ids = self._getSoundIds();
            var index = ids.indexOf(args[0]);
            if (index >= 0) {
              id = parseInt(args[0], 10);
            } else {
              vol = parseFloat(args[0]);
            }
          } else if (args.length >= 2) {
            vol = parseFloat(args[0]);
            id = parseInt(args[1], 10);
          }
          var sound;
          if (typeof vol !== "undefined" && vol >= 0 && vol <= 1) {
            if (self._state !== "loaded" || self._playLock) {
              self._queue.push({
                event: "volume",
                action: function() {
                  self.volume.apply(self, args);
                }
              });
              return self;
            }
            if (typeof id === "undefined") {
              self._volume = vol;
            }
            id = self._getSoundIds(id);
            for (var i = 0; i < id.length; i++) {
              sound = self._soundById(id[i]);
              if (sound) {
                sound._volume = vol;
                if (!args[2]) {
                  self._stopFade(id[i]);
                }
                if (self._webAudio && sound._node && !sound._muted) {
                  sound._node.gain.setValueAtTime(vol, Howler3.ctx.currentTime);
                } else if (sound._node && !sound._muted) {
                  sound._node.volume = vol * Howler3.volume();
                }
                self._emit("volume", sound._id);
              }
            }
          } else {
            sound = id ? self._soundById(id) : self._sounds[0];
            return sound ? sound._volume : 0;
          }
          return self;
        },
        /**
         * Fade a currently playing sound between two volumes (if no id is passed, all sounds will fade).
         * @param  {Number} from The value to fade from (0.0 to 1.0).
         * @param  {Number} to   The volume to fade to (0.0 to 1.0).
         * @param  {Number} len  Time in milliseconds to fade.
         * @param  {Number} id   The sound id (omit to fade all sounds).
         * @return {Howl}
         */
        fade: function(from, to, len, id) {
          var self = this;
          if (self._state !== "loaded" || self._playLock) {
            self._queue.push({
              event: "fade",
              action: function() {
                self.fade(from, to, len, id);
              }
            });
            return self;
          }
          from = Math.min(Math.max(0, parseFloat(from)), 1);
          to = Math.min(Math.max(0, parseFloat(to)), 1);
          len = parseFloat(len);
          self.volume(from, id);
          var ids = self._getSoundIds(id);
          for (var i = 0; i < ids.length; i++) {
            var sound = self._soundById(ids[i]);
            if (sound) {
              if (!id) {
                self._stopFade(ids[i]);
              }
              if (self._webAudio && !sound._muted) {
                var currentTime = Howler3.ctx.currentTime;
                var end = currentTime + len / 1e3;
                sound._volume = from;
                sound._node.gain.setValueAtTime(from, currentTime);
                sound._node.gain.linearRampToValueAtTime(to, end);
              }
              self._startFadeInterval(sound, from, to, len, ids[i], typeof id === "undefined");
            }
          }
          return self;
        },
        /**
         * Starts the internal interval to fade a sound.
         * @param  {Object} sound Reference to sound to fade.
         * @param  {Number} from The value to fade from (0.0 to 1.0).
         * @param  {Number} to   The volume to fade to (0.0 to 1.0).
         * @param  {Number} len  Time in milliseconds to fade.
         * @param  {Number} id   The sound id to fade.
         * @param  {Boolean} isGroup   If true, set the volume on the group.
         */
        _startFadeInterval: function(sound, from, to, len, id, isGroup) {
          var self = this;
          var vol = from;
          var diff = to - from;
          var steps = Math.abs(diff / 0.01);
          var stepLen = Math.max(4, steps > 0 ? len / steps : len);
          var lastTick = Date.now();
          sound._fadeTo = to;
          sound._interval = setInterval(function() {
            var tick = (Date.now() - lastTick) / len;
            lastTick = Date.now();
            vol += diff * tick;
            vol = Math.round(vol * 100) / 100;
            if (diff < 0) {
              vol = Math.max(to, vol);
            } else {
              vol = Math.min(to, vol);
            }
            if (self._webAudio) {
              sound._volume = vol;
            } else {
              self.volume(vol, sound._id, true);
            }
            if (isGroup) {
              self._volume = vol;
            }
            if (to < from && vol <= to || to > from && vol >= to) {
              clearInterval(sound._interval);
              sound._interval = null;
              sound._fadeTo = null;
              self.volume(to, sound._id);
              self._emit("fade", sound._id);
            }
          }, stepLen);
        },
        /**
         * Internal method that stops the currently playing fade when
         * a new fade starts, volume is changed or the sound is stopped.
         * @param  {Number} id The sound id.
         * @return {Howl}
         */
        _stopFade: function(id) {
          var self = this;
          var sound = self._soundById(id);
          if (sound && sound._interval) {
            if (self._webAudio) {
              sound._node.gain.cancelScheduledValues(Howler3.ctx.currentTime);
            }
            clearInterval(sound._interval);
            sound._interval = null;
            self.volume(sound._fadeTo, id);
            sound._fadeTo = null;
            self._emit("fade", id);
          }
          return self;
        },
        /**
         * Get/set the loop parameter on a sound. This method can optionally take 0, 1 or 2 arguments.
         *   loop() -> Returns the group's loop value.
         *   loop(id) -> Returns the sound id's loop value.
         *   loop(loop) -> Sets the loop value for all sounds in this Howl group.
         *   loop(loop, id) -> Sets the loop value of passed sound id.
         * @return {Howl/Boolean} Returns self or current loop value.
         */
        loop: function() {
          var self = this;
          var args = arguments;
          var loop, id, sound;
          if (args.length === 0) {
            return self._loop;
          } else if (args.length === 1) {
            if (typeof args[0] === "boolean") {
              loop = args[0];
              self._loop = loop;
            } else {
              sound = self._soundById(parseInt(args[0], 10));
              return sound ? sound._loop : false;
            }
          } else if (args.length === 2) {
            loop = args[0];
            id = parseInt(args[1], 10);
          }
          var ids = self._getSoundIds(id);
          for (var i = 0; i < ids.length; i++) {
            sound = self._soundById(ids[i]);
            if (sound) {
              sound._loop = loop;
              if (self._webAudio && sound._node && sound._node.bufferSource) {
                sound._node.bufferSource.loop = loop;
                if (loop) {
                  sound._node.bufferSource.loopStart = sound._start || 0;
                  sound._node.bufferSource.loopEnd = sound._stop;
                  if (self.playing(ids[i])) {
                    self.pause(ids[i], true);
                    self.play(ids[i], true);
                  }
                }
              }
            }
          }
          return self;
        },
        /**
         * Get/set the playback rate of a sound. This method can optionally take 0, 1 or 2 arguments.
         *   rate() -> Returns the first sound node's current playback rate.
         *   rate(id) -> Returns the sound id's current playback rate.
         *   rate(rate) -> Sets the playback rate of all sounds in this Howl group.
         *   rate(rate, id) -> Sets the playback rate of passed sound id.
         * @return {Howl/Number} Returns self or the current playback rate.
         */
        rate: function() {
          var self = this;
          var args = arguments;
          var rate, id;
          if (args.length === 0) {
            id = self._sounds[0]._id;
          } else if (args.length === 1) {
            var ids = self._getSoundIds();
            var index = ids.indexOf(args[0]);
            if (index >= 0) {
              id = parseInt(args[0], 10);
            } else {
              rate = parseFloat(args[0]);
            }
          } else if (args.length === 2) {
            rate = parseFloat(args[0]);
            id = parseInt(args[1], 10);
          }
          var sound;
          if (typeof rate === "number") {
            if (self._state !== "loaded" || self._playLock) {
              self._queue.push({
                event: "rate",
                action: function() {
                  self.rate.apply(self, args);
                }
              });
              return self;
            }
            if (typeof id === "undefined") {
              self._rate = rate;
            }
            id = self._getSoundIds(id);
            for (var i = 0; i < id.length; i++) {
              sound = self._soundById(id[i]);
              if (sound) {
                if (self.playing(id[i])) {
                  sound._rateSeek = self.seek(id[i]);
                  sound._playStart = self._webAudio ? Howler3.ctx.currentTime : sound._playStart;
                }
                sound._rate = rate;
                if (self._webAudio && sound._node && sound._node.bufferSource) {
                  sound._node.bufferSource.playbackRate.setValueAtTime(rate, Howler3.ctx.currentTime);
                } else if (sound._node) {
                  sound._node.playbackRate = rate;
                }
                var seek = self.seek(id[i]);
                var duration = (self._sprite[sound._sprite][0] + self._sprite[sound._sprite][1]) / 1e3 - seek;
                var timeout = duration * 1e3 / Math.abs(sound._rate);
                if (self._endTimers[id[i]] || !sound._paused) {
                  self._clearTimer(id[i]);
                  self._endTimers[id[i]] = setTimeout(self._ended.bind(self, sound), timeout);
                }
                self._emit("rate", sound._id);
              }
            }
          } else {
            sound = self._soundById(id);
            return sound ? sound._rate : self._rate;
          }
          return self;
        },
        /**
         * Get/set the seek position of a sound. This method can optionally take 0, 1 or 2 arguments.
         *   seek() -> Returns the first sound node's current seek position.
         *   seek(id) -> Returns the sound id's current seek position.
         *   seek(seek) -> Sets the seek position of the first sound node.
         *   seek(seek, id) -> Sets the seek position of passed sound id.
         * @return {Howl/Number} Returns self or the current seek position.
         */
        seek: function() {
          var self = this;
          var args = arguments;
          var seek, id;
          if (args.length === 0) {
            if (self._sounds.length) {
              id = self._sounds[0]._id;
            }
          } else if (args.length === 1) {
            var ids = self._getSoundIds();
            var index = ids.indexOf(args[0]);
            if (index >= 0) {
              id = parseInt(args[0], 10);
            } else if (self._sounds.length) {
              id = self._sounds[0]._id;
              seek = parseFloat(args[0]);
            }
          } else if (args.length === 2) {
            seek = parseFloat(args[0]);
            id = parseInt(args[1], 10);
          }
          if (typeof id === "undefined") {
            return 0;
          }
          if (typeof seek === "number" && (self._state !== "loaded" || self._playLock)) {
            self._queue.push({
              event: "seek",
              action: function() {
                self.seek.apply(self, args);
              }
            });
            return self;
          }
          var sound = self._soundById(id);
          if (sound) {
            if (typeof seek === "number" && seek >= 0) {
              var playing = self.playing(id);
              if (playing) {
                self.pause(id, true);
              }
              sound._seek = seek;
              sound._ended = false;
              self._clearTimer(id);
              if (!self._webAudio && sound._node && !isNaN(sound._node.duration)) {
                sound._node.currentTime = seek;
              }
              var seekAndEmit = function() {
                if (playing) {
                  self.play(id, true);
                }
                self._emit("seek", id);
              };
              if (playing && !self._webAudio) {
                var emitSeek = function() {
                  if (!self._playLock) {
                    seekAndEmit();
                  } else {
                    setTimeout(emitSeek, 0);
                  }
                };
                setTimeout(emitSeek, 0);
              } else {
                seekAndEmit();
              }
            } else {
              if (self._webAudio) {
                var realTime = self.playing(id) ? Howler3.ctx.currentTime - sound._playStart : 0;
                var rateSeek = sound._rateSeek ? sound._rateSeek - sound._seek : 0;
                return sound._seek + (rateSeek + realTime * Math.abs(sound._rate));
              } else {
                return sound._node.currentTime;
              }
            }
          }
          return self;
        },
        /**
         * Check if a specific sound is currently playing or not (if id is provided), or check if at least one of the sounds in the group is playing or not.
         * @param  {Number}  id The sound id to check. If none is passed, the whole sound group is checked.
         * @return {Boolean} True if playing and false if not.
         */
        playing: function(id) {
          var self = this;
          if (typeof id === "number") {
            var sound = self._soundById(id);
            return sound ? !sound._paused : false;
          }
          for (var i = 0; i < self._sounds.length; i++) {
            if (!self._sounds[i]._paused) {
              return true;
            }
          }
          return false;
        },
        /**
         * Get the duration of this sound. Passing a sound id will return the sprite duration.
         * @param  {Number} id The sound id to check. If none is passed, return full source duration.
         * @return {Number} Audio duration in seconds.
         */
        duration: function(id) {
          var self = this;
          var duration = self._duration;
          var sound = self._soundById(id);
          if (sound) {
            duration = self._sprite[sound._sprite][1] / 1e3;
          }
          return duration;
        },
        /**
         * Returns the current loaded state of this Howl.
         * @return {String} 'unloaded', 'loading', 'loaded'
         */
        state: function() {
          return this._state;
        },
        /**
         * Unload and destroy the current Howl object.
         * This will immediately stop all sound instances attached to this group.
         */
        unload: function() {
          var self = this;
          var sounds = self._sounds;
          for (var i = 0; i < sounds.length; i++) {
            if (!sounds[i]._paused) {
              self.stop(sounds[i]._id);
            }
            if (!self._webAudio) {
              self._clearSound(sounds[i]._node);
              sounds[i]._node.removeEventListener("error", sounds[i]._errorFn, false);
              sounds[i]._node.removeEventListener(Howler3._canPlayEvent, sounds[i]._loadFn, false);
              sounds[i]._node.removeEventListener("ended", sounds[i]._endFn, false);
              Howler3._releaseHtml5Audio(sounds[i]._node);
            }
            delete sounds[i]._node;
            self._clearTimer(sounds[i]._id);
          }
          var index = Howler3._howls.indexOf(self);
          if (index >= 0) {
            Howler3._howls.splice(index, 1);
          }
          var remCache = true;
          for (i = 0; i < Howler3._howls.length; i++) {
            if (Howler3._howls[i]._src === self._src || self._src.indexOf(Howler3._howls[i]._src) >= 0) {
              remCache = false;
              break;
            }
          }
          if (cache && remCache) {
            delete cache[self._src];
          }
          Howler3.noAudio = false;
          self._state = "unloaded";
          self._sounds = [];
          self = null;
          return null;
        },
        /**
         * Listen to a custom event.
         * @param  {String}   event Event name.
         * @param  {Function} fn    Listener to call.
         * @param  {Number}   id    (optional) Only listen to events for this sound.
         * @param  {Number}   once  (INTERNAL) Marks event to fire only once.
         * @return {Howl}
         */
        on: function(event, fn, id, once) {
          var self = this;
          var events = self["_on" + event];
          if (typeof fn === "function") {
            events.push(once ? { id, fn, once } : { id, fn });
          }
          return self;
        },
        /**
         * Remove a custom event. Call without parameters to remove all events.
         * @param  {String}   event Event name.
         * @param  {Function} fn    Listener to remove. Leave empty to remove all.
         * @param  {Number}   id    (optional) Only remove events for this sound.
         * @return {Howl}
         */
        off: function(event, fn, id) {
          var self = this;
          var events = self["_on" + event];
          var i = 0;
          if (typeof fn === "number") {
            id = fn;
            fn = null;
          }
          if (fn || id) {
            for (i = 0; i < events.length; i++) {
              var isId = id === events[i].id;
              if (fn === events[i].fn && isId || !fn && isId) {
                events.splice(i, 1);
                break;
              }
            }
          } else if (event) {
            self["_on" + event] = [];
          } else {
            var keys = Object.keys(self);
            for (i = 0; i < keys.length; i++) {
              if (keys[i].indexOf("_on") === 0 && Array.isArray(self[keys[i]])) {
                self[keys[i]] = [];
              }
            }
          }
          return self;
        },
        /**
         * Listen to a custom event and remove it once fired.
         * @param  {String}   event Event name.
         * @param  {Function} fn    Listener to call.
         * @param  {Number}   id    (optional) Only listen to events for this sound.
         * @return {Howl}
         */
        once: function(event, fn, id) {
          var self = this;
          self.on(event, fn, id, 1);
          return self;
        },
        /**
         * Emit all events of a specific type and pass the sound id.
         * @param  {String} event Event name.
         * @param  {Number} id    Sound ID.
         * @param  {Number} msg   Message to go with event.
         * @return {Howl}
         */
        _emit: function(event, id, msg) {
          var self = this;
          var events = self["_on" + event];
          for (var i = events.length - 1; i >= 0; i--) {
            if (!events[i].id || events[i].id === id || event === "load") {
              setTimeout(function(fn) {
                fn.call(this, id, msg);
              }.bind(self, events[i].fn), 0);
              if (events[i].once) {
                self.off(event, events[i].fn, events[i].id);
              }
            }
          }
          self._loadQueue(event);
          return self;
        },
        /**
         * Queue of actions initiated before the sound has loaded.
         * These will be called in sequence, with the next only firing
         * after the previous has finished executing (even if async like play).
         * @return {Howl}
         */
        _loadQueue: function(event) {
          var self = this;
          if (self._queue.length > 0) {
            var task = self._queue[0];
            if (task.event === event) {
              self._queue.shift();
              self._loadQueue();
            }
            if (!event) {
              task.action();
            }
          }
          return self;
        },
        /**
         * Fired when playback ends at the end of the duration.
         * @param  {Sound} sound The sound object to work with.
         * @return {Howl}
         */
        _ended: function(sound) {
          var self = this;
          var sprite = sound._sprite;
          if (!self._webAudio && sound._node && !sound._node.paused && !sound._node.ended && sound._node.currentTime < sound._stop) {
            setTimeout(self._ended.bind(self, sound), 100);
            return self;
          }
          var loop = !!(sound._loop || self._sprite[sprite][2]);
          self._emit("end", sound._id);
          if (!self._webAudio && loop) {
            self.stop(sound._id, true).play(sound._id);
          }
          if (self._webAudio && loop) {
            self._emit("play", sound._id);
            sound._seek = sound._start || 0;
            sound._rateSeek = 0;
            sound._playStart = Howler3.ctx.currentTime;
            var timeout = (sound._stop - sound._start) * 1e3 / Math.abs(sound._rate);
            self._endTimers[sound._id] = setTimeout(self._ended.bind(self, sound), timeout);
          }
          if (self._webAudio && !loop) {
            sound._paused = true;
            sound._ended = true;
            sound._seek = sound._start || 0;
            sound._rateSeek = 0;
            self._clearTimer(sound._id);
            self._cleanBuffer(sound._node);
            Howler3._autoSuspend();
          }
          if (!self._webAudio && !loop) {
            self.stop(sound._id, true);
          }
          return self;
        },
        /**
         * Clear the end timer for a sound playback.
         * @param  {Number} id The sound ID.
         * @return {Howl}
         */
        _clearTimer: function(id) {
          var self = this;
          if (self._endTimers[id]) {
            if (typeof self._endTimers[id] !== "function") {
              clearTimeout(self._endTimers[id]);
            } else {
              var sound = self._soundById(id);
              if (sound && sound._node) {
                sound._node.removeEventListener("ended", self._endTimers[id], false);
              }
            }
            delete self._endTimers[id];
          }
          return self;
        },
        /**
         * Return the sound identified by this ID, or return null.
         * @param  {Number} id Sound ID
         * @return {Object}    Sound object or null.
         */
        _soundById: function(id) {
          var self = this;
          for (var i = 0; i < self._sounds.length; i++) {
            if (id === self._sounds[i]._id) {
              return self._sounds[i];
            }
          }
          return null;
        },
        /**
         * Return an inactive sound from the pool or create a new one.
         * @return {Sound} Sound playback object.
         */
        _inactiveSound: function() {
          var self = this;
          self._drain();
          for (var i = 0; i < self._sounds.length; i++) {
            if (self._sounds[i]._ended) {
              return self._sounds[i].reset();
            }
          }
          return new Sound2(self);
        },
        /**
         * Drain excess inactive sounds from the pool.
         */
        _drain: function() {
          var self = this;
          var limit = self._pool;
          var cnt = 0;
          var i = 0;
          if (self._sounds.length < limit) {
            return;
          }
          for (i = 0; i < self._sounds.length; i++) {
            if (self._sounds[i]._ended) {
              cnt++;
            }
          }
          for (i = self._sounds.length - 1; i >= 0; i--) {
            if (cnt <= limit) {
              return;
            }
            if (self._sounds[i]._ended) {
              if (self._webAudio && self._sounds[i]._node) {
                self._sounds[i]._node.disconnect(0);
              }
              self._sounds.splice(i, 1);
              cnt--;
            }
          }
        },
        /**
         * Get all ID's from the sounds pool.
         * @param  {Number} id Only return one ID if one is passed.
         * @return {Array}    Array of IDs.
         */
        _getSoundIds: function(id) {
          var self = this;
          if (typeof id === "undefined") {
            var ids = [];
            for (var i = 0; i < self._sounds.length; i++) {
              ids.push(self._sounds[i]._id);
            }
            return ids;
          } else {
            return [id];
          }
        },
        /**
         * Load the sound back into the buffer source.
         * @param  {Sound} sound The sound object to work with.
         * @return {Howl}
         */
        _refreshBuffer: function(sound) {
          var self = this;
          sound._node.bufferSource = Howler3.ctx.createBufferSource();
          sound._node.bufferSource.buffer = cache[self._src];
          if (sound._panner) {
            sound._node.bufferSource.connect(sound._panner);
          } else {
            sound._node.bufferSource.connect(sound._node);
          }
          sound._node.bufferSource.loop = sound._loop;
          if (sound._loop) {
            sound._node.bufferSource.loopStart = sound._start || 0;
            sound._node.bufferSource.loopEnd = sound._stop || 0;
          }
          sound._node.bufferSource.playbackRate.setValueAtTime(sound._rate, Howler3.ctx.currentTime);
          return self;
        },
        /**
         * Prevent memory leaks by cleaning up the buffer source after playback.
         * @param  {Object} node Sound's audio node containing the buffer source.
         * @return {Howl}
         */
        _cleanBuffer: function(node) {
          var self = this;
          var isIOS = Howler3._navigator && Howler3._navigator.vendor.indexOf("Apple") >= 0;
          if (!node.bufferSource) {
            return self;
          }
          if (Howler3._scratchBuffer && node.bufferSource) {
            node.bufferSource.onended = null;
            node.bufferSource.disconnect(0);
            if (isIOS) {
              try {
                node.bufferSource.buffer = Howler3._scratchBuffer;
              } catch (e) {
              }
            }
          }
          node.bufferSource = null;
          return self;
        },
        /**
         * Set the source to a 0-second silence to stop any downloading (except in IE).
         * @param  {Object} node Audio node to clear.
         */
        _clearSound: function(node) {
          var checkIE = /MSIE |Trident\//.test(Howler3._navigator && Howler3._navigator.userAgent);
          if (!checkIE) {
            node.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";
          }
        }
      };
      var Sound2 = function(howl) {
        this._parent = howl;
        this.init();
      };
      Sound2.prototype = {
        /**
         * Initialize a new Sound object.
         * @return {Sound}
         */
        init: function() {
          var self = this;
          var parent = self._parent;
          self._muted = parent._muted;
          self._loop = parent._loop;
          self._volume = parent._volume;
          self._rate = parent._rate;
          self._seek = 0;
          self._paused = true;
          self._ended = true;
          self._sprite = "__default";
          self._id = ++Howler3._counter;
          parent._sounds.push(self);
          self.create();
          return self;
        },
        /**
         * Create and setup a new sound object, whether HTML5 Audio or Web Audio.
         * @return {Sound}
         */
        create: function() {
          var self = this;
          var parent = self._parent;
          var volume = Howler3._muted || self._muted || self._parent._muted ? 0 : self._volume;
          if (parent._webAudio) {
            self._node = typeof Howler3.ctx.createGain === "undefined" ? Howler3.ctx.createGainNode() : Howler3.ctx.createGain();
            self._node.gain.setValueAtTime(volume, Howler3.ctx.currentTime);
            self._node.paused = true;
            self._node.connect(Howler3.masterGain);
          } else if (!Howler3.noAudio) {
            self._node = Howler3._obtainHtml5Audio();
            self._errorFn = self._errorListener.bind(self);
            self._node.addEventListener("error", self._errorFn, false);
            self._loadFn = self._loadListener.bind(self);
            self._node.addEventListener(Howler3._canPlayEvent, self._loadFn, false);
            self._endFn = self._endListener.bind(self);
            self._node.addEventListener("ended", self._endFn, false);
            self._node.src = parent._src;
            self._node.preload = parent._preload === true ? "auto" : parent._preload;
            self._node.volume = volume * Howler3.volume();
            self._node.load();
          }
          return self;
        },
        /**
         * Reset the parameters of this sound to the original state (for recycle).
         * @return {Sound}
         */
        reset: function() {
          var self = this;
          var parent = self._parent;
          self._muted = parent._muted;
          self._loop = parent._loop;
          self._volume = parent._volume;
          self._rate = parent._rate;
          self._seek = 0;
          self._rateSeek = 0;
          self._paused = true;
          self._ended = true;
          self._sprite = "__default";
          self._id = ++Howler3._counter;
          return self;
        },
        /**
         * HTML5 Audio error listener callback.
         */
        _errorListener: function() {
          var self = this;
          self._parent._emit("loaderror", self._id, self._node.error ? self._node.error.code : 0);
          self._node.removeEventListener("error", self._errorFn, false);
        },
        /**
         * HTML5 Audio canplaythrough listener callback.
         */
        _loadListener: function() {
          var self = this;
          var parent = self._parent;
          parent._duration = Math.ceil(self._node.duration * 10) / 10;
          if (Object.keys(parent._sprite).length === 0) {
            parent._sprite = { __default: [0, parent._duration * 1e3] };
          }
          if (parent._state !== "loaded") {
            parent._state = "loaded";
            parent._emit("load");
            parent._loadQueue();
          }
          self._node.removeEventListener(Howler3._canPlayEvent, self._loadFn, false);
        },
        /**
         * HTML5 Audio ended listener callback.
         */
        _endListener: function() {
          var self = this;
          var parent = self._parent;
          if (parent._duration === Infinity) {
            parent._duration = Math.ceil(self._node.duration * 10) / 10;
            if (parent._sprite.__default[1] === Infinity) {
              parent._sprite.__default[1] = parent._duration * 1e3;
            }
            parent._ended(self);
          }
          self._node.removeEventListener("ended", self._endFn, false);
        }
      };
      var cache = {};
      var loadBuffer = function(self) {
        var url = self._src;
        if (cache[url]) {
          self._duration = cache[url].duration;
          loadSound(self);
          return;
        }
        if (/^data:[^;]+;base64,/.test(url)) {
          var data = atob(url.split(",")[1]);
          var dataView = new Uint8Array(data.length);
          for (var i = 0; i < data.length; ++i) {
            dataView[i] = data.charCodeAt(i);
          }
          decodeAudioData(dataView.buffer, self);
        } else {
          var xhr = new XMLHttpRequest();
          xhr.open(self._xhr.method, url, true);
          xhr.withCredentials = self._xhr.withCredentials;
          xhr.responseType = "arraybuffer";
          if (self._xhr.headers) {
            Object.keys(self._xhr.headers).forEach(function(key) {
              xhr.setRequestHeader(key, self._xhr.headers[key]);
            });
          }
          xhr.onload = function() {
            var code = (xhr.status + "")[0];
            if (code !== "0" && code !== "2" && code !== "3") {
              self._emit("loaderror", null, "Failed loading audio file with status: " + xhr.status + ".");
              return;
            }
            decodeAudioData(xhr.response, self);
          };
          xhr.onerror = function() {
            if (self._webAudio) {
              self._html5 = true;
              self._webAudio = false;
              self._sounds = [];
              delete cache[url];
              self.load();
            }
          };
          safeXhrSend(xhr);
        }
      };
      var safeXhrSend = function(xhr) {
        try {
          xhr.send();
        } catch (e) {
          xhr.onerror();
        }
      };
      var decodeAudioData = function(arraybuffer, self) {
        var error = function() {
          self._emit("loaderror", null, "Decoding audio data failed.");
        };
        var success = function(buffer) {
          if (buffer && self._sounds.length > 0) {
            cache[self._src] = buffer;
            loadSound(self, buffer);
          } else {
            error();
          }
        };
        if (typeof Promise !== "undefined" && Howler3.ctx.decodeAudioData.length === 1) {
          Howler3.ctx.decodeAudioData(arraybuffer).then(success).catch(error);
        } else {
          Howler3.ctx.decodeAudioData(arraybuffer, success, error);
        }
      };
      var loadSound = function(self, buffer) {
        if (buffer && !self._duration) {
          self._duration = buffer.duration;
        }
        if (Object.keys(self._sprite).length === 0) {
          self._sprite = { __default: [0, self._duration * 1e3] };
        }
        if (self._state !== "loaded") {
          self._state = "loaded";
          self._emit("load");
          self._loadQueue();
        }
      };
      var setupAudioContext = function() {
        if (!Howler3.usingWebAudio) {
          return;
        }
        try {
          if (typeof AudioContext !== "undefined") {
            Howler3.ctx = new AudioContext();
          } else if (typeof webkitAudioContext !== "undefined") {
            Howler3.ctx = new webkitAudioContext();
          } else {
            Howler3.usingWebAudio = false;
          }
        } catch (e) {
          Howler3.usingWebAudio = false;
        }
        if (!Howler3.ctx) {
          Howler3.usingWebAudio = false;
        }
        var iOS = /iP(hone|od|ad)/.test(Howler3._navigator && Howler3._navigator.platform);
        var appVersion = Howler3._navigator && Howler3._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/);
        var version = appVersion ? parseInt(appVersion[1], 10) : null;
        if (iOS && version && version < 9) {
          var safari = /safari/.test(Howler3._navigator && Howler3._navigator.userAgent.toLowerCase());
          if (Howler3._navigator && !safari) {
            Howler3.usingWebAudio = false;
          }
        }
        if (Howler3.usingWebAudio) {
          Howler3.masterGain = typeof Howler3.ctx.createGain === "undefined" ? Howler3.ctx.createGainNode() : Howler3.ctx.createGain();
          Howler3.masterGain.gain.setValueAtTime(Howler3._muted ? 0 : Howler3._volume, Howler3.ctx.currentTime);
          Howler3.masterGain.connect(Howler3.ctx.destination);
        }
        Howler3._setup();
      };
      if (typeof define === "function" && define.amd) {
        define([], function() {
          return {
            Howler: Howler3,
            Howl: Howl3
          };
        });
      }
      if (typeof exports !== "undefined") {
        exports.Howler = Howler3;
        exports.Howl = Howl3;
      }
      if (typeof global !== "undefined") {
        global.HowlerGlobal = HowlerGlobal2;
        global.Howler = Howler3;
        global.Howl = Howl3;
        global.Sound = Sound2;
      } else if (typeof window !== "undefined") {
        window.HowlerGlobal = HowlerGlobal2;
        window.Howler = Howler3;
        window.Howl = Howl3;
        window.Sound = Sound2;
      }
    })();
    (function() {
      "use strict";
      HowlerGlobal.prototype._pos = [0, 0, 0];
      HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0];
      HowlerGlobal.prototype.stereo = function(pan) {
        var self = this;
        if (!self.ctx || !self.ctx.listener) {
          return self;
        }
        for (var i = self._howls.length - 1; i >= 0; i--) {
          self._howls[i].stereo(pan);
        }
        return self;
      };
      HowlerGlobal.prototype.pos = function(x, y, z) {
        var self = this;
        if (!self.ctx || !self.ctx.listener) {
          return self;
        }
        y = typeof y !== "number" ? self._pos[1] : y;
        z = typeof z !== "number" ? self._pos[2] : z;
        if (typeof x === "number") {
          self._pos = [x, y, z];
          if (typeof self.ctx.listener.positionX !== "undefined") {
            self.ctx.listener.positionX.setTargetAtTime(self._pos[0], Howler.ctx.currentTime, 0.1);
            self.ctx.listener.positionY.setTargetAtTime(self._pos[1], Howler.ctx.currentTime, 0.1);
            self.ctx.listener.positionZ.setTargetAtTime(self._pos[2], Howler.ctx.currentTime, 0.1);
          } else {
            self.ctx.listener.setPosition(self._pos[0], self._pos[1], self._pos[2]);
          }
        } else {
          return self._pos;
        }
        return self;
      };
      HowlerGlobal.prototype.orientation = function(x, y, z, xUp, yUp, zUp) {
        var self = this;
        if (!self.ctx || !self.ctx.listener) {
          return self;
        }
        var or = self._orientation;
        y = typeof y !== "number" ? or[1] : y;
        z = typeof z !== "number" ? or[2] : z;
        xUp = typeof xUp !== "number" ? or[3] : xUp;
        yUp = typeof yUp !== "number" ? or[4] : yUp;
        zUp = typeof zUp !== "number" ? or[5] : zUp;
        if (typeof x === "number") {
          self._orientation = [x, y, z, xUp, yUp, zUp];
          if (typeof self.ctx.listener.forwardX !== "undefined") {
            self.ctx.listener.forwardX.setTargetAtTime(x, Howler.ctx.currentTime, 0.1);
            self.ctx.listener.forwardY.setTargetAtTime(y, Howler.ctx.currentTime, 0.1);
            self.ctx.listener.forwardZ.setTargetAtTime(z, Howler.ctx.currentTime, 0.1);
            self.ctx.listener.upX.setTargetAtTime(xUp, Howler.ctx.currentTime, 0.1);
            self.ctx.listener.upY.setTargetAtTime(yUp, Howler.ctx.currentTime, 0.1);
            self.ctx.listener.upZ.setTargetAtTime(zUp, Howler.ctx.currentTime, 0.1);
          } else {
            self.ctx.listener.setOrientation(x, y, z, xUp, yUp, zUp);
          }
        } else {
          return or;
        }
        return self;
      };
      Howl.prototype.init = /* @__PURE__ */ (function(_super) {
        return function(o) {
          var self = this;
          self._orientation = o.orientation || [1, 0, 0];
          self._stereo = o.stereo || null;
          self._pos = o.pos || null;
          self._pannerAttr = {
            coneInnerAngle: typeof o.coneInnerAngle !== "undefined" ? o.coneInnerAngle : 360,
            coneOuterAngle: typeof o.coneOuterAngle !== "undefined" ? o.coneOuterAngle : 360,
            coneOuterGain: typeof o.coneOuterGain !== "undefined" ? o.coneOuterGain : 0,
            distanceModel: typeof o.distanceModel !== "undefined" ? o.distanceModel : "inverse",
            maxDistance: typeof o.maxDistance !== "undefined" ? o.maxDistance : 1e4,
            panningModel: typeof o.panningModel !== "undefined" ? o.panningModel : "HRTF",
            refDistance: typeof o.refDistance !== "undefined" ? o.refDistance : 1,
            rolloffFactor: typeof o.rolloffFactor !== "undefined" ? o.rolloffFactor : 1
          };
          self._onstereo = o.onstereo ? [{ fn: o.onstereo }] : [];
          self._onpos = o.onpos ? [{ fn: o.onpos }] : [];
          self._onorientation = o.onorientation ? [{ fn: o.onorientation }] : [];
          return _super.call(this, o);
        };
      })(Howl.prototype.init);
      Howl.prototype.stereo = function(pan, id) {
        var self = this;
        if (!self._webAudio) {
          return self;
        }
        if (self._state !== "loaded") {
          self._queue.push({
            event: "stereo",
            action: function() {
              self.stereo(pan, id);
            }
          });
          return self;
        }
        var pannerType = typeof Howler.ctx.createStereoPanner === "undefined" ? "spatial" : "stereo";
        if (typeof id === "undefined") {
          if (typeof pan === "number") {
            self._stereo = pan;
            self._pos = [pan, 0, 0];
          } else {
            return self._stereo;
          }
        }
        var ids = self._getSoundIds(id);
        for (var i = 0; i < ids.length; i++) {
          var sound = self._soundById(ids[i]);
          if (sound) {
            if (typeof pan === "number") {
              sound._stereo = pan;
              sound._pos = [pan, 0, 0];
              if (sound._node) {
                sound._pannerAttr.panningModel = "equalpower";
                if (!sound._panner || !sound._panner.pan) {
                  setupPanner(sound, pannerType);
                }
                if (pannerType === "spatial") {
                  if (typeof sound._panner.positionX !== "undefined") {
                    sound._panner.positionX.setValueAtTime(pan, Howler.ctx.currentTime);
                    sound._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime);
                    sound._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime);
                  } else {
                    sound._panner.setPosition(pan, 0, 0);
                  }
                } else {
                  sound._panner.pan.setValueAtTime(pan, Howler.ctx.currentTime);
                }
              }
              self._emit("stereo", sound._id);
            } else {
              return sound._stereo;
            }
          }
        }
        return self;
      };
      Howl.prototype.pos = function(x, y, z, id) {
        var self = this;
        if (!self._webAudio) {
          return self;
        }
        if (self._state !== "loaded") {
          self._queue.push({
            event: "pos",
            action: function() {
              self.pos(x, y, z, id);
            }
          });
          return self;
        }
        y = typeof y !== "number" ? 0 : y;
        z = typeof z !== "number" ? -0.5 : z;
        if (typeof id === "undefined") {
          if (typeof x === "number") {
            self._pos = [x, y, z];
          } else {
            return self._pos;
          }
        }
        var ids = self._getSoundIds(id);
        for (var i = 0; i < ids.length; i++) {
          var sound = self._soundById(ids[i]);
          if (sound) {
            if (typeof x === "number") {
              sound._pos = [x, y, z];
              if (sound._node) {
                if (!sound._panner || sound._panner.pan) {
                  setupPanner(sound, "spatial");
                }
                if (typeof sound._panner.positionX !== "undefined") {
                  sound._panner.positionX.setValueAtTime(x, Howler.ctx.currentTime);
                  sound._panner.positionY.setValueAtTime(y, Howler.ctx.currentTime);
                  sound._panner.positionZ.setValueAtTime(z, Howler.ctx.currentTime);
                } else {
                  sound._panner.setPosition(x, y, z);
                }
              }
              self._emit("pos", sound._id);
            } else {
              return sound._pos;
            }
          }
        }
        return self;
      };
      Howl.prototype.orientation = function(x, y, z, id) {
        var self = this;
        if (!self._webAudio) {
          return self;
        }
        if (self._state !== "loaded") {
          self._queue.push({
            event: "orientation",
            action: function() {
              self.orientation(x, y, z, id);
            }
          });
          return self;
        }
        y = typeof y !== "number" ? self._orientation[1] : y;
        z = typeof z !== "number" ? self._orientation[2] : z;
        if (typeof id === "undefined") {
          if (typeof x === "number") {
            self._orientation = [x, y, z];
          } else {
            return self._orientation;
          }
        }
        var ids = self._getSoundIds(id);
        for (var i = 0; i < ids.length; i++) {
          var sound = self._soundById(ids[i]);
          if (sound) {
            if (typeof x === "number") {
              sound._orientation = [x, y, z];
              if (sound._node) {
                if (!sound._panner) {
                  if (!sound._pos) {
                    sound._pos = self._pos || [0, 0, -0.5];
                  }
                  setupPanner(sound, "spatial");
                }
                if (typeof sound._panner.orientationX !== "undefined") {
                  sound._panner.orientationX.setValueAtTime(x, Howler.ctx.currentTime);
                  sound._panner.orientationY.setValueAtTime(y, Howler.ctx.currentTime);
                  sound._panner.orientationZ.setValueAtTime(z, Howler.ctx.currentTime);
                } else {
                  sound._panner.setOrientation(x, y, z);
                }
              }
              self._emit("orientation", sound._id);
            } else {
              return sound._orientation;
            }
          }
        }
        return self;
      };
      Howl.prototype.pannerAttr = function() {
        var self = this;
        var args = arguments;
        var o, id, sound;
        if (!self._webAudio) {
          return self;
        }
        if (args.length === 0) {
          return self._pannerAttr;
        } else if (args.length === 1) {
          if (typeof args[0] === "object") {
            o = args[0];
            if (typeof id === "undefined") {
              if (!o.pannerAttr) {
                o.pannerAttr = {
                  coneInnerAngle: o.coneInnerAngle,
                  coneOuterAngle: o.coneOuterAngle,
                  coneOuterGain: o.coneOuterGain,
                  distanceModel: o.distanceModel,
                  maxDistance: o.maxDistance,
                  refDistance: o.refDistance,
                  rolloffFactor: o.rolloffFactor,
                  panningModel: o.panningModel
                };
              }
              self._pannerAttr = {
                coneInnerAngle: typeof o.pannerAttr.coneInnerAngle !== "undefined" ? o.pannerAttr.coneInnerAngle : self._coneInnerAngle,
                coneOuterAngle: typeof o.pannerAttr.coneOuterAngle !== "undefined" ? o.pannerAttr.coneOuterAngle : self._coneOuterAngle,
                coneOuterGain: typeof o.pannerAttr.coneOuterGain !== "undefined" ? o.pannerAttr.coneOuterGain : self._coneOuterGain,
                distanceModel: typeof o.pannerAttr.distanceModel !== "undefined" ? o.pannerAttr.distanceModel : self._distanceModel,
                maxDistance: typeof o.pannerAttr.maxDistance !== "undefined" ? o.pannerAttr.maxDistance : self._maxDistance,
                refDistance: typeof o.pannerAttr.refDistance !== "undefined" ? o.pannerAttr.refDistance : self._refDistance,
                rolloffFactor: typeof o.pannerAttr.rolloffFactor !== "undefined" ? o.pannerAttr.rolloffFactor : self._rolloffFactor,
                panningModel: typeof o.pannerAttr.panningModel !== "undefined" ? o.pannerAttr.panningModel : self._panningModel
              };
            }
          } else {
            sound = self._soundById(parseInt(args[0], 10));
            return sound ? sound._pannerAttr : self._pannerAttr;
          }
        } else if (args.length === 2) {
          o = args[0];
          id = parseInt(args[1], 10);
        }
        var ids = self._getSoundIds(id);
        for (var i = 0; i < ids.length; i++) {
          sound = self._soundById(ids[i]);
          if (sound) {
            var pa = sound._pannerAttr;
            pa = {
              coneInnerAngle: typeof o.coneInnerAngle !== "undefined" ? o.coneInnerAngle : pa.coneInnerAngle,
              coneOuterAngle: typeof o.coneOuterAngle !== "undefined" ? o.coneOuterAngle : pa.coneOuterAngle,
              coneOuterGain: typeof o.coneOuterGain !== "undefined" ? o.coneOuterGain : pa.coneOuterGain,
              distanceModel: typeof o.distanceModel !== "undefined" ? o.distanceModel : pa.distanceModel,
              maxDistance: typeof o.maxDistance !== "undefined" ? o.maxDistance : pa.maxDistance,
              refDistance: typeof o.refDistance !== "undefined" ? o.refDistance : pa.refDistance,
              rolloffFactor: typeof o.rolloffFactor !== "undefined" ? o.rolloffFactor : pa.rolloffFactor,
              panningModel: typeof o.panningModel !== "undefined" ? o.panningModel : pa.panningModel
            };
            var panner = sound._panner;
            if (!panner) {
              if (!sound._pos) {
                sound._pos = self._pos || [0, 0, -0.5];
              }
              setupPanner(sound, "spatial");
              panner = sound._panner;
            }
            panner.coneInnerAngle = pa.coneInnerAngle;
            panner.coneOuterAngle = pa.coneOuterAngle;
            panner.coneOuterGain = pa.coneOuterGain;
            panner.distanceModel = pa.distanceModel;
            panner.maxDistance = pa.maxDistance;
            panner.refDistance = pa.refDistance;
            panner.rolloffFactor = pa.rolloffFactor;
            panner.panningModel = pa.panningModel;
          }
        }
        return self;
      };
      Sound.prototype.init = /* @__PURE__ */ (function(_super) {
        return function() {
          var self = this;
          var parent = self._parent;
          self._orientation = parent._orientation;
          self._stereo = parent._stereo;
          self._pos = parent._pos;
          self._pannerAttr = parent._pannerAttr;
          _super.call(this);
          if (self._stereo) {
            parent.stereo(self._stereo);
          } else if (self._pos) {
            parent.pos(self._pos[0], self._pos[1], self._pos[2], self._id);
          }
        };
      })(Sound.prototype.init);
      Sound.prototype.reset = /* @__PURE__ */ (function(_super) {
        return function() {
          var self = this;
          var parent = self._parent;
          self._orientation = parent._orientation;
          self._stereo = parent._stereo;
          self._pos = parent._pos;
          self._pannerAttr = parent._pannerAttr;
          if (self._stereo) {
            parent.stereo(self._stereo);
          } else if (self._pos) {
            parent.pos(self._pos[0], self._pos[1], self._pos[2], self._id);
          } else if (self._panner) {
            self._panner.disconnect(0);
            self._panner = void 0;
            parent._refreshBuffer(self);
          }
          return _super.call(this);
        };
      })(Sound.prototype.reset);
      var setupPanner = function(sound, type) {
        type = type || "spatial";
        if (type === "spatial") {
          sound._panner = Howler.ctx.createPanner();
          sound._panner.coneInnerAngle = sound._pannerAttr.coneInnerAngle;
          sound._panner.coneOuterAngle = sound._pannerAttr.coneOuterAngle;
          sound._panner.coneOuterGain = sound._pannerAttr.coneOuterGain;
          sound._panner.distanceModel = sound._pannerAttr.distanceModel;
          sound._panner.maxDistance = sound._pannerAttr.maxDistance;
          sound._panner.refDistance = sound._pannerAttr.refDistance;
          sound._panner.rolloffFactor = sound._pannerAttr.rolloffFactor;
          sound._panner.panningModel = sound._pannerAttr.panningModel;
          if (typeof sound._panner.positionX !== "undefined") {
            sound._panner.positionX.setValueAtTime(sound._pos[0], Howler.ctx.currentTime);
            sound._panner.positionY.setValueAtTime(sound._pos[1], Howler.ctx.currentTime);
            sound._panner.positionZ.setValueAtTime(sound._pos[2], Howler.ctx.currentTime);
          } else {
            sound._panner.setPosition(sound._pos[0], sound._pos[1], sound._pos[2]);
          }
          if (typeof sound._panner.orientationX !== "undefined") {
            sound._panner.orientationX.setValueAtTime(sound._orientation[0], Howler.ctx.currentTime);
            sound._panner.orientationY.setValueAtTime(sound._orientation[1], Howler.ctx.currentTime);
            sound._panner.orientationZ.setValueAtTime(sound._orientation[2], Howler.ctx.currentTime);
          } else {
            sound._panner.setOrientation(sound._orientation[0], sound._orientation[1], sound._orientation[2]);
          }
        } else {
          sound._panner = Howler.ctx.createStereoPanner();
          sound._panner.pan.setValueAtTime(sound._stereo, Howler.ctx.currentTime);
        }
        sound._panner.connect(sound._node);
        if (!sound._paused) {
          sound._parent.pause(sound._id, true).play(sound._id, true);
        }
      };
    })();
  }
});

// src/main.ts
import * as THREE3 from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

// src/types.ts
var BLASTERS = [
  {
    id: 0,
    nameKey: "blaster_0",
    cooldown: 0.14,
    speed: 36,
    damage: 14,
    trapPower: 22,
    popMultiplier: 2.3,
    cost: 0,
    regenPerSec: 100,
    color: 5687230,
    maxBounces: 0,
    pelletCount: 1,
    spreadRad: 0.015,
    radius: 0.22
  },
  {
    id: 1,
    nameKey: "blaster_1",
    cooldown: 0.34,
    speed: 26,
    damage: 20,
    trapPower: 38,
    popMultiplier: 1.9,
    cost: 16,
    regenPerSec: 28,
    color: 16752253,
    maxBounces: 4,
    pelletCount: 1,
    spreadRad: 0.01,
    radius: 0.34
  },
  {
    id: 2,
    nameKey: "blaster_2",
    cooldown: 0.44,
    speed: 22,
    damage: 9,
    trapPower: 28,
    popMultiplier: 1.4,
    cost: 22,
    regenPerSec: 32,
    color: 11900661,
    maxBounces: 0,
    pelletCount: 5,
    spreadRad: 0.17,
    radius: 0.28
  }
];
var PERK_POOL = [
  { id: "fast_trap", icon: "fast_trap", titleKey: "perk_fast_trap_title", descKey: "perk_fast_trap_desc" },
  { id: "super_bounce", icon: "super_bounce", titleKey: "perk_super_bounce_title", descKey: "perk_super_bounce_desc" },
  { id: "turbo_dash", icon: "turbo_dash", titleKey: "perk_turbo_dash_title", descKey: "perk_turbo_dash_desc" },
  { id: "wide_foam", icon: "wide_foam", titleKey: "perk_wide_foam_title", descKey: "perk_wide_foam_desc" },
  { id: "chain_pop", icon: "chain_pop", titleKey: "perk_chain_pop_title", descKey: "perk_chain_pop_desc" },
  { id: "sponge_shield", icon: "sponge_shield", titleKey: "perk_sponge_shield_title", descKey: "perk_sponge_shield_desc" }
].concat([
  { id: "bank_chain", icon: "super_bounce", titleKey: "perk_bank_chain_title", descKey: "perk_bank_chain_desc" },
  { id: "foam_skates", icon: "wide_foam", titleKey: "perk_foam_skates_title", descKey: "perk_foam_skates_desc" },
  { id: "rapid_valve", icon: "fast_trap", titleKey: "perk_rapid_valve_title", descKey: "perk_rapid_valve_desc" },
  { id: "refill_pack", icon: "sponge_shield", titleKey: "perk_refill_pack_title", descKey: "perk_refill_pack_desc" },
  { id: "hard_shell", icon: "sponge_shield", titleKey: "perk_hard_shell_title", descKey: "perk_hard_shell_desc" },
  { id: "dash_rebound", icon: "turbo_dash", titleKey: "perk_dash_rebound_title", descKey: "perk_dash_rebound_desc" },
  { id: "precision", icon: "chain_pop", titleKey: "perk_precision_title", descKey: "perk_precision_desc" },
  { id: "quick_combo", icon: "chain_pop", titleKey: "perk_quick_combo_title", descKey: "perk_quick_combo_desc" }
]);
var ARENAS = [
  {
    id: "workshop",
    icon: "arena_workshop",
    accent: "#49BEB7",
    nameKey: "arena_workshop_name",
    tagKey: "arena_workshop_tag",
    contractKey: "arena_workshop_contract",
    gravity: 22,
    jumpVel: 8.4,
    encounters: [
      {
        index: 1,
        kind: "wave",
        titleKey: "enc_ws_1_title",
        objectiveKey: "enc_ws_1_obj",
        wave: ["spinner", "spinner", "hopper", "spinner", "hopper"]
      },
      {
        index: 2,
        kind: "scavenger",
        titleKey: "enc_ws_2_title",
        objectiveKey: "enc_ws_2_obj",
        timeLimit: 45,
        wave: ["hopper", "spinner"]
      },
      {
        index: 3,
        kind: "wave",
        titleKey: "enc_ws_3_title",
        objectiveKey: "enc_ws_3_obj",
        wave: ["heavy", "heavy", "repairer", "repairer", "spinner", "hopper"]
      },
      {
        index: 4,
        kind: "defense",
        titleKey: "enc_ws_4_title",
        objectiveKey: "enc_ws_4_obj",
        timeLimit: 38,
        wave: ["spinner", "hopper", "heavy", "repairer"]
      },
      {
        index: 5,
        kind: "boss",
        titleKey: "enc_ws_5_title",
        objectiveKey: "enc_ws_5_obj"
      }
    ]
  },
  {
    id: "conveyor_tower",
    icon: "arena_tower",
    accent: "#FF9472",
    nameKey: "arena_tower_name",
    tagKey: "arena_tower_tag",
    contractKey: "arena_tower_contract",
    gravity: 22,
    jumpVel: 8.6,
    encounters: [
      {
        index: 1,
        kind: "wave",
        titleKey: "enc_tw_1_title",
        objectiveKey: "enc_tw_1_obj",
        wave: ["foam_roller", "hopper", "spinner", "foam_roller", "hopper"]
      },
      {
        index: 2,
        kind: "wave",
        titleKey: "enc_tw_2_title",
        objectiveKey: "enc_tw_2_obj",
        wave: ["heavy", "repairer", "foam_roller", "split_bot", "hopper"]
      },
      {
        index: 3,
        kind: "wave",
        titleKey: "enc_tw_3_title",
        objectiveKey: "enc_tw_3_obj",
        wave: ["heavy", "heavy", "foam_roller", "split_bot", "repairer", "hopper"]
      }
    ]
  },
  {
    id: "neon_arcade",
    icon: "arena_arcade",
    accent: "#A88BEB",
    nameKey: "arena_arcade_name",
    tagKey: "arena_arcade_tag",
    contractKey: "arena_arcade_contract",
    gravity: 22,
    jumpVel: 8.5,
    encounters: [
      {
        index: 1,
        kind: "wave",
        titleKey: "enc_na_1_title",
        objectiveKey: "enc_na_1_obj",
        wave: ["split_bot", "spinner", "heavy", "foam_roller", "spinner"]
      },
      {
        index: 2,
        kind: "scavenger",
        titleKey: "enc_na_2_title",
        objectiveKey: "enc_na_2_obj",
        timeLimit: 45,
        wave: ["split_bot", "hopper"]
      },
      {
        index: 3,
        kind: "wave",
        titleKey: "enc_na_3_title",
        objectiveKey: "enc_na_3_obj",
        wave: ["heavy", "foam_roller", "split_bot", "repairer", "hopper", "spinner"]
      }
    ]
  },
  {
    id: "moon_lab",
    icon: "arena_moon",
    accent: "#7CC6FE",
    nameKey: "arena_moon_name",
    tagKey: "arena_moon_tag",
    contractKey: "arena_moon_contract",
    gravity: 11.8,
    jumpVel: 7.9,
    encounters: [
      {
        index: 1,
        kind: "wave",
        titleKey: "enc_ml_1_title",
        objectiveKey: "enc_ml_1_obj",
        wave: ["hopper", "hopper", "split_bot", "repairer", "spinner"]
      },
      {
        index: 2,
        kind: "defense",
        titleKey: "enc_ml_2_title",
        objectiveKey: "enc_ml_2_obj",
        timeLimit: 36,
        wave: ["hopper", "foam_roller", "split_bot", "repairer"]
      },
      {
        index: 3,
        kind: "wave",
        titleKey: "enc_ml_3_title",
        objectiveKey: "enc_ml_3_obj",
        wave: ["heavy", "hopper", "hopper", "split_bot", "foam_roller", "repairer"]
      }
    ]
  },
  {
    id: "bubble_foundry",
    icon: "arena_foundry",
    accent: "#FF6457",
    nameKey: "arena_foundry_name",
    tagKey: "arena_foundry_tag",
    contractKey: "arena_foundry_contract",
    gravity: 22,
    jumpVel: 8.6,
    encounters: [
      {
        index: 1,
        kind: "wave",
        titleKey: "enc_bf_1_title",
        objectiveKey: "enc_bf_1_obj",
        wave: ["heavy", "foam_roller", "split_bot", "repairer"]
      },
      {
        index: 2,
        kind: "foundry_boss",
        titleKey: "enc_bf_2_title",
        objectiveKey: "enc_bf_2_obj"
      }
    ]
  },
  {
    id: "spinning_tower",
    icon: "arena_spin_tower",
    accent: "#FF8FAB",
    nameKey: "arena_spin_tower_name",
    tagKey: "arena_spin_tower_tag",
    contractKey: "arena_spin_tower_contract",
    gravity: 21.5,
    jumpVel: 8.9,
    encounters: [
      {
        index: 1,
        kind: "rescue",
        titleKey: "enc_st_1_title",
        objectiveKey: "enc_st_1_obj",
        wave: ["vacuum_bot", "windup_splitter", "hopper", "spinner"]
      },
      {
        index: 2,
        kind: "rescue",
        titleKey: "enc_st_2_title",
        objectiveKey: "enc_st_2_obj",
        wave: ["shield_giver", "vacuum_bot", "windup_splitter", "heavy"]
      }
    ]
  },
  {
    id: "mirror_pinball",
    icon: "arena_pinball",
    accent: "#56C7BE",
    nameKey: "arena_pinball_name",
    tagKey: "arena_pinball_tag",
    contractKey: "arena_pinball_contract",
    gravity: 22,
    jumpVel: 8.5,
    encounters: [
      {
        index: 1,
        kind: "ricochet",
        titleKey: "enc_mp_1_title",
        objectiveKey: "enc_mp_1_obj",
        wave: ["vacuum_bot", "spinner", "hopper"]
      },
      {
        index: 2,
        kind: "ricochet",
        titleKey: "enc_mp_2_title",
        objectiveKey: "enc_mp_2_obj",
        wave: ["shield_giver", "windup_splitter", "vacuum_bot"]
      }
    ]
  },
  {
    id: "track_train",
    icon: "arena_train",
    accent: "#FFB830",
    nameKey: "arena_train_name",
    tagKey: "arena_train_tag",
    contractKey: "arena_train_contract",
    gravity: 22,
    jumpVel: 8.5,
    encounters: [
      {
        index: 1,
        kind: "escort",
        titleKey: "enc_tt_1_title",
        objectiveKey: "enc_tt_1_obj",
        wave: ["vacuum_bot", "windup_splitter", "spinner", "hopper"]
      }
    ]
  },
  {
    id: "clockwork_theatre",
    icon: "arena_theatre",
    accent: "#B596F5",
    nameKey: "arena_theatre_name",
    tagKey: "arena_theatre_tag",
    contractKey: "arena_theatre_contract",
    gravity: 22,
    jumpVel: 8.6,
    encounters: [
      {
        index: 1,
        kind: "theatre",
        titleKey: "enc_ct_1_title",
        objectiveKey: "enc_ct_1_obj",
        wave: ["shield_giver", "vacuum_bot", "windup_splitter", "spinner"]
      }
    ]
  }
];
var MILESTONES = [
  { id: "first_pop", icon: "bubble", titleKey: "ms_first_pop_title", descKey: "ms_first_pop_desc" },
  { id: "tower_climber", icon: "arena_tower", titleKey: "ms_tower_title", descKey: "ms_tower_desc" },
  { id: "neon_champion", icon: "arena_arcade", titleKey: "ms_arcade_title", descKey: "ms_arcade_desc" },
  { id: "moon_walker", icon: "arena_moon", titleKey: "ms_moon_title", descKey: "ms_moon_desc" },
  { id: "foundry_hero", icon: "boss", titleKey: "ms_foundry_title", descKey: "ms_foundry_desc" },
  { id: "tower_rescuer", icon: "capsule", titleKey: "ms_rescuer_title", descKey: "ms_rescuer_desc" },
  { id: "pinball_wizard", icon: "mirror_switch", titleKey: "ms_pinball_title", descKey: "ms_pinball_desc" },
  { id: "train_guardian", icon: "train", titleKey: "ms_train_title", descKey: "ms_train_desc" },
  { id: "theatre_director", icon: "stage_prop", titleKey: "ms_theatre_title", descKey: "ms_theatre_desc" },
  { id: "bubble_master", icon: "trophy", titleKey: "ms_master_title", descKey: "ms_master_desc" }
];

// src/i18n.ts
var I18N = {
  "zh-TW": {
    doc_title: "\u6CE1\u6CE1\u7279\u653B\u968A",
    lang_badge_zh: "\u4E2D\u6587",
    lang_badge_en: "EN",
    lang_aria: "\u5207\u63DB\u8A9E\u8A00 \u4E2D\u6587 / English",
    // Title
    emblem_workshop: "\u73A9\u5177\u5DE5\u574A 3D",
    game_title: "\u6CE1\u6CE1\u7279\u653B\u968A",
    game_subtitle: "\u6CE1\u6CE1\u5305\u8986\u30FB\u4E00\u53E3\u7206\u7834",
    seed_daily: "\u6BCF\u65E5",
    seed_random: "\u96A8\u6A5F",
    seed_toggle_to_random: "\u96A8\u6A5F",
    seed_toggle_to_daily: "\u6BCF\u65E5",
    btn_start: "\u958B\u59CB\u73A9",
    btn_arenas: "\u95DC\u5361",
    btn_help: "\u8AAA\u660E",
    aria_start: "\u958B\u59CB\u904A\u6232",
    aria_arenas: "\u9078\u64C7\u5834\u5730\u8207\u91CC\u7A0B\u7891",
    aria_help: "\u64CD\u4F5C\u8AAA\u660E",
    selected_arena_prefix: "\u5834\u5730",
    // Arenas & Milestones Modal
    arenas_modal_title: "\u9078\u64C7\u7AF6\u6280\u5834",
    milestones_heading: "\u91CC\u7A0B\u7891\u734E\u7AE0",
    arena_play_btn: "\u51FA\u767C",
    arena_selected_tag: "\u5DF2\u9078\u64C7",
    arena_best_label: "\u6700\u9AD8",
    arena_cleared_tag: "\u5DF2\u901A\u95DC",
    btn_close_arenas: "\u8FD4\u56DE",
    arena_workshop_name: "\u73A9\u5177\u5DE5\u574A",
    arena_workshop_tag: "\u7D93\u5178 5 \u95DC",
    arena_workshop_contract: "\u5DE5\u574A\u6383\u8569\u30FB\u9A5A\u5687\u76D2\u738B",
    arena_tower_name: "\u8F38\u9001\u5E36\u9AD8\u5854",
    arena_tower_tag: "\u96D9\u5C64\u5347\u964D",
    arena_tower_contract: "\u96D9\u5C64\u5E73\u53F0\u30FB\u6EFE\u8F2A\u7A81\u7834",
    arena_arcade_name: "\u9713\u8679\u734E\u54C1\u904A\u6A02\u5834",
    arena_arcade_tag: "\u591A\u8DEF\u7DDA\u7E5E\u884C",
    arena_arcade_contract: "\u6A5F\u53F0\u593E\u7E2B\u30FB\u5C0F\u9D28\u5C0B\u5BF6",
    arena_moon_name: "\u6708\u7403\u73A9\u5177\u5BE6\u9A57\u5BA4",
    arena_moon_tag: "\u4F4E\u91CD\u529B\u6F02\u6D6E",
    arena_moon_contract: "\u4F4E\u91CD\u529B\u8DF3\u8E8D\u30FB\u661F\u6838\u5B88\u885B",
    arena_foundry_name: "\u6CE1\u6CE1\u9444\u9020\u5EE0",
    arena_foundry_tag: "\u4E09\u968E\u6BB5\u982D\u76EE",
    arena_foundry_contract: "\u5F31\u9EDE\u71C8\u865F\u30FB\u5DE8\u795E\u6C7A\u6230",
    arena_spin_tower_name: "\u65CB\u8F49\u73A9\u5177\u5854",
    arena_spin_tower_tag: "\u6551\u63F4\u4EFB\u52D9",
    arena_spin_tower_contract: "\u65CB\u8F49\u5E73\u53F0\u30FB\u89E3\u6551\u53D7\u56F0\u73A9\u5177",
    arena_pinball_name: "\u93E1\u9762\u5F48\u73E0\u623F",
    arena_pinball_tag: "\u53CD\u5F48\u89E3\u8B0E",
    arena_pinball_contract: "\u93E1\u9762\u6298\u5C04\u30FB\u958B\u555F\u96B1\u85CF\u9598\u9580",
    arena_train_name: "\u8ECC\u9053\u5C0F\u706B\u8ECA",
    arena_train_tag: "\u8B77\u9001\u9632\u79A6",
    arena_train_contract: "\u5B88\u8B77\u6253\u6C23\u5217\u8ECA\u30FB\u885D\u5411\u7D42\u9EDE\u7AD9",
    arena_theatre_name: "\u767C\u689D\u5287\u5834",
    arena_theatre_tag: "\u821E\u53F0\u5B88\u885B",
    arena_theatre_contract: "\u5B88\u8B77\u5E03\u5E55\u6C23\u6CF5\u30FB\u95DC\u9589\u4E09\u9053\u5177",
    // Milestones
    ms_first_pop_title: "\u521D\u8A66\u6CE1\u6CE1",
    ms_first_pop_desc: "\u5B8C\u6210\u4EFB\u4E00\u5834\u5730\u7B2C\u4E00\u6CE2\u6311\u6230",
    ms_tower_title: "\u9AD8\u5854\u6500\u767B\u8005",
    ms_tower_desc: "\u901A\u95DC\u300C\u8F38\u9001\u5E36\u9AD8\u5854\u300D",
    ms_arcade_title: "\u9713\u8679\u4E4B\u661F",
    ms_arcade_desc: "\u901A\u95DC\u300C\u9713\u8679\u734E\u54C1\u904A\u6A02\u5834\u300D",
    ms_moon_title: "\u6708\u7403\u6F2B\u6B65\u8005",
    ms_moon_desc: "\u901A\u95DC\u300C\u6708\u7403\u73A9\u5177\u5BE6\u9A57\u5BA4\u300D",
    ms_foundry_title: "\u9444\u9020\u82F1\u96C4",
    ms_foundry_desc: "\u64CA\u6557\u300C\u6CE1\u6CE1\u9444\u9020\u5EE0\u300D\u5DE8\u578B\u6A5F\u795E",
    ms_rescuer_title: "\u9AD8\u5854\u6551\u661F",
    ms_rescuer_desc: "\u901A\u95DC\u300C\u65CB\u8F49\u73A9\u5177\u5854\u300D\u6551\u63F4\u4EFB\u52D9",
    ms_pinball_title: "\u5F48\u73E0\u9B54\u8853\u5E2B",
    ms_pinball_desc: "\u901A\u95DC\u300C\u93E1\u9762\u5F48\u73E0\u623F\u300D\u53CD\u5F48\u89E3\u8B0E",
    ms_train_title: "\u9435\u9053\u5B88\u8B77\u54E1",
    ms_train_desc: "\u8B77\u9001\u300C\u8ECC\u9053\u5C0F\u706B\u8ECA\u300D\u62B5\u9054\u7D42\u9EDE",
    ms_theatre_title: "\u5287\u5834\u5927\u5C0E\u6F14",
    ms_theatre_desc: "\u901A\u95DC\u300C\u767C\u689D\u5287\u5834\u300D\u821E\u53F0\u5B88\u885B",
    ms_master_title: "\u6CE1\u6CE1\u5927\u5E2B",
    ms_master_desc: "\u7D2F\u8A08\u7206\u7834 50 \u96BB\u767C\u689D\u73A9\u5177",
    // Encounters
    enc_ws_1_title: "\u7B2C 1 \u95DC\uFF5C\u6696\u8EAB\u6383\u8569",
    enc_ws_1_obj: "\u64CA\u7834\u767C\u689D\u73A9\u5177",
    enc_ws_2_title: "\u7B2C 2 \u95DC\uFF5C\u79FB\u52D5\u9776\u5C0B\u5BF6",
    enc_ws_2_obj: "\u6253\u7206\u79FB\u52D5\u5C0F\u9D28",
    enc_ws_3_title: "\u7B2C 3 \u95DC\uFF5C\u76FE\u724C\u8207\u7DAD\u4FEE\u968A",
    enc_ws_3_obj: "\u7A81\u7834\u76FE\u724C\u9632\u7DDA",
    enc_ws_4_title: "\u7B2C 4 \u95DC\uFF5C\u5B88\u8B77\u73A9\u5177\u6838\u5FC3",
    enc_ws_4_obj: "\u4FDD\u8B77\u661F\u661F\u6838\u5FC3",
    enc_ws_5_title: "\u7B2C 5 \u95DC\uFF5C\u9A5A\u5687\u76D2\u738B",
    enc_ws_5_obj: "\u7784\u6E96\u767C\u689D\u5F31\u9EDE",
    enc_tw_1_title: "\u9AD8\u5854 1\uFF5C\u6EFE\u8F2A\u8FCE\u64CA",
    enc_tw_1_obj: "\u6E05\u9664\u9AD8\u5854\u5DE1\u908F\u968A",
    enc_tw_2_title: "\u9AD8\u5854 2\uFF5C\u96D9\u5C64\u5305\u6284",
    enc_tw_2_obj: "\u642D\u5347\u964D\u53F0\u64CA\u7834\u5206\u88C2\u6A5F",
    enc_tw_3_title: "\u9AD8\u5854 3\uFF5C\u9802\u5C64\u7E3D\u653B",
    enc_tw_3_obj: "\u64CA\u6557\u76FE\u724C\u8207\u7DAD\u4FEE\u968A",
    enc_na_1_title: "\u904A\u6A02\u5834 1\uFF5C\u6A5F\u53F0\u5DF7\u6230",
    enc_na_1_obj: "\u7E5E\u904E\u6A5F\u53F0\u5074\u7FFC\u5305\u593E",
    enc_na_2_title: "\u904A\u6A02\u5834 2\uFF5C\u9713\u8679\u5C0F\u9D28",
    enc_na_2_obj: "\u6253\u7206\u9583\u4EAE\u73A9\u5177\u9D28",
    enc_na_3_title: "\u904A\u6A02\u5834 3\uFF5C\u734E\u54C1\u5927\u4E82\u9B25",
    enc_na_3_obj: "\u64CA\u7834\u9713\u8679\u73A9\u5177\u8ECD\u5718",
    enc_ml_1_title: "\u6708\u7403 1\uFF5C\u8F15\u98C4\u8D77\u8DF3",
    enc_ml_1_obj: "\u4F4E\u91CD\u529B\u9583\u907F\u5F48\u8DF3\u86D9",
    enc_ml_2_title: "\u6708\u7403 2\uFF5C\u5BE6\u9A57\u6838\u5FC3",
    enc_ml_2_obj: "\u5B88\u8B77\u6708\u7403\u661F\u661F\u6838\u5FC3",
    enc_ml_3_title: "\u6708\u7403 3\uFF5C\u5931\u91CD\u6700\u7D42\u6230",
    enc_ml_3_obj: "\u6E05\u9664\u5168\u9AD4\u767C\u689D\u73A9\u5177",
    enc_bf_1_title: "\u9444\u9020\u5EE0 1\uFF5C\u6696\u7210\u524D\u54E8",
    enc_bf_1_obj: "\u64CA\u7834\u524D\u54E8\u6A5F\u68B0\u968A",
    enc_bf_2_title: "\u9444\u9020\u5EE0 2\uFF5C\u5DE8\u578B\u6A5F\u795E",
    enc_bf_2_obj: "\u64CA\u7834\u767C\u5149\u5F31\u9EDE\u71C8\u865F",
    enc_st_1_title: "\u73A9\u5177\u5854 1\uFF5C\u89E3\u6551\u81A0\u56CA",
    enc_st_1_obj: "\u5C04\u7834\u6216\u9760\u8FD1\u89E3\u6551\u53D7\u56F0\u73A9\u5177",
    enc_st_2_title: "\u73A9\u5177\u5854 2\uFF5C\u65CB\u8F49\u6551\u63F4",
    enc_st_2_obj: "\u642D\u65CB\u8F49\u53F0\u89E3\u6551\u5168\u90E8\u73A9\u5177",
    enc_mp_1_title: "\u5F48\u73E0\u623F 1\uFF5C\u6298\u5C04\u958B\u9580",
    enc_mp_1_obj: "\u7528\u93E1\u9762\u53CD\u5F48\u6CE1\u6CE1\u89F8\u767C\u958B\u95DC",
    enc_mp_2_title: "\u5F48\u73E0\u623F 2\uFF5C\u96D9\u91CD\u6298\u5C04",
    enc_mp_2_obj: "\u53CD\u5F48\u89F8\u767C\u5167\u5BA4\u96D9\u958B\u95DC",
    enc_tt_1_title: "\u5C0F\u706B\u8ECA\uFF5C\u8B77\u9001\u6253\u6C23\u6CF5",
    enc_tt_1_obj: "\u5B88\u8B77\u5217\u8ECA\u901A\u904E 3 \u500B\u6AA2\u67E5\u9EDE",
    enc_ct_1_title: "\u767C\u689D\u5287\u5834\uFF5C\u821E\u53F0\u5927\u4F5C\u6230",
    enc_ct_1_obj: "\u5B88\u8B77\u5E03\u5E55\u6C23\u6CF5\u4E26\u95DC\u9589 3 \u9053\u5177",
    // Bot Names
    bot_vacuum: "\u5438\u6CE1\u6A5F\u5668\u4EBA",
    bot_shield_giver: "\u8B77\u76FE\u6A5F\u5668\u4EBA",
    bot_windup_splitter: "\u767C\u689D\u5206\u88C2\u6A5F\u5668\u4EBA",
    bot_micro_toy: "\u8FF7\u4F60\u767C\u689D\u73A9\u5177",
    // Blasters
    blaster_0: "\u5FEB\u6CE1\u69CD",
    blaster_1: "\u5F48\u8DF3\u6CE1",
    blaster_2: "\u5BEC\u6CE1\u6CAB",
    // Perks
    perk_bank_chain_title: "跳彈引爆",
    perk_bank_chain_desc: "跳彈擊爆被困敵人，再引爆最近一隻已困敵人。",
    perk_foam_skates_title: "泡沫溜冰",
    perk_foam_skates_desc: "踏入自己射出嘅泡沫可加速，唔再畀敵方泡沫拖慢。",
    perk_rapid_valve_title: "快閥",
    perk_rapid_valve_desc: "三把泡泡槍冷卻縮短 18%。",
    perk_refill_pack_title: "補氣泵",
    perk_refill_pack_desc: "特殊彈藥回復速度提高 50%。",
    perk_hard_shell_title: "硬殼",
    perk_hard_shell_desc: "受到嘅傷害減少 20%。",
    perk_dash_rebound_title: "續衝",
    perk_dash_rebound_desc: "每次擊倒敵人即減 0.24 秒衝刺冷卻。",
    perk_precision_title: "一點弱口",
    perk_precision_desc: "弱點傷害倍率由 2.5 倍升至 3.1 倍。",
    perk_quick_combo_title: "乾淨利落",
    perk_quick_combo_desc: "無傷連擊較快提高分數倍率。",
    expert_contract: "進階・禁拾補血／厚盾",
    speed_clear: "速清 +{n}",
    streak_name: "無傷連擊",
    expert_clear: "進階合約完成",
    expert_name: "進階合約",
    perk_heading: "\u9078\u64C7 1 \u9805\u5F37\u5316",
    perk_fast_trap_title: "\u901F\u51DD\u6CE1\u6CE1",
    perk_fast_trap_desc: "\u6CE1\u6CE1\u5305\u8986\u7D2F\u7A4D\u901F\u5EA6 +38%",
    perk_super_bounce_title: "\u8D85\u7D1A\u5F48\u8DF3",
    perk_super_bounce_desc: "\u5F48\u8DF3\u6CE1\u69CD\u5F48\u8DF3 +2 \u6B21\u4E14\u81EA\u52D5\u5FAE\u8FFD\u8E64",
    perk_turbo_dash_title: "\u5674\u5C04\u885D\u523A",
    perk_turbo_dash_desc: "\u885D\u523A\u51B7\u537B -35%\uFF0C\u885D\u523A\u671F\u9593\u5B8C\u5168\u7121\u6575",
    perk_wide_foam_title: "\u52A0\u5BEC\u6CE1\u6CAB",
    perk_wide_foam_desc: "\u5BEC\u5E45\u6CE1\u6CAB\u591A\u5674 2 \u9846\u4E26\u5EF6\u9577\u5C04\u7A0B",
    perk_chain_pop_title: "\u7206\u88C2\u9023\u9396",
    perk_chain_pop_desc: "\u6CE1\u6CE1\u7206\u7834\u50B7\u5BB3 +45% \u4E26\u64F4\u5927\u6FFA\u5C04",
    perk_sponge_shield_title: "\u6D77\u7DBF\u8B77\u76FE",
    perk_sponge_shield_desc: "\u7ACB\u523B\u56DE\u5FA9 40 HP\uFF0C\u8B77\u76FE\u4E0A\u9650 +25",
    // HUD & Special Bars
    hud_core_name: "\u661F\u661F\u6838\u5FC3",
    hud_train_name: "\u6253\u6C23\u5C0F\u706B\u8ECA",
    hud_curtain_pump_name: "\u5E03\u5E55\u7A7A\u6C23\u6CF5",
    hud_boss_jackbox: "\u5DE8\u578B\u9A5A\u5687\u76D2\u738B",
    hud_boss_foundry: "\u9444\u9020\u5DE8\u578B\u6A5F\u795E",
    hud_boss_label: "\u982D\u76EE",
    hud_phase_tag: "\u968E\u6BB5",
    hud_rescue_tag: "\u6551\u63F4",
    hud_switch_tag: "\u958B\u95DC",
    hud_checkpoint_tag: "\u7AD9\u9EDE",
    hud_props_tag: "\u9053\u5177",
    hud_dash_ok: "OK",
    aria_gear: "\u8A2D\u5B9A\u9078\u55AE",
    aria_joy: "\u79FB\u52D5\u6416\u687F",
    aria_switch: "\u5207\u63DB\u6CE1\u6CE1\u69CD",
    aria_jump: "\u8DF3\u8E8D",
    aria_dash: "\u885D\u523A",
    aria_fire: "\u767C\u5C04",
    // Pause / Gear Menu
    pause_title: "\u5DE5\u574A\u8A2D\u5B9A",
    setting_sound: "\u97F3\u6A02\u8207\u97F3\u6548",
    setting_aim: "\u7784\u6E96\u8F14\u52A9",
    setting_sens: "\u8996\u89D2\u9748\u654F\u5EA6",
    setting_help: "\u64CD\u4F5C\u65B9\u5F0F",
    val_on: "\u958B\u555F",
    val_off: "\u95DC\u9589",
    val_muted: "\u975C\u97F3",
    btn_resume: "\u7E7C\u7E8C",
    btn_restart: "\u91CD\u4F86",
    btn_title: "\u4E3B\u9801",
    // Help Drawer
    help_title: "\u64CD\u4F5C\u8AAA\u660E",
    help_kb_head: "\u9375\u76E4\u6ED1\u9F20",
    help_kb_1: "\u79FB\u52D5",
    help_kb_2: "\u8F49\u52D5\u8996\u89D2",
    help_kb_3: "\u767C\u5C04\u6CE1\u6CE1",
    help_kb_4: "\u8DF3\u8E8D\u30FB\u885D\u523A",
    help_kb_5: "\u5207\u63DB\u6CE1\u6CE1\u69CD",
    help_touch_head: "\u89F8\u63A7\u64CD\u4F5C",
    help_touch_1: "\u5DE6\u4E0B\u6416\u687F\uFF1A\u79FB\u52D5\u8D70\u4F4D",
    help_touch_2: "\u53F3\u5074\u6ED1\u52D5\uFF1A\u62D6\u66F3\u7784\u6E96",
    help_touch_3: "\u53F3\u4E0B\u5716\u793A\uFF1A\u767C\u5C04\u30FB\u885D\u523A\u30FB\u8DF3\u8E8D",
    help_touch_4: "\u5207\u63DB\u5716\u793A\uFF0F\u9F52\u8F2A\u9078\u55AE\uFF1A\u63DB\u69CD",
    help_close: "\u77E5\u9053\u4E86",
    // Result
    res_win_badge: "\u4EFB\u52D9\u5B8C\u6210",
    res_lose_badge: "\u8B77\u76FE\u6B78\u96F6",
    res_win_title: "\u5927\u7372\u5168\u52DD\uFF01",
    res_lose_title: "\u4E0B\u6B21\u518D\u6311\u6230\uFF01",
    res_win_sub: "\u767C\u689D\u73A9\u5177\u5168\u90E8\u6536\u9032\u6CE1\u6CE1\u88E1\u5566\uFF01",
    res_lose_sub: "\u5584\u7528\u885D\u523A\u3001\u9053\u5177\u8207\u7E5E\u80CC\u518D\u8A66\u4E00\u6B21\uFF01",
    res_stat_score: "\u7E3D\u5206\u6578",
    res_stat_pops: "\u7206\u7834\u6578",
    res_stat_time: "\u6642\u9593",
    res_new_record: "\u65B0\u7D00\u9304",
    res_best_record: "\u6700\u4F73",
    btn_play_again: "\u518D\u73A9\u4E00\u6B21",
    btn_back_home: "\u56DE\u4E3B\u9801",
    // Toasts & Pickups
    toast_duck: "\u5C0F\u9D28\u5C0B\u5BF6\uFF01",
    toast_defense: "\u5B88\u8B77\u661F\u661F\u6838\u5FC3\uFF01",
    toast_boss: "\u982D\u76EE\u767B\u5834\uFF01",
    toast_foundry_boss: "\u5DE8\u578B\u6A5F\u795E\u555F\u52D5\uFF01\u7784\u6E96\u767C\u5149\u5F31\u9EDE\uFF01",
    toast_rescue: "\u89E3\u6551\u53D7\u56F0\u73A9\u5177\u81A0\u56CA\uFF01",
    toast_toy_freed: "\u6210\u529F\u6551\u51FA\u73A9\u5177\uFF01",
    toast_ricochet: "\u7528\u93E1\u9762\u53CD\u5F48\u6CE1\u6CE1\u6253\u4E2D\u958B\u95DC\uFF01",
    toast_gate_open: "\u958B\u95DC\u555F\u52D5\uFF01\u9598\u9580\u958B\u555F\uFF01",
    toast_escort: "\u8B77\u9001\u73A9\u5177\u6253\u6C23\u5217\u8ECA\u62B5\u9054\u7D42\u9EDE\uFF01",
    toast_checkpoint: "\u62B5\u9054\u7B2C {n} \u6AA2\u67E5\u9EDE\uFF01\u5217\u8ECA\u4FEE\u5FA9\uFF01",
    toast_theatre: "\u5B88\u8B77\u5E03\u5E55\u6C23\u6CF5\u30FB\u95DC\u9589 3 \u500B\u821E\u53F0\u9053\u5177\uFF01",
    toast_prop_disabled: "\u821E\u53F0\u9053\u5177\u5DF2\u95DC\u9589\uFF01",
    toast_stage: "\u7B2C {n} \u95DC",
    toast_wave2: "\u7B2C\u4E8C\u6CE2\u767C\u689D\u5C0F\u968A\u4F86\u8972\uFF01",
    toast_boss_dizzy: "\u982D\u76EE\u6688\u7729\u4E2D\uFF01\u5FEB\u653B\u64CA\u767C\u5149\u5F31\u9EDE\uFF01",
    toast_phase2: "\u7B2C 2 \u968E\u6BB5\uFF01\u80F8\u53E3\u6838\u5FC3\u958B\u555F\uFF01",
    toast_phase3: "\u7B2C 3 \u968E\u6BB5\uFF01\u5168\u901F\u904E\u8F09\u6A21\u5F0F\uFF01",
    toast_time_bonus: "\u6642\u9593\u5230\uFF01\u7372\u5F97\u5C0B\u5BF6\u734E\u52F5\uFF01",
    toast_milestone: "\u89E3\u9396\u734E\u7AE0\uFF1A{name}",
    pickup_ammo: "\u6CE1\u6CE1\u5F48\u85E5\u5168\u6EFF\uFF01",
    pickup_speed: "\u6975\u901F\u9023\u767C\u555F\u52D5\uFF01",
    pickup_shield: "\u6CE1\u6CE1\u8B77\u76FE +30\uFF01",
    pickup_heal: "\u611B\u5FC3\u4FEE\u5FA9 +30 HP\uFF01"
  },
  en: {
    doc_title: "Bubble Squad",
    lang_badge_zh: "\u4E2D\u6587",
    lang_badge_en: "EN",
    lang_aria: "Switch Language \u4E2D\u6587 / English",
    // Title
    emblem_workshop: "TOY CRAFT 3D",
    game_title: "Bubble Squad",
    game_subtitle: "Trap in Foam\u30FBPop to Win",
    seed_daily: "Daily",
    seed_random: "Random",
    seed_toggle_to_random: "Random",
    seed_toggle_to_daily: "Daily",
    btn_start: "Play",
    btn_arenas: "Arenas",
    btn_help: "Help",
    aria_start: "Start Game",
    aria_arenas: "Arena Select & Milestones",
    aria_help: "Controls Help",
    selected_arena_prefix: "Arena",
    // Arenas & Milestones Modal
    arenas_modal_title: "Select Arena",
    milestones_heading: "Milestones",
    arena_play_btn: "Go",
    arena_selected_tag: "Active",
    arena_best_label: "Best",
    arena_cleared_tag: "Cleared",
    btn_close_arenas: "Back",
    arena_workshop_name: "Toy Workshop",
    arena_workshop_tag: "Classic 5-Wave",
    arena_workshop_contract: "Workshop Sweep\u30FBJackbox Boss",
    arena_tower_name: "Conveyor Tower",
    arena_tower_tag: "2 Floors + Lifts",
    arena_tower_contract: "Twin Decks\u30FBRoller Rush",
    arena_arcade_name: "Neon Prize Arcade",
    arena_arcade_tag: "Flank Routes",
    arena_arcade_contract: "Prize Aisles\u30FBDuck Hunt",
    arena_moon_name: "Moon Toy Lab",
    arena_moon_tag: "Float Jumps",
    arena_moon_contract: "Low-G Hops\u30FBCore Guard",
    arena_foundry_name: "Bubble Foundry",
    arena_foundry_tag: "3-Phase Boss",
    arena_foundry_contract: "Weak-Point Puzzle\u30FBColossus",
    arena_spin_tower_name: "Spinning Toy Tower",
    arena_spin_tower_tag: "Toy Rescue",
    arena_spin_tower_contract: "Spinning Decks\u30FBFree Trapped Toys",
    arena_pinball_name: "Mirror Pinball Room",
    arena_pinball_tag: "Ricochet Puzzle",
    arena_pinball_contract: "Bounce Bubbles\u30FBOpen Toy Gate",
    arena_train_name: "Track-Train Toy",
    arena_train_tag: "Train Escort",
    arena_train_contract: "Defend Air-Pump Train\u30FBCheckpoints",
    arena_theatre_name: "Clockwork Theatre",
    arena_theatre_tag: "Stage Defense",
    arena_theatre_contract: "Guard Curtain Pump\u30FBDisable 3 Props",
    // Milestones
    ms_first_pop_title: "First Pop",
    ms_first_pop_desc: "Clear Wave 1 in any arena",
    ms_tower_title: "Tower Climber",
    ms_tower_desc: "Clear Conveyor Tower",
    ms_arcade_title: "Neon Champ",
    ms_arcade_desc: "Clear Neon Prize Arcade",
    ms_moon_title: "Moon Walker",
    ms_moon_desc: "Clear Moon Toy Lab",
    ms_foundry_title: "Foundry Hero",
    ms_foundry_desc: "Defeat the Bubble Foundry Colossus",
    ms_rescuer_title: "Tower Rescuer",
    ms_rescuer_desc: "Clear Spinning Toy Tower Rescue",
    ms_pinball_title: "Pinball Wizard",
    ms_pinball_desc: "Clear Mirror Pinball Room",
    ms_train_title: "Track Guardian",
    ms_train_desc: "Escort Track-Train Toy to finish",
    ms_theatre_title: "Stage Director",
    ms_theatre_desc: "Clear Clockwork Theatre",
    ms_master_title: "Bubble Master",
    ms_master_desc: "Pop 50 toy bots total",
    // Encounters
    enc_ws_1_title: "Wave 1 | Warm-Up",
    enc_ws_1_obj: "Pop Toy Bots",
    enc_ws_2_title: "Wave 2 | Duck Hunt",
    enc_ws_2_obj: "Pop Moving Ducks",
    enc_ws_3_title: "Wave 3 | Shield Squad",
    enc_ws_3_obj: "Flank Shield Bots",
    enc_ws_4_title: "Wave 4 | Core Guard",
    enc_ws_4_obj: "Protect Star Core",
    enc_ws_5_title: "Wave 5 | Jackbox Boss",
    enc_ws_5_obj: "Hit Wind-Up Weakpoint",
    enc_tw_1_title: "Tower 1 | Roller Run",
    enc_tw_1_obj: "Clear Tower Patrol",
    enc_tw_2_title: "Tower 2 | Twin Decks",
    enc_tw_2_obj: "Ride Lifts & Pop Splitters",
    enc_tw_3_title: "Tower 3 | Summit Clash",
    enc_tw_3_obj: "Defeat Shield & Repair Squad",
    enc_na_1_title: "Arcade 1 | Cabinet Alley",
    enc_na_1_obj: "Flank Around Cabinets",
    enc_na_2_title: "Arcade 2 | Neon Ducks",
    enc_na_2_obj: "Pop Prize Ducks",
    enc_na_3_title: "Arcade 3 | Prize Brawl",
    enc_na_3_obj: "Clear Neon Squad",
    enc_ml_1_title: "Moon 1 | Float Hops",
    enc_ml_1_obj: "Pop Spring Hoppers",
    enc_ml_2_title: "Moon 2 | Lab Core",
    enc_ml_2_obj: "Defend Lunar Core",
    enc_ml_3_title: "Moon 3 | Zero-G Finale",
    enc_ml_3_obj: "Clear All Toy Bots",
    enc_bf_1_title: "Foundry 1 | Gate Guard",
    enc_bf_1_obj: "Clear Foundry Guards",
    enc_bf_2_title: "Foundry 2 | Giant Colossus",
    enc_bf_2_obj: "Hit Glowing Weakpoints",
    enc_st_1_title: "Tower 1 | Capsule Rescue",
    enc_st_1_obj: "Free Trapped Toy Capsules",
    enc_st_2_title: "Tower 2 | Spin Rescue",
    enc_st_2_obj: "Free All High-Deck Toys",
    enc_mp_1_title: "Pinball 1 | Mirror Gate",
    enc_mp_1_obj: "Bounce Bubble Into Switch",
    enc_mp_2_title: "Pinball 2 | Twin Ricochet",
    enc_mp_2_obj: "Bounce Into Vault Switches",
    enc_tt_1_title: "Track-Train | Air-Pump Escort",
    enc_tt_1_obj: "Escort Train Past 3 Checkpoints",
    enc_ct_1_title: "Theatre | Curtain Defense",
    enc_ct_1_obj: "Guard Pump & Disable 3 Props",
    // Bot Names
    bot_vacuum: "Vacuum Bot",
    bot_shield_giver: "Shield Giver",
    bot_windup_splitter: "Windup Splitter",
    bot_micro_toy: "Micro Toy",
    // Blasters
    blaster_0: "Fast Pop",
    blaster_1: "Bouncer",
    blaster_2: "Wide Foam",
    // Perks
    perk_bank_chain_title: "Bank Chain",
    perk_bank_chain_desc: "A ricochet pop also bursts the nearest trapped toy.",
    perk_foam_skates_title: "Foam Skates",
    perk_foam_skates_desc: "Skate faster on your foam; enemy foam no longer slows you.",
    perk_rapid_valve_title: "Quick Valve",
    perk_rapid_valve_desc: "All blasters fire 18% sooner.",
    perk_refill_pack_title: "Air Pump",
    perk_refill_pack_desc: "Special ammo regenerates 50% faster.",
    perk_hard_shell_title: "Hard Shell",
    perk_hard_shell_desc: "Take 20% less damage.",
    perk_dash_rebound_title: "Dash Rebound",
    perk_dash_rebound_desc: "Defeats shave 0.24s off your dash cooldown.",
    perk_precision_title: "Pinpoint",
    perk_precision_desc: "Weak-point multiplier rises from 2.5× to 3.1×.",
    perk_quick_combo_title: "Clean Streak",
    perk_quick_combo_desc: "Raise your no-hit score multiplier sooner.",
    expert_contract: "Expert · No heal drops / heavier shields",
    speed_clear: "Fast clear +{n}",
    streak_name: "No-hit streak",
    expert_clear: "Expert contract complete",
    expert_name: "Expert contract",
    perk_heading: "Pick 1 Upgrade",
    perk_fast_trap_title: "Quick Trap",
    perk_fast_trap_desc: "Bubble trap buildup +38%",
    perk_super_bounce_title: "Super Bounce",
    perk_super_bounce_desc: "Bouncer +2 bounces & homing",
    perk_turbo_dash_title: "Turbo Dash",
    perk_turbo_dash_desc: "Dash cooldown -35% & invuln",
    perk_wide_foam_title: "Mega Foam",
    perk_wide_foam_desc: "Wide Foam +2 orbs & longer range",
    perk_chain_pop_title: "Chain Pop",
    perk_chain_pop_desc: "Pop damage +45% & wider splash",
    perk_sponge_shield_title: "Sponge Shield",
    perk_sponge_shield_desc: "Heal +40 HP & +25 Max HP",
    // HUD & Special Bars
    hud_core_name: "Star Core",
    hud_train_name: "Air-Pump Train",
    hud_curtain_pump_name: "Curtain Pump",
    hud_boss_jackbox: "Giant Jackbox",
    hud_boss_foundry: "Foundry Colossus",
    hud_boss_label: "Boss",
    hud_phase_tag: "Phase",
    hud_rescue_tag: "Rescue",
    hud_switch_tag: "Switch",
    hud_checkpoint_tag: "Stop",
    hud_props_tag: "Props",
    hud_dash_ok: "OK",
    aria_gear: "Settings Menu",
    aria_joy: "Move Joystick",
    aria_switch: "Switch Blaster",
    aria_jump: "Jump",
    aria_dash: "Dash",
    aria_fire: "Fire",
    // Pause / Gear Menu
    pause_title: "Settings",
    setting_sound: "Audio & SFX",
    setting_aim: "Aim Assist",
    setting_sens: "Sensitivity",
    setting_help: "Controls",
    val_on: "On",
    val_off: "Off",
    val_muted: "Muted",
    btn_resume: "Resume",
    btn_restart: "Restart",
    btn_title: "Home",
    // Help Drawer
    help_title: "How to Play",
    help_kb_head: "Keyboard & Mouse",
    help_kb_1: "Move",
    help_kb_2: "Look / Aim",
    help_kb_3: "Fire Bubbles",
    help_kb_4: "Jump / Dash",
    help_kb_5: "Switch Blaster",
    help_touch_head: "Touch Controls",
    help_touch_1: "Left Stick: Move",
    help_touch_2: "Right Drag: Aim",
    help_touch_3: "Right Buttons: Fire\u30FBDash\u30FBJump",
    help_touch_4: "Switch Icon / Gear: Blasters",
    help_close: "Got It",
    // Result
    res_win_badge: "Victory",
    res_lose_badge: "Out of Shield",
    res_win_title: "All Popped!",
    res_lose_title: "Try Again!",
    res_win_sub: "Every wind-up toy bot is packed in bubbles!",
    res_lose_sub: "Use Dash, pickups, and flanking to win!",
    res_stat_score: "Score",
    res_stat_pops: "Popped",
    res_stat_time: "Time",
    res_new_record: "New Best",
    res_best_record: "Best",
    btn_play_again: "Play Again",
    btn_back_home: "Home",
    // Toasts & Pickups
    toast_duck: "Duck Hunt!",
    toast_defense: "Defend the Star Core!",
    toast_boss: "Boss Incoming!",
    toast_foundry_boss: "Colossus Online! Shoot Glowing Lights!",
    toast_rescue: "Free the Trapped Toy Capsules!",
    toast_toy_freed: "Toy Rescued!",
    toast_ricochet: "Bounce Bubbles Off Mirrors Into the Switch!",
    toast_gate_open: "Switch Hit! Toy Gate Opened!",
    toast_escort: "Defend the Air-Pump Train to the Station!",
    toast_checkpoint: "Checkpoint {n} Reached! Train Repaired!",
    toast_theatre: "Guard the Curtain Pump & Disable 3 Props!",
    toast_prop_disabled: "Stage Prop Disabled!",
    toast_stage: "Wave {n}",
    toast_wave2: "Wave 2 Approaching!",
    toast_boss_dizzy: "Boss Dizzy! Shoot Weakpoint!",
    toast_phase2: "Phase 2! Chest Core Exposed!",
    toast_phase3: "Phase 3! Overdrive Mode!",
    toast_time_bonus: "Time Up! Bonus Cleared!",
    toast_milestone: "Milestone: {name}",
    pickup_ammo: "Bubble Ammo Full!",
    pickup_speed: "Speed Pop Active!",
    pickup_shield: "Shield Bubble +30!",
    pickup_heal: "Repaired +30 HP!"
  }
};
function tr(lang, key, vars) {
  const dict = I18N[lang] ?? I18N["zh-TW"];
  let out = dict[key] ?? I18N["zh-TW"][key] ?? key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      out = out.replaceAll(`{${k}}`, String(v));
    }
  }
  return out;
}

// src/rng.ts
var SeededRng = class {
  state;
  constructor(seed) {
    this.state = seed >>> 0;
    if (this.state === 0) this.state = 1831565813;
  }
  next() {
    let t = this.state += 1831565813;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
  range(min, max) {
    return min + (max - min) * this.next();
  }
  int(min, maxInclusive) {
    return Math.floor(this.range(min, maxInclusive + 1));
  }
  pick(arr) {
    return arr[Math.floor(this.next() * arr.length) % arr.length];
  }
  shuffle(arr) {
    const out = [...arr];
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(this.next() * (i + 1));
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }
};
function getDailyDateString() {
  const d = /* @__PURE__ */ new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}${m}${day}`;
}
function hashSeedString(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// src/platform.ts
var RECORDS_KEY = "bubble_squad_records_v1";
var SETTINGS_KEY = "bubble_squad_settings_v2";
var LANG_LOCAL_KEY = "bubble_squad_lang_v2";
var memFallback = /* @__PURE__ */ new Map();
var DEFAULT_RECORDS = {
  bestScore: 0,
  bestTimeSec: null,
  dailyDate: getDailyDateString(),
  dailyBestScore: 0,
  arenasCleared: [],
  arenaBest: {},
  milestones: [],
  totalPops: 0
};
var DEFAULT_SETTINGS = {
  lang: "zh-TW",
  sensitivity: 1,
  aimAssist: true,
  muted: false
};
function readLocalFallback(key) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw) return JSON.parse(raw);
  } catch {
    const mem = memFallback.get(key);
    if (mem) {
      try {
        return JSON.parse(mem);
      } catch {
        return null;
      }
    }
  }
  return null;
}
function writeLocalFallback(key, value) {
  const text = JSON.stringify(value);
  memFallback.set(key, text);
  try {
    window.localStorage.setItem(key, text);
  } catch {
  }
}
function loadLangSync() {
  try {
    const v = window.localStorage.getItem(LANG_LOCAL_KEY);
    if (v === "en" || v === "zh-TW") return v;
  } catch {
    const mem = memFallback.get(LANG_LOCAL_KEY);
    if (mem === "en" || mem === "zh-TW") return mem;
  }
  return "zh-TW";
}
function saveLangSync(lang) {
  memFallback.set(LANG_LOCAL_KEY, lang);
  try {
    window.localStorage.setItem(LANG_LOCAL_KEY, lang);
  } catch {
  }
}
async function loadSettings() {
  const syncLang = loadLangSync();
  let raw = null;
  const storage = window.pillowfort?.storage;
  if (storage?.get) {
    try {
      raw = await Promise.race([
        storage.get(SETTINGS_KEY, DEFAULT_SETTINGS),
        new Promise((resolve) => setTimeout(() => resolve(null), 500))
      ]);
    } catch {
      raw = null;
    }
  }
  if (!raw) {
    raw = readLocalFallback(SETTINGS_KEY);
  }
  if (!raw || typeof raw !== "object") {
    return { ...DEFAULT_SETTINGS, lang: syncLang };
  }
  const s = raw;
  const lang = s.lang === "en" || s.lang === "zh-TW" ? s.lang : syncLang;
  const sens = Number.isFinite(s.sensitivity) ? Math.max(0.4, Math.min(2, Number(s.sensitivity))) : DEFAULT_SETTINGS.sensitivity;
  return {
    lang,
    sensitivity: sens,
    aimAssist: typeof s.aimAssist === "boolean" ? s.aimAssist : DEFAULT_SETTINGS.aimAssist,
    muted: typeof s.muted === "boolean" ? s.muted : DEFAULT_SETTINGS.muted
  };
}
async function saveSettings(settings) {
  saveLangSync(settings.lang);
  writeLocalFallback(SETTINGS_KEY, settings);
  const storage = window.pillowfort?.storage;
  if (storage?.set) {
    try {
      await storage.set(SETTINGS_KEY, settings);
    } catch {
    }
  }
}
async function loadBestRecords() {
  const today = getDailyDateString();
  let raw = null;
  const storage = window.pillowfort?.storage;
  if (storage?.get) {
    try {
      raw = await Promise.race([
        storage.get(RECORDS_KEY, DEFAULT_RECORDS),
        new Promise((resolve) => setTimeout(() => resolve(null), 600))
      ]);
    } catch {
      raw = null;
    }
  }
  if (!raw) {
    raw = readLocalFallback(RECORDS_KEY);
  }
  if (!raw || typeof raw !== "object") {
    return { ...DEFAULT_RECORDS, dailyDate: today, arenasCleared: [], arenaBest: {}, milestones: [] };
  }
  const r = raw;
  const sameDay = r.dailyDate === today;
  const validArenaIds = [
    "workshop",
    "conveyor_tower",
    "neon_arcade",
    "moon_lab",
    "bubble_foundry",
    "spinning_tower",
    "mirror_pinball",
    "track_train",
    "clockwork_theatre"
  ];
  const arenasCleared = Array.isArray(r.arenasCleared) ? r.arenasCleared.filter((id) => validArenaIds.includes(id)) : [];
  const arenaBest = {};
  if (r.arenaBest && typeof r.arenaBest === "object") {
    for (const id of validArenaIds) {
      const val = r.arenaBest[id];
      if (Number.isFinite(val)) arenaBest[id] = Math.max(0, Number(val));
    }
  }
  return {
    bestScore: Number.isFinite(r.bestScore) ? Math.max(0, Number(r.bestScore)) : 0,
    bestTimeSec: Number.isFinite(r.bestTimeSec) ? Number(r.bestTimeSec) : null,
    dailyDate: today,
    dailyBestScore: sameDay && Number.isFinite(r.dailyBestScore) ? Math.max(0, Number(r.dailyBestScore)) : 0,
    arenasCleared,
    expertClears: Array.isArray(r.expertClears) ? [...new Set(r.expertClears.filter((id) => arenasCleared.includes(id)))] : [],
    arenaBest,
    milestones: Array.isArray(r.milestones) ? r.milestones.filter((m) => typeof m === "string") : [],
    totalPops: Number.isFinite(r.totalPops) ? Math.max(0, Number(r.totalPops)) : 0
  };
}
async function saveBestRecords(records) {
  writeLocalFallback(RECORDS_KEY, records);
  const storage = window.pillowfort?.storage;
  if (storage?.set) {
    try {
      await storage.set(RECORDS_KEY, records);
    } catch {
    }
  }
}
function setTouchGamepadActive(_active, _onLook) {
  window.pillowfort?.gamepad?.setControls(null);
}

// src/audio.ts
var import_howler = __toESM(require_howler());
var SFX_FILES = {
  shoot_fast: { src: "assets/audio/shoot_fast.wav", vol: 0.36 },
  shoot_bounce: { src: "assets/audio/shoot_bounce.wav", vol: 0.44 },
  shoot_foam: { src: "assets/audio/shoot_foam.wav", vol: 0.42 },
  bubble_trap: { src: "assets/audio/bubble_trap.wav", vol: 0.5 },
  bubble_pop: { src: "assets/audio/bubble_pop.wav", vol: 0.56 },
  hit_confirm: { src: "assets/audio/hit_confirm.wav", vol: 0.36 },
  shield_clonk: { src: "assets/audio/shield_clonk.wav", vol: 0.44 },
  player_hit: { src: "assets/audio/player_hit.wav", vol: 0.52 },
  jump: { src: "assets/audio/jump.wav", vol: 0.34 },
  dash: { src: "assets/audio/dash.wav", vol: 0.38 },
  boss_windup: { src: "assets/audio/boss_windup.wav", vol: 0.55 },
  boss_spring: { src: "assets/audio/boss_spring.wav", vol: 0.58 },
  perk_select: { src: "assets/audio/perk_select.wav", vol: 0.52 },
  victory: { src: "assets/audio/victory.wav", vol: 0.58 },
  defeat: { src: "assets/audio/defeat.wav", vol: 0.55 },
  pickup: { src: "assets/audio/pickup.wav", vol: 0.5 },
  phase_shift: { src: "assets/audio/phase_shift.wav", vol: 0.54 },
  foam_splat: { src: "assets/audio/foam_splat.wav", vol: 0.35 }
};
var AudioManager = class {
  bgm = null;
  sfx = /* @__PURE__ */ new Map();
  unlocked = false;
  muted = false;
  unlockAndStartBgm() {
    if (this.unlocked) {
      if (this.bgm && !this.bgm.playing() && !this.muted) {
        this.bgm.play();
      }
      return;
    }
    this.unlocked = true;
    for (const [key, cfg] of Object.entries(SFX_FILES)) {
      this.sfx.set(
        key,
        new import_howler.Howl({
          src: [cfg.src],
          volume: cfg.vol,
          preload: true
        })
      );
    }
    this.bgm = new import_howler.Howl({
      src: ["assets/audio/bgm_workshop.mp3"],
      loop: true,
      volume: 0.28,
      preload: true
    });
    if (!this.muted) {
      this.bgm.play();
    }
  }
  play(key, rateJitter = 0.08) {
    if (!this.unlocked || this.muted) return;
    const h = this.sfx.get(key);
    if (!h) return;
    const id = h.play();
    if (rateJitter > 0) {
      const rate = 1 + (Math.random() * 2 - 1) * rateJitter;
      h.rate(rate, id);
    }
  }
  setMuted(muted) {
    this.muted = muted;
    import_howler.Howler.mute(muted);
    if (!muted && this.unlocked && this.bgm && !this.bgm.playing()) {
      this.bgm.play();
    }
  }
  isMuted() {
    return this.muted;
  }
  toggleMute() {
    this.setMuted(!this.muted);
    return this.muted;
  }
};

// src/arena.ts
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
var ARENA_ATMOSPHERE = {
  workshop: {
    bgHex: 16049872,
    fogHex: 16049872,
    fogNear: 36,
    fogFar: 74,
    hemiSky: 16775146,
    hemiGround: 13099995,
    hemiInt: 1.12,
    sunColor: 16773590,
    sunInt: 1.85,
    rimColor: 9234654,
    rimInt: 0.65
  },
  conveyor_tower: {
    bgHex: 15136244,
    fogHex: 15136244,
    fogNear: 38,
    fogFar: 78,
    hemiSky: 16777215,
    hemiGround: 12050137,
    hemiInt: 1.2,
    sunColor: 16774624,
    sunInt: 1.8,
    rimColor: 16757654,
    rimInt: 0.72
  },
  neon_arcade: {
    bgHex: 3419993,
    fogHex: 3419993,
    fogNear: 38,
    fogFar: 82,
    hemiSky: 12768511,
    hemiGround: 7955609,
    hemiInt: 1.5,
    sunColor: 16772856,
    sunInt: 1.55,
    rimColor: 7272424,
    rimInt: 0.9
  },
  moon_lab: {
    bgHex: 14478335,
    fogHex: 14478335,
    fogNear: 38,
    fogFar: 78,
    hemiSky: 16120319,
    hemiGround: 12826859,
    hemiInt: 1.28,
    sunColor: 16775662,
    sunInt: 1.72,
    rimColor: 9169373,
    rimInt: 0.8
  },
  bubble_foundry: {
    bgHex: 16114383,
    fogHex: 16114383,
    fogNear: 38,
    fogFar: 78,
    hemiSky: 16773598,
    hemiGround: 14268572,
    hemiInt: 1.18,
    sunColor: 16770238,
    sunInt: 1.9,
    rimColor: 6805711,
    rimInt: 0.75
  },
  spinning_tower: {
    bgHex: 16707828,
    fogHex: 16707828,
    fogNear: 38,
    fogFar: 80,
    hemiSky: 16777215,
    hemiGround: 16766433,
    hemiInt: 1.24,
    sunColor: 16774883,
    sunInt: 1.82,
    rimColor: 8185562,
    rimInt: 0.78
  },
  mirror_pinball: {
    bgHex: 15202300,
    fogHex: 15202300,
    fogNear: 38,
    fogFar: 82,
    hemiSky: 16777215,
    hemiGround: 12576757,
    hemiInt: 1.26,
    sunColor: 16775658,
    sunInt: 1.78,
    rimColor: 16757705,
    rimInt: 0.82
  },
  track_train: {
    bgHex: 16511711,
    fogHex: 16511711,
    fogNear: 38,
    fogFar: 80,
    hemiSky: 16775660,
    hemiGround: 13165768,
    hemiInt: 1.2,
    sunColor: 16773583,
    sunInt: 1.88,
    rimColor: 8177406,
    rimInt: 0.7
  },
  clockwork_theatre: {
    bgHex: 4535646,
    fogHex: 4535646,
    fogNear: 40,
    fogFar: 84,
    hemiSky: 16772856,
    hemiGround: 9203888,
    hemiInt: 1.58,
    sunColor: 16773320,
    sunInt: 1.75,
    rimColor: 16767334,
    rimInt: 0.92
  }
};
var WorkshopArena = class {
  halfSize = 21.5;
  wallHeight = 11.5;
  group = new THREE.Group();
  colliders = [];
  ramps = [];
  conveyors = [];
  movingPlatforms = [];
  jumpPads = [];
  mirrorBumpers = [];
  currentArenaId = "workshop";
  spawnSpots = [];
  pickupSpots = [];
  duckLoopMode = "rect";
  // V3 Arena-specific objective metadata
  rescueSpots = [];
  ricochetSwitchSpots = [];
  trainTrackWaypoints = [];
  stagePropSpots = [];
  curtainPumpPos = [0, 1.4, -3.5];
  gateOpen = false;
  gateMesh = null;
  gateCollider = null;
  gateAnimY = 0;
  animProps = [];
  texLoader = new THREE.TextureLoader();
  cachedProps = /* @__PURE__ */ new Map();
  cachedBaseTextures = {};
  clear() {
    if (this.group.parent) {
      this.group.parent.remove(this.group);
    }
    while (this.group.children.length > 0) {
      this.group.remove(this.group.children[0]);
    }
    this.colliders.length = 0;
    this.ramps.length = 0;
    this.conveyors.length = 0;
    this.movingPlatforms.length = 0;
    this.jumpPads.length = 0;
    this.mirrorBumpers.length = 0;
    this.animProps.length = 0;
    this.rescueSpots = [];
    this.ricochetSwitchSpots = [];
    this.trainTrackWaypoints = [];
    this.stagePropSpots = [];
    this.gateOpen = false;
    this.gateMesh = null;
    this.gateCollider = null;
    this.gateAnimY = 0;
  }
  async preloadProps(loader) {
    const paths = [
      "assets/models/toy_mold.glb",
      "assets/models/prop_arcade_cab.glb",
      "assets/models/prop_moon_pod.glb",
      "assets/models/prop_foundry_vat.glb"
    ];
    await Promise.all(
      paths.map(async (path) => {
        if (this.cachedProps.has(path)) return;
        try {
          const gltf = await loader.loadAsync(path);
          this.cachedProps.set(path, gltf.scene);
        } catch {
        }
      })
    );
  }
  async build(scene, loader, arenaId = "workshop") {
    this.clear();
    this.currentArenaId = arenaId;
    if (!this.cachedBaseTextures.floor) {
      const floorTex = await loadBubbleMap(this.texLoader, "workshop_floor");
      floorTex.colorSpace = THREE.SRGBColorSpace;
      floorTex.wrapS = THREE.RepeatWrapping;
      floorTex.wrapT = THREE.RepeatWrapping;
      floorTex.anisotropy = 8;
      this.cachedBaseTextures.floor = floorTex;
    }
    if (!this.cachedBaseTextures.wall) {
      const wallTex = await loadBubbleMap(this.texLoader, "workshop_wall");
      wallTex.colorSpace = THREE.SRGBColorSpace;
      wallTex.wrapS = THREE.RepeatWrapping;
      wallTex.wrapT = THREE.RepeatWrapping;
      wallTex.anisotropy = 8;
      this.cachedBaseTextures.wall = wallTex;
    }
    if (!this.cachedBaseTextures.conveyor) {
      const convTex = await loadBubbleMap(this.texLoader, "conveyor_belt");
      convTex.colorSpace = THREE.SRGBColorSpace;
      convTex.wrapS = THREE.RepeatWrapping;
      convTex.wrapT = THREE.RepeatWrapping;
      convTex.anisotropy = 8;
      this.cachedBaseTextures.conveyor = convTex;
    }
    this.spawnSpots = [
      [-6.5, -9.5],
      [6.5, -9.5],
      [0, -13.5],
      [-12.5, -5],
      [12.5, -5],
      [-7.5, -1.5],
      [7.5, -1.5],
      [0, -6]
    ];
    this.pickupSpots = [
      [-12, 0, 9],
      [12, 0, 9],
      [-12, 0, -9],
      [12, 0, -9]
    ];
    this.duckLoopMode = "rect";
    if (arenaId === "workshop") {
      await this.buildWorkshop(loader);
    } else if (arenaId === "conveyor_tower") {
      await this.buildConveyorTower(loader);
    } else if (arenaId === "neon_arcade") {
      await this.buildNeonArcade(loader);
    } else if (arenaId === "moon_lab") {
      await this.buildMoonLab(loader);
    } else if (arenaId === "bubble_foundry") {
      await this.buildBubbleFoundry(loader);
    } else if (arenaId === "spinning_tower") {
      await this.buildSpinningTower();
    } else if (arenaId === "mirror_pinball") {
      await this.buildMirrorPinball();
    } else if (arenaId === "track_train") {
      await this.buildTrackTrain();
    } else {
      await this.buildClockworkTheatre();
    }
    scene.add(this.group);
  }
  async buildWorkshop(loader) {
    const floorTex = this.cachedBaseTextures.floor.clone();
    floorTex.needsUpdate = true;
    floorTex.repeat.set(9, 9);
    const wallTex = this.cachedBaseTextures.wall.clone();
    wallTex.needsUpdate = true;
    wallTex.repeat.set(6, 1.5);
    const baseConvTex = this.cachedBaseTextures.conveyor;
    const floorMat = new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.55, metalness: 0.04 });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(45, 45), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.group.add(floor);
    const matRing = new THREE.Mesh(
      new THREE.RingGeometry(4.2, 5.2, 48),
      new THREE.MeshStandardMaterial({ color: 16767334, roughness: 0.5, side: THREE.DoubleSide })
    );
    matRing.rotation.x = -Math.PI / 2;
    matRing.position.y = 0.015;
    matRing.receiveShadow = true;
    this.group.add(matRing);
    const wallMat = new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.65, metalness: 0.02 });
    this.addPerimeterWalls(wallMat, 11);
    const beamMat = new THREE.MeshStandardMaterial({ color: 16773596, roughness: 0.5 });
    const tealTrimMat = new THREE.MeshStandardMaterial({ color: 5687230, roughness: 0.35 });
    const wallSpan = this.halfSize * 2 + 1;
    for (let z = -14; z <= 14; z += 7) {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(wallSpan, 0.55, 0.55), beamMat);
      beam.position.set(0, 10.7, z);
      this.group.add(beam);
    }
    const pennantColors = [16752253, 5687230, 16769405, 11900661, 16748459];
    const triGeo = new THREE.ConeGeometry(0.45, 0.9, 3);
    for (const z of [-10.5, 10.5]) {
      for (let i = -8; i <= 8; i++) {
        const flag = new THREE.Mesh(
          triGeo,
          new THREE.MeshStandardMaterial({ color: pennantColors[Math.abs(i) % pennantColors.length], roughness: 0.45 })
        );
        const sag = Math.cos(i / 8 * (Math.PI / 2)) * 1.1;
        flag.position.set(i * 2.1, 11 - 1.2 - sag, z);
        flag.rotation.x = Math.PI;
        this.group.add(flag);
      }
    }
    const deckH = 2.6;
    const deckMat = new THREE.MeshStandardMaterial({ color: 8378575, roughness: 0.4 });
    const deckTopMat = new THREE.MeshStandardMaterial({ color: 16774628, roughness: 0.45 });
    const rampMat = new THREE.MeshStandardMaterial({ color: 16757654, roughness: 0.42 });
    for (const side of [-1, 1]) {
      const cx = side * 16.5;
      this.addStyledBlock(cx, deckH / 2, 0, 7, deckH, 16, deckMat, deckTopMat);
      for (let pz = -7; pz <= 7; pz += 3.5) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.9, 10), tealTrimMat);
        post.position.set(cx + side * 3.2, deckH + 0.45, pz);
        this.group.add(post);
      }
      this.addRamp(cx, 11.75, 5.2, 7.5, deckH, true, rampMat);
      this.addRamp(cx, -11.75, 5.2, 7.5, deckH, false, rampMat);
    }
    const woodTopTex = this.createWorkbenchTopTexture();
    const woodTopMat = new THREE.MeshStandardMaterial({ map: woodTopTex, roughness: 0.48, metalness: 0.02 });
    const creamTrimMat = new THREE.MeshStandardMaterial({ color: 16774628, roughness: 0.42 });
    const rubberFootMat = new THREE.MeshStandardMaterial({ color: 4543332, roughness: 0.72 });
    const pegGoldMat = new THREE.MeshStandardMaterial({ color: 16767334, roughness: 0.34, metalness: 0.08 });
    const pegTealMat = new THREE.MeshStandardMaterial({ color: 4832951, roughness: 0.36 });
    const pegCoralMat = new THREE.MeshStandardMaterial({ color: 16743275, roughness: 0.36 });
    this.addToyWorkbench(-5.6, 0.95, 7.2, 3.6, 1.9, 1.4, "#FF9E7D", "#E67A5A", woodTopMat, creamTrimMat, rubberFootMat, [pegTealMat, pegGoldMat, pegCoralMat]);
    this.addFoamPlayBlock(5.6, 0.95, 7.2, 3.6, 1.9, 1.4, "#8DE0C8", "#5FBBA2", "#FFF6E8", 2);
    this.addFoamPlayBlock(-5.6, 0.95, -7.2, 3.6, 1.9, 1.4, "#B596F5", "#8C6CD6", "#FFF6E8", 2);
    this.addToyWorkbench(5.6, 0.95, -7.2, 3.6, 1.9, 1.4, "#FFE17D", "#E2B84A", woodTopMat, creamTrimMat, rubberFootMat, [pegCoralMat, pegTealMat, pegGoldMat]);
    this.addFoamPlayBlock(-11.4, 1.15, 0, 1.5, 2.3, 4.2, "#FFE17D", "#DFB64A", "#FFF6E8", 3);
    this.addFoamPlayBlock(11.4, 1.15, 0, 1.5, 2.3, 4.2, "#FF9E7D", "#DF7857", "#FFF6E8", 3);
    this.addToyWorkbench(-14.2, deckH + 0.65, 0, 1.2, 1.3, 4.2, "#B596F5", "#8C6CD6", woodTopMat, creamTrimMat, rubberFootMat, [pegGoldMat, pegTealMat]);
    this.addToyWorkbench(14.2, deckH + 0.65, 0, 1.2, 1.3, 4.2, "#8DE0C8", "#5FBBA2", woodTopMat, creamTrimMat, rubberFootMat, [pegCoralMat, pegGoldMat]);
    this.addConveyor(-8.6, 0, 2.6, 22, 0, -4.6, baseConvTex);
    this.addConveyor(8.6, 0, 2.6, 22, 0, 4.6, baseConvTex);
    this.addConveyor(0, -12.2, 19.8, 2.6, 4.6, 0, baseConvTex);
    this.addConveyor(0, 12.2, 19.8, 2.6, -4.6, 0, baseConvTex);
    await this.placeCornerProp(loader, "assets/models/toy_mold.glb", 1.2, 1.7, 4, [
      [-17.2, -17.5, Math.PI * 0.25],
      [17.2, -17.5, -Math.PI * 0.25],
      [-17.2, 17.5, Math.PI * 0.75],
      [17.2, 17.5, -Math.PI * 0.75]
    ]);
  }
  async buildConveyorTower(loader) {
    const floorTex = this.createGridPatternTexture("#EFF8F7", "#CCE9E6", "#8FE3CF", 9);
    const wallTex = this.createStripedWallTexture("#FFF6EB", "#7FD8CF", "#FF9472");
    const baseConvTex = this.cachedBaseTextures.conveyor;
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(45, 45),
      new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.48, metalness: 0.06 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.group.add(floor);
    this.addPerimeterWalls(new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.58 }), 11.5);
    const upperY = 3.5;
    const deckThick = 0.45;
    const bridgeBodyMat = new THREE.MeshStandardMaterial({ color: 4832951, roughness: 0.38 });
    const bridgeCapMat = new THREE.MeshStandardMaterial({ color: 16774628, roughness: 0.42 });
    const rampMat = new THREE.MeshStandardMaterial({ color: 16749682, roughness: 0.4 });
    const pillarMat = new THREE.MeshStandardMaterial({ color: 16767334, roughness: 0.4 });
    this.addStyledBlock(0, upperY - deckThick / 2, -12, 26, deckThick, 5.4, bridgeBodyMat, bridgeCapMat);
    this.addStyledBlock(0, upperY - deckThick / 2, 0, 14, deckThick, 4.4, bridgeBodyMat, bridgeCapMat);
    for (const px of [-6.4, 6.4]) {
      for (const pz of [-11.5, -1.6, 1.6]) {
        this.addStyledBlock(px, (upperY - deckThick) / 2, pz, 0.9, upperY - deckThick, 0.9, pillarMat, bridgeCapMat);
      }
    }
    for (const side of [-1, 1]) {
      const cx = side * 16.5;
      this.addStyledBlock(cx, upperY - deckThick / 2, -3.5, 6.4, deckThick, 16.5, bridgeBodyMat, bridgeCapMat);
      this.addStyledBlock(cx, (upperY - deckThick) / 2, -10.5, 1.4, upperY - deckThick, 1.4, pillarMat, bridgeCapMat);
      this.addRamp(cx, 8.75, 5, 8, upperY, true, rampMat);
      this.addStyledBlock(side * 10.2, upperY - deckThick / 2, 0, 6.6, deckThick, 4, bridgeBodyMat, bridgeCapMat);
    }
    this.addMovingPlatform(-11.2, 1.9, 6.5, 3.6, 0.42, 3.6, 0, 1.65, 0, 1.15, 0, 16767334);
    this.addMovingPlatform(11.2, 1.9, 6.5, 3.6, 0.42, 3.6, 0, 1.65, 0, 1.15, Math.PI, 16767334);
    this.addMovingPlatform(0, upperY - 0.15, -6, 4.2, 0.36, 3.8, 5.5, 0, 0, 0.95, 0.4, 11045867);
    this.addConveyor(-4.5, 4.5, 15, 2.6, 4.8, 0, baseConvTex);
    this.addConveyor(4.5, -5.5, 15, 2.6, -4.8, 0, baseConvTex);
    this.addFoamPlayBlock(-4.8, 0.95, 9.5, 3.2, 1.9, 1.4, "#FF9E7D", "#DF7857", "#FFF6E8", 2);
    this.addFoamPlayBlock(4.8, 0.95, 9.5, 3.2, 1.9, 1.4, "#8DE0C8", "#5FBBA2", "#FFF6E8", 2);
    this.addFoamPlayBlock(0, upperY + 0.7, -12, 3.4, 1.4, 1.1, "#B596F5", "#8C6CD6", "#FFF6E8", 2);
    await this.placeCornerProp(loader, "assets/models/toy_mold.glb", 1.15, 1.6, 3.8, [
      [-17.2, -17.5, Math.PI * 0.25],
      [17.2, -17.5, -Math.PI * 0.25]
    ]);
    this.spawnSpots = [
      [-5.5, -6.5],
      [5.5, -6.5],
      [0, -11.5],
      [-15.5, -2],
      [15.5, -2],
      [-6, 2.5],
      [6, 2.5],
      [0, -3.5]
    ];
    this.pickupSpots = [
      [0, upperY, 0],
      [-16.5, upperY, -3.5],
      [16.5, upperY, -3.5],
      [0, 0, 7.5]
    ];
  }
  async buildNeonArcade(loader) {
    const floorTex = this.createArcadeCarpetTexture();
    const wallTex = this.createNeonWallTexture();
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(45, 45),
      new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.52, metalness: 0.08 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.group.add(floor);
    this.addPerimeterWalls(new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.5 }), 11);
    const neonColors = [16748459, 7272424, 16769405, 11900661];
    for (let idx = 0; idx < 4; idx++) {
      const z = -12 + idx * 8;
      const arch = new THREE.Mesh(
        new THREE.TorusGeometry(14.5, 0.24, 8, 32, Math.PI),
        new THREE.MeshStandardMaterial({
          color: neonColors[idx],
          emissive: neonColors[idx],
          emissiveIntensity: 0.85,
          roughness: 0.25
        })
      );
      arch.position.set(0, 1.8, z);
      this.group.add(arch);
    }
    const p1 = new THREE.PointLight(16748459, 2.2, 26, 1.2);
    p1.position.set(-10, 6.5, -4);
    this.group.add(p1);
    const p2 = new THREE.PointLight(7272424, 2.2, 26, 1.2);
    p2.position.set(10, 6.5, 4);
    this.group.add(p2);
    const cabSpots = [
      [-6.5, -8, 0],
      [6.5, -8, 0],
      [-6.5, 4.5, Math.PI],
      [6.5, 4.5, Math.PI],
      [-14, -1.5, Math.PI / 2],
      [14, -1.5, -Math.PI / 2]
    ];
    await this.placeCornerProp(loader, "assets/models/prop_arcade_cab.glb", 1.35, 1.2, 3.6, cabSpots);
    this.addFoamPlayBlock(0, 0.85, -1.5, 4.2, 1.7, 1.6, "#A88BEB", "#7A5CC7", "#8FE3CF", 2);
    this.addFoamPlayBlock(-10.5, 0.85, -11.5, 3, 1.7, 1.5, "#FF8FAB", "#D96482", "#FFE17D", 2);
    this.addFoamPlayBlock(10.5, 0.85, -11.5, 3, 1.7, 1.5, "#56C7BE", "#349B93", "#FFE17D", 2);
    this.addJumpPad(0, 0.05, 6.5, 1.55, 10.5, 16748459);
    this.addJumpPad(-14.5, 0.05, 8, 1.45, 10, 7272424);
    this.addJumpPad(14.5, 0.05, 8, 1.45, 10, 16769405);
    this.spawnSpots = [
      [-10.2, -3.5],
      [10.2, -3.5],
      [0, -12.5],
      [-17.2, -7.5],
      [17.2, -7.5],
      [-3, -9],
      [3, -9],
      [0, -15.5]
    ];
    this.pickupSpots = [
      [0, 0, -5.5],
      [-15, 0, 2],
      [15, 0, 2],
      [0, 0, 11]
    ];
  }
  async buildMoonLab(loader) {
    const floorTex = this.createMoonFloorTexture();
    const wallTex = this.createMoonWallTexture();
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(45, 45),
      new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.6, metalness: 0.05 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.group.add(floor);
    this.addPerimeterWalls(new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.55 }), 11.5);
    const ringMat1 = new THREE.MeshStandardMaterial({ color: 11045867, emissive: 11045867, emissiveIntensity: 0.35, roughness: 0.3 });
    const ringMat2 = new THREE.MeshStandardMaterial({ color: 8177406, emissive: 8177406, emissiveIntensity: 0.35, roughness: 0.3 });
    const satRing = new THREE.Mesh(new THREE.TorusGeometry(9.5, 0.22, 10, 48), ringMat1);
    satRing.rotation.x = Math.PI / 2 - 0.16;
    satRing.position.set(0, 9.2, -3);
    this.group.add(satRing);
    this.animProps.push(satRing);
    const satRing2 = new THREE.Mesh(new THREE.TorusGeometry(6.2, 0.18, 10, 40), ringMat2);
    satRing2.rotation.x = Math.PI / 2 + 0.2;
    satRing2.position.set(0, 9.6, -3);
    this.group.add(satRing2);
    this.animProps.push(satRing2);
    const platMat = new THREE.MeshStandardMaterial({ color: 8177406, roughness: 0.38 });
    const platTopMat = new THREE.MeshStandardMaterial({ color: 16054527, roughness: 0.4 });
    const hiPlatMat = new THREE.MeshStandardMaterial({ color: 11900661, roughness: 0.38 });
    this.addStyledBlock(-10.5, 0.75, -2, 5.2, 1.5, 5.2, platMat, platTopMat);
    this.addStyledBlock(10.5, 0.75, -2, 5.2, 1.5, 5.2, platMat, platTopMat);
    this.addStyledBlock(-10.5, 1.45, -10.5, 5.4, 2.9, 5.4, hiPlatMat, platTopMat);
    this.addStyledBlock(10.5, 1.45, -10.5, 5.4, 2.9, 5.4, hiPlatMat, platTopMat);
    this.addStyledBlock(0, 1, -13.5, 7, 2, 4.2, platMat, platTopMat);
    this.addJumpPad(-6.5, 0.05, 5.5, 1.55, 10.2, 9429967);
    this.addJumpPad(6.5, 0.05, 5.5, 1.55, 10.2, 9429967);
    this.addJumpPad(0, 0.05, -6.5, 1.65, 10.8, 11045867);
    await this.placeCornerProp(loader, "assets/models/prop_moon_pod.glb", 1.25, 1.5, 2.8, [
      [-5.8, -4.5, 0.4],
      [5.8, -4.5, -0.4],
      [-15.5, 7, 0.8],
      [15.5, 7, -0.8]
    ]);
    this.spawnSpots = [
      [-6, -9.5],
      [6, -9.5],
      [0, -13.5],
      [-10.5, -2],
      [10.5, -2],
      [-14.5, -5],
      [14.5, -5],
      [0, -5]
    ];
    this.pickupSpots = [
      [-10.5, 2.9, -10.5],
      [10.5, 2.9, -10.5],
      [-10.5, 1.5, -2],
      [10.5, 1.5, -2]
    ];
  }
  async buildBubbleFoundry(loader) {
    const floorTex = this.createGridPatternTexture("#F8E9D8", "#E2C3A4", "#FF9E7D", 10);
    const wallTex = this.createStripedWallTexture("#F5E2CE", "#455364", "#FF6457");
    const baseConvTex = this.cachedBaseTextures.conveyor;
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(45, 45),
      new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.5, metalness: 0.08 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.group.add(floor);
    const crestRing = new THREE.Mesh(
      new THREE.RingGeometry(5.6, 6.5, 48),
      new THREE.MeshStandardMaterial({ color: 16737367, roughness: 0.4, side: THREE.DoubleSide })
    );
    crestRing.rotation.x = -Math.PI / 2;
    crestRing.position.set(0, 0.018, -4.5);
    this.group.add(crestRing);
    this.addPerimeterWalls(new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.58 }), 11.5);
    const gantryMat = new THREE.MeshStandardMaterial({ color: 16749682, roughness: 0.45 });
    const wallSpan = this.halfSize * 2 + 1;
    for (let z = -14; z <= 14; z += 7) {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(wallSpan, 0.55, 0.6), gantryMat);
      beam.position.set(0, 11.1, z);
      this.group.add(beam);
    }
    const catH = 1.9;
    const catMat = new THREE.MeshStandardMaterial({ color: 4543332, roughness: 0.42, metalness: 0.12 });
    const catTopMat = new THREE.MeshStandardMaterial({ color: 16768944, roughness: 0.45 });
    const rampMat = new THREE.MeshStandardMaterial({ color: 16749682, roughness: 0.4 });
    for (const side of [-1, 1]) {
      const cx = side * 16.8;
      this.addStyledBlock(cx, catH / 2, -2, 6.2, catH, 16, catMat, catTopMat);
      this.addRamp(cx, 9.5, 4.8, 7, catH, true, rampMat);
      this.addRamp(cx, -13.5, 4.8, 7, catH, false, rampMat);
    }
    this.addFoamPlayBlock(-6.8, 0.9, 6.8, 3.4, 1.8, 1.4, "#49BEB7", "#2E8F8A", "#FFF6E8", 2);
    this.addFoamPlayBlock(6.8, 0.9, 6.8, 3.4, 1.8, 1.4, "#49BEB7", "#2E8F8A", "#FFF6E8", 2);
    this.addFoamPlayBlock(-9.5, 0.9, -2.5, 1.6, 1.8, 3.6, "#FFD966", "#D4A830", "#FFF6E8", 2);
    this.addFoamPlayBlock(9.5, 0.9, -2.5, 1.6, 1.8, 3.6, "#FFD966", "#D4A830", "#FFF6E8", 2);
    this.addConveyor(-11.8, 0, 2.4, 20, 0, 4.2, baseConvTex);
    this.addConveyor(11.8, 0, 2.4, 20, 0, -4.2, baseConvTex);
    await this.placeCornerProp(loader, "assets/models/prop_foundry_vat.glb", 1.25, 1.6, 2.2, [
      [-16.8, -17, 0.4],
      [16.8, -17, -0.4],
      [-16.8, 17, 2.4],
      [16.8, 17, -2.4]
    ]);
    this.spawnSpots = [
      [-6.5, -8.5],
      [6.5, -8.5],
      [0, -13],
      [-10.5, -5],
      [10.5, -5],
      [0, -5.5]
    ];
    this.pickupSpots = [
      [-16.8, catH, -2],
      [16.8, catH, -2],
      [-6.8, 0, 10.5],
      [6.8, 0, 10.5]
    ];
  }
  // ---------------------------------------------------------------------------
  // V3 ARENA 1: SPINNING TOY TOWER (旋轉玩具塔) - Rotating platforms & toy rescue
  // ---------------------------------------------------------------------------
  async buildSpinningTower() {
    const floorTex = this.createGridPatternTexture("#FFF4F7", "#F2CBD7", "#FF8FAB", 9);
    const wallTex = this.createStripedWallTexture("#FFF6F8", "#8FE3CF", "#FF8FAB");
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(45, 45),
      new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.5, metalness: 0.04 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.group.add(floor);
    this.addPerimeterWalls(new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.55 }), 11.5);
    const spindleGroup = new THREE.Group();
    spindleGroup.position.set(0, 0, -2);
    const colMat = new THREE.MeshStandardMaterial({ color: 16767334, roughness: 0.35 });
    const ringMat1 = new THREE.MeshStandardMaterial({ color: 16748459, roughness: 0.32 });
    const ringMat2 = new THREE.MeshStandardMaterial({ color: 4832951, roughness: 0.32 });
    const col = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.3, 9.8, 24), colMat);
    col.position.y = 4.9;
    col.castShadow = true;
    col.receiveShadow = true;
    spindleGroup.add(col);
    // Seat the trim in the tapered shaft. A free-standing hoop here reached
    // inside the camera near plane and masked clear views along the wall.
    const { radiusBottom, radiusTop, height, radialSegments } = col.geometry.parameters;
    const trimProfile = [
      [-0.24, -0.02], [-0.22, 0.035], [-0.18, 0.07], [-0.12, 0.085],
      [0.12, 0.085], [0.18, 0.07], [0.22, 0.035], [0.24, -0.02]
    ];
    for (let i = 0; i < 4; i++) {
      const bandY = 1.6 + i * 2.1;
      const profile = trimProfile.map(([dy, rise]) => {
        const radius = THREE.MathUtils.lerp(radiusBottom, radiusTop, (bandY + dy) / height);
        return new THREE.Vector2(radius + rise, dy);
      });
      const gearRing = new THREE.Mesh(
        new THREE.LatheGeometry(profile, radialSegments),
        i % 2 === 0 ? ringMat1 : ringMat2
      );
      gearRing.position.y = bandY;
      spindleGroup.add(gearRing);
    }
    this.group.add(spindleGroup);
    this.animProps.push(spindleGroup);
    this.colliders.push({ minX: -2.2, maxX: 2.2, minY: 0, maxY: 9.8, minZ: -4.2, maxZ: 0.2 });
    this.addOrbitPlatform(0, -2, 6.8, 2, 3.8, 0.42, 3.8, 0.55, 0, 9429967);
    this.addOrbitPlatform(0, -2, 6.8, 2, 3.8, 0.42, 3.8, 0.55, Math.PI, 16767334);
    this.addOrbitPlatform(0, -2, 9.2, 3.9, 3.8, 0.42, 3.8, -0.45, Math.PI * 0.5, 16748459);
    this.addOrbitPlatform(0, -2, 9.2, 3.9, 3.8, 0.42, 3.8, -0.45, Math.PI * 1.5, 11900661);
    this.addMovingPlatform(-14.2, 2.1, -2, 3.8, 0.42, 3.8, 0, 1.8, 0, 1.1, 0, 8177406);
    this.addMovingPlatform(14.2, 2.1, -2, 3.8, 0.42, 3.8, 0, 1.8, 0, 1.1, Math.PI, 8177406);
    const deckMat = new THREE.MeshStandardMaterial({ color: 4832951, roughness: 0.4 });
    const deckTopMat = new THREE.MeshStandardMaterial({ color: 16774628, roughness: 0.44 });
    const rampMat = new THREE.MeshStandardMaterial({ color: 16749682, roughness: 0.4 });
    this.addStyledBlock(-15.5, 1.1, -13.5, 6.5, 2.2, 6.5, deckMat, deckTopMat);
    this.addStyledBlock(15.5, 1.1, -13.5, 6.5, 2.2, 6.5, deckMat, deckTopMat);
    this.addRamp(-15.5, -6.5, 4.4, 7.5, 2.2, true, rampMat);
    this.addRamp(15.5, -6.5, 4.4, 7.5, 2.2, true, rampMat);
    this.addJumpPad(-6.5, 0.05, 8.5, 1.5, 11.2, 16748459);
    this.addJumpPad(6.5, 0.05, 8.5, 1.5, 11.2, 9429967);
    this.addJumpPad(0, 0.05, -13.5, 1.55, 11.6, 16767334);
    this.addFoamPlayBlock(-5.5, 0.9, 11.5, 3, 1.8, 1.4, "#FFD966", "#D4A830", "#FFF6E8", 2);
    this.addFoamPlayBlock(5.5, 0.9, 11.5, 3, 1.8, 1.4, "#8DE0C8", "#5FBBA2", "#FFF6E8", 2);
    this.rescueSpots = [
      { x: 0, y: 2.21, z: -2, platformIdx: 0 },
      { x: 0, y: 2.21, z: -2, platformIdx: 1 },
      { x: 0, y: 4.11, z: -2, platformIdx: 2 },
      { x: -15.5, y: 2.2, z: -13.5 },
      { x: 15.5, y: 2.2, z: -13.5 }
    ];
    this.spawnSpots = [
      [-9.5, -7],
      [9.5, -7],
      [0, -14.5],
      [-12.5, 4],
      [12.5, 4],
      [-6.5, -12],
      [6.5, -12]
    ];
    this.pickupSpots = [
      [-15.5, 2.2, -13.5],
      [15.5, 2.2, -13.5],
      [-11, 0, 10],
      [11, 0, 10]
    ];
  }
  // ---------------------------------------------------------------------------
  // V3 ARENA 2: MIRROR PINBALL ROOM (鏡面彈珠房) - Ricochet switch + Toy Gate
  // ---------------------------------------------------------------------------
  async buildMirrorPinball() {
    const floorTex = this.createGridPatternTexture("#EBF8FC", "#BEE3F2", "#56C7BE", 10);
    const wallTex = this.createStripedWallTexture("#F2FAFD", "#56C7BE", "#FFD966");
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(45, 45),
      new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.42, metalness: 0.08 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.group.add(floor);
    this.addPerimeterWalls(new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.5 }), 11.5);
    const wallBodyMat = new THREE.MeshStandardMaterial({ color: 4832951, roughness: 0.36 });
    const wallCapMat = new THREE.MeshStandardMaterial({ color: 16774628, roughness: 0.42 });
    this.addStyledBlock(-13.25, 2.8, 0, 16.5, 5.6, 1.4, wallBodyMat, wallCapMat);
    this.addStyledBlock(13.25, 2.8, 0, 16.5, 5.6, 1.4, wallBodyMat, wallCapMat);
    this.addStyledBlock(0, 6.2, 0, 11.4, 1.4, 1.8, new THREE.MeshStandardMaterial({ color: 16767334, roughness: 0.35 }), wallCapMat);
    const gateGroup = new THREE.Group();
    const gatePanel = new THREE.Mesh(
      new RoundedBoxGeometry(9.8, 5.2, 0.85, 1, 0.08),
      new THREE.MeshStandardMaterial({ color: 16749682, roughness: 0.35 })
    );
    gatePanel.position.y = 2.6;
    gatePanel.castShadow = true;
    gatePanel.receiveShadow = true;
    gateGroup.add(gatePanel);
    for (let gx = -3.4; gx <= 3.4; gx += 1.7) {
      const bar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.14, 4.8, 12),
        new THREE.MeshStandardMaterial({ color: 16774628, roughness: 0.3 })
      );
      bar.position.set(gx, 2.6, 0.46);
      gateGroup.add(bar);
    }
    gateGroup.position.set(0, 0, 0);
    this.group.add(gateGroup);
    this.gateMesh = gateGroup;
    this.gateCollider = { minX: -5, maxX: 5, minY: 0, maxY: 5.4, minZ: -0.65, maxZ: 0.65 };
    this.colliders.push(this.gateCollider);
    const glassMat = new THREE.MeshStandardMaterial({
      color: 10418160,
      emissive: 5687230,
      emissiveIntensity: 0.22,
      transparent: true,
      opacity: 0.42,
      roughness: 0.1,
      metalness: 0.15
    });
    const frameMat = new THREE.MeshStandardMaterial({ color: 16767334, roughness: 0.35 });
    const addGlassCover = (cx, cz, w, h, d) => {
      const pane = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), glassMat);
      pane.position.set(cx, h / 2, cz);
      this.group.add(pane);
      const topRail = new THREE.Mesh(new THREE.BoxGeometry(w + 0.16, 0.18, d + 0.16), frameMat);
      topRail.position.set(cx, h, cz);
      this.group.add(topRail);
      this.colliders.push({
        minX: cx - w / 2,
        maxX: cx + w / 2,
        minY: 0,
        maxY: h,
        minZ: cz - d / 2,
        maxZ: cz + d / 2
      });
    };
    addGlassCover(-9, 7.6, 5.6, 4.2, 0.45);
    addGlassCover(-11.8, 5.5, 0.45, 4.2, 4.4);
    this.addMirrorBumper(0, 2, 2.6, -0.573, 0.82, 3, 2, 1, 0);
    this.addMirrorBumper(7.5, 2, 5.5, -0.95, 0.31, 2.6, 2, 1, 0);
    for (const [bx, bz, col] of [[-4.5, 11.5, 16748459], [5.5, 11.5, 16767334]]) {
      const post = new THREE.Mesh(
        new THREE.CylinderGeometry(1.05, 1.15, 1.9, 20),
        new THREE.MeshStandardMaterial({ color: col, roughness: 0.3 })
      );
      post.position.set(bx, 0.95, bz);
      post.castShadow = true;
      post.receiveShadow = true;
      this.group.add(post);
      const cap = new THREE.Mesh(
        new THREE.TorusGeometry(1.08, 0.16, 10, 24),
        new THREE.MeshStandardMaterial({ color: 16777215, emissive: col, emissiveIntensity: 0.55 })
      );
      cap.rotation.x = Math.PI / 2;
      cap.position.set(bx, 1.9, bz);
      this.group.add(cap);
      this.colliders.push({ minX: bx - 1.1, maxX: bx + 1.1, minY: 0, maxY: 2, minZ: bz - 1.1, maxZ: bz + 1.1 });
    }
    addGlassCover(-10.5, -9.2, 5.4, 4.2, 0.45);
    addGlassCover(10.5, -9.2, 5.4, 4.2, 0.45);
    this.addMirrorBumper(-2.4, 2, -15.2, -0.58, 0.815, 2.8, 2, 2, 1);
    this.addMirrorBumper(2.4, 2, -15.2, 0.58, 0.815, 2.8, 2, 2, 2);
    this.ricochetSwitchSpots = [
      { x: -9, y: 1.8, z: 5.5, room: 1 },
      { x: -10.5, y: 1.8, z: -11.5, room: 2 },
      { x: 10.5, y: 1.8, z: -11.5, room: 2 }
    ];
    this.spawnSpots = [
      [8.5, 9],
      [-5, 9],
      [4.5, 4],
      [-7, -5],
      [7, -5],
      [0, -9]
    ];
    this.pickupSpots = [
      [-14.5, 0, 12.5],
      [14.5, 0, 12.5],
      [-14.5, 0, -5],
      [14.5, 0, -5]
    ];
  }
  // ---------------------------------------------------------------------------
  // V3 ARENA 3: TRACK-TRAIN TOY (軌道小火車) - Winding toy railway + Checkpoints
  // ---------------------------------------------------------------------------
  async buildTrackTrain() {
    const floorTex = this.createGridPatternTexture("#FAF0DC", "#DFC9A4", "#8DE0C8", 9);
    const wallTex = this.createStripedWallTexture("#FFF6E5", "#FFB830", "#49BEB7");
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(45, 45),
      new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.52, metalness: 0.04 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.group.add(floor);
    this.addPerimeterWalls(new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.55 }), 11.5);
    this.trainTrackWaypoints = [
      new THREE.Vector3(-13.5, 0, 12.5),
      new THREE.Vector3(-4, 0, 12.5),
      new THREE.Vector3(9.5, 0, 10.5),
      new THREE.Vector3(12.5, 0, 2),
      new THREE.Vector3(7.5, 0, -5),
      new THREE.Vector3(-4.5, 0, -6),
      new THREE.Vector3(-12.5, 0, -11.5),
      new THREE.Vector3(0, 0, -15.5)
    ];
    const tieMat = new THREE.MeshStandardMaterial({ color: 13211235, roughness: 0.65 });
    const railMat = new THREE.MeshStandardMaterial({ color: 4543332, roughness: 0.35, metalness: 0.25 });
    const samples = 64;
    const pA = new THREE.Vector3();
    const pB = new THREE.Vector3();
    for (let i = 0; i < samples; i++) {
      const t0 = i / samples;
      const t1 = (i + 1) / samples;
      this.sampleTrainTrack(t0, pA);
      this.sampleTrainTrack(t1, pB);
      const mid = pA.clone().add(pB).multiplyScalar(0.5);
      const segLen = pA.distanceTo(pB);
      const yaw = Math.atan2(pB.x - pA.x, pB.z - pA.z);
      const tie = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.08, 0.34), tieMat);
      tie.position.set(mid.x, 0.04, mid.z);
      tie.rotation.y = yaw;
      tie.receiveShadow = true;
      this.group.add(tie);
      for (const side of [-0.72, 0.72]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, segLen + 0.08), railMat);
        rail.position.set(mid.x + Math.cos(yaw) * side, 0.11, mid.z - Math.sin(yaw) * side);
        rail.rotation.y = yaw;
        this.group.add(rail);
      }
    }
    const cpColors = [4832951, 16767334, 16737367];
    [0.35, 0.68, 0.98].forEach((t, idx) => {
      const pos = new THREE.Vector3();
      const yawRef = { value: 0 };
      this.sampleTrainTrack(t, pos, yawRef);
      const arch = new THREE.Group();
      arch.position.copy(pos);
      arch.rotation.y = yawRef.value;
      const pMat = new THREE.MeshStandardMaterial({ color: cpColors[idx], roughness: 0.35 });
      const cMat = new THREE.MeshStandardMaterial({ color: 16774628, roughness: 0.4 });
      for (const s of [-2.1, 2.1]) {
        const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.32, 4.2, 14), pMat);
        pillar.position.set(s, 2.1, 0);
        pillar.castShadow = true;
        arch.add(pillar);
      }
      const beam = new THREE.Mesh(new RoundedBoxGeometry(4.8, 0.7, 0.7, 1, 0.08), cMat);
      beam.position.set(0, 4.3, 0);
      arch.add(beam);
      const lantern = new THREE.Mesh(
        new THREE.SphereGeometry(0.38, 14, 12),
        new THREE.MeshStandardMaterial({ color: cpColors[idx], emissive: cpColors[idx], emissiveIntensity: 0.95 })
      );
      lantern.position.set(0, 4.9, 0);
      arch.add(lantern);
      this.group.add(arch);
    });
    const deckMat = new THREE.MeshStandardMaterial({ color: 9429967, roughness: 0.4 });
    const deckTopMat = new THREE.MeshStandardMaterial({ color: 16774628, roughness: 0.45 });
    const rampMat = new THREE.MeshStandardMaterial({ color: 16749682, roughness: 0.4 });
    this.addStyledBlock(0, 0.9, 2.8, 5.8, 1.8, 4.4, deckMat, deckTopMat);
    this.addRamp(0, 7.2, 3.8, 4.6, 1.8, true, rampMat);
    this.addFoamPlayBlock(-14.5, 0.9, 2, 2.4, 1.8, 3.4, "#FF9E7D", "#DF7857", "#FFF6E8", 2);
    this.addFoamPlayBlock(16.2, 0.9, -11.5, 2.8, 1.8, 2.8, "#B596F5", "#8C6CD6", "#FFF6E8", 2);
    this.spawnSpots = [
      [15, 12],
      [16, -3.5],
      [2, -11],
      [-15.5, -4],
      [-6, 4],
      [9, -13]
    ];
    this.pickupSpots = [
      [0, 1.8, 2.8],
      [-14.5, 0, 7.5],
      [15.5, 0, 6],
      [7.5, 0, -13.5]
    ];
  }
  // ---------------------------------------------------------------------------
  // V3 ARENA 4: CLOCKWORK THEATRE (發條劇場) - Protect Curtain Pump & 3 Stage Props
  // ---------------------------------------------------------------------------
  async buildClockworkTheatre() {
    const floorTex = this.createGridPatternTexture("#4E3D6E", "#67538C", "#FFD966", 9);
    const wallTex = this.createStripedWallTexture("#58447A", "#3D2E59", "#FFD966");
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(45, 45),
      new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.52, metalness: 0.06 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.group.add(floor);
    this.addPerimeterWalls(new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.55 }), 11.5);
    const spotL = new THREE.PointLight(16767334, 2.4, 28, 1.1);
    spotL.position.set(-9, 8.5, -9);
    this.group.add(spotL);
    const spotR = new THREE.PointLight(16748459, 2.4, 28, 1.1);
    spotR.position.set(9, 8.5, -9);
    this.group.add(spotR);
    const spotC = new THREE.PointLight(9429967, 2.2, 26, 1.1);
    spotC.position.set(0, 7.5, 4);
    this.group.add(spotC);
    const stageH = 1.4;
    const stageBodyMat = new THREE.MeshStandardMaterial({ color: 8150184, roughness: 0.42 });
    const stageTopMat = new THREE.MeshStandardMaterial({ color: 16245704, roughness: 0.48 });
    const rampMat = new THREE.MeshStandardMaterial({ color: 16748459, roughness: 0.4 });
    this.addStyledBlock(0, stageH / 2, -9.5, 30, stageH, 15, stageBodyMat, stageTopMat);
    this.addRamp(-7.5, 0.5, 4.6, 5.2, stageH, true, rampMat);
    this.addRamp(7.5, 0.5, 4.6, 5.2, stageH, true, rampMat);
    const curtainMat = new THREE.MeshStandardMaterial({ color: 16737367, roughness: 0.55 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 16767334, roughness: 0.3, metalness: 0.25 });
    for (const side of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        const fold = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.85, 8.5, 14), curtainMat);
        fold.position.set(side * (14.2 + i * 0.9), stageH + 4.25, -2.5 - i * 0.5);
        fold.castShadow = true;
        this.group.add(fold);
      }
    }
    const prosceniumBeam = new THREE.Mesh(new RoundedBoxGeometry(31.5, 1.1, 1.2, 1, 0.1), goldMat);
    prosceniumBeam.position.set(0, 9.6, -2.3);
    this.group.add(prosceniumBeam);
    this.addFoamPlayBlock(-6.2, 0.85, 9, 3.2, 1.7, 1.4, "#FFD966", "#D4A830", "#FFF6E8", 2);
    this.addFoamPlayBlock(6.2, 0.85, 9, 3.2, 1.7, 1.4, "#8DE0C8", "#5FBBA2", "#FFF6E8", 2);
    this.addJumpPad(-13.5, 0.05, 5.5, 1.45, 9.8, 16767334);
    this.addJumpPad(13.5, 0.05, 5.5, 1.45, 9.8, 16767334);
    this.curtainPumpPos = [0, stageH, -3.5];
    this.stagePropSpots = [
      [-10.5, stageH, -10.5],
      [0, stageH, -13.8],
      [10.5, stageH, -10.5]
    ];
    this.spawnSpots = [
      [-9.5, 3.5],
      [9.5, 3.5],
      [-13.5, -6],
      [13.5, -6],
      [-5, -11.5],
      [5, -11.5]
    ];
    this.pickupSpots = [
      [-11.5, 0, 11],
      [11.5, 0, 11],
      [-11.5, stageH, -4.5],
      [11.5, stageH, -4.5]
    ];
  }
  addOrbitPlatform(centerX, centerZ, orbitRadius, y, w, h, d, orbitSpeed, orbitPhase, color) {
    const startX = centerX + Math.cos(orbitPhase) * orbitRadius;
    const startZ = centerZ + Math.sin(orbitPhase) * orbitRadius;
    this.addMovingPlatform(startX, y, startZ, w, h, d, 0, 0, 0, 0, 0, color);
    const plat = this.movingPlatforms[this.movingPlatforms.length - 1];
    plat.orbitCenterX = centerX;
    plat.orbitCenterZ = centerZ;
    plat.orbitRadius = orbitRadius;
    plat.orbitSpeed = orbitSpeed;
    plat.orbitPhase = orbitPhase;
  }
  addMirrorBumper(cx, cy, cz, nx, nz, halfW, halfH, room, targetSwitchIdx) {
    const normal = new THREE.Vector3(nx, 0, nz).normalize();
    const right = new THREE.Vector3(normal.z, 0, -normal.x).normalize();
    const thickness = 0.45;
    const g = new THREE.Group();
    g.position.set(cx, cy, cz);
    g.rotation.y = Math.atan2(normal.x, normal.z);
    const frameMat = new THREE.MeshStandardMaterial({ color: 16767334, roughness: 0.32 });
    const back = new THREE.Mesh(new RoundedBoxGeometry(halfW * 2 + 0.32, halfH * 2 + 0.32, thickness, 1, 0.08), frameMat);
    back.castShadow = true;
    back.receiveShadow = true;
    g.add(back);
    const surfaceMat = new THREE.MeshStandardMaterial({
      color: 14679039,
      emissive: 5687230,
      emissiveIntensity: 0.42,
      roughness: 0.06,
      metalness: 0.72
    });
    const face = new THREE.Mesh(new THREE.BoxGeometry(halfW * 2, halfH * 2, 0.14), surfaceMat);
    face.position.z = thickness / 2 + 0.03;
    g.add(face);
    const leg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.38, Math.max(0.4, cy - halfH), 12),
      new THREE.MeshStandardMaterial({ color: 4543332, roughness: 0.45 })
    );
    leg.position.y = -(halfH + (cy - halfH) / 2);
    g.add(leg);
    this.group.add(g);
    this.mirrorBumpers.push({
      mesh: g,
      surfaceMat,
      pos: new THREE.Vector3(cx, cy, cz),
      normal,
      right,
      halfW,
      halfH,
      thickness,
      room,
      targetSwitchIdx,
      flashTimer: 0
    });
  }
  openGate() {
    if (this.gateOpen) return;
    this.gateOpen = true;
    if (this.gateCollider) {
      const idx = this.colliders.indexOf(this.gateCollider);
      if (idx >= 0) this.colliders.splice(idx, 1);
    }
  }
  resetGate() {
    if (!this.gateMesh || !this.gateCollider) return;
    this.gateOpen = false;
    this.gateAnimY = 0;
    this.gateMesh.position.y = 0;
    if (!this.colliders.includes(this.gateCollider)) {
      this.colliders.push(this.gateCollider);
    }
  }
  sampleTrainTrack(t, outPos, outYaw) {
    const pts = this.trainTrackWaypoints;
    if (pts.length < 2) {
      outPos.set(0, 0, 0);
      if (outYaw) outYaw.value = 0;
      return;
    }
    const clamped = THREE.MathUtils.clamp(t, 0, 1);
    const totalSegs = pts.length - 1;
    const scaled = clamped * totalSegs;
    const idx = Math.min(totalSegs - 1, Math.floor(scaled));
    const localT = scaled - idx;
    const a = pts[idx];
    const b = pts[idx + 1];
    outPos.lerpVectors(a, b, localT);
    if (outYaw) {
      outYaw.value = Math.atan2(b.x - a.x, b.z - a.z);
    }
  }
  collideMirrorBumper(pos, radius, preview = false) {
    for (const mb of this.mirrorBumpers) {
      const relX = pos.x - mb.pos.x;
      const relY = pos.y - mb.pos.y;
      const relZ = pos.z - mb.pos.z;
      const localZ = relX * mb.normal.x + relZ * mb.normal.z;
      const localX = relX * mb.right.x + relZ * mb.right.z;
      if (Math.abs(localZ) <= mb.thickness / 2 + radius + 0.14 && Math.abs(localX) <= mb.halfW + radius && Math.abs(relY) <= mb.halfH + radius) {
        const sign = localZ >= 0 ? 1 : -1;
        const push = mb.thickness / 2 + radius + 0.16 - Math.abs(localZ);
        if (push > 0) {
          pos.x += mb.normal.x * sign * push;
          pos.z += mb.normal.z * sign * push;
        }
        if (!preview) mb.flashTimer = 0.35;
        return mb;
      }
    }
    return null;
  }
  addPerimeterWalls(wallMat, h) {
    const wallSpan = this.halfSize * 2 + 1;
    const makeWall = (w, wh, x, y, z, ry) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, wh), wallMat);
      m.position.set(x, y, z);
      m.rotation.y = ry;
      m.receiveShadow = true;
      this.group.add(m);
    };
    makeWall(wallSpan, h, 0, h / 2, -this.halfSize, 0);
    makeWall(wallSpan, h, 0, h / 2, this.halfSize, Math.PI);
    makeWall(wallSpan, h, -this.halfSize, h / 2, 0, Math.PI / 2);
    makeWall(wallSpan, h, this.halfSize, h / 2, 0, -Math.PI / 2);
  }
  async placeCornerProp(loader, path, scale, halfFootprint, height, spots) {
    try {
      let tpl = this.cachedProps.get(path);
      if (!tpl) {
        const gltf = await loader.loadAsync(path);
        tpl = gltf.scene;
        this.cachedProps.set(path, tpl);
      }
      for (const [mx, mz, ry] of spots) {
        const clone = tpl.clone(true);
        clone.position.set(mx, 0, mz);
        clone.rotation.y = ry;
        clone.scale.setScalar(scale);
        clone.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            child.castShadow = true;
            child.receiveShadow = true;
          }
        });
        this.group.add(clone);
        this.animProps.push(clone);
        this.colliders.push({
          minX: mx - halfFootprint,
          maxX: mx + halfFootprint,
          minY: 0,
          maxY: height,
          minZ: mz - halfFootprint,
          maxZ: mz + halfFootprint
        });
      }
    } catch {
    }
  }
  addMovingPlatform(x, y, z, w, h, d, ampX, ampY, ampZ, speed, phase, color) {
    const platGroup = new THREE.Group();
    const body = new THREE.Mesh(
      new RoundedBoxGeometry(w, h, d, 1, 0.08),
      new THREE.MeshStandardMaterial({ color, roughness: 0.36, metalness: 0.06 })
    );
    body.castShadow = true;
    body.receiveShadow = true;
    platGroup.add(body);
    const trim = new THREE.Mesh(
      new RoundedBoxGeometry(w + 0.16, 0.1, d + 0.16, 1, 0.03),
      new THREE.MeshStandardMaterial({ color: 16774628, roughness: 0.4 })
    );
    trim.position.y = h / 2 - 0.04;
    platGroup.add(trim);
    platGroup.position.set(x, y, z);
    this.group.add(platGroup);
    this.movingPlatforms.push({
      mesh: platGroup,
      baseX: x,
      baseY: y,
      baseZ: z,
      w,
      h,
      d,
      ampX,
      ampY,
      ampZ,
      speed,
      phase,
      x,
      y,
      z,
      dx: 0,
      dy: 0,
      dz: 0
    });
  }
  addJumpPad(x, y, z, radius, boostY, color) {
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(radius, radius * 1.12, 0.14, 24),
      new THREE.MeshStandardMaterial({ color: 3819350, roughness: 0.5 })
    );
    base.position.set(x, y + 0.04, z);
    this.group.add(base);
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(radius * 0.72, 0.1, 10, 24),
      new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.9,
        roughness: 0.25
      })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.set(x, y + 0.16, z);
    this.group.add(ring);
    this.jumpPads.push({ x, y, z, radius, boostY, ring });
  }
  createGridPatternTexture(bgHex, lineHex, accentHex, repeat) {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext("2d");
    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = lineHex;
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, 250, 250);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(128, 0);
    ctx.lineTo(128, 256);
    ctx.moveTo(0, 128);
    ctx.lineTo(256, 128);
    ctx.stroke();
    ctx.fillStyle = accentHex;
    ctx.beginPath();
    ctx.arc(128, 128, 10, 0, Math.PI * 2);
    ctx.fill();
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeat, repeat);
    tex.anisotropy = 8;
    return tex;
  }
  createStripedWallTexture(bgHex, bandHex, accentHex) {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext("2d");
    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = bandHex;
    ctx.fillRect(0, 165, 256, 91);
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 152, 256, 14);
    for (let x = 16; x < 256; x += 32) {
      ctx.fillStyle = "rgba(255,255,255,0.22)";
      ctx.fillRect(x, 22, 12, 110);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(6, 1);
    return tex;
  }
  createArcadeCarpetTexture() {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#3B3466";
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = "rgba(143, 227, 207, 0.25)";
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 240, 240);
    const stars = [
      [48, 52, "#FF8FAB"],
      [196, 68, "#6EF7E8"],
      [112, 144, "#FFD966"],
      [56, 204, "#B596F5"],
      [204, 198, "#FF9472"]
    ];
    for (const [sx, sy, col] of stars) {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(sx, sy, 6, 0, Math.PI * 2);
      ctx.fill();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(8, 8);
    tex.anisotropy = 8;
    return tex;
  }
  createNeonWallTexture() {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#4A437A";
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = "#6EF7E8";
    ctx.fillRect(0, 180, 256, 8);
    ctx.fillStyle = "#FF8FAB";
    ctx.fillRect(0, 86, 256, 8);
    ctx.fillStyle = "#FFD966";
    ctx.fillRect(118, 24, 20, 44);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(6, 1);
    return tex;
  }
  createMoonFloorTexture() {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#E6E4FA";
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = "#C7C1EE";
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, 248, 248);
    const craters = [
      [68, 72, 26],
      [182, 112, 18],
      [104, 192, 22]
    ];
    for (const [cx, cy, r] of craters) {
      ctx.fillStyle = "#D5D0F5";
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(8, 8);
    tex.anisotropy = 8;
    return tex;
  }
  createMoonWallTexture() {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#CFE2FA";
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = "#B2CEF4";
    ctx.fillRect(0, 178, 256, 78);
    ctx.fillStyle = "#8FE3CF";
    ctx.fillRect(0, 170, 256, 10);
    ctx.fillStyle = "#FFF7EB";
    ctx.beginPath();
    ctx.arc(128, 92, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#7CC6FE";
    ctx.lineWidth = 5;
    ctx.stroke();
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(5, 1);
    return tex;
  }
  createFoamDiffuseTexture(baseHex, seamHex, pipingHex) {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext("2d");
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, baseHex);
    grad.addColorStop(0.85, baseHex);
    grad.addColorStop(1, seamHex);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
    let seed = 9187;
    const rand = () => {
      seed = seed * 16807 % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 900; i++) {
      const x = rand() * 256;
      const y = rand() * 256;
      ctx.fillStyle = rand() > 0.5 ? "rgba(255,255,255,0.10)" : "rgba(45,56,71,0.07)";
      ctx.fillRect(x, y, 2, 2);
    }
    ctx.strokeStyle = seamHex;
    ctx.lineWidth = 6;
    ctx.strokeRect(14, 14, 228, 228);
    ctx.strokeStyle = pipingHex;
    ctx.lineWidth = 2.5;
    ctx.setLineDash([10, 8]);
    ctx.strokeRect(22, 22, 212, 212);
    ctx.setLineDash([]);
    ctx.strokeStyle = "rgba(255,255,255,0.28)";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(128, 128, 36, 0, Math.PI * 2);
    ctx.stroke();
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }
  createWorkbenchTopTexture() {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 128;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#F7E7CE";
    ctx.fillRect(0, 0, 256, 128);
    for (let y = 0; y < 128; y += 16) {
      ctx.fillStyle = y % 32 === 0 ? "rgba(214, 178, 134, 0.16)" : "rgba(255, 250, 240, 0.20)";
      ctx.fillRect(0, y, 256, 16);
      ctx.fillStyle = "rgba(176, 138, 96, 0.22)";
      ctx.fillRect(0, y, 256, 1);
    }
    ctx.strokeStyle = "#E0C097";
    ctx.lineWidth = 6;
    ctx.strokeRect(4, 4, 248, 120);
    for (let gx = 24; gx <= 232; gx += 23) {
      for (let gy = 24; gy <= 104; gy += 26) {
        ctx.fillStyle = "#B8956D";
        ctx.beginPath();
        ctx.arc(gx, gy, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#6E553D";
        ctx.beginPath();
        ctx.arc(gx, gy + 0.8, 2.7, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }
  createWorkbenchFrontTexture(baseHex, darkHex) {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 128;
    const ctx = c.getContext("2d");
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 256, 128);
    const drawDrawer = (x, y, w, h) => {
      ctx.fillStyle = "rgba(255, 247, 235, 0.22)";
      ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = darkHex;
      ctx.lineWidth = 3;
      ctx.strokeRect(x, y, w, h);
      ctx.fillStyle = "#455364";
      ctx.beginPath();
      ctx.arc(x + w / 2, y + h * 0.44, 11, 0, Math.PI, false);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#FFF7EB";
      ctx.lineWidth = 2;
      ctx.stroke();
    };
    drawDrawer(14, 15, 107, 75);
    drawDrawer(135, 15, 107, 75);
    ctx.fillStyle = "#FFF5E4";
    ctx.fillRect(0, 102, 256, 26);
    ctx.fillStyle = darkHex;
    for (let sx = -10; sx < 270; sx += 22) {
      ctx.beginPath();
      ctx.moveTo(sx, 102);
      ctx.lineTo(sx + 10, 102);
      ctx.lineTo(sx + 3, 128);
      ctx.lineTo(sx - 7, 128);
      ctx.closePath();
      ctx.fill();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }
  addFoamPlayBlock(cx, cy, cz, w, h, d, baseHex, seamHex, pipingHex, tiers) {
    const diffuseTex = this.createFoamDiffuseTexture(baseHex, seamHex, pipingHex);
    const foamMat = new THREE.MeshStandardMaterial({ map: diffuseTex, roughness: 0.62, metalness: 0.02 });
    const seamMat = new THREE.MeshStandardMaterial({ color: seamHex, roughness: 0.58 });
    const pipingMat = new THREE.MeshStandardMaterial({ color: pipingHex, roughness: 0.45 });
    const baseY = cy - h / 2;
    const seamGap = 0.04;
    const tierH = (h - seamGap * (tiers - 1)) / tiers;
    const bevel = Math.min(0.12, tierH * 0.22, Math.min(w, d) * 0.12);
    const cushionGeo = new RoundedBoxGeometry(w, tierH, d, 1, bevel);
    for (let t = 0; t < tiers; t++) {
      const ty = baseY + tierH * 0.5 + t * (tierH + seamGap);
      const cushion = new THREE.Mesh(cushionGeo, foamMat);
      cushion.position.set(cx, ty, cz);
      cushion.castShadow = true;
      cushion.receiveShadow = true;
      this.group.add(cushion);
      if (t < tiers - 1) {
        const seam = new THREE.Mesh(new THREE.BoxGeometry(w - 0.14, seamGap + 0.05, d - 0.14), seamMat);
        seam.position.set(cx, ty + tierH * 0.5 + seamGap * 0.5, cz);
        this.group.add(seam);
      }
    }
    const collar = new THREE.Mesh(new THREE.BoxGeometry(w + 0.05, 0.07, d + 0.05), pipingMat);
    collar.position.set(cx, cy + h / 2 - 0.11, cz);
    collar.receiveShadow = true;
    this.group.add(collar);
    const alongX = w >= d;
    const span = alongX ? w : d;
    const padCount = Math.max(2, Math.floor(span / 1.15));
    const padGeo = new RoundedBoxGeometry(0.56, 0.09, 0.56, 1, 0.03);
    for (let i = 0; i < padCount; i++) {
      const offset = -((padCount - 1) * 0.92) / 2 + i * 0.92;
      const pad = new THREE.Mesh(padGeo, pipingMat);
      pad.position.set(
        cx + (alongX ? offset : 0),
        cy + h / 2 + 0.03,
        cz + (alongX ? 0 : offset)
      );
      pad.receiveShadow = true;
      this.group.add(pad);
    }
    this.colliders.push({
      minX: cx - w / 2,
      maxX: cx + w / 2,
      minY: cy - h / 2,
      maxY: cy + h / 2,
      minZ: cz - d / 2,
      maxZ: cz + d / 2
    });
  }
  addToyWorkbench(cx, cy, cz, w, h, d, cabinetHex, darkHex, woodTopMat, trimMat, footMat, pegMats) {
    const frontTex = this.createWorkbenchFrontTexture(cabinetHex, darkHex);
    const cabMat = new THREE.MeshStandardMaterial({ map: frontTex, roughness: 0.42, metalness: 0.03 });
    const sideMat = new THREE.MeshStandardMaterial({ color: cabinetHex, roughness: 0.42, metalness: 0.03 });
    const legMat = new THREE.MeshStandardMaterial({ color: darkHex, roughness: 0.46 });
    const baseY = cy - h / 2;
    const topThick = Math.min(0.24, h * 0.16);
    const legClearance = Math.min(0.26, h * 0.16);
    const bodyH = h - topThick - legClearance;
    const topGeo = new RoundedBoxGeometry(w + 0.08, topThick, d + 0.08, 1, 0.05);
    const topMesh = new THREE.Mesh(topGeo, woodTopMat);
    topMesh.position.set(cx, cy + h / 2 - topThick / 2, cz);
    topMesh.castShadow = true;
    topMesh.receiveShadow = true;
    this.group.add(topMesh);
    const alongX = w >= d;
    const bodyW = w - 0.16;
    const bodyD = d - 0.16;
    const bodyMats = alongX ? [sideMat, sideMat, sideMat, sideMat, cabMat, cabMat] : [cabMat, cabMat, sideMat, sideMat, sideMat, sideMat];
    const cabinet = new THREE.Mesh(new THREE.BoxGeometry(bodyW, bodyH, bodyD), bodyMats);
    cabinet.position.set(cx, baseY + legClearance + bodyH / 2, cz);
    cabinet.castShadow = true;
    cabinet.receiveShadow = true;
    this.group.add(cabinet);
    const legSize = 0.24;
    const legH = h - topThick;
    const lxOff = w / 2 - legSize / 2 - 0.02;
    const lzOff = d / 2 - legSize / 2 - 0.02;
    const legGeo = new THREE.BoxGeometry(legSize, legH, legSize);
    const footGeo = new THREE.CylinderGeometry(0.13, 0.15, 0.08, 8);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const leg = new THREE.Mesh(legGeo, legMat);
        leg.position.set(cx + sx * lxOff, baseY + legH / 2, cz + sz * lzOff);
        leg.receiveShadow = true;
        this.group.add(leg);
        const foot = new THREE.Mesh(footGeo, footMat);
        foot.position.set(cx + sx * lxOff, baseY + 0.04, cz + sz * lzOff);
        this.group.add(foot);
      }
    }
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(w - 0.28, 0.1, d - 0.28), trimMat);
    shelf.position.set(cx, baseY + legClearance * 0.65, cz);
    shelf.receiveShadow = true;
    this.group.add(shelf);
    const topY = cy + h / 2;
    const pegGeo = new THREE.CylinderGeometry(0.08, 0.09, 0.11, 8);
    const span = alongX ? w : d;
    const pegCount = Math.min(3, Math.max(2, Math.floor(span / 1.2)));
    for (let i = 0; i < pegCount; i++) {
      const off = -((pegCount - 1) * 0.85) / 2 + i * 0.85;
      const mat = pegMats[i % pegMats.length];
      const peg = new THREE.Mesh(pegGeo, mat);
      peg.position.set(
        cx + (alongX ? off : 0.18 * (i % 2 === 0 ? 1 : -1)),
        topY + 0.055,
        cz + (alongX ? 0.18 * (i % 2 === 0 ? 1 : -1) : off)
      );
      this.group.add(peg);
    }
    this.colliders.push({
      minX: cx - w / 2,
      maxX: cx + w / 2,
      minY: cy - h / 2,
      maxY: cy + h / 2,
      minZ: cz - d / 2,
      maxZ: cz + d / 2
    });
  }
  addStyledBlock(cx, cy, cz, w, h, d, bodyMat, capMat) {
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h - 0.14, d), bodyMat);
    body.position.set(cx, cy - 0.07, cz);
    body.castShadow = true;
    body.receiveShadow = true;
    this.group.add(body);
    const cap = new THREE.Mesh(new RoundedBoxGeometry(w + 0.14, 0.18, d + 0.14, 1, 0.05), capMat);
    cap.position.set(cx, cy + h / 2 - 0.08, cz);
    cap.castShadow = true;
    cap.receiveShadow = true;
    this.group.add(cap);
    this.colliders.push({
      minX: cx - w / 2,
      maxX: cx + w / 2,
      minY: cy - h / 2,
      maxY: cy + h / 2,
      minZ: cz - d / 2,
      maxZ: cz + d / 2
    });
  }
  addRamp(cx, cz, w, lenZ, height, highAtMinZ, mat) {
    const hw = w / 2;
    const hl = lenZ / 2;
    const shape = new THREE.Shape();
    if (highAtMinZ) {
      shape.moveTo(-hl, 0);
      shape.lineTo(hl, 0);
      shape.lineTo(-hl, height);
      shape.closePath();
    } else {
      shape.moveTo(-hl, 0);
      shape.lineTo(hl, 0);
      shape.lineTo(hl, height);
      shape.closePath();
    }
    const geo = new THREE.ExtrudeGeometry(shape, { depth: w, bevelEnabled: false });
    geo.translate(0, 0, -hw);
    geo.rotateY(-Math.PI / 2);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(cx, 0, cz);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.group.add(mesh);
    this.ramps.push({
      minX: cx - hw,
      maxX: cx + hw,
      minZ: cz - hl,
      maxZ: cz + hl,
      yAtMinZ: highAtMinZ ? height : 0,
      yAtMaxZ: highAtMinZ ? 0 : height
    });
  }
  addConveyor(cx, cz, w, d, vx, vz, baseTex) {
    const tex = baseTex.clone();
    tex.needsUpdate = true;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    const isAlongZ = Math.abs(vz) >= Math.abs(vx);
    const length = isAlongZ ? d : w;
    tex.repeat.set(1, Math.max(1, length / 2.6));
    const beltMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.42, metalness: 0.05 });
    const beltGeo = new THREE.PlaneGeometry(isAlongZ ? w : d, length);
    const belt = new THREE.Mesh(beltGeo, beltMat);
    belt.rotation.x = -Math.PI / 2;
    if (!isAlongZ) {
      belt.rotation.z = vx > 0 ? -Math.PI / 2 : Math.PI / 2;
    } else if (vz > 0) {
      belt.rotation.z = Math.PI;
    }
    belt.position.set(cx, 0.06, cz);
    belt.receiveShadow = true;
    this.group.add(belt);
    const railMat = new THREE.MeshStandardMaterial({ color: 16767334, roughness: 0.38 });
    if (isAlongZ) {
      for (const s of [-1, 1]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, d), railMat);
        rail.position.set(cx + s * (w / 2 + 0.08), 0.08, cz);
        this.group.add(rail);
      }
    } else {
      for (const s of [-1, 1]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(w, 0.16, 0.18), railMat);
        rail.position.set(cx, 0.08, cz + s * (d / 2 + 0.08));
        this.group.add(rail);
      }
    }
    this.conveyors.push({
      minX: cx - w / 2,
      maxX: cx + w / 2,
      minZ: cz - d / 2,
      maxZ: cz + d / 2,
      y: 0.06,
      vx,
      vz,
      tex
    });
  }
  update(dt, elapsed) {
    for (const c of this.conveyors) {
      const speed = Math.hypot(c.vx, c.vz);
      c.tex.offset.y -= speed * 0.36 * dt;
    }
    for (const p of this.movingPlatforms) {
      const prevX = p.x;
      const prevY = p.y;
      const prevZ = p.z;
      if (p.orbitRadius && p.orbitSpeed !== void 0 && p.orbitCenterX !== void 0 && p.orbitCenterZ !== void 0) {
        const ang = elapsed * p.orbitSpeed + (p.orbitPhase ?? 0);
        p.x = p.orbitCenterX + Math.cos(ang) * p.orbitRadius;
        p.z = p.orbitCenterZ + Math.sin(ang) * p.orbitRadius;
        p.y = p.baseY + Math.sin(elapsed * 1.3 + (p.orbitPhase ?? 0)) * 0.18;
      } else {
        const s = Math.sin(elapsed * p.speed + p.phase);
        p.x = p.baseX + s * p.ampX;
        p.y = p.baseY + s * p.ampY;
        p.z = p.baseZ + s * p.ampZ;
      }
      p.dx = p.x - prevX;
      p.dy = p.y - prevY;
      p.dz = p.z - prevZ;
      p.mesh.position.set(p.x, p.y, p.z);
    }
    for (const mb of this.mirrorBumpers) {
      if (mb.flashTimer > 0) {
        mb.flashTimer = Math.max(0, mb.flashTimer - dt);
        mb.surfaceMat.emissiveIntensity = 0.42 + mb.flashTimer / 0.35 * 1.9;
      } else {
        mb.surfaceMat.emissiveIntensity = 0.42 + Math.sin(elapsed * 3 + mb.pos.x) * 0.12;
      }
    }
    if (this.gateMesh) {
      const targetY = this.gateOpen ? 5.6 : 0;
      this.gateAnimY = THREE.MathUtils.lerp(this.gateAnimY, targetY, Math.min(1, dt * 4.5));
      this.gateMesh.position.y = this.gateAnimY;
    }
    for (const jp of this.jumpPads) {
      jp.ring.position.y = jp.y + 0.18 + Math.sin(elapsed * 4.5 + jp.x) * 0.07;
      jp.ring.scale.setScalar(1 + Math.sin(elapsed * 4.5 + jp.z) * 0.06);
    }
    if (this.currentArenaId === "moon_lab") {
      for (let i = 0; i < Math.min(2, this.animProps.length); i++) {
        this.animProps[i].rotation.z += dt * (i === 0 ? 0.35 : -0.45);
      }
    } else if (this.currentArenaId === "workshop") {
      for (let i = 0; i < this.animProps.length; i++) {
        this.animProps[i].scale.y = 1.2 + Math.sin(elapsed * 2.2 + i) * 0.02;
      }
    } else if (this.currentArenaId === "spinning_tower") {
      for (const prop of this.animProps) {
        prop.rotation.y += dt * 0.7;
      }
    }
  }
  getFloorHeightAt(x, z, currentFeetY) {
    let bestY = 0;
    for (const r of this.ramps) {
      if (x >= r.minX - 0.35 && x <= r.maxX + 0.35 && z >= r.minZ - 0.2 && z <= r.maxZ + 0.2) {
        const t = THREE.MathUtils.clamp((z - r.minZ) / (r.maxZ - r.minZ), 0, 1);
        const h = THREE.MathUtils.lerp(r.yAtMinZ, r.yAtMaxZ, t);
        if (h <= currentFeetY + 0.85 && h > bestY) {
          bestY = h;
        }
      }
    }
    for (const b of this.colliders) {
      if (x >= b.minX - 0.35 && x <= b.maxX + 0.35 && z >= b.minZ - 0.35 && z <= b.maxZ + 0.35) {
        if (b.maxY <= currentFeetY + 0.72 && b.maxY > bestY) {
          bestY = b.maxY;
        }
      }
    }
    for (const p of this.movingPlatforms) {
      const topY = p.y + p.h / 2;
      if (x >= p.x - p.w / 2 - 0.35 && x <= p.x + p.w / 2 + 0.35 && z >= p.z - p.d / 2 - 0.35 && z <= p.z + p.d / 2 + 0.35) {
        if (topY <= currentFeetY + 0.85 && topY > bestY) {
          bestY = topY;
        }
      }
    }
    return bestY;
  }
  getStandingPlatformDelta(x, feetY, z, out) {
    out.set(0, 0, 0);
    for (const p of this.movingPlatforms) {
      const topY = p.y + p.h / 2;
      if (Math.abs(feetY - topY) < 0.35 && x >= p.x - p.w / 2 - 0.35 && x <= p.x + p.w / 2 + 0.35 && z >= p.z - p.d / 2 - 0.35 && z <= p.z + p.d / 2 + 0.35) {
        out.set(p.dx, p.dy, p.dz);
        return;
      }
    }
  }
  getJumpPadBoostAt(x, feetY, z) {
    for (const jp of this.jumpPads) {
      if (Math.abs(feetY - jp.y) < 0.55) {
        const d = Math.hypot(x - jp.x, z - jp.z);
        if (d <= jp.radius) return jp.boostY;
      }
    }
    return 0;
  }
  getConveyorVelocityAt(x, feetY, z, out) {
    out.set(0, 0, 0);
    if (feetY > 0.35) return out;
    for (const c of this.conveyors) {
      if (x >= c.minX && x <= c.maxX && z >= c.minZ && z <= c.maxZ) {
        out.set(c.vx, 0, c.vz);
        return out;
      }
    }
    return out;
  }
  resolveHorizontalCollision(pos, radius, feetY, height) {
    const limit = this.halfSize - radius;
    pos.x = THREE.MathUtils.clamp(pos.x, -limit, limit);
    pos.z = THREE.MathUtils.clamp(pos.z, -limit, limit);
    for (const b of this.colliders) {
      if (feetY >= b.maxY - 0.55 || feetY + height <= b.minY) continue;
      const closestX = THREE.MathUtils.clamp(pos.x, b.minX, b.maxX);
      const closestZ = THREE.MathUtils.clamp(pos.z, b.minZ, b.maxZ);
      const dx = pos.x - closestX;
      const dz = pos.z - closestZ;
      const distSq = dx * dx + dz * dz;
      if (distSq < radius * radius) {
        if (distSq > 1e-6) {
          const dist = Math.sqrt(distSq);
          const push = radius - dist;
          pos.x += dx / dist * push;
          pos.z += dz / dist * push;
        } else {
          const penL = Math.abs(pos.x - b.minX);
          const penR = Math.abs(b.maxX - pos.x);
          const penF = Math.abs(pos.z - b.minZ);
          const penB = Math.abs(b.maxZ - pos.z);
          const m = Math.min(penL, penR, penF, penB);
          if (m === penL) pos.x = b.minX - radius;
          else if (m === penR) pos.x = b.maxX + radius;
          else if (m === penF) pos.z = b.minZ - radius;
          else pos.z = b.maxZ + radius;
        }
      }
    }
  }
  collideSphere(pos, radius) {
    if (pos.y <= radius) {
      pos.y = radius;
      return new THREE.Vector3(0, 1, 0);
    }
    const lim = this.halfSize - radius;
    if (pos.x <= -lim) {
      pos.x = -lim;
      return new THREE.Vector3(1, 0, 0);
    }
    if (pos.x >= lim) {
      pos.x = lim;
      return new THREE.Vector3(-1, 0, 0);
    }
    if (pos.z <= -lim) {
      pos.z = -lim;
      return new THREE.Vector3(0, 0, 1);
    }
    if (pos.z >= lim) {
      pos.z = lim;
      return new THREE.Vector3(0, 0, -1);
    }
    for (const b of this.colliders) {
      const cx = THREE.MathUtils.clamp(pos.x, b.minX, b.maxX);
      const cy = THREE.MathUtils.clamp(pos.y, b.minY, b.maxY);
      const cz = THREE.MathUtils.clamp(pos.z, b.minZ, b.maxZ);
      const dx = pos.x - cx;
      const dy = pos.y - cy;
      const dz = pos.z - cz;
      const d2 = dx * dx + dy * dy + dz * dz;
      if (d2 < radius * radius) {
        if (d2 > 1e-6) {
          const d = Math.sqrt(d2);
          const n = new THREE.Vector3(dx / d, dy / d, dz / d);
          pos.addScaledVector(n, radius - d + 0.01);
          return n;
        }
        return new THREE.Vector3(0, 1, 0);
      }
    }
    return null;
  }
};

// src/entities.ts
import * as THREE2 from "three";
function makeSoftShadowTexture() {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext("2d");
  const grad = ctx.createRadialGradient(32, 32, 4, 32, 32, 30);
  grad.addColorStop(0, "rgba(32, 42, 54, 0.42)");
  grad.addColorStop(0.6, "rgba(32, 42, 54, 0.18)");
  grad.addColorStop(1, "rgba(32, 42, 54, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE2.CanvasTexture(c);
  tex.colorSpace = THREE2.SRGBColorSpace;
  return tex;
}
function makeFaceTexture(mood) {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 64;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#253140";
  ctx.fillRect(0, 0, 128, 64);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  if (mood === "normal") {
    ctx.fillStyle = "#7CFFE6";
    ctx.beginPath();
    ctx.arc(38, 28, 10, 0, Math.PI * 2);
    ctx.arc(90, 28, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(35, 25, 3, 0, Math.PI * 2);
    ctx.arc(87, 25, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#7CFFE6";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(64, 40, 12, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  } else if (mood === "windup") {
    ctx.fillStyle = "#FFD166";
    ctx.beginPath();
    ctx.arc(38, 30, 11, 0, Math.PI * 2);
    ctx.arc(90, 30, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#FF6457";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(22, 14);
    ctx.lineTo(50, 22);
    ctx.moveTo(106, 14);
    ctx.lineTo(78, 22);
    ctx.stroke();
    ctx.strokeStyle = "#FFD166";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(48, 50);
    ctx.lineTo(64, 44);
    ctx.lineTo(80, 50);
    ctx.stroke();
  } else if (mood === "trapped") {
    ctx.strokeStyle = "#FF9EF5";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(38, 28, 11, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(90, 28, 11, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#FF9EF5";
    ctx.beginPath();
    ctx.arc(64, 48, 7, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.strokeStyle = "#FF8FAB";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(26, 20);
    ctx.lineTo(48, 30);
    ctx.lineTo(26, 40);
    ctx.moveTo(102, 20);
    ctx.lineTo(80, 30);
    ctx.lineTo(102, 40);
    ctx.stroke();
  }
  const tex = new THREE2.CanvasTexture(c);
  tex.colorSpace = THREE2.SRGBColorSpace;
  return tex;
}
var EntityManager = class {
  templates = /* @__PURE__ */ new Map();
  faceTextures;
  enemies = [];
  ducks = [];
  pickups = [];
  puddles = [];
  projectiles = [];
  shockwaves = [];
  rescueCapsules = [];
  ricochetSwitches = [];
  stageProps = [];
  toyTrain = null;
  particles = [];
  defenseCoreRoot = null;
  defenseCorePos = new THREE2.Vector3(0, 0, 0);
  defenseCoreHp = 100;
  defenseCoreMaxHp = 100;
  nextId = 1;
  scene;
  bubbleGeo = new THREE2.SphereGeometry(1, 18, 14);
  particleGeo = new THREE2.SphereGeometry(0.14, 8, 6);
  shadowGeo = new THREE2.PlaneGeometry(1, 1);
  shadowTex;
  constructor(scene) {
    this.scene = scene;
    this.shadowTex = makeSoftShadowTexture();
    this.faceTextures = {
      normal: makeFaceTexture("normal"),
      windup: makeFaceTexture("windup"),
      trapped: makeFaceTexture("trapped"),
      hurt: makeFaceTexture("hurt")
    };
  }
  async loadModels(loader) {
    const names = [
      "blaster_fast",
      "blaster_bounce",
      "blaster_foam",
      "enemy_spinner",
      "enemy_heavy",
      "enemy_hopper",
      "enemy_repairer",
      "enemy_foam_roller",
      "enemy_split_bot",
      "enemy_split_mini",
      "enemy_vacuum_bot",
      "enemy_shield_giver",
      "enemy_windup_splitter",
      "enemy_micro_toy",
      "boss_jackbox",
      "boss_foundry",
      "defense_core",
      "target_duck",
      "pickup_ammo",
      "pickup_speed",
      "pickup_shield",
      "pickup_heal",
      "prop_trapped_capsule",
      "prop_toy_train",
      "prop_stage_gear"
    ];
    await Promise.all(
      names.map(async (name) => {
        const gltf = await loader.loadAsync(`assets/models/${name}.glb`);
        gltf.scene.traverse((child) => {
          if (child instanceof THREE2.Mesh) {
            child.castShadow = true;
            child.receiveShadow = true;
          }
        });
        this.templates.set(name, gltf.scene);
      })
    );
  }
  createContactShadow(scale) {
    const mat = new THREE2.MeshBasicMaterial({
      map: this.shadowTex,
      transparent: true,
      opacity: 0.85,
      depthWrite: false
    });
    const m = new THREE2.Mesh(this.shadowGeo, mat);
    m.rotation.x = -Math.PI / 2;
    m.scale.setScalar(scale);
    m.position.y = 0.03;
    this.scene.add(m);
    return m;
  }
  clearAll() {
    for (const e of this.enemies) {
      this.scene.remove(e.root);
      this.scene.remove(e.contactShadow);
      if (e.healBeam) this.scene.remove(e.healBeam);
      if (e.healRing) this.scene.remove(e.healRing);
      if (e.warnRing) this.scene.remove(e.warnRing);
      if (e.shieldPulseRing) this.scene.remove(e.shieldPulseRing);
    }
    this.enemies.length = 0;
    for (const d of this.ducks) {
      this.scene.remove(d.root);
      this.scene.remove(d.shadow);
    }
    this.ducks.length = 0;
    for (const c of this.rescueCapsules) {
      this.scene.remove(c.root);
      this.scene.remove(c.shadow);
    }
    this.rescueCapsules.length = 0;
    for (const sw of this.ricochetSwitches) {
      this.scene.remove(sw.root);
    }
    this.ricochetSwitches.length = 0;
    for (const sp of this.stageProps) {
      this.scene.remove(sp.root);
      this.scene.remove(sp.shadow);
    }
    this.stageProps.length = 0;
    this.hideToyTrain();
    for (const pk of this.pickups) {
      this.scene.remove(pk.root);
      this.scene.remove(pk.shadow);
    }
    this.pickups.length = 0;
    for (const pd of this.puddles) this.scene.remove(pd.mesh);
    this.puddles.length = 0;
    for (const p of this.projectiles) this.scene.remove(p.mesh);
    this.projectiles.length = 0;
    for (const s of this.shockwaves) this.scene.remove(s.mesh);
    this.shockwaves.length = 0;
    for (const pt of this.particles) this.scene.remove(pt.mesh);
    this.particles.length = 0;
    this.hideDefenseCore();
  }
  showDefenseCore(x = 0, y = 0, z = 0) {
    this.hideDefenseCore();
    const tpl = this.templates.get("defense_core");
    const g = new THREE2.Group();
    if (tpl) {
      g.add(tpl.clone(true));
    }
    g.position.set(x, y, z);
    g.scale.setScalar(1.15);
    this.scene.add(g);
    this.defenseCoreRoot = g;
    this.defenseCorePos.set(x, y, z);
    this.defenseCoreMaxHp = 100;
    this.defenseCoreHp = 100;
  }
  hideDefenseCore() {
    if (this.defenseCoreRoot) {
      this.scene.remove(this.defenseCoreRoot);
      this.defenseCoreRoot = null;
    }
  }
  spawnRescueCapsule(x, y, z, platformIdx = -1) {
    const tpl = this.templates.get("prop_trapped_capsule");
    const root = new THREE2.Group();
    if (tpl) {
      root.add(tpl.clone(true));
    }
    const ring = new THREE2.Mesh(
      new THREE2.RingGeometry(0.75, 1.05, 28),
      new THREE2.MeshBasicMaterial({ color: 16767334, transparent: true, opacity: 0.85, side: THREE2.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.08;
    root.add(ring);
    root.position.set(x, y, z);
    this.scene.add(root);
    const shadow = this.createContactShadow(1.5);
    shadow.position.set(x, y + 0.03, z);
    const cap = {
      id: this.nextId++,
      root,
      shadow,
      ring,
      pos: new THREE2.Vector3(x, y, z),
      platformIdx,
      hp: 36,
      maxHp: 36,
      freed: false,
      freedAnim: 0
    };
    this.rescueCapsules.push(cap);
    return cap;
  }
  spawnRicochetSwitch(x, y, z, room) {
    const root = new THREE2.Group();
    root.position.set(x, y, z);
    const post = new THREE2.Mesh(
      new THREE2.CylinderGeometry(0.28, 0.38, y, 14),
      new THREE2.MeshStandardMaterial({ color: 4543332, roughness: 0.45 })
    );
    post.position.y = -y / 2;
    root.add(post);
    const orbMat = new THREE2.MeshStandardMaterial({
      color: 16767334,
      emissive: 16749682,
      emissiveIntensity: 1.35,
      roughness: 0.18
    });
    const orbMesh = new THREE2.Mesh(new THREE2.OctahedronGeometry(0.68, 0), orbMat);
    root.add(orbMesh);
    const ringMesh = new THREE2.Mesh(
      new THREE2.TorusGeometry(0.95, 0.1, 10, 24),
      new THREE2.MeshStandardMaterial({ color: 8177406, emissive: 5687230, emissiveIntensity: 0.9 })
    );
    root.add(ringMesh);
    this.scene.add(root);
    const sw = {
      id: this.nextId++,
      room,
      root,
      orbMesh,
      ringMesh,
      pos: new THREE2.Vector3(x, y, z),
      activated: false
    };
    this.ricochetSwitches.push(sw);
    return sw;
  }
  spawnToyTrain(pos, yaw) {
    this.hideToyTrain();
    const tpl = this.templates.get("prop_toy_train");
    const root = new THREE2.Group();
    if (tpl) {
      root.add(tpl.clone(true));
    }
    root.scale.setScalar(1.22);
    root.position.copy(pos);
    root.rotation.y = yaw;
    this.scene.add(root);
    const shadow = this.createContactShadow(3.2);
    shadow.position.set(pos.x, 0.04, pos.z);
    const pumpOrb = root.getObjectByName("pump_orb") ?? null;
    this.toyTrain = {
      root,
      shadow,
      pumpOrb,
      pos: pos.clone(),
      yaw,
      progress: 0,
      checkpoint: 0,
      hp: 100,
      maxHp: 100
    };
    return this.toyTrain;
  }
  hideToyTrain() {
    if (this.toyTrain) {
      this.scene.remove(this.toyTrain.root);
      this.scene.remove(this.toyTrain.shadow);
      this.toyTrain = null;
    }
  }
  spawnStageProp(x, y, z) {
    const tpl = this.templates.get("prop_stage_gear");
    const root = new THREE2.Group();
    let gearObj = null;
    let orbMesh = null;
    if (tpl) {
      const m = tpl.clone(true);
      gearObj = m.getObjectByName("prop_gear") ?? null;
      const orb = m.getObjectByName("stage_orb");
      if (orb instanceof THREE2.Mesh) {
        orb.material = orb.material.clone();
        orbMesh = orb;
      }
      root.add(m);
    }
    const ringMesh = new THREE2.Mesh(
      new THREE2.RingGeometry(0.95, 1.25, 28),
      new THREE2.MeshBasicMaterial({ color: 16767334, transparent: true, opacity: 0.78, side: THREE2.DoubleSide })
    );
    ringMesh.rotation.x = -Math.PI / 2;
    ringMesh.position.y = 0.07;
    root.add(ringMesh);
    root.position.set(x, y, z);
    this.scene.add(root);
    const shadow = this.createContactShadow(2);
    shadow.position.set(x, y + 0.03, z);
    const sp = {
      id: this.nextId++,
      root,
      shadow,
      gearObj,
      orbMesh,
      ringMesh,
      pos: new THREE2.Vector3(x, y, z),
      hp: 85,
      maxHp: 85,
      disabled: false
    };
    this.stageProps.push(sp);
    return sp;
  }
  spawnEnemy(kind, x, z, y = 0) {
    const modelName = kind === "boss" ? "boss_jackbox" : kind === "foundry_boss" ? "boss_foundry" : `enemy_${kind}`;
    const tpl = this.templates.get(modelName);
    const root = new THREE2.Group();
    const model = tpl ? tpl.clone(true) : new THREE2.Group();
    const cfg = {
      spinner: { hp: 58, radius: 0.72, height: 1.75, facePos: [0, 1.48, 0.27], faceSize: [0.42, 0.22], bubbleR: 1.15, shadowS: 1.65 },
      heavy: { hp: 115, radius: 1, height: 1.8, facePos: [0, 1.46, 0.31], faceSize: [0.48, 0.25], bubbleR: 1.45, shadowS: 2.35 },
      hopper: { hp: 66, radius: 0.76, height: 1.5, facePos: [0, 1.02, 0.5], faceSize: [0.48, 0.22], bubbleR: 1.18, shadowS: 1.75 },
      repairer: { hp: 44, radius: 0.58, height: 1.25, facePos: [0, 0.68, 0.36], faceSize: [0.34, 0.16], bubbleR: 0.92, shadowS: 1.25 },
      foam_roller: { hp: 92, radius: 0.95, height: 1.5, facePos: [0, 1.12, 0.2], faceSize: [0.46, 0.22], bubbleR: 1.4, shadowS: 2.3 },
      split_bot: { hp: 78, radius: 0.78, height: 1.75, facePos: [0, 1.18, 0.56], faceSize: [0.46, 0.22], bubbleR: 1.22, shadowS: 1.85 },
      split_mini: { hp: 28, radius: 0.45, height: 0.85, facePos: [0, 0.46, 0.36], faceSize: [0.32, 0.16], bubbleR: 0.72, shadowS: 1 },
      vacuum_bot: { hp: 82, radius: 0.84, height: 1.65, facePos: [0, 1.22, 0.56], faceSize: [0.44, 0.2], bubbleR: 1.28, shadowS: 2 },
      shield_giver: { hp: 68, radius: 0.76, height: 1.85, facePos: [0, 0.96, 0.59], faceSize: [0.44, 0.21], bubbleR: 1.22, shadowS: 1.75 },
      windup_splitter: { hp: 80, radius: 0.76, height: 1.72, facePos: [0, 1.18, 0.49], faceSize: [0.42, 0.2], bubbleR: 1.22, shadowS: 1.85 },
      micro_toy: { hp: 26, radius: 0.42, height: 0.82, facePos: [0, 0.42, 0.35], faceSize: [0.3, 0.15], bubbleR: 0.68, shadowS: 0.95 },
      boss: { hp: 540, radius: 1.95, height: 5.5, facePos: [0, 4.42, 0.98], faceSize: [1.2, 0.56], bubbleR: 2.85, shadowS: 4.8 },
      foundry_boss: { hp: 780, radius: 2.3, height: 5.7, facePos: [0, 4.48, 0.86], faceSize: [1.2, 0.54], bubbleR: 3.25, shadowS: 5.6 }
    };
    const c = cfg[kind];
    root.add(model);
    const faceMat = new THREE2.MeshBasicMaterial({ map: this.faceTextures.normal });
    const faceMesh = new THREE2.Mesh(new THREE2.PlaneGeometry(c.faceSize[0], c.faceSize[1]), faceMat);
    faceMesh.position.set(c.facePos[0], c.facePos[1], c.facePos[2]);
    model.add(faceMesh);
    const bubbleMat = new THREE2.MeshStandardMaterial({
      color: 10418160,
      emissive: 5687230,
      emissiveIntensity: 0.35,
      transparent: true,
      opacity: 0.42,
      roughness: 0.08,
      metalness: 0.15,
      depthWrite: false
    });
    const bubbleShell = new THREE2.Mesh(this.bubbleGeo, bubbleMat);
    bubbleShell.scale.setScalar(c.bubbleR);
    bubbleShell.position.y = c.height * 0.52;
    bubbleShell.visible = false;
    root.add(bubbleShell);
    const shieldAuraMat = new THREE2.MeshStandardMaterial({
      color: 8177406,
      emissive: 8177406,
      emissiveIntensity: 0.55,
      transparent: true,
      opacity: 0.32,
      roughness: 0.08,
      metalness: 0.1,
      depthWrite: false
    });
    const shieldAura = new THREE2.Mesh(this.bubbleGeo, shieldAuraMat);
    shieldAura.scale.setScalar(c.bubbleR * 1.12);
    shieldAura.position.y = c.height * 0.52;
    shieldAura.visible = false;
    root.add(shieldAura);
    const contactShadow = this.createContactShadow(c.shadowS);
    contactShadow.position.set(x, y + 0.03, z);
    const windupKey = model.getObjectByName("windup_key") ?? model.getObjectByName("weakpoint_key") ?? null;
    const rollerDrum = model.getObjectByName("roller_drum") ?? null;
    const haloMesh = model.getObjectByName("shield_halo") ?? null;
    let suctionCone = null;
    if (kind === "vacuum_bot") {
      const coneGeo = new THREE2.ConeGeometry(2.1, 5.2, 20, 1, true);
      coneGeo.rotateX(-Math.PI / 2);
      coneGeo.translate(0, 0, 3.6);
      const coneMat = new THREE2.MeshBasicMaterial({
        color: 9429967,
        transparent: true,
        opacity: 0.3,
        side: THREE2.DoubleSide,
        depthWrite: false
      });
      suctionCone = new THREE2.Mesh(coneGeo, coneMat);
      suctionCone.position.set(0, 0.72, 0);
      suctionCone.visible = false;
      model.add(suctionCone);
    }
    let shieldPulseRing = null;
    if (kind === "shield_giver") {
      const ringMat = new THREE2.MeshBasicMaterial({
        color: 8177406,
        transparent: true,
        opacity: 0.65,
        side: THREE2.DoubleSide
      });
      shieldPulseRing = new THREE2.Mesh(new THREE2.RingGeometry(1.1, 1.55, 32), ringMat);
      shieldPulseRing.rotation.x = -Math.PI / 2;
      shieldPulseRing.visible = false;
      this.scene.add(shieldPulseRing);
    }
    let healBeam = null;
    let healRing = null;
    if (kind === "repairer") {
      const beamMat = new THREE2.MeshBasicMaterial({ color: 8323016, transparent: true, opacity: 0.65 });
      healBeam = new THREE2.Mesh(new THREE2.CylinderGeometry(0.06, 0.06, 1, 8), beamMat);
      healBeam.visible = false;
      this.scene.add(healBeam);
      const ringMat = new THREE2.MeshBasicMaterial({ color: 9429967, transparent: true, opacity: 0.5, side: THREE2.DoubleSide });
      healRing = new THREE2.Mesh(new THREE2.RingGeometry(1.1, 1.45, 28), ringMat);
      healRing.rotation.x = -Math.PI / 2;
      healRing.visible = false;
      this.scene.add(healRing);
    }
    let warnRing = null;
    if (kind === "boss" || kind === "foundry_boss") {
      const ringMat = new THREE2.MeshBasicMaterial({
        color: 16737367,
        transparent: true,
        opacity: 0.55,
        side: THREE2.DoubleSide
      });
      warnRing = new THREE2.Mesh(new THREE2.RingGeometry(2.8, 3.9, 32), ringMat);
      warnRing.rotation.x = -Math.PI / 2;
      warnRing.position.y = 0.08;
      warnRing.visible = false;
      this.scene.add(warnRing);
    }
    const weakpoints = [];
    let coreWeakpoint = null;
    if (kind === "foundry_boss") {
      const wpLocal = [
        new THREE2.Vector3(-2.15, 3.55, 0.82),
        new THREE2.Vector3(2.15, 3.55, 0.82),
        new THREE2.Vector3(0, 5.25, 0.35)
      ];
      for (let i = 0; i < 3; i++) {
        const obj = model.getObjectByName(`weakpoint_${i}`);
        let mesh = null;
        if (obj instanceof THREE2.Mesh) {
          mesh = obj;
          mesh.material = mesh.material.clone();
        }
        weakpoints.push({
          mesh,
          hp: 90,
          maxHp: 90,
          active: true,
          localPos: wpLocal[i]
        });
      }
      const coreObj = model.getObjectByName("weakpoint_core");
      if (coreObj instanceof THREE2.Mesh) {
        coreObj.material = coreObj.material.clone();
        coreWeakpoint = { mesh: coreObj, localPos: new THREE2.Vector3(0, 2.8, 1.28) };
      } else {
        coreWeakpoint = { mesh: null, localPos: new THREE2.Vector3(0, 2.8, 1.28) };
      }
    }
    root.position.set(x, y, z);
    this.scene.add(root);
    const entity = {
      id: this.nextId++,
      kind,
      root,
      model,
      faceMat,
      bubbleShell,
      contactShadow,
      windupKey,
      rollerDrum,
      pos: new THREE2.Vector3(x, y, z),
      vel: new THREE2.Vector3(),
      yaw: 0,
      radius: c.radius,
      height: c.height,
      hp: c.hp,
      maxHp: c.hp,
      trapMeter: 0,
      trappedTimer: 0,
      hurtTimer: 0,
      state: "idle",
      stateTimer: 1,
      attackCycle: 0,
      auxTimer: 1.2,
      bossPhase: 1,
      weakpoints,
      coreWeakpoint,
      healBeam,
      healRing,
      warnRing,
      foamShieldHp: 0,
      foamShieldTimer: 0,
      shieldAura,
      suctionCone,
      suctionActive: false,
      shieldPulseRing,
      haloMesh,
      alive: true
    };
    this.enemies.push(entity);
    return entity;
  }
  spawnPickup(kind, x, y, z, respawnSpotIdx = -1) {
    const tpl = this.templates.get(`pickup_${kind}`);
    const root = new THREE2.Group();
    if (tpl) {
      const m = tpl.clone(true);
      m.scale.setScalar(1.25);
      root.add(m);
    }
    const ringColors = {
      ammo: 5687230,
      speed: 16767334,
      shield: 8177406,
      heal: 16743275
    };
    const glowRing = new THREE2.Mesh(
      new THREE2.RingGeometry(0.55, 0.78, 24),
      new THREE2.MeshBasicMaterial({ color: ringColors[kind], transparent: true, opacity: 0.72, side: THREE2.DoubleSide })
    );
    glowRing.rotation.x = -Math.PI / 2;
    glowRing.position.y = 0.06;
    root.add(glowRing);
    root.position.set(x, y, z);
    this.scene.add(root);
    const shadow = this.createContactShadow(1.3);
    shadow.position.set(x, y + 0.03, z);
    const pk = {
      id: this.nextId++,
      kind,
      root,
      shadow,
      glowRing,
      pos: new THREE2.Vector3(x, y, z),
      bobPhase: Math.random() * Math.PI * 2,
      respawnSpotIdx,
      alive: true
    };
    this.pickups.push(pk);
    return pk;
  }
  spawnFoamPuddle(x, y, z, friendly = false) {
    if (this.puddles.length >= 10) {
      const oldest = this.puddles.shift();
      if (oldest) this.scene.remove(oldest.mesh);
    }
    const mat = new THREE2.MeshStandardMaterial({
      color: friendly ? 6815690 : 16757705,
      emissive: friendly ? 4243472 : 16748459,
      emissiveIntensity: 0.25,
      roughness: 0.35,
      transparent: true,
      opacity: 0.78
    });
    const mesh = new THREE2.Mesh(new THREE2.CylinderGeometry(1.35, 1.45, 0.1, 18), mat);
    mesh.position.set(x, y + 0.05, z);
    this.scene.add(mesh);
    this.puddles.push({
      mesh,
      pos: new THREE2.Vector3(x, y, z),
      radius: 1.4,
      age: 0,
      friendly,
      maxAge: 5.5,
      alive: true
    });
  }
  spawnTargetDuck(pathT, dir) {
    const tpl = this.templates.get("target_duck");
    const root = new THREE2.Group();
    if (tpl) {
      root.add(tpl.clone(true));
    }
    root.scale.setScalar(1.35);
    const pos = this.sampleConveyorLoopPoint(pathT);
    root.position.copy(pos);
    this.scene.add(root);
    const shadow = this.createContactShadow(1.35);
    shadow.position.set(pos.x, pos.y + 0.03, pos.z);
    const duck = {
      id: this.nextId++,
      root,
      shadow,
      pos,
      pathT,
      speed: 0.085,
      dir,
      alive: true
    };
    this.ducks.push(duck);
    return duck;
  }
  sampleConveyorLoopPoint(t) {
    const u = (t % 1 + 1) % 1;
    if (u < 0.25) {
      const f2 = u / 0.25;
      return new THREE2.Vector3(-8.6, 0.2, THREE2.MathUtils.lerp(12.2, -12.2, f2));
    }
    if (u < 0.5) {
      const f2 = (u - 0.25) / 0.25;
      return new THREE2.Vector3(THREE2.MathUtils.lerp(-8.6, 8.6, f2), 0.2, -12.2);
    }
    if (u < 0.75) {
      const f2 = (u - 0.5) / 0.25;
      return new THREE2.Vector3(8.6, 0.2, THREE2.MathUtils.lerp(-12.2, 12.2, f2));
    }
    const f = (u - 0.75) / 0.25;
    return new THREE2.Vector3(THREE2.MathUtils.lerp(8.6, -8.6, f), 0.2, 12.2);
  }
  spawnProjectile(opts) {
    const mat = new THREE2.MeshStandardMaterial({
      color: opts.color,
      emissive: opts.color,
      emissiveIntensity: opts.fromEnemy ? 0.55 : 0.4,
      transparent: true,
      opacity: opts.fromEnemy ? 0.92 : 0.84,
      roughness: 0.12,
      metalness: 0.1
    });
    const mesh = new THREE2.Mesh(this.bubbleGeo, mat);
    mesh.scale.setScalar(opts.radius);
    mesh.position.copy(opts.origin);
    this.scene.add(mesh);
    this.projectiles.push({
      mesh,
      pos: opts.origin.clone(),
      vel: opts.vel.clone(),
      radius: opts.radius,
      damage: opts.damage,
      trapPower: opts.trapPower,
      popMultiplier: opts.popMultiplier,
      bouncesLeft: opts.bouncesLeft,
      blasterId: opts.blasterId,
      friendlyFoam: Boolean(opts.friendlyFoam),
      age: 0,
      maxAge: opts.maxAge ?? (opts.fromEnemy ? 4.5 : 2.8),
      fromEnemy: Boolean(opts.fromEnemy),
      ricocheted: false,
      alive: true
    });
  }
  spawnShockwave(origin) {
    const mat = new THREE2.MeshBasicMaterial({
      color: 16767334,
      transparent: true,
      opacity: 0.85,
      side: THREE2.DoubleSide
    });
    const mesh = new THREE2.Mesh(new THREE2.RingGeometry(0.8, 1.45, 36), mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(origin.x, 0.22, origin.z);
    this.scene.add(mesh);
    this.shockwaves.push({
      mesh,
      origin: new THREE2.Vector3(origin.x, 0.22, origin.z),
      radius: 1.2,
      maxRadius: 17.5,
      speed: 10.5,
      hitPlayer: false,
      alive: true
    });
  }
  spawnPopBurst(pos, color, count = 10) {
    const palette = [color, 16774628, 16769405, 10282703];
    for (let i = 0; i < count; i++) {
      const mat = new THREE2.MeshBasicMaterial({
        color: palette[i % palette.length],
        transparent: true,
        opacity: 0.9
      });
      const mesh = new THREE2.Mesh(this.particleGeo, mat);
      mesh.position.copy(pos);
      const ang = i / count * Math.PI * 2 + Math.random() * 0.5;
      const spd = 2.5 + Math.random() * 5;
      const vel = new THREE2.Vector3(Math.cos(ang) * spd, 2 + Math.random() * 4.5, Math.sin(ang) * spd);
      this.scene.add(mesh);
      this.particles.push({ mesh, vel, age: 0, maxAge: 0.45 + Math.random() * 0.25 });
    }
  }
  updateParticlesAndEffects(dt, elapsed, arena) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.age += dt;
      if (p.age >= p.maxAge) {
        this.scene.remove(p.mesh);
        this.particles.splice(i, 1);
        continue;
      }
      p.vel.y -= 9.8 * dt;
      p.mesh.position.addScaledVector(p.vel, dt);
      const frac = 1 - p.age / p.maxAge;
      p.mesh.scale.setScalar(Math.max(0.01, frac * 1.2));
    }
    for (const pk of this.pickups) {
      if (!pk.alive) continue;
      pk.root.rotation.y = elapsed * 1.8 + pk.bobPhase;
      const bob = Math.sin(elapsed * 3.2 + pk.bobPhase) * 0.16;
      pk.root.position.set(pk.pos.x, pk.pos.y + 0.15 + bob, pk.pos.z);
      pk.glowRing.position.y = -0.09 - bob;
      pk.glowRing.scale.setScalar(1 + Math.sin(elapsed * 4 + pk.bobPhase) * 0.08);
      pk.shadow.position.set(pk.pos.x, pk.pos.y + 0.03, pk.pos.z);
    }
    for (const pd of this.puddles) {
      if (!pd.alive) continue;
      pd.age += dt;
      if (pd.age >= pd.maxAge) {
        pd.alive = false;
        continue;
      }
      const fade = pd.age > pd.maxAge - 1 ? pd.maxAge - pd.age : 1;
      pd.mesh.material.opacity = 0.78 * fade;
      pd.mesh.scale.setScalar(1 + Math.sin(elapsed * 4 + pd.pos.x) * 0.04);
    }
    if (this.defenseCoreRoot) {
      this.defenseCoreRoot.rotation.y = elapsed * 0.9;
      const orb = this.defenseCoreRoot.getObjectByName("core_orb");
      if (orb) {
        orb.position.y = 1.75 + Math.sin(elapsed * 3) * 0.14;
      }
    }
    for (const cap of this.rescueCapsules) {
      if (cap.platformIdx >= 0 && arena.movingPlatforms[cap.platformIdx]) {
        const p = arena.movingPlatforms[cap.platformIdx];
        cap.pos.set(p.x, p.y + p.h / 2, p.z);
      }
      if (cap.freed) {
        cap.freedAnim = Math.min(1, cap.freedAnim + dt * 2.2);
        cap.root.position.set(cap.pos.x, cap.pos.y + cap.freedAnim * 3.2, cap.pos.z);
        cap.root.rotation.y += dt * 7.5;
        cap.root.scale.setScalar(Math.max(0.01, 1 - cap.freedAnim));
        cap.shadow.visible = false;
        if (cap.freedAnim >= 1) cap.root.visible = false;
      } else {
        cap.root.position.copy(cap.pos);
        cap.root.rotation.y = elapsed * 1.1 + cap.id;
        cap.ring.scale.setScalar(1 + Math.sin(elapsed * 5 + cap.id) * 0.1);
        cap.shadow.position.set(cap.pos.x, cap.pos.y + 0.03, cap.pos.z);
      }
    }
    for (const sw of this.ricochetSwitches) {
      sw.orbMesh.rotation.y += dt * (sw.activated ? 0.6 : 2.6);
      sw.ringMesh.rotation.x = elapsed * 1.8 + sw.id;
      sw.ringMesh.rotation.y = elapsed * 1.4;
      const mat = sw.orbMesh.material;
      if (sw.activated) {
        mat.color.setHex(9429967);
        mat.emissive.setHex(4832951);
        mat.emissiveIntensity = 0.8;
      } else {
        mat.emissiveIntensity = 1.15 + Math.sin(elapsed * 6) * 0.35;
      }
    }
    if (this.toyTrain && this.toyTrain.pumpOrb) {
      this.toyTrain.pumpOrb.scale.setScalar(1 + Math.sin(elapsed * 6) * 0.1);
    }
    for (const sp of this.stageProps) {
      if (!sp.disabled) {
        if (sp.gearObj) sp.gearObj.rotation.y += dt * 2.8;
        sp.ringMesh.scale.setScalar(1 + Math.sin(elapsed * 4.5 + sp.id) * 0.08);
      } else {
        sp.ringMesh.visible = false;
      }
    }
    for (const d of this.ducks) {
      if (!d.alive) continue;
      d.pathT += d.speed * d.dir * dt;
      const nextPos = this.sampleConveyorLoopPoint(d.pathT);
      const dx = nextPos.x - d.pos.x;
      const dz = nextPos.z - d.pos.z;
      if (dx * dx + dz * dz > 1e-6) {
        d.root.rotation.y = Math.atan2(dx, dz);
      }
      d.pos.copy(nextPos);
      const fy = arena.getFloorHeightAt(d.pos.x, d.pos.z, d.pos.y);
      d.root.position.set(d.pos.x, Math.max(d.pos.y, fy) + Math.abs(Math.sin(elapsed * 7 + d.id)) * 0.22, d.pos.z);
      d.shadow.position.set(d.pos.x, fy + 0.03, d.pos.z);
    }
  }
  updateEnemyShadow(e, arena) {
    const floorY = arena.getFloorHeightAt(e.pos.x, e.pos.z, e.pos.y + 0.3);
    const heightAbove = Math.max(0, e.pos.y - floorY);
    const fade = Math.max(0.3, 1 - heightAbove * 0.18);
    e.contactShadow.position.set(e.pos.x, floorY + 0.03, e.pos.z);
    e.contactShadow.material.opacity = 0.85 * fade;
  }
  updateEnemyFace(e) {
    let mood = "normal";
    if (e.trappedTimer > 0 || e.state === "dizzy") mood = "trapped";
    else if (e.hurtTimer > 0) mood = "hurt";
    else if (e.state === "windup" || e.state === "attack") mood = "windup";
    const desired = this.faceTextures[mood];
    if (e.faceMat.map !== desired) {
      e.faceMat.map = desired;
      e.faceMat.needsUpdate = true;
    }
  }
  cleanupDead() {
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      if (!this.enemies[i].alive) {
        const e = this.enemies[i];
        this.scene.remove(e.root);
        this.scene.remove(e.contactShadow);
        if (e.healBeam) this.scene.remove(e.healBeam);
        if (e.healRing) this.scene.remove(e.healRing);
        if (e.warnRing) this.scene.remove(e.warnRing);
        if (e.shieldPulseRing) this.scene.remove(e.shieldPulseRing);
        this.enemies.splice(i, 1);
      }
    }
    for (let i = this.ducks.length - 1; i >= 0; i--) {
      if (!this.ducks[i].alive) {
        this.scene.remove(this.ducks[i].root);
        this.scene.remove(this.ducks[i].shadow);
        this.ducks.splice(i, 1);
      }
    }
    for (let i = this.pickups.length - 1; i >= 0; i--) {
      if (!this.pickups[i].alive) {
        this.scene.remove(this.pickups[i].root);
        this.scene.remove(this.pickups[i].shadow);
        this.pickups.splice(i, 1);
      }
    }
    for (let i = this.puddles.length - 1; i >= 0; i--) {
      if (!this.puddles[i].alive) {
        this.scene.remove(this.puddles[i].mesh);
        this.puddles.splice(i, 1);
      }
    }
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      if (!this.projectiles[i].alive) {
        this.scene.remove(this.projectiles[i].mesh);
        this.projectiles.splice(i, 1);
      }
    }
    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      if (!this.shockwaves[i].alive) {
        this.scene.remove(this.shockwaves[i].mesh);
        this.shockwaves.splice(i, 1);
      }
    }
  }
  findNearestEnemy(pos, excludeId = -1, maxDist = 14) {
    let best = null;
    let bestD2 = maxDist * maxDist;
    for (const e of this.enemies) {
      if (!e.alive || e.id === excludeId) continue;
      const dx = e.pos.x - pos.x;
      const dz = e.pos.z - pos.z;
      const d2 = dx * dx + dz * dz;
      if (d2 < bestD2) {
        bestD2 = d2;
        best = e;
      }
    }
    return best;
  }
  clampEnemyToArena(e, arena) {
    arena.resolveHorizontalCollision(e.pos, e.radius, e.pos.y, e.height);
  }
};

// src/icons.ts
var SVG_MAP = {
  bubble: `<svg viewBox="0 0 36 36" fill="none" class="toy-svg" aria-hidden="true">
    <circle cx="15" cy="19" r="11" fill="#8FE3CF" stroke="#2D3847" stroke-width="2.6"/>
    <path d="M9.5 14.5C10.5 11.8 13 10.5 15.8 10.5" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="10.2" cy="18.2" r="1.4" fill="#FFFFFF"/>
    <circle cx="26.5" cy="10.5" r="5.5" fill="#FF9472" stroke="#2D3847" stroke-width="2.4"/>
    <circle cx="24.8" cy="8.8" r="1.4" fill="#FFFFFF"/>
  </svg>`,
  globe: `<svg viewBox="0 0 28 28" fill="none" class="toy-svg" aria-hidden="true">
    <circle cx="14" cy="14" r="10.2" fill="#8FE3CF" stroke="#2D3847" stroke-width="2.3"/>
    <ellipse cx="14" cy="14" rx="5.2" ry="10.2" fill="#7CC6FE" fill-opacity="0.55" stroke="#2D3847" stroke-width="2"/>
    <path d="M4.2 14H23.8M6.2 9.2H21.8M6.2 18.8H21.8" stroke="#2D3847" stroke-width="1.9" stroke-linecap="round"/>
    <path d="M9.2 7.2C10.6 5.9 12.2 5.4 13.8 5.4" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
  </svg>`,
  map: `<svg viewBox="0 0 28 28" fill="none" class="toy-svg" aria-hidden="true">
    <path d="M4 7.5L10.5 5L17.5 8L24 5.5V20.5L17.5 23L10.5 20L4 22.5V7.5Z" fill="#FFD966" stroke="#2D3847" stroke-width="2.3" stroke-linejoin="round"/>
    <path d="M10.5 5V20M17.5 8V23" stroke="#2D3847" stroke-width="2" stroke-linecap="round"/>
    <circle cx="14" cy="13.5" r="2.2" fill="#FF6457" stroke="#2D3847" stroke-width="1.5"/>
  </svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" class="toy-svg" aria-hidden="true">
    <path d="M12 3.2L19.5 6.4V12.2C19.5 16.8 16 20 12 21.5C8 20 4.5 16.8 4.5 12.2V6.4L12 3.2Z" fill="#7CC6FE" stroke="#2D3847" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M8.5 8.5L11.5 7.2" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
  </svg>`,
  sens: `<svg viewBox="0 0 26 26" fill="none" class="toy-svg" aria-hidden="true">
    <path d="M4 8.5H22M4 17.5H22" stroke="#2D3847" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="16.5" cy="8.5" r="3.4" fill="#FF9472" stroke="#2D3847" stroke-width="2.2"/>
    <circle cx="9.5" cy="17.5" r="3.4" fill="#49BEB7" stroke="#2D3847" stroke-width="2.2"/>
  </svg>`,
  arena_workshop: `<svg viewBox="0 0 28 28" fill="none" class="toy-svg" aria-hidden="true">
    <rect x="4" y="10" width="20" height="13" rx="3.5" fill="#FFE17D" stroke="#2D3847" stroke-width="2.2"/>
    <path d="M3 11L14 4L25 11" fill="#49BEB7" stroke="#2D3847" stroke-width="2.2" stroke-linejoin="round"/>
    <rect x="10.5" y="15" width="7" height="8" rx="1.8" fill="#FF9472" stroke="#2D3847" stroke-width="2"/>
  </svg>`,
  arena_tower: `<svg viewBox="0 0 28 28" fill="none" class="toy-svg" aria-hidden="true">
    <rect x="6" y="4.5" width="16" height="5" rx="2.5" fill="#FF9472" stroke="#2D3847" stroke-width="2.1"/>
    <rect x="6" y="12" width="16" height="5" rx="2.5" fill="#8FE3CF" stroke="#2D3847" stroke-width="2.1"/>
    <rect x="4" y="19.5" width="20" height="4.5" rx="2.2" fill="#FFD966" stroke="#2D3847" stroke-width="2.1"/>
    <path d="M10 9.5V12M18 17V19.5" stroke="#2D3847" stroke-width="2.2"/>
  </svg>`,
  arena_arcade: `<svg viewBox="0 0 28 28" fill="none" class="toy-svg" aria-hidden="true">
    <rect x="6.5" y="4" width="15" height="20" rx="3.5" fill="#A88BEB" stroke="#2D3847" stroke-width="2.2"/>
    <rect x="9" y="7" width="10" height="7" rx="1.8" fill="#8FE3CF" stroke="#2D3847" stroke-width="1.8"/>
    <circle cx="11.5" cy="18" r="1.7" fill="#FFD966" stroke="#2D3847" stroke-width="1.4"/>
    <circle cx="16.5" cy="18" r="1.7" fill="#FF6457" stroke="#2D3847" stroke-width="1.4"/>
  </svg>`,
  arena_moon: `<svg viewBox="0 0 28 28" fill="none" class="toy-svg" aria-hidden="true">
    <circle cx="14" cy="14" r="9.8" fill="#DDF0FF" stroke="#2D3847" stroke-width="2.2"/>
    <circle cx="10.5" cy="11" r="2.4" fill="#9BC8F5" stroke="#2D3847" stroke-width="1.6"/>
    <circle cx="17.5" cy="16.5" r="1.8" fill="#9BC8F5" stroke="#2D3847" stroke-width="1.5"/>
    <ellipse cx="14" cy="14" rx="12.5" ry="4" transform="rotate(-18 14 14)" stroke="#A88BEB" stroke-width="2.2"/>
  </svg>`,
  arena_foundry: `<svg viewBox="0 0 28 28" fill="none" class="toy-svg" aria-hidden="true">
    <path d="M6 12H22L20 23H8L6 12Z" fill="#455364" stroke="#2D3847" stroke-width="2.2" stroke-linejoin="round"/>
    <ellipse cx="14" cy="12" rx="8.5" ry="3" fill="#FFD966" stroke="#2D3847" stroke-width="2.1"/>
    <circle cx="11" cy="7.5" r="2.1" fill="#FF6457" stroke="#2D3847" stroke-width="1.7"/>
    <circle cx="17" cy="6.5" r="2.6" fill="#FF9472" stroke="#2D3847" stroke-width="1.7"/>
  </svg>`,
  arena_spin_tower: `<svg viewBox="0 0 28 28" fill="none" class="toy-svg" aria-hidden="true">
    <rect x="11.5" y="4" width="5" height="20" rx="2.2" fill="#FFD966" stroke="#2D3847" stroke-width="2.1"/>
    <ellipse cx="14" cy="9.5" rx="9" ry="3" fill="#FF8FAB" stroke="#2D3847" stroke-width="2.1"/>
    <ellipse cx="14" cy="17.5" rx="10" ry="3.2" fill="#8FE3CF" stroke="#2D3847" stroke-width="2.1"/>
    <circle cx="14" cy="4.2" r="2.2" fill="#FF6457" stroke="#2D3847" stroke-width="1.8"/>
  </svg>`,
  arena_pinball: `<svg viewBox="0 0 28 28" fill="none" class="toy-svg" aria-hidden="true">
    <rect x="4" y="4" width="20" height="20" rx="5" fill="#E8FAF7" stroke="#2D3847" stroke-width="2.2"/>
    <path d="M8 19L13 10L20 15" stroke="#49BEB7" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2.8 2.2"/>
    <rect x="10.5" y="6.8" width="7" height="3.2" rx="1.4" transform="rotate(-24 10.5 6.8)" fill="#7CC6FE" stroke="#2D3847" stroke-width="1.8"/>
    <circle cx="20" cy="15.5" r="2.8" fill="#FFD966" stroke="#2D3847" stroke-width="1.8"/>
  </svg>`,
  arena_train: `<svg viewBox="0 0 28 28" fill="none" class="toy-svg" aria-hidden="true">
    <rect x="5" y="10" width="17" height="9" rx="3" fill="#FF6457" stroke="#2D3847" stroke-width="2.2"/>
    <rect x="14" y="6" width="8" height="6" rx="2" fill="#49BEB7" stroke="#2D3847" stroke-width="2.1"/>
    <rect x="7" y="6.5" width="3.5" height="4" rx="1" fill="#FFD966" stroke="#2D3847" stroke-width="1.8"/>
    <circle cx="9.5" cy="20.5" r="2.8" fill="#FFD966" stroke="#2D3847" stroke-width="2"/>
    <circle cx="18.5" cy="20.5" r="2.8" fill="#FFD966" stroke="#2D3847" stroke-width="2"/>
  </svg>`,
  arena_theatre: `<svg viewBox="0 0 28 28" fill="none" class="toy-svg" aria-hidden="true">
    <path d="M4 6H24V22H4V6Z" fill="#FFF7EB" stroke="#2D3847" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M4 6H10C10 12 8 15 4 17V6Z" fill="#B596F5" stroke="#2D3847" stroke-width="2"/>
    <path d="M24 6H18C18 12 20 15 24 17V6Z" fill="#B596F5" stroke="#2D3847" stroke-width="2"/>
    <circle cx="14" cy="15" r="3.4" fill="#FFD966" stroke="#2D3847" stroke-width="2"/>
  </svg>`,
  capsule: `<svg viewBox="0 0 26 26" fill="none" class="toy-svg" aria-hidden="true">
    <rect x="5" y="5" width="16" height="16" rx="7" fill="#FFF7EB" stroke="#2D3847" stroke-width="2.2"/>
    <circle cx="13" cy="13.5" r="4.2" fill="#FFD966" stroke="#2D3847" stroke-width="1.9"/>
    <path d="M9 5.5V20.5M17 5.5V20.5" stroke="#49BEB7" stroke-width="2"/>
  </svg>`,
  mirror_switch: `<svg viewBox="0 0 26 26" fill="none" class="toy-svg" aria-hidden="true">
    <polygon points="13,3 22,13 13,23 4,13" fill="#7CC6FE" stroke="#2D3847" stroke-width="2.2" stroke-linejoin="round"/>
    <circle cx="13" cy="13" r="3.4" fill="#FFD966" stroke="#2D3847" stroke-width="1.9"/>
  </svg>`,
  train: `<svg viewBox="0 0 26 26" fill="none" class="toy-svg" aria-hidden="true">
    <rect x="4" y="9" width="18" height="9" rx="3" fill="#FFB830" stroke="#2D3847" stroke-width="2.1"/>
    <rect x="13" y="5.5" width="8" height="5" rx="1.8" fill="#49BEB7" stroke="#2D3847" stroke-width="2"/>
    <circle cx="8.5" cy="19.5" r="2.5" fill="#FF6457" stroke="#2D3847" stroke-width="1.9"/>
    <circle cx="17.5" cy="19.5" r="2.5" fill="#FF6457" stroke="#2D3847" stroke-width="1.9"/>
  </svg>`,
  stage_prop: `<svg viewBox="0 0 26 26" fill="none" class="toy-svg" aria-hidden="true">
    <circle cx="13" cy="13" r="7.5" fill="#FFD966" stroke="#2D3847" stroke-width="2.2"/>
    <circle cx="13" cy="13" r="3" fill="#B596F5" stroke="#2D3847" stroke-width="1.9"/>
    <path d="M13 3V5.5M13 20.5V23M3 13H5.5M20.5 13H23" stroke="#2D3847" stroke-width="2.4" stroke-linecap="round"/>
  </svg>`,
  play: `<svg viewBox="0 0 28 28" fill="none" class="toy-svg" aria-hidden="true">
    <path d="M8.5 6.2C8.5 4.9 9.9 4.1 11 4.8L22.2 12.1C23.2 12.8 23.2 14.2 22.2 14.9L11 22.2C9.9 22.9 8.5 22.1 8.5 20.8V6.2Z" fill="#FFF7EB" stroke="#2D3847" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M11 8.4L15.5 11.3" stroke="#FFD966" stroke-width="2.1" stroke-linecap="round"/>
  </svg>`,
  help: `<svg viewBox="0 0 28 28" fill="none" class="toy-svg" aria-hidden="true">
    <circle cx="14" cy="14" r="11" fill="#FFD966" stroke="#2D3847" stroke-width="2.4"/>
    <path d="M10.8 10.8C10.8 9.1 12.2 7.8 14.1 7.8C16 7.8 17.3 9 17.3 10.6C17.3 12 16.3 12.7 15.1 13.4C14.3 13.9 14 14.4 14 15.4" stroke="#2D3847" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="14" cy="19.6" r="1.7" fill="#2D3847"/>
    <path d="M8 8.8C9.2 7.2 10.8 6.4 12.2 6.2" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
  </svg>`,
  gear: `<svg viewBox="0 0 32 32" fill="none" class="toy-svg" aria-hidden="true">
    <path d="M13.6 4.2H18.4L19.4 7.3C20.3 7.6 21.1 8.1 21.8 8.7L24.9 7.8L27.3 12L25 14.3C25.2 15.2 25.2 16.8 25 17.7L27.3 20L24.9 24.2L21.8 23.3C21.1 23.9 20.3 24.4 19.4 24.7L18.4 27.8H13.6L12.6 24.7C11.7 24.4 10.9 23.9 10.2 23.3L7.1 24.2L4.7 20L7 17.7C6.8 16.8 6.8 15.2 7 14.3L4.7 12L7.1 7.8L10.2 8.7C10.9 8.1 11.7 7.6 12.6 7.3L13.6 4.2Z" fill="#FFD966" stroke="#2D3847" stroke-width="2.4" stroke-linejoin="round"/>
    <circle cx="16" cy="16" r="4.6" fill="#FFF7EB" stroke="#2D3847" stroke-width="2.4"/>
    <circle cx="14.5" cy="14.5" r="1.2" fill="#49BEB7"/>
  </svg>`,
  dice: `<svg viewBox="0 0 28 28" fill="none" class="toy-svg" aria-hidden="true">
    <rect x="4" y="4" width="20" height="20" rx="5.5" fill="#FFF7EB" stroke="#2D3847" stroke-width="2.4"/>
    <path d="M7.5 7.2H12" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
    <circle cx="10" cy="10" r="1.8" fill="#FF6457"/>
    <circle cx="18" cy="10" r="1.8" fill="#49BEB7"/>
    <circle cx="14" cy="14" r="1.8" fill="#FFD966" stroke="#2D3847" stroke-width="1"/>
    <circle cx="10" cy="18" r="1.8" fill="#49BEB7"/>
    <circle cx="18" cy="18" r="1.8" fill="#FF6457"/>
  </svg>`,
  trophy: `<svg viewBox="0 0 28 28" fill="none" class="toy-svg" aria-hidden="true">
    <path d="M8.5 6H19.5V12.2C19.5 15.4 17 17.8 14 17.8C11 17.8 8.5 15.4 8.5 12.2V6Z" fill="#FFD966" stroke="#2D3847" stroke-width="2.3" stroke-linejoin="round"/>
    <path d="M8.5 8H5.8C5.8 11.4 6.8 13 8.8 13.4" stroke="#2D3847" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M19.5 8H22.2C22.2 11.4 21.2 13 19.2 13.4" stroke="#2D3847" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M14 17.8V21.5M10 22.5H18" stroke="#2D3847" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M11 8.5V12" stroke="#FFF7EB" stroke-width="2" stroke-linecap="round"/>
  </svg>`,
  heart: `<svg viewBox="0 0 24 24" fill="none" class="toy-svg" aria-hidden="true">
    <path d="M12 20.5C12 20.5 4 15.2 4 9.2C4 6.4 6.1 4.4 8.6 4.4C10.2 4.4 11.3 5.2 12 6.4C12.7 5.2 13.8 4.4 15.4 4.4C17.9 4.4 20 6.4 20 9.2C20 15.2 12 20.5 12 20.5Z" fill="#FF7B6B" stroke="#2D3847" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M7.5 8.5C7.8 7.4 8.6 6.8 9.6 6.8" stroke="#FFF7EB" stroke-width="2" stroke-linecap="round"/>
  </svg>`,
  dash: `<svg viewBox="0 0 24 24" fill="none" class="toy-svg" aria-hidden="true">
    <path d="M13.6 3L5.8 13.2H11.5L10.4 21L18.2 10.8H12.5L13.6 3Z" fill="#8FE3CF" stroke="#2D3847" stroke-width="2.2" stroke-linejoin="round"/>
  </svg>`,
  star: `<svg viewBox="0 0 24 24" fill="none" class="toy-svg" aria-hidden="true">
    <path d="M12 3.2L14.6 8.4L20.3 9.2L16.1 13.2L17.1 19L12 16.2L6.9 19L7.9 13.2L3.7 9.2L9.4 8.4L12 3.2Z" fill="#FFD966" stroke="#2D3847" stroke-width="2.1" stroke-linejoin="round"/>
    <circle cx="11.2" cy="9.5" r="1.2" fill="#FFF7EB"/>
  </svg>`,
  robot: `<svg viewBox="0 0 26 26" fill="none" class="toy-svg" aria-hidden="true">
    <path d="M13 3.5V6.8" stroke="#2D3847" stroke-width="2.3" stroke-linecap="round"/>
    <circle cx="13" cy="3.2" r="1.9" fill="#FF9472" stroke="#2D3847" stroke-width="1.8"/>
    <rect x="4.5" y="7" width="17" height="14" rx="5" fill="#8FE3CF" stroke="#2D3847" stroke-width="2.3"/>
    <circle cx="9.8" cy="13.2" r="1.9" fill="#2D3847"/>
    <circle cx="16.2" cy="13.2" r="1.9" fill="#2D3847"/>
    <circle cx="9.2" cy="12.6" r="0.6" fill="#FFFFFF"/>
    <circle cx="15.6" cy="12.6" r="0.6" fill="#FFFFFF"/>
    <path d="M10.2 17.5H15.8" stroke="#2D3847" stroke-width="2" stroke-linecap="round"/>
  </svg>`,
  duck: `<svg viewBox="0 0 26 26" fill="none" class="toy-svg" aria-hidden="true">
    <path d="M5 15.5C5 12.8 7.5 11.5 10.5 11.5H12C12 8.2 14.2 6 17 6C19.6 6 21.4 7.7 21.4 10C21.4 11.2 21 12.1 20.2 12.8C20.7 13.7 21 14.8 21 16C21 19 18.2 21 13.2 21C8 21 5 18.8 5 15.5Z" fill="#FFD966" stroke="#2D3847" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M21 10.2L24 11.2L21 12.4" fill="#FF9472" stroke="#2D3847" stroke-width="1.8" stroke-linejoin="round"/>
    <circle cx="17.8" cy="9.4" r="1.3" fill="#2D3847"/>
  </svg>`,
  boss: `<svg viewBox="0 0 26 26" fill="none" class="toy-svg" aria-hidden="true">
    <path d="M4.5 19L6.5 8.5L10.8 12.5L13 6.5L15.2 12.5L19.5 8.5L21.5 19H4.5Z" fill="#FF6457" stroke="#2D3847" stroke-width="2.2" stroke-linejoin="round"/>
    <rect x="5" y="18.8" width="16" height="3.4" rx="1.7" fill="#FFD966" stroke="#2D3847" stroke-width="2"/>
    <circle cx="13" cy="6" r="1.5" fill="#FFD966" stroke="#2D3847" stroke-width="1.4"/>
  </svg>`,
  soundOn: `<svg viewBox="0 0 26 26" fill="none" class="toy-svg" aria-hidden="true">
    <path d="M5 10.2H9L14.5 5.8V20.2L9 15.8H5C4.2 15.8 3.6 15.2 3.6 14.4V11.6C3.6 10.8 4.2 10.2 5 10.2Z" fill="#49BEB7" stroke="#2D3847" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M18 9.6C19.4 11 19.4 15 18 16.4" stroke="#2D3847" stroke-width="2.3" stroke-linecap="round"/>
    <path d="M20.8 7.2C23.2 9.8 23.2 16.2 20.8 18.8" stroke="#2D3847" stroke-width="2.3" stroke-linecap="round"/>
  </svg>`,
  soundOff: `<svg viewBox="0 0 26 26" fill="none" class="toy-svg" aria-hidden="true">
    <path d="M5 10.2H9L14.5 5.8V20.2L9 15.8H5C4.2 15.8 3.6 15.2 3.6 14.4V11.6C3.6 10.8 4.2 10.2 5 10.2Z" fill="#D5C8B6" stroke="#2D3847" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M18 10L23 16M23 10L18 16" stroke="#FF6457" stroke-width="2.6" stroke-linecap="round"/>
  </svg>`,
  aim: `<svg viewBox="0 0 26 26" fill="none" class="toy-svg" aria-hidden="true">
    <circle cx="13" cy="13" r="8" fill="#FFF7EB" stroke="#2D3847" stroke-width="2.2"/>
    <circle cx="13" cy="13" r="3" fill="#FF6457" stroke="#2D3847" stroke-width="1.8"/>
    <path d="M13 2.8V6.2M13 19.8V23.2M2.8 13H6.2M19.8 13H23.2" stroke="#2D3847" stroke-width="2.3" stroke-linecap="round"/>
  </svg>`,
  fire: `<svg viewBox="0 0 36 36" fill="none" class="toy-svg" aria-hidden="true">
    <circle cx="18" cy="18" r="10.5" fill="#FFF7EB" stroke="#2D3847" stroke-width="2.5"/>
    <circle cx="18" cy="18" r="5.5" fill="#8FE3CF" stroke="#2D3847" stroke-width="2.2"/>
    <circle cx="15.8" cy="15.8" r="1.8" fill="#FFFFFF"/>
    <path d="M18 3.5V6.5M18 29.5V32.5M3.5 18H6.5M29.5 18H32.5" stroke="#FFF7EB" stroke-width="3" stroke-linecap="round"/>
    <path d="M18 3.5V6.5M18 29.5V32.5M3.5 18H6.5M29.5 18H32.5" stroke="#2D3847" stroke-width="1.6" stroke-linecap="round"/>
  </svg>`,
  jump: `<svg viewBox="0 0 32 32" fill="none" class="toy-svg" aria-hidden="true">
    <path d="M16 5.5L24.5 15H19.5V22.5H12.5V15H7.5L16 5.5Z" fill="#FFF7EB" stroke="#2D3847" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M10.5 26.2H21.5" stroke="#2D3847" stroke-width="2.6" stroke-linecap="round"/>
  </svg>`,
  switchWeapon: `<svg viewBox="0 0 32 32" fill="none" class="toy-svg" aria-hidden="true">
    <path d="M8 13.5C9.2 9.8 12.6 7.4 16.5 7.6C19.6 7.8 22.1 9.5 23.4 12" stroke="#2D3847" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M23.8 7.8L24.2 12.6L19.4 12.2" stroke="#2D3847" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24 18.5C22.8 22.2 19.4 24.6 15.5 24.4C12.4 24.2 9.9 22.5 8.6 20" stroke="#2D3847" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M8.2 24.2L7.8 19.4L12.6 19.8" stroke="#2D3847" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="16" cy="16" r="3.2" fill="#FFD966" stroke="#2D3847" stroke-width="2"/>
  </svg>`,
  blaster0: `<svg viewBox="0 0 32 24" fill="none" class="toy-svg" aria-hidden="true">
    <rect x="4" y="6" width="18" height="9" rx="4.5" fill="#49BEB7" stroke="#2D3847" stroke-width="2.2"/>
    <rect x="20" y="7.5" width="7" height="6" rx="2.5" fill="#FFD966" stroke="#2D3847" stroke-width="2.2"/>
    <path d="M8.5 15L7 20.5H12.5L13.5 15" fill="#FFF7EB" stroke="#2D3847" stroke-width="2.2" stroke-linejoin="round"/>
    <circle cx="10.5" cy="10.2" r="1.5" fill="#FFFFFF"/>
  </svg>`,
  blaster1: `<svg viewBox="0 0 32 24" fill="none" class="toy-svg" aria-hidden="true">
    <rect x="4" y="6" width="17" height="9.5" rx="4.5" fill="#FF9472" stroke="#2D3847" stroke-width="2.2"/>
    <circle cx="24" cy="10.5" r="4.2" fill="#FFD966" stroke="#2D3847" stroke-width="2.2"/>
    <path d="M8.5 15.5L7 20.5H12.5L13.5 15.5" fill="#FFF7EB" stroke="#2D3847" stroke-width="2.2" stroke-linejoin="round"/>
    <circle cx="22.8" cy="9.2" r="1.2" fill="#FFFFFF"/>
  </svg>`,
  blaster2: `<svg viewBox="0 0 32 24" fill="none" class="toy-svg" aria-hidden="true">
    <rect x="4" y="6.5" width="16" height="9" rx="4" fill="#A88BEB" stroke="#2D3847" stroke-width="2.2"/>
    <path d="M19 6.5L27 4V18L19 15.5V6.5Z" fill="#8FE3CF" stroke="#2D3847" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M8.5 15.5L7 20.5H12.5L13.5 15.5" fill="#FFF7EB" stroke="#2D3847" stroke-width="2.2" stroke-linejoin="round"/>
    <circle cx="10" cy="10.4" r="1.4" fill="#FFFFFF"/>
  </svg>`,
  keyboard: `<svg viewBox="0 0 28 24" fill="none" class="toy-svg" aria-hidden="true">
    <rect x="2.5" y="4.5" width="23" height="15" rx="4" fill="#FFF7EB" stroke="#2D3847" stroke-width="2.2"/>
    <rect x="6" y="8" width="3.5" height="3.2" rx="1" fill="#49BEB7"/>
    <rect x="11" y="8" width="3.5" height="3.2" rx="1" fill="#FF9472"/>
    <rect x="16" y="8" width="3.5" height="3.2" rx="1" fill="#FFD966"/>
    <rect x="7.5" y="13.2" width="13" height="3" rx="1.2" fill="#A88BEB"/>
  </svg>`,
  touch: `<svg viewBox="0 0 28 28" fill="none" class="toy-svg" aria-hidden="true">
    <circle cx="14" cy="10" r="6" fill="#8FE3CF" opacity="0.7" stroke="#2D3847" stroke-width="1.8" stroke-dasharray="3 2"/>
    <path d="M12.5 10.5C12.5 9.1 13.5 8.2 14.7 8.2C15.9 8.2 16.8 9.1 16.8 10.5V16.5L19.6 15.4C20.8 15 22 15.8 22 17.1V19C22 22.2 19.6 24.5 16.2 24.5H12.8C9.8 24.5 7.8 22.3 7.8 19.2V14.8C7.8 13.7 8.7 12.8 9.8 12.8C10.9 12.8 11.8 13.7 11.8 14.8V15.5L12.5 10.5Z" fill="#FFD966" stroke="#2D3847" stroke-width="2.1" stroke-linejoin="round"/>
  </svg>`,
  crown: `<svg viewBox="0 0 32 28" fill="none" class="toy-svg" aria-hidden="true">
    <path d="M4.5 21L7 9L12.5 14L16 6.5L19.5 14L25 9L27.5 21H4.5Z" fill="#FFD966" stroke="#2D3847" stroke-width="2.4" stroke-linejoin="round"/>
    <rect x="5" y="20.5" width="22" height="4" rx="2" fill="#FF9472" stroke="#2D3847" stroke-width="2.2"/>
    <circle cx="16" cy="5.8" r="2" fill="#49BEB7" stroke="#2D3847" stroke-width="1.8"/>
  </svg>`,
  sparkle: `<svg viewBox="0 0 26 26" fill="none" class="toy-svg" aria-hidden="true">
    <path d="M13 3L15.4 10.6L23 13L15.4 15.4L13 23L10.6 15.4L3 13L10.6 10.6L13 3Z" fill="#FFD966" stroke="#2D3847" stroke-width="2.1" stroke-linejoin="round"/>
    <circle cx="13" cy="13" r="2" fill="#FFF7EB"/>
  </svg>`,
  close: `<svg viewBox="0 0 24 24" fill="none" class="toy-svg" aria-hidden="true">
    <path d="M6.5 6.5L17.5 17.5M17.5 6.5L6.5 17.5" stroke="#2D3847" stroke-width="3" stroke-linecap="round"/>
  </svg>`,
  fast_trap: `<svg viewBox="0 0 36 36" fill="none" class="toy-svg" aria-hidden="true">
    <circle cx="18" cy="18" r="13" fill="#8FE3CF" stroke="#2D3847" stroke-width="2.6"/>
    <circle cx="18" cy="18" r="7" fill="#49BEB7" stroke="#2D3847" stroke-width="2.2"/>
    <path d="M11.5 12.5C12.8 10.2 15.2 9 18 9" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/>
  </svg>`,
  super_bounce: `<svg viewBox="0 0 36 36" fill="none" class="toy-svg" aria-hidden="true">
    <circle cx="22" cy="12" r="8" fill="#FF9472" stroke="#2D3847" stroke-width="2.5"/>
    <circle cx="19.5" cy="9.5" r="2" fill="#FFF7EB"/>
    <path d="M6 27C9 21 12.5 21 15.5 27C18.5 20.5 22 18.5 28 24" stroke="#2D3847" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  turbo_dash: `<svg viewBox="0 0 36 36" fill="none" class="toy-svg" aria-hidden="true">
    <circle cx="18" cy="18" r="13.5" fill="#FFD966" stroke="#2D3847" stroke-width="2.5"/>
    <path d="M19.8 7.5L11.2 19.2H17.6L16.2 28.5L24.8 16.8H18.4L19.8 7.5Z" fill="#49BEB7" stroke="#2D3847" stroke-width="2.2" stroke-linejoin="round"/>
  </svg>`,
  wide_foam: `<svg viewBox="0 0 36 36" fill="none" class="toy-svg" aria-hidden="true">
    <circle cx="11" cy="21" r="6.5" fill="#A88BEB" stroke="#2D3847" stroke-width="2.4"/>
    <circle cx="25" cy="21" r="6.5" fill="#A88BEB" stroke="#2D3847" stroke-width="2.4"/>
    <circle cx="18" cy="13" r="8" fill="#D5C2FF" stroke="#2D3847" stroke-width="2.4"/>
    <circle cx="15.5" cy="10.5" r="2" fill="#FFFFFF"/>
  </svg>`,
  chain_pop: `<svg viewBox="0 0 36 36" fill="none" class="toy-svg" aria-hidden="true">
    <path d="M18 4L21.5 11.5L29.5 9.5L25.5 16.8L32 22L23.5 23.5L24.5 31.5L18 26.5L11.5 31.5L12.5 23.5L4 22L10.5 16.8L6.5 9.5L14.5 11.5L18 4Z" fill="#FF6457" stroke="#2D3847" stroke-width="2.4" stroke-linejoin="round"/>
    <circle cx="18" cy="18.5" r="4.5" fill="#FFD966" stroke="#2D3847" stroke-width="2"/>
  </svg>`,
  sponge_shield: `<svg viewBox="0 0 36 36" fill="none" class="toy-svg" aria-hidden="true">
    <path d="M18 4.5L29 9V17.5C29 24.5 24 29.2 18 31.5C12 29.2 7 24.5 7 17.5V9L18 4.5Z" fill="#FFD966" stroke="#2D3847" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M18 11.5V23.5M12.5 17.5H23.5" stroke="#FF6457" stroke-width="3.6" stroke-linecap="round"/>
  </svg>`
};
function toyIcon(name, sizePx) {
  const svg = SVG_MAP[name] ?? SVG_MAP.bubble;
  if (!sizePx) return svg;
  return svg.replace("<svg ", `<svg style="width:${sizePx}px;height:${sizePx}px" `);
}

// src/hud.ts
var HudController = class {
  uiRoot = document.getElementById("ui-root");
  touchControls = document.getElementById("touch-controls");
  screenTitle = document.getElementById("screen-title");
  screenArenas = document.getElementById("screen-arenas");
  screenHelp = document.getElementById("screen-help");
  screenPerk = document.getElementById("screen-perk");
  screenPause = document.getElementById("screen-pause");
  screenResult = document.getElementById("screen-result");
  reticle = document.getElementById("reticle");
  bounceTrace = document.getElementById("bounce-preview");
  damageArrow = document.getElementById("damage-arrow");
  streakEl = document.getElementById("hud-streak");
  bubbleProgress = document.getElementById("bubble-progress");
  bubbleCountdown = document.getElementById("bubble-countdown");
  lastBubbleCue = "";
  showBubbleProgress(cue) {
    const signature=cue?`${cue.value}/${cue.seconds}/${cue.warning}`:"";
    if(this.lastBubbleCue===signature)return;
    this.lastBubbleCue=signature;
    const progress=this.bubbleProgress,countdown=this.bubbleCountdown;
    progress.hidden=!cue;countdown.hidden=cue?.seconds==null;
    countdown.textContent=cue?.seconds==null?"":`${cue.seconds}s`;
    progress.style.setProperty("--bubble-progress",(cue?.value??0)+"%");
    progress.classList.toggle("bubble-ready",cue?.seconds!=null);
    progress.classList.toggle("bubble-escape",Boolean(cue?.warning));
    countdown.classList.toggle("bubble-escape",Boolean(cue?.warning));
  }
  hitMarker = document.getElementById("hit-marker");
  toastBanner = document.getElementById("toast-banner");
  damageVignette = document.getElementById("damage-vignette");
  hpText = document.getElementById("hud-hp-text");
  hpBar = document.getElementById("hud-hp-bar");
  shieldRow = document.getElementById("hud-shield-row");
  shieldText = document.getElementById("hud-shield-text");
  shieldBar = document.getElementById("hud-shield-bar");
  dashText = document.getElementById("hud-dash-text");
  dashBar = document.getElementById("hud-dash-bar");
  speedChip = document.getElementById("hud-speed-chip");
  speedText = document.getElementById("hud-speed-text");
  perksEl = document.getElementById("hud-perks");
  stageEl = document.getElementById("hud-stage");
  objectiveEl = document.getElementById("hud-objective");
  specialBarWrap = document.getElementById("hud-special-bar");
  specialName = document.getElementById("hud-special-name");
  specialVal = document.getElementById("hud-special-val");
  specialFill = document.getElementById("hud-special-fill");
  scoreEl = document.getElementById("hud-score");
  titleSeedLabel = document.getElementById("title-seed-label");
  titleBestScore = document.getElementById("title-best-score");
  btnToggleSeed = document.getElementById("btn-toggle-seed");
  titleArenaIcon = document.getElementById("title-arena-icon");
  titleArenaName = document.getElementById("title-arena-name");
  titleArenaTag = document.getElementById("title-arena-tag");
  arenasGrid = document.getElementById("arenas-grid");
  milestoneGrid = document.getElementById("milestone-grid");
  btnPauseMute = document.getElementById("btn-pause-mute");
  pauseMuteIcon = document.getElementById("pause-mute-icon");
  btnAimAssist = document.getElementById("btn-aim-assist");
  inputSens = document.getElementById("input-sens");
  sensVal = document.getElementById("sens-val");
  perkGrid = document.getElementById("perk-grid");
  resultBadge = document.getElementById("result-badge");
  resultTitle = document.getElementById("result-title");
  resultSub = document.getElementById("result-sub");
  resScore = document.getElementById("res-score");
  resPops = document.getElementById("res-pops");
  resTime = document.getElementById("res-time");
  resRecordPill = document.getElementById("res-record-pill");
  resSeedPill = document.getElementById("res-seed-pill");
  joyBase = document.getElementById("touch-joy-base");
  joyKnob = document.getElementById("touch-joy-knob");
  touchBtnFire = document.getElementById("touch-btn-fire");
  touchBtnDash = document.getElementById("touch-btn-dash");
  touchBtnJump = document.getElementById("touch-btn-jump");
  touchBtnSwitch = document.getElementById("touch-btn-switch");
  touchSwitchIcon = document.getElementById("touch-switch-icon");
  switchDots = [];
  blasterSlots = [];
  menuWeaponBtns = [];
  gaugeFills = [];
  lastObjectiveHtml = "";
  lastSpecialHtml = "";
  lastPerksKey = "";
  lastBlaster = 0;
  hitTimer = 0;
  toastTimer = 0;
  vignetteTimer = 0;
  lang = "zh-TW";
  mutedState = false;
  aimAssistState = true;
  currentArenaId = "workshop";
  lastOfferedPerks = [];
  lastResultParams = null;
  lastRecords = null;
  lastIsDaily = true;
  lastSeedLabel = "";
  joyPointerId = null;
  firePointerId = null;
  cb;
  constructor(cb) {
    this.cb = cb;
    this.hydrateStaticIcons();
    this.detectTouchMode();
    document.getElementById("btn-start").addEventListener("click", cb.onStart);
    document.getElementById("btn-restart").addEventListener("click", cb.onRestart);
    document.getElementById("btn-back-title").addEventListener("click", cb.onBackToTitle);
    document.getElementById("btn-resume").addEventListener("click", cb.onResume);
    document.getElementById("btn-gear").addEventListener("click", cb.onPause);
    document.getElementById("btn-pause-restart").addEventListener("click", cb.onRestart);
    document.getElementById("btn-pause-title").addEventListener("click", cb.onBackToTitle);
    this.btnToggleSeed.addEventListener("click", cb.onToggleSeedMode);
    document.getElementById("btn-lang-title").addEventListener("click", cb.onToggleLang);
    document.getElementById("btn-lang-pause").addEventListener("click", cb.onToggleLang);
    const openArenas = () => {
      if (this.lastRecords) {
        this.renderArenasModal(this.currentArenaId, this.lastRecords);
      }
      this.screenArenas.classList.remove("hidden");
    };
    const closeArenas = () => this.screenArenas.classList.add("hidden");
    document.getElementById("btn-arenas").addEventListener("click", openArenas);
    document.getElementById("btn-arenas-close").addEventListener("click", closeArenas);
    this.screenArenas.addEventListener("click", (e) => {
      if (e.target === this.screenArenas) closeArenas();
    });
    this.arenasGrid.addEventListener("click", (e) => {
      const card = e.target.closest(".arena-card");
      if (!card) return;
      const arenaId = card.dataset.arenaId;
      const goBtn = e.target.closest(".arena-go-btn");
      const expertBtn = e.target.closest(".arena-expert-btn");
      if (arenaId) {
        this.currentArenaId = arenaId;
        this.cb.onSelectArena(arenaId, Boolean(goBtn || expertBtn), Boolean(expertBtn));
        if (goBtn || expertBtn) {
          closeArenas();
        } else if (this.lastRecords) {
          this.renderArenasModal(arenaId, this.lastRecords);
        }
      }
    });
    const openHelp = () => this.screenHelp.classList.remove("hidden");
    const closeHelp = () => this.screenHelp.classList.add("hidden");
    document.getElementById("btn-help").addEventListener("click", openHelp);
    document.getElementById("btn-pause-help").addEventListener("click", openHelp);
    document.getElementById("btn-help-close").addEventListener("click", closeHelp);
    this.screenHelp.addEventListener("click", (e) => {
      if (e.target === this.screenHelp) closeHelp();
    });
    this.btnPauseMute.addEventListener("click", () => {
      const muted = cb.onToggleMute();
      this.syncMuteButtons(muted);
    });
    this.syncMuteButtons(false);
    this.btnAimAssist.addEventListener("click", () => {
      const enabled = cb.onToggleAimAssist();
      this.syncAimAssist(enabled);
    });
    this.inputSens.addEventListener("input", () => {
      const v = Number(this.inputSens.value);
      this.sensVal.textContent = `${v.toFixed(1)}x`;
      cb.onSensitivityChange(v);
    });
    const slots = document.querySelectorAll(".blaster-slot");
    slots.forEach((slot) => {
      this.blasterSlots.push(slot);
      slot.addEventListener("click", () => {
        const id = Number(slot.dataset.blaster);
        cb.onSelectBlaster(id);
      });
    });
    const menuBtns = document.querySelectorAll(".menu-weapon-btn");
    menuBtns.forEach((btn) => {
      this.menuWeaponBtns.push(btn);
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.menuBlaster);
        cb.onSelectBlaster(id);
        this.syncActiveBlasterUi(id);
      });
    });
    for (let i = 0; i < 3; i++) {
      this.gaugeFills.push(document.getElementById(`gauge-${i}`));
    }
    this.switchDots = Array.from(document.querySelectorAll(".switch-dot"));
    this.touchSwitchIcon.innerHTML = toyIcon("blaster0", 24);
    this.perkGrid.addEventListener("click", (e) => {
      const card = e.target.closest(".perk-card");
      if (!card) return;
      const idx = Number(card.dataset.perkIdx);
      if (Number.isFinite(idx)) cb.onChoosePerk(idx);
    });
    this.bindTouchControls();
  }
  hydrateStaticIcons() {
    const slots = document.querySelectorAll("[data-toy-icon]");
    slots.forEach((el) => {
      const name = el.dataset.toyIcon;
      const size = el.dataset.size ? Number(el.dataset.size) : void 0;
      el.innerHTML = toyIcon(name, size);
    });
  }
  detectTouchMode() {
    const coarse = window.matchMedia?.("(pointer: coarse)").matches || (navigator.maxTouchPoints ?? 0) > 0;
    if (coarse) {
      document.body.classList.add("touch-mode");
    }
    window.addEventListener(
      "touchstart",
      () => {
        document.body.classList.add("touch-mode");
      },
      { passive: true, once: true }
    );
  }
  bindTouchControls() {
    const maxR = 40;
    const updateJoy = (clientX, clientY) => {
      const rect = this.joyBase.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      let dx = clientX - cx;
      let dy = clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist > maxR) {
        dx = dx / dist * maxR;
        dy = dy / dist * maxR;
      }
      this.joyKnob.style.transform = `translate(${dx}px, ${dy}px)`;
      const normX = Math.abs(dx) < 5 ? 0 : dx / maxR;
      const normZ = Math.abs(dy) < 5 ? 0 : -dy / maxR;
      this.cb.onTouchMove(normX, normZ);
    };
    const resetJoy = () => {
      this.joyPointerId = null;
      this.joyKnob.style.transform = "translate(0px, 0px)";
      this.cb.onTouchMove(0, 0);
    };
    this.joyBase.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      e.preventDefault();
      this.joyPointerId = e.pointerId;
      try {
        this.joyBase.setPointerCapture(e.pointerId);
      } catch {
      }
      updateJoy(e.clientX, e.clientY);
    });
    this.joyBase.addEventListener("pointermove", (e) => {
      if (e.pointerId !== this.joyPointerId) return;
      e.stopPropagation();
      e.preventDefault();
      updateJoy(e.clientX, e.clientY);
    });
    const endJoy = (e) => {
      if (e.pointerId !== this.joyPointerId) return;
      e.stopPropagation();
      resetJoy();
    };
    this.joyBase.addEventListener("pointerup", endJoy);
    this.joyBase.addEventListener("pointercancel", endJoy);
    this.touchBtnFire.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      e.preventDefault();
      this.firePointerId = e.pointerId;
      this.touchBtnFire.classList.add("pressed");
      try {
        this.touchBtnFire.setPointerCapture(e.pointerId);
      } catch {
      }
      this.cb.onTouchFireChange(true);
    });
    const endFire = (e) => {
      if (e.pointerId !== this.firePointerId) return;
      e.stopPropagation();
      this.firePointerId = null;
      this.touchBtnFire.classList.remove("pressed");
      this.cb.onTouchFireChange(false);
    };
    this.touchBtnFire.addEventListener("pointerup", endFire);
    this.touchBtnFire.addEventListener("pointercancel", endFire);
    this.touchBtnDash.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      e.preventDefault();
      this.touchBtnDash.classList.add("pressed");
      this.cb.onTouchDash();
    });
    const unpressDash = () => this.touchBtnDash.classList.remove("pressed");
    this.touchBtnDash.addEventListener("pointerup", unpressDash);
    this.touchBtnDash.addEventListener("pointercancel", unpressDash);
    this.touchBtnJump.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      e.preventDefault();
      this.touchBtnJump.classList.add("pressed");
      this.cb.onTouchJump();
    });
    const unpressJump = () => this.touchBtnJump.classList.remove("pressed");
    this.touchBtnJump.addEventListener("pointerup", unpressJump);
    this.touchBtnJump.addEventListener("pointercancel", unpressJump);
    this.touchBtnSwitch.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      e.preventDefault();
      this.touchBtnSwitch.classList.add("pressed");
      this.cb.onTouchSwitchWeapon();
    });
    const unpressSwitch = () => this.touchBtnSwitch.classList.remove("pressed");
    this.touchBtnSwitch.addEventListener("pointerup", unpressSwitch);
    this.touchBtnSwitch.addEventListener("pointercancel", unpressSwitch);
  }
  syncActiveBlasterUi(activeBlaster) {
    this.lastBlaster = activeBlaster;
    for (let i = 0; i < 3; i++) {
      this.blasterSlots[i]?.classList.toggle("active", activeBlaster === i);
      this.menuWeaponBtns[i]?.classList.toggle("active", activeBlaster === i);
      this.switchDots[i]?.classList.toggle("active", activeBlaster === i);
    }
    const iconName = `blaster${activeBlaster}`;
    this.touchSwitchIcon.innerHTML = toyIcon(iconName, 24);
  }
  applyLanguage(lang) {
    this.lang = lang;
    document.documentElement.lang = lang === "zh-TW" ? "zh-Hant" : "en";
    document.title = tr(lang, "doc_title");
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      el.textContent = tr(lang, key);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.dataset.i18nAria;
      const val = tr(lang, key);
      el.setAttribute("aria-label", val);
      if (el.hasAttribute("title")) el.setAttribute("title", val);
    });
    document.querySelectorAll("[data-lang-opt]").forEach((el) => {
      el.classList.toggle("active", el.dataset.langOpt === lang);
    });
    this.syncMuteButtons(this.mutedState);
    this.syncAimAssist(this.aimAssistState);
    this.syncSelectedArenaPill(this.currentArenaId);
    if (this.lastRecords) {
      this.updateTitleMeta(this.lastSeedLabel, this.lastIsDaily, this.lastRecords);
      if (!this.screenArenas.classList.contains("hidden")) {
        this.renderArenasModal(this.currentArenaId, this.lastRecords);
      }
    }
    if (this.lastOfferedPerks.length > 0 && !this.screenPerk.classList.contains("hidden")) {
      this.showPerkChoices(this.lastOfferedPerks);
    }
    if (this.lastResultParams && !this.screenResult.classList.contains("hidden")) {
      this.showResult(this.lastResultParams);
    }
    this.lastPerksKey = "";
    this.lastObjectiveHtml = "";
    this.lastSpecialHtml = "";
  }
  syncSelectedArenaPill(arenaId) {
    this.currentArenaId = arenaId;
    const meta = ARENAS.find((a) => a.id === arenaId) ?? ARENAS[0];
    this.titleArenaIcon.innerHTML = toyIcon(meta.icon, 20);
    this.titleArenaName.textContent = tr(this.lang, meta.nameKey);
    this.titleArenaTag.textContent = tr(this.lang, meta.tagKey);
  }
  renderArenasModal(selectedId, records) {
    this.currentArenaId = selectedId;
    this.lastRecords = records;
    this.arenasGrid.innerHTML = ARENAS.map((a) => {
      const isSelected = a.id === selectedId;
      const cleared = records.arenasCleared.includes(a.id);
      const best = records.arenaBest[a.id] ?? 0;
      const statusBadge = cleared ? `<span class="arena-pill-tag cleared">${tr(this.lang, "arena_cleared_tag")}</span>` : isSelected ? `<span class="arena-pill-tag">${tr(this.lang, "arena_selected_tag")}</span>` : `<span class="arena-pill-tag">${tr(this.lang, a.tagKey)}</span>`;
      return `
        <div class="arena-card ${isSelected ? "selected" : ""}" data-arena-id="${a.id}" style="border-top: 6px solid ${a.accent};">
          <div class="arena-card-head">
            <span class="icon-slot">${toyIcon(a.icon, 24)}</span>
            ${statusBadge}
          </div>
          <div class="arena-card-title">${tr(this.lang, a.nameKey)}</div>
          <div class="arena-card-sub">${tr(this.lang, a.contractKey)}</div>
          <div class="arena-card-foot">
            <span>${tr(this.lang, "arena_best_label")}: ${best}</span>
            <button class="icon-btn mini-pill-btn arena-go-btn" style="background:${a.accent};color:#FFF;">${tr(this.lang, "arena_play_btn")}</button>
            ${cleared ? `<button type="button" class="icon-btn mini-pill-btn arena-expert-btn" title="${tr(this.lang, "expert_contract")}">${tr(this.lang, records.expertClears?.includes(a.id) ? "expert_clear" : "expert_name")}</button>` : ""}
          </div>
        </div>
      `;
    }).join("");
    this.milestoneGrid.innerHTML = MILESTONES.map((m) => {
      const unlocked = records.milestones.includes(m.id);
      return `
        <div class="milestone-card ${unlocked ? "unlocked" : ""}">
          <span class="icon-slot">${toyIcon(m.icon, 24)}</span>
          <div>
            <div class="milestone-title">${tr(this.lang, m.titleKey)}</div>
            <div class="milestone-desc">${tr(this.lang, m.descKey)}</div>
          </div>
        </div>
      `;
    }).join("");
  }
  closeArenasModal() {
    this.screenArenas.classList.add("hidden");
  }
  setScreen(screen) {
    this.screenTitle.classList.toggle("hidden", screen !== "title");
    if (screen !== "playing") {
      this.bounceTrace?.setAttribute("visibility", "hidden");
      this.damageArrow?.classList.remove("show");
    }
    this.screenPerk.classList.toggle("hidden", screen !== "perk");
    this.screenPause.classList.toggle("hidden", screen !== "paused");
    this.screenResult.classList.toggle("hidden", screen !== "gameover");
    if (screen !== "title") {
      this.screenArenas.classList.add("hidden");
    }
    if (screen === "playing") {
      this.screenHelp.classList.add("hidden");
    }
    const showHud = screen === "playing" || screen === "perk" || screen === "paused";
    this.uiRoot.classList.toggle("hidden", !showHud);
    this.reticle.style.display = screen === "playing" ? "block" : "none";
    if (screen !== "playing") this.showBubbleProgress(null);
    this.touchControls.classList.toggle("active", screen === "playing");
    if (screen !== "playing") {
      this.toastTimer = 0;
      this.toastBanner.classList.remove("show");
      this.joyPointerId = null;
      this.firePointerId = null;
      this.joyKnob.style.transform = "translate(0px, 0px)";
      this.touchBtnFire.classList.remove("pressed");
      this.cb.onTouchMove(0, 0);
      this.cb.onTouchFireChange(false);
    }
  }
  updateTitleMeta(seedLabel, isDaily, records) {
    this.lastSeedLabel = seedLabel;
    this.lastIsDaily = isDaily;
    this.lastRecords = records;
    this.titleSeedLabel.textContent = seedLabel;
    this.btnToggleSeed.textContent = tr(this.lang, isDaily ? "seed_toggle_to_random" : "seed_toggle_to_daily");
    this.titleBestScore.textContent = String(records.bestScore);
  }
  syncMuteButtons(muted) {
    this.mutedState = muted;
    this.pauseMuteIcon.innerHTML = toyIcon(muted ? "soundOff" : "soundOn", 22);
    this.btnPauseMute.textContent = tr(this.lang, muted ? "val_muted" : "val_on");
  }
  syncAimAssist(enabled) {
    this.aimAssistState = enabled;
    this.btnAimAssist.textContent = tr(this.lang, enabled ? "val_on" : "val_off");
  }
  syncSensitivity(sens) {
    this.inputSens.value = String(sens);
    this.sensVal.textContent = `${sens.toFixed(1)}x`;
  }
  updateHud(params) {
    if (this.streakEl) {
      this.streakEl.hidden = !(params.streak > 0 || params.expert);
      this.streakEl.textContent = params.streak > 0 ? `${tr(this.lang, "streak_name")} ${params.streak} · ×${params.combo}` : tr(this.lang, "expert_name");
    }
    const hpClamped = Math.max(0, Math.ceil(params.hp));
    this.hpText.textContent = String(hpClamped);
    this.hpBar.style.width = `${Math.max(0, Math.min(100, params.hp / params.maxHp * 100))}%`;
    if (params.shieldHp > 0) {
      this.shieldRow.classList.remove("hidden");
      this.shieldText.textContent = String(Math.ceil(params.shieldHp));
      this.shieldBar.style.width = `${Math.max(0, Math.min(100, params.shieldHp / 50 * 100))}%`;
    } else {
      this.shieldRow.classList.add("hidden");
    }
    if (params.speedBoostSec > 0) {
      this.speedChip.classList.remove("hidden");
      this.speedText.textContent = `${Math.ceil(params.speedBoostSec)}s`;
    } else {
      this.speedChip.classList.add("hidden");
    }
    const dashPct = Math.round(Math.max(0, Math.min(1, params.dashReadyFrac)) * 100);
    this.dashBar.style.width = `${dashPct}%`;
    this.dashText.textContent = dashPct >= 100 ? tr(this.lang, "hud_dash_ok") : `${dashPct}%`;
    this.touchBtnDash.classList.toggle("cooling", dashPct < 100);
    this.scoreEl.textContent = String(params.score);
    this.stageEl.textContent = params.stageLabel;
    if (this.lastObjectiveHtml !== params.objectiveHtml) {
      this.lastObjectiveHtml = params.objectiveHtml;
      this.objectiveEl.innerHTML = params.objectiveHtml;
    }
    if (params.specialBar) {
      this.specialBarWrap.classList.remove("hidden");
      const specHtml = `${toyIcon(params.specialBar.icon, 18)}<span>${params.specialBar.name}</span>`;
      if (this.lastSpecialHtml !== specHtml) {
        this.lastSpecialHtml = specHtml;
        this.specialName.innerHTML = specHtml;
      }
      const pct = Math.max(0, Math.min(100, Math.round(params.specialBar.frac * 100)));
      this.specialVal.textContent = `${pct}%`;
      this.specialFill.style.width = `${pct}%`;
      this.specialFill.className = `bar-fill ${params.specialBar.isCore ? "bar-core" : "bar-boss"}`;
    } else {
      this.specialBarWrap.classList.add("hidden");
    }
    if (this.lastBlaster !== params.activeBlaster) {
      this.syncActiveBlasterUi(params.activeBlaster);
    }
    for (let i = 0; i < 3; i++) {
      if (this.gaugeFills[i]) {
        this.gaugeFills[i].style.width = `${Math.round(params.ammoFracs[i] * 100)}%`;
      }
    }
    const perksKey = `${this.lang}:${params.perks.map((p) => p.id).join(",")}`;
    if (this.lastPerksKey !== perksKey) {
      this.lastPerksKey = perksKey;
      this.perksEl.innerHTML = params.perks.map((p) => `<span class="perk-chip">${toyIcon(p.icon, 16)}<span>${tr(this.lang, p.titleKey)}</span></span>`).join("");
    }
  }
  showPerkChoices(choices) {
    this.lastOfferedPerks = choices;
    this.perkGrid.innerHTML = choices.map(
      (p, idx) => `
        <button class="perk-card" data-perk-idx="${idx}">
          <div class="perk-icon">${toyIcon(p.icon, 40)}</div>
          <div class="perk-title">${tr(this.lang, p.titleKey)}</div>
          <div class="perk-desc">${tr(this.lang, p.descKey)}</div>
        </button>
      `
    ).join("");
  }
  showResult(params) {
    this.lastResultParams = params;
    this.resultBadge.innerHTML = params.victory ? `${toyIcon("crown", 20)}<span>${tr(this.lang, "res_win_badge")}</span>` : `${toyIcon("bubble", 20)}<span>${tr(this.lang, "res_lose_badge")}</span>`;
    this.resultTitle.textContent = tr(this.lang, params.victory ? "res_win_title" : "res_lose_title");
    this.resultSub.textContent = tr(this.lang, params.victory ? "res_win_sub" : "res_lose_sub");
    this.resScore.textContent = String(params.score);
    this.resPops.textContent = String(params.bubblesPopped);
    const mins = Math.floor(params.elapsedSec / 60);
    const secs = Math.floor(params.elapsedSec % 60);
    this.resTime.textContent = `${mins}:${String(secs).padStart(2, "0")}`;
    this.resRecordPill.innerHTML = params.isNewRecord ? `${toyIcon("sparkle", 18)}<span>${tr(this.lang, "res_new_record")} ${params.bestScore}</span>` : `${toyIcon("trophy", 18)}<span>${tr(this.lang, "res_best_record")} ${params.bestScore}</span>`;
    this.resSeedPill.innerHTML = `${toyIcon("dice", 18)}<span>${params.seedLabel}</span>`;
  }
  flashHit(crit = false) {
    this.hitTimer = 0.16;
    this.hitMarker.textContent = crit ? "\u2726" : "\u2715";
    this.hitMarker.classList.toggle("crit", crit);
    this.hitMarker.classList.add("show");
  }
  showDamageDirection(angle) {
    this.directionTimer = .72;
    this.damageArrow.style.setProperty("--direction", `${angle}rad`);
    this.damageArrow.classList.add("show");
  }
  flashPlayerDamage() {
    this.vignetteTimer = 0.25;
    this.damageVignette.classList.add("hit");
  }
  showToast(text, duration = 1.5) {
    this.toastBanner.textContent = text;
    this.toastBanner.classList.add("show");
    this.toastTimer = duration;
  }
  tickTimers(dt) {
    if (this.directionTimer > 0) {
      this.directionTimer -= dt;
      if (this.directionTimer <= 0) this.damageArrow.classList.remove("show");
    }
    if (this.hitTimer > 0) {
      this.hitTimer -= dt;
      if (this.hitTimer <= 0) {
        this.hitMarker.classList.remove("show");
      }
    }
    if (this.toastTimer > 0) {
      this.toastTimer -= dt;
      if (this.toastTimer <= 0) {
        this.toastBanner.classList.remove("show");
      }
    }
    if (this.vignetteTimer > 0) {
      this.vignetteTimer -= dt;
      if (this.vignetteTimer <= 0) {
        this.damageVignette.classList.remove("hit");
      }
    }
  }
};

// src/main.ts
var BubbleSquadGame = class {
  canvas;
  renderer;
  composer;
  bloomPass;
  scene;
  camera;
  timer = new THREE3.Timer();
  loader = new GLTFLoader();
  hemiLight;
  sunLight;
  rimLight;
  arena = new WorkshopArena();
  entities;
  audio = new AudioManager();
  hud;
  // Viewmodel rig attached to camera
  viewmodelGroup = new THREE3.Group();
  blasterMeshes = [null, null, null];
  recoilOffset = 0;
  swapAnim = 0;
  bobPhase = 0;
  // State & Settings
  screen = "title";
  arenaId = "workshop";
  settings = {
    lang: loadLangSync(),
    sensitivity: 1,
    aimAssist: true,
    muted: false
  };
  victory = false;
  score = 0;
  bubblesPopped = 0;
  hitsConfirmed = 0;
  elapsedSec = 0;
  titleOrbitAngle = 0;
  // Seed & Records
  isDailySeed = true;
  seedCode = getDailyDateString();
  rng = new SeededRng(hashSeedString(getDailyDateString()));
  records = {
    bestScore: 0,
    bestTimeSec: null,
    dailyDate: getDailyDateString(),
    dailyBestScore: 0,
    arenasCleared: [],
    arenaBest: {},
    milestones: [],
    totalPops: 0
  };
  // Player state
  playerPos = new THREE3.Vector3(0, 0, 15.5);
  playerVel = new THREE3.Vector3();
  playerYaw = 0;
  playerPitch = -0.05;
  playerEyeHeight = 1.65;
  playerRadius = 0.55;
  onGround = true;
  coyoteTimer = 0;
  hp = 100;
  shieldHp = 0;
  speedBoostTimer = 0;
  invulnTimer = 0;
  dashTimer = 0;
  dashCooldown = 0;
  dashDir = new THREE3.Vector3(0, 0, -1);
  // Pickups respawn timers per arena spot
  pickupRespawnTimers = [];
  // Weapons & Perks
  activeBlaster = 0;
  fireCooldown = 0;
  ammo = [100, 100, 100];
  mods = {
    trapMult: 1,
    extraBounces: 0,
    dashCooldownMult: 1,
    extraFoamPellets: 0,
    popDamageMult: 1,
    maxHp: 100
  };
  chosenPerks = [];
  offeredPerks = [];
  // Encounter state
  encounterIndex = 1;
  encounterTimer = 0;
  targetsCollected = 0;
  targetsTotal = 8;
  defenseWave2Spawned = false;
  // Input state
  keys = /* @__PURE__ */ new Set();
  touchMoveX = 0;
  touchMoveZ = 0;
  firingHeld = false;
  pointerLocked = false;
  draggingLook = false;
  dragPointerId = null;
  lastDragX = 0;
  lastDragY = 0;
  // Reusable vectors
  tmpForward = new THREE3.Vector3();
  tmpRight = new THREE3.Vector3();
  tmpConv = new THREE3.Vector3();
  tmpPlat = new THREE3.Vector3();
  tmpDir = new THREE3.Vector3();
  simAccumulator = 0;
  modelsLoaded = false;
  constructor() {
    this.canvas = document.getElementById("game-canvas");
    this.renderer = new THREE3.WebGLRenderer({ canvas: this.canvas, antialias: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.outputColorSpace = THREE3.SRGBColorSpace;
    this.renderer.toneMapping = THREE3.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.94;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE3.PCFShadowMap;
    this.scene = new THREE3.Scene();
    this.scene.background = new THREE3.Color(16049872);
    this.scene.fog = new THREE3.Fog(16049872, 36, 74);
    this.camera = new THREE3.PerspectiveCamera(72, window.innerWidth / window.innerHeight, 0.1, 110);
    this.scene.add(this.camera);
    this.hemiLight = new THREE3.HemisphereLight(16775146, 13099995, 1.12);
    this.scene.add(this.hemiLight);
    this.sunLight = new THREE3.DirectionalLight(16773590, 1.85);
    this.sunLight.position.set(14, 24, 16);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(1024, 1024);
    this.sunLight.shadow.camera.near = 2;
    this.sunLight.shadow.camera.far = 68;
    this.sunLight.shadow.camera.left = -26;
    this.sunLight.shadow.camera.right = 26;
    this.sunLight.shadow.camera.top = 26;
    this.sunLight.shadow.camera.bottom = -26;
    this.sunLight.shadow.bias = -5e-4;
    this.scene.add(this.sunLight);
    this.rimLight = new THREE3.DirectionalLight(9234654, 0.65);
    this.rimLight.position.set(-16, 12, -14);
    this.scene.add(this.rimLight);
    const vmLight = new THREE3.PointLight(16774370, 0.45, 3);
    vmLight.position.set(-0.25, 0.35, -0.2);
    this.camera.add(vmLight);
    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloomPass = new UnrealBloomPass(
      new THREE3.Vector2(window.innerWidth, window.innerHeight),
      0.11,
      0.35,
      0.95
    );
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(new OutputPass());
    this.viewmodelGroup.position.set(0.36, -0.34, -0.74);
    this.viewmodelGroup.rotation.y = 0.08;
    this.camera.add(this.viewmodelGroup);
    this.entities = new EntityManager(this.scene);
    this.hud = new HudController({
      onStart: () => this.startGame(),
      onRestart: () => this.restartGame(),
      onBackToTitle: () => this.goToTitle(),
      onResume: () => this.resume(),
      onPause: () => this.pause(),
      onToggleMute: () => {
        const muted = this.audio.toggleMute();
        this.settings.muted = muted;
        void saveSettings(this.settings);
        return muted;
      },
      onToggleAimAssist: () => {
        this.settings.aimAssist = !this.settings.aimAssist;
        void saveSettings(this.settings);
        return this.settings.aimAssist;
      },
      onSensitivityChange: (sens) => {
        this.settings.sensitivity = sens;
        void saveSettings(this.settings);
      },
      onToggleSeedMode: () => this.toggleSeedMode(),
      onToggleLang: () => this.setLang(this.settings.lang === "zh-TW" ? "en" : "zh-TW"),
      onSelectArena: (id, startImmediately, expert = false) => {
        this.expert = Boolean(expert && this.records.arenasCleared.includes(id));
        void this.selectArena(id).then(() => {
          if (startImmediately) this.startGame();
        });
      },
      onSelectBlaster: (id) => this.selectBlaster(id),
      onChoosePerk: (idx) => this.choosePerk(idx),
      onTouchMove: (x, z) => {
        this.touchMoveX = x;
        this.touchMoveZ = z;
      },
      onTouchFireChange: (firing) => {
        this.firingHeld = firing;
        if (firing) {
          this.audio.unlockAndStartBgm();
          this.tryFire();
        }
      },
      onTouchDash: () => {
        this.audio.unlockAndStartBgm();
        this.tryDash();
      },
      onTouchJump: () => {
        this.audio.unlockAndStartBgm();
        this.tryJump();
      },
      onTouchSwitchWeapon: () => {
        this.audio.unlockAndStartBgm();
        this.selectBlaster((this.activeBlaster + 1) % 3);
      }
    });
    this.hud.applyLanguage(this.settings.lang);
    this.hud.syncAimAssist(this.settings.aimAssist);
    this.hud.syncSensitivity(this.settings.sensitivity);
    this.bindEvents();
    this.registerWindowHandle();
    void this.initAsync();
  }
  getArenaMeta() {
    return ARENAS.find((a) => a.id === this.arenaId) ?? ARENAS[0];
  }
  getCurrentEncounterDef() {
    const meta = this.getArenaMeta();
    return meta.encounters[this.encounterIndex - 1] ?? meta.encounters[0];
  }
  getSeedLabel() {
    const prefix = tr(this.settings.lang, this.isDailySeed ? "seed_daily" : "seed_random");
    return `${prefix} #${this.seedCode}`;
  }
  async initAsync() {
    await Promise.all([
      this.arena.preloadProps(this.loader).then(() => this.arena.build(this.scene, this.loader, this.arenaId)),
      this.entities.loadModels(this.loader).then(() => {
        this.modelsLoaded = true;
      }),
      loadBestRecords().then((r) => {
        this.records = r;
      }),
      loadSettings().then((s) => {
        this.settings = s;
        this.audio.setMuted(s.muted);
        this.hud.syncMuteButtons(s.muted);
        this.hud.syncAimAssist(s.aimAssist);
        this.hud.syncSensitivity(s.sensitivity);
        this.hud.applyLanguage(s.lang);
      })
    ]);
    this.applyAtmosphere(this.arenaId);
    this.setupViewmodels();
    this.hud.updateTitleMeta(this.getSeedLabel(), this.isDailySeed, this.records);
    this.hud.syncSelectedArenaPill(this.arenaId);
    this.hud.setScreen("title");
    for (const id of ["btn-start", "btn-arenas"]) {
      document.getElementById(id).disabled = false;
    }
    this.syncWindowState();
    this.timer.reset();
    this.loop(performance.now());
  }
  applyAtmosphere(id) {
    const atm = ARENA_ATMOSPHERE[id];
    this.scene.background = new THREE3.Color(atm.bgHex);
    this.scene.fog = new THREE3.Fog(atm.fogHex, atm.fogNear, atm.fogFar);
    this.hemiLight.color.setHex(atm.hemiSky);
    this.hemiLight.groundColor.setHex(atm.hemiGround);
    this.hemiLight.intensity = atm.hemiInt;
    this.sunLight.color.setHex(atm.sunColor);
    this.sunLight.intensity = atm.sunInt;
    this.rimLight.color.setHex(atm.rimColor);
    this.rimLight.intensity = atm.rimInt;
  }
  async selectArena(id) {
    this.arenaId = id;
    this.hud.syncSelectedArenaPill(id);
    this.entities.clearAll();
    if (this.modelsLoaded) {
      await this.arena.build(this.scene, this.loader, id);
      this.applyAtmosphere(id);
      this.composer.render();
    }
    this.syncWindowState();
  }
  setLang(lang) {
    this.settings.lang = lang;
    saveLangSync(lang);
    void saveSettings(this.settings);
    this.hud.updateTitleMeta(this.getSeedLabel(), this.isDailySeed, this.records);
    this.hud.applyLanguage(lang);
    if (this.screen === "playing" || this.screen === "paused" || this.screen === "perk") {
      this.updateHud();
    }
    this.syncWindowState();
  }
  setupViewmodels() {
    const names = ["blaster_fast", "blaster_bounce", "blaster_foam"];
    names.forEach((name, idx) => {
      const tpl = this.entities.templates.get(name);
      if (!tpl) return;
      const clone = tpl.clone(true);
      clone.scale.setScalar(0.82);
      clone.visible = idx === this.activeBlaster;
      this.viewmodelGroup.add(clone);
      this.blasterMeshes[idx] = clone;
    });
  }
  bindEvents() {
    window.addEventListener("resize", () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
      this.composer.setSize(w, h);
      this.bloomPass.setSize(w, h);
    });
    this.canvas.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    window.addEventListener("keydown", (e) => {
      const k = e.key.toUpperCase();
      this.keys.add(e.code);
      this.keys.add(k);
      if (this.screen === "perk") {
        if (k === "1" || e.code === "Digit1") this.choosePerk(0);
        else if (k === "2" || e.code === "Digit2") this.choosePerk(1);
        else if (k === "3" || e.code === "Digit3") this.choosePerk(2);
        return;
      }
      if (e.code === "Escape") {
        if (this.screen === "playing") this.pause();
        else if (this.screen === "paused") this.resume();
        return;
      }
      if (this.screen !== "playing") return;
      if (e.code === "Digit1" || k === "1") this.selectBlaster(0);
      else if (e.code === "Digit2" || k === "2") this.selectBlaster(1);
      else if (e.code === "Digit3" || k === "3") this.selectBlaster(2);
      else if (e.code === "KeyQ" || k === "Q") this.selectBlaster((this.activeBlaster + 2) % 3);
      else if (e.code === "KeyE" || k === "E") this.selectBlaster((this.activeBlaster + 1) % 3);
      else if (e.code === "Space" || k === " ") {
        e.preventDefault();
        this.tryJump();
      } else if (e.code === "ShiftLeft" || e.code === "ShiftRight" || k === "SHIFT") {
        this.tryDash();
      } else if (e.code === "KeyF" || k === "F") {
        this.firingHeld = true;
      }
    });
    window.addEventListener("keyup", (e) => {
      const k = e.key.toUpperCase();
      this.keys.delete(e.code);
      this.keys.delete(k);
      if (e.code === "KeyF" || k === "F") {
        this.firingHeld = false;
      }
    });
    window.addEventListener("wheel", (e) => {
      if (this.screen !== "playing") return;
      const dir = e.deltaY > 0 ? 1 : 2;
      this.selectBlaster((this.activeBlaster + dir) % 3);
    });
    document.addEventListener("pointerlockchange", () => {
      this.pointerLocked = document.pointerLockElement === this.canvas;
    });
    this.canvas.addEventListener("pointerdown", (e) => {
      if (this.screen !== "playing") return;
      this.audio.unlockAndStartBgm();
      if (e.pointerType === "mouse") {
        if (e.button === 0) {
          this.firingHeld = true;
          this.tryFire();
          if (!this.pointerLocked && this.canvas.requestPointerLock) {
            try {
              const maybePromise = this.canvas.requestPointerLock();
              if (maybePromise && typeof maybePromise.catch === "function") {
                maybePromise.catch(() => {
                });
              }
            } catch {
            }
          }
        }
        this.draggingLook = true;
        this.dragPointerId = e.pointerId;
        this.lastDragX = e.clientX;
        this.lastDragY = e.clientY;
      } else if (e.pointerType === "touch") {
        if (this.dragPointerId === null) {
          this.draggingLook = true;
          this.dragPointerId = e.pointerId;
          this.lastDragX = e.clientX;
          this.lastDragY = e.clientY;
        }
      }
    });
    window.addEventListener("pointermove", (e) => {
      if (this.screen !== "playing") return;
      if (this.pointerLocked) {
        this.applyLookDelta(e.movementX, e.movementY);
      } else if (this.draggingLook && e.pointerId === this.dragPointerId) {
        const dx = e.clientX - this.lastDragX;
        const dy = e.clientY - this.lastDragY;
        this.lastDragX = e.clientX;
        this.lastDragY = e.clientY;
        this.applyLookDelta(dx * 1.45, dy * 1.45);
      }
    });
    const endPointer = (e) => {
      if (e.pointerType === "mouse" && e.button === 0) this.firingHeld = false;
      if (e.pointerId === this.dragPointerId) {
        this.draggingLook = false;
        this.dragPointerId = null;
      }
    };
    window.addEventListener("pointerup", endPointer);
    window.addEventListener("pointercancel", endPointer);
    this.canvas.addEventListener("contextmenu", (e) => e.preventDefault());
  }
  applyLookDelta(dx, dy) {
    const sens = 32e-4 * this.settings.sensitivity;
    this.playerYaw -= dx * sens;
    this.playerPitch = THREE3.MathUtils.clamp(this.playerPitch - dy * sens, -1.25, 1.25);
  }
  toggleSeedMode() {
    this.isDailySeed = !this.isDailySeed;
    this.seedCode = this.isDailySeed ? getDailyDateString() : String(Math.floor(1e5 + Math.random() * 9e5));
    this.hud.updateTitleMeta(this.getSeedLabel(), this.isDailySeed, this.records);
  }
  startGame() {
    this.audio.unlockAndStartBgm();
    this.resetRunState();
    this.screen = "playing";
    this.hud.setScreen("playing");
    setTouchGamepadActive(true, (dx, dy) => this.applyLookDelta(dx * 1.5, dy * 1.5));
    this.startEncounter(1);
    this.syncWindowState();
  }
  restartGame() {
    this.startGame();
  }
  goToTitle() {
    this.exitPointerLockSafe();
    this.entities.clearAll();
    this.screen = "title";
    this.expert = false;
    this.hud.setScreen("title");
    this.hud.updateTitleMeta(this.getSeedLabel(), this.isDailySeed, this.records);
    setTouchGamepadActive(false);
    this.syncWindowState();
  }
  pause() {
    if (this.screen !== "playing") return;
    this.exitPointerLockSafe();
    this.firingHeld = false;
    this.screen = "paused";
    this.hud.setScreen("paused");
    setTouchGamepadActive(false);
    this.syncWindowState();
  }
  resume() {
    if (this.screen !== "paused") return;
    this.screen = "playing";
    this.hud.setScreen("playing");
    setTouchGamepadActive(true, (dx, dy) => this.applyLookDelta(dx * 1.5, dy * 1.5));
    this.syncWindowState();
  }
  exitPointerLockSafe() {
    try {
      if (document.pointerLockElement) document.exitPointerLock();
    } catch {
    }
    this.pointerLocked = false;
  }
  resetRunState() {
    this.bubbleFocus = null;
    this.bubbleFocusUntil = 0;
    this.entities.clearAll();
    this.rng = new SeededRng(hashSeedString(`${this.arenaId}:${this.seedCode}`));
    this.victory = false;
    this.score = 0;
    this.noHitStreak = 0;
    this.traceFrame = 0;
    this.bubblesPopped = 0;
    this.hitsConfirmed = 0;
    this.elapsedSec = 0;
    this.playerPos.set(0, 0, 15.5);
    this.playerVel.set(0, 0, 0);
    this.playerYaw = 0;
    this.playerPitch = -0.04;
    this.onGround = true;
    this.invulnTimer = 0;
    this.shieldHp = 0;
    this.speedBoostTimer = 0;
    this.dashTimer = 0;
    this.dashCooldown = 0;
    this.mods = {
      trapMult: 1,
      extraBounces: 0,
      dashCooldownMult: 1,
      extraFoamPellets: 0,
      popDamageMult: 1,
      maxHp: 100
    };
    this.hp = this.mods.maxHp;
    this.chosenPerks = [];
    this.offeredPerks = [];
    this.ammo = [100, 100, 100];
    this.selectBlaster(0);
    this.firingHeld = false;
    this.touchMoveX = 0;
    this.touchMoveZ = 0;
    this.keys.clear();
  }
  selectBlaster(id) {
    this.hud.reticle.dataset.blaster = String(id);
    if (id !== 1) this.hud.bounceTrace?.setAttribute("visibility", "hidden");
    if (this.activeBlaster !== id) {
      this.activeBlaster = id;
      this.swapAnim = 1;
    }
    for (let i = 0; i < 3; i++) {
      const m = this.blasterMeshes[i];
      if (m) m.visible = i === this.activeBlaster;
    }
  }
  hasPerk(id) {
    return this.chosenPerks?.some((p) => p.id === id) ?? false;
  }
  comboMultiplier() {
    return 1 + Math.min(1, Math.floor((this.noHitStreak ?? 0) / (this.hasPerk("quick_combo") ? 2 : 3)) * .25);
  }
  pickupKind(kind) {
    return this.expert && kind === "heal" ? "ammo" : kind;
  }
  armorForContract(enemy) {
    if (!this.expert || !enemy?.shieldAura) return;
    enemy.foamShieldHp = 55;
    enemy.foamShieldTimer = Infinity;
    enemy.shieldAura.visible = true;
  }
  spawnArenaPickups() {
    const kinds = ["ammo", "speed", "shield", "heal"];
    this.pickupRespawnTimers = this.arena.pickupSpots.map(() => 0);
    this.arena.pickupSpots.forEach(([px, py, pz], idx) => {      this.entities.spawnPickup(this.pickupKind(kinds[idx % kinds.length]), px, py, pz, idx);
    });
  }
  startEncounter(index) {
    const meta = this.getArenaMeta();
    const clampedIndex = THREE3.MathUtils.clamp(index, 1, meta.encounters.length);
    this.encounterIndex = clampedIndex;
    this.entities.clearAll();
    this.defenseWave2Spawned = false;
    const def = meta.encounters[clampedIndex - 1];
    this.encounterTimer = def.timeLimit ?? 0;
    this.targetsCollected = 0;
    this.hp = Math.min(this.mods.maxHp, this.hp + 15);
    this.spawnArenaPickups();
    const toastText = def.kind === "scavenger" ? tr(this.settings.lang, "toast_duck") : def.kind === "defense" ? tr(this.settings.lang, "toast_defense") : def.kind === "boss" ? tr(this.settings.lang, "toast_boss") : def.kind === "foundry_boss" ? tr(this.settings.lang, "toast_foundry_boss") : def.kind === "rescue" ? tr(this.settings.lang, "toast_rescue") : def.kind === "ricochet" ? tr(this.settings.lang, "toast_ricochet") : def.kind === "escort" ? tr(this.settings.lang, "toast_escort") : def.kind === "theatre" ? tr(this.settings.lang, "toast_theatre") : tr(this.settings.lang, "toast_stage", { n: clampedIndex });
    const bubbleIntro = meta.id === "workshop" && clampedIndex === 1;
    this.hud.showToast(bubbleIntro ? (this.settings.lang === "en" ? "Trap it, then shoot the bubble!" : "包住玩具，再射爆泡泡！") : toastText, bubbleIntro ? 2.8 : 1.8);
    if (bubbleIntro) {
      // Front group demonstrates a four-shot chain with the starter blaster; standard enemies are unchanged.
      const intro = this.entities.spawnEnemy("spinner", 0, 2, this.arena.getFloorHeightAt(0, 2, 5));
      intro.hp = intro.maxHp = 68;
      intro.introTrapScale = 1.6;
      intro.introWaitUntil = this.elapsedSec + 15;
      for (const x of [-2.0, 2.0]) {
        const buddy = this.entities.spawnEnemy("micro_toy", x, 1, this.arena.getFloorHeightAt(x, 1, 5));
        buddy.hp = buddy.maxHp = 18;
        buddy.introWaitUntil = intro.introWaitUntil;
      }
      for (const x of [-6.5, 6.5]) {
        this.entities.spawnEnemy("hopper", x, -9.5, this.arena.getFloorHeightAt(x, -9.5, 5));
      }
    } else if (def.kind === "scavenger") {
      this.targetsTotal = 8;
      for (let i = 0; i < this.targetsTotal; i++) {
        this.entities.spawnTargetDuck(i / this.targetsTotal, i % 2 === 0 ? 1 : -1);
      }
      if (def.wave) this.spawnWaveList(def.wave);
    } else if (def.kind === "defense") {
      this.entities.showDefenseCore(0, 0, 0);
      if (def.wave) this.spawnWaveList(def.wave);
    } else if (def.kind === "rescue") {
      const spots = this.arena.rescueSpots;
      const count = clampedIndex === 1 ? spots.length : Math.min(4, spots.length);
      for (let i = 0; i < count; i++) {
        const s = spots[i];
        this.entities.spawnRescueCapsule(s.x, s.y, s.z, s.platformIdx ?? -1);
      }
      if (def.wave) this.spawnWaveList(def.wave);
    } else if (def.kind === "ricochet") {
      if (clampedIndex === 1) {
        this.arena.resetGate();
        for (const sw of this.arena.ricochetSwitchSpots) {
          if (sw.room === 1) this.entities.spawnRicochetSwitch(sw.x, sw.y, sw.z, 1);
        }
        if (def.wave) this.spawnWaveList(def.wave, (x, z) => z > 1.5);
      } else {
        this.arena.openGate();
        for (const sw of this.arena.ricochetSwitchSpots) {
          if (sw.room === 2) this.entities.spawnRicochetSwitch(sw.x, sw.y, sw.z, 2);
        }
        if (def.wave) this.spawnWaveList(def.wave, (x, z) => z < -1.5);
      }
    } else if (def.kind === "escort") {
      const startPos = new THREE3.Vector3();
      const startYaw = { value: 0 };
      this.arena.sampleTrainTrack(0, startPos, startYaw);
      this.entities.spawnToyTrain(startPos, startYaw.value);
      if (def.wave) this.spawnWaveList(def.wave);
    } else if (def.kind === "theatre") {
      const [cx, cy, cz] = this.arena.curtainPumpPos;
      this.entities.showDefenseCore(cx, cy, cz);
      for (const [sx, sy, sz] of this.arena.stagePropSpots) {
        this.entities.spawnStageProp(sx, sy, sz);
      }
      if (def.wave) this.spawnWaveList(def.wave);
    } else if (def.kind === "boss") {
      const boss = this.entities.spawnEnemy("boss", 0, -6.5);
      boss.stateTimer = 1.6;
      this.audio.play("boss_spring", 0.02);
    } else if (def.kind === "foundry_boss") {
      const boss = this.entities.spawnEnemy("foundry_boss", 0, -8.5);
      boss.stateTimer = 1.5;
      this.updateFoundryBossVisuals(boss);
      this.audio.play("boss_spring", 0.02);
    } else if (def.wave) {
      this.spawnWaveList(def.wave);
    }
    if (this.expert) for (const enemy of this.entities.enemies) this.armorForContract(enemy);
    if (this.modelsLoaded) {
      this.composer.render();
    }
    this.syncWindowState();
  }
  spawnWaveList(kinds, spotFilter) {
    const rawSpots = this.arena.spawnSpots.length > 0 ? this.arena.spawnSpots : [[-6.5, -9.5], [6.5, -9.5], [0, -13.5]];
    const filtered = spotFilter ? rawSpots.filter(([sx, sz]) => spotFilter(sx, sz)) : rawSpots;
    const spots = filtered.length > 0 ? filtered : rawSpots;
    const shuffled = this.rng.shuffle(spots);
    kinds.forEach((kind, i) => {
      const [sx, sz] = shuffled[i % shuffled.length];
      const x = sx + this.rng.range(-0.9, 0.9);
      const z = sz + this.rng.range(-0.9, 0.9);
      const fy = this.arena.getFloorHeightAt(x, z, 5);      this.armorForContract(this.entities.spawnEnemy(kind, x, z, fy));
    });
  }
  unlockMilestone(id) {
    if (this.records.milestones.includes(id)) return;
    this.records.milestones.push(id);
    const msDef = MILESTONES.find((m) => m.id === id);
    if (msDef) {
      this.hud.showToast(
        tr(this.settings.lang, "toast_milestone", { name: tr(this.settings.lang, msDef.titleKey) }),
        1.8
      );
    }
    void saveBestRecords(this.records);
  }
  onEncounterCleared() {
    const meta = this.getArenaMeta();
    this.score += 350 * this.encounterIndex;
    if (this.encounterIndex === 1) {
      this.unlockMilestone("first_pop");
    }
    if (this.encounterIndex >= meta.encounters.length) {
      this.finishGame(true);
      return;
    }
    const available = PERK_POOL.filter((p) => !this.chosenPerks.some((c) => c.id === p.id));
    const pool = available.length >= 3 ? available : PERK_POOL;
    this.offeredPerks = this.rng.shuffle(pool).slice(0, 3);
    this.hud.showPerkChoices(this.offeredPerks);
    this.exitPointerLockSafe();
    this.firingHeld = false;
    this.screen = "perk";
    this.hud.setScreen("perk");
    setTouchGamepadActive(false);
    this.audio.play("perk_select", 0.02);
    this.syncWindowState();
  }
  choosePerk(index) {
    if (this.screen !== "perk") return;
    const perk = this.offeredPerks[index] ?? this.offeredPerks[0];
    if (!perk) return;
    this.chosenPerks.push(perk);
    switch (perk.id) {
      case "fast_trap":
        this.mods.trapMult *= 1.38;
        break;
      case "super_bounce":
        this.mods.extraBounces += 2;
        break;
      case "turbo_dash":
        this.mods.dashCooldownMult *= 0.65;
        break;
      case "wide_foam":
        this.mods.extraFoamPellets += 2;
        break;
      case "chain_pop":
        this.mods.popDamageMult *= 1.45;
        break;
      case "sponge_shield":
        this.mods.maxHp += 25;
        this.hp = Math.min(this.mods.maxHp, this.hp + 40);
        break;
    }
    this.audio.play("perk_select", 0.05);
    this.screen = "playing";
    this.hud.setScreen("playing");
    setTouchGamepadActive(true, (dx, dy) => this.applyLookDelta(dx * 1.5, dy * 1.5));
    this.startEncounter(this.encounterIndex + 1);
  }
  finishGame(victory) {
    this.exitPointerLockSafe();
    this.firingHeld = false;
    this.victory = victory;
    this.screen = "gameover";
    setTouchGamepadActive(false);
    this.audio.play(victory ? "victory" : "defeat", 0);
    const isNewRecord = this.score > this.records.bestScore;
    if (isNewRecord) this.records.bestScore = this.score;
    const prevArenaBest = this.records.arenaBest[this.arenaId] ?? 0;
    if (this.score > prevArenaBest) this.records.arenaBest[this.arenaId] = this.score;
    this.records.totalPops += this.bubblesPopped;
    if (this.records.totalPops >= 50) {
      this.unlockMilestone("bubble_master");
    }
    if (victory) {
      if (this.expert) {
        this.records.expertClears ??= [];
        if (!this.records.expertClears.includes(this.arenaId)) this.records.expertClears.push(this.arenaId);
      }
      if (!this.records.arenasCleared.includes(this.arenaId)) {
        this.records.arenasCleared.push(this.arenaId);
      }
      if (this.arenaId === "conveyor_tower") this.unlockMilestone("tower_climber");
      if (this.arenaId === "neon_arcade") this.unlockMilestone("neon_champion");
      if (this.arenaId === "moon_lab") this.unlockMilestone("moon_walker");
      if (this.arenaId === "bubble_foundry") this.unlockMilestone("foundry_hero");
      if (this.arenaId === "spinning_tower") this.unlockMilestone("tower_rescuer");
      if (this.arenaId === "mirror_pinball") this.unlockMilestone("pinball_wizard");
      if (this.arenaId === "track_train") this.unlockMilestone("train_guardian");
      if (this.arenaId === "clockwork_theatre") this.unlockMilestone("theatre_director");
      if (this.records.bestTimeSec === null || this.elapsedSec < this.records.bestTimeSec) {
        this.records.bestTimeSec = Math.round(this.elapsedSec);
      }
    }
    if (this.isDailySeed && this.score > this.records.dailyBestScore) {
      this.records.dailyBestScore = this.score;
    }
    void saveBestRecords(this.records);
    this.hud.showResult({
      victory,
      score: this.score,
      bubblesPopped: this.bubblesPopped,
      elapsedSec: this.elapsedSec,
      seedLabel: this.getSeedLabel(),
      bestScore: this.records.bestScore,
      isNewRecord
    });
    this.hud.setScreen("gameover");
    this.syncWindowState();
  }
  tryJump() {
    if (this.onGround || this.coyoteTimer > 0) {
      this.playerVel.y = this.getArenaMeta().jumpVel;
      this.onGround = false;
      this.coyoteTimer = 0;
      this.audio.play("jump", 0.08);
    }
  }
  tryDash() {
    if (this.dashCooldown > 0) return;
    this.dashCooldown = 2.1 * this.mods.dashCooldownMult;
    this.dashTimer = 0.22;
    this.invulnTimer = Math.max(this.invulnTimer, 0.34);
    this.computeMoveDir(this.dashDir);
    if (this.dashDir.lengthSq() < 0.01) {
      this.dashDir.set(-Math.sin(this.playerYaw), 0, -Math.cos(this.playerYaw));
    }
    this.audio.play("dash", 0.08);
  }
  computeMoveDir(out) {
    let moveZ = 0;
    let moveX = 0;
    if (this.keys.has("KeyW") || this.keys.has("W") || this.keys.has("ArrowUp")) moveZ += 1;
    if (this.keys.has("KeyS") || this.keys.has("S") || this.keys.has("ArrowDown")) moveZ -= 1;
    if (this.keys.has("KeyA") || this.keys.has("A") || this.keys.has("ArrowLeft")) moveX -= 1;
    if (this.keys.has("KeyD") || this.keys.has("D") || this.keys.has("ArrowRight")) moveX += 1;
    moveX += this.touchMoveX;
    moveZ += this.touchMoveZ;
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads[0];
    if (pad) {
      const lx = Math.abs(pad.axes[0] ?? 0) > 0.18 ? pad.axes[0] : 0;
      const ly = Math.abs(pad.axes[1] ?? 0) > 0.18 ? pad.axes[1] : 0;
      moveX += lx;
      moveZ -= ly;
    }
    this.tmpForward.set(-Math.sin(this.playerYaw), 0, -Math.cos(this.playerYaw));
    this.tmpRight.set(Math.cos(this.playerYaw), 0, -Math.sin(this.playerYaw));
    out.set(0, 0, 0).addScaledVector(this.tmpForward, moveZ).addScaledVector(this.tmpRight, moveX);
    if (out.lengthSq() > 1) out.normalize();
  }
  pollHardwareGamepad(dt) {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads[0];
    if (!pad || this.screen !== "playing") return;
    const rx = Math.abs(pad.axes[2] ?? 0) > 0.18 ? pad.axes[2] : 0;
    const ry = Math.abs(pad.axes[3] ?? 0) > 0.18 ? pad.axes[3] : 0;
    if (rx !== 0 || ry !== 0) {
      this.applyLookDelta(rx * 650 * dt, ry * 480 * dt);
    }
    if (pad.buttons[7]?.pressed || pad.buttons[5]?.pressed) {
      this.tryFire();
    }
    if (pad.buttons[0]?.pressed) this.tryJump();
    if (pad.buttons[1]?.pressed || pad.buttons[4]?.pressed) this.tryDash();
  }
  getFireDirection(out) {
    this.camera.updateMatrixWorld(true);
    this.camera.getWorldDirection(out);
    if (this.settings.aimAssist) {
      const eye = new THREE3.Vector3(this.playerPos.x, this.playerPos.y + this.playerEyeHeight, this.playerPos.z);
      let bestDir = null;
      let bestDot = 0.945;
      const checkTarget = (tx, ty, tz) => {
        const toT = new THREE3.Vector3(tx - eye.x, ty - eye.y, tz - eye.z);
        const dist = toT.length();
        if (dist > 36 || dist < 0.5) return;
        toT.divideScalar(dist);
        const dot = toT.dot(out);
        if (dot > bestDot) {
          bestDot = dot;
          bestDir = toT;
        }
      };
      for (const e of this.entities.enemies) {
        if (!e.alive) continue;
        checkTarget(e.pos.x, e.pos.y + e.height * 0.55, e.pos.z);
      }
      for (const d of this.entities.ducks) {
        if (!d.alive) continue;
        checkTarget(d.pos.x, d.pos.y + 0.7, d.pos.z);
      }
      if (bestDir) {
        out.lerp(bestDir, 0.62).normalize();
      }
    }
    return out;
  }
  redirectOnMirror(projectile, mb) {
    projectile.vel.reflect(mb.normal);
    projectile.vel.y *= .25;
    const speed = Math.max(25, projectile.vel.length());
    projectile.vel.normalize().multiplyScalar(speed);
    const spot = this.arena.ricochetSwitchSpots[mb.targetSwitchIdx];
    const target = spot && this.entities.ricochetSwitches.find((sw) =>
      !sw.activated && Math.hypot(sw.pos.x - spot.x, sw.pos.z - spot.z) < .8);
    if (target) {
      const heading = target.pos.clone().sub(projectile.pos).normalize().multiplyScalar(speed);
      projectile.vel.lerp(heading, .72).normalize().multiplyScalar(speed);
    }
  }
  redirectOnSurface(projectile, normal) {
    projectile.vel.reflect(normal).multiplyScalar(.92);
    if (projectile.fromEnemy) return;
    const target = this.entities.findNearestEnemy(projectile.pos, -1, 16);
    if (target) {
      const dir = new THREE3.Vector3(target.pos.x - projectile.pos.x,
        target.pos.y + target.height * .55 - projectile.pos.y, target.pos.z - projectile.pos.z);
      projectile.vel.lerp(dir.normalize().multiplyScalar(projectile.vel.length()), .58);
    }
  }
  updateBouncePreview() {
    const svg = this.hud.bounceTrace;
    if (!svg || this.screen !== "playing" || this.activeBlaster !== 1 || this.ammo[1] < BLASTERS[1].cost) {
      svg?.setAttribute("visibility", "hidden");
      return;
    }
    if ((this.traceFrame++ % 4) !== 0) return;
    this.camera.updateMatrixWorld(true);
    const spec = BLASTERS[1], pos = new THREE3.Vector3(.24, -.18, -.7).applyMatrix4(this.camera.matrixWorld);
    const vel = this.getFireDirection(new THREE3.Vector3()).multiplyScalar(spec.speed);
    vel.y += 2.2;
    const trace = { pos, vel };
    let banked = false, after = 0;
    const N = 1 / 60, segments = [[], []];
    const addSample = () => {
      const pt = pos.clone().project(this.camera);
      if (pt.z <= 1 && pt.z >= -1 && Math.abs(pt.x) < 3 && Math.abs(pt.y) < 3) {
        segments[Number(banked)].push(`${((pt.x + 1) * 500).toFixed(1)},${((1 - pt.y) * 500).toFixed(1)}`);
      }
    };
    addSample();
    for (let step = 1; step <= 108; step++) {
      if (!banked) vel.y -= 13.5 * N;
      pos.addScaledVector(vel, N);
      const mirror = this.arena.collideMirrorBumper(pos, spec.radius, true);
      const normal = mirror ? null : this.arena.collideSphere(pos, spec.radius);
      if (mirror || normal) {
        addSample();
        if (banked) break;
        banked = true;
        addSample();
        if (mirror) this.redirectOnMirror(trace, mirror);
        else this.redirectOnSurface(trace, normal);
      } else if (step % 4 === 0) addSample();
      if (banked && ++after >= 27) break;
    }
    for (let i = 0; i < 2; i++) svg.children[i].setAttribute("points", segments[i].join(" "));
    svg.setAttribute("visibility", segments[0].length > 1 ? "visible" : "hidden");
  }
  tryFire() {
    if (this.fireCooldown > 0) return;
    const spec = BLASTERS[this.activeBlaster];
    if (spec.cost > 0 && this.ammo[this.activeBlaster] < spec.cost) {
      return;
    }
    const rateScale = this.speedBoostTimer > 0 ? 0.65 : 1;
    this.fireCooldown = spec.cooldown * rateScale * (this.hasPerk("rapid_valve") ? .82 : 1);
    if (spec.cost > 0) {
      this.ammo[this.activeBlaster] = Math.max(0, this.ammo[this.activeBlaster] - spec.cost);
    }
    this.recoilOffset = 0.14;
    const sfxKey = this.activeBlaster === 0 ? "shoot_fast" : this.activeBlaster === 1 ? "shoot_bounce" : "shoot_foam";
    this.audio.play(sfxKey, 0.1);
    this.getFireDirection(this.tmpDir);
    const origin = new THREE3.Vector3(0.24, -0.18, -0.7).applyMatrix4(this.camera.matrixWorld);
    const pelletCount = this.activeBlaster === 2 ? spec.pelletCount + this.mods.extraFoamPellets : spec.pelletCount;
    const bounces = spec.maxBounces > 0 ? spec.maxBounces + this.mods.extraBounces : 0;
    for (let i = 0; i < pelletCount; i++) {
      const dir = this.tmpDir.clone();
      if (pelletCount > 1) {
        const fan = (i / (pelletCount - 1) - 0.5) * 2;
        dir.x += Math.cos(this.playerYaw) * fan * spec.spreadRad;
        dir.z -= Math.sin(this.playerYaw) * fan * spec.spreadRad;
        dir.y += (Math.random() - 0.5) * spec.spreadRad * 0.45;
        dir.normalize();
      } else if (spec.spreadRad > 0) {
        dir.x += (Math.random() - 0.5) * spec.spreadRad;
        dir.y += (Math.random() - 0.5) * spec.spreadRad;
        dir.normalize();
      }
      const vel = dir.multiplyScalar(spec.speed);
      if (this.activeBlaster === 1) vel.y += 2.2;
      this.entities.spawnProjectile({
        origin,
        vel,
        radius: spec.radius,
        color: spec.color,
        damage: spec.damage,
        trapPower: spec.trapPower * this.mods.trapMult,
        popMultiplier: spec.popMultiplier * this.mods.popDamageMult,
        bouncesLeft: bounces,
        blasterId: this.activeBlaster,
        friendlyFoam: this.activeBlaster === 2 && i === Math.floor(pelletCount / 2) && this.hasPerk("foam_skates"),
        maxAge: this.activeBlaster === 2 ? 0.62 + (this.mods.extraFoamPellets > 0 ? 0.22 : 0) : 2.8
      });
    }
  }
  damagePlayer(amount, source) {
    if (this.invulnTimer > 0 || this.screen !== "playing") return;
    this.noHitStreak = 0;
    let remaining = amount * (this.hasPerk("hard_shell") ? .8 : 1);
    if (source) {
      const dx = source.x - this.playerPos.x, dz = source.z - this.playerPos.z;
      if (Math.hypot(dx, dz) > .001) {
        const fwd = dx * -Math.sin(this.playerYaw) + dz * -Math.cos(this.playerYaw);
        const right = dx * Math.cos(this.playerYaw) - dz * Math.sin(this.playerYaw);
        if (fwd < Math.abs(right) * 1.25) this.hud.showDamageDirection?.(Math.atan2(right, fwd));
      }
    }
    if (this.shieldHp > 0) {
      const absorbed = Math.min(this.shieldHp, remaining);
      this.shieldHp -= absorbed;
      remaining -= absorbed;
    }
    if (remaining > 0) {
      this.hp = Math.max(0, this.hp - remaining);
      this.hud.flashPlayerDamage();
      this.audio.play("player_hit", 0.05);
    } else {
      this.audio.play("shield_clonk", 0.08);
    }
    this.invulnTimer = 0.85;
    if (this.hp <= 0) {
      this.finishGame(false);
    }
  }
  damageEnemy(e, damage, trapGain, popMult, isCrit = false, blaster = -1, ricochet = false) {
    if (!e.alive) return;
    e.hurtTimer = 0.22;
    this.hitsConfirmed++;
    if (e.foamShieldHp > 0 && e.foamShieldTimer > 0 && e.trappedTimer <= 0) {
      const absorbed = Math.min(e.foamShieldHp, damage);
      e.foamShieldHp -= absorbed;
      this.audio.play("shield_clonk", 0.08);
      this.hud.flashHit(false);
      if (e.foamShieldHp <= 0) {
        e.foamShieldTimer = 0;
        e.shieldAura.visible = false;
        this.entities.spawnPopBurst(
          new THREE3.Vector3(e.pos.x, e.pos.y + e.height * 0.55, e.pos.z),
          8177406,
          10
        );
      }
      const leftover = damage - absorbed;
      if (leftover <= 0) return;
      damage = leftover;
    }
    this.bubbleFocus = e;
    this.bubbleFocusUntil = this.elapsedSec + 1.7;
    let finalDmg = damage;
    let burstPop = false;
    if (e.trappedTimer > 0) {
      finalDmg *= popMult;
      e.trappedTimer = 0;
      e.trapMeter = 0;
      e.bubbleShell.visible = false;
      burstPop = true;
      this.bubblesPopped++;
      this.score += 75;
      this.audio.play("bubble_pop", 0.12);
      this.entities.spawnPopBurst(
        new THREE3.Vector3(e.pos.x, e.pos.y + e.height * 0.55, e.pos.z),
        5687230,
        14
      );
      const bankChain = blaster === 1 && ricochet && this.hasPerk?.("bank_chain");
      const splashR = this.mods.popDamageMult > 1.1 ? 5.2 : 3.6;
      if (bankChain) {
        let chainTarget = null, best = 7;
        for (const other of this.entities.enemies) {
          if (other.alive && other.id !== e.id && other.trappedTimer > 0) {
            const dist = other.pos.distanceTo(e.pos);
            if (dist < best) { chainTarget = other; best = dist; }
          }
        }
        if (chainTarget) this.damageEnemy(chainTarget, damage * .7, 0, popMult, false);
      }
      for (const other of this.entities.enemies) {
        if (!other.alive || other.id === e.id) continue;
        if (other.pos.distanceTo(e.pos) < splashR) {
          other.hp -= 18 * this.mods.popDamageMult;
          other.trapMeter = Math.min(100, other.trapMeter + 35);
          if (other.hp <= 0) this.killEnemy(other);
        }
      }
    } else {
      const trapScale = e.introTrapScale ?? (e.kind === "boss" || e.kind === "foundry_boss" ? 0.3 : e.kind === "micro_toy" ? 2.2 : 1);
      e.trapMeter += trapGain * trapScale;
      if (e.trapMeter >= 100) {
        e.trapMeter = 100;
        e.trappedTimer = trapDuration(e.kind);
        e.bubbleShell.visible = true;
        this.audio.play("bubble_trap", 0.08);
      } else {
        this.audio.play("hit_confirm", 0.1);
      }
    }
    if (e.kind === "foundry_boss" && e.bossPhase === 1 && !isCrit) {
      finalDmg *= 0.3;
    }
    if (isCrit) finalDmg *= this.hasPerk?.("precision") ? 3.1 : 2.5;
    e.hp -= finalDmg;
    this.hud.flashHit(burstPop || isCrit);
    if (e.kind === "foundry_boss") {
      this.checkFoundryBossPhaseTransition(e);
    }
    if (e.hp <= 0) {
      this.killEnemy(e);
    }
  }
  killEnemy(e) {
    if (!e.alive) return;
    e.alive = false;
    this.bubblesPopped++;
    const defeatScore = e.kind === "foundry_boss" ? 1800 : e.kind === "boss" ? 1200 : e.kind === "heavy" || e.kind === "foam_roller" || e.kind === "vacuum_bot" ? 180 : e.kind === "shield_giver" || e.kind === "windup_splitter" ? 160 : e.kind === "split_mini" || e.kind === "micro_toy" ? 65 : 120;
    this.noHitStreak = (this.noHitStreak ?? 0) + 1;
    this.score += Math.round(defeatScore * this.comboMultiplier());
    if (this.hasPerk("dash_rebound")) this.dashCooldown = Math.max(0, this.dashCooldown - .24);
    this.audio.play("bubble_pop", 0.08);
    this.entities.spawnPopBurst(
      new THREE3.Vector3(e.pos.x, e.pos.y + e.height * 0.55, e.pos.z),
      16752253,
      e.kind === "boss" || e.kind === "foundry_boss" ? 28 : 14
    );
    if (e.kind === "split_bot") {
      for (let i = 0; i < 3; i++) {
        const ang = i / 3 * Math.PI * 2 + 0.4;
        const mx = e.pos.x + Math.cos(ang) * 1.1;
        const mz = e.pos.z + Math.sin(ang) * 1.1;
        const mini = this.entities.spawnEnemy("split_mini", mx, mz, e.pos.y);
        this.armorForContract(mini);
        mini.vel.set(Math.cos(ang) * 6.5, 5.2, Math.sin(ang) * 6.5);
        this.entities.clampEnemyToArena(mini, this.arena);
      }
    }
    if (e.kind === "windup_splitter") {
      for (let i = 0; i < 3; i++) {
        const ang = i / 3 * Math.PI * 2 + 0.2;
        const mx = e.pos.x + Math.cos(ang) * 1.15;
        const mz = e.pos.z + Math.sin(ang) * 1.15;
        const micro = this.entities.spawnEnemy("micro_toy", mx, mz, e.pos.y);
        this.armorForContract(micro);
        micro.vel.set(Math.cos(ang) * 5.8, 4.8, Math.sin(ang) * 5.8);
        this.entities.clampEnemyToArena(micro, this.arena);
      }
    }
    if (e.kind !== "split_mini" && e.kind !== "micro_toy" && e.kind !== "boss" && e.kind !== "foundry_boss" && this.rng.next() < 0.28) {
      const kinds = ["ammo", "speed", "shield", "heal"];
      const drop = this.pickupKind(this.rng.pick(kinds));
      const fy = this.arena.getFloorHeightAt(e.pos.x, e.pos.z, e.pos.y + 0.5);
      this.entities.spawnPickup(drop, e.pos.x, fy, e.pos.z, -1);
    }
  }
  checkFoundryBossPhaseTransition(boss) {
    const frac = boss.hp / boss.maxHp;
    const allPhase1Broken = boss.weakpoints.every((w) => !w.active);
    if (boss.bossPhase === 1 && (allPhase1Broken || frac <= 0.66)) {
      boss.bossPhase = 2;
      for (const w of boss.weakpoints) w.active = false;
      boss.state = "dizzy";
      boss.stateTimer = 2.4;
      this.audio.play("phase_shift", 0.04);
      this.hud.showToast(tr(this.settings.lang, "toast_phase2"), 2.2);
      this.entities.spawnEnemy("split_bot", -7.5, -5.5);
      this.entities.spawnEnemy("foam_roller", 7.5, -5.5);
      this.updateFoundryBossVisuals(boss);
    } else if (boss.bossPhase === 2 && frac <= 0.33) {
      boss.bossPhase = 3;
      boss.state = "dizzy";
      boss.stateTimer = 2.6;
      this.audio.play("phase_shift", 0.04);
      this.hud.showToast(tr(this.settings.lang, "toast_phase3"), 2.2);
      this.updateFoundryBossVisuals(boss);
    }
  }
  updateFoundryBossVisuals(boss) {
    for (const wp of boss.weakpoints) {
      if (!wp.mesh) continue;
      const mat = wp.mesh.material;
      if (boss.bossPhase === 1 && wp.active) {
        mat.emissiveIntensity = 2.4;
        mat.opacity = 1;
      } else {
        mat.emissiveIntensity = 0.08;
        mat.color.setHex(7042949);
      }
    }
    if (boss.coreWeakpoint?.mesh) {
      const cmat = boss.coreWeakpoint.mesh.material;
      if (boss.bossPhase >= 2) {
        cmat.emissiveIntensity = boss.bossPhase === 3 ? 3 : 2.2;
        cmat.emissive.setHex(boss.bossPhase === 3 ? 16737367 : 16767334);
      } else {
        cmat.emissiveIntensity = 0.2;
      }
    }
  }
  stepSimulation(dt) {
    this.hud.tickTimers(dt);
    if (this.screen === "title") {
      this.titleOrbitAngle += dt * 0.24;
      this.arena.update(dt, this.titleOrbitAngle);
      this.camera.position.set(
        Math.sin(this.titleOrbitAngle) * 16.5,
        7,
        Math.cos(this.titleOrbitAngle) * 16.5
      );
      this.camera.lookAt(0, 1.5, 0);
      this.viewmodelGroup.visible = false;
      return;
    }
    if (this.screen !== "playing") {
      return;
    }
    this.viewmodelGroup.visible = true;
    this.elapsedSec += dt;
    this.arena.update(dt, this.elapsedSec);
    this.pollHardwareGamepad(dt);
    this.fireCooldown = Math.max(0, this.fireCooldown - dt);
    this.invulnTimer = Math.max(0, this.invulnTimer - dt);
    this.dashCooldown = Math.max(0, this.dashCooldown - dt);
    this.speedBoostTimer = Math.max(0, this.speedBoostTimer - dt);
    for (let i = 0; i < 3; i++) {
      this.ammo[i] = Math.min(100, this.ammo[i] + BLASTERS[i].regenPerSec * (i > 0 && this.hasPerk("refill_pack") ? 1.5 : 1) * dt);
    }
    this.arena.getStandingPlatformDelta(this.playerPos.x, this.playerPos.y, this.playerPos.z, this.tmpPlat);
    this.playerPos.add(this.tmpPlat);
    const moveDir = new THREE3.Vector3();
    this.computeMoveDir(moveDir);
    let foamSlow = 1;
    for (const pd of this.entities.puddles) {
      if (!pd.alive) continue;
      if (Math.abs(this.playerPos.y - pd.pos.y) < 0.7 && Math.hypot(this.playerPos.x - pd.pos.x, this.playerPos.z - pd.pos.z) < pd.radius) {
        foamSlow = this.hasPerk("foam_skates") ? (pd.friendly ? 1.25 : 1) : .62;
        break;
      }
    }
    if (this.dashTimer > 0) {
      this.dashTimer -= dt;
      this.playerVel.x = this.dashDir.x * 20.5;
      this.playerVel.z = this.dashDir.z * 20.5;
    } else {
      const speed = (this.speedBoostTimer > 0 ? 11.8 : 9.2) * foamSlow;
      this.arena.getConveyorVelocityAt(this.playerPos.x, this.playerPos.y, this.playerPos.z, this.tmpConv);
      const targetVx = moveDir.x * speed + this.tmpConv.x;
      const targetVz = moveDir.z * speed + this.tmpConv.z;
      const accel = this.onGround ? 14 : 6;
      this.playerVel.x = THREE3.MathUtils.lerp(this.playerVel.x, targetVx, Math.min(1, accel * dt));
      this.playerVel.z = THREE3.MathUtils.lerp(this.playerVel.z, targetVz, Math.min(1, accel * dt));
    }
    const gravity = this.getArenaMeta().gravity;
    this.playerVel.y -= gravity * dt;
    this.playerPos.addScaledVector(this.playerVel, dt);
    this.arena.resolveHorizontalCollision(this.playerPos, this.playerRadius, this.playerPos.y, this.playerEyeHeight);
    const floorY = this.arena.getFloorHeightAt(this.playerPos.x, this.playerPos.z, this.playerPos.y);
    if (this.playerPos.y <= floorY) {
      this.playerPos.y = floorY;
      this.playerVel.y = 0;
      this.onGround = true;
      this.coyoteTimer = 0.14;
      const boost = this.arena.getJumpPadBoostAt(this.playerPos.x, this.playerPos.y, this.playerPos.z);
      if (boost > 0) {
        this.playerVel.y = boost;
        this.onGround = false;
        this.audio.play("jump", 0.06);
      }
    } else {
      this.onGround = false;
      this.coyoteTimer = Math.max(0, this.coyoteTimer - dt);
    }
    const speedHoriz = Math.hypot(this.playerVel.x, this.playerVel.z);
    if (this.onGround && speedHoriz > 0.6) {
      this.bobPhase += dt * 10.5;
    }
    const headBob = this.onGround ? Math.sin(this.bobPhase) * 0.045 * Math.min(1, speedHoriz / 8) : 0;
    this.camera.position.set(
      this.playerPos.x,
      this.playerPos.y + this.playerEyeHeight + headBob,
      this.playerPos.z
    );
    this.camera.rotation.order = "YXZ";
    this.camera.rotation.y = this.playerYaw;
    this.camera.rotation.x = this.playerPitch;
    this.camera.rotation.z = 0;
    this.updateBouncePreview();
    this.recoilOffset = Math.max(0, this.recoilOffset - dt * 1.1);
    this.swapAnim = Math.max(0, this.swapAnim - dt * 4.5);
    this.viewmodelGroup.position.set(
      0.36 + Math.cos(this.bobPhase * 0.5) * 0.014,
      -0.34 + Math.abs(Math.sin(this.bobPhase * 0.5)) * 0.014 - this.swapAnim * 0.18,
      -0.74 + this.recoilOffset
    );
    this.viewmodelGroup.rotation.x = this.recoilOffset * 1.6 - this.swapAnim * 0.4;
    if (this.firingHeld) {
      this.tryFire();
    }
    this.stepPickups(dt);
    this.stepV3Objectives(dt);
    this.stepProjectiles(dt);
    this.stepEnemies(dt);
    this.stepShockwaves(dt);
    this.entities.updateParticlesAndEffects(dt, this.elapsedSec, this.arena);
    this.entities.cleanupDead();
    this.checkEncounterProgress(dt);
    this.updateHud();
    this.syncWindowState();
  }
  freeRescueCapsule(cap) {
    if (cap.freed) return;
    cap.freed = true;
    this.score += 200;
    this.bubblesPopped++;
    this.hitsConfirmed++;
    this.hud.flashHit(true);
    this.audio.play("bubble_pop", 0.08);
    this.entities.spawnPopBurst(new THREE3.Vector3(cap.pos.x, cap.pos.y + 0.9, cap.pos.z), 16767334, 16);
    this.hud.showToast(tr(this.settings.lang, "toast_toy_freed"), 1.2);
  }
  stepV3Objectives(dt) {
    for (const cap of this.entities.rescueCapsules) {
      if (cap.freed) continue;
      const dist = Math.hypot(this.playerPos.x - cap.pos.x, this.playerPos.z - cap.pos.z);
      if (dist < 2.1 && Math.abs(this.playerPos.y - cap.pos.y) < 2) {
        this.freeRescueCapsule(cap);
      }
    }
    const train = this.entities.toyTrain;
    if (train) {
      const playerNear = Math.hypot(this.playerPos.x - train.pos.x, this.playerPos.z - train.pos.z) < 8.5;
      let blockedByEnemy = false;
      for (const e of this.entities.enemies) {
        if (!e.alive || e.trappedTimer > 0) continue;
        if (Math.hypot(e.pos.x - train.pos.x, e.pos.z - train.pos.z) < e.radius + 2.1) {
          blockedByEnemy = true;
          break;
        }
      }
      const speed = blockedByEnemy ? 8e-3 : playerNear ? 0.036 : 0.024;
      train.progress = Math.min(1, train.progress + speed * dt);
      const yawRef = { value: train.yaw };
      this.arena.sampleTrainTrack(train.progress, train.pos, yawRef);
      train.yaw = yawRef.value;
      train.root.position.copy(train.pos);
      train.root.rotation.y = train.yaw;
      train.shadow.position.set(train.pos.x, 0.04, train.pos.z);
      if (train.checkpoint === 0 && train.progress >= 0.35) {
        train.checkpoint = 1;
        train.hp = Math.min(train.maxHp, train.hp + 20);
        this.score += 250;
        this.audio.play("perk_select", 0.04);
        this.hud.showToast(tr(this.settings.lang, "toast_checkpoint", { n: 1 }), 1.6);
        this.spawnWaveList(["shield_giver", "vacuum_bot", "spinner"]);
      } else if (train.checkpoint === 1 && train.progress >= 0.68) {
        train.checkpoint = 2;
        train.hp = Math.min(train.maxHp, train.hp + 20);
        this.score += 300;
        this.audio.play("perk_select", 0.04);
        this.hud.showToast(tr(this.settings.lang, "toast_checkpoint", { n: 2 }), 1.6);
        this.spawnWaveList(["windup_splitter", "shield_giver", "vacuum_bot"]);
      } else if (train.checkpoint < 3 && train.progress >= 0.98) {
        train.checkpoint = 3;
      }
    }
  }
  stepPickups(dt) {
    const kinds = ["ammo", "speed", "shield", "heal"];
    for (let idx = 0; idx < this.pickupRespawnTimers.length; idx++) {
      if (this.pickupRespawnTimers[idx] > 0) {
        this.pickupRespawnTimers[idx] -= dt;
        if (this.pickupRespawnTimers[idx] <= 0 && this.arena.pickupSpots[idx]) {
          const [px, py, pz] = this.arena.pickupSpots[idx];          this.entities.spawnPickup(this.pickupKind(kinds[idx % kinds.length]), px, py, pz, idx);
        }
      }
    }
    for (const pk of this.entities.pickups) {
      if (!pk.alive) continue;
      const dx = this.playerPos.x - pk.pos.x;
      const dy = this.playerPos.y - pk.pos.y;
      const dz = this.playerPos.z - pk.pos.z;
      if (Math.hypot(dx, dz) < 1.35 && Math.abs(dy) < 1.6) {
        pk.alive = false;
        if (pk.respawnSpotIdx >= 0) {
          this.pickupRespawnTimers[pk.respawnSpotIdx] = 16;
        }
        this.audio.play("pickup", 0.06);
        this.entities.spawnPopBurst(pk.pos.clone().add(new THREE3.Vector3(0, 0.5, 0)), 16767334, 10);
        if (pk.kind === "ammo") {
          this.ammo = [100, 100, 100];
          this.hud.showToast(tr(this.settings.lang, "pickup_ammo"), 1.2);
        } else if (pk.kind === "speed") {
          this.speedBoostTimer = 8;
          this.hud.showToast(tr(this.settings.lang, "pickup_speed"), 1.2);
        } else if (pk.kind === "shield") {
          this.shieldHp = Math.min(50, this.shieldHp + 30);
          this.hud.showToast(tr(this.settings.lang, "pickup_shield"), 1.2);
        } else if (pk.kind === "heal") {
          this.hp = Math.min(this.mods.maxHp, this.hp + 30);
          this.hud.showToast(tr(this.settings.lang, "pickup_heal"), 1.2);
        }
      }
    }
  }
  stepProjectiles(dt) {
    for (const p of this.entities.projectiles) {
      if (!p.alive) continue;
      p.age += dt;
      if (p.age >= p.maxAge) {
        p.alive = false;
        continue;
      }
      if (p.blasterId === 1 && !p.fromEnemy && !p.ricocheted) {
        p.vel.y -= 13.5 * dt;
      }
      if (!p.fromEnemy) {
        for (const e of this.entities.enemies) {
          if (!e.alive || e.kind !== "vacuum_bot" || !e.suctionActive || e.trappedTimer > 0) continue;
          const snout = new THREE3.Vector3(
            e.pos.x + Math.sin(e.yaw) * 0.9,
            e.pos.y + 0.72,
            e.pos.z + Math.cos(e.yaw) * 0.9
          );
          const toProj = p.pos.clone().sub(snout);
          const d = toProj.length();
          if (d < 1.15) {
            p.alive = false;
            this.audio.play("foam_splat", 0.12);
            this.entities.spawnPopBurst(snout, 9429967, 5);
            break;
          }
          if (d < 6.4) {
            const fwd = new THREE3.Vector3(Math.sin(e.yaw), 0, Math.cos(e.yaw));
            if (fwd.dot(toProj.clone().normalize()) > 0.32) {
              const pull = snout.clone().sub(p.pos).normalize().multiplyScalar(42 * dt);
              p.vel.add(pull);
            }
          }
        }
        if (!p.alive) continue;
      }
      p.pos.addScaledVector(p.vel, dt);
      p.mesh.position.copy(p.pos);
      if (!p.fromEnemy && this.arena.mirrorBumpers.length > 0) {
        const mb = this.arena.collideMirrorBumper(p.pos, p.radius);
        if (mb) {
          this.redirectOnMirror(p, mb);
          p.ricocheted = true;
          p.bouncesLeft = Math.max(p.bouncesLeft, 1);
          p.maxAge = Math.max(p.maxAge, p.age + 2.2);
          this.audio.play("shoot_bounce", 0.1);
          this.entities.spawnPopBurst(p.pos, 8177406, 6);
          continue;
        }
      }
      const hitNormal = this.arena.collideSphere(p.pos, p.radius);
      if (hitNormal) {
        if (p.friendlyFoam && hitNormal.y >= .6) {
          const floor = this.arena.getFloorHeightAt(p.pos.x, p.pos.z, p.pos.y + .2);
          this.entities.spawnFoamPuddle(p.pos.x, floor, p.pos.z, true);
        }
        if (p.bouncesLeft > 0) {
          p.bouncesLeft--;
          p.ricocheted = true;
          this.redirectOnSurface(p, hitNormal);
          this.audio.play("shoot_bounce", 0.14);
        } else {
          p.alive = false;
          this.entities.spawnPopBurst(p.pos, p.fromEnemy ? 16752253 : BLASTERS[p.blasterId].color, 4);
          continue;
        }
      }
      if (p.fromEnemy) {
        const playerCenter = new THREE3.Vector3(this.playerPos.x, this.playerPos.y + 1, this.playerPos.z);
        if (p.pos.distanceTo(playerCenter) < p.radius + 0.65) {
          p.alive = false;
          this.damagePlayer(p.damage, { x: this.playerPos.x - p.vel.x, z: this.playerPos.z - p.vel.z });
        }
        continue;
      }
      for (const pd of this.entities.puddles) {
        if (!pd.alive || pd.friendly) continue;
        if (Math.hypot(p.pos.x - pd.pos.x, p.pos.z - pd.pos.z) < pd.radius && p.pos.y < pd.pos.y + 0.9) {
          pd.alive = false;
          this.entities.spawnPopBurst(pd.pos, 16757705, 6);
        }
      }
      for (const cap of this.entities.rescueCapsules) {
        if (cap.freed) continue;
        const capCenter = new THREE3.Vector3(cap.pos.x, cap.pos.y + 0.85, cap.pos.z);
        if (p.pos.distanceTo(capCenter) < p.radius + 0.95) {
          p.alive = false;
          cap.hp -= p.damage * 1.4;
          this.hitsConfirmed++;
          this.hud.flashHit(cap.hp <= 0);
          if (cap.hp <= 0) {
            this.freeRescueCapsule(cap);
          } else {
            this.audio.play("hit_confirm", 0.1);
            this.entities.spawnPopBurst(p.pos, 16767334, 5);
          }
          break;
        }
      }
      if (!p.alive) continue;
      for (const sw of this.entities.ricochetSwitches) {
        if (sw.activated) continue;
        if (p.pos.distanceTo(sw.pos) < p.radius + 1.08) {
          sw.activated = true;
          p.alive = false;
          this.hitsConfirmed++;
          this.score += 250;
          this.hud.flashHit(true);
          this.audio.play("perk_select", 0.04);
          this.entities.spawnPopBurst(sw.pos, 9429967, 18);
          if (sw.room === 1 && !this.arena.gateOpen) {
            this.arena.openGate();
            this.hud.showToast(tr(this.settings.lang, "toast_gate_open"), 1.8);
          }
          break;
        }
      }
      if (!p.alive) continue;
      for (const sp of this.entities.stageProps) {
        if (sp.disabled) continue;
        const spCenter = new THREE3.Vector3(sp.pos.x, sp.pos.y + 1.5, sp.pos.z);
        if (p.pos.distanceTo(spCenter) < p.radius + 1.1) {
          p.alive = false;
          sp.hp -= p.damage * 1.25;
          this.hitsConfirmed++;
          this.hud.flashHit(sp.hp <= 0);
          if (sp.hp <= 0) {
            sp.disabled = true;
            this.score += 260;
            this.bubblesPopped++;
            if (sp.orbMesh) {
              const mat = sp.orbMesh.material;
              mat.color.setHex(7042949);
              mat.emissiveIntensity = 0.05;
            }
            this.audio.play("bubble_pop", 0.06);
            this.entities.spawnPopBurst(spCenter, 16767334, 18);
            this.hud.showToast(tr(this.settings.lang, "toast_prop_disabled"), 1.4);
            const remainingProps = this.entities.stageProps.filter((x) => !x.disabled).length;
            if (remainingProps > 0) {
              this.spawnWaveList(["vacuum_bot", "windup_splitter"]);
            }
          } else {
            this.audio.play("hit_confirm", 0.1);
            this.entities.spawnPopBurst(p.pos, 16767334, 5);
          }
          break;
        }
      }
      if (!p.alive) continue;
      for (const d of this.entities.ducks) {
        if (!d.alive) continue;
        const duckCenter = new THREE3.Vector3(d.pos.x, d.pos.y + 0.72, d.pos.z);
        if (p.pos.distanceTo(duckCenter) < p.radius + 0.92) {
          d.alive = false;
          p.alive = false;
          this.targetsCollected++;
          this.hitsConfirmed++;
          this.bubblesPopped++;
          this.score += 150;
          this.hud.flashHit(true);
          this.audio.play("bubble_pop", 0.1);
          this.entities.spawnPopBurst(duckCenter, 16769405, 12);
          break;
        }
      }
      if (!p.alive) continue;
      for (const e of this.entities.enemies) {
        if (!e.alive) continue;
        const eCenter = new THREE3.Vector3(e.pos.x, e.pos.y + e.height * 0.52, e.pos.z);
        const hitDist = e.radius + p.radius + 0.2;
        if (p.pos.distanceTo(eCenter) < hitDist) {
          if (e.kind === "heavy" && e.trappedTimer <= 0 && p.blasterId === 0) {
            const enemyFwd = new THREE3.Vector3(Math.sin(e.yaw), 0, Math.cos(e.yaw));
            const toProj = new THREE3.Vector3(p.pos.x - e.pos.x, 0, p.pos.z - e.pos.z).normalize();
            if (enemyFwd.dot(toProj) > 0.45) {
              p.alive = false;
              this.audio.play("shield_clonk", 0.08);
              this.entities.spawnPopBurst(p.pos, 16774628, 4);
              break;
            }
          }
          let isCrit = false;
          if (e.kind === "boss") {
            const keyPos = new THREE3.Vector3(
              e.pos.x + Math.sin(e.yaw) * 1.4,
              e.pos.y + 1.25,
              e.pos.z + Math.cos(e.yaw) * 1.4
            );
            if (p.pos.distanceTo(keyPos) < 1.35 || e.state === "dizzy") {
              isCrit = true;
            }
          } else if (e.kind === "foundry_boss") {
            if (e.bossPhase === 1) {
              for (const wp of e.weakpoints) {
                if (!wp.active) continue;
                const worldWp = wp.localPos.clone().applyAxisAngle(new THREE3.Vector3(0, 1, 0), e.yaw).add(e.pos);
                if (p.pos.distanceTo(worldWp) < 1.35) {
                  isCrit = true;
                  wp.hp -= p.damage * 1.6;
                  if (wp.hp <= 0) {
                    wp.active = false;
                    this.entities.spawnPopBurst(worldWp, 16767334, 12);
                    this.updateFoundryBossVisuals(e);
                  }
                  break;
                }
              }
            } else if (e.coreWeakpoint) {
              const worldCore = e.coreWeakpoint.localPos.clone().applyAxisAngle(new THREE3.Vector3(0, 1, 0), e.yaw).add(e.pos);
              if (p.pos.distanceTo(worldCore) < 1.45 || e.state === "dizzy") {
                isCrit = true;
              }
            }
          }
          this.damageEnemy(e, p.damage, p.trapPower, p.popMultiplier, isCrit, p.blasterId, p.ricocheted);
          if (p.bouncesLeft > 0) {
            p.bouncesLeft--;
            const nextE = this.entities.findNearestEnemy(p.pos, e.id, 14);
            if (nextE) {
              const spd = Math.max(18, p.vel.length());
              p.vel.set(
                nextE.pos.x - p.pos.x,
                nextE.pos.y + nextE.height * 0.55 - p.pos.y,
                nextE.pos.z - p.pos.z
              ).normalize().multiplyScalar(spd);
            } else {
              p.alive = false;
            }
          } else {
            p.alive = false;
          }
          break;
        }
      }
    }
  }
  stepEnemies(dt) {
    const def = this.getCurrentEncounterDef();
    const coreActive = (def.kind === "defense" || def.kind === "theatre") && this.entities.defenseCoreRoot !== null;
    const trainActive = def.kind === "escort" && this.entities.toyTrain !== null;
    for (const e of this.entities.enemies) {
      if (!e.alive) continue;
      e.hurtTimer = Math.max(0, e.hurtTimer - dt);
      if (e.foamShieldTimer > 0 && e.foamShieldHp > 0) {
        e.foamShieldTimer -= dt;
        e.shieldAura.visible = true;
        e.shieldAura.rotation.y += dt * 1.4;
        if (e.foamShieldTimer <= 0) {
          e.foamShieldHp = 0;
          e.shieldAura.visible = false;
        }
      } else {
        e.shieldAura.visible = false;
      }
      if (e.windupKey) {
        e.windupKey.rotation.z += (e.state === "windup" || e.suctionActive ? 12 : 3.2) * dt;
      }
      if (e.trappedTimer > 0) {
        e.trappedTimer -= dt;
        e.suctionActive = false;
        if (e.suctionCone) e.suctionCone.visible = false;
        e.root.position.set(
          e.pos.x,
          e.pos.y + 0.65 + Math.sin(this.elapsedSec * 6 + e.id) * 0.18,
          e.pos.z
        );
        e.model.rotation.y += 1.5 * dt;
        e.bubbleShell.scale.setScalar(
          (e.kind === "foundry_boss" ? 3.25 : e.kind === "boss" ? 2.85 : e.kind === "heavy" ? 1.45 : e.kind === "micro_toy" ? 0.68 : 1.15) * (1 + Math.sin(this.elapsedSec * 9) * 0.05)
        );
        if (e.trappedTimer <= 0) {
          e.bubbleShell.visible = false;
          e.trapMeter = 0;
        }
        if (e.healBeam) e.healBeam.visible = false;
        if (e.healRing) e.healRing.visible = false;
        if (e.shieldPulseRing) e.shieldPulseRing.visible = false;
        this.entities.updateEnemyShadow(e, this.arena);
        this.entities.updateEnemyFace(e);
        continue;
      }
      if (e.introWaitUntil > this.elapsedSec) {
        e.model.rotation.y += 1.5 * dt;
        e.root.position.copy(e.pos);
        this.entities.updateEnemyShadow(e, this.arena);
        this.entities.updateEnemyFace(e);
        continue;
      }
      let targetPos = this.playerPos;
      if (trainActive && this.entities.toyTrain && e.kind !== "repairer" && e.kind !== "shield_giver") {
        targetPos = this.entities.toyTrain.pos;
      } else if (coreActive && e.kind !== "repairer" && e.kind !== "shield_giver") {
        targetPos = this.entities.defenseCorePos;
      }
      const dx = targetPos.x - e.pos.x;
      const dz = targetPos.z - e.pos.z;
      const dist = Math.hypot(dx, dz) || 1e-3;
      const desiredYaw = Math.atan2(dx, dz);
      if (e.kind === "spinner") {
        e.model.rotation.y += (e.state === "attack" ? 18 : 6) * dt;
        e.stateTimer -= dt;
        if (e.state === "idle") {
          e.yaw = desiredYaw;
          e.pos.x += dx / dist * 3.6 * dt;
          e.pos.z += dz / dist * 3.6 * dt;
          if (dist < 11 && e.stateTimer <= 0) {
            e.state = "windup";
            e.stateTimer = 0.65;
          }
        } else if (e.state === "windup") {
          e.yaw = desiredYaw;
          e.model.scale.set(1.12, 0.88, 1.12);
          if (e.stateTimer <= 0) {
            e.state = "attack";
            e.stateTimer = 0.55;
            e.vel.set(dx / dist * 14.5, 0, dz / dist * 14.5);
            e.model.scale.set(1, 1, 1);
          }
        } else if (e.state === "attack") {
          e.pos.addScaledVector(e.vel, dt);
          if (e.stateTimer <= 0) {
            e.state = "recover";
            e.stateTimer = 0.7;
          }
        } else if (e.stateTimer <= 0) {
          e.state = "idle";
          e.stateTimer = 1.4;
        }
      } else if (e.kind === "heavy") {
        const angleDiff = Math.atan2(Math.sin(desiredYaw - e.yaw), Math.cos(desiredYaw - e.yaw));
        e.yaw += THREE3.MathUtils.clamp(angleDiff, -1.8 * dt, 1.8 * dt);
        e.model.rotation.y = e.yaw;
        if (dist > 2.4) {
          e.pos.x += Math.sin(e.yaw) * 2.5 * dt;
          e.pos.z += Math.cos(e.yaw) * 2.5 * dt;
        }
        e.stateTimer -= dt;
        if (e.stateTimer <= 0 && dist < 16) {
          e.stateTimer = 2.6;
          this.fireEnemyOrb(e, targetPos, 11.5, 12, 16752253);
        }
      } else if (e.kind === "hopper") {
        e.yaw = desiredYaw;
        e.model.rotation.y = e.yaw;
        e.stateTimer -= dt;
        const floorH = this.arena.getFloorHeightAt(e.pos.x, e.pos.z, e.pos.y);
        if (e.pos.y > floorH + 0.02 || e.vel.y > 0) {
          e.vel.y -= 18 * dt;
          e.pos.addScaledVector(e.vel, dt);
          const nextFloor = this.arena.getFloorHeightAt(e.pos.x, e.pos.z, e.pos.y);
          if (e.pos.y <= nextFloor) {
            e.pos.y = nextFloor;
            e.vel.set(0, 0, 0);
            e.state = "recover";
            e.stateTimer = 0.8;
          }
        } else if (e.state === "idle" && e.stateTimer <= 0) {
          e.state = "windup";
          e.stateTimer = 0.45;
        } else if (e.state === "windup") {
          e.model.scale.set(1.15, 0.72, 1.15);
          if (e.stateTimer <= 0) {
            e.model.scale.set(1, 1, 1);
            e.state = "attack";
            const hopSpd = dist > 7 ? 8.2 : -4.5;
            e.vel.set(dx / dist * hopSpd, 9.2, dz / dist * hopSpd);
            this.fireEnemyOrb(e, targetPos, 13, 10, 16769405);
          }
        } else if (e.state === "recover" && e.stateTimer <= 0) {
          e.state = "idle";
          e.stateTimer = 1.05;
        }
      } else if (e.kind === "repairer") {
        let ally = null;
        for (const other of this.entities.enemies) {
          if (other.alive && other.id !== e.id && other.hp < other.maxHp) {
            ally = other;
            break;
          }
        }
        const orbitCenter = ally ? ally.pos : this.playerPos;
        const ang = this.elapsedSec * 1.4 + e.id;
        const goalX = orbitCenter.x + Math.cos(ang) * 4.5;
        const goalZ = orbitCenter.z + Math.sin(ang) * 4.5;
        e.pos.x = THREE3.MathUtils.lerp(e.pos.x, goalX, Math.min(1, 2.2 * dt));
        e.pos.z = THREE3.MathUtils.lerp(e.pos.z, goalZ, Math.min(1, 2.2 * dt));
        const baseY = this.arena.getFloorHeightAt(e.pos.x, e.pos.z, e.pos.y + 1);
        e.pos.y = baseY + 0.8 + Math.sin(this.elapsedSec * 5 + e.id) * 0.22;
        e.yaw = Math.atan2(orbitCenter.x - e.pos.x, orbitCenter.z - e.pos.z);
        e.model.rotation.y = e.yaw;
        if (ally && e.healBeam && e.pos.distanceTo(ally.pos) < 10) {
          ally.hp = Math.min(ally.maxHp, ally.hp + 9 * dt);
          e.healBeam.visible = true;
          const start = new THREE3.Vector3(e.pos.x, e.pos.y + 0.5, e.pos.z);
          const end = new THREE3.Vector3(ally.pos.x, ally.pos.y + ally.height * 0.5, ally.pos.z);
          const mid = start.clone().add(end).multiplyScalar(0.5);
          e.healBeam.position.copy(mid);
          e.healBeam.scale.set(1, start.distanceTo(end), 1);
          e.healBeam.quaternion.setFromUnitVectors(
            new THREE3.Vector3(0, 1, 0),
            end.clone().sub(start).normalize()
          );
        } else if (e.healBeam) {
          e.healBeam.visible = false;
        }
        e.auxTimer -= dt;
        if (e.healRing) {
          if (e.auxTimer <= 0.55) {
            e.healRing.visible = true;
            const prog = 1 - Math.max(0, e.auxTimer) / 0.55;
            e.healRing.position.set(e.pos.x, baseY + 0.1, e.pos.z);
            e.healRing.scale.setScalar(1 + prog * 2.2);
          } else {
            e.healRing.visible = false;
          }
          if (e.auxTimer <= 0) {
            e.auxTimer = 3.4;
            for (const other of this.entities.enemies) {
              if (other.alive && other.id !== e.id && other.pos.distanceTo(e.pos) < 6) {
                other.hp = Math.min(other.maxHp, other.hp + 12);
              }
            }
          }
        }
      } else if (e.kind === "vacuum_bot") {
        const angleDiff = Math.atan2(Math.sin(desiredYaw - e.yaw), Math.cos(desiredYaw - e.yaw));
        e.yaw += THREE3.MathUtils.clamp(angleDiff, -2.4 * dt, 2.4 * dt);
        e.model.rotation.y = e.yaw;
        e.stateTimer -= dt;
        if (e.state === "attack") {
          e.suctionActive = true;
          if (e.suctionCone) {
            e.suctionCone.visible = true;
            e.suctionCone.rotation.z += dt * 7.5;
            const pulse = 1 + Math.sin(this.elapsedSec * 14) * 0.08;
            e.suctionCone.scale.set(pulse, pulse, 1);
          }
          if (dist > 3.5) {
            e.pos.x += Math.sin(e.yaw) * 1.4 * dt;
            e.pos.z += Math.cos(e.yaw) * 1.4 * dt;
          }
          if (e.stateTimer <= 0) {
            e.state = "recover";
            e.stateTimer = 3.2;
            e.suctionActive = false;
            if (e.suctionCone) e.suctionCone.visible = false;
          }
        } else {
          e.suctionActive = false;
          if (e.suctionCone) e.suctionCone.visible = false;
          if (dist > 3.2) {
            e.pos.x += Math.sin(e.yaw) * 3.1 * dt;
            e.pos.z += Math.cos(e.yaw) * 3.1 * dt;
          }
          if (e.stateTimer <= 0 && dist < 16) {
            e.state = "attack";
            e.stateTimer = 2.6;
          }
        }
      } else if (e.kind === "shield_giver") {
        if (e.haloMesh) e.haloMesh.rotation.z += dt * 3.5;
        let ally = null;
        for (const other of this.entities.enemies) {
          if (other.alive && other.id !== e.id && other.kind !== "shield_giver") {
            ally = other;
            break;
          }
        }
        const orbitCenter = ally ? ally.pos : this.playerPos;
        const ang = this.elapsedSec * 1.15 + e.id * 1.7;
        const goalX = orbitCenter.x + Math.cos(ang) * 4.8;
        const goalZ = orbitCenter.z + Math.sin(ang) * 4.8;
        e.pos.x = THREE3.MathUtils.lerp(e.pos.x, goalX, Math.min(1, 2 * dt));
        e.pos.z = THREE3.MathUtils.lerp(e.pos.z, goalZ, Math.min(1, 2 * dt));
        const baseY = this.arena.getFloorHeightAt(e.pos.x, e.pos.z, e.pos.y + 1);
        e.pos.y = baseY + 0.45 + Math.sin(this.elapsedSec * 4 + e.id) * 0.18;
        e.yaw = Math.atan2(this.playerPos.x - e.pos.x, this.playerPos.z - e.pos.z);
        e.model.rotation.y = e.yaw;
        e.auxTimer -= dt;
        if (e.shieldPulseRing) {
          if (e.auxTimer <= 0.65) {
            e.shieldPulseRing.visible = true;
            const prog = 1 - Math.max(0, e.auxTimer) / 0.65;
            e.shieldPulseRing.position.set(e.pos.x, baseY + 0.14, e.pos.z);
            e.shieldPulseRing.scale.setScalar(1 + prog * 4.2);
          } else {
            e.shieldPulseRing.visible = false;
          }
          if (e.auxTimer <= 0) {
            e.auxTimer = 4.2;
            let shieldedAny = false;
            for (const other of this.entities.enemies) {
              if (other.alive && other.id !== e.id && other.pos.distanceTo(e.pos) < 9.5) {
                other.foamShieldHp = Math.max(other.foamShieldHp, this.expert ? 55 : 35);
                other.foamShieldTimer = 4.5;
                other.shieldAura.visible = true;
                shieldedAny = true;
              }
            }
            if (!shieldedAny) {
              e.foamShieldHp = Math.max(e.foamShieldHp, this.expert ? 50 : 30);
              e.foamShieldTimer = 4;
              e.shieldAura.visible = true;
            }
            this.audio.play("shield_clonk", 0.1);
          }
        }
      } else if (e.kind === "windup_splitter") {
        e.yaw = desiredYaw;
        e.model.rotation.y = e.yaw;
        e.pos.x += dx / dist * 3.3 * dt;
        e.pos.z += dz / dist * 3.3 * dt;
        e.stateTimer -= dt;
        if (e.stateTimer <= 0 && dist < 15) {
          e.stateTimer = 2.5;
          this.fireEnemyOrb(e, targetPos, 11.2, 9, 11900661);
        }
      } else if (e.kind === "micro_toy") {
        e.yaw = desiredYaw;
        e.model.rotation.y = e.yaw;
        const floorH = this.arena.getFloorHeightAt(e.pos.x, e.pos.z, e.pos.y);
        if (e.pos.y > floorH + 0.02 || e.vel.y > 0) {
          e.vel.y -= 18 * dt;
          e.pos.addScaledVector(e.vel, dt);
          if (e.pos.y <= floorH) {
            e.pos.y = floorH;
            e.vel.set(0, 0, 0);
          }
        } else {
          e.pos.x += dx / dist * 5.2 * dt;
          e.pos.z += dz / dist * 5.2 * dt;
        }
      } else if (e.kind === "foam_roller") {
        if (e.rollerDrum) e.rollerDrum.rotation.x += 8.5 * dt;
        const angleDiff = Math.atan2(Math.sin(desiredYaw - e.yaw), Math.cos(desiredYaw - e.yaw));
        e.yaw += THREE3.MathUtils.clamp(angleDiff, -2.1 * dt, 2.1 * dt);
        e.model.rotation.y = e.yaw;
        e.stateTimer -= dt;
        e.auxTimer -= dt;
        if (e.state === "idle") {
          e.pos.x += Math.sin(e.yaw) * 3.8 * dt;
          e.pos.z += Math.cos(e.yaw) * 3.8 * dt;
          if (e.auxTimer <= 0) {
            e.auxTimer = 1.6;
            const fy = this.arena.getFloorHeightAt(e.pos.x, e.pos.z, e.pos.y + 0.4);
            this.entities.spawnFoamPuddle(e.pos.x, fy, e.pos.z);
            this.audio.play("foam_splat", 0.1);
          }
          if (dist < 10 && e.stateTimer <= 0) {
            e.state = "windup";
            e.stateTimer = 0.6;
          }
        } else if (e.state === "windup") {
          e.model.scale.set(1.08, 0.9, 1.08);
          if (e.stateTimer <= 0) {
            e.model.scale.set(1, 1, 1);
            e.state = "attack";
            e.stateTimer = 0.85;
            e.vel.set(Math.sin(e.yaw) * 10.5, 0, Math.cos(e.yaw) * 10.5);
          }
        } else if (e.state === "attack") {
          e.pos.addScaledVector(e.vel, dt);
          if (e.stateTimer <= 0) {
            e.state = "recover";
            e.stateTimer = 0.8;
          }
        } else if (e.stateTimer <= 0) {
          e.state = "idle";
          e.stateTimer = 1.5;
        }
      } else if (e.kind === "split_bot") {
        e.yaw = desiredYaw;
        e.model.rotation.y = e.yaw;
        e.pos.x += dx / dist * 3.4 * dt;
        e.pos.z += dz / dist * 3.4 * dt;
        e.stateTimer -= dt;
        if (e.stateTimer <= 0 && dist < 15) {
          e.stateTimer = 2.4;
          this.fireEnemyOrb(e, targetPos, 11.5, 9, 9429967);
        }
      } else if (e.kind === "split_mini") {
        e.yaw = desiredYaw;
        e.model.rotation.y = e.yaw;
        const floorH = this.arena.getFloorHeightAt(e.pos.x, e.pos.z, e.pos.y);
        if (e.pos.y > floorH + 0.02 || e.vel.y > 0) {
          e.vel.y -= 18 * dt;
          e.pos.addScaledVector(e.vel, dt);
          if (e.pos.y <= floorH) {
            e.pos.y = floorH;
            e.vel.set(0, 0, 0);
          }
        } else {
          e.pos.x += dx / dist * 5.8 * dt;
          e.pos.z += dz / dist * 5.8 * dt;
        }
      } else if (e.kind === "boss") {
        this.stepBoss(e, dt, dx, dz, dist, desiredYaw);
      } else if (e.kind === "foundry_boss") {
        this.stepFoundryBoss(e, dt, dx, dz, dist, desiredYaw);
      }
      if (e.kind !== "hopper" && e.kind !== "repairer" && e.kind !== "shield_giver" && e.kind !== "split_mini" && e.kind !== "micro_toy") {
        e.pos.y = this.arena.getFloorHeightAt(e.pos.x, e.pos.z, e.pos.y + 0.8);
      }
      this.entities.clampEnemyToArena(e, this.arena);
      e.root.position.copy(e.pos);
      this.entities.updateEnemyShadow(e, this.arena);
      this.entities.updateEnemyFace(e);
      if (trainActive && this.entities.toyTrain && e.kind !== "repairer" && e.kind !== "shield_giver") {
        const tDist = Math.hypot(e.pos.x - this.entities.toyTrain.pos.x, e.pos.z - this.entities.toyTrain.pos.z);
        if (tDist < e.radius + 1.9) {
          this.entities.toyTrain.hp = Math.max(0, this.entities.toyTrain.hp - 10 * dt);
          if (this.entities.toyTrain.hp <= 0) {
            this.finishGame(false);
            return;
          }
        }
      }
      if (coreActive && e.kind !== "repairer" && e.kind !== "shield_giver") {
        const cDist = Math.hypot(
          e.pos.x - this.entities.defenseCorePos.x,
          e.pos.z - this.entities.defenseCorePos.z
        );
        if (cDist < e.radius + 1.65) {
          this.entities.defenseCoreHp = Math.max(0, this.entities.defenseCoreHp - 10.5 * dt);
          if (this.entities.defenseCoreHp <= 0) {
            this.finishGame(false);
            return;
          }
        }
      }
      const pDist = Math.hypot(this.playerPos.x - e.pos.x, this.playerPos.z - e.pos.z);
      if (pDist < e.radius + this.playerRadius + 0.25 && Math.abs(this.playerPos.y - e.pos.y) < 1.8) {
        this.damagePlayer(
          e.kind === "boss" || e.kind === "foundry_boss" ? 18 : e.kind === "split_mini" || e.kind === "micro_toy" ? 7 : 12, e.pos
        );
      }
    }
  }
  stepBoss(e, dt, dx, dz, dist, desiredYaw) {
    const angleDiff = Math.atan2(Math.sin(desiredYaw - e.yaw), Math.cos(desiredYaw - e.yaw));
    e.yaw += THREE3.MathUtils.clamp(angleDiff, -1.6 * dt, 1.6 * dt);
    e.model.rotation.y = e.yaw;
    e.stateTimer -= dt;
    if (e.warnRing) {
      e.warnRing.position.set(e.pos.x, 0.08, e.pos.z);
    }
    if (e.state === "idle") {
      if (e.warnRing) e.warnRing.visible = false;
      e.model.scale.set(1, 1 + Math.sin(this.elapsedSec * 4) * 0.04, 1);
      if (dist > 6.5) {
        e.pos.x += dx / dist * 3.1 * dt;
        e.pos.z += dz / dist * 3.1 * dt;
      }
      if (e.stateTimer <= 0) {
        e.state = "windup";
        e.stateTimer = 1.15;
        this.audio.play("boss_windup", 0.02);
      }
    } else if (e.state === "windup") {
      if (e.warnRing) e.warnRing.visible = true;
      e.model.scale.set(0.92, 1.24 + Math.sin(this.elapsedSec * 22) * 0.06, 0.92);
      if (e.stateTimer <= 0) {
        e.model.scale.set(1, 1, 1);
        if (e.warnRing) e.warnRing.visible = false;
        e.attackCycle++;
        if (e.attackCycle % 2 === 1) {
          this.audio.play("boss_spring", 0.02);
          this.entities.spawnShockwave(e.pos);
          e.state = "recover";
          e.stateTimer = 1.4;
        } else {
          for (let i = -1; i <= 1; i++) {
            const ang = desiredYaw + i * 0.28;
            const aimPos = new THREE3.Vector3(e.pos.x + Math.sin(ang) * 10, 1.2, e.pos.z + Math.cos(ang) * 10);
            this.fireEnemyOrb(e, aimPos, 13.5, 14, 16737367);
          }
          if (e.attackCycle % 4 === 0) {
            e.state = "dizzy";
            e.stateTimer = 3.2;
            this.hud.showToast(tr(this.settings.lang, "toast_boss_dizzy"), 2.2);
          } else {
            e.state = "recover";
            e.stateTimer = 1.5;
          }
        }
      }
    } else if (e.state === "dizzy") {
      e.model.rotation.z = Math.sin(this.elapsedSec * 8) * 0.14;
      if (e.stateTimer <= 0) {
        e.model.rotation.z = 0;
        e.state = "idle";
        e.stateTimer = 1.5;
      }
    } else if (e.stateTimer <= 0) {
      e.state = "idle";
      e.stateTimer = 1.4;
    }
  }
  stepFoundryBoss(e, dt, dx, dz, dist, desiredYaw) {
    const turnRate = e.bossPhase === 3 ? 2.1 : 1.5;
    const angleDiff = Math.atan2(Math.sin(desiredYaw - e.yaw), Math.cos(desiredYaw - e.yaw));
    e.yaw += THREE3.MathUtils.clamp(angleDiff, -turnRate * dt, turnRate * dt);
    e.model.rotation.y = e.yaw;
    e.stateTimer -= dt;
    const pulse = 1 + Math.sin(this.elapsedSec * 5) * 0.12;
    for (const wp of e.weakpoints) {
      if (wp.mesh) wp.mesh.scale.setScalar(e.bossPhase === 1 && wp.active ? pulse : 0.85);
    }
    if (e.coreWeakpoint?.mesh) {
      e.coreWeakpoint.mesh.scale.setScalar(e.bossPhase >= 2 ? pulse : 0.8);
    }
    if (e.warnRing) {
      e.warnRing.position.set(e.pos.x, 0.08, e.pos.z);
    }
    if (e.state === "idle") {
      if (e.warnRing) e.warnRing.visible = false;
      const moveSpd = e.bossPhase === 3 ? 3.5 : 2.5;
      if (dist > 6.5) {
        e.pos.x += dx / dist * moveSpd * dt;
        e.pos.z += dz / dist * moveSpd * dt;
      }
      if (e.stateTimer <= 0) {
        e.state = "windup";
        e.stateTimer = e.bossPhase === 3 ? 0.9 : 1.15;
        this.audio.play("boss_windup", 0.02);
      }
    } else if (e.state === "windup") {
      if (e.warnRing) e.warnRing.visible = true;
      e.model.scale.set(0.95, 1.12, 0.95);
      if (e.stateTimer <= 0) {
        e.model.scale.set(1, 1, 1);
        if (e.warnRing) e.warnRing.visible = false;
        e.attackCycle++;
        if (e.bossPhase >= 2 && e.attackCycle % 2 === 1) {
          this.audio.play("boss_spring", 0.02);
          this.entities.spawnShockwave(e.pos);
          e.state = "recover";
          e.stateTimer = 1.25;
        } else {
          const spread = e.bossPhase === 3 ? 2 : 1;
          for (let i = -spread; i <= spread; i++) {
            const ang = desiredYaw + i * 0.26;
            const aimPos = new THREE3.Vector3(e.pos.x + Math.sin(ang) * 10, 1.3, e.pos.z + Math.cos(ang) * 10);
            this.fireEnemyOrb(e, aimPos, 13, 12, e.bossPhase === 3 ? 16737367 : 16767334);
          }
          if (e.attackCycle % 3 === 0) {
            e.state = "dizzy";
            e.stateTimer = 2.8;
            this.hud.showToast(tr(this.settings.lang, "toast_boss_dizzy"), 2);
          } else {
            e.state = "recover";
            e.stateTimer = 1.3;
          }
        }
      }
    } else if (e.state === "dizzy") {
      e.model.rotation.z = Math.sin(this.elapsedSec * 7) * 0.1;
      if (e.stateTimer <= 0) {
        e.model.rotation.z = 0;
        e.state = "idle";
        e.stateTimer = 1.3;
      }
    } else if (e.stateTimer <= 0) {
      e.state = "idle";
      e.stateTimer = 1.2;
    }
  }
  fireEnemyOrb(e, targetPos, speed, damage, color) {
    const origin = new THREE3.Vector3(e.pos.x, e.pos.y + e.height * 0.65, e.pos.z);
    const dir = new THREE3.Vector3(
      targetPos.x - origin.x,
      targetPos.y + 0.9 - origin.y,
      targetPos.z - origin.z
    ).normalize();
    this.entities.spawnProjectile({
      origin,
      vel: dir.multiplyScalar(speed),
      radius: 0.36,
      color,
      damage,
      trapPower: 0,
      popMultiplier: 1,
      bouncesLeft: 1,
      blasterId: 0,
      fromEnemy: true
    });
  }
  stepShockwaves(dt) {
    for (const s of this.entities.shockwaves) {
      if (!s.alive) continue;
      s.radius += s.speed * dt;
      if (s.radius >= s.maxRadius) {
        s.alive = false;
        continue;
      }
      s.mesh.scale.setScalar(s.radius);
      const mat = s.mesh.material;
      mat.opacity = Math.max(0, 1 - s.radius / s.maxRadius);
      if (!s.hitPlayer) {
        const d = Math.hypot(this.playerPos.x - s.origin.x, this.playerPos.z - s.origin.z);
        if (Math.abs(d - s.radius) < 0.85 && this.playerPos.y < 1.05) {
          s.hitPlayer = true;
          this.damagePlayer(15, s.origin);
        }
      }
    }
  }
  checkEncounterProgress(dt) {
    const def = this.getCurrentEncounterDef();
    if (def.kind === "wave" || def.kind === "boss" || def.kind === "foundry_boss") {
      if (this.entities.enemies.length === 0) {
        this.onEncounterCleared();
      }
    } else if (def.kind === "scavenger") {
      this.encounterTimer -= dt;
      if (this.targetsCollected >= this.targetsTotal) {
        this.onEncounterCleared();
      } else if (this.encounterTimer <= 0) {
        if (this.targetsCollected >= Math.ceil(this.targetsTotal / 2)) {
          this.hud.showToast(tr(this.settings.lang, "toast_time_bonus"), 1.6);
          this.onEncounterCleared();
        } else {
          this.finishGame(false);
        }
      }
    } else if (def.kind === "defense") {
      this.encounterTimer -= dt;
      const empty = !this.entities.enemies.some((e) => e.alive);
      if (!this.defenseWave2Spawned && (this.encounterTimer <= 20 || empty)) {
        const bonus = empty ? Math.round(Math.max(0, this.encounterTimer - 20) * 15) : 0;
        this.score += bonus;
        this.defenseWave2Spawned = true;
        this.spawnWaveList(["spinner", "hopper", "repairer"]);
        this.hud.showToast(tr(this.settings.lang, bonus > 0 ? "speed_clear" : "toast_wave2", { n: bonus }), 1.6);
      }
      if (this.encounterTimer <= 0 || this.defenseWave2Spawned && this.entities.enemies.length === 0) {
        this.onEncounterCleared();
      }
    } else if (def.kind === "rescue") {
      const total = this.entities.rescueCapsules.length;
      const freed = this.entities.rescueCapsules.filter((c) => c.freed).length;
      if (total > 0 && freed >= total) {
        this.onEncounterCleared();
      }
    } else if (def.kind === "ricochet") {
      const total = this.entities.ricochetSwitches.length;
      const active = this.entities.ricochetSwitches.filter((sw) => sw.activated).length;
      if (total > 0 && active >= total) {
        this.onEncounterCleared();
      }
    } else if (def.kind === "escort") {
      if (this.entities.toyTrain && this.entities.toyTrain.progress >= 0.98) {
        this.onEncounterCleared();
      }
    } else if (def.kind === "theatre") {
      const total = this.entities.stageProps.length;
      const disabled = this.entities.stageProps.filter((sp) => sp.disabled).length;
      if (total > 0 && disabled >= total) {
        this.onEncounterCleared();
      }
    }
  }
  updateHud() {
    const focus = this.bubbleFocus;
    this.hud.showBubbleProgress(bubbleCaptureCue(focus,this.screen==="playing",this.elapsedSec,this.bubbleFocusUntil));
    const meta = this.getArenaMeta();
    const def = this.getCurrentEncounterDef();
    let objectiveHtml = "";
    let specialBar = null;
    if (def.kind === "wave") {
      objectiveHtml = `${toyIcon("robot", 18)}<span>${this.entities.enemies.length}</span>`;
    } else if (def.kind === "scavenger") {
      objectiveHtml = `${toyIcon("duck", 18)}<span>${this.targetsCollected}/${this.targetsTotal} \xB7 ${Math.ceil(Math.max(0, this.encounterTimer))}s</span>`;
    } else if (def.kind === "defense") {
      objectiveHtml = `${toyIcon("star", 18)}<span>${Math.ceil(Math.max(0, this.encounterTimer))}s</span>${toyIcon("robot", 17)}<span>${this.entities.enemies.length}</span>`;
      specialBar = {
        icon: "star",
        name: tr(this.settings.lang, "hud_core_name"),
        frac: this.entities.defenseCoreHp / this.entities.defenseCoreMaxHp,
        isCore: true
      };
    } else if (def.kind === "rescue") {
      const freed = this.entities.rescueCapsules.filter((c) => c.freed).length;
      const total = this.entities.rescueCapsules.length;
      objectiveHtml = `${toyIcon("capsule", 18)}<span>${tr(this.settings.lang, "hud_rescue_tag")} ${freed}/${total}</span>`;
    } else if (def.kind === "ricochet") {
      const active = this.entities.ricochetSwitches.filter((sw) => sw.activated).length;
      const total = this.entities.ricochetSwitches.length;
      objectiveHtml = `${toyIcon("mirror_switch", 18)}<span>${tr(this.settings.lang, "hud_switch_tag")} ${active}/${total}</span>`;
    } else if (def.kind === "escort") {
      const train = this.entities.toyTrain;
      const cp = train ? train.checkpoint : 0;
      const pct = train ? Math.round(train.progress * 100) : 0;
      objectiveHtml = `${toyIcon("train", 18)}<span>${tr(this.settings.lang, "hud_checkpoint_tag")} ${cp}/3 \xB7 ${pct}%</span>`;
      if (train) {
        specialBar = {
          icon: "train",
          name: tr(this.settings.lang, "hud_train_name"),
          frac: train.hp / train.maxHp,
          isCore: true
        };
      }
    } else if (def.kind === "theatre") {
      const disabled = this.entities.stageProps.filter((sp) => sp.disabled).length;
      const total = this.entities.stageProps.length;
      objectiveHtml = `${toyIcon("stage_prop", 18)}<span>${tr(this.settings.lang, "hud_props_tag")} ${disabled}/${total}</span>`;
      specialBar = {
        icon: "star",
        name: tr(this.settings.lang, "hud_curtain_pump_name"),
        frac: this.entities.defenseCoreHp / this.entities.defenseCoreMaxHp,
        isCore: true
      };
    } else if (def.kind === "boss") {
      objectiveHtml = `${toyIcon("boss", 18)}<span>${tr(this.settings.lang, "hud_boss_label")}</span>`;
      const boss = this.entities.enemies.find((e) => e.kind === "boss");
      if (boss) {
        specialBar = {
          icon: "boss",
          name: tr(this.settings.lang, "hud_boss_jackbox"),
          frac: Math.max(0, boss.hp / boss.maxHp),
          isCore: false
        };
      }
    } else if (def.kind === "foundry_boss") {
      const boss = this.entities.enemies.find((e) => e.kind === "foundry_boss");
      const phase = boss ? boss.bossPhase : 1;
      objectiveHtml = `${toyIcon("boss", 18)}<span>${tr(this.settings.lang, "hud_phase_tag")} ${phase}/3</span>`;
      if (boss) {
        specialBar = {
          icon: "boss",
          name: `${tr(this.settings.lang, "hud_boss_foundry")} (${tr(this.settings.lang, "hud_phase_tag")} ${phase}/3)`,
          frac: Math.max(0, boss.hp / boss.maxHp),
          isCore: false
        };
      }
    }
    const dashMax = 2.1 * this.mods.dashCooldownMult;
    this.hud.updateHud({
      hp: this.hp,
      maxHp: this.mods.maxHp,
      shieldHp: this.shieldHp,
      speedBoostSec: this.speedBoostTimer,
      dashReadyFrac: 1 - this.dashCooldown / dashMax,
      score: this.score,
      stageLabel: `${this.encounterIndex} / ${meta.encounters.length}`,
      objectiveHtml,
      activeBlaster: this.activeBlaster,
      ammoFracs: [1, this.ammo[1] / 100, this.ammo[2] / 100],
      specialBar,
      perks: this.chosenPerks, streak: this.noHitStreak, combo: this.comboMultiplier(), expert: this.expert
    });
  }
  getSnapshot() {
    const meta = this.getArenaMeta();
    const def = this.getCurrentEncounterDef();
    const boss = this.entities.enemies.find((e) => e.kind === "boss" || e.kind === "foundry_boss");
    const rescuedCount = this.entities.rescueCapsules.filter((c) => c.freed).length;
    const switchesActivated = this.entities.ricochetSwitches.filter((sw) => sw.activated).length;
    const stagePropsDisabled = this.entities.stageProps.filter((sp) => sp.disabled).length;
    const train = this.entities.toyTrain;
    return {
      screen: this.screen,
      lang: this.settings.lang,
      arenaId: this.arenaId,
      victory: this.victory,
      score: this.score,
      lives: this.hp > 0 ? 1 : 0,
      hp: Math.round(this.hp),
      maxHp: this.mods.maxHp,
      shieldHp: Math.round(this.shieldHp),
      speedBoostSec: Math.round(this.speedBoostTimer * 10) / 10,
      encounter: this.encounterIndex,
      encounterTotal: meta.encounters.length,
      encounterKind: def.kind,
      enemiesRemaining: this.entities.enemies.length,
      targetsCollected: this.targetsCollected,
      targetsTotal: this.targetsTotal,
      coreHp: Math.round(this.entities.defenseCoreHp),
      rescuedCount,
      rescueTotal: this.entities.rescueCapsules.length,
      switchesActivated,
      switchesTotal: this.entities.ricochetSwitches.length,
      gateOpen: this.arena.gateOpen,
      trainProgress: train ? Math.round(train.progress * 100) / 100 : 0,
      trainCheckpoint: train ? train.checkpoint : 0,
      trainHp: train ? Math.round(train.hp) : 0,
      stagePropsDisabled,
      stagePropsTotal: this.entities.stageProps.length,
      curtainPumpHp: def.kind === "theatre" ? Math.round(this.entities.defenseCoreHp) : 0,
      bossHp: boss ? Math.round(boss.hp) : 0,
      bossMaxHp: boss ? boss.maxHp : 0,
      bossPhase: boss ? boss.bossPhase : 0,
      pickupsActive: this.entities.pickups.length,
      bubblesPopped: this.bubblesPopped,
      hitsConfirmed: this.hitsConfirmed,
      elapsedSec: Math.round(this.elapsedSec * 10) / 10,
      activeBlaster: this.activeBlaster,
      seedLabel: this.getSeedLabel(),
      perks: this.chosenPerks.map((p) => p.id),
      milestonesUnlocked: [...this.records.milestones],
      player: {
        x: Math.round(this.playerPos.x * 100) / 100,
        y: Math.round(this.playerPos.y * 100) / 100,
        z: Math.round(this.playerPos.z * 100) / 100,
        yaw: Math.round(this.playerYaw * 100) / 100,
        pitch: Math.round(this.playerPitch * 100) / 100
      }
    };
  }
  syncWindowState() {
    if (window.game) {
      window.game.state = this.getSnapshot();
    }
  }
  aimCameraAtPoint(target) {
    const eye = new THREE3.Vector3(this.playerPos.x, this.playerPos.y + this.playerEyeHeight, this.playerPos.z);
    const diff = target.clone().sub(eye);
    const horiz = Math.hypot(diff.x, diff.z) || 1e-3;
    this.playerYaw = Math.atan2(-diff.x, -diff.z);
    this.playerPitch = Math.atan2(diff.y, horiz);
    this.camera.position.copy(eye);
    this.camera.rotation.order = "YXZ";
    this.camera.rotation.set(this.playerPitch, this.playerYaw, 0);
    this.camera.updateMatrixWorld(true);
    this.syncWindowState();
  }
  registerWindowHandle() {
    window.game = {
      state: this.getSnapshot(),
      sim: (seconds) => {
        const steps = Math.max(1, Math.round(seconds * 60));
        for (let i = 0; i < steps; i++) {
          this.stepSimulation(1 / 60);
        }
        this.syncWindowState();
      },
      pause: () => this.pause(),
      resume: () => this.resume(),
      startGame: () => this.startGame(),
      restartGame: () => this.restartGame(),
      selectArena: async (id) => {
        await this.selectArena(id);
      },
      setLang: (lang) => this.setLang(lang),
      choosePerk: (idx) => this.choosePerk(idx),
      aimAtNearestTarget: () => {
        const eye = new THREE3.Vector3(this.playerPos.x, this.playerPos.y + this.playerEyeHeight, this.playerPos.z);
        let target = null;
        let bestD = Infinity;
        for (const e of this.entities.enemies) {
          if (!e.alive) continue;
          const p = new THREE3.Vector3(e.pos.x, e.pos.y + e.height * 0.55, e.pos.z);
          const d = p.distanceTo(eye);
          if (d < bestD) {
            bestD = d;
            target = p;
          }
        }
        if (!target) {
          for (const duck of this.entities.ducks) {
            if (!duck.alive) continue;
            const p = new THREE3.Vector3(duck.pos.x, duck.pos.y + 0.7, duck.pos.z);
            const d = p.distanceTo(eye);
            if (d < bestD) {
              bestD = d;
              target = p;
            }
          }
        }
        if (!target) return false;
        this.aimCameraAtPoint(target);
        return true;
      },
      aimAtObjective: () => {
        const eye = new THREE3.Vector3(this.playerPos.x, this.playerPos.y + this.playerEyeHeight, this.playerPos.z);
        let bestTarget = null;
        let bestD = Infinity;
        for (const cap of this.entities.rescueCapsules) {
          if (cap.freed) continue;
          const p = new THREE3.Vector3(cap.pos.x, cap.pos.y + 0.85, cap.pos.z);
          const d = p.distanceTo(eye);
          if (d < bestD) {
            bestD = d;
            bestTarget = p;
          }
        }
        if (bestTarget) {
          this.aimCameraAtPoint(bestTarget);
          return true;
        }
        for (const mb of this.arena.mirrorBumpers) {
          const swSpot = this.arena.ricochetSwitchSpots[mb.targetSwitchIdx];
          if (!swSpot) continue;
          const sw = this.entities.ricochetSwitches.find(
            (s) => !s.activated && Math.hypot(s.pos.x - swSpot.x, s.pos.z - swSpot.z) < 0.8
          );
          if (sw) {
            this.aimCameraAtPoint(mb.pos);
            return true;
          }
        }
        for (const sp of this.entities.stageProps) {
          if (sp.disabled) continue;
          const p = new THREE3.Vector3(sp.pos.x, sp.pos.y + 1.5, sp.pos.z);
          const d = p.distanceTo(eye);
          if (d < bestD) {
            bestD = d;
            bestTarget = p;
          }
        }
        if (bestTarget) {
          this.aimCameraAtPoint(bestTarget);
          return true;
        }
        return false;
      },
      fireShot: () => {
        this.fireCooldown = 0;
        this.tryFire();
        this.syncWindowState();
      },
      forceEncounter: (index) => {
        if (this.screen !== "playing") this.startGame();
        this.startEncounter(index);
      },
      forceGameOver: (victory) => {
        this.finishGame(victory);
      },
      spawnTestEnemy: (kind, x, z) => {
        const fy = this.arena.getFloorHeightAt(x, z, 5);
        this.entities.spawnEnemy(kind, x, z, fy);
        this.syncWindowState();
      }
    };
  }
  loop = (now) => {
    requestAnimationFrame(this.loop);
    this.timer.update(now);
    const dt = Math.min(0.05, this.timer.getDelta());
    this.simAccumulator += dt;
    const fixedDt = 1 / 60;
    while (this.simAccumulator >= fixedDt) {
      this.stepSimulation(fixedDt);
      this.simAccumulator -= fixedDt;
    }
    this.composer.render();
  };
};
new BubbleSquadGame();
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
*/
