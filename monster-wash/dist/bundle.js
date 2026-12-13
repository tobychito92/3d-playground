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
import * as THREE2 from "three";

// src/audio.ts
var import_howler = __toESM(require_howler());
var SFX_FILES = {
  pickup: { src: "assets/audio/sfx_pickup.wav", vol: 0.55 },
  drop: { src: "assets/audio/sfx_drop.wav", vol: 0.5 },
  toggle: { src: "assets/audio/sfx_toggle.wav", vol: 0.5 },
  wash_start: { src: "assets/audio/sfx_wash_start.wav", vol: 0.6 },
  dry_start: { src: "assets/audio/sfx_dry_start.wav", vol: 0.55 },
  ding: { src: "assets/audio/sfx_ding.wav", vol: 0.62 },
  fold: { src: "assets/audio/sfx_fold.wav", vol: 0.55 },
  deliver: { src: "assets/audio/sfx_deliver.wav", vol: 0.68 },
  catch: { src: "assets/audio/sfx_catch.wav", vol: 0.65 },
  step: { src: "assets/audio/sfx_step.wav", vol: 0.22 },
  warning: { src: "assets/audio/sfx_warning.wav", vol: 0.45 },
  ui: { src: "assets/audio/sfx_ui.wav", vol: 0.42 }
};
var SoundManager = class {
  bgm = null;
  sfx = /* @__PURE__ */ new Map();
  unlocked = false;
  muted = false;
  bgmStarted = false;
  init(muted) {
    this.muted = muted;
    import_howler.Howler.mute(muted);
    try {
      this.bgm = new import_howler.Howl({
        src: ["assets/audio/bgm_cozy.mp3"],
        loop: true,
        volume: 0.28,
        preload: true
      });
      Object.keys(SFX_FILES).forEach((key) => {
        const cfg = SFX_FILES[key];
        this.sfx.set(
          key,
          new import_howler.Howl({
            src: [cfg.src],
            volume: cfg.vol,
            preload: true
          })
        );
      });
    } catch {
    }
  }
  unlockFromGesture() {
    if (!this.unlocked) {
      this.unlocked = true;
      try {
        if (import_howler.Howler.ctx && import_howler.Howler.ctx.state === "suspended") {
          void import_howler.Howler.ctx.resume();
        }
      } catch {
      }
    }
    if (this.bgm && !this.bgmStarted && !this.muted) {
      try {
        this.bgm.play();
        this.bgmStarted = true;
      } catch {
      }
    }
  }
  setMuted(muted) {
    this.muted = muted;
    import_howler.Howler.mute(muted);
    if (!muted && this.unlocked && this.bgm && !this.bgmStarted) {
      try {
        this.bgm.play();
        this.bgmStarted = true;
      } catch {
      }
    }
  }
  isMuted() {
    return this.muted;
  }
  play(name, rate = 1) {
    if (this.muted || !this.unlocked) return;
    const h = this.sfx.get(name);
    if (!h) return;
    try {
      const id = h.play();
      if (rate !== 1) {
        h.rate(rate, id);
      }
    } catch {
    }
  }
};

// src/i18n.ts
var LANG_STORAGE_KEY = "monster_wash_lang";
var DICT = {
  "zh-TW": {
    gameTitle: "\u602A\u7378\u6D17\u8863\u623F",
    startShift: "\u958B\u59CB\u4E0A\u73ED",
    options: "\u8A2D\u5B9A",
    pauseMenu: "\u66AB\u505C\u8207\u8A2D\u5B9A",
    titleMenu: "\u8A2D\u5B9A\u8207\u8AAA\u660E",
    helpBtn: "\u8AAA\u660E",
    helpTitle: "\u5FEB\u901F\u6307\u5357",
    close: "\u95DC\u9589",
    langAria: "\u5207\u63DB\u8A9E\u8A00\uFF1A\u4E2D\u6587 / \u82F1\u6587",
    optionsAria: "\u958B\u555F\u66AB\u505C\u8207\u8A2D\u5B9A\u9078\u55AE",
    titleGearAria: "\u958B\u555F\u8A2D\u5B9A\u8207\u8AAA\u660E",
    scoreAria: "\u76EE\u524D\u5206\u6578",
    timerAria: "\u5269\u9918\u6642\u9593",
    goalAria: "\u8A02\u55AE\u9032\u5EA6",
    comboAria: "\u9023\u64CA\u500D\u7387",
    // Controls
    ctrlMove: "\u79FB\u52D5",
    ctrlPick: "\u53D6 / \u653E / \u4EA4",
    ctrlAct: "\u647A / \u67D4\u6D17 / \u6E05",
    ctrlRecover: "\u53D6\u56DE\u8863\u7269",
    touchPick: "\u62FE/\u653E",
    touchAct: "\u52D5\u4F5C",
    // Help bullets (short, icon-led)
    helpSort: "\u6389\u8272\u8863\u7269 \u2192 \u5148\u653E\u5206\u985E\u7C43(E)\u5206\u96E2\uFF0C\u514D\u67D3\u9AD2\u4ED6\u4EF6",
    helpBrush: "\u8349\u6F2C\u904B\u52D5\u670D/\u6CE5\u9774 \u2192 \u5148\u5230\u5237\u6CE5\u53F0(E/F)\u5237\u6DE8\u518D\u6D17",
    helpCold: "\u6613\u7E2E\u91DD\u7E54\u886B \u2192 \u51B7\u6C34\u67D4\u6D17(F) \uFF0B \u667E\u8863\u67B6\u98A8\u4E7E",
    helpQuilt: "\u5438\u6C34\u539A\u88AB \u2192 \u50C5\u9650\u63A8\u8ECA(F)\u88DD\u8F09\u642C\u904B",
    helpSpill: "\u6EA2\u6F2C & \u68C9\u7D6E\u7CBE\u9748 \u2192 \u9760\u8FD1\u6309 F \u6E05\u9664",
    // Pacing mode
    modePatient: "\u60A0\u9592\u6A21\u5F0F",
    modeHectic: "\u5FD9\u788C\u6A21\u5F0F",
    pacingAria: "\u5207\u63DB\u7BC0\u594F\u6A21\u5F0F\uFF1A\u60A0\u9592 / \u5FD9\u788C",
    pacingToastPatient: "\u5DF2\u5207\u63DB\uFF1A\u60A0\u9592\u6A21\u5F0F\uFF08\u5145\u88D5\u8010\u5FC3\uFF09",
    pacingToastHectic: "\u5DF2\u5207\u63DB\uFF1A\u5FD9\u788C\u6A21\u5F0F\uFF08\u5FEB\u7BC0\u594F\uFF0B\u52A0\u5206\uFF09",
    // Seed & drawer buttons
    seedLabel: "\u7A2E\u5B50\u78BC",
    seedRandom: "\u96A8\u6A5F",
    soundOn: "\u97F3\u6548\uFF1A\u958B\u555F",
    soundOff: "\u97F3\u6548\uFF1A\u95DC\u9589",
    btnRecover: "\u53D6\u56DE\u8863\u7269 (R)",
    btnResume: "\u7E7C\u7E8C\u4E0A\u73ED",
    btnRestart: "\u91CD\u958B\u672C\u73ED",
    btnBackTitle: "\u56DE\u4E3B\u756B\u9762",
    // Results
    resTitle: "\u4E0B\u73ED\u7D50\u7B97",
    resScore: "\u7E3D\u5206",
    resOrders: "\u8A02\u55AE",
    resPerfect: "\u5B8C\u7F8E",
    resReplay: "\u540C\u7A2E\u5B50\u91CD\u73A9",
    resNext: "\u4E0B\u4E00\u73ED / \u9078\u95DC",
    resUnlockEndless: "\u5DF2\u89E3\u9396\u300C\u7121\u76E1\u52A0\u73ED\u300D\u6A21\u5F0F\uFF01",
    medalGold: "\u91D1\u724C",
    medalSilver: "\u9280\u724C",
    medalBronze: "\u9285\u724C",
    medalDone: "\u7D50\u696D",
    rankS: "\u8A55\u50F9 S \u30FB \u6CE1\u6CE1\u5927\u5E2B",
    rankA: "\u8A55\u50F9 A \u30FB \u6D17\u8863\u9054\u4EBA",
    rankB: "\u8A55\u50F9 B \u30FB \u52E4\u52DE\u5E6B\u624B",
    rankC: "\u8A55\u50F9 C \u30FB \u7E7C\u7E8C\u52A0\u6CB9",
    // Shift names & short badges
    shift_regular: "\u65E5\u5E38\u65E9\u73ED",
    shift_rainy: "\u96E8\u5929\u5C16\u5CF0",
    shift_midnight: "\u5348\u591C\u5E7D\u9748",
    shift_dye_workshop: "\u67D3\u574A\u5DE5\u574A",
    shift_mudroom: "\u6CE5\u6FD8\u7384\u95DC",
    shift_frost_dojo: "\u51B0\u971C\u9053\u9928\u6BDB\u5DFE",
    shift_midnight_express: "\u5348\u591C\u5FEB\u6D17",
    shift_muddy_sports_team: "\u6CE5\u5DF4\u904B\u52D5\u968A",
    shift_dye_bazaar: "\u67D3\u574A\u5E02\u96C6",
    shift_yeti_inn: "\u96EA\u602A\u65C5\u5E97",
    shift_festival_rush: "\u796D\u5178\u8D95\u5DE5",
    shift_endless: "\u7121\u76E1\u52A0\u73ED",
    locked: "\u672A\u89E3\u9396",
    endlessLabel: "\u7121\u76E1",
    lastCall: "\u6536\u5C3E",
    minUnit: "\u5206",
    // Upgrades
    up_turbo_cart_name: "\u6E26\u8F2A\u63A8\u8ECA",
    up_turbo_cart_desc: "\u901F\u5EA6+20% \u30FB \u88DD4\u4EF6",
    up_bubble_boost_name: "\u5F37\u6548\u6CE1\u6CE1",
    up_bubble_boost_desc: "\u6D17\u8863\u7E2E\u77ED 25%",
    up_fast_dry_name: "\u6696\u967D\u70D8\u4E7E",
    up_fast_dry_desc: "\u70D8\u4E7E\u7E2E\u77ED 28%",
    up_auto_sort_name: "\u81EA\u52D5\u8FA8\u8B58",
    up_auto_sort_desc: "\u81EA\u52D5\u5207\u63DB\u67D4\u6D17/\u6A19\u6E96",
    up_sock_magnet_name: "\u5438\u896A\u78C1\u9435",
    up_sock_magnet_desc: "\u6293\u896A\u7BC4\u570D\u64F4\u5927",
    up_flash_fold_name: "\u9583\u96FB\u647A\u8863",
    up_flash_fold_desc: "\u6309 F \u77AC\u9593\u647A\u597D",
    // Colors / Racks
    color_mint: "\u8584\u8377\u5340",
    color_pink: "\u8349\u8393\u5340",
    color_yellow: "\u6696\u967D\u5340",
    // Items
    item_sock: "\u602A\u7378\u896A",
    item_raincoat: "\u539A\u96E8\u8863",
    item_shirt: "\u6F8E\u896F\u886B",
    item_cloak: "\u6389\u8272\u6597\u7BF7",
    item_quilt: "\u5438\u6C34\u539A\u88AB",
    item_boots: "\u6CE5\u6FD8\u9577\u9774",
    item_scarf: "\u51B7\u6C34\u570D\u5DFE",
    item_plush: "\u6613\u8D77\u6CE1\u73A9\u5076",
    item_uniform: "\u5FEB\u6D17\u5236\u670D",
    item_kit: "\u8349\u6F2C\u904B\u52D5\u670D",
    item_knitwear: "\u6613\u7E2E\u91DD\u7E54\u886B",
    item_costume: "\u6025\u4EF6\u796D\u5178\u670D",
    // Modes & Stations
    mode_standard: "\u6A19\u6E96\u6D17",
    mode_delicate: "\u51B7\u6C34\u67D4\u6D17",
    station_washer: "\u6D17\u8863\u6A5F",
    station_washer_delicate: "\u51B7\u6C34\u67D4\u6D17\u6A5F",
    station_dryer: "\u70D8\u8863\u6A5F",
    station_air_rack: "\u667E\u8863\u67B6",
    station_table: "\u647A\u8863\u53F0",
    station_sort: "\u5206\u985E\u7C43",
    station_brush: "\u5237\u6CE5\u53F0",
    station_lint: "\u68C9\u7D6E\u7CBE\u9748",
    station_spill: "\u6E05\u7406\u6EA2\u6F2C",
    // Tutorial steps
    tut0: "1/5 \u6AC3\u6AAF\u6309 E \u53D6\u8863",
    tut1Grace: "2/5 \u6309 F \u5207\u51B7\u6C34\u67D4\u6D17",
    tut1: "2/5 \u653E\u9032\u6D17\u8863\u6A5F E",
    tut2Take: "3/5 \u6309 E \u53D6\u51FA\u6FD5\u8863",
    tut2Dry: "3/5 \u653E\u9032\u70D8\u8863\u6A5F E",
    tut2Wait: "3/5 \u7B49\u5F85\u6D17\u8863\u5B8C\u6210",
    tut3Folding: "4/5 \u647A\u8863\u4E2D\u2026",
    tut3Fold: "4/5 \u6309 F \u647A\u8863",
    tut3Take: "4/5 \u6309 E \u53D6\u51FA\u4E7E\u8863",
    tut3Put: "4/5 \u653E\u4E0A\u647A\u8863\u53F0 E",
    tut3Wait: "4/5 \u7B49\u5F85\u70D8\u4E7E\u5B8C\u6210",
    tut4Pick: "5/5 \u6309 E \u53D6\u8863\uFF0C\u9001\u81F3\u540C\u8272\u67B6",
    tut4Deliver: "5/5 \u540C\u8272\u56DE\u8863\u67B6\u6309 E \u4EA4\u4EF6",
    tutDone: "\u6559\u5B78\u5B8C\u6210\uFF01\u958B\u59CB\u5927\u986F\u8EAB\u624B\u5427",
    // Context hints & World tags
    hintCatchSock: "F \u6293\u9003\u8DD1\u896A",
    hintSweepLint: "F \u9A45\u8D95\u68C9\u7D6E\u7CBE\u9748",
    hintCleanSpill: "F \u62D6\u4E7E\u6DE8\u5730\u9762",
    hintSwitchCold: "F \u5207\u51B7\u6C34\u67D4\u6D17",
    hintTakeWet: "E \u53D6\u6FD5\u8863",
    hintTakeDry: "E \u53D6\u4E7E\u8863",
    hintLoadWasher: "E \u653E\u5165 \uFF5C F {mode}",
    hintToggleMode: "F \u5207\u63DB\uFF1A{mode}",
    hintLoadDryer: "E \u653E\u5165\u70D8\u8863\u6A5F",
    hintLoadAirRack: "E \u639B\u4E0A\u667E\u8863\u67B6",
    hintPutTable: "E \u653E\u4E0A\u647A\u8863\u53F0",
    hintFold: "F \u647A\u8863",
    hintFolding: "\u647A\u8863\u4E2D\u2026",
    hintTakeFolded: "E \u62FF\u8D77\u4EA4\u4EF6",
    hintSortFirst: "先分類，防掉色",
    hintSortCloak: "E \u5206\u985E\u9632\u6389\u8272",
    hintBrushBoots: "E / F \u5237\u53BB\u9AD2\u6C61",
    hintQuiltTrolley: "\u5438\u6C34\u539A\u88AB\u9700\u63A8\u8ECA (F) \u88DD\u8F09",
    hintDeliver: "E \u4EA4\u4EF6 \u30FB {rack}",
    hintWrongRack: "\u653E\u932F\u67B6 \u2192 \u9700\u653E{rack}",
    hintTrolleyCarry: "\u63A8\u8ECA({n}/{max}) \uFF5C E \u88DD\u5378 \uFF5C F \u653E\u958B",
    hintTrolleyPut: "E \u653E\u5165\u63A8\u8ECA",
    hintTrolleyIdle: "F \u63A8\u8ECA \uFF5C E \u53D6\u8863 ({n}/{max})",
    hintPickItem: "E \u53D6{item}",
    tagSwitchCold: "F \u5207\u67D4\u6D17",
    tagTakeOut: "E \u53D6\u51FA",
    tagCatch: "F \u6293!",
    tagSweep: "F \u6E05!",
    tagSort: "\u5148\u5206\u985E",
    tagBrush: "\u5148\u5237\u6DE8",
    tagAirDry: "\u667E\u8863\u67B6",
    tagTrolleyOnly: "\u9700\u63A8\u8ECA",
    // Forgiving missing-step feedback
    missSort: "\u7F3A\u6B65\u9A5F\uFF1A\u5148\u653E\u5206\u985E\u7C43\u9632\u6389\u8272\uFF01",
    missBrush: "\u7F3A\u6B65\u9A5F\uFF1A\u5148\u5230\u5237\u6CE5\u53F0\u5237\u4E7E\u6DE8\uFF01",
    missWash: "\u7F3A\u6B65\u9A5F\uFF1A\u9084\u6C92\u6D17\u8863\uFF01\u5148\u653E\u6D17\u8863\u6A5F",
    missDry: "\u7F3A\u6B65\u9A5F\uFF1A\u9084\u6C92\u70D8\u4E7E\uFF01\u5148\u653E\u70D8\u8863\u6A5F",
    missAirDry: "\u7F3A\u6B65\u9A5F\uFF1A\u8ACB\u639B\u5230\u667E\u8863\u67B6\u98A8\u4E7E\uFF01",
    missFold: "\u7F3A\u6B65\u9A5F\uFF1A\u9084\u6C92\u647A\u597D\uFF01\u5148\u653E\u647A\u8863\u53F0\u6309 F",
    missWrongRack: "\u9700\u653E\u5230 {rack} \u5594\uFF01",
    // Toasts
    toastDelicateIntro: "\u51B7\u6C34\u67D4\u6D17\u8863\u7269\uFF01\u653E\u5165\u5F8C\u6309 F \u5207\u67D4\u6D17",
    toastDelicateAlert: "\u9700\u51B7\u6C34\u67D4\u6D17\uFF01\u5FEB\u6309 F \u5207\u63DB",
    toastDelicateSwitched: "\u5DF2\u5207\u51B7\u6C34\u67D4\u6D17\u4E26\u958B\u59CB\u6D17\u8863\uFF01",
    toastShrunk: "\u6C92\u5207\u67D4\u6D17\u7A0D\u5FAE\u7E2E\u6C34\u4E86",
    toastKnitShrankDryer: "\u91DD\u7E54\u886B\u9032\u71B1\u70D8\u7E2E\u6C34\u4E86\uFF01\u4E0B\u6B21\u8ACB\u7528\u667E\u8863\u67B6",
    toastSorted: "\u5DF2\u5206\u985E\u5206\u96E2\u5B8C\u6210\uFF01\u53EF\u5B89\u5FC3\u6D17\u8863",
    toastColorBleed: "\u6C92\u5148\u5206\u985E\uFF01\u6389\u8272\u67D3\u9AD2\u5730\u677F\u4E86",
    toastBleedOther: "\u6389\u8272\u67D3\u5230\u5176\u4ED6\u8863\u7269\u4E86\uFF01\u8A18\u5F97\u5148\u5206\u985E",
    toastBrushed: "\u9AD2\u6C61\u5237\u4E7E\u6DE8\u4E86\uFF01\u53EF\u4EE5\u9032\u6D17\u8863\u6A5F",
    toastKitNeedBrush: "\u8349\u6F2C\u904B\u52D5\u670D\u9700\u5148\u5728\u5237\u6CE5\u53F0\u5237\u4E7E\u6DE8\u518D\u6D17\uFF01",
    toastMudSplash: "\u6C92\u5237\u6CE5\u5DF4\u5C31\u6D17\uFF0C\u6CE5\u6C34\u6FFA\u51FA\u53BB\u4E86\uFF01",
    toastQuiltTrolleyOnly: "\u5438\u6C34\u539A\u88AB\u592A\u91CD\u4E86\uFF01\u8ACB\u5148\u6309 F \u63A8\u63A8\u8ECA\u4F86\u88DD",
    toastFoamOverflow: "\u73A9\u5076\u8D77\u5927\u6CE1\u6CE1\u4E86\uFF01\u6309 F \u6E05\u7406\u5730\u9762",
    toastCleanSpill: "\u5730\u9762\u62D6\u4E7E\u6DE8\u4E86\uFF01+15",
    toastLintSpawn: "\u68C9\u7D6E\u7CBE\u9748\u64CB\u8DEF\u4E86\uFF01\u9760\u8FD1\u6309 F \u9A45\u8D95",
    toastLintCleared: "\u9A45\u8D95\u68C9\u7D6E\u7CBE\u9748\uFF01+25",
    toastTableFull: "\u647A\u8863\u53F0\u5DF2\u6EFF\uFF01\u5148\u6309 F \u647A\u8863",
    toastWasherOnlyDirty: "\u6D17\u8863\u6A5F\u53EA\u80FD\u653E\u5F85\u6D17\u8863\u7269\uFF01",
    toastDryerOnlyWet: "\u70D8\u8863\u6A5F\u53EA\u80FD\u653E\u6FD5\u8863\u7269\uFF01",
    toastAirDryOnlyWet: "\u667E\u8863\u67B6\u53EA\u80FD\u639B\u6FD5\u8863\u7269\uFF01",
    toastMachineBusy: "\u9019\u53F0\u6A5F\u5668\u6B63\u5728\u904B\u4F5C\u4E2D\uFF01",
    toastTrolleyFull: "\u63A8\u8ECA\u5DF2\u6EFF\uFF01",
    toastTrolleyRelease: "\u6309 F \u53EF\u653E\u958B\u63A8\u8ECA\u628A\u624B",
    toastTrolleyAttached: "\u63A8\u8ECA\u5DF2\u9023\u7D50\uFF01\u53EF\u642C\u904B\u539A\u91CD\u8863\u7269",
    toastCaughtSock: "\u6293\u5230\u8ABF\u76AE\u602A\u7378\u896A\u4E86\uFF01",
    toastSockEscape: "\u602A\u7378\u896A\u9003\u8DD1\u5566\uFF01\u5FEB\u6309 F \u6293\u56DE",
    toastOrderDone: "\u8A02\u55AE\u5B8C\u6210\uFF01+{pts} \u5206",
    toastExpressBonus: "\u6025\u4EF6\u9054\u6A19\uFF01+{pts} \u5206",
    toastOvertime: "\u6642\u9593\u5230\uFF01\u5B8C\u6210\u624B\u908A\u8A02\u55AE\u5373\u53EF\u4E0B\u73ED",
    toastRecovered: "\u5DF2\u53D6\u56DE {n} \u4EF6\u8863\u7269\uFF01",
    toastAllSafe: "\u6240\u6709\u8863\u7269\u90FD\u5728\u5B89\u5168\u4F4D\u7F6E\uFF01"
  },
  en: {
    gameTitle: "Monster Wash",
    startShift: "Start Shift",
    options: "Menu",
    pauseMenu: "Pause & Menu",
    titleMenu: "Menu & Help",
    helpBtn: "Help",
    helpTitle: "Quick Guide",
    close: "Close",
    langAria: "Switch language: Traditional Chinese / English",
    optionsAria: "Open pause and settings menu",
    titleGearAria: "Open settings and help",
    scoreAria: "Current score",
    timerAria: "Time remaining",
    goalAria: "Order progress",
    comboAria: "Combo multiplier",
    ctrlMove: "Move",
    ctrlPick: "Pick / Drop",
    ctrlAct: "Fold / Mode / Clean",
    ctrlRecover: "Recover Items",
    touchPick: "Pick",
    touchAct: "Act",
    helpSort: "Color-Bleed \u2192 Sort Basket (E) so dye won\u2019t ruin other items",
    helpBrush: "Grass Kit / Muddy Boots \u2192 Brush Bench (E/F) before wash",
    helpCold: "Shrink Knitwear \u2192 Cold/Soft wash (F) + Air-Dry Rack",
    helpQuilt: "Heavy Quilt \u2192 Trolley-only (push Cart with F)",
    helpSpill: "Spills & Lint Sprite \u2192 Press F to clear",
    modePatient: "Patient",
    modeHectic: "Hectic",
    pacingAria: "Toggle pacing mode: Patient / Hectic",
    pacingToastPatient: "Pacing: Patient Mode (forgiving timers)",
    pacingToastHectic: "Pacing: Hectic Mode (fast rush + bonus)",
    seedLabel: "Seed",
    seedRandom: "Rand",
    soundOn: "Audio: ON",
    soundOff: "Audio: OFF",
    btnRecover: "Recover Items (R)",
    btnResume: "Resume",
    btnRestart: "Restart Shift",
    btnBackTitle: "Title Screen",
    resTitle: "Shift Complete",
    resScore: "Score",
    resOrders: "Orders",
    resPerfect: "Perfect",
    resReplay: "Replay Seed",
    resNext: "Next / Shifts",
    resUnlockEndless: "Unlocked Endless Overtime!",
    medalGold: "Gold",
    medalSilver: "Silver",
    medalBronze: "Bronze",
    medalDone: "Clear",
    rankS: "Rank S \xB7 Bubble Master",
    rankA: "Rank A \xB7 Spin Pro",
    rankB: "Rank B \xB7 Handy Helper",
    rankC: "Rank C \xB7 Keep Going",
    shift_regular: "Morning Shift",
    shift_rainy: "Rainy Rush",
    shift_midnight: "Midnight Ghosts",
    shift_dye_workshop: "Dye Workshop",
    shift_mudroom: "Mudroom",
    shift_frost_dojo: "Frost Dojo Towels",
    shift_midnight_express: "Midnight Express",
    shift_muddy_sports_team: "Muddy Sports Team",
    shift_dye_bazaar: "Dye Bazaar",
    shift_yeti_inn: "Yeti Inn",
    shift_festival_rush: "Festival Rush",
    shift_endless: "Endless",
    locked: "Locked",
    endlessLabel: "Endless",
    lastCall: "Last Call",
    minUnit: "m",
    up_turbo_cart_name: "Turbo Cart",
    up_turbo_cart_desc: "+20% Speed \xB7 4 Slots",
    up_bubble_boost_name: "Super Suds",
    up_bubble_boost_desc: "25% Faster Wash",
    up_fast_dry_name: "Sun Dryer",
    up_fast_dry_desc: "28% Faster Dry",
    up_auto_sort_name: "Auto-Dial",
    up_auto_sort_desc: "Auto Cold/Std Mode",
    up_sock_magnet_name: "Sock Magnet",
    up_sock_magnet_desc: "Wider Catch Reach",
    up_flash_fold_name: "Flash Fold",
    up_flash_fold_desc: "Instant Fold on F",
    color_mint: "Mint Rack",
    color_pink: "Pink Rack",
    color_yellow: "Gold Rack",
    item_sock: "Monster Sock",
    item_raincoat: "Raincoat",
    item_shirt: "Puffy Shirt",
    item_cloak: "Dye Cloak",
    item_quilt: "Heavy Quilt",
    item_boots: "Muddy Boots",
    item_scarf: "Cold Scarf",
    item_plush: "Foamy Plush",
    item_uniform: "Express Uniform",
    item_kit: "Grass-Stained Kit",
    item_knitwear: "Shrink Knitwear",
    item_costume: "Express Costume",
    mode_standard: "Standard",
    mode_delicate: "Cold/Soft",
    station_washer: "Washer",
    station_washer_delicate: "Cold Washer",
    station_dryer: "Dryer",
    station_air_rack: "Air-Dry Rack",
    station_table: "Fold Table",
    station_sort: "Sort Basket",
    station_brush: "Brush Bench",
    station_lint: "Lint Sprite",
    station_spill: "Clean Spill",
    tut0: "1/5 Pick item at Counter (E)",
    tut1Grace: "2/5 Press F for Cold/Soft",
    tut1: "2/5 Load Washer (E)",
    tut2Take: "3/5 Take Wet Item (E)",
    tut2Dry: "3/5 Load Dryer (E)",
    tut2Wait: "3/5 Washing\u2026",
    tut3Folding: "4/5 Folding\u2026",
    tut3Fold: "4/5 Press F to Fold",
    tut3Take: "4/5 Take Dry Item (E)",
    tut3Put: "4/5 Place on Fold Table (E)",
    tut3Wait: "4/5 Drying\u2026",
    tut4Pick: "5/5 Pick (E) & Match Rack",
    tut4Deliver: "5/5 Deliver to Matched Rack (E)",
    tutDone: "Tutorial Clear! Happy Washing!",
    hintCatchSock: "F Catch Sock",
    hintSweepLint: "F Sweep Lint Sprite",
    hintCleanSpill: "F Mop Spill",
    hintSwitchCold: "F Switch Cold/Soft",
    hintTakeWet: "E Take Wet",
    hintTakeDry: "E Take Dry",
    hintLoadWasher: "E Load | F {mode}",
    hintToggleMode: "F Mode: {mode}",
    hintLoadDryer: "E Load Dryer",
    hintLoadAirRack: "E Hang on Air-Dry Rack",
    hintPutTable: "E Place on Table",
    hintFold: "F Fold",
    hintFolding: "Folding\u2026",
    hintTakeFolded: "E Pick to Deliver",
    hintSortFirst: "Sort first to avoid stains",
    hintSortCloak: "E Separate Dye",
    hintBrushBoots: "E / F Brush Stains",
    hintQuiltTrolley: "Heavy Quilt \u2014 Push Cart (F) to Load",
    hintDeliver: "E Deliver \xB7 {rack}",
    hintWrongRack: "Wrong Rack \u2192 {rack}",
    hintTrolleyCarry: "Cart ({n}/{max}) | E Load | F Let Go",
    hintTrolleyPut: "E Put in Cart",
    hintTrolleyIdle: "F Push Cart | E Take ({n}/{max})",
    hintPickItem: "E Pick {item}",
    tagSwitchCold: "F Cold",
    tagTakeOut: "E Take",
    tagCatch: "F Catch!",
    tagSweep: "F Sweep!",
    tagSort: "Sort",
    tagBrush: "Brush",
    tagAirDry: "Air-Dry",
    tagTrolleyOnly: "Cart Only",
    missSort: "Missing step: Sort in Basket first!",
    missBrush: "Missing step: Brush stains first!",
    missWash: "Missing step: Wash it first!",
    missDry: "Missing step: Dry it first!",
    missAirDry: "Missing step: Hang on Air-Dry Rack!",
    missFold: "Missing step: Fold on Table (F)!",
    missWrongRack: "Needs {rack}!",
    toastDelicateIntro: "Cold/Soft item! Press F on washer",
    toastDelicateAlert: "Needs Cold/Soft! Press F now",
    toastDelicateSwitched: "Switched to Cold/Soft wash!",
    toastShrunk: "Shrank a bit without Cold/Soft!",
    toastKnitShrankDryer: "Knitwear shrank in hot dryer! Use Air-Dry Rack",
    toastSorted: "Separated safely! Ready to wash",
    toastColorBleed: "Unsorted dye bled onto the floor!",
    toastBleedOther: "Color bleed stained another item! Sort first",
    toastBrushed: "Stains brushed clean! Ready for washer",
    toastKitNeedBrush: "Brush grass-stained kit at Brush Bench first!",
    toastMudSplash: "Unbrushed boots splashed mud!",
    toastQuiltTrolleyOnly: "Too heavy! Push Cart (F) to carry Heavy Quilt",
    toastFoamOverflow: "Plush foamed over! Press F to mop",
    toastCleanSpill: "Spill cleaned! +15",
    toastLintSpawn: "Lint Sprite blocks lane! Press F",
    toastLintCleared: "Lint Sprite swept! +25",
    toastTableFull: "Fold Table full! Press F to fold",
    toastWasherOnlyDirty: "Washers only take dirty laundry!",
    toastDryerOnlyWet: "Dryers only take wet laundry!",
    toastAirDryOnlyWet: "Air-Dry Rack only takes wet laundry!",
    toastMachineBusy: "Machine is busy!",
    toastTrolleyFull: "Cart is full!",
    toastTrolleyRelease: "Press F to release cart",
    toastTrolleyAttached: "Cart attached! Great for heavy quilts",
    toastCaughtSock: "Caught the runaway sock!",
    toastSockEscape: "Sock escaped! Chase & press F",
    toastOrderDone: "Order complete! +{pts}",
    toastExpressBonus: "Express Bonus! +{pts}",
    toastOvertime: "Time up! Finish active orders",
    toastRecovered: "Recovered {n} items!",
    toastAllSafe: "All items are safe!"
  }
};
var currentLang = "zh-TW";
var listeners = /* @__PURE__ */ new Set();
function initLang(savedLang) {
  let detected = "zh-TW";
  try {
    const raw = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (raw === "en" || raw === "zh-TW") {
      detected = raw;
    } else if (savedLang === "en" || savedLang === "zh-TW") {
      detected = savedLang;
    }
  } catch {
    if (savedLang === "en" || savedLang === "zh-TW") {
      detected = savedLang;
    }
  }
  currentLang = detected;
  applyDocumentLang(currentLang);
  return currentLang;
}
function applyDocumentLang(lang) {
  document.documentElement.lang = lang === "zh-TW" ? "zh-Hant" : "en";
  document.title = DICT[lang].gameTitle;
}
function getLang() {
  return currentLang;
}
function setLang(lang) {
  if (currentLang === lang) return;
  currentLang = lang;
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
  }
  applyDocumentLang(lang);
  for (const cb of listeners) {
    cb(lang);
  }
}
function toggleLang() {
  const next = currentLang === "zh-TW" ? "en" : "zh-TW";
  setLang(next);
  return next;
}
function onLangChange(cb) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}
function t(key) {
  return DICT[currentLang][key];
}
function tf(key, vars) {
  let str = DICT[currentLang][key];
  for (const [k, v] of Object.entries(vars)) {
    str = str.replace(`{${k}}`, String(v));
  }
  return str;
}

// src/config.ts
var SHIFT_ORDER = [
  "regular",
  "rainy",
  "midnight",
  "dye_workshop",
  "mudroom",
  "frost_dojo",
  "midnight_express",
  "muddy_sports_team",
  "dye_bazaar",
  "yeti_inn",
  "festival_rush",
  "endless"
];
var COLOR_META = {
  mint: { hex: "#7ee0c3", num: 8315075, labelKey: "color_mint" },
  pink: { hex: "#ff9ebb", num: 16752315, labelKey: "color_pink" },
  yellow: { hex: "#ffe082", num: 16769154, labelKey: "color_yellow" }
};
function getColorName(color) {
  return t(COLOR_META[color].labelKey);
}
var ITEM_META = {
  sock: { iconKey: "sock", labelKey: "item_sock", basePts: 100 },
  raincoat: { iconKey: "coat", labelKey: "item_raincoat", basePts: 120 },
  shirt: { iconKey: "shirt", labelKey: "item_shirt", basePts: 100 },
  cloak: { iconKey: "cloak", labelKey: "item_cloak", basePts: 135 },
  quilt: { iconKey: "quilt", labelKey: "item_quilt", basePts: 155 },
  boots: { iconKey: "boots", labelKey: "item_boots", basePts: 135 },
  scarf: { iconKey: "scarf", labelKey: "item_scarf", basePts: 125 },
  plush: { iconKey: "plush", labelKey: "item_plush", basePts: 130 },
  uniform: { iconKey: "uniform", labelKey: "item_uniform", basePts: 140 },
  kit: { iconKey: "kit", labelKey: "item_kit", basePts: 145 },
  knitwear: { iconKey: "knitwear", labelKey: "item_knitwear", basePts: 150 },
  costume: { iconKey: "costume", labelKey: "item_costume", basePts: 165 }
};
function getItemName(kind) {
  return t(ITEM_META[kind].labelKey);
}
var MODE_META = {
  standard: { iconKey: "soap", labelKey: "mode_standard" },
  delicate: { iconKey: "delicate", labelKey: "mode_delicate" }
};
function getModeName(mode) {
  return t(MODE_META[mode].labelKey);
}
function getShiftName(id) {
  return t(`shift_${id}`);
}
function getUpgradeName(id) {
  return t(`up_${id}_name`);
}
function getUpgradeDesc(id) {
  return t(`up_${id}_desc`);
}
const laundryPaces = {
  patient: { arrival:1.05, patience:.65 },
  standard: { arrival:.9, patience:1.15 },
  hectic: { arrival:.72, patience:1.85 }
};
const laundryPaceOrder = ["patient", "standard", "hectic"];
function normalizePace(value) { return laundryPaceOrder.includes(value) ? value : "patient"; }
const laundryCopy = {
  "zh-TW": { mode:["輕鬆","標準","爆忙"], pacing:"切換節奏：輕鬆、標準、爆忙", rush:"最後 45 秒 · 收工急單潮！", vip:"VIP 急單", vipWin:"VIP 準時 · 雙倍分", matched:"同色連洗", almost:"就快洗好" },
  en: { mode:["Relaxed","Standard","Hectic"], pacing:"Cycle pacing: Relaxed, Standard, Hectic", rush:"Final 45 seconds · closing rush!", vip:"VIP rush", vipWin:"VIP on time · double points", matched:"Same-color wash", almost:"Almost done" }
};
function laundryWords() { return laundryCopy[getLang()] ?? laundryCopy["zh-TW"]; }
var SHIFTS = {
  regular: {
    id: "regular",
    icon: "shift_regular",
    durationSec: 180,
    spawnIntervalSec: 11.5,
    maxQueue: 3,
    itemWeights: { shirt: 0.4, sock: 0.32, raincoat: 0.28 },
    monsterPool: ["a", "b", "c"],
    delicateChance: 0.3,
    runawayChance: 0.28,
    lintSpriteIntervalSec: 0,
    hasSortBasket: false,
    hasBrushStation: false,
    hasAirDryRack: false,
    goalOrders: 5,
    skyHex: "#fff3da",
    floorTintHex: "#ffffff",
    wallTintHex: "#ffffff",
    ambientIntensity: 1.55,
    sunHex: "#fff6de",
    accentLightHex: "#ffe5b8",
    rankTargets: { S: 520, A: 360, B: 200 }
  },
  rainy: {
    id: "rainy",
    icon: "shift_rainy",
    durationSec: 175,
    spawnIntervalSec: 9,
    maxQueue: 3,
    itemWeights: { raincoat: 0.52, quilt: 0.16, sock: 0.18, shirt: 0.14 },
    monsterPool: ["a", "b", "c", "ogre"],
    delicateChance: 0.3,
    runawayChance: 0.25,
    lintSpriteIntervalSec: 0,
    hasSortBasket: false,
    hasBrushStation: false,
    hasAirDryRack: false,
    goalOrders: 6,
    skyHex: "#d5ecf5",
    floorTintHex: "#eef8fc",
    wallTintHex: "#edf6fa",
    ambientIntensity: 1.44,
    sunHex: "#e8f6ff",
    accentLightHex: "#b8e8ff",
    rankTargets: { S: 640, A: 440, B: 260 }
  },
  midnight: {
    id: "midnight",
    icon: "shift_midnight",
    durationSec: 180,
    spawnIntervalSec: 8.6,
    maxQueue: 3,
    itemWeights: { sock: 0.42, shirt: 0.33, raincoat: 0.25 },
    monsterPool: ["a", "b", "c", "chameleon"],
    delicateChance: 0.56,
    runawayChance: 0.58,
    lintSpriteIntervalSec: 36,
    hasSortBasket: false,
    hasBrushStation: false,
    hasAirDryRack: false,
    goalOrders: 7,
    skyHex: "#d8cef2",
    floorTintHex: "#f5eeff",
    wallTintHex: "#eee6fa",
    ambientIntensity: 1.38,
    sunHex: "#ffe9f6",
    accentLightHex: "#d3b8ff",
    rankTargets: { S: 720, A: 500, B: 300 }
  },
  dye_workshop: {
    id: "dye_workshop",
    icon: "shift_dye_workshop",
    durationSec: 155,
    spawnIntervalSec: 9.5,
    maxQueue: 3,
    itemWeights: { cloak: 0.46, scarf: 0.22, shirt: 0.2, plush: 0.12 },
    monsterPool: ["chameleon", "a", "b"],
    delicateChance: 0.35,
    runawayChance: 0.15,
    lintSpriteIntervalSec: 40,
    hasSortBasket: true,
    hasBrushStation: false,
    hasAirDryRack: false,
    goalOrders: 6,
    skyHex: "#f8dfea",
    floorTintHex: "#fff4f8",
    wallTintHex: "#fce8f2",
    ambientIntensity: 1.48,
    sunHex: "#ffe6d8",
    accentLightHex: "#ffaae0",
    rankTargets: { S: 680, A: 470, B: 280 }
  },
  mudroom: {
    id: "mudroom",
    icon: "shift_mudroom",
    durationSec: 155,
    spawnIntervalSec: 9.2,
    maxQueue: 3,
    itemWeights: { boots: 0.44, quilt: 0.28, raincoat: 0.18, sock: 0.1 },
    monsterPool: ["ogre", "a", "c"],
    delicateChance: 0.18,
    runawayChance: 0.2,
    lintSpriteIntervalSec: 30,
    hasSortBasket: false,
    hasBrushStation: true,
    hasAirDryRack: false,
    goalOrders: 6,
    skyHex: "#e3edd6",
    floorTintHex: "#f8f5e8",
    wallTintHex: "#eef2e2",
    ambientIntensity: 1.5,
    sunHex: "#fff5d6",
    accentLightHex: "#d8e8a8",
    rankTargets: { S: 700, A: 480, B: 290 }
  },
  frost_dojo: {
    id: "frost_dojo",
    icon: "shift_frost_dojo",
    durationSec: 165,
    spawnIntervalSec: 9,
    maxQueue: 3,
    itemWeights: { scarf: 0.42, plush: 0.34, quilt: 0.14, shirt: 0.1 },
    monsterPool: ["yeti", "b", "c"],
    delicateChance: 0.65,
    runawayChance: 0.12,
    lintSpriteIntervalSec: 34,
    hasSortBasket: false,
    hasBrushStation: false,
    hasAirDryRack: false,
    goalOrders: 6,
    skyHex: "#d4f0ff",
    floorTintHex: "#eef9ff",
    wallTintHex: "#e4f4ff",
    ambientIntensity: 1.52,
    sunHex: "#effaff",
    accentLightHex: "#a8e4ff",
    rankTargets: { S: 720, A: 500, B: 300 }
  },
  midnight_express: {
    id: "midnight_express",
    icon: "shift_midnight_express",
    durationSec: 155,
    spawnIntervalSec: 8.2,
    maxQueue: 3,
    itemWeights: { uniform: 0.42, cloak: 0.18, boots: 0.16, plush: 0.12, sock: 0.12 },
    monsterPool: ["chameleon", "ogre", "yeti", "a"],
    delicateChance: 0.35,
    runawayChance: 0.42,
    lintSpriteIntervalSec: 26,
    hasSortBasket: true,
    hasBrushStation: true,
    hasAirDryRack: false,
    goalOrders: 7,
    skyHex: "#c6cef0",
    floorTintHex: "#edf0ff",
    wallTintHex: "#e4e8fa",
    ambientIntensity: 1.38,
    sunHex: "#ffefc8",
    accentLightHex: "#ffd880",
    rankTargets: { S: 820, A: 560, B: 340 }
  },
  muddy_sports_team: {
    id: "muddy_sports_team",
    icon: "shift_muddy_sports_team",
    durationSec: 165,
    spawnIntervalSec: 8.6,
    maxQueue: 3,
    itemWeights: { kit: 0.5, boots: 0.18, quilt: 0.18, sock: 0.14 },
    monsterPool: ["ogre", "a", "b", "c"],
    delicateChance: 0.18,
    runawayChance: 0.24,
    lintSpriteIntervalSec: 34,
    hasSortBasket: false,
    hasBrushStation: true,
    hasAirDryRack: false,
    goalOrders: 7,
    skyHex: "#dff3d6",
    floorTintHex: "#f5fae8",
    wallTintHex: "#eaf5df",
    ambientIntensity: 1.54,
    sunHex: "#fff7d4",
    accentLightHex: "#c8f09c",
    rankTargets: { S: 820, A: 560, B: 340 }
  },
  dye_bazaar: {
    id: "dye_bazaar",
    icon: "shift_dye_bazaar",
    durationSec: 165,
    spawnIntervalSec: 8.4,
    maxQueue: 3,
    itemWeights: { cloak: 0.46, costume: 0.22, scarf: 0.18, shirt: 0.14 },
    monsterPool: ["chameleon", "b", "c", "a"],
    delicateChance: 0.36,
    runawayChance: 0.16,
    lintSpriteIntervalSec: 32,
    hasSortBasket: true,
    hasBrushStation: false,
    hasAirDryRack: false,
    goalOrders: 7,
    skyHex: "#fce4c6",
    floorTintHex: "#fff6eb",
    wallTintHex: "#fae8d4",
    ambientIntensity: 1.52,
    sunHex: "#ffebc2",
    accentLightHex: "#ffb87a",
    rankTargets: { S: 860, A: 590, B: 360 }
  },
  yeti_inn: {
    id: "yeti_inn",
    icon: "shift_yeti_inn",
    durationSec: 180,
    spawnIntervalSec: 8.8,
    maxQueue: 3,
    itemWeights: { knitwear: 0.42, quilt: 0.32, scarf: 0.16, plush: 0.1 },
    monsterPool: ["yeti", "ogre", "b", "c"],
    delicateChance: 0.58,
    runawayChance: 0.12,
    lintSpriteIntervalSec: 36,
    hasSortBasket: false,
    hasBrushStation: false,
    hasAirDryRack: true,
    goalOrders: 7,
    skyHex: "#dceeff",
    floorTintHex: "#f4faff",
    wallTintHex: "#eaf4ff",
    ambientIntensity: 1.5,
    sunHex: "#fff2de",
    accentLightHex: "#ffd296",
    rankTargets: { S: 880, A: 610, B: 370 }
  },
  festival_rush: {
    id: "festival_rush",
    icon: "shift_festival_rush",
    durationSec: 170,
    spawnIntervalSec: 7.6,
    maxQueue: 3,
    itemWeights: { costume: 0.32, kit: 0.2, cloak: 0.18, knitwear: 0.16, quilt: 0.14 },
    monsterPool: ["chameleon", "ogre", "yeti", "a", "b", "c"],
    delicateChance: 0.42,
    runawayChance: 0.3,
    lintSpriteIntervalSec: 28,
    hasSortBasket: true,
    hasBrushStation: true,
    hasAirDryRack: true,
    goalOrders: 8,
    skyHex: "#f5d8e8",
    floorTintHex: "#fff3f7",
    wallTintHex: "#fae4ee",
    ambientIntensity: 1.46,
    sunHex: "#ffdf9e",
    accentLightHex: "#ff8ab8",
    rankTargets: { S: 1020, A: 700, B: 420 }
  },
  endless: {
    id: "endless",
    icon: "shift_endless",
    durationSec: 0,
    spawnIntervalSec: 9,
    maxQueue: 3,
    itemWeights: {
      shirt: 0.08,
      sock: 0.09,
      raincoat: 0.08,
      cloak: 0.11,
      quilt: 0.09,
      boots: 0.08,
      scarf: 0.08,
      plush: 0.07,
      uniform: 0.07,
      kit: 0.09,
      knitwear: 0.08,
      costume: 0.08
    },
    monsterPool: ["a", "b", "c", "chameleon", "ogre", "yeti"],
    delicateChance: 0.4,
    runawayChance: 0.35,
    lintSpriteIntervalSec: 32,
    hasSortBasket: true,
    hasBrushStation: true,
    hasAirDryRack: true,
    goalOrders: 10,
    skyHex: "#fbe8d8",
    floorTintHex: "#ffffff",
    wallTintHex: "#ffffff",
    ambientIntensity: 1.5,
    sunHex: "#fff3e2",
    accentLightHex: "#ffdcb8",
    rankTargets: { S: 1100, A: 720, B: 400 }
  }
};
var UPGRADE_PAIRS = {
  regular: [
    { id: "turbo_cart", icon: "trolley" },
    { id: "bubble_boost", icon: "soap" }
  ],
  rainy: [
    { id: "turbo_cart", icon: "trolley" },
    { id: "fast_dry", icon: "dryer" }
  ],
  midnight: [
    { id: "auto_sort", icon: "washer" },
    { id: "sock_magnet", icon: "magnet" }
  ],
  dye_workshop: [
    { id: "bubble_boost", icon: "soap" },
    { id: "flash_fold", icon: "stitch" }
  ],
  mudroom: [
    { id: "turbo_cart", icon: "trolley" },
    { id: "fast_dry", icon: "dryer" }
  ],
  frost_dojo: [
    { id: "auto_sort", icon: "washer" },
    { id: "fast_dry", icon: "dryer" }
  ],
  midnight_express: [
    { id: "turbo_cart", icon: "trolley" },
    { id: "flash_fold", icon: "stitch" }
  ],
  muddy_sports_team: [
    { id: "turbo_cart", icon: "trolley" },
    { id: "bubble_boost", icon: "soap" }
  ],
  dye_bazaar: [
    { id: "flash_fold", icon: "stitch" },
    { id: "bubble_boost", icon: "soap" }
  ],
  yeti_inn: [
    { id: "turbo_cart", icon: "trolley" },
    { id: "auto_sort", icon: "washer" }
  ],
  festival_rush: [
    { id: "turbo_cart", icon: "trolley" },
    { id: "flash_fold", icon: "stitch" }
  ],
  endless: [
    { id: "flash_fold", icon: "stitch" },
    { id: "auto_sort", icon: "washer" }
  ]
};
function sanitizeSeed(raw) {
  const clean = raw.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8);
  return clean || "WASH26";
}
function createSeededRng(seedStr) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  let a = h >>> 0;
  return () => {
    a |= 0;
    a = a + 1831565813 | 0;
    let tVal = Math.imul(a ^ a >>> 15, 1 | a);
    tVal = tVal + Math.imul(tVal ^ tVal >>> 7, 61 | tVal) ^ tVal;
    return ((tVal ^ tVal >>> 14) >>> 0) / 4294967296;
  };
}

// src/platform.ts
var SAVE_KEY = "monster_wash_save_v1";
var memStore = /* @__PURE__ */ new Map();
var DEFAULT_SAVE = {
  schemaVersion: 1,
  records: {},
  endlessUnlocked: false,
  muted: false,
  lastSeed: "WASH26",
  lang: "zh-TW",
  pacingMode: "patient"
};
function readFallback(key) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw) return JSON.parse(raw);
  } catch {
  }
  return memStore.has(key) ? memStore.get(key) : null;
}
function writeFallback(key, value) {
  memStore.set(key, value);
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
  }
}
async function loadSaveData() {
  let raw = null;
  try {
    if (window.pillowfort?.storage) {
      raw = await Promise.race([
        window.pillowfort.storage.get(SAVE_KEY, null),
        new Promise((res) => setTimeout(() => res(null), 600))
      ]);
    } else {
      raw = readFallback(SAVE_KEY);
    }
  } catch {
    raw = readFallback(SAVE_KEY);
  }
  if (!raw || typeof raw !== "object") {
    return structuredClone(DEFAULT_SAVE);
  }
  const obj = raw;
  const lang = obj.lang === "en" ? "en" : "zh-TW";
  const pacingMode = normalizePace(obj.pacingMode);
  return {
    schemaVersion: 1,
    records: obj.records && typeof obj.records === "object" ? obj.records : {},
    endlessUnlocked: Boolean(obj.endlessUnlocked),
    muted: Boolean(obj.muted),
    lastSeed: typeof obj.lastSeed === "string" && obj.lastSeed ? obj.lastSeed : "WASH26",
    lang,
    pacingMode
  };
}
async function persistSaveData(save) {
  try {
    if (window.pillowfort?.storage) {
      await window.pillowfort.storage.set(SAVE_KEY, save);
    } else {
      writeFallback(SAVE_KEY, save);
    }
  } catch {
    writeFallback(SAVE_KEY, save);
  }
}
function registerAutoSave(getter) {
  const storage = window.pillowfort?.storage;
  if (storage?.onAutoSave) {
    return storage.onAutoSave(() => ({ [SAVE_KEY]: getter() }), { intervalMs: 12e3 });
  }
  return () => {
  };
}
function computeRankAndMedal(score, targets) {
  if (score >= targets.S) return { rank: "S", medal: "gold" };
  if (score >= targets.A) return { rank: "A", medal: "silver" };
  if (score >= targets.B) return { rank: "B", medal: "bronze" };
  return { rank: "C", medal: "none" };
}
function updateRecord(save, shiftId, score, rank, medal) {
  const prev = save.records[shiftId];
  const order = { S: 4, A: 3, B: 2, C: 1 };
  const nextRank = !prev || order[rank] > order[prev.bestRank] ? rank : prev.bestRank;
  const medalOrder = { gold: 3, silver: 2, bronze: 1, none: 0 };
  const nextMedal = !prev || medalOrder[medal] > medalOrder[prev.medal] ? medal : prev.medal;
  save.records[shiftId] = {
    bestScore: Math.max(prev?.bestScore ?? 0, score),
    bestRank: nextRank,
    medal: nextMedal
  };
  if (shiftId !== "endless") {
    save.endlessUnlocked = true;
  }
  return save;
}
var touchActive = false;
function setTouchControlsActive(active) {
  touchActive = active;
  if (!active) {
    window.pillowfort?.gamepad?.setControls(null);
    return;
  }
  window.pillowfort?.gamepad?.setControls({
    dpad: "wasd",
    a: { label: t("touchPick"), key: "E" },
    b: { label: t("touchAct"), key: "F" }
  });
}
function refreshTouchControlLabels() {
  if (touchActive) {
    setTouchControlsActive(true);
  }
}
var prevPadA = false;
var prevPadB = false;
function pollHardwareGamepad() {
  const res = {
    moveX: 0,
    moveZ: 0,
    pickPressed: false,
    actionPressed: false
  };
  try {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads?.[0];
    if (!pad) {
      prevPadA = false;
      prevPadB = false;
      return res;
    }
    const ax0 = pad.axes[0] ?? 0;
    const ax1 = pad.axes[1] ?? 0;
    if (Math.abs(ax0) > 0.22) res.moveX = ax0;
    if (Math.abs(ax1) > 0.22) res.moveZ = ax1;
    if (pad.buttons[14]?.pressed) res.moveX = -1;
    if (pad.buttons[15]?.pressed) res.moveX = 1;
    if (pad.buttons[12]?.pressed) res.moveZ = -1;
    if (pad.buttons[13]?.pressed) res.moveZ = 1;
    const aDown = Boolean(pad.buttons[0]?.pressed);
    const bDown = Boolean(pad.buttons[1]?.pressed || pad.buttons[2]?.pressed);
    res.pickPressed = aDown && !prevPadA;
    res.actionPressed = bDown && !prevPadB;
    prevPadA = aDown;
    prevPadB = bDown;
  } catch {
  }
  return res;
}

// src/world.ts
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
var BASE_COUNTER_SPOTS = [
  { x: -5.3, z: 2.35 },
  { x: -3.6, z: 2.35 },
  { x: -1.9, z: 2.35 }
];
var BASE_CUSTOMER_SLOTS = [
  { x: -5.3, z: 3.95 },
  { x: -3.6, z: 3.95 },
  { x: -1.9, z: 3.95 }
];
var BASE_RACKS = [
  { color: "mint", x: 1.6, z: 2.4 },
  { color: "pink", x: 3.9, z: 2.4 },
  { color: "yellow", x: 6.2, z: 2.4 }
];
var SHIFT_LAYOUTS = {
  regular: {
    washers: [
      { x: -4.6, z: -3.7 },
      { x: -2, z: -3.7 },
      { x: 0.6, z: -3.7 }
    ],
    dryers: [
      { x: 3.4, z: -3.7 },
      { x: 5.9, z: -3.7 }
    ],
    airDryRacks: [],
    table: { x: 5.4, z: -0.3 },
    counterSpots: BASE_COUNTER_SPOTS,
    customerSlots: BASE_CUSTOMER_SLOTS,
    racks: BASE_RACKS,
    sortBasket: null,
    brushStation: null,
    trolleyStart: { x: 0, z: -0.4 },
    playerStart: { x: -1.4, z: 0.3 },
    lintSpawns: [{ x: 0.2, z: 0.4 }]
  },
  rainy: {
    washers: [
      { x: -4.6, z: -3.7 },
      { x: -2, z: -3.7 },
      { x: 0.6, z: -3.7 }
    ],
    dryers: [
      { x: 3.4, z: -3.7 },
      { x: 5.9, z: -3.7 }
    ],
    airDryRacks: [],
    table: { x: 5.4, z: -0.3 },
    counterSpots: BASE_COUNTER_SPOTS,
    customerSlots: BASE_CUSTOMER_SLOTS,
    racks: BASE_RACKS,
    sortBasket: null,
    brushStation: null,
    trolleyStart: { x: 0, z: -0.4 },
    playerStart: { x: -1.4, z: 0.3 },
    lintSpawns: [{ x: 0.2, z: 0.4 }]
  },
  midnight: {
    washers: [
      { x: -4.6, z: -3.7 },
      { x: -2, z: -3.7 },
      { x: 0.6, z: -3.7 }
    ],
    dryers: [
      { x: 3.4, z: -3.7 },
      { x: 5.9, z: -3.7 }
    ],
    airDryRacks: [],
    table: { x: 5.4, z: -0.3 },
    counterSpots: BASE_COUNTER_SPOTS,
    customerSlots: BASE_CUSTOMER_SLOTS,
    racks: BASE_RACKS,
    sortBasket: null,
    brushStation: null,
    trolleyStart: { x: 0, z: -0.4 },
    playerStart: { x: -1.4, z: 0.3 },
    lintSpawns: [
      { x: -2.4, z: -1.2 },
      { x: 2.2, z: -0.6 }
    ]
  },
  dye_workshop: {
    washers: [
      { x: -3.2, z: -3.7 },
      { x: -0.6, z: -3.7 },
      { x: 2, z: -3.7 }
    ],
    dryers: [
      { x: 5.6, z: -3.2, rotY: -Math.PI / 2 },
      { x: 5.6, z: -0.8, rotY: -Math.PI / 2 }
    ],
    airDryRacks: [],
    table: { x: 0.4, z: -0.4 },
    counterSpots: BASE_COUNTER_SPOTS,
    customerSlots: BASE_CUSTOMER_SLOTS,
    racks: BASE_RACKS,
    sortBasket: { x: -5.6, z: -0.6 },
    brushStation: null,
    trolleyStart: { x: -2.7, z: -0.4 },
    playerStart: { x: -2.2, z: 0.8 },
    lintSpawns: [
      { x: -2.4, z: -1.7 },
      { x: 3, z: -0.7 },
      { x: 0.4, z: 1.2 }
    ]
  },
  mudroom: {
    washers: [
      { x: -5.4, z: -3.6 },
      { x: -2.8, z: -3.7 },
      { x: -0.2, z: -3.7 }
    ],
    dryers: [
      { x: 2.8, z: -3.7 },
      { x: 5.4, z: -3.7 }
    ],
    airDryRacks: [],
    table: { x: 5.4, z: -0.3 },
    counterSpots: BASE_COUNTER_SPOTS,
    customerSlots: BASE_CUSTOMER_SLOTS,
    racks: BASE_RACKS,
    sortBasket: null,
    brushStation: { x: -5.6, z: -0.6 },
    trolleyStart: { x: 1.2, z: -0.5 },
    playerStart: { x: -1.8, z: 0.4 },
    lintSpawns: [
      { x: -2.4, z: -0.6 },
      { x: 2.4, z: -0.5 },
      { x: -0.4, z: 1 }
    ]
  },
  frost_dojo: {
    washers: [
      { x: -5.6, z: -3.2, rotY: Math.PI / 2 },
      { x: -5.6, z: -0.7, rotY: Math.PI / 2 },
      { x: -2.4, z: -3.7 }
    ],
    dryers: [
      { x: 2.4, z: -3.7 },
      { x: 5.6, z: -1.4, rotY: -Math.PI / 2 }
    ],
    airDryRacks: [],
    table: { x: 0, z: -0.9 },
    counterSpots: BASE_COUNTER_SPOTS,
    customerSlots: BASE_CUSTOMER_SLOTS,
    racks: BASE_RACKS,
    sortBasket: null,
    brushStation: null,
    trolleyStart: { x: 0, z: 0.85 },
    playerStart: { x: -2.4, z: 0.4 },
    lintSpawns: [
      { x: -2.8, z: -0.9 },
      { x: 2.8, z: -0.9 },
      { x: 0, z: -2.6 }
    ]
  },
  midnight_express: {
    washers: [
      { x: -4.6, z: -3.7 },
      { x: -2, z: -3.7 },
      { x: 0.6, z: -3.7 }
    ],
    dryers: [
      { x: 3.4, z: -3.7 },
      { x: 5.9, z: -3.7 }
    ],
    airDryRacks: [],
    table: { x: 5.4, z: -0.3 },
    counterSpots: BASE_COUNTER_SPOTS,
    customerSlots: BASE_CUSTOMER_SLOTS,
    racks: BASE_RACKS,
    sortBasket: { x: -5.6, z: -0.8 },
    brushStation: { x: -2.7, z: -0.8 },
    trolleyStart: { x: 0.8, z: -0.3 },
    playerStart: { x: -0.6, z: 0.6 },
    lintSpawns: [
      { x: -0.4, z: -1.8 },
      { x: 2.7, z: -0.4 },
      { x: -4.1, z: 0.5 }
    ]
  },
  muddy_sports_team: {
    washers: [
      { x: -5.6, z: -3.1, rotY: Math.PI / 2 },
      { x: -5.6, z: -0.9, rotY: Math.PI / 2 },
      { x: -2.6, z: -3.7 }
    ],
    dryers: [
      { x: 1.6, z: -3.7 },
      { x: 4.4, z: -3.7 }
    ],
    airDryRacks: [],
    table: { x: 3.5, z: -0.7 },
    counterSpots: BASE_COUNTER_SPOTS,
    customerSlots: BASE_CUSTOMER_SLOTS,
    racks: BASE_RACKS,
    sortBasket: null,
    brushStation: { x: -2.2, z: -0.7 },
    trolleyStart: { x: 0.3, z: 0.35 },
    playerStart: { x: -1.4, z: 0.8 },
    lintSpawns: [
      { x: 0.2, z: -1.8 },
      { x: 5.2, z: -1.2 }
    ]
  },
  dye_bazaar: {
    washers: [
      { x: -4.4, z: -3.7 },
      { x: -1.8, z: -3.7 },
      { x: 5.6, z: -3.1, rotY: -Math.PI / 2 }
    ],
    dryers: [
      { x: 1, z: -3.7 },
      { x: 3.4, z: -3.7 }
    ],
    airDryRacks: [],
    table: { x: 5.4, z: -0.2 },
    counterSpots: BASE_COUNTER_SPOTS,
    customerSlots: BASE_CUSTOMER_SLOTS,
    racks: BASE_RACKS,
    sortBasket: { x: -2.9, z: -0.9 },
    brushStation: null,
    trolleyStart: { x: 0.5, z: -0.4 },
    playerStart: { x: -1.1, z: 0.7 },
    lintSpawns: [
      { x: -5.2, z: -1.4 },
      { x: 2.6, z: -0.8 }
    ]
  },
  yeti_inn: {
    washers: [
      { x: -2.2, z: -3.7 },
      { x: 0.3, z: -3.7 },
      { x: 2.8, z: -3.7 }
    ],
    dryers: [{ x: 5.6, z: -3.1, rotY: -Math.PI / 2 }],
    airDryRacks: [
      { x: -5.5, z: -3.1, rotY: Math.PI / 2 },
      { x: -5.5, z: -0.9, rotY: Math.PI / 2 }
    ],
    table: { x: 5, z: -0.2 },
    counterSpots: BASE_COUNTER_SPOTS,
    customerSlots: BASE_CUSTOMER_SLOTS,
    racks: BASE_RACKS,
    sortBasket: null,
    brushStation: null,
    trolleyStart: { x: -1.6, z: 0.35 },
    playerStart: { x: 0.4, z: 0.65 },
    lintSpawns: [
      { x: -2.4, z: -1.5 },
      { x: 2.4, z: -1.1 }
    ]
  },
  festival_rush: {
    washers: [
      { x: -4.8, z: -3.7 },
      { x: -2.4, z: -3.7 },
      { x: 0, z: -3.7 }
    ],
    dryers: [
      { x: 2.8, z: -3.7 },
      { x: 5.3, z: -3.7 }
    ],
    airDryRacks: [{ x: 5.6, z: -0.9, rotY: -Math.PI / 2 }],
    table: { x: 2.1, z: -0.6 },
    counterSpots: BASE_COUNTER_SPOTS,
    customerSlots: BASE_CUSTOMER_SLOTS,
    racks: BASE_RACKS,
    sortBasket: { x: -5.7, z: -0.9 },
    brushStation: { x: -3.1, z: -0.9 },
    trolleyStart: { x: -0.6, z: 0.45 },
    playerStart: { x: -1.8, z: 0.85 },
    lintSpawns: [
      { x: -0.4, z: -1.9 },
      { x: 3.9, z: -1.7 }
    ]
  },
  endless: {
    washers: [
      { x: -4.6, z: -3.7 },
      { x: -2, z: -3.7 },
      { x: 0.6, z: -3.7 }
    ],
    dryers: [
      { x: 3.4, z: -3.7 },
      { x: 5.9, z: -3.7 }
    ],
    airDryRacks: [{ x: 2.8, z: -0.7 }],
    table: { x: 5.4, z: -0.3 },
    counterSpots: BASE_COUNTER_SPOTS,
    customerSlots: BASE_CUSTOMER_SLOTS,
    racks: BASE_RACKS,
    sortBasket: { x: -5.6, z: -0.8 },
    brushStation: { x: -2.7, z: -0.8 },
    trolleyStart: { x: 0.2, z: -0.2 },
    playerStart: { x: -1.1, z: 0.65 },
    lintSpawns: [
      { x: -0.4, z: -1.8 },
      { x: 2.7, z: -2 },
      { x: -4.1, z: 0.5 }
    ]
  }
};
function getShiftLayout(shiftId) {
  return SHIFT_LAYOUTS[shiftId] ?? SHIFT_LAYOUTS.regular;
}
function buildLayoutColliders(layout) {
  const boxes = [];
  for (const w of layout.washers) {
    boxes.push({ minX: w.x - 0.72, maxX: w.x + 0.72, minZ: w.z - 0.72, maxZ: w.z + 0.72 });
  }
  for (const d of layout.dryers) {
    boxes.push({ minX: d.x - 0.72, maxX: d.x + 0.72, minZ: d.z - 0.72, maxZ: d.z + 0.72 });
  }
  for (const ar of layout.airDryRacks) {
    boxes.push({ minX: ar.x - 0.74, maxX: ar.x + 0.74, minZ: ar.z - 0.62, maxZ: ar.z + 0.62 });
  }
  boxes.push({
    minX: layout.table.x - 1.12,
    maxX: layout.table.x + 1.12,
    minZ: layout.table.z - 0.72,
    maxZ: layout.table.z + 0.72
  });
  boxes.push({ minX: -6.35, maxX: -0.85, minZ: 1.65, maxZ: 3.25 });
  for (const r of layout.racks) {
    boxes.push({ minX: r.x - 0.72, maxX: r.x + 0.72, minZ: r.z - 0.65, maxZ: r.z + 0.72 });
  }
  if (layout.sortBasket) {
    boxes.push({
      minX: layout.sortBasket.x - 0.7,
      maxX: layout.sortBasket.x + 0.7,
      minZ: layout.sortBasket.z - 0.52,
      maxZ: layout.sortBasket.z + 0.52
    });
  }
  if (layout.brushStation) {
    boxes.push({
      minX: layout.brushStation.x - 0.7,
      maxX: layout.brushStation.x + 0.7,
      minZ: layout.brushStation.z - 0.52,
      maxZ: layout.brushStation.z + 0.52
    });
  }
  return boxes;
}
var ROOM_BOUNDS = {
  minX: -6.8,
  maxX: 6.9,
  minZ: -3.2,
  maxZ: 4.3
};
var FABRIC_ITEM_KEYS = /* @__PURE__ */ new Set([
  "sock",
  "shirt",
  "cloak",
  "quilt",
  "scarf",
  "plush",
  "uniform",
  "kit",
  "knitwear",
  "costume",
  "folded"
]);
function addPlumOutline(root, thickness = 1.055) {
  const outlineMat = new THREE.MeshBasicMaterial({
    color: 3940154,
    side: THREE.BackSide
  });
  const toOutline = [];
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      const n = obj.name.toLowerCase();
      if (n.includes("glass") || n.includes("drum") || n.includes("pupil") || n.includes("outline") || n.includes("water")) {
        return;
      }
      toOutline.push(obj);
    }
  });
  for (const m of toOutline) {
    const o = new THREE.Mesh(m.geometry, outlineMat);
    o.name = `${m.name}_outline`;
    o.scale.setScalar(thickness);
    o.castShadow = false;
    o.receiveShadow = false;
    m.add(o);
  }
}
function normalizeAndGround(sceneObj, targetHeight, fabricTex, fabricNorm, woodTex, applyFabric = false) {
  const wrapper = new THREE.Group();
  wrapper.add(sceneObj);
  sceneObj.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      child.castShadow = true;
      child.receiveShadow = true;
      if (child.material instanceof THREE.MeshStandardMaterial) {
        const lower = child.name.toLowerCase();
        const matName = (child.material.name || "").toLowerCase();
        if (lower.includes("glass")) {
          child.material = child.material.clone();
          child.material.transparent = true;
          child.material.opacity = 0.36;
          child.material.roughness = 0.08;
          child.castShadow = false;
        } else if (applyFabric && fabricTex && fabricNorm && !lower.includes("eye") && !lower.includes("pupil") && !lower.includes("clasp") && !lower.includes("badge") && !lower.includes("btn") && !lower.includes("mud") && !lower.includes("grass")) {
          child.material = child.material.clone();
          child.material.map = fabricTex;
          child.material.normalMap = fabricNorm;
          child.material.normalScale = new THREE.Vector2(0.45, 0.45);
          child.material.roughness = Math.max(child.material.roughness, 0.62);
        } else if (woodTex && (matName.includes("wood") || matName.includes("countertop") || lower.includes("countertop") || lower.includes("tabletop") || lower.includes("benchtop"))) {
          child.material = child.material.clone();
          child.material.map = woodTex;
          child.material.roughness = 0.44;
        }
      }
    }
  });
  const box = new THREE.Box3().setFromObject(sceneObj);
  const size = new THREE.Vector3();
  box.getSize(size);
  if (targetHeight && size.y > 1e-3) {
    const s = targetHeight / size.y;
    sceneObj.scale.multiplyScalar(s);
    box.setFromObject(sceneObj);
  }
  const center = new THREE.Vector3();
  box.getCenter(center);
  sceneObj.position.x -= center.x;
  sceneObj.position.z -= center.z;
  sceneObj.position.y -= box.min.y;
  return wrapper;
}
var DioramaWorld = class {
  constructor(canvas) {
    this.canvas = canvas;
    const w = canvas.clientWidth || window.innerWidth || 1280;
    const h = canvas.clientHeight || window.innerHeight || 720;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(w, h, false);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.camera = new THREE.PerspectiveCamera(36, w / h, 0.5, 90);
    this.camera.position.set(0, 12.8, 12.6);
    this.camera.lookAt(0, 0.3, -0.2);
    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.composer.addPass(new OutputPass());
    this.scene.add(this.layoutGroup);
    this.setupLighting();
    this.buildRoomShell();
    this.setupMarkers();
    canvas.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
  }
  canvas;
  scene = new THREE.Scene();
  camera;
  renderer;
  composer;
  hemiLight;
  dirLight;
  accentLight;
  windowGlowMat;
  floorMat;
  wallMat;
  fabricTex;
  fabricNorm;
  woodTex;
  templates = /* @__PURE__ */ new Map();
  layoutGroup = new THREE.Group();
  // Scene nodes
  helperRoot = new THREE.Group();
  helperModel = null;
  targetRing;
  matchedZoneRing;
  tutorialArrow;
  trolleyGroup = new THREE.Group();
  trolleySlotAnchors = [];
  machineVisuals = [];
  rackVisuals = [];
  tableRing = null;
  sortRing = null;
  brushRing = null;
  itemMeshes = /* @__PURE__ */ new Map();
  customerMeshes = /* @__PURE__ */ new Map();
  spillMeshes = /* @__PURE__ */ new Map();
  lintMeshes = /* @__PURE__ */ new Map();
  particles = [];
  weatherDrops = [];
  activeShift = "regular";
  activeLayout = SHIFT_LAYOUTS.regular;
  sharedParticleGeo = new THREE.IcosahedronGeometry(0.09, 1);
  setupLighting() {
    this.scene.background = new THREE.Color("#fff3da");
    this.scene.fog = new THREE.Fog("#fff3da", 26, 52);
    this.hemiLight = new THREE.HemisphereLight(16775662, 13940424, 1.55);
    this.scene.add(this.hemiLight);
    this.dirLight = new THREE.DirectionalLight(16774878, 2.35);
    this.dirLight.position.set(8, 15, 9);
    this.dirLight.castShadow = true;
    this.dirLight.shadow.mapSize.set(1024, 1024);
    this.dirLight.shadow.camera.near = 2;
    this.dirLight.shadow.camera.far = 38;
    this.dirLight.shadow.camera.left = -12;
    this.dirLight.shadow.camera.right = 12;
    this.dirLight.shadow.camera.top = 12;
    this.dirLight.shadow.camera.bottom = -12;
    this.dirLight.shadow.bias = -8e-4;
    this.scene.add(this.dirLight);
    this.accentLight = new THREE.PointLight(16770488, 14, 18, 2);
    this.accentLight.position.set(0, 4.2, -1.2);
    this.scene.add(this.accentLight);
  }
  buildRoomShell() {
    const texLoader = new THREE.TextureLoader();
    const floorTex = texLoader.load("assets/textures/floor_tile.png");
    floorTex.colorSpace = THREE.SRGBColorSpace;
    floorTex.wrapS = THREE.RepeatWrapping;
    floorTex.wrapT = THREE.RepeatWrapping;
    floorTex.repeat.set(7, 5.5);
    const floorNorm = texLoader.load("assets/textures/floor_tile_normal.png");
    floorNorm.wrapS = THREE.RepeatWrapping;
    floorNorm.wrapT = THREE.RepeatWrapping;
    floorNorm.repeat.set(7, 5.5);
    const wallTex = texLoader.load("assets/textures/wall_clay.png");
    wallTex.colorSpace = THREE.SRGBColorSpace;
    wallTex.wrapS = THREE.RepeatWrapping;
    wallTex.wrapT = THREE.ClampToEdgeWrapping;
    wallTex.repeat.set(4, 1);
    const rugTex = texLoader.load("assets/textures/rug_stripe.png");
    rugTex.colorSpace = THREE.SRGBColorSpace;
    this.fabricTex = texLoader.load("assets/textures/fabric_weave.png");
    this.fabricTex.colorSpace = THREE.SRGBColorSpace;
    this.fabricTex.wrapS = THREE.RepeatWrapping;
    this.fabricTex.wrapT = THREE.RepeatWrapping;
    this.fabricTex.repeat.set(2.5, 2.5);
    this.fabricNorm = texLoader.load("assets/textures/fabric_normal.png");
    this.fabricNorm.wrapS = THREE.RepeatWrapping;
    this.fabricNorm.wrapT = THREE.RepeatWrapping;
    this.fabricNorm.repeat.set(2.5, 2.5);
    this.woodTex = texLoader.load("assets/textures/counter_wood.png");
    this.woodTex.colorSpace = THREE.SRGBColorSpace;
    this.woodTex.wrapS = THREE.RepeatWrapping;
    this.woodTex.wrapT = THREE.RepeatWrapping;
    this.woodTex.repeat.set(2, 1);
    const floorGeo = new THREE.BoxGeometry(16.6, 0.5, 11.4);
    this.floorMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      normalMap: floorNorm,
      normalScale: new THREE.Vector2(0.55, 0.55),
      roughness: 0.58
    });
    const slabMat = new THREE.MeshStandardMaterial({ color: 15780280, roughness: 0.7 });
    const floor = new THREE.Mesh(floorGeo, [slabMat, slabMat, this.floorMat, slabMat, slabMat, slabMat]);
    floor.position.set(0, -0.25, 0.2);
    floor.receiveShadow = true;
    this.scene.add(floor);
    const porch = new THREE.Mesh(
      new THREE.BoxGeometry(6.8, 0.04, 1.8),
      new THREE.MeshStandardMaterial({ color: 16769218, roughness: 0.72 })
    );
    porch.position.set(-3.6, 0.02, 4.15);
    porch.receiveShadow = true;
    this.scene.add(porch);
    const rug = new THREE.Mesh(
      new THREE.PlaneGeometry(5.2, 3),
      new THREE.MeshStandardMaterial({ map: rugTex, roughness: 0.85 })
    );
    rug.rotation.x = -Math.PI / 2;
    rug.position.set(0.2, 0.015, 0.25);
    rug.receiveShadow = true;
    this.scene.add(rug);
    this.wallMat = new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.72 });
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(16.6, 4.4, 0.4), this.wallMat);
    backWall.position.set(0, 2.2, -5.2);
    backWall.receiveShadow = true;
    this.scene.add(backWall);
    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, 4.4, 11.4), this.wallMat);
    leftWall.position.set(-8.1, 2.2, 0.2);
    leftWall.receiveShadow = true;
    this.scene.add(leftWall);
    const winFrame = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 1.8, 0.24),
      new THREE.MeshStandardMaterial({ color: 3940154, roughness: 0.45 })
    );
    winFrame.position.set(2, 2.75, -4.96);
    this.scene.add(winFrame);
    this.windowGlowMat = new THREE.MeshStandardMaterial({
      color: 13170431,
      emissive: 10283263,
      emissiveIntensity: 0.55,
      roughness: 0.2
    });
    const winPane = new THREE.Mesh(new THREE.BoxGeometry(2.26, 1.46, 0.28), this.windowGlowMat);
    winPane.position.set(2, 2.75, -4.94);
    this.scene.add(winPane);
    const mullionV = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, 1.48, 0.32),
      new THREE.MeshStandardMaterial({ color: 16775403, roughness: 0.45 })
    );
    mullionV.position.set(2, 2.75, -4.92);
    const mullionH = new THREE.Mesh(
      new THREE.BoxGeometry(2.28, 0.1, 0.32),
      new THREE.MeshStandardMaterial({ color: 16775403, roughness: 0.45 })
    );
    mullionH.position.set(2, 2.75, -4.92);
    this.scene.add(mullionV, mullionH);
    const flagCols = [16752315, 9103051, 16769154, 16752315, 9103051, 16769154];
    for (let i = 0; i < 10; i++) {
      const fx = -6.2 + i * 1.38;
      const fy = 4.05 - Math.sin(i / 9 * Math.PI) * 0.32;
      const flag = new THREE.Mesh(
        new THREE.ConeGeometry(0.24, 0.42, 4),
        new THREE.MeshStandardMaterial({ color: flagCols[i % flagCols.length], roughness: 0.5 })
      );
      flag.rotation.z = Math.PI;
      flag.rotation.y = Math.PI / 4;
      flag.position.set(fx, fy, -4.85);
      this.scene.add(flag);
    }
    const dropGeo = new THREE.IcosahedronGeometry(0.06, 0);
    const dropMat = new THREE.MeshBasicMaterial({ color: 11069695, transparent: true, opacity: 0.72 });
    for (let i = 0; i < 28; i++) {
      const d = new THREE.Mesh(dropGeo, dropMat);
      d.visible = false;
      d.position.set((Math.random() - 0.5) * 14, 1 + Math.random() * 5, -4.6 + Math.random() * 9);
      this.scene.add(d);
      this.weatherDrops.push(d);
    }
  }
  setupMarkers() {
    this.targetRing = new THREE.Mesh(
      new THREE.RingGeometry(0.68, 0.88, 32),
      new THREE.MeshBasicMaterial({ color: 16739229, side: THREE.DoubleSide, transparent: true, opacity: 0.88 })
    );
    this.targetRing.rotation.x = -Math.PI / 2;
    this.targetRing.position.y = 0.04;
    this.targetRing.visible = false;
    this.scene.add(this.targetRing);
    this.matchedZoneRing = new THREE.Mesh(
      new THREE.RingGeometry(0.86, 1.18, 36),
      new THREE.MeshBasicMaterial({ color: 4044952, side: THREE.DoubleSide, transparent: true, opacity: 0.72 })
    );
    this.matchedZoneRing.rotation.x = -Math.PI / 2;
    this.matchedZoneRing.position.y = 0.035;
    this.matchedZoneRing.visible = false;
    this.scene.add(this.matchedZoneRing);
    this.tutorialArrow = new THREE.Group();
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(0.24, 0.42, 12),
      new THREE.MeshStandardMaterial({ color: 16765286, emissive: 16754219, emissiveIntensity: 0.35 })
    );
    cone.rotation.x = Math.PI;
    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.09, 0.09, 0.32, 10),
      new THREE.MeshStandardMaterial({ color: 16765286, emissive: 16754219, emissiveIntensity: 0.35 })
    );
    stem.position.y = 0.32;
    this.tutorialArrow.add(cone, stem);
    addPlumOutline(this.tutorialArrow, 1.08);
    this.tutorialArrow.visible = false;
    this.scene.add(this.tutorialArrow);
  }
  async loadAssets() {
    const loader = new GLTFLoader();
    const paths = [
      ["helper", "assets/models/helper.glb", 1.12],
      ["washer", "assets/models/washer.glb", 1.55],
      ["dryer", "assets/models/dryer.glb", 1.55],
      ["trolley", "assets/models/trolley.glb", 1.05],
      ["counter", "assets/models/counter.glb", 1.15],
      ["rack", "assets/models/rack.glb", 1.48],
      ["table", "assets/models/table.glb", 1.15],
      ["sort_basket", "assets/models/sort_basket.glb", 0.96],
      ["brush_station", "assets/models/brush_station.glb", 1.02],
      ["air_rack", "assets/models/air_rack.glb", 1.42],
      ["monster_a", "assets/models/monster_a.glb", 1.55],
      ["monster_b", "assets/models/monster_b.glb", 1.65],
      ["monster_c", "assets/models/monster_c.glb", 1.45],
      ["monster_chameleon", "assets/models/monster_chameleon.glb", 1.58],
      ["monster_ogre", "assets/models/monster_ogre.glb", 1.64],
      ["monster_yeti", "assets/models/monster_yeti.glb", 1.66],
      ["lint_sprite", "assets/models/lint_sprite.glb", 0.92],
      ["sock", "assets/models/item_sock.glb", 0.68],
      ["raincoat", "assets/models/item_raincoat.glb", 0.76],
      ["shirt", "assets/models/item_shirt.glb", 0.68],
      ["cloak", "assets/models/item_cloak.glb", 0.8],
      ["quilt", "assets/models/item_quilt.glb", 0.56],
      ["boots", "assets/models/item_boots.glb", 0.64],
      ["scarf", "assets/models/item_scarf.glb", 0.58],
      ["plush", "assets/models/item_plush.glb", 0.72],
      ["uniform", "assets/models/item_uniform.glb", 0.72],
      ["kit", "assets/models/item_kit.glb", 0.7],
      ["knitwear", "assets/models/item_knitwear.glb", 0.68],
      ["costume", "assets/models/item_costume.glb", 0.76],
      ["folded", "assets/models/item_folded.glb", 0.42],
      ["basket", "assets/models/decor_basket.glb", 0.65],
      ["detergent", "assets/models/decor_detergent.glb", 0.56],
      ["plant", "assets/models/decor_plant.glb", 1.15]
    ];
    await Promise.all(
      paths.map(async ([key, url, height]) => {
        const gltf = await loader.loadAsync(url);
        const norm = normalizeAndGround(
          gltf.scene,
          height,
          this.fabricTex,
          this.fabricNorm,
          this.woodTex,
          FABRIC_ITEM_KEYS.has(key)
        );
        const isSmall = FABRIC_ITEM_KEYS.has(key) || key === "raincoat" || key === "boots";
        addPlumOutline(norm, isSmall ? 1.06 : 1.045);
        this.templates.set(key, norm);
      })
    );
    this.populatePersistentActors();
    this.rebuildShiftLayout("regular");
  }
  cloneTemplate(key) {
    const tpl = this.templates.get(key);
    if (!tpl) return new THREE.Group();
    return tpl.clone(true);
  }
  populatePersistentActors() {
    this.helperModel = this.cloneTemplate("helper");
    this.helperRoot.add(this.helperModel);
    this.scene.add(this.helperRoot);
    const counter = this.cloneTemplate("counter");
    counter.position.set(-3.6, 0, 2.45);
    this.scene.add(counter);
    const det1 = this.cloneTemplate("detergent");
    det1.position.set(-6.05, 1.03, 2.72);
    this.scene.add(det1);
    const plant1 = this.cloneTemplate("plant");
    plant1.position.set(-7.1, 0, -4.1);
    this.scene.add(plant1);
    const plant2 = this.cloneTemplate("plant");
    plant2.position.set(7.1, 0, -4.1);
    plant2.scale.setScalar(0.9);
    this.scene.add(plant2);
    const trolleyModel = this.cloneTemplate("trolley");
    this.trolleyGroup.add(trolleyModel);
    for (let i = 0; i < 4; i++) {
      const a = new THREE.Group();
      a.position.set(
        i % 2 === 0 ? -0.18 : 0.18,
        0.72 + Math.floor(i / 2) * 0.18,
        i < 2 ? -0.16 : 0.16
      );
      this.trolleyGroup.add(a);
      this.trolleySlotAnchors.push(a);
    }
    this.scene.add(this.trolleyGroup);
  }
  rebuildShiftLayout(shiftId) {
    this.activeShift = shiftId;
    const layout = getShiftLayout(shiftId);
    this.activeLayout = layout;
    while (this.layoutGroup.children.length > 0) {
      this.layoutGroup.remove(this.layoutGroup.children[0]);
    }
    for (const g of this.itemMeshes.values()) this.scene.remove(g);
    this.itemMeshes.clear();
    for (const g of this.customerMeshes.values()) this.scene.remove(g);
    this.customerMeshes.clear();
    for (const g of this.spillMeshes.values()) this.scene.remove(g);
    this.spillMeshes.clear();
    for (const g of this.lintMeshes.values()) this.scene.remove(g);
    this.lintMeshes.clear();
    this.machineVisuals = [];
    this.rackVisuals = [];
    this.tableRing = null;
    this.sortRing = null;
    this.brushRing = null;
    const table = this.cloneTemplate("table");
    table.position.set(layout.table.x, 0, layout.table.z);
    this.layoutGroup.add(table);
    this.tableRing = new THREE.Mesh(
      new THREE.RingGeometry(0.95, 1.12, 32),
      new THREE.MeshBasicMaterial({ color: 16752315, side: THREE.DoubleSide, transparent: true, opacity: 0.45 })
    );
    this.tableRing.rotation.x = -Math.PI / 2;
    this.tableRing.position.set(layout.table.x, 0.02, layout.table.z);
    this.layoutGroup.add(this.tableRing);
    const det2 = this.cloneTemplate("detergent");
    det2.position.set(layout.table.x + 0.72, 0.98, layout.table.z + 0.36);
    this.layoutGroup.add(det2);
    const placeMachine = (pos, kind) => {
      const m = this.cloneTemplate(kind);
      const rotY = pos.rotY ?? 0;
      m.position.set(pos.x, 0, pos.z);
      m.rotation.y = rotY;
      this.layoutGroup.add(m);
      const drum = m.getObjectByName("Drum") ?? null;
      const fwdX = Math.sin(rotY);
      const fwdZ = Math.cos(rotY);
      const baseCol = kind === "washer" ? 8315075 : kind === "air_rack" ? 9103103 : 16769154;
      const emCol = kind === "washer" ? 4044952 : kind === "air_rack" ? 6080240 : 15774761;
      const beacon = new THREE.Mesh(
        new THREE.SphereGeometry(0.14, 12, 10),
        new THREE.MeshStandardMaterial({
          color: baseCol,
          emissive: emCol,
          emissiveIntensity: 0.45
        })
      );
      beacon.position.set(pos.x + fwdX * 0.28, kind === "air_rack" ? 1.66 : 1.8, pos.z + fwdZ * 0.28);
      this.layoutGroup.add(beacon);
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.64, 0.78, 28),
        new THREE.MeshBasicMaterial({
          color: baseCol,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.48
        })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(pos.x + fwdX * 0.92, 0.02, pos.z + fwdZ * 0.92);
      this.layoutGroup.add(ring);
      const foamRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.38, 0.06, 8, 18),
        new THREE.MeshStandardMaterial({ color: 16777215, emissive: 13170431, emissiveIntensity: 0.3, roughness: 0.3 })
      );
      foamRing.position.set(pos.x + fwdX * 0.66, 0.68, pos.z + fwdZ * 0.66);
      foamRing.rotation.y = rotY;
      foamRing.visible = false;
      this.layoutGroup.add(foamRing);
      this.machineVisuals.push({ group: m, baseX: pos.x, baseZ: pos.z, drum, beacon, ring, foamRing });
    };
    layout.washers.forEach((p) => placeMachine(p, "washer"));
    layout.dryers.forEach((p) => placeMachine(p, "dryer"));
    layout.airDryRacks.forEach((p) => placeMachine(p, "air_rack"));
    layout.racks.forEach((r) => {
      const rack = this.cloneTemplate("rack");
      rack.position.set(r.x, 0, r.z);
      const sign = rack.getObjectByName("ColorSign");
      if (sign instanceof THREE.Mesh) {
        sign.material = new THREE.MeshStandardMaterial({
          color: COLOR_META[r.color].num,
          roughness: 0.35
        });
      }
      this.layoutGroup.add(rack);
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.68, 0.88, 30),
        new THREE.MeshBasicMaterial({
          color: COLOR_META[r.color].num,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.58
        })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(r.x, 0.02, r.z - 0.88);
      this.layoutGroup.add(ring);
      this.rackVisuals.push({ color: r.color, group: rack, ring });
    });
    if (layout.sortBasket) {
      const sb = this.cloneTemplate("sort_basket");
      sb.position.set(layout.sortBasket.x, 0, layout.sortBasket.z);
      this.layoutGroup.add(sb);
      this.sortRing = new THREE.Mesh(
        new THREE.RingGeometry(0.76, 0.94, 30),
        new THREE.MeshBasicMaterial({ color: 13659332, side: THREE.DoubleSide, transparent: true, opacity: 0.55 })
      );
      this.sortRing.rotation.x = -Math.PI / 2;
      this.sortRing.position.set(layout.sortBasket.x, 0.02, layout.sortBasket.z);
      this.layoutGroup.add(this.sortRing);
    }
    if (layout.brushStation) {
      const bs = this.cloneTemplate("brush_station");
      bs.position.set(layout.brushStation.x, 0, layout.brushStation.z);
      this.layoutGroup.add(bs);
      this.brushRing = new THREE.Mesh(
        new THREE.RingGeometry(0.76, 0.94, 30),
        new THREE.MeshBasicMaterial({ color: 16745847, side: THREE.DoubleSide, transparent: true, opacity: 0.55 })
      );
      this.brushRing.rotation.x = -Math.PI / 2;
      this.brushRing.position.set(layout.brushStation.x, 0.02, layout.brushStation.z);
      this.layoutGroup.add(this.brushRing);
    }
  }
  applyShiftAtmosphere(shiftId) {
    this.activeShift = shiftId;
    const cfg = SHIFTS[shiftId];
    this.scene.background = new THREE.Color(cfg.skyHex);
    this.scene.fog = new THREE.Fog(cfg.skyHex, 26, 52);
    this.hemiLight.intensity = cfg.ambientIntensity;
    this.dirLight.color.set(cfg.sunHex);
    this.accentLight.color.set(cfg.accentLightHex);
    this.floorMat.color.set(cfg.floorTintHex);
    this.wallMat.color.set(cfg.wallTintHex);
    if (shiftId === "midnight" || shiftId === "midnight_express") {
      this.dirLight.intensity = 2.05;
      this.accentLight.intensity = 22;
      this.windowGlowMat.color.set(8155094);
      this.windowGlowMat.emissive.set(10193407);
      this.windowGlowMat.emissiveIntensity = 0.78;
    } else if (shiftId === "frost_dojo" || shiftId === "yeti_inn") {
      this.dirLight.intensity = 2.28;
      this.accentLight.intensity = shiftId === "yeti_inn" ? 20 : 18;
      this.windowGlowMat.color.set(12120319);
      this.windowGlowMat.emissive.set(8313087);
      this.windowGlowMat.emissiveIntensity = 0.72;
    } else if (shiftId === "dye_workshop" || shiftId === "dye_bazaar") {
      this.dirLight.intensity = 2.34;
      this.accentLight.intensity = 19;
      this.windowGlowMat.color.set(shiftId === "dye_bazaar" ? 16770232 : 16766700);
      this.windowGlowMat.emissive.set(shiftId === "dye_bazaar" ? 16758892 : 16752342);
      this.windowGlowMat.emissiveIntensity = 0.65;
    } else if (shiftId === "festival_rush") {
      this.dirLight.intensity = 2.2;
      this.accentLight.intensity = 24;
      this.windowGlowMat.color.set(16765606);
      this.windowGlowMat.emissive.set(16747192);
      this.windowGlowMat.emissiveIntensity = 0.76;
    } else if (shiftId === "muddy_sports_team") {
      this.dirLight.intensity = 2.45;
      this.accentLight.intensity = 15;
      this.windowGlowMat.color.set(14219460);
      this.windowGlowMat.emissive.set(11464858);
      this.windowGlowMat.emissiveIntensity = 0.56;
    } else if (shiftId === "rainy") {
      this.dirLight.intensity = 2.08;
      this.accentLight.intensity = 14;
      this.windowGlowMat.color.set(10213102);
      this.windowGlowMat.emissive.set(8112360);
      this.windowGlowMat.emissiveIntensity = 0.55;
    } else {
      this.dirLight.intensity = 2.4;
      this.accentLight.intensity = 14;
      this.windowGlowMat.color.set(13170431);
      this.windowGlowMat.emissive.set(10283263);
      this.windowGlowMat.emissiveIntensity = 0.55;
    }
    const showWeather = shiftId === "rainy" || shiftId === "midnight" || shiftId === "frost_dojo" || shiftId === "midnight_express" || shiftId === "yeti_inn" || shiftId === "festival_rush";
    for (const d of this.weatherDrops) {
      d.visible = showWeather;
      const mat = d.material;
      if (shiftId === "rainy") {
        mat.color.set(10216191);
        d.scale.set(0.7, 2.2, 0.7);
      } else if (shiftId === "frost_dojo" || shiftId === "yeti_inn") {
        mat.color.set(16777215);
        d.scale.set(1.1, 1.1, 1.1);
      } else if (shiftId === "midnight" || shiftId === "midnight_express" || shiftId === "festival_rush") {
        mat.color.set(shiftId === "festival_rush" ? 16763e3 : 16770984);
        d.scale.set(1.15, 1.15, 1.15);
      }
    }
  }
  spawnParticles(x, y, z, colorHex, count = 8, speed = 2.2, gravity = -4) {
    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: colorHex });
      const mesh = new THREE.Mesh(this.sharedParticleGeo, mat);
      mesh.position.set(x, y, z);
      this.scene.add(mesh);
      const ang = i / count * Math.PI * 2 + Math.random() * 0.5;
      const spd = speed * (0.5 + Math.random() * 0.7);
      this.particles.push({
        mesh,
        vx: Math.cos(ang) * spd,
        vy: Math.abs(gravity) > 0.5 ? 1.5 + Math.random() * 1.8 : 0.7 + Math.random() * 0.9,
        vz: Math.sin(ang) * spd,
        life: 0,
        maxLife: 0.45 + Math.random() * 0.35,
        scaleStart: 0.95,
        scaleEnd: 0.05,
        gravity
      });
    }
  }
  createSpillMesh(kind) {
    const g = new THREE.Group();
    const col = kind === "dye" ? 13127362 : kind === "mud" ? 8214588 : 15399679;
    const emissive = kind === "dye" ? 6035546 : kind === "mud" ? 2496526 : 9168127;
    const mat = new THREE.MeshStandardMaterial({
      color: col,
      emissive,
      emissiveIntensity: kind === "foam" ? 0.25 : 0.12,
      roughness: kind === "mud" ? 0.45 : 0.18,
      transparent: true,
      opacity: kind === "foam" ? 0.88 : 0.84
    });
    const puddle = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.82, 0.04, 18), mat);
    puddle.position.y = 0.025;
    puddle.receiveShadow = true;
    g.add(puddle);
    const sub = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.46, 0.04, 14), mat);
    sub.position.set(0.45, 0.026, 0.25);
    g.add(sub);
    const bMat = new THREE.MeshStandardMaterial({
      color: kind === "foam" ? 16777215 : col,
      roughness: 0.15
    });
    for (let i = 0; i < 4; i++) {
      const ang = i / 4 * Math.PI * 2 + 0.4;
      const b = new THREE.Mesh(new THREE.IcosahedronGeometry(kind === "foam" ? 0.16 : 0.1, 1), bMat);
      b.position.set(Math.cos(ang) * 0.32, kind === "foam" ? 0.12 : 0.06, Math.sin(ang) * 0.28);
      g.add(b);
    }
    return g;
  }
  syncState(params) {
    const {
      dt,
      time,
      player,
      trolley,
      machines,
      items,
      orders,
      spills,
      lintSprites,
      highlightPos,
      matchedZone,
      tutorialPos
    } = params;
    this.helperRoot.position.set(player.x, 0, player.z);
    this.helperRoot.rotation.y = player.rotY;
    if (this.helperModel) {
      const walkBob = player.moving ? Math.abs(Math.sin(time * 13)) : Math.sin(time * 3.2) * 0.15;
      const sy = player.moving ? 1 + Math.sin(time * 26) * 0.08 : 1 + Math.sin(time * 3.2) * 0.03;
      const sxz = 1 / Math.sqrt(sy);
      this.helperModel.scale.set(sxz, sy, sxz);
      this.helperModel.position.y = player.moving ? walkBob * 0.13 : Math.max(0, walkBob * 0.05);
      const armL = this.helperModel.getObjectByName("ArmL");
      const armR = this.helperModel.getObjectByName("ArmR");
      const raise = player.carrying || player.pushingTrolley ? 0.22 : 0;
      if (armL) armL.position.y = 0.54 + raise;
      if (armR) armR.position.y = 0.54 + raise;
    }
    const targetCamX = THREE.MathUtils.clamp(player.x * 0.42, -3, 3);
    const targetCamZ = THREE.MathUtils.clamp(12.2 + player.z * 0.25, 11.2, 13.8);
    this.camera.position.x += (targetCamX - this.camera.position.x) * Math.min(1, dt * 4.5);
    this.camera.position.z += (targetCamZ - this.camera.position.z) * Math.min(1, dt * 4.5);
    this.camera.lookAt(targetCamX * 0.55, 0.4, -0.35 + player.z * 0.12);
    this.trolleyGroup.position.set(trolley.x, 0, trolley.z);
    this.trolleyGroup.rotation.y = trolley.rotY;
    machines.forEach((m, idx) => {
      const vis = this.machineVisuals[idx];
      if (!vis) return;
      if (vis.drum) {
        vis.drum.rotation.y = m.drumAngle;
      }
      const almost = m.running && m.duration - m.progress <= 2 && m.kind !== "air_rack";
      if (m.running) {
        if (m.kind === "air_rack") {
          vis.group.position.set(vis.baseX, 0, vis.baseZ);
          vis.foamRing.visible = false;
        } else {
          const wob = Math.sin(time * (almost ? 48 : 32) + idx) * (almost ? .065 : .022);
          vis.group.position.set(vis.baseX + wob, Math.abs(wob) * 0.5, vis.baseZ);
          vis.foamRing.visible = m.kind === "washer";
          if (vis.foamRing.visible) {
            vis.foamRing.rotation.z = time * 3.5;
            const sc = 0.92 + Math.sin(time * 10 + idx) * 0.1;
            vis.foamRing.scale.setScalar(sc);
          }
        }
      } else {
        vis.group.position.set(vis.baseX, 0, vis.baseZ);
        vis.foamRing.visible = false;
      }
      const bMat = vis.beacon.material;
      const rMat = vis.ring.material;
      if (m.mismatchGrace > 0) {
        const flash = Math.sin(time * 14) > 0;
        bMat.color.set(flash ? 16729982 : 16769154);
        bMat.emissive.set(flash ? 16729982 : 15774761);
        rMat.color.set(16729982);
      } else if (almost) {
        bMat.color.set(0xfff0a5);
        bMat.emissive.set(0xffbf4f);
        rMat.color.set(0xffd468);
      } else if (m.done) {
        bMat.color.set(8315075);
        bMat.emissive.set(4044952);
        rMat.color.set(5171384);
      } else if (m.running) {
        const runCol = m.kind === "air_rack" ? 9103103 : m.kind === "washer" && m.mode === "delicate" ? 10283263 : 16769154;
        const runEm = m.kind === "air_rack" ? 6080240 : m.kind === "washer" && m.mode === "delicate" ? 6080240 : 15774761;
        bMat.color.set(runCol);
        bMat.emissive.set(runEm);
        if (Math.random() < dt * 8) {
          this.spawnParticles(
            m.x + (Math.random() - 0.5) * 0.55,
            m.kind === "washer" ? 0.85 : m.kind === "air_rack" ? 1.15 : 1.55,
            m.z + (m.kind === "washer" ? 0.55 : 0),
            m.kind === "air_rack" ? 14219007 : m.kind === "washer" ? m.mode === "delicate" ? 13169919 : 16777215 : 16774614,
            1,
            m.kind === "air_rack" ? 0.65 : 0.4,
            m.kind === "air_rack" ? 0.4 : 1.4
          );
        }
      } else {
        const col = m.kind === "washer" ? m.mode === "delicate" ? 10283263 : 8315075 : m.kind === "air_rack" ? 9103103 : 16769154;
        bMat.color.set(col);
        bMat.emissive.set(col);
        rMat.color.set(col);
      }
    });
    const activeItemIds = /* @__PURE__ */ new Set();
    for (const item of items) {
      activeItemIds.add(item.id);
      let meshGroup = this.itemMeshes.get(item.id);
      const wantFolded = item.stage === "folded";
      const expectedTag = wantFolded ? `folded_${item.color}` : item.kind;
      if (!meshGroup || meshGroup.userData.tag !== expectedTag) {
        if (meshGroup) {
          this.scene.remove(meshGroup);
        }
        meshGroup = this.cloneTemplate(wantFolded ? "folded" : item.kind);
        meshGroup.userData.tag = expectedTag;
        if (wantFolded) {
          const fold1 = meshGroup.getObjectByName("Fold1");
          const fold2 = meshGroup.getObjectByName("Fold2");
          const colNum = COLOR_META[item.color].num;
          for (const part of [fold1, fold2]) {
            if (part instanceof THREE.Mesh) {
              part.material = new THREE.MeshStandardMaterial({
                color: colNum,
                map: this.fabricTex,
                normalMap: this.fabricNorm,
                normalScale: new THREE.Vector2(0.4, 0.4),
                roughness: 0.62
              });
            }
          }
        }
        this.scene.add(meshGroup);
        this.itemMeshes.set(item.id, meshGroup);
      }
      const hostMachine = item.holder === "washer" || item.holder === "dryer" ? machines.find((mc) => mc.id === item.holderIndex) : void 0;
      const hangingOnAirRack = hostMachine?.kind === "air_rack";
      const hiddenInMachine = !hangingOnAirRack && (item.holder === "washer" || item.holder === "dryer") && (item.stage === "washing" || item.stage === "drying");
      meshGroup.visible = !hiddenInMachine;
      if (item.kind === "sock") {
        meshGroup.traverse((o) => {
          if (o.name.startsWith("RunEye") || o.name.startsWith("RunPupil")) {
            o.visible = item.stage === "runaway";
          }
        });
      }
      if (item.kind === "boots") {
        meshGroup.traverse((o) => {
          if (o.name.startsWith("MudSpot")) {
            o.visible = item.needsBrush && !item.brushed;
          }
        });
      }
      if (item.kind === "kit") {
        meshGroup.traverse((o) => {
          if (o.name.startsWith("GrassSpot")) {
            o.visible = item.needsBrush && !item.brushed;
          }
        });
      }
      if (item.holder === "player") {
        meshGroup.position.set(
          player.x + Math.sin(player.rotY) * 0.56,
          0.62 + (this.helperModel?.position.y ?? 0),
          player.z + Math.cos(player.rotY) * 0.56
        );
        meshGroup.rotation.y = player.rotY;
      } else if (item.holder === "trolley") {
        const slotIdx = Math.max(0, Math.min(3, item.holderIndex));
        const anchor = this.trolleySlotAnchors[slotIdx];
        if (anchor) {
          const worldP = new THREE.Vector3();
          anchor.getWorldPosition(worldP);
          meshGroup.position.copy(worldP);
        } else {
          meshGroup.position.set(trolley.x, 0.8, trolley.z);
        }
        meshGroup.rotation.y = trolley.rotY;
      } else if (hangingOnAirRack && hostMachine) {
        const sway = Math.sin(time * 3.8 + item.id) * 0.08;
        meshGroup.position.set(hostMachine.x, 0.88, hostMachine.z);
        meshGroup.rotation.y = sway;
      } else {
        const hopY = item.stage === "runaway" ? Math.abs(Math.sin(item.hopPhase)) * 0.36 : 0;
        meshGroup.position.set(item.x, item.y + hopY, item.z);
        meshGroup.rotation.y = item.rotY;
      }
      if (item.stage === "wet" && !hiddenInMachine && Math.random() < dt * 4) {
        this.spawnParticles(item.x, item.y + 0.3, item.z, 7526143, 1, 0.3, -4.5);
      }
      const sc = item.shrunk ? 0.72 : 1;
      meshGroup.scale.setScalar(sc);
    }
    for (const [id, g] of this.itemMeshes.entries()) {
      if (!activeItemIds.has(id)) {
        this.scene.remove(g);
        this.itemMeshes.delete(id);
      }
    }
    const activeOrders = /* @__PURE__ */ new Set();
    for (const o of orders) {
      activeOrders.add(o.id);
      let m = this.customerMeshes.get(o.id);
      if (!m || m.userData.variant !== o.monsterVariant) {
        if (m) this.scene.remove(m);
        m = this.cloneTemplate(`monster_${o.monsterVariant}`);
        m.userData.variant = o.monsterVariant;
        this.scene.add(m);
        this.customerMeshes.set(o.id, m);
      }
      const slot = this.activeLayout.customerSlots[o.slotIndex] ?? this.activeLayout.customerSlots[0];
      const happyJump = o.happyTimer > 0 ? Math.abs(Math.sin(time * 16)) * 0.45 : Math.sin(time * 3 + o.id) * 0.04;
      m.position.set(slot.x, Math.max(0, happyJump), slot.z + (o.leaving ? 1.4 : 0));
      m.rotation.y = Math.PI * 0.78;
    }
    for (const [id, g] of this.customerMeshes.entries()) {
      if (!activeOrders.has(id)) {
        this.scene.remove(g);
        this.customerMeshes.delete(id);
      }
    }
    const activeSpills = /* @__PURE__ */ new Set();
    for (const s of spills) {
      activeSpills.add(s.id);
      let g = this.spillMeshes.get(s.id);
      if (!g) {
        g = this.createSpillMesh(s.kind);
        this.scene.add(g);
        this.spillMeshes.set(s.id, g);
      }
      g.position.set(s.x, 0, s.z);
      const pulse = 1 + Math.sin(time * 4 + s.id) * 0.04;
      g.scale.set(pulse, 1, pulse);
    }
    for (const [id, g] of this.spillMeshes.entries()) {
      if (!activeSpills.has(id)) {
        this.scene.remove(g);
        this.spillMeshes.delete(id);
      }
    }
    const activeLint = /* @__PURE__ */ new Set();
    for (const l of lintSprites) {
      activeLint.add(l.id);
      let g = this.lintMeshes.get(l.id);
      if (!g) {
        g = this.cloneTemplate("lint_sprite");
        this.scene.add(g);
        this.lintMeshes.set(l.id, g);
      }
      const bob = Math.abs(Math.sin(time * 5 + l.phase)) * 0.16;
      g.position.set(l.x, bob, l.z);
      g.rotation.y = Math.sin(time * 2.5 + l.phase) * 0.45;
      const sxz = 1 + Math.sin(time * 7 + l.phase) * 0.06;
      g.scale.set(sxz, 1 / sxz, sxz);
    }
    for (const [id, g] of this.lintMeshes.entries()) {
      if (!activeLint.has(id)) {
        this.scene.remove(g);
        this.lintMeshes.delete(id);
      }
    }
    if (highlightPos) {
      this.targetRing.visible = true;
      this.targetRing.position.set(highlightPos.x, 0.045, highlightPos.z);
      const pulse = 1 + Math.sin(time * 7) * 0.08;
      this.targetRing.scale.setScalar(pulse);
    } else {
      this.targetRing.visible = false;
    }
    if (matchedZone) {
      this.matchedZoneRing.visible = true;
      this.matchedZoneRing.position.set(matchedZone.x, 0.035, matchedZone.z);
      this.matchedZoneRing.material.color.set(matchedZone.color);
      const pulse = 1 + Math.sin(time * 6) * 0.11;
      this.matchedZoneRing.scale.setScalar(pulse);
    } else {
      this.matchedZoneRing.visible = false;
    }
    if (tutorialPos) {
      this.tutorialArrow.visible = true;
      this.tutorialArrow.position.set(
        tutorialPos.x,
        tutorialPos.y + 1.55 + Math.sin(time * 5.5) * 0.16,
        tutorialPos.z
      );
      this.tutorialArrow.rotation.y = time * 2.2;
    } else {
      this.tutorialArrow.visible = false;
    }
    if (this.activeShift === "rainy" || this.activeShift === "midnight" || this.activeShift === "frost_dojo" || this.activeShift === "midnight_express" || this.activeShift === "yeti_inn" || this.activeShift === "festival_rush") {
      for (const d of this.weatherDrops) {
        if (this.activeShift === "rainy") {
          d.position.y -= dt * 8.5;
          if (d.position.y < 0.1) d.position.y = 5.8;
        } else if (this.activeShift === "frost_dojo" || this.activeShift === "yeti_inn") {
          d.position.y -= dt * 1.4;
          d.position.x += Math.sin(time * 1.8 + d.position.z) * dt * 0.4;
          if (d.position.y < 0.1) d.position.y = 5.8;
        } else {
          d.position.y += Math.sin(time * 1.6 + d.position.x) * dt * 0.4;
          d.position.x += Math.cos(time * 1.1 + d.position.z) * dt * 0.25;
        }
      }
    }
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        this.scene.remove(p.mesh);
        p.mesh.material.dispose();
        this.particles.splice(i, 1);
        continue;
      }
      p.vy += p.gravity * dt;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;
      const tNorm = p.life / p.maxLife;
      const s = THREE.MathUtils.lerp(p.scaleStart, p.scaleEnd, tNorm);
      p.mesh.scale.setScalar(s);
    }
  }
  projectToScreen(wx, wy, wz) {
    const v = new THREE.Vector3(wx, wy, wz);
    v.project(this.camera);
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    return {
      x: (v.x * 0.5 + 0.5) * w,
      y: (-v.y * 0.5 + 0.5) * h,
      visible: v.z < 1 && v.x >= -1.1 && v.x <= 1.1 && v.y >= -1.1 && v.y <= 1.1
    };
  }
  resize() {
    const parent = this.canvas.parentElement;
    const w = parent?.clientWidth || window.innerWidth || 1280;
    const h = parent?.clientHeight || window.innerHeight || 720;
    const aspect = w / h;
    this.camera.aspect = aspect;
    this.camera.fov = aspect < 1.6 ? Math.min(54, 36 * (1.6 / Math.max(0.65, aspect))) : 36;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    this.composer.setSize(w, h);
  }
  render() {
    this.composer.render();
  }
};

// src/game.ts
function dist2D(ax, az, bx, bz) {
  return Math.hypot(ax - bx, az - bz);
}
function distToAABB(px, pz, minX, maxX, minZ, maxZ) {
  const dx = px < minX ? minX - px : px > maxX ? px - maxX : 0;
  const dz = pz < minZ ? minZ - pz : pz > maxZ ? pz - maxZ : 0;
  return Math.hypot(dx, dz);
}
var MonsterWashGame = class {
  constructor(world, audio, hud) {
    this.world = world;
    this.audio = audio;
    this.hud = hud;
    this.initMachines();
    this.bindInput();
  }
  world;
  audio;
  hud;
  screen = "title";
  paused = false;
  shiftId = "regular";
  activeUpgrade = "turbo_cart";
  pacingMode = "patient";
  seed = "WASH26";
  rng = createSeededRng("WASH26");
  layout = getShiftLayout("regular");
  colliders = buildLayoutColliders(this.layout);
  score = 0;
  completedCount = 0;
  perfectCount = 0;
  combo = 1;
  comboTimer = 0;
  timeRemaining = 180;
  closingRush = false;
  lastWashColor = null;
  washColorChain = 0;
  elapsed = 0;
  graceOvertime = false;
  graceTimer = 0;
  tutorialStep = 0;
  // 0..4 active, 5 done
  delicateHintShown = false;
  player = {
    x: this.layout.playerStart.x,
    z: this.layout.playerStart.z,
    rotY: 0,
    carryingId: null,
    moving: false,
    stepTimer: 0
  };
  trolley = {
    x: this.layout.trolleyStart.x,
    z: this.layout.trolleyStart.z,
    rotY: 0,
    attached: false,
    itemIds: [],
    maxCapacity: 3
  };
  machines = [];
  items = [];
  orders = [];
  spills = [];
  lintSprites = [];
  tableItemIds = [];
  nextId = 1;
  spawnTimer = 0;
  runawayCheckTimer = 0;
  lintSpawnTimer = 0;
  keys = /* @__PURE__ */ new Set();
  foldTimers = /* @__PURE__ */ new Map();
  resolveCircleCollision(x, z, radius, collideLint = true) {
    let nx = Math.max(ROOM_BOUNDS.minX + radius, Math.min(ROOM_BOUNDS.maxX - radius, x));
    let nz = Math.max(ROOM_BOUNDS.minZ + radius, Math.min(ROOM_BOUNDS.maxZ - radius, z));
    for (let pass = 0; pass < 2; pass++) {
      for (const box of this.colliders) {
        const closestX = Math.max(box.minX, Math.min(nx, box.maxX));
        const closestZ = Math.max(box.minZ, Math.min(nz, box.maxZ));
        const dx = nx - closestX;
        const dz = nz - closestZ;
        const d2 = dx * dx + dz * dz;
        if (d2 < radius * radius) {
          const d = Math.sqrt(d2);
          if (d > 1e-4) {
            const push = radius - d;
            nx += dx / d * push;
            nz += dz / d * push;
          } else {
            const penL = Math.abs(nx - box.minX);
            const penR = Math.abs(box.maxX - nx);
            const penT = Math.abs(nz - box.minZ);
            const penB = Math.abs(box.maxZ - nz);
            const minPen = Math.min(penL, penR, penT, penB);
            if (minPen === penL) nx = box.minX - radius;
            else if (minPen === penR) nx = box.maxX + radius;
            else if (minPen === penT) nz = box.minZ - radius;
            else nz = box.maxZ + radius;
          }
        }
      }
      if (collideLint) {
        for (const l of this.lintSprites) {
          const dx = nx - l.x;
          const dz = nz - l.z;
          const minD = radius + l.radius;
          const d = Math.hypot(dx, dz);
          if (d < minD && d > 1e-4) {
            const push = minD - d;
            nx += dx / d * push;
            nz += dz / d * push;
          }
        }
      }
    }
    return { x: nx, z: nz };
  }
  initMachines() {
    this.machines = [];
    this.layout.washers.forEach((p, i) => {
      this.machines.push({
        id: i,
        kind: "washer",
        x: p.x,
        z: p.z,
        mode: "standard",
        itemId: null,
        progress: 0,
        duration: 5.5,
        running: false,
        done: false,
        mismatchGrace: 0,
        drumAngle: 0,
        foamBurstTriggered: false
      });
    });
    this.layout.dryers.forEach((p, i) => {
      this.machines.push({
        id: 10 + i,
        kind: "dryer",
        x: p.x,
        z: p.z,
        mode: "standard",
        itemId: null,
        progress: 0,
        duration: 5.5,
        running: false,
        done: false,
        mismatchGrace: 0,
        drumAngle: 0,
        foamBurstTriggered: false
      });
    });
    this.layout.airDryRacks.forEach((p, i) => {
      this.machines.push({
        id: 20 + i,
        kind: "air_rack",
        x: p.x,
        z: p.z,
        mode: "delicate",
        itemId: null,
        progress: 0,
        duration: 5.2,
        running: false,
        done: false,
        mismatchGrace: 0,
        drumAngle: 0,
        foamBurstTriggered: false
      });
    });
  }
  setPacingMode(mode) {
    this.pacingMode = normalizePace(mode);
    if (this.screen === "playing") {
      this.emitHud();
    }
  }
  bindInput() {
    window.addEventListener("keydown", (e) => {
      this.audio.unlockFromGesture();
      const code = e.code;
      const key = e.key.toLowerCase();
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(code)) {
        if (this.screen === "playing") e.preventDefault();
      }
      this.keys.add(key);
      this.keys.add(code);
      if (this.screen === "playing" && !this.paused && !e.repeat) {
        if (key === "e" || code === "KeyE") {
          this.handlePickDrop();
        } else if (key === "f" || code === "KeyF") {
          this.handleAction();
        } else if (key === "r" || code === "KeyR") {
          this.recoverItems();
        }
      }
    });
    window.addEventListener("keyup", (e) => {
      this.keys.delete(e.key.toLowerCase());
      this.keys.delete(e.code);
    });
    window.addEventListener("blur", () => {
      this.keys.clear();
    });
  }
  previewShiftOnTitle(shiftId) {
    if (this.screen !== "title") return;
    this.shiftId = shiftId;
    this.layout = getShiftLayout(shiftId);
    this.colliders = buildLayoutColliders(this.layout);
    this.player.x = this.layout.playerStart.x;
    this.player.z = this.layout.playerStart.z;
    this.trolley.x = this.layout.trolleyStart.x;
    this.trolley.z = this.layout.trolleyStart.z;
    this.initMachines();
    this.world.rebuildShiftLayout(shiftId);
    this.world.applyShiftAtmosphere(shiftId);
  }
  startShift(shiftId, upgrade, seedInput, pacingMode) {
    this.shiftId = shiftId;
    this.activeUpgrade = upgrade;
    if (pacingMode) this.pacingMode = pacingMode;
    this.seed = sanitizeSeed(seedInput);
    this.rng = createSeededRng(`${this.seed}_${shiftId}`);
    this.layout = getShiftLayout(shiftId);
    this.colliders = buildLayoutColliders(this.layout);
    const cfg = SHIFTS[shiftId];
    this.screen = "playing";
    this.paused = false;
    this.score = 0;
    this.completedCount = 0;
    this.perfectCount = 0;
    this.combo = 1;
    this.comboTimer = 0;
    this.timeRemaining = cfg.durationSec;
    this.closingRush = false;
    this.lastWashColor = null;
    this.washColorChain = 0;
    this.elapsed = 0;
    this.graceOvertime = false;
    this.graceTimer = 0;
    this.tutorialStep = shiftId === "regular" ? 0 : 5;
    this.delicateHintShown = false;
    this.player.x = this.layout.playerStart.x;
    this.player.z = this.layout.playerStart.z;
    this.player.rotY = 0;
    this.player.carryingId = null;
    this.player.moving = false;
    this.trolley = {
      x: this.layout.trolleyStart.x,
      z: this.layout.trolleyStart.z,
      rotY: 0,
      attached: false,
      itemIds: [],
      maxCapacity: upgrade === "turbo_cart" ? 4 : 3
    };
    this.items = [];
    this.orders = [];
    this.spills = [];
    this.lintSprites = [];
    this.tableItemIds = [];
    this.foldTimers.clear();
    this.nextId = 1;
    this.ordersAdmitted = 0;
    this.initMachines();
    this.world.rebuildShiftLayout(shiftId);
    this.world.applyShiftAtmosphere(shiftId);
    this.spawnOrder(true);
    if (shiftId !== "regular") {
      this.spawnOrder(false, shiftId === "yeti_inn" ? "quilt" : void 0);
    }
    const paceMult = laundryPaces[this.pacingMode].arrival;
    this.spawnTimer = cfg.spawnIntervalSec * 0.72 * paceMult;
    this.runawayCheckTimer = 6;
    this.lintSpawnTimer = cfg.lintSpriteIntervalSec > 0 ? Math.min(14, cfg.lintSpriteIntervalSec * 0.45) : 9999;
    this.emitHud();
  }
  returnToTitle() {
    this.screen = "title";
    this.paused = false;
    this.items = [];
    this.orders = [];
    this.spills = [];
    this.lintSprites = [];
    this.tableItemIds = [];
    this.player.carryingId = null;
    this.trolley.attached = false;
    this.trolley.itemIds = [];
    this.initMachines();
    this.world.applyShiftAtmosphere(this.shiftId);
  }
  refreshLocalization() {
    if (this.screen === "playing") {
      this.emitHud();
    }
  }
  pickWeightedItemKind(weights) {
    const entries = Object.entries(weights);
    const total = entries.reduce((acc, [, w]) => acc + w, 0);
    let r = this.rng() * total;
    for (const [k, w] of entries) {
      r -= w;
      if (r <= 0) return k;
    }
    return entries[0]?.[0] ?? "shirt";
  }
  spawnOrder(isFirst, forcedKind, vip = false) {
    const cfg = SHIFTS[this.shiftId];
    if (this.orders.length >= cfg.maxQueue) return;
    const usedSlots = new Set(this.orders.map((o) => o.slotIndex));
    const freeSlot = [0, 1, 2].find((s) => !usedSlots.has(s));
    if (freeSlot === void 0) return;
    const colors = ["mint", "pink", "yellow"];
    let kind = forcedKind ?? "shirt";
    let requiredMode = "standard";
    let color = colors[Math.floor(this.rng() * colors.length)];
    if (forcedKind) {
      kind = forcedKind;
      if (kind === "scarf" || kind === "knitwear") requiredMode = "delicate";
      else requiredMode = "standard";
    } else if (isFirst && this.shiftId === "regular") {
      kind = "shirt";
      requiredMode = "standard";
      color = "mint";
    } else if (isFirst && this.shiftId === "dye_workshop") {
      kind = "cloak";
      requiredMode = "standard";
    } else if (isFirst && this.shiftId === "mudroom") {
      kind = "boots";
      requiredMode = "standard";
    } else if (isFirst && this.shiftId === "frost_dojo") {
      kind = "scarf";
      requiredMode = "delicate";
    } else if (isFirst && this.shiftId === "midnight_express") {
      kind = "uniform";
      requiredMode = "standard";
    } else if (isFirst && this.shiftId === "muddy_sports_team") {
      kind = "kit";
      requiredMode = "standard";
    } else if (isFirst && this.shiftId === "dye_bazaar") {
      kind = "cloak";
      requiredMode = "standard";
    } else if (isFirst && this.shiftId === "yeti_inn") {
      kind = "knitwear";
      requiredMode = "delicate";
    } else if (isFirst && this.shiftId === "festival_rush") {
      kind = "costume";
      requiredMode = "standard";
    } else {
      kind = this.pickWeightedItemKind(cfg.itemWeights);
      if (kind === "scarf" || kind === "knitwear") {
        requiredMode = "delicate";
      } else if (kind === "raincoat" || kind === "boots" || kind === "quilt" || kind === "kit") {
        requiredMode = "standard";
      } else {
        requiredMode = this.rng() < cfg.delicateChance ? "delicate" : "standard";
      }
    }
    const needsSort = kind === "cloak" && this.layout.sortBasket !== null;
    const needsBrush = (kind === "boots" || kind === "kit") && this.layout.brushStation !== null;
    const mustBrushBeforeWash = kind === "kit" && needsBrush;
    const needsAirDry = kind === "knitwear" && this.layout.airDryRacks.length > 0;
    const trolleyOnly = kind === "quilt";
    const foamy = kind === "plush";
    const isHectic = this.pacingMode === "hectic";
    const expressMax = vip ? (isHectic ? 31 : this.pacingMode === "standard" ? 38 : 45) :
      kind === "costume" ? isHectic ? 26 : 36 : kind === "uniform" ? isHectic ? 32 : 42 : 0;
    const monsterPool = cfg.monsterPool;
    let monsterVariant = monsterPool[Math.floor(this.rng() * monsterPool.length)];
    if (isFirst && (this.shiftId === "dye_workshop" || this.shiftId === "dye_bazaar")) monsterVariant = "chameleon";
    if (isFirst && (this.shiftId === "mudroom" || this.shiftId === "muddy_sports_team")) monsterVariant = "ogre";
    if (isFirst && (this.shiftId === "frost_dojo" || this.shiftId === "yeti_inn")) monsterVariant = "yeti";
    const orderId = this.nextId++;
    const itemId = this.nextId++;
    const spot = this.layout.counterSpots[freeSlot];
    const item = {
      id: itemId,
      kind,
      requiredMode,
      color,
      stage: "dirty",
      x: spot.x,
      y: 1.05,
      z: spot.z,
      vx: 0,
      vz: 0,
      rotY: 0,
      holder: "counter",
      holderIndex: freeSlot,
      shrunk: false,
      needsSort,
      sorted: !needsSort,
      stained: false,
      needsBrush,
      mustBrushBeforeWash,
      brushed: !needsBrush,
      needsAirDry,
      trolleyOnly,
      foamy,
      expressTimer: expressMax,
      vip,
      expressMax,
      runawayTimer: kind === "sock" && !(isFirst && this.shiftId === "regular") ? 8 + this.rng() * 10 : 9999,
      hopPhase: 0,
      orderId
    };
    const order = {
      id: orderId,
      monsterVariant,
      color,
      itemId,
      kind,
      requiredMode,
      needsSort,
      needsBrush,
      needsAirDry,
      trolleyOnly,
      expressMax,
      slotIndex: freeSlot,
      vip,
      patience: 100,
      maxPatience: 100,
      happyTimer: 0,
      leaving: false
    };
    this.items.push(item);
    if (vip) {
      this.orders.unshift(order);
      this.hud.onToast(laundryWords().vip, "express");
    } else this.orders.push(order);
    this.ordersAdmitted++;
    if (requiredMode === "delicate" && !this.delicateHintShown) {
      this.delicateHintShown = true;
      this.hud.onToast(t("toastDelicateIntro"), "delicate");
    }
  }
  spawnSpill(kind, x, z) {
    if (this.spills.length >= 4) return;
    const safe = this.resolveCircleCollision(x, z, 0.5, false);
    this.spills.push({
      id: this.nextId++,
      kind,
      x: safe.x,
      z: safe.z,
      radius: 0.85,
      age: 0
    });
  }
  spawnLintSprite() {
    if (this.lintSprites.length >= 2 || this.layout.lintSpawns.length === 0) return;
    const candidates = this.layout.lintSpawns.filter(
      (sp2) => dist2D(sp2.x, sp2.z, this.player.x, this.player.z) > 1.8 && !this.lintSprites.some((l) => dist2D(l.baseX, l.baseZ, sp2.x, sp2.z) < 1.2)
    );
    if (candidates.length === 0) return;
    const sp = candidates[Math.floor(this.rng() * candidates.length)];
    this.lintSprites.push({
      id: this.nextId++,
      x: sp.x,
      z: sp.z,
      baseX: sp.x,
      baseZ: sp.z,
      phase: this.rng() * Math.PI * 2,
      radius: 0.62
    });
    this.audio.play("warning");
    this.world.spawnParticles(sp.x, 0.6, sp.z, 13090518, 10, 2, -2.5);
    this.hud.onToast(t("toastLintSpawn"), "lint_sprite");
  }
  getItem(id) {
    if (id === null) return void 0;
    return this.items.find((it) => it.id === id);
  }
  findNearestMachine(maxEdgeDist = 1.18) {
    let best = null;
    let bestCenterDist = Infinity;
    for (const m of this.machines) {
      const edgeD = distToAABB(this.player.x, this.player.z, m.x - 0.72, m.x + 0.72, m.z - 0.72, m.z + 0.72);
      if (edgeD < maxEdgeDist) {
        const centerD = dist2D(this.player.x, this.player.z, m.x, m.z);
        if (centerD < bestCenterDist) {
          bestCenterDist = centerD;
          best = m;
        }
      }
    }
    return best;
  }
  findNearestRack(maxEdgeDist = 1.32) {
    let best = null;
    let bestCenterDist = Infinity;
    for (const r of this.layout.racks) {
      const edgeD = distToAABB(this.player.x, this.player.z, r.x - 0.72, r.x + 0.72, r.z - 0.65, r.z + 0.72);
      if (edgeD < maxEdgeDist) {
        const centerD = dist2D(this.player.x, this.player.z, r.x, r.z - 0.35);
        if (centerD < bestCenterDist) {
          bestCenterDist = centerD;
          best = r;
        }
      }
    }
    return best;
  }
  isNearTable(maxEdgeDist = 1.12) {
    const tb = this.layout.table;
    return distToAABB(this.player.x, this.player.z, tb.x - 1.12, tb.x + 1.12, tb.z - 0.72, tb.z + 0.72) < maxEdgeDist;
  }
  isNearSortBasket(maxEdgeDist = 1.2) {
    const sb = this.layout.sortBasket;
    if (!sb) return false;
    return distToAABB(this.player.x, this.player.z, sb.x - 0.7, sb.x + 0.7, sb.z - 0.52, sb.z + 0.52) < maxEdgeDist;
  }
  isNearBrushStation(maxEdgeDist = 1.2) {
    const bs = this.layout.brushStation;
    if (!bs) return false;
    return distToAABB(this.player.x, this.player.z, bs.x - 0.7, bs.x + 0.7, bs.z - 0.52, bs.z + 0.52) < maxEdgeDist;
  }
  findNearestSpill(maxDist = 1.75) {
    let best = null;
    let bestD = maxDist;
    for (const s of this.spills) {
      const d = dist2D(this.player.x, this.player.z, s.x, s.z);
      if (d < bestD) {
        bestD = d;
        best = s;
      }
    }
    return best;
  }
  findNearestLint(maxDist = 1.9) {
    let best = null;
    let bestD = maxDist;
    for (const l of this.lintSprites) {
      const d = dist2D(this.player.x, this.player.z, l.x, l.z);
      if (d < bestD) {
        bestD = d;
        best = l;
      }
    }
    return best;
  }
  findNearestLooseItem(maxDist = 2.4) {
    let best = null;
    let bestD = maxDist;
    for (const it of this.items) {
      if (it.holder === "counter" || it.holder === "floor" || it.holder === "table") {
        const d = dist2D(this.player.x, this.player.z, it.x, it.z);
        if (d < bestD) {
          bestD = d;
          best = it;
        }
      }
    }
    return best;
  }
  findTablePickableItem() {
    if (!this.isNearTable() || this.tableItemIds.length === 0) return null;
    const foldedId = this.tableItemIds.find((id) => this.getItem(id)?.stage === "folded");
    if (foldedId !== void 0) return this.getItem(foldedId) ?? null;
    const otherId = this.tableItemIds.find((id) => {
      const st = this.getItem(id)?.stage;
      return st !== void 0 && st !== "folding";
    });
    return otherId !== void 0 ? this.getItem(otherId) ?? null : null;
  }
  findNearestRunawaySock() {
    const catchDist = this.activeUpgrade === "sock_magnet" ? 2.6 : 1.95;
    let best = null;
    let bestD = catchDist;
    for (const it of this.items) {
      if (it.stage === "runaway") {
        const d = dist2D(this.player.x, this.player.z, it.x, it.z);
        if (d < bestD) {
          bestD = d;
          best = it;
        }
      }
    }
    return best;
  }
  getMissingStepPrompt(item, targetRackColor) {
    if (item.stage === "dirty") {
      if (item.needsSort && !item.sorted) return { text: t("missSort"), icon: "sort_basket" };
      if (item.needsBrush && !item.brushed) return { text: t("missBrush"), icon: "brush" };
      return { text: t("missWash"), icon: "washer" };
    }
    if (item.stage === "wet") {
      if (item.needsAirDry) return { text: t("missAirDry"), icon: "air_rack" };
      return { text: t("missDry"), icon: "dryer" };
    }
    if (item.stage === "dry" || item.stage === "folding") return { text: t("missFold"), icon: "stitch" };
    if (item.stage === "folded" && targetRackColor && item.color !== targetRackColor) {
      return { text: tf("missWrongRack", { rack: getColorName(item.color) }), icon: "ribbon" };
    }
    return null;
  }
  sortItem(item) {
    item.sorted = true;
    this.audio.play("fold");
    const sb = this.layout.sortBasket;
    if (sb) {
      this.world.spawnParticles(sb.x, 1, sb.z, 13659332, 10, 2.2, -2.5);
    }
    this.hud.onToast(t("toastSorted"), "sort_basket");
  }
  brushItem(item) {
    item.brushed = true;
    this.audio.play("fold");
    const bs = this.layout.brushStation;
    if (bs) {
      const col = item.kind === "kit" ? 5419847 : 9134662;
      this.world.spawnParticles(bs.x, 1, bs.z, col, 12, 2.4, -3);
    }
    this.hud.onToast(t("toastBrushed"), "brush");
  }
  checkTrolleyColorBleed(newItem) {
    const existing = this.trolley.itemIds.map((id) => this.getItem(id)).filter((x) => Boolean(x));
    if (existing.length === 0) return;
    const newBleeds = newItem.needsSort && !newItem.sorted;
    const existingBleeds = existing.some((it) => it.needsSort && !it.sorted);
    if (newBleeds || existingBleeds) {
      let stainedAny = false;
      for (const it of existing) {
        if (!it.needsSort && !it.stained) {
          it.stained = true;
          stainedAny = true;
        }
      }
      if (!newItem.needsSort && existingBleeds && !newItem.stained) {
        newItem.stained = true;
        stainedAny = true;
      }
      if (stainedAny) {
        this.audio.play("warning");
        this.world.spawnParticles(this.trolley.x, 0.9, this.trolley.z, 13659332, 10, 2.2, -3);
        this.hud.onToast(t("toastBleedOther"), "spill");
      }
    }
  }
  loadIntoWasher(item, machine) {
    if (item.mustBrushBeforeWash && !item.brushed) {
      this.audio.play("warning");
      this.hud.onToast(t("toastKitNeedBrush"), "brush");
      return false;
    }
    machine.itemId = item.id;
    item.holder = "washer";
    item.holderIndex = machine.id;
    item.x = machine.x;
    item.y = 0.65;
    item.z = machine.z;
    if (this.activeUpgrade === "auto_sort") {
      machine.mode = item.requiredMode;
    }
    const baseDur = this.activeUpgrade === "bubble_boost" ? 4.1 : 5.5;
    machine.duration = baseDur;
    machine.progress = 0;
    machine.done = false;
    machine.foamBurstTriggered = false;
    if (item.needsSort && !item.sorted) {
      item.stained = true;
      this.spawnSpill("dye", machine.x, machine.z + 1.15);
      this.world.spawnParticles(machine.x, 1, machine.z + 0.6, 13659332, 12, 2.6, -3.2);
      this.audio.play("warning");
      let bledOntoOther = false;
      for (const otherM of this.machines) {
        if (otherM.id !== machine.id && otherM.kind === "washer" && otherM.itemId !== null) {
          const otherItem = this.getItem(otherM.itemId);
          if (otherItem && !otherItem.needsSort) {
            otherItem.stained = true;
            bledOntoOther = true;
            this.world.spawnParticles(otherM.x, 1, otherM.z + 0.6, 13659332, 10, 2.2, -3);
          }
        }
      }
      this.hud.onToast(bledOntoOther ? t("toastBleedOther") : t("toastColorBleed"), "spill");
    }
    if (item.needsBrush && !item.brushed && !item.mustBrushBeforeWash) {
      item.brushed = true;
      item.stained = true;
      this.spawnSpill("mud", machine.x, machine.z + 1.15);
      this.world.spawnParticles(machine.x, 1, machine.z + 0.6, 8214588, 12, 2.6, -3.2);
      this.audio.play("warning");
      this.hud.onToast(t("toastMudSplash"), "spill");
    }
    if (item.requiredMode === "delicate" && machine.mode !== "delicate") {
      machine.running = false;
      machine.mismatchGrace = this.pacingMode === "hectic" ? 2.2 : 3.4;
      item.stage = "washing";
      this.audio.play("warning");
      this.hud.onToast(t("toastDelicateAlert"), "delicate");
    } else {
      machine.mismatchGrace = 0;
      machine.running = true;
      item.stage = "washing";
      this.audio.play("wash_start");
    }
    if (this.tutorialStep === 1) this.tutorialStep = 2;
    return true;
  }
  loadIntoDryer(item, machine) {
    machine.itemId = item.id;
    item.holder = "dryer";
    item.holderIndex = machine.id;
    item.x = machine.x;
    item.y = machine.kind === "air_rack" ? 0.88 : 0.65;
    item.z = machine.z;
    const baseDur = this.activeUpgrade === "fast_dry" ? 3.9 : 5.4;
    machine.duration = machine.kind === "air_rack" ? this.activeUpgrade === "fast_dry" ? 3.8 : 5 : item.kind === "quilt" ? baseDur * 1.32 : baseDur;
    machine.progress = 0;
    machine.done = false;
    machine.running = true;
    item.stage = "drying";
    if (item.needsAirDry && machine.kind === "dryer") {
      item.shrunk = true;
      this.audio.play("warning");
      this.hud.onToast(t("toastKnitShrankDryer"), "air_rack");
    } else {
      this.audio.play("dry_start");
    }
    if (this.tutorialStep === 2) this.tutorialStep = 3;
  }
  placeOnTable(item) {
    if (this.tableItemIds.length >= 2) {
      this.hud.onToast(t("toastTableFull"), "stitch");
      return false;
    }
    const slot = this.tableItemIds.length;
    this.tableItemIds.push(item.id);
    item.holder = "table";
    item.holderIndex = slot;
    item.x = this.layout.table.x - 0.32 + slot * 0.52;
    item.y = 1.02;
    item.z = this.layout.table.z;
    this.audio.play("drop");
    return true;
  }
  deliverToRack(item, rack) {
    const missing = this.getMissingStepPrompt(item, rack.color);
    if (missing) {
      this.audio.play("warning");
      this.hud.onToast(missing.text, missing.icon);
      return false;
    }
    const order = this.orders.find((o) => o.id === item.orderId);
    const basePts = ITEM_META[item.kind].basePts;
    const perfect = !item.shrunk && !item.stained;
    const qualityBonus = perfect ? 30 : -20;
    const expressBonus = item.expressMax > 0 && item.expressTimer > 0 ? item.kind === "costume" ? 90 : 60 : 0;
    const hecticBonus = this.pacingMode === "hectic" && order && order.patience > 35 ? 25 : 0;
    const comboMult = (1 + (this.combo - 1) * 0.25) * (this.pacingMode === "hectic" ? 1.2 : 1);
    const vipBonus = Boolean(order?.vip && item.expressTimer > 0);
    const earnedBase = basePts + qualityBonus + (order?.vip ? 0 : expressBonus) + hecticBonus;
    const gained = Math.round(earnedBase * comboMult * (vipBonus ? 2 : 1));
    this.score += gained;
    this.completedCount += 1;
    if (perfect) this.perfectCount += 1;
    this.combo = Math.min(5, this.combo + 1);
    this.comboTimer = 14;
    this.audio.play("deliver");
    this.world.spawnParticles(rack.x, 1.1, rack.z, 16769154, 12, 2.8, -3.5);
    this.world.spawnParticles(rack.x, 1.2, rack.z, COLOR_META[rack.color].num, 8, 2.2, -3);
    if (order) {
      order.happyTimer = 1.1;
      order.leaving = true;
      const slot = this.layout.customerSlots[order.slotIndex] ?? this.layout.customerSlots[0];
      this.world.spawnParticles(slot.x, 1.5, slot.z, 16752315, 10, 2.5, -3);
    }
    this.items = this.items.filter((it) => it.id !== item.id);
    const toastMsg = vipBonus ? `${laundryWords().vipWin} +${gained}` : expressBonus > 0 ? tf("toastExpressBonus", { pts: gained }) : `${tf("toastOrderDone", { pts: gained })}${this.combo > 1 ? ` (x${this.combo})` : ""}`;
    this.hud.onToast(toastMsg, expressBonus > 0 ? "express" : "coin");
    if (this.tutorialStep === 4) {
      this.tutorialStep = 5;
      this.hud.onToast(t("tutDone"), "ribbon");
    }
    return true;
  }
  handlePickDrop() {
    this.performPickDrop();
    this.emitHud();
  }
  performPickDrop() {
    const carried = this.getItem(this.player.carryingId);
    const machine = this.findNearestMachine();
    const rack = this.findNearestRack();
    const nearTable = this.isNearTable();
    const nearSort = this.isNearSortBasket();
    const nearBrush = this.isNearBrushStation();
    const nearTrolley = dist2D(this.player.x, this.player.z, this.trolley.x, this.trolley.z) < 2.2;
    if (carried) {
      if (nearSort && carried.stage === "dirty" && carried.needsSort && !carried.sorted) {
        this.sortItem(carried);
        return;
      }
      if (nearBrush && carried.stage === "dirty" && carried.needsBrush && !carried.brushed) {
        this.brushItem(carried);
        return;
      }
      if (machine) {
        if (machine.kind === "washer" && machine.itemId === null && carried.stage === "dirty") {
          if (this.loadIntoWasher(carried, machine)) {
            this.player.carryingId = null;
          }
          return;
        }
        if ((machine.kind === "dryer" || machine.kind === "air_rack") && machine.itemId === null && carried.stage === "wet") {
          this.player.carryingId = null;
          this.loadIntoDryer(carried, machine);
          return;
        }
      }
      if (nearTable && carried.stage === "dry") {
        if (this.placeOnTable(carried)) {
          this.player.carryingId = null;
        }
        return;
      }
      if (rack) {
        if (this.deliverToRack(carried, rack)) {
          this.player.carryingId = null;
        }
        return;
      }
      if (machine) {
        this.audio.play("warning");
        if (machine.kind === "washer" && carried.stage !== "dirty") {
          this.hud.onToast(t("toastWasherOnlyDirty"), "washer");
        } else if (machine.kind === "air_rack" && carried.stage !== "wet") {
          this.hud.onToast(t("toastAirDryOnlyWet"), "air_rack");
        } else if (machine.kind === "dryer" && carried.stage !== "wet") {
          this.hud.onToast(t("toastDryerOnlyWet"), "dryer");
        } else {
          this.hud.onToast(t("toastMachineBusy"), "timer");
        }
        return;
      }
      if (nearTrolley && !this.trolley.attached) {
        if (this.trolley.itemIds.length < this.trolley.maxCapacity) {
          this.checkTrolleyColorBleed(carried);
          this.player.carryingId = null;
          carried.holder = "trolley";
          carried.holderIndex = this.trolley.itemIds.length;
          this.trolley.itemIds.push(carried.id);
          this.audio.play("drop");
          return;
        } else {
          this.hud.onToast(t("toastTrolleyFull"), "trolley");
          return;
        }
      }
      const dropPos = this.resolveCircleCollision(
        this.player.x + Math.sin(this.player.rotY) * 0.65,
        this.player.z + Math.cos(this.player.rotY) * 0.65,
        0.35
      );
      this.player.carryingId = null;
      carried.holder = "floor";
      carried.x = dropPos.x;
      carried.y = 0.05;
      carried.z = dropPos.z;
      this.audio.play("drop");
      return;
    }
    if (this.trolley.attached) {
      if (nearSort) {
        const needSortItem = this.trolley.itemIds.map((id) => this.getItem(id)).find((it) => it && it.stage === "dirty" && it.needsSort && !it.sorted);
        if (needSortItem) {
          this.sortItem(needSortItem);
          return;
        }
      }
      if (nearBrush) {
        const needBrushItem = this.trolley.itemIds.map((id) => this.getItem(id)).find((it) => it && it.stage === "dirty" && it.needsBrush && !it.brushed);
        if (needBrushItem) {
          this.brushItem(needBrushItem);
          return;
        }
      }
      if (machine && machine.itemId === null) {
        const wantStage = machine.kind === "washer" ? "dirty" : "wet";
        const matchIdx = this.trolley.itemIds.findIndex((id) => this.getItem(id)?.stage === wantStage);
        if (matchIdx >= 0) {
          const it = this.getItem(this.trolley.itemIds[matchIdx]);
          if (machine.kind === "washer") {
            if (this.loadIntoWasher(it, machine)) {
              this.trolley.itemIds.splice(matchIdx, 1);
              this.reindexTrolley();
            }
          } else {
            this.trolley.itemIds.splice(matchIdx, 1);
            this.reindexTrolley();
            this.loadIntoDryer(it, machine);
          }
          return;
        }
      }
      if (nearTable && this.tableItemIds.length < 2) {
        const matchIdx = this.trolley.itemIds.findIndex((id) => this.getItem(id)?.stage === "dry");
        if (matchIdx >= 0) {
          const [id] = this.trolley.itemIds.splice(matchIdx, 1);
          this.reindexTrolley();
          this.placeOnTable(this.getItem(id));
          return;
        }
      }
      if (rack) {
        const matchIdx = this.trolley.itemIds.findIndex((id) => {
          const it = this.getItem(id);
          return it?.stage === "folded" && it.color === rack.color;
        });
        if (matchIdx >= 0) {
          const [id] = this.trolley.itemIds.splice(matchIdx, 1);
          this.reindexTrolley();
          this.deliverToRack(this.getItem(id), rack);
          return;
        }
        const firstId = this.trolley.itemIds[0];
        const firstItem = firstId !== void 0 ? this.getItem(firstId) : void 0;
        if (firstItem) {
          const missing = this.getMissingStepPrompt(firstItem, rack.color);
          if (missing) {
            this.audio.play("warning");
            this.hud.onToast(missing.text, missing.icon);
            return;
          }
        }
      }
      if (machine && machine.done && machine.itemId !== null && this.trolley.itemIds.length < this.trolley.maxCapacity) {
        const it = this.getItem(machine.itemId);
        this.checkTrolleyColorBleed(it);
        this.takeFromMachine(machine, it, true);
        return;
      }
      const tablePick2 = this.findTablePickableItem();
      if (tablePick2 && this.trolley.itemIds.length < this.trolley.maxCapacity) {
        this.checkTrolleyColorBleed(tablePick2);
        this.removeFromTableIfPresent(tablePick2.id);
        tablePick2.holder = "trolley";
        tablePick2.holderIndex = this.trolley.itemIds.length;
        this.trolley.itemIds.push(tablePick2.id);
        this.audio.play("pickup");
        return;
      }
      const loose2 = this.findNearestLooseItem(2.4);
      if (loose2 && loose2.stage !== "folding" && this.trolley.itemIds.length < this.trolley.maxCapacity) {
        this.checkTrolleyColorBleed(loose2);
        this.removeFromTableIfPresent(loose2.id);
        loose2.holder = "trolley";
        loose2.holderIndex = this.trolley.itemIds.length;
        this.trolley.itemIds.push(loose2.id);
        this.audio.play("pickup");
        return;
      }
      this.hud.onToast(t("toastTrolleyRelease"), "trolley");
      return;
    }
    const rogue = this.findNearestRunawaySock();
    if (rogue) {
      this.catchSock(rogue);
      return;
    }
    if (machine && machine.done && machine.itemId !== null) {
      const it = this.getItem(machine.itemId);
      if (it.trolleyOnly) {
        this.audio.play("warning");
        this.hud.onToast(t("toastQuiltTrolleyOnly"), "trolley");
        return;
      }
      this.takeFromMachine(machine, it, false);
      return;
    }
    const tablePick = this.findTablePickableItem();
    if (tablePick) {
      if (tablePick.trolleyOnly) {
        this.audio.play("warning");
        this.hud.onToast(t("toastQuiltTrolleyOnly"), "trolley");
        return;
      }
      this.removeFromTableIfPresent(tablePick.id);
      tablePick.holder = "player";
      this.player.carryingId = tablePick.id;
      this.audio.play("pickup");
      return;
    }
    const loose = this.findNearestLooseItem();
    if (nearTrolley && this.trolley.itemIds.length > 0) {
      const topId = this.trolley.itemIds[this.trolley.itemIds.length - 1];
      const topItem = this.getItem(topId);
      if (topItem?.trolleyOnly) {
        if (loose && loose.stage !== "folding" && !loose.trolleyOnly) {
          this.removeFromTableIfPresent(loose.id);
          loose.holder = "player";
          this.player.carryingId = loose.id;
          this.audio.play("pickup");
          if (this.tutorialStep === 0 && loose.stage === "dirty") {
            this.tutorialStep = 1;
          }
          return;
        }
        this.audio.play("warning");
        this.hud.onToast(t("toastQuiltTrolleyOnly"), "trolley");
        return;
      }
      const id = this.trolley.itemIds.pop();
      this.reindexTrolley();
      const it = this.getItem(id);
      it.holder = "player";
      this.player.carryingId = it.id;
      this.audio.play("pickup");
      return;
    }
    if (loose && loose.stage !== "folding") {
      if (loose.trolleyOnly) {
        this.audio.play("warning");
        this.hud.onToast(t("toastQuiltTrolleyOnly"), "trolley");
        return;
      }
      this.removeFromTableIfPresent(loose.id);
      loose.holder = "player";
      this.player.carryingId = loose.id;
      this.audio.play("pickup");
      if (this.tutorialStep === 0 && loose.stage === "dirty") {
        this.tutorialStep = 1;
      }
      return;
    }
  }
  takeFromMachine(machine, item, intoTrolley) {
    machine.itemId = null;
    machine.done = false;
    machine.running = false;
    machine.progress = 0;
    if (intoTrolley) {
      item.holder = "trolley";
      item.holderIndex = this.trolley.itemIds.length;
      this.trolley.itemIds.push(item.id);
    } else {
      item.holder = "player";
      this.player.carryingId = item.id;
    }
    this.audio.play("pickup");
  }
  removeFromTableIfPresent(itemId) {
    const idx = this.tableItemIds.indexOf(itemId);
    if (idx >= 0) {
      this.tableItemIds.splice(idx, 1);
      this.tableItemIds.forEach((id, i) => {
        const it = this.getItem(id);
        if (it) {
          it.holderIndex = i;
          it.x = this.layout.table.x - 0.32 + i * 0.52;
        }
      });
    }
  }
  reindexTrolley() {
    this.trolley.itemIds.forEach((id, idx) => {
      const it = this.getItem(id);
      if (it) it.holderIndex = idx;
    });
  }
  catchSock(sock) {
    if (sock.stage === "runaway") sock.stage = "dirty";
    sock.runawayTimer = 24 + this.rng() * 12;
    this.audio.play("catch");
    this.world.spawnParticles(sock.x, 0.5, sock.z, 16769154, 10, 2.5, -3);
    if (this.player.carryingId === null && !this.trolley.attached) {
      sock.holder = "player";
      this.player.carryingId = sock.id;
    } else if (this.trolley.itemIds.length < this.trolley.maxCapacity) {
      sock.holder = "trolley";
      sock.holderIndex = this.trolley.itemIds.length;
      this.trolley.itemIds.push(sock.id);
    } else {
      sock.holder = "floor";
    }
    this.hud.onToast(t("toastCaughtSock"), "sock");
  }
  handleAction() {
    this.performAction();
    this.emitHud();
  }
  performAction() {
    const lint = this.findNearestLint();
    if (lint) {
      this.lintSprites = this.lintSprites.filter((l) => l.id !== lint.id);
      this.score += 25;
      this.audio.play("catch");
      this.world.spawnParticles(lint.x, 0.6, lint.z, 13090518, 14, 3, -2.5);
      this.hud.onToast(t("toastLintCleared"), "lint_sprite");
      return;
    }
    const spill = this.findNearestSpill();
    if (spill) {
      this.spills = this.spills.filter((s) => s.id !== spill.id);
      this.score += 15;
      this.audio.play("fold");
      this.world.spawnParticles(spill.x, 0.25, spill.z, 9103051, 12, 2.4, -2.2);
      this.hud.onToast(t("toastCleanSpill"), "spill");
      return;
    }
    const rogue = this.findNearestRunawaySock();
    if (rogue) {
      this.catchSock(rogue);
      return;
    }
    const carried = this.getItem(this.player.carryingId);
    if (carried && carried.stage === "dirty" && carried.needsBrush && !carried.brushed && this.isNearBrushStation()) {
      this.brushItem(carried);
      return;
    }
    if (carried && carried.stage === "dirty" && carried.needsSort && !carried.sorted && this.isNearSortBasket()) {
      this.sortItem(carried);
      return;
    }
    const machine = this.findNearestMachine();
    if (machine && machine.kind === "washer" && !machine.running && !machine.done) {
      machine.mode = machine.mode === "standard" ? "delicate" : "standard";
      this.audio.play("toggle");
      this.world.spawnParticles(
        machine.x,
        1.55,
        machine.z + 0.5,
        machine.mode === "delicate" ? 10283263 : 8315075,
        6,
        1.5,
        0.5
      );
      if (machine.itemId !== null && machine.mismatchGrace > 0) {
        const it = this.getItem(machine.itemId);
        if (it && it.requiredMode === machine.mode) {
          machine.mismatchGrace = 0;
          machine.running = true;
          this.audio.play("wash_start");
          this.hud.onToast(t("toastDelicateSwitched"), "delicate");
        }
      }
      return;
    }
    if (this.isNearTable() && this.tableItemIds.length > 0) {
      const dryId = this.tableItemIds.find((id) => this.getItem(id)?.stage === "dry");
      if (dryId !== void 0) {
        const it = this.getItem(dryId);
        if (this.activeUpgrade === "flash_fold") {
          it.stage = "folded";
          this.audio.play("fold");
          this.world.spawnParticles(it.x, it.y + 0.3, it.z, 16752315, 8, 2, -2.5);
          if (this.tutorialStep === 3) this.tutorialStep = 4;
        } else {
          it.stage = "folding";
          this.foldTimers.set(it.id, 0.45);
          this.audio.play("fold");
        }
        return;
      }
    }
    const nearTrolley = dist2D(this.player.x, this.player.z, this.trolley.x, this.trolley.z) < 2.2;
    if (this.trolley.attached) {
      this.trolley.attached = false;
      this.audio.play("toggle");
      return;
    }
    if (nearTrolley && this.player.carryingId === null) {
      this.trolley.attached = true;
      this.audio.play("toggle");
      this.hud.onToast(t("toastTrolleyAttached"), "trolley");
      return;
    }
  }
  recoverItems() {
    if (this.screen !== "playing") return;
    let recovered = 0;
    for (const it of this.items) {
      if (it.holder === "floor" || it.stage === "runaway") {
        const freeSlot = [0, 1, 2].find(
          (slot) => !this.items.some((other) => other.holder === "counter" && other.holderIndex === slot)
        );
        if (freeSlot !== void 0) {
          it.holder = "counter";
          it.holderIndex = freeSlot;
          it.x = this.layout.counterSpots[freeSlot].x;
          it.y = 1.05;
          it.z = this.layout.counterSpots[freeSlot].z;
        } else {
          it.holder = "floor";
          it.x = -2 + recovered % 3 * 0.7;
          it.y = 0.05;
          it.z = 0.8;
        }
        if (it.stage === "runaway") {
          it.stage = "dirty";
          it.runawayTimer = 18;
        }
        this.world.spawnParticles(it.x, it.y + 0.4, it.z, 9103051, 8, 1.8, -2);
        recovered++;
      }
    }
    this.trolley.attached = false;
    const safeT = this.resolveCircleCollision(this.trolley.x, this.trolley.z, 0.55);
    this.trolley.x = safeT.x;
    this.trolley.z = safeT.z;
    this.audio.play("ui");
    this.hud.onToast(
      recovered > 0 ? tf("toastRecovered", { n: recovered }) : t("toastAllSafe"),
      "recover"
    );
  }
  step(dt) {
    const clampedDt = Math.min(dt, 0.05);
    this.elapsed += clampedDt;
    if (this.screen === "playing" && !this.paused) {
      this.stepSimulation(clampedDt);
    }
    const highlight = this.computeHighlightTarget();
    const matchedZone = this.computeMatchedDropZone();
    const tutorialTarget = this.computeTutorialWorldPos();
    this.world.syncState({
      dt: clampedDt,
      time: this.elapsed,
      player: {
        x: this.player.x,
        z: this.player.z,
        rotY: this.player.rotY,
        moving: this.player.moving,
        carrying: this.player.carryingId !== null,
        pushingTrolley: this.trolley.attached
      },
      trolley: this.trolley,
      machines: this.machines,
      items: this.items,
      orders: this.orders,
      spills: this.spills,
      lintSprites: this.lintSprites,
      highlightPos: highlight,
      matchedZone,
      tutorialPos: tutorialTarget
    });
  }
  stepSimulation(dt) {
    const cfg = SHIFTS[this.shiftId];
    if (cfg.durationSec > 0) {
      if (!this.graceOvertime) {
        this.timeRemaining = Math.max(0, this.timeRemaining - dt);
        if (!this.closingRush && this.timeRemaining <= 45 && this.timeRemaining > 0) {
          this.closingRush = true;
          this.spawnTimer = Math.min(this.spawnTimer, 0.1);
          this.audio.play("ding");
          this.hud.onToast(laundryWords().rush, "timer");
        }
        if (this.timeRemaining <= 0) {
          this.graceOvertime = true;
          this.graceTimer = 0;
          this.audio.play("ding");
          this.hud.onToast(t("toastOvertime"), "timer");
        }
      } else {
        this.graceTimer += dt;
        if (this.orders.length === 0 || this.graceTimer >= 22) {
          this.finishShift();
          return;
        }
      }
    }
    if (this.combo > 1) {
      this.comboTimer -= dt;
      if (this.comboTimer <= 0) this.combo = 1;
    }
    if (!this.graceOvertime) {
      this.spawnTimer -= dt;
      if (this.spawnTimer <= 0) {
        const accel = this.shiftId === "endless" ? Math.max(0.55, 1 - this.completedCount * 0.02) : 1;
        const paceMult = laundryPaces[this.pacingMode].arrival;
        const queueFull = this.orders.length >= cfg.maxQueue;
        this.spawnTimer = queueFull && this.closingRush ? 1.25 : cfg.spawnIntervalSec * accel * paceMult * (this.closingRush ? .52 : 1);
        const vipDue = !this.orders.some((o) => o.vip && !o.leaving) &&
          ((this.closingRush && this.timeRemaining > 19) ||
           (this.tutorialStep >= 5 && this.ordersAdmitted >= 3 && (this.ordersAdmitted + 1) % 5 === 0));
        this.spawnOrder(false, vipDue ? "shirt" : void 0, vipDue);
      }
    }
    // Busy arrivals start immediately, but use normal patience until the third order actually enters.
    // A full queue cannot trigger the second difficulty step until there is a new customer.
    const patienceRate = this.ordersAdmitted < 3 ? .65 :
      laundryPaces[this.pacingMode].patience * (this.closingRush ? 1.08 : 1);
    for (const o of this.orders) {
      if (!o.leaving) {
        const mult = o.expressMax > 0 ? 1.35 : 1;
        o.patience = Math.max(0, o.patience - dt * patienceRate * mult);
      }
    }
    if (cfg.lintSpriteIntervalSec > 0 && !this.graceOvertime) {
      this.lintSpawnTimer -= dt;
      if (this.lintSpawnTimer <= 0) {
        this.lintSpawnTimer = cfg.lintSpriteIntervalSec;
        this.spawnLintSprite();
      }
    }
    for (const l of this.lintSprites) {
      l.phase += dt * 2.1;
      l.x = l.baseX + Math.sin(l.phase) * 0.35;
      l.z = l.baseZ + Math.cos(l.phase * 0.8) * 0.22;
    }
    for (const it of this.items) {
      if (it.expressTimer > 0) {
        it.expressTimer = Math.max(0, it.expressTimer - dt);
      }
    }
    for (const s of this.spills) {
      s.age += dt;
    }
    let mx = 0;
    let mz = 0;
    if (this.keys.has("a") || this.keys.has("KeyA") || this.keys.has("ArrowLeft")) mx -= 1;
    if (this.keys.has("d") || this.keys.has("KeyD") || this.keys.has("ArrowRight")) mx += 1;
    if (this.keys.has("w") || this.keys.has("KeyW") || this.keys.has("ArrowUp")) mz -= 1;
    if (this.keys.has("s") || this.keys.has("KeyS") || this.keys.has("ArrowDown")) mz += 1;
    const gp = pollHardwareGamepad();
    if (Math.abs(gp.moveX) > 0.1) mx = gp.moveX;
    if (Math.abs(gp.moveZ) > 0.1) mz = gp.moveZ;
    if (gp.pickPressed) this.handlePickDrop();
    if (gp.actionPressed) this.handleAction();
    const len = Math.hypot(mx, mz);
    this.player.moving = len > 0.08;
    if (this.player.moving) {
      const nx = mx / Math.max(1, len);
      const nz = mz / Math.max(1, len);
      let speed = 5.4;
      const carried = this.getItem(this.player.carryingId);
      if (carried && carried.stage === "wet") {
        if (carried.kind === "quilt") speed = 2.35;
        else if (carried.kind === "raincoat") speed = 3.1;
        else speed = 3.6;
      } else if (this.trolley.attached) {
        speed = this.activeUpgrade === "turbo_cart" ? 6.2 : 5.2;
      }
      const onSpill = this.spills.find((s) => dist2D(this.player.x, this.player.z, s.x, s.z) < s.radius + 0.25);
      if (onSpill) {
        speed *= 0.62;
        if (Math.random() < dt * 8) {
          const col = onSpill.kind === "dye" ? 13659332 : onSpill.kind === "mud" ? 8214588 : 15399679;
          this.world.spawnParticles(this.player.x, 0.15, this.player.z, col, 1, 0.9, -3.5);
        }
      }
      const nextPos = this.resolveCircleCollision(
        this.player.x + nx * speed * dt,
        this.player.z + nz * speed * dt,
        0.44
      );
      this.player.x = nextPos.x;
      this.player.z = nextPos.z;
      this.player.rotY = Math.atan2(nx, nz);
      if (this.trolley.attached) {
        const tx = this.player.x + Math.sin(this.player.rotY) * 0.96;
        const tz = this.player.z + Math.cos(this.player.rotY) * 0.96;
        const safeT = this.resolveCircleCollision(tx, tz, 0.52);
        this.trolley.x = safeT.x;
        this.trolley.z = safeT.z;
        this.trolley.rotY = this.player.rotY;
      }
      this.player.stepTimer -= dt;
      if (this.player.stepTimer <= 0) {
        this.player.stepTimer = 0.28;
        this.audio.play("step", 0.9 + Math.random() * 0.25);
      }
    }
    for (const m of this.machines) {
      if (m.mismatchGrace > 0) {
        m.mismatchGrace -= dt;
        if (m.mismatchGrace <= 0) {
          m.mismatchGrace = 0;
          m.running = true;
          this.audio.play("wash_start");
        }
      }
      if (m.running && m.itemId !== null) {
        m.progress += dt;
        m.drumAngle += dt * (m.kind === "washer" && m.mode === "delicate" ? 5.5 : 9.5);
        const it = this.getItem(m.itemId);
        if (m.kind === "washer" && it?.foamy && !m.foamBurstTriggered && m.progress >= m.duration * 0.55) {
          m.foamBurstTriggered = true;
          this.spawnSpill("foam", m.x, m.z + 1.15);
          this.world.spawnParticles(m.x, 1.1, m.z + 0.65, 16777215, 14, 2.5, -2.5);
          this.audio.play("warning");
          this.hud.onToast(t("toastFoamOverflow"), "bubble");
        }
        if (m.progress >= m.duration) {
          m.running = false;
          m.done = true;
          m.progress = m.duration;
          if (it) {
            if (m.kind === "washer") {
              it.stage = "wet";
              if (it.requiredMode === "delicate" && m.mode !== "delicate") {
                it.shrunk = true;
                this.hud.onToast(t("toastShrunk"), "drop");
              }
              if (it.shrunk || it.stained) {
                this.lastWashColor = null;
                this.washColorChain = 0;
              } else {
                this.washColorChain = this.lastWashColor === it.color ? this.washColorChain + 1 : 1;
                this.lastWashColor = it.color;
                if (this.washColorChain > 1) {
                  const pts = 12 * Math.min(4, this.washColorChain - 1);
                  this.score += pts;
                  this.hud.onToast(`${laundryWords().matched} ×${this.washColorChain} +${pts}`, "washer");
                }
              }
            } else {
              it.stage = "dry";
            }
          }
          this.audio.play("ding");
          this.world.spawnParticles(m.x, 1.4, m.z + 0.5, 9103051, 10, 2, -2.5);
        }
      }
    }
    for (const [itemId, tRem] of this.foldTimers.entries()) {
      const rem = tRem - dt;
      if (rem <= 0) {
        this.foldTimers.delete(itemId);
        const it = this.getItem(itemId);
        if (it && it.stage === "folding") {
          it.stage = "folded";
          this.audio.play("fold");
          this.world.spawnParticles(it.x, it.y + 0.3, it.z, 16752315, 8, 2, -2.5);
          if (this.tutorialStep === 3) this.tutorialStep = 4;
        }
      } else {
        this.foldTimers.set(itemId, rem);
      }
    }
    this.runawayCheckTimer -= dt;
    if (this.runawayCheckTimer <= 0) {
      this.runawayCheckTimer = 4.5;
      for (const it of this.items) {
        if (it.kind === "sock" && it.stage === "dirty" && (it.holder === "counter" || it.holder === "floor") && !(this.shiftId === "regular" && this.completedCount === 0)) {
          if (this.rng() < cfg.runawayChance) {
            it.stage = "runaway";
            it.holder = "floor";
            it.x = -2.2 + (this.rng() - 0.5) * 3;
            it.y = 0.05;
            it.z = 0.4 + (this.rng() - 0.5) * 1.4;
            const ang = this.rng() * Math.PI * 2;
            const spd = this.activeUpgrade === "sock_magnet" ? 1.15 : 2.15;
            it.vx = Math.cos(ang) * spd;
            it.vz = Math.sin(ang) * spd;
            this.audio.play("warning");
            this.hud.onToast(t("toastSockEscape"), "sock");
            break;
          }
        }
      }
    }
    for (const it of this.items) {
      if (it.stage === "runaway") {
        it.hopPhase += dt * 11;
        const dx = it.x - this.player.x;
        const dz = it.z - this.player.z;
        const d = Math.hypot(dx, dz);
        const spd = this.activeUpgrade === "sock_magnet" ? 1.1 : 2.2;
        if (d < 2.6 && d > 0.05) {
          it.vx = dx / d * spd;
          it.vz = dz / d * spd;
        }
        const nx = it.x + it.vx * dt;
        const nz = it.z + it.vz * dt;
        if (nx < -6.1 || nx > 3.6) it.vx = -it.vx;
        if (nz < -2.3 || nz > 1.3) it.vz = -it.vz;
        const safe = this.resolveCircleCollision(nx, nz, 0.35, false);
        it.x = safe.x;
        it.z = safe.z;
        it.rotY = Math.atan2(it.vx, it.vz);
      }
    }
    for (const it of this.items) {
      if (it.holder === "player") {
        it.x = this.player.x + Math.sin(this.player.rotY) * 0.56;
        it.y = 0.65;
        it.z = this.player.z + Math.cos(this.player.rotY) * 0.56;
      } else if (it.holder === "trolley") {
        it.x = this.trolley.x;
        it.y = 0.78 + Math.floor(it.holderIndex / 2) * 0.18;
        it.z = this.trolley.z;
      }
    }
    for (let i = this.orders.length - 1; i >= 0; i--) {
      const o = this.orders[i];
      if (o.happyTimer > 0) o.happyTimer -= dt;
      if (o.leaving && o.happyTimer <= 0) {
        this.orders.splice(i, 1);
      }
    }
    this.emitHud();
  }
  finishShift() {
    this.screen = "gameover";
    this.trolley.attached = false;
    this.hud.onShiftComplete({
      shiftId: this.shiftId,
      score: this.score,
      completedCount: this.completedCount,
      perfectCount: this.perfectCount,
      seed: this.seed
    });
  }
  computeMatchedDropZone() {
    if (this.screen !== "playing") return null;
    const carried = this.getItem(this.player.carryingId) ?? (this.trolley.attached && this.trolley.itemIds.length > 0 ? this.getItem(this.trolley.itemIds[0]) : void 0);
    if (!carried) {
      if (!this.trolley.attached) {
        const loose = this.findNearestLooseItem();
        if (loose?.trolleyOnly) {
          return { x: this.trolley.x, z: this.trolley.z, color: 4044952 };
        }
      }
      return null;
    }
    if (carried.stage === "dirty") {
      if (carried.needsSort && !carried.sorted && this.layout.sortBasket) {
        return { x: this.layout.sortBasket.x, z: this.layout.sortBasket.z, color: 13659332 };
      }
      if (carried.needsBrush && !carried.brushed && this.layout.brushStation) {
        return { x: this.layout.brushStation.x, z: this.layout.brushStation.z, color: 16745847 };
      }
      const w = this.machines.find((m) => m.kind === "washer" && m.itemId === null);
      if (w) return { x: w.x, z: w.z + 0.92, color: 4044952 };
    } else if (carried.stage === "wet") {
      if (carried.needsAirDry) {
        const ar = this.machines.find((m) => m.kind === "air_rack" && m.itemId === null);
        if (ar) return { x: ar.x, z: ar.z + 0.92, color: 6080240 };
      }
      const d = this.machines.find((m) => m.kind === "dryer" && m.itemId === null);
      if (d) return { x: d.x, z: d.z + 0.92, color: 15774761 };
    } else if (carried.stage === "dry") {
      return { x: this.layout.table.x, z: this.layout.table.z, color: 16752315 };
    } else if (carried.stage === "folded") {
      const r = this.layout.racks.find((rk) => rk.color === carried.color);
      if (r) return { x: r.x, z: r.z - 0.88, color: COLOR_META[r.color].num };
    }
    return null;
  }
  computeHighlightTarget() {
    if (this.screen !== "playing") return null;
    const lint = this.findNearestLint();
    if (lint) return { x: lint.x, z: lint.z };
    const spill = this.findNearestSpill();
    if (spill) return { x: spill.x, z: spill.z };
    const carried = this.getItem(this.player.carryingId);
    const m = this.findNearestMachine();
    const r = this.findNearestRack();
    const nearTable = this.isNearTable();
    const nearSort = this.isNearSortBasket();
    const nearBrush = this.isNearBrushStation();
    if (carried) {
      if (nearSort && this.layout.sortBasket && carried.needsSort && !carried.sorted) {
        return { x: this.layout.sortBasket.x, z: this.layout.sortBasket.z };
      }
      if (nearBrush && this.layout.brushStation && carried.needsBrush && !carried.brushed) {
        return { x: this.layout.brushStation.x, z: this.layout.brushStation.z };
      }
      if (m && (m.kind === "washer" && m.itemId === null && carried.stage === "dirty" || (m.kind === "dryer" || m.kind === "air_rack") && m.itemId === null && carried.stage === "wet")) {
        return { x: m.x, z: m.z + 0.92 };
      }
      if (nearTable && carried.stage === "dry") return { x: this.layout.table.x, z: this.layout.table.z };
      if (r && carried.stage === "folded") return { x: r.x, z: r.z - 0.88 };
    }
    if (m) return { x: m.x, z: m.z + 0.92 };
    if (r) return { x: r.x, z: r.z - 0.88 };
    if (nearTable) return { x: this.layout.table.x, z: this.layout.table.z };
    if (nearSort && this.layout.sortBasket) return { x: this.layout.sortBasket.x, z: this.layout.sortBasket.z };
    if (nearBrush && this.layout.brushStation) return { x: this.layout.brushStation.x, z: this.layout.brushStation.z };
    const rogue = this.findNearestRunawaySock();
    if (rogue) return { x: rogue.x, z: rogue.z };
    const loose = this.findNearestLooseItem();
    if (loose) return { x: loose.x, z: loose.z };
    return null;
  }
  computeTutorialWorldPos() {
    if (this.screen !== "playing" || this.tutorialStep >= 5) return null;
    if (this.tutorialStep === 0) {
      const first = this.items.find((it) => it.stage === "dirty");
      return first ? { x: first.x, y: first.y, z: first.z } : null;
    }
    if (this.tutorialStep === 1) {
      const w = this.machines.find((m) => m.kind === "washer" && m.itemId === null);
      return w ? { x: w.x, y: 1.5, z: w.z } : null;
    }
    if (this.tutorialStep === 2) {
      const wDone = this.machines.find((m) => m.kind === "washer" && m.done);
      if (wDone) return { x: wDone.x, y: 1.5, z: wDone.z };
      const d = this.machines.find((m) => m.kind === "dryer" && m.itemId === null);
      return d ? { x: d.x, y: 1.5, z: d.z } : null;
    }
    if (this.tutorialStep === 3) {
      const dDone = this.machines.find((m) => m.kind === "dryer" && m.done);
      if (dDone) return { x: dDone.x, y: 1.5, z: dDone.z };
      return { x: this.layout.table.x, y: 1.25, z: this.layout.table.z };
    }
    if (this.tutorialStep === 4) {
      const foldedOnTable = this.tableItemIds.some((id) => this.getItem(id)?.stage === "folded");
      if (foldedOnTable && this.getItem(this.player.carryingId)?.stage !== "folded") {
        return { x: this.layout.table.x, y: 1.25, z: this.layout.table.z };
      }
      const item = this.getItem(this.player.carryingId) ?? this.items.find((it) => it.stage === "folded");
      const r = item ? this.layout.racks.find((rk) => rk.color === item.color) : this.layout.racks[0];
      return r ? { x: r.x, y: 1.4, z: r.z } : null;
    }
    return null;
  }
  computeTutorialText() {
    if (this.screen !== "playing" || this.tutorialStep >= 5) return null;
    if (this.tutorialStep === 0) return t("tut0");
    if (this.tutorialStep === 1) {
      const grace = this.machines.some((m) => m.kind === "washer" && m.mismatchGrace > 0);
      return grace ? t("tut1Grace") : t("tut1");
    }
    if (this.tutorialStep === 2) {
      if (this.machines.some((m) => m.kind === "washer" && m.done)) return t("tut2Take");
      if (this.items.some((it) => it.stage === "wet" && it.holder !== "washer")) return t("tut2Dry");
      return t("tut2Wait");
    }
    if (this.tutorialStep === 3) {
      if (this.tableItemIds.some((id) => this.getItem(id)?.stage === "folding")) return t("tut3Folding");
      if (this.tableItemIds.some((id) => this.getItem(id)?.stage === "dry")) return t("tut3Fold");
      if (this.machines.some((m) => m.kind === "dryer" && m.done)) return t("tut3Take");
      if (this.items.some((it) => it.stage === "dry" && it.holder !== "dryer")) return t("tut3Put");
      return t("tut3Wait");
    }
    if (this.tutorialStep === 4) {
      const carried = this.getItem(this.player.carryingId);
      const foldedOnTable = this.tableItemIds.some((id) => this.getItem(id)?.stage === "folded");
      if (foldedOnTable && carried?.stage !== "folded") return t("tut4Pick");
      return t("tut4Deliver");
    }
    return null;
  }
  computeContextHint() {
    if (this.screen !== "playing") return null;
    const lint = this.findNearestLint();
    if (lint) return { icon: "lint_sprite", text: t("hintSweepLint"), alert: true };
    const spill = this.findNearestSpill();
    if (spill) return { icon: "spill", text: t("hintCleanSpill") };
    const rogue = this.findNearestRunawaySock();
    if (rogue) return { icon: "sock", text: t("hintCatchSock"), alert: true };
    const carried = this.getItem(this.player.carryingId);
    const machine = this.findNearestMachine();
    const rack = this.findNearestRack();
    const nearTable = this.isNearTable();
    const nearSort = this.isNearSortBasket();
    const nearBrush = this.isNearBrushStation();
    const nearTrolley = dist2D(this.player.x, this.player.z, this.trolley.x, this.trolley.z) < 2.2;
    if (carried && nearSort && carried.stage === "dirty" && carried.needsSort && !carried.sorted) {
      return { icon: "sort_basket", text: t("hintSortCloak") };
    }
    if (carried && nearBrush && carried.stage === "dirty" && carried.needsBrush && !carried.brushed) {
      return { icon: "brush", text: t("hintBrushBoots") };
    }
    if (machine) {
      if (machine.kind === "washer") {
        if (machine.mismatchGrace > 0) return { icon: "delicate", text: t("hintSwitchCold"), alert: true };
        if (machine.done) return { icon: "drop", text: t("hintTakeWet") };
        if (carried?.stage === "dirty" && machine.itemId === null) {
          if (carried.needsSort && !carried.sorted) {
            return { icon: "sort_basket", text: t("hintSortFirst"), alert: true };
          }
          if (carried.mustBrushBeforeWash && !carried.brushed) {
            return { icon: "brush", text: t("missBrush"), alert: true };
          }
          return { icon: "washer", text: tf("hintLoadWasher", { mode: getModeName(machine.mode) }) };
        }
        if (!machine.running && machine.itemId === null) {
          return { icon: MODE_META[machine.mode].iconKey, text: tf("hintToggleMode", { mode: getModeName(machine.mode) }) };
        }
      } else if (machine.kind === "air_rack") {
        if (machine.done) return { icon: "air_rack", text: t("hintTakeDry") };
        if (carried?.stage === "wet" && machine.itemId === null) {
          return { icon: "air_rack", text: t("hintLoadAirRack") };
        }
      } else {
        if (machine.done) return { icon: "sun", text: t("hintTakeDry") };
        if (carried?.stage === "wet" && machine.itemId === null) {
          return { icon: "dryer", text: t("hintLoadDryer") };
        }
      }
    }
    if (nearTable) {
      if (carried?.stage === "dry") return { icon: "stitch", text: t("hintPutTable") };
      if (this.tableItemIds.some((id) => this.getItem(id)?.stage === "dry")) {
        return { icon: "stitch", text: t("hintFold") };
      }
      if (this.tableItemIds.some((id) => this.getItem(id)?.stage === "folding")) {
        return { icon: "stitch", text: t("hintFolding") };
      }
      if (!carried && this.tableItemIds.some((id) => this.getItem(id)?.stage === "folded")) {
        return { icon: "hand", text: t("hintTakeFolded") };
      }
    }
    if (rack && carried) {
      const missing = this.getMissingStepPrompt(carried, rack.color);
      if (missing) {
        return { icon: missing.icon, text: missing.text, alert: true };
      }
      return { icon: "ribbon", text: tf("hintDeliver", { rack: getColorName(rack.color) }) };
    }
    if (this.trolley.attached) {
      return {
        icon: "trolley",
        text: tf("hintTrolleyCarry", { n: this.trolley.itemIds.length, max: this.trolley.maxCapacity })
      };
    }
    if (nearTrolley) {
      if (carried) return { icon: "trolley", text: t("hintTrolleyPut") };
      return {
        icon: "trolley",
        text: tf("hintTrolleyIdle", { n: this.trolley.itemIds.length, max: this.trolley.maxCapacity })
      };
    }
    if (!carried) {
      const loose = this.findNearestLooseItem();
      if (loose) {
        if (loose.trolleyOnly) {
          return { icon: "trolley", text: t("hintQuiltTrolley"), alert: true };
        }
        return { icon: ITEM_META[loose.kind].iconKey, text: tf("hintPickItem", { item: getItemName(loose.kind) }) };
      }
    }
    return null;
  }
  getMarkerContext() {
    if (this.screen !== "playing") {
      return {
        active: false,
        nearestMachineId: null,
        nearestRackColor: null,
        nearTable: false,
        nearSortBasket: false,
        nearBrushStation: false,
        nearestSpillId: null,
        nearestLintId: null,
        tutorialMachineId: null,
        tutorialRackColor: null,
        tutorialNeedTable: false
      };
    }
    const nearestMachine = this.findNearestMachine();
    const nearestRack = this.findNearestRack();
    const nearTable = this.isNearTable();
    const nearSortBasket = this.isNearSortBasket();
    const nearBrushStation = this.isNearBrushStation();
    const nearestSpill = this.findNearestSpill(2.8);
    const nearestLint = this.findNearestLint(3.2);
    let tutorialMachineId = null;
    let tutorialRackColor = null;
    let tutorialNeedTable = false;
    if (this.tutorialStep === 1) {
      const m = this.machines.find((x) => x.kind === "washer" && x.mismatchGrace > 0) ?? this.machines.find((x) => x.kind === "washer" && x.itemId === null);
      tutorialMachineId = m?.id ?? null;
    } else if (this.tutorialStep === 2) {
      const wDone = this.machines.find((x) => x.kind === "washer" && x.done);
      if (wDone) {
        tutorialMachineId = wDone.id;
      } else if (this.items.some((it) => it.stage === "wet" && it.holder !== "washer")) {
        tutorialMachineId = this.machines.find((x) => x.kind === "dryer" && x.itemId === null)?.id ?? null;
      }
    } else if (this.tutorialStep === 3) {
      const dDone = this.machines.find((x) => x.kind === "dryer" && x.done);
      if (dDone) {
        tutorialMachineId = dDone.id;
      } else if (this.items.some((it) => (it.stage === "dry" || it.stage === "folding") && it.holder !== "dryer")) {
        tutorialNeedTable = true;
      }
    } else if (this.tutorialStep === 4) {
      const item = this.getItem(this.player.carryingId) ?? this.items.find((it) => it.stage === "folded");
      tutorialRackColor = item?.color ?? null;
    }
    return {
      active: true,
      nearestMachineId: nearestMachine?.id ?? null,
      nearestRackColor: nearestRack?.color ?? null,
      nearTable,
      nearSortBasket,
      nearBrushStation,
      nearestSpillId: nearestSpill?.id ?? null,
      nearestLintId: nearestLint?.id ?? null,
      tutorialMachineId,
      tutorialRackColor,
      tutorialNeedTable
    };
  }
  getStationSignature() {
    const fmt = (p) => `${p.x.toFixed(1)},${p.z.toFixed(1)}`;
    const w = this.layout.washers.map(fmt).join(";");
    const d = this.layout.dryers.map(fmt).join(";");
    const a = this.layout.airDryRacks.map(fmt).join(";");
    const tStr = fmt(this.layout.table);
    const sStr = this.layout.sortBasket ? fmt(this.layout.sortBasket) : "-";
    const bStr = this.layout.brushStation ? fmt(this.layout.brushStation) : "-";
    return `W[${w}]|D[${d}]|A[${a}]|T[${tStr}]|S[${sStr}]|B[${bStr}]`;
  }
  movePlayerTo(x, z) {
    this.player.x = x;
    this.player.z = z;
    if (this.trolley.attached) {
      this.trolley.x = x + Math.sin(this.player.rotY) * 0.9;
      this.trolley.z = z + Math.cos(this.player.rotY) * 0.9;
    }
    this.emitHud();
  }
  getDebugState() {
    return {
      shiftId: this.shiftId,
      pacingMode: this.pacingMode,
      score: this.score,
      completedCount: this.completedCount,
      stationSignature: this.getStationSignature(),
      layout: this.layout,
      player: { ...this.player },
      trolley: { ...this.trolley, itemIds: [...this.trolley.itemIds] },
      orders: this.orders.map((o) => ({
        id: o.id,
        itemId: o.itemId,
        kind: o.kind,
        color: o.color,
        needsBrush: o.needsBrush,
        needsSort: o.needsSort,
        needsAirDry: o.needsAirDry,
        trolleyOnly: o.trolleyOnly,
        leaving: o.leaving
      })),
      items: this.items.map((it) => ({
        id: it.id,
        kind: it.kind,
        stage: it.stage,
        holder: it.holder,
        color: it.color,
        x: it.x,
        z: it.z,
        brushed: it.brushed,
        sorted: it.sorted,
        shrunk: it.shrunk,
        stained: it.stained,
        trolleyOnly: it.trolleyOnly,
        needsAirDry: it.needsAirDry,
        mustBrushBeforeWash: it.mustBrushBeforeWash
      })),
      machines: this.machines.map((m) => ({
        id: m.id,
        kind: m.kind,
        x: m.x,
        z: m.z,
        mode: m.mode,
        itemId: m.itemId,
        running: m.running,
        done: m.done
      }))
    };
  }
  getSnapshot() {
    return {
      screen: this.screen,
      score: this.score,
      lives: 3,
      completedCount: this.completedCount,
      goalOrders: SHIFTS[this.shiftId].goalOrders,
      combo: this.combo,
      shiftId: this.shiftId,
      seed: this.seed,
      lang: getLang(),
      pacingMode: this.pacingMode,
      activeOrdersCount: this.orders.filter((o) => !o.leaving).length,
      stationSignature: this.getStationSignature(),
      timeRemaining: Math.round(this.timeRemaining * 10) / 10,
      graceOvertime: this.graceOvertime,
      tutorialStep: this.tutorialStep,
      spillsCount: this.spills.length,
      lintSpritesCount: this.lintSprites.length,
      player: {
        x: Math.round(this.player.x * 100) / 100,
        y: 0,
        z: Math.round(this.player.z * 100) / 100,
        carryingId: this.player.carryingId,
        pushingTrolley: this.trolley.attached
      }
    };
  }
  emitHud() {
    this.hud.onHudUpdate(
      this.getSnapshot(),
      this.orders,
      this.items,
      this.computeTutorialText(),
      this.computeContextHint()
    );
  }
};

// src/icons.ts
var SVG_ICONS = {
  coin: `<svg class="svg-ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" fill="#ffe082" stroke="#3c1f3a" stroke-width="2.2"/><circle cx="12" cy="12" r="5" fill="#ffd166" stroke="#3c1f3a" stroke-width="1.6"/></svg>`,
  basket: `<svg class="svg-ico" viewBox="0 0 24 24"><path d="M4 10h16l-2 10H6L4 10z" fill="#ff9ebb" stroke="#3c1f3a" stroke-width="2.2" stroke-linejoin="round"/><path d="M3 10h18" stroke="#3c1f3a" stroke-width="2.6" stroke-linecap="round"/><path d="M8 10l2-5M16 10l-2-5" stroke="#3c1f3a" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  timer: `<svg class="svg-ico" viewBox="0 0 24 24"><circle cx="12" cy="13" r="8.5" fill="#fff8eb" stroke="#3c1f3a" stroke-width="2.2"/><path d="M12 8.5V13l3 2" stroke="#3c1f3a" stroke-width="2.2" stroke-linecap="round"/><path d="M9.5 2.5h5" stroke="#3c1f3a" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  fire: `<svg class="svg-ico" viewBox="0 0 24 24"><path d="M12 3c2.5 3 6 6.2 6 10.5a6 6 0 1 1-12 0c0-2.5 1.3-4.8 3-6.5 0 2 1.2 3 2.3 3C11.8 7.5 11.2 5.2 12 3z" fill="#ff9666" stroke="#3c1f3a" stroke-width="2" stroke-linejoin="round"/></svg>`,
  globe: `<svg class="svg-ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#8ae6cb" stroke="#3c1f3a" stroke-width="2.1"/><ellipse cx="12" cy="12" rx="4.2" ry="9" fill="none" stroke="#3c1f3a" stroke-width="1.8"/><path d="M3.5 9h17M3.5 15h17" stroke="#3c1f3a" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  help: `<svg class="svg-ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.2" fill="#ffe082" stroke="#3c1f3a" stroke-width="2.1"/><path d="M9.5 9.2a2.7 2.7 0 0 1 5.2.9c0 1.7-2.4 2-2.4 3.5" fill="none" stroke="#3c1f3a" stroke-width="2.2" stroke-linecap="round"/><circle cx="12.3" cy="17.2" r="1.2" fill="#3c1f3a"/></svg>`,
  check: `<svg class="svg-ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#8ae6cb" stroke="#3c1f3a" stroke-width="2.1"/><path d="M8 12.2l2.8 2.8 5.4-5.8" fill="none" stroke="#3c1f3a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  // Soap & Wash Machine custom icons
  soap: `<svg class="svg-ico" viewBox="0 0 24 24"><rect x="3.5" y="10" width="14" height="9" rx="4" fill="#8ae6cb" stroke="#3c1f3a" stroke-width="2.1"/><path d="M6.5 14.5h8" stroke="#fff8eb" stroke-width="2" stroke-linecap="round"/><circle cx="17.5" cy="7.5" r="3" fill="#c8f7ea" stroke="#3c1f3a" stroke-width="1.8"/><circle cx="11" cy="6" r="2.2" fill="#fff8eb" stroke="#3c1f3a" stroke-width="1.8"/></svg>`,
  bubble: `<svg class="svg-ico" viewBox="0 0 24 24"><circle cx="9.5" cy="13.5" r="6" fill="#8ae6cb" stroke="#3c1f3a" stroke-width="2"/><circle cx="16.5" cy="7.5" r="3.8" fill="#b8f5e5" stroke="#3c1f3a" stroke-width="2"/><circle cx="7.5" cy="11.5" r="1.4" fill="#fff8eb"/></svg>`,
  washer: `<svg class="svg-ico" viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="3.5" fill="#d8faef" stroke="#3c1f3a" stroke-width="2.1"/><path d="M4 8h16" stroke="#3c1f3a" stroke-width="2"/><circle cx="7.5" cy="5.5" r="1" fill="#3c1f3a"/><circle cx="16.5" cy="5.5" r="1.2" fill="#ff9ebb"/><circle cx="12" cy="14" r="4.3" fill="#9ce8ff" stroke="#3c1f3a" stroke-width="2"/><path d="M9.5 14.2c1-1.2 2-1.2 2.8 0s1.7 1.2 2.2.1" fill="none" stroke="#fff8eb" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  dryer: `<svg class="svg-ico" viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="3.5" fill="#fff0c2" stroke="#3c1f3a" stroke-width="2.1"/><path d="M4 8h16" stroke="#3c1f3a" stroke-width="2"/><circle cx="7.5" cy="5.5" r="1" fill="#3c1f3a"/><circle cx="16.5" cy="5.5" r="1.2" fill="#f0b429"/><circle cx="12" cy="14" r="4.3" fill="#ffe082" stroke="#3c1f3a" stroke-width="2"/><circle cx="12" cy="14" r="1.7" fill="#ff9ebb"/></svg>`,
  stitch: `<svg class="svg-ico" viewBox="0 0 24 24"><rect x="3.5" y="6.5" width="17" height="12" rx="3" fill="#ffd9e6" stroke="#3c1f3a" stroke-width="2.1"/><path d="M6.5 10.5h3M11.5 10.5h3M16.5 10.5h1M6.5 14.5h3M11.5 14.5h3" stroke="#3c1f3a" stroke-width="1.9" stroke-linecap="round"/><path d="M16 4l4 4" stroke="#3c1f3a" stroke-width="2.1" stroke-linecap="round"/><circle cx="19.5" cy="4.5" r="1.4" fill="#ffe082" stroke="#3c1f3a" stroke-width="1.4"/></svg>`,
  delicate: `<svg class="svg-ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" fill="#d9f4ff" stroke="#3c1f3a" stroke-width="2"/><path d="M12 5v14M5 12h14M7.2 7.2l9.6 9.6M16.8 7.2l-9.6 9.6" stroke="#3c1f3a" stroke-width="1.9" stroke-linecap="round"/><circle cx="12" cy="12" r="2.6" fill="#ff9ebb" stroke="#3c1f3a" stroke-width="1.6"/></svg>`,
  sun: `<svg class="svg-ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5" fill="#ffe082" stroke="#3c1f3a" stroke-width="2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2.2 2.2M16.8 16.8L19 19M19 5l-2.2 2.2M7.2 16.8L5 19" stroke="#3c1f3a" stroke-width="2" stroke-linecap="round"/></svg>`,
  sock: `<svg class="svg-ico" viewBox="0 0 24 24"><path d="M8 4h6v8.5l4 2.8a2.8 2.8 0 0 1-3.2 4.6L9.2 16.4A2.5 2.5 0 0 1 8 14.3V4z" fill="#ff8577" stroke="#3c1f3a" stroke-width="2" stroke-linejoin="round"/><path d="M8 7h6" stroke="#ffe082" stroke-width="2.4"/></svg>`,
  coat: `<svg class="svg-ico" viewBox="0 0 24 24"><path d="M8 5l4-2 4 2 4 4-2.5 2.5L16 10v10H8V10l-1.5 1.5L4 9l4-4z" fill="#ffe082" stroke="#3c1f3a" stroke-width="2" stroke-linejoin="round"/></svg>`,
  shirt: `<svg class="svg-ico" viewBox="0 0 24 24"><path d="M8 5h8l4 4-2.5 2.5L16 10v10H8V10l-1.5 1.5L4 9l4-4z" fill="#bfa8f5" stroke="#3c1f3a" stroke-width="2" stroke-linejoin="round"/></svg>`,
  // 6 New V2 Laundry Item Icons
  cloak: `<svg class="svg-ico" viewBox="0 0 24 24"><path d="M12 3.5c-2.2 0-3.8 1.5-4.3 3.5L4 20h16L16.3 7c-.5-2-2.1-3.5-4.3-3.5z" fill="#d06cc4" stroke="#3c1f3a" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="8.5" r="2" fill="#ffe082" stroke="#3c1f3a" stroke-width="1.6"/></svg>`,
  quilt: `<svg class="svg-ico" viewBox="0 0 24 24"><rect x="3.5" y="4.5" width="17" height="15" rx="3.5" fill="#9de0ff" stroke="#3c1f3a" stroke-width="2.1"/><path d="M12 4.5v15M3.5 12h17" stroke="#3c1f3a" stroke-width="1.8"/><rect x="5" y="6" width="5.8" height="4.8" rx="1" fill="#fff8eb"/><rect x="13.2" y="13.2" width="5.8" height="4.8" rx="1" fill="#ff9ebb"/></svg>`,
  boots: `<svg class="svg-ico" viewBox="0 0 24 24"><path d="M7 4h6v10h4.5a2.5 2.5 0 0 1 0 5H6.5V4H7z" fill="#ff8577" stroke="#3c1f3a" stroke-width="2" stroke-linejoin="round"/><path d="M6.5 16.5h12" stroke="#8b6246" stroke-width="3" stroke-linecap="round"/></svg>`,
  scarf: `<svg class="svg-ico" viewBox="0 0 24 24"><rect x="4" y="6" width="16" height="6" rx="3" fill="#9ce8ff" stroke="#3c1f3a" stroke-width="2"/><path d="M14 12v8h4v-8" fill="#bfa8f5" stroke="#3c1f3a" stroke-width="2" stroke-linejoin="round"/><path d="M8 6v6M12 6v6" stroke="#fff8eb" stroke-width="2"/></svg>`,
  plush: `<svg class="svg-ico" viewBox="0 0 24 24"><circle cx="7.5" cy="7" r="2.6" fill="#ffb3cb" stroke="#3c1f3a" stroke-width="1.8"/><circle cx="16.5" cy="7" r="2.6" fill="#ffb3cb" stroke="#3c1f3a" stroke-width="1.8"/><circle cx="12" cy="13.5" r="7" fill="#ffb3cb" stroke="#3c1f3a" stroke-width="2"/><circle cx="9.8" cy="12.5" r="1.2" fill="#3c1f3a"/><circle cx="14.2" cy="12.5" r="1.2" fill="#3c1f3a"/><circle cx="12" cy="15" r="1.4" fill="#fff8eb" stroke="#3c1f3a" stroke-width="1.3"/></svg>`,
  uniform: `<svg class="svg-ico" viewBox="0 0 24 24"><path d="M8 4h8l4 4-2.5 2.5L16 9.5V20H8V9.5L6.5 10.5 4 8l4-4z" fill="#4f66b0" stroke="#3c1f3a" stroke-width="2" stroke-linejoin="round"/><path d="M8 14h8" stroke="#ffe082" stroke-width="2.2"/><circle cx="13.8" cy="10.2" r="1.5" fill="#ffe082" stroke="#3c1f3a" stroke-width="1.2"/></svg>`,
  kit: `<svg class="svg-ico" viewBox="0 0 24 24"><path d="M8 4h8l4 4-2.5 2.5L16 9.5V19H8V9.5L6.5 10.5 4 8l4-4z" fill="#ff944d" stroke="#3c1f3a" stroke-width="2" stroke-linejoin="round"/><path d="M8 11.5h8" stroke="#fff8eb" stroke-width="2.2"/><circle cx="10.5" cy="15.5" r="2.2" fill="#52b347" stroke="#3c1f3a" stroke-width="1.3"/><circle cx="14.5" cy="14" r="1.6" fill="#8b6246"/></svg>`,
  knitwear: `<svg class="svg-ico" viewBox="0 0 24 24"><path d="M9 4h6l5 4.5-2.2 2.4L16 9.8V20H8V9.8L6.2 10.9 4 8.5 9 4z" fill="#bfa8f5" stroke="#3c1f3a" stroke-width="2" stroke-linejoin="round"/><path d="M9 4h6v2.5H9zM8 17.5h8" fill="#fff8eb" stroke="#3c1f3a" stroke-width="1.5"/><path d="M8.5 12.5h7" stroke="#9ce8ff" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  costume: `<svg class="svg-ico" viewBox="0 0 24 24"><path d="M8 4h8l4.5 4.5-2.5 3L16 10v10H8V10l-2 1.5-2.5-3L8 4z" fill="#f04b5e" stroke="#3c1f3a" stroke-width="2" stroke-linejoin="round"/><path d="M8 13.5h8" stroke="#ffe082" stroke-width="2.8"/><circle cx="12" cy="13.5" r="1.8" fill="#8ae6cb" stroke="#3c1f3a" stroke-width="1.3"/><path d="M12 6.5l1 2 2.2.3-1.6 1.5.4 2.1L12 11.4l-2 1 .4-2.1-1.6-1.5 2.2-.3z" fill="#ffe082"/></svg>`,
  // New mechanics icons
  sort_basket: `<svg class="svg-ico" viewBox="0 0 24 24"><rect x="3.5" y="7" width="17" height="12.5" rx="3" fill="#bfa8f5" stroke="#3c1f3a" stroke-width="2"/><path d="M12 7v12.5" stroke="#3c1f3a" stroke-width="2"/><circle cx="7.8" cy="13" r="2.1" fill="#ff9ebb" stroke="#3c1f3a" stroke-width="1.4"/><circle cx="16.2" cy="13" r="2.1" fill="#8ae6cb" stroke="#3c1f3a" stroke-width="1.4"/></svg>`,
  brush: `<svg class="svg-ico" viewBox="0 0 24 24"><rect x="4" y="6" width="16" height="6" rx="3" fill="#ff8577" stroke="#3c1f3a" stroke-width="2"/><path d="M6 12v5.5M10 12v5.5M14 12v5.5M18 12v5.5" stroke="#ffe082" stroke-width="2.4" stroke-linecap="round"/><path d="M5 17.5h14" stroke="#3c1f3a" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  air_rack: `<svg class="svg-ico" viewBox="0 0 24 24"><path d="M4 7h16" stroke="#3c1f3a" stroke-width="2.4" stroke-linecap="round"/><path d="M6 7l-2 13M18 7l2 13" stroke="#d9a166" stroke-width="2.4" stroke-linecap="round"/><path d="M7.5 11.5c1.8-1.4 3.5-1.4 5 0s3.2 1.4 4.5 0M7.5 15.8c1.8-1.4 3.5-1.4 5 0s3.2 1.4 4.5 0" fill="none" stroke="#5cc6f0" stroke-width="2" stroke-linecap="round"/><rect x="8.5" y="4.8" width="2.2" height="3.2" rx="0.8" fill="#ff9ebb" stroke="#3c1f3a" stroke-width="1.2"/><rect x="13.5" y="4.8" width="2.2" height="3.2" rx="0.8" fill="#ffe082" stroke="#3c1f3a" stroke-width="1.2"/></svg>`,
  spill: `<svg class="svg-ico" viewBox="0 0 24 24"><path d="M4 15c0-3 3-5 6-4.5 1.5-2.5 6-2.5 7 0 2.5 0 4 2 3 4.5-1 2.8-5 3.8-8.5 3.5C7 18.8 4 17.5 4 15z" fill="#9ce8ff" stroke="#3c1f3a" stroke-width="2"/><circle cx="9.5" cy="14" r="1.5" fill="#fff8eb"/></svg>`,
  lint_sprite: `<svg class="svg-ico" viewBox="0 0 24 24"><path d="M6 15a4 4 0 0 1 1-7.8 4.8 4.8 0 0 1 9.2-.6A4 4 0 0 1 18 15c0 2.4-2.5 4-6 4s-6-1.6-6-4z" fill="#c7bed6" stroke="#3c1f3a" stroke-width="2"/><circle cx="9.6" cy="12.2" r="1.6" fill="#fff" stroke="#3c1f3a" stroke-width="1.3"/><circle cx="14.4" cy="12.2" r="1.6" fill="#fff" stroke="#3c1f3a" stroke-width="1.3"/></svg>`,
  express: `<svg class="svg-ico" viewBox="0 0 24 24"><path d="M13.5 2.5L5.5 13h5.5l-1 8.5L18.5 11H13l.5-8.5z" fill="#ffe082" stroke="#3c1f3a" stroke-width="2" stroke-linejoin="round"/></svg>`,
  mode_patient: `<svg class="svg-ico" viewBox="0 0 24 24"><path d="M5 13c0-5 4.5-8.5 12.5-8.5C17.5 13 14 19 8.5 19A3.5 3.5 0 0 1 5 13z" fill="#8ae6cb" stroke="#3c1f3a" stroke-width="2" stroke-linejoin="round"/><path d="M6.5 17.5c2.5-3 6-6 9.5-8.5" stroke="#3c1f3a" stroke-width="1.9" stroke-linecap="round"/></svg>`,
  mode_hectic: `<svg class="svg-ico" viewBox="0 0 24 24"><path d="M13 2.5L5.5 13h5.2l-1 8.5L18.5 11h-5.2l-.3-8.5z" fill="#ff944d" stroke="#3c1f3a" stroke-width="2" stroke-linejoin="round"/></svg>`,
  drop: `<svg class="svg-ico" viewBox="0 0 24 24"><path d="M12 3.5C12 3.5 6 10.5 6 14.5a6 6 0 0 0 12 0C18 10.5 12 3.5 12 3.5z" fill="#72d6ff" stroke="#3c1f3a" stroke-width="2"/></svg>`,
  ribbon: `<svg class="svg-ico" viewBox="0 0 24 24"><rect x="4" y="8" width="16" height="11" rx="3" fill="#8ae6cb" stroke="#3c1f3a" stroke-width="2"/><path d="M12 8v11M4 13h16" stroke="#3c1f3a" stroke-width="2"/><circle cx="12" cy="6.5" r="2.5" fill="#ff9ebb" stroke="#3c1f3a" stroke-width="1.8"/></svg>`,
  hand: `<svg class="svg-ico" viewBox="0 0 24 24"><path d="M8 12V6.5a1.5 1.5 0 0 1 3 0V11m0-5.5a1.5 1.5 0 0 1 3 0V11m0-4.5a1.5 1.5 0 0 1 3 0V13c0 4-2.5 7-6 7s-6-2.8-6-6.2V11a1.5 1.5 0 0 1 3 0v1" fill="#ffe6c7" stroke="#3c1f3a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  trolley: `<svg class="svg-ico" viewBox="0 0 24 24"><path d="M3 5h3l2.2 9.5h9.8l2-6.5H7.2" fill="#d8faef" stroke="#3c1f3a" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><circle cx="10" cy="18.5" r="2" fill="#ffe082" stroke="#3c1f3a" stroke-width="1.8"/><circle cx="17.5" cy="18.5" r="2" fill="#ffe082" stroke="#3c1f3a" stroke-width="1.8"/></svg>`,
  magnet: `<svg class="svg-ico" viewBox="0 0 24 24"><path d="M6 5v7a6 6 0 0 0 12 0V5h-3.5v7a2.5 2.5 0 0 1-5 0V5H6z" fill="#ff9ebb" stroke="#3c1f3a" stroke-width="2" stroke-linejoin="round"/><path d="M6 5h3.5v3H6zM14.5 5H18v3h-3.5z" fill="#fff8eb" stroke="#3c1f3a" stroke-width="1.6"/></svg>`,
  // Monster customer icons (3 original + 3 new)
  monster_a: `<svg class="svg-ico" viewBox="0 0 24 24"><circle cx="12" cy="13" r="8" fill="#8ae6cb" stroke="#3c1f3a" stroke-width="2"/><path d="M7 7l1.5-3.5M17 7l-1.5-3.5" stroke="#3c1f3a" stroke-width="2.2" stroke-linecap="round"/><circle cx="9.5" cy="12" r="1.5" fill="#3c1f3a"/><circle cx="14.5" cy="12" r="1.5" fill="#3c1f3a"/></svg>`,
  monster_b: `<svg class="svg-ico" viewBox="0 0 24 24"><circle cx="12" cy="13" r="8" fill="#ff9ebb" stroke="#3c1f3a" stroke-width="2"/><circle cx="12" cy="11.5" r="3.4" fill="#fff" stroke="#3c1f3a" stroke-width="1.8"/><circle cx="12" cy="11.5" r="1.5" fill="#3c1f3a"/></svg>`,
  monster_c: `<svg class="svg-ico" viewBox="0 0 24 24"><circle cx="12" cy="13" r="8" fill="#ffe082" stroke="#3c1f3a" stroke-width="2"/><circle cx="9.2" cy="11.5" r="1.4" fill="#3c1f3a"/><circle cx="14.8" cy="11.5" r="1.4" fill="#3c1f3a"/><ellipse cx="12" cy="15" rx="3" ry="1.8" fill="#ff9ebb" stroke="#3c1f3a" stroke-width="1.5"/></svg>`,
  monster_chameleon: `<svg class="svg-ico" viewBox="0 0 24 24"><circle cx="12" cy="13" r="7.5" fill="#5ce0d0" stroke="#3c1f3a" stroke-width="2"/><path d="M9 5.5l3-2.5 3 2.5" fill="#bfa8f5" stroke="#3c1f3a" stroke-width="1.8" stroke-linejoin="round"/><circle cx="8.5" cy="11.5" r="2.4" fill="#fff" stroke="#3c1f3a" stroke-width="1.6"/><circle cx="15.5" cy="11.5" r="2.4" fill="#fff" stroke="#3c1f3a" stroke-width="1.6"/><circle cx="8.5" cy="11.5" r="1" fill="#3c1f3a"/><circle cx="15.5" cy="11.5" r="1" fill="#3c1f3a"/></svg>`,
  monster_ogre: `<svg class="svg-ico" viewBox="0 0 24 24"><circle cx="12" cy="13" r="8" fill="#7cb86e" stroke="#3c1f3a" stroke-width="2"/><circle cx="9.2" cy="11.5" r="1.4" fill="#3c1f3a"/><circle cx="14.8" cy="11.5" r="1.4" fill="#3c1f3a"/><path d="M8.5 16l1-2.5 1 2.5M13.5 16l1-2.5 1 2.5" fill="#fff8eb" stroke="#3c1f3a" stroke-width="1.5" stroke-linejoin="round"/></svg>`,
  monster_yeti: `<svg class="svg-ico" viewBox="0 0 24 24"><circle cx="12" cy="13.5" r="7.8" fill="#f0faff" stroke="#3c1f3a" stroke-width="2"/><path d="M6.5 7.5L4.5 4M17.5 7.5L19.5 4" stroke="#bfa8f5" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="12" cy="13" rx="5" ry="3.6" fill="#9ce8ff" stroke="#3c1f3a" stroke-width="1.6"/><circle cx="10" cy="12.5" r="1.2" fill="#3c1f3a"/><circle cx="14" cy="12.5" r="1.2" fill="#3c1f3a"/></svg>`,
  gear: `<svg class="svg-ico" viewBox="0 0 24 24"><path d="M12 2.5l1.6 2.1 2.6-.4.8 2.5 2.4 1-.4 2.6 1.7 2-1.7 2 .4 2.6-2.4 1-.8 2.5-2.6-.4L12 21.5l-1.6-2.1-2.6.4-.8-2.5-2.4-1 .4-2.6-1.7-2 1.7-2-.4-2.6 2.4-1 .8-2.5 2.6.4L12 2.5z" fill="#ffe082" stroke="#3c1f3a" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="12" r="3.2" fill="#fff8eb" stroke="#3c1f3a" stroke-width="2"/></svg>`,
  sound_on: `<svg class="svg-ico" viewBox="0 0 24 24"><path d="M4 9.5h4l5-4v13l-5-4H4z" fill="#8ae6cb" stroke="#3c1f3a" stroke-width="2" stroke-linejoin="round"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="#3c1f3a" stroke-width="2" stroke-linecap="round"/></svg>`,
  sound_off: `<svg class="svg-ico" viewBox="0 0 24 24"><path d="M4 9.5h4l5-4v13l-5-4H4z" fill="#e6d8e4" stroke="#3c1f3a" stroke-width="2" stroke-linejoin="round"/><path d="M16 9.5l5 5M21 9.5l-5 5" stroke="#3c1f3a" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  lock: `<svg class="svg-ico" viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="3" fill="#ffe082" stroke="#3c1f3a" stroke-width="2"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3" fill="none" stroke="#3c1f3a" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="15.5" r="1.4" fill="#3c1f3a"/></svg>`,
  recover: `<svg class="svg-ico" viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 1 2.3 5.6" fill="none" stroke="#3c1f3a" stroke-width="2.3" stroke-linecap="round"/><path d="M4 7v5h5" fill="none" stroke="#3c1f3a" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  restart: `<svg class="svg-ico" viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.3-5.6" fill="none" stroke="#3c1f3a" stroke-width="2.3" stroke-linecap="round"/><path d="M20 7v5h-5" fill="none" stroke="#3c1f3a" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  home: `<svg class="svg-ico" viewBox="0 0 24 24"><path d="M3.5 11.5L12 4l8.5 7.5" fill="none" stroke="#3c1f3a" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 10.5V20h12v-9.5" fill="#fff8eb" stroke="#3c1f3a" stroke-width="2.1" stroke-linejoin="round"/><rect x="10" y="13.5" width="4" height="6.5" rx="1" fill="#ff9ebb" stroke="#3c1f3a" stroke-width="1.8"/></svg>`,
  arrow_right: `<svg class="svg-ico" viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="#3c1f3a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  // Shift card illustrated emblems (12 total)
  shift_regular: `<svg class="shift-svg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#fff3c4" stroke="#3c1f3a" stroke-width="2.6"/><circle cx="24" cy="21" r="8" fill="#ffe082" stroke="#3c1f3a" stroke-width="2.4"/><path d="M24 8v3M24 31v3M11 21h3M34 21h3M14.8 11.8l2.1 2.1M31.1 28.1l2.1 2.1M33.2 11.8l-2.1 2.1M16.9 28.1l-2.1 2.1" stroke="#3c1f3a" stroke-width="2.2" stroke-linecap="round"/><path d="M13 33c0-3 2.5-5 5.5-5 1 0 2 .3 2.8.8a4.5 4.5 0 0 1 8.4 1.2c2.2.3 3.8 2 3.8 4H13v-1z" fill="#fff8eb" stroke="#3c1f3a" stroke-width="2.2" stroke-linejoin="round"/></svg>`,
  shift_rainy: `<svg class="shift-svg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#d5ecf5" stroke="#3c1f3a" stroke-width="2.6"/><path d="M12 24c0-3.4 2.7-6 6-6 .9 0 1.8.2 2.6.6a6 6 0 0 1 11.4 1.8c2.7.5 4.5 2.5 4.5 5 0 2.8-2.2 4.6-5 4.6H16.5C13.9 30 12 27.6 12 24z" fill="#fff8eb" stroke="#3c1f3a" stroke-width="2.4" stroke-linejoin="round"/><path d="M17 33.5l-1.5 4M24 33.5l-1.5 4M31 33.5l-1.5 4" stroke="#4ca8d8" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  shift_midnight: `<svg class="shift-svg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#d8cef2" stroke="#3c1f3a" stroke-width="2.6"/><path d="M27.5 13a11 11 0 1 0 7.5 17.5A9 9 0 0 1 27.5 13z" fill="#ffe082" stroke="#3c1f3a" stroke-width="2.4" stroke-linejoin="round"/><circle cx="33" cy="15" r="2.2" fill="#fff8eb" stroke="#3c1f3a" stroke-width="1.8"/><circle cx="35.5" cy="22.5" r="1.6" fill="#ff9ebb" stroke="#3c1f3a" stroke-width="1.5"/></svg>`,
  shift_dye_workshop: `<svg class="shift-svg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#f7d6f0" stroke="#3c1f3a" stroke-width="2.6"/><path d="M24 11c0 0-9 10-9 16a9 9 0 0 0 18 0c0-6-9-16-9-16z" fill="#d06cc4" stroke="#3c1f3a" stroke-width="2.4"/><circle cx="20.5" cy="26" r="2.5" fill="#ffe082"/><circle cx="27" cy="29" r="2" fill="#8ae6cb"/></svg>`,
  shift_mudroom: `<svg class="shift-svg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#dcecd0" stroke="#3c1f3a" stroke-width="2.6"/><path d="M16 13h10v14h7a4 4 0 0 1 0 8H15V13h1z" fill="#ff8577" stroke="#3c1f3a" stroke-width="2.4" stroke-linejoin="round"/><path d="M14 31h20" stroke="#8b6246" stroke-width="4" stroke-linecap="round"/></svg>`,
  shift_frost_dojo: `<svg class="shift-svg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#d6f2ff" stroke="#3c1f3a" stroke-width="2.6"/><path d="M24 10v28M10 24h28M14 14l20 20M34 14L14 34" stroke="#3c1f3a" stroke-width="2.4" stroke-linecap="round"/><circle cx="24" cy="24" r="5.5" fill="#fff8eb" stroke="#3c1f3a" stroke-width="2.2"/></svg>`,
  shift_midnight_express: `<svg class="shift-svg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#c7d2fa" stroke="#3c1f3a" stroke-width="2.6"/><path d="M26 9L14 25h9l-2 14 13-16h-9l1-14z" fill="#ffe082" stroke="#3c1f3a" stroke-width="2.4" stroke-linejoin="round"/></svg>`,
  shift_muddy_sports_team: `<svg class="shift-svg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#d4f2c8" stroke="#3c1f3a" stroke-width="2.6"/><path d="M17 12h14l7 7-4 4-3-2v15H17V21l-3 2-4-4 7-7z" fill="#ff944d" stroke="#3c1f3a" stroke-width="2.3" stroke-linejoin="round"/><path d="M17 22h14" stroke="#fff8eb" stroke-width="3"/><circle cx="21" cy="29" r="3.4" fill="#4aa844" stroke="#3c1f3a" stroke-width="1.6"/><circle cx="27.5" cy="27.5" r="2.2" fill="#8b6246"/></svg>`,
  shift_dye_bazaar: `<svg class="shift-svg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#fde2c4" stroke="#3c1f3a" stroke-width="2.6"/><path d="M11 22l13-10 13 10H11z" fill="#ff85b3" stroke="#3c1f3a" stroke-width="2.3" stroke-linejoin="round"/><path d="M14 22v12h20V22" fill="#fff8eb" stroke="#3c1f3a" stroke-width="2.3" stroke-linejoin="round"/><circle cx="20" cy="28" r="3" fill="#d06cc4" stroke="#3c1f3a" stroke-width="1.5"/><circle cx="28" cy="28" r="3" fill="#8ae6cb" stroke="#3c1f3a" stroke-width="1.5"/></svg>`,
  shift_yeti_inn: `<svg class="shift-svg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#d9eeff" stroke="#3c1f3a" stroke-width="2.6"/><path d="M10 23l14-11 14 11" fill="#fff8eb" stroke="#3c1f3a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><rect x="15" y="23" width="18" height="12" rx="2" fill="#d9a166" stroke="#3c1f3a" stroke-width="2.3"/><rect x="21" y="27" width="6" height="8" rx="1" fill="#ffe082" stroke="#3c1f3a" stroke-width="1.8"/></svg>`,
  shift_festival_rush: `<svg class="shift-svg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#fbd4e4" stroke="#3c1f3a" stroke-width="2.6"/><ellipse cx="24" cy="24" rx="10" ry="12" fill="#f04b5e" stroke="#3c1f3a" stroke-width="2.4"/><path d="M19 12h10M19 36h10" stroke="#ffe082" stroke-width="3" stroke-linecap="round"/><path d="M25.5 16l-6 8h4.5l-1 8 6-8h-4.5l1-8z" fill="#ffe082" stroke="#3c1f3a" stroke-width="1.5" stroke-linejoin="round"/></svg>`,
  shift_endless: `<svg class="shift-svg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#ffd9e8" stroke="#3c1f3a" stroke-width="2.6"/><path d="M16 29c-3.2 0-5.5-2.2-5.5-5s2.3-5 5.5-5c4.2 0 7.5 10 12 10 3.2 0 5.5-2.2 5.5-5s-2.3-5-5.5-5c-4.5 0-7.8 10-12 10z" fill="none" stroke="#3c1f3a" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24" cy="13.5" r="2.3" fill="#8ae6cb" stroke="#3c1f3a" stroke-width="1.8"/></svg>`,
  // Medals
  medal_gold: `<svg class="medal-svg" viewBox="0 0 48 48"><path d="M16 6h16l-3 12H19z" fill="#ff9ebb" stroke="#3c1f3a" stroke-width="2.4" stroke-linejoin="round"/><circle cx="24" cy="29" r="12" fill="#ffe082" stroke="#3c1f3a" stroke-width="2.6"/><circle cx="24" cy="29" r="7.5" fill="#ffd166" stroke="#3c1f3a" stroke-width="1.8"/></svg>`,
  medal_silver: `<svg class="medal-svg" viewBox="0 0 48 48"><path d="M16 6h16l-3 12H19z" fill="#8ae6cb" stroke="#3c1f3a" stroke-width="2.4" stroke-linejoin="round"/><circle cx="24" cy="29" r="12" fill="#e6ecf2" stroke="#3c1f3a" stroke-width="2.6"/><circle cx="24" cy="29" r="7.5" fill="#cfd9e3" stroke="#3c1f3a" stroke-width="1.8"/></svg>`,
  medal_bronze: `<svg class="medal-svg" viewBox="0 0 48 48"><path d="M16 6h16l-3 12H19z" fill="#bfa8f5" stroke="#3c1f3a" stroke-width="2.4" stroke-linejoin="round"/><circle cx="24" cy="29" r="12" fill="#f0b68a" stroke="#3c1f3a" stroke-width="2.6"/><circle cx="24" cy="29" r="7.5" fill="#e09a68" stroke="#3c1f3a" stroke-width="1.8"/></svg>`,
  medal_star: `<svg class="medal-svg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="14" fill="#d8faef" stroke="#3c1f3a" stroke-width="2.6"/><path d="M24 14l2.8 5.8 6.4.9-4.6 4.5 1.1 6.4-5.7-3-5.7 3 1.1-6.4-4.6-4.5 6.4-.9z" fill="#ffe082" stroke="#3c1f3a" stroke-width="2" stroke-linejoin="round"/></svg>`
};

// src/hud.ts
var MONSTER_SVGS = {
  a: SVG_ICONS.monster_a,
  b: SVG_ICONS.monster_b,
  c: SVG_ICONS.monster_c,
  chameleon: SVG_ICONS.monster_chameleon,
  ogre: SVG_ICONS.monster_ogre,
  yeti: SVG_ICONS.monster_yeti
};
var HudController = class {
  constructor(save, actions) {
    this.save = save;
    this.actions = actions;
    this.seedInput.value = save.lastSeed || "WASH26";
    this.pacingMode = normalizePace(save.pacingMode);
    this.bindEvents();
    this.applyAllTranslations();
    onLangChange((lang) => {
      this.applyAllTranslations();
      this.actions.onLangChanged(lang);
    });
  }
  save;
  actions;
  hudTop = document.getElementById("hud-top");
  scoreBadge = document.getElementById("hud-score-badge");
  scoreEl = document.getElementById("hud-score");
  goalBadge = document.getElementById("hud-goal-badge");
  goalEl = document.getElementById("hud-goal");
  comboBadge = document.getElementById("hud-combo-badge");
  comboEl = document.getElementById("hud-combo");
  timerBadge = document.getElementById("hud-timer-badge");
  timerEl = document.getElementById("hud-timer");
  queueEl = document.getElementById("order-queue");
  tutEl = document.getElementById("tutorial-banner");
  hintEl = document.getElementById("context-hint");
  toastEl = document.getElementById("toast-msg");
  markersEl = document.getElementById("world-markers");
  optionsBtn = document.getElementById("btn-options");
  titleGearBtn = document.getElementById("btn-title-gear");
  titleLangBtn = document.getElementById("btn-lang-title");
  pauseLangBtn = document.getElementById("btn-lang-pause");
  titlePacingBtn = document.getElementById("btn-pacing-title");
  drawerPacingBtn = document.getElementById("btn-pacing-drawer");
  closeDrawerBtn = document.getElementById("btn-close-drawer");
  drawerTitleEl = document.getElementById("drawer-title");
  optionsDrawer = document.getElementById("options-drawer");
  helpToggleBtn = document.getElementById("btn-help-toggle");
  helpBox = document.getElementById("help-guide-box");
  muteBtn = document.getElementById("btn-mute");
  resumeBtn = document.getElementById("btn-resume");
  recoverBtn = document.getElementById("btn-recover");
  restartBtn = document.getElementById("btn-restart-shift");
  backTitleBtn = document.getElementById("btn-back-title");
  replayBtn = document.getElementById("btn-res-replay");
  nextBtn = document.getElementById("btn-res-next");
  titleOverlay = document.getElementById("title-overlay");
  gameTitleEl = document.getElementById("title-heading");
  shiftNameEl = document.getElementById("title-shift-name");
  shiftRecordEl = document.getElementById("title-shift-record");
  shiftPicker = document.getElementById("title-shifts");
  upgradePicker = document.getElementById("title-upgrades");
  shiftGrid = document.getElementById("shift-grid");
  upgradeRow = document.getElementById("title-upgrade-row");
  seedLabelEl = document.getElementById("seed-label");
  seedRandBtn = document.getElementById("btn-rand-seed");
  seedInput = document.getElementById("seed-input");
  startBtn = document.getElementById("btn-start");
  resultsOverlay = document.getElementById("results-overlay");
  resTitleEl = document.getElementById("res-title");
  resMedal = document.getElementById("res-medal");
  resRankLabel = document.getElementById("res-rank-label");
  resStats = document.getElementById("res-stats");
  resUnlock = document.getElementById("res-unlock");
  selectedShift = "regular";
  selectedUpgrade = UPGRADE_PAIRS.regular[0].id;
  pacingMode = "patient";
  toastTimer = null;
  lastOrdersSig = "";
  lastHintSig = "";
  lastResults = null;
  lastSnap = null;
  lastOrders = [];
  lastItems = [];
  renderGlobePill(btn) {
    const lang = getLang();
    btn.setAttribute("aria-label", t("langAria"));
    btn.innerHTML = `${SVG_ICONS.globe}<span class="lang-seg${lang === "zh-TW" ? " active" : ""}">\u4E2D\u6587</span><span class="lang-sep">/</span><span class="lang-seg${lang === "en" ? " active" : ""}">EN</span>`;
  }
  syncPacingLabels(mode) {
    this.pacingMode = normalizePace(mode);
    const isHectic = mode === "hectic";
    const icon = isHectic ? SVG_ICONS.mode_hectic : mode === "standard" ? SVG_ICONS.timer : SVG_ICONS.mode_patient;
    const label = laundryWords().mode[laundryPaceOrder.indexOf(this.pacingMode)];
    this.titlePacingBtn.setAttribute("aria-label", laundryWords().pacing);
    this.titlePacingBtn.classList.toggle("hectic", isHectic);
    this.titlePacingBtn.innerHTML = `${icon}<span>${label}</span>`;
    this.drawerPacingBtn.setAttribute("aria-label", laundryWords().pacing);
    this.drawerPacingBtn.className = `clay-btn ${isHectic ? "pink" : "mint"}`;
    this.drawerPacingBtn.innerHTML = `${icon}<span>${label}</span>`;
  }
  applyAllTranslations() {
    this.gameTitleEl.textContent = t("gameTitle");
    const zh = getLang() !== "en";
    document.getElementById("title-shifts-label").textContent = zh ? "選擇班次" : "Choose Shift";
    document.getElementById("title-upgrades-label").textContent = zh ? "店舖升級" : "Shop Upgrades";
    this.renderGlobePill(this.titleLangBtn);
    this.renderGlobePill(this.pauseLangBtn);
    this.syncPacingLabels(this.pacingMode);
    this.optionsBtn.setAttribute("aria-label", t("optionsAria"));
    this.optionsBtn.innerHTML = `${SVG_ICONS.gear}<span>${t("options")}</span>`;
    this.titleGearBtn.setAttribute("aria-label", t("titleGearAria"));
    this.titleGearBtn.innerHTML = `${SVG_ICONS.gear}<span>${t("options")}</span>`;
    this.closeDrawerBtn.setAttribute("aria-label", t("close"));
    this.scoreBadge.setAttribute("title", t("scoreAria"));
    this.scoreBadge.setAttribute("aria-label", t("scoreAria"));
    this.timerBadge.setAttribute("title", t("timerAria"));
    this.timerBadge.setAttribute("aria-label", t("timerAria"));
    this.goalBadge.setAttribute("title", t("goalAria"));
    this.goalBadge.setAttribute("aria-label", t("goalAria"));
    this.comboBadge.setAttribute("title", t("comboAria"));
    this.comboBadge.setAttribute("aria-label", t("comboAria"));
    const isPlayingDrawer = this.optionsDrawer.dataset.mode === "playing";
    this.drawerTitleEl.textContent = isPlayingDrawer ? t("pauseMenu") : t("titleMenu");
    const ctrlMove = document.getElementById("lbl-ctrl-move");
    const ctrlPick = document.getElementById("lbl-ctrl-pick");
    const ctrlAct = document.getElementById("lbl-ctrl-act");
    const ctrlRec = document.getElementById("lbl-ctrl-recover");
    if (ctrlMove) ctrlMove.textContent = t("ctrlMove");
    if (ctrlPick) ctrlPick.textContent = t("ctrlPick");
    if (ctrlAct) ctrlAct.textContent = t("ctrlAct");
    if (ctrlRec) ctrlRec.textContent = t("ctrlRecover");
    this.helpToggleBtn.innerHTML = `${SVG_ICONS.help}<span>${t("helpTitle")}</span>`;
    this.helpBox.innerHTML = `
      <div class="help-tip">${SVG_ICONS.sort_basket}<span>${t("helpSort")}</span></div>
      <div class="help-tip">${SVG_ICONS.brush}<span>${t("helpBrush")}</span></div>
      <div class="help-tip">${SVG_ICONS.air_rack}<span>${t("helpCold")}</span></div>
      <div class="help-tip">${SVG_ICONS.trolley}<span>${t("helpQuilt")}</span></div>
      <div class="help-tip">${SVG_ICONS.lint_sprite}<span>${t("helpSpill")}</span></div>
    `;
    this.seedLabelEl.textContent = t("seedLabel");
    this.seedRandBtn.textContent = t("seedRandom");
    this.syncMuteLabels(this.save.muted);
    this.resumeBtn.innerHTML = `${SVG_ICONS.arrow_right}<span>${t("btnResume")}</span>`;
    this.recoverBtn.innerHTML = `${SVG_ICONS.recover}<span>${t("btnRecover")}</span>`;
    this.restartBtn.innerHTML = `${SVG_ICONS.restart}<span>${t("btnRestart")}</span>`;
    this.backTitleBtn.innerHTML = `${SVG_ICONS.home}<span>${t("btnBackTitle")}</span>`;
    this.startBtn.innerHTML = `${SVG_ICONS.soap}<span>${t("startShift")}</span>`;
    this.resTitleEl.textContent = t("resTitle");
    this.replayBtn.innerHTML = `${SVG_ICONS.restart}<span>${t("resReplay")}</span>`;
    this.nextBtn.innerHTML = `${SVG_ICONS.arrow_right}<span>${t("resNext")}</span>`;
    this.renderTitleCards();
    if (this.lastResults && !this.resultsOverlay.classList.contains("hidden")) {
      this.renderResultsContent(this.lastResults);
    }
    this.lastOrdersSig = "";
    this.lastHintSig = "";
    this.toastEl.classList.remove("visible");
    if (this.lastSnap && this.lastSnap.screen === "playing") {
      this.renderOrderQueue(this.lastOrders, this.lastItems);
    }
  }
  setDrawerOpen(open, mode) {
    if (mode) {
      this.optionsDrawer.dataset.mode = mode;
    }
    this.optionsDrawer.classList.toggle("open", open);
    this.drawerTitleEl.textContent = this.optionsDrawer.dataset.mode === "playing" ? t("pauseMenu") : t("titleMenu");
    if (this.optionsDrawer.dataset.mode === "playing") {
      this.actions.onPauseChange(open);
    }
  }
  bindEvents() {
    const onLangClick = () => {
      toggleLang();
    };
    this.titleLangBtn.addEventListener("click", onLangClick);
    this.pauseLangBtn.addEventListener("click", onLangClick);
    const onPacingClick = () => {
      const next = this.actions.onTogglePacingMode();
      this.syncPacingLabels(next);
      this.showToast(
        laundryWords().mode[laundryPaceOrder.indexOf(next)],
        next === "hectic" ? "mode_hectic" : "mode_patient"
      );
    };
    this.titlePacingBtn.addEventListener("click", onPacingClick);
    this.drawerPacingBtn.addEventListener("click", onPacingClick);
    this.optionsBtn.addEventListener("click", () => {
      const next = !this.optionsDrawer.classList.contains("open");
      this.setDrawerOpen(next, "playing");
    });
    this.titleGearBtn.addEventListener("click", () => {
      const next = !this.optionsDrawer.classList.contains("open");
      this.setDrawerOpen(next, "title");
    });
    this.closeDrawerBtn.addEventListener("click", () => {
      this.setDrawerOpen(false);
    });
    this.resumeBtn.addEventListener("click", () => {
      this.setDrawerOpen(false);
    });
    this.helpToggleBtn.addEventListener("click", () => {
      this.helpBox.classList.toggle("open");
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !this.hudTop.classList.contains("hidden")) {
        const next = !this.optionsDrawer.classList.contains("open");
        this.setDrawerOpen(next, "playing");
      }
    });
    this.muteBtn.addEventListener("click", () => {
      const m = this.actions.onToggleMute();
      this.save.muted = m;
      this.syncMuteLabels(m);
    });
    this.recoverBtn.addEventListener("click", () => {
      this.actions.onRecoverItems();
      this.setDrawerOpen(false);
    });
    this.restartBtn.addEventListener("click", () => {
      this.setDrawerOpen(false);
      this.actions.onRestartShift();
    });
    this.backTitleBtn.addEventListener("click", () => {
      this.setDrawerOpen(false);
      this.actions.onReturnTitle();
      this.showTitle();
    });
    this.seedRandBtn.addEventListener("click", () => {
      const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
      let code = "";
      for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
      this.seedInput.value = code;
    });
    this.startBtn.addEventListener("click", () => {
      this.startBtn.dataset.gate = "started";
      this.titleOverlay.classList.add("hidden");
      this.resultsOverlay.classList.add("hidden");
      this.setDrawerOpen(false, "playing");
      this.hudTop.classList.remove("hidden");
      this.actions.onStartShift(
        this.selectedShift,
        this.selectedUpgrade,
        sanitizeSeed(this.seedInput.value),
        this.pacingMode
      );
    });
    this.replayBtn.addEventListener("click", () => {
      this.startBtn.dataset.gate = "started";
      this.resultsOverlay.classList.add("hidden");
      this.setDrawerOpen(false, "playing");
      this.hudTop.classList.remove("hidden");
      this.actions.onStartShift(
        this.selectedShift,
        this.selectedUpgrade,
        sanitizeSeed(this.seedInput.value),
        this.pacingMode
      );
    });
    this.nextBtn.addEventListener("click", () => {
      this.resultsOverlay.classList.add("hidden");
      const curIdx = SHIFT_ORDER.indexOf(this.selectedShift);
      const next = SHIFT_ORDER[(curIdx + 1) % SHIFT_ORDER.length];
      if (next !== "endless" || this.save.endlessUnlocked) {
        this.selectedShift = next;
        this.selectedUpgrade = UPGRADE_PAIRS[next][0].id;
      }
      this.actions.onReturnTitle();
      this.showTitle();
    });
  }
  syncMuteLabels(muted) {
    this.muteBtn.innerHTML = muted ? `${SVG_ICONS.sound_off}<span>${t("soundOff")}</span>` : `${SVG_ICONS.sound_on}<span>${t("soundOn")}</span>`;
  }
  updateSave(save) {
    this.save = save;
    this.renderTitleCards();
  }
  showTitle() {
    this.shiftPicker.open = false;
    this.upgradePicker.open = false;
    this.renderTitleCards();
    this.startBtn.dataset.gate = "ready";
    this.setDrawerOpen(false, "title");
    this.hudTop.classList.add("hidden");
    this.titleOverlay.classList.remove("hidden");
    this.resultsOverlay.classList.add("hidden");
    this.markersEl.innerHTML = "";
    this.queueEl.innerHTML = "";
    this.tutEl.style.display = "none";
    this.hintEl.style.display = "none";
    this.actions.onSelectShiftPreview(this.selectedShift);
  }
  showResults(res) {
    this.lastResults = res;
    this.renderResultsContent(res);
    this.resultsOverlay.classList.remove("hidden");
  }
  renderResultsContent(res) {
    const cfg = SHIFTS[res.shiftId];
    const { rank, medal } = computeRankAndMedal(res.score, cfg.rankTargets);
    const medalLabel = medal === "gold" ? t("medalGold") : medal === "silver" ? t("medalSilver") : medal === "bronze" ? t("medalBronze") : t("medalDone");
    const medalSvg = medal === "gold" ? SVG_ICONS.medal_gold : medal === "silver" ? SVG_ICONS.medal_silver : medal === "bronze" ? SVG_ICONS.medal_bronze : SVG_ICONS.medal_star;
    this.resMedal.innerHTML = `${medalSvg}<div style="font-weight:900;font-size:13px;margin-top:2px;">${medalLabel}</div>`;
    this.resRankLabel.textContent = t(`rank${rank}`);
    this.resStats.innerHTML = `
      <div class="clay-pill" style="padding:8px;border-radius:14px;">
        <div style="font-size:12px;font-weight:700;">${SVG_ICONS.coin} ${t("resScore")}</div>
        <div style="font-family:var(--font-display);font-size:20px;">${res.score}</div>
      </div>
      <div class="clay-pill" style="padding:8px;border-radius:14px;">
        <div style="font-size:12px;font-weight:700;">${SVG_ICONS.basket} ${t("resOrders")}</div>
        <div style="font-family:var(--font-display);font-size:20px;">${res.completedCount}</div>
      </div>
      <div class="clay-pill" style="padding:8px;border-radius:14px;">
        <div style="font-size:12px;font-weight:700;">${SVG_ICONS.stitch} ${t("resPerfect")}</div>
        <div style="font-family:var(--font-display);font-size:20px;">${res.perfectCount}</div>
      </div>
    `;
    if (res.newlyUnlockedEndless) {
      this.resUnlock.style.display = "block";
      this.resUnlock.textContent = t("resUnlockEndless");
    } else {
      this.resUnlock.style.display = "none";
    }
  }
  renderTitleCards() {
    const zh = getLang() !== "en";
    const best = this.save.records[this.selectedShift]?.bestScore;
    this.shiftNameEl.textContent = getShiftName(this.selectedShift);
    this.shiftRecordEl.textContent = Number.isFinite(best)
      ? (zh ? "最佳 " : "Best ") + best.toLocaleString(zh ? "zh-HK" : "en")
      : "";
    this.shiftGrid.innerHTML = "";
    SHIFT_ORDER.forEach((id) => {
      const cfg = SHIFTS[id];
      const locked = id === "endless" && !this.save.endlessUnlocked;
      const rec = this.save.records[id];
      const card = document.createElement("button");
      card.type = "button";
      card.dataset.shiftId = id;
      card.className = `shift-card${this.selectedShift === id ? " selected" : ""}${locked ? " locked" : ""}`;
      card.disabled = locked;
      card.setAttribute("aria-label", getShiftName(id));
      card.setAttribute("aria-pressed", String(this.selectedShift === id));
      const iconSvg = SVG_ICONS[cfg.icon] ?? "";
      const badge = rec ? `${rec.bestRank} \xB7 ${rec.bestScore}` : locked ? `${SVG_ICONS.lock}<span>${t("locked")}</span>` : cfg.durationSec > 0 ? `${Math.round(cfg.durationSec / 60)}${t("minUnit")} \xB7 ${cfg.goalOrders}` : t("endlessLabel");
      card.innerHTML = `
        ${iconSvg}
        <div class="shift-name">${getShiftName(id)}</div>
        <div class="shift-badge">${badge}</div>
      `;
      if (!locked) {
        card.addEventListener("click", () => {
          this.selectedShift = id;
          this.selectedUpgrade = UPGRADE_PAIRS[id][0].id;
          const keepFocus = document.activeElement === card;
          this.renderTitleCards();
          if (keepFocus) this.shiftGrid.querySelector(".selected")?.focus({ preventScroll: true });
          this.actions.onSelectShiftPreview(id);
        });
      }
      this.shiftGrid.appendChild(card);
    });
    this.upgradeRow.innerHTML = "";
    const pair = UPGRADE_PAIRS[this.selectedShift];
    if (!pair.some((u) => u.id === this.selectedUpgrade)) {
      this.selectedUpgrade = pair[0].id;
    }
    for (const up of pair) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `upgrade-card${this.selectedUpgrade === up.id ? " selected" : ""}`;
      btn.setAttribute("aria-label", getUpgradeName(up.id));
      btn.setAttribute("aria-pressed", String(this.selectedUpgrade === up.id));
      const iconSvg = SVG_ICONS[up.icon] ?? SVG_ICONS.soap;
      btn.innerHTML = `
        ${iconSvg}
        <div>
          <div class="upgrade-title">${getUpgradeName(up.id)}</div>
          <div class="upgrade-desc">${getUpgradeDesc(up.id)}</div>
        </div>
      `;
      btn.addEventListener("click", () => {
        this.selectedUpgrade = up.id;
        const keepFocus = document.activeElement === btn;
        this.renderTitleCards();
        if (keepFocus) this.upgradeRow.querySelector(".selected")?.focus({ preventScroll: true });
      });
      this.upgradeRow.appendChild(btn);
    }
  }
  showToast(text, icon) {
    const iconHtml = icon && SVG_ICONS[icon] ? SVG_ICONS[icon] : "";
    this.toastEl.innerHTML = "";
    if (iconHtml) {
      this.toastEl.insertAdjacentHTML("beforeend", iconHtml);
    }
    const span = document.createElement("span");
    span.textContent = text;
    this.toastEl.appendChild(span);
    this.toastEl.classList.add("visible");
    if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      this.toastEl.classList.remove("visible");
    }, 2400);
  }
  renderOrderQueue(orders, items) {
    this.queueEl.innerHTML = "";
    const activeOrders = orders.filter((o) => !o.leaving);
    activeOrders.sort((a, b) => {
      const ia = items.find((it) => it.id === a.itemId);
      const ib = items.find((it) => it.id === b.itemId);
      const aExp = ia && ia.expressMax > 0 && ia.expressTimer > 0 ? 1 : 0;
      const bExp = ib && ib.expressMax > 0 && ib.expressTimer > 0 ? 1 : 0;
      if (aExp !== bExp) return bExp - aExp;
      return a.id - b.id;
    });
    for (const o of activeOrders) {
      const item = items.find((it) => it.id === o.itemId);
      const isExpressActive = Boolean(item && item.expressMax > 0 && item.expressTimer > 0);
      const chip = document.createElement("div");
      chip.className = `order-chip${isExpressActive ? " express-priority" : ""}`;
      const steps = [];
      if (o.needsSort) {
        const done = Boolean(item?.sorted);
        steps.push({ icon: SVG_ICONS.sort_basket, done, active: !done });
      }
      if (o.needsBrush) {
        const done = Boolean(item?.brushed);
        steps.push({ icon: SVG_ICONS.brush, done, active: !done });
      }
      const washed = item ? item.stage !== "dirty" && item.stage !== "runaway" : false;
      const washActive = Boolean(
        item && (item.stage === "dirty" || item.stage === "washing") && (!o.needsSort || item.sorted) && (!o.needsBrush || item.brushed)
      );
      steps.push({
        icon: o.requiredMode === "delicate" ? SVG_ICONS.delicate : SVG_ICONS.washer,
        done: washed && item?.stage !== "washing",
        active: washActive
      });
      const dried = item ? item.stage === "dry" || item.stage === "folding" || item.stage === "folded" : false;
      steps.push({
        icon: o.needsAirDry ? SVG_ICONS.air_rack : SVG_ICONS.dryer,
        done: dried,
        active: Boolean(item && (item.stage === "wet" || item.stage === "drying"))
      });
      const folded = item?.stage === "folded";
      steps.push({
        icon: SVG_ICONS.stitch,
        done: folded,
        active: Boolean(item && (item.stage === "dry" || item.stage === "folding"))
      });
      const stepsHtml = steps.map(
        (st) => `<span class="recipe-step${st.done ? " done" : ""}${st.active ? " active" : ""}">${st.icon}</span>`
      ).join("");
      const trolleyBadge = o.trolleyOnly ? `<span class="trolley-mini">${SVG_ICONS.trolley}</span>` : "";
      const expBadge = isExpressActive ? `<span class="express-pill${o.vip ? " vip-pill" : ""}" title="${o.vip ? laundryWords().vip : ""}">${SVG_ICONS.express}${o.vip ? "VIP " : ""}${Math.ceil(item.expressTimer)}</span>` : "";
      const patPct = Math.max(0, Math.min(100, Math.round(o.patience / o.maxPatience * 100)));
      const patCls = patPct < 30 ? " urgent" : patPct < 60 ? " warn" : "";
      chip.innerHTML = `
        ${MONSTER_SVGS[o.monsterVariant]}
        ${SVG_ICONS[ITEM_META[o.kind].iconKey]}
        ${trolleyBadge}
        <span class="recipe-row">${stepsHtml}</span>
        ${expBadge}
        <span class="color-dot ${o.color}" title="${getColorName(o.color)}"></span>
        <span class="patience-track"><span class="patience-fill${patCls}" style="width:${patPct}%"></span></span>
      `;
      this.queueEl.appendChild(chip);
    }
  }
  updateHud(snap, orders, items, tutorialText, contextHint) {
    this.lastSnap = snap;
    this.lastOrders = orders;
    this.lastItems = items;
    this.scoreEl.textContent = String(snap.score);
    this.goalEl.textContent = `${snap.completedCount}/${snap.goalOrders}`;
    if (snap.combo > 1) {
      this.comboBadge.classList.remove("hidden");
      this.comboEl.textContent = `x${snap.combo}`;
    } else {
      this.comboBadge.classList.add("hidden");
    }
    if (SHIFTS[snap.shiftId].durationSec === 0) {
      this.timerEl.textContent = t("endlessLabel");
    } else if (snap.graceOvertime) {
      this.timerEl.textContent = t("lastCall");
    } else {
      const sec = Math.max(0, Math.ceil(snap.timeRemaining));
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      this.timerEl.textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    }
    if (tutorialText) {
      this.tutEl.style.display = "block";
      this.tutEl.textContent = tutorialText;
    } else {
      this.tutEl.style.display = "none";
    }
    const hintSig = contextHint ? `${contextHint.icon ?? ""}|${contextHint.text}|${contextHint.alert ? 1 : 0}` : "";
    if (hintSig !== this.lastHintSig) {
      this.lastHintSig = hintSig;
      if (contextHint) {
        this.hintEl.style.display = "inline-flex";
        this.hintEl.classList.toggle("alert-hint", Boolean(contextHint.alert));
        this.hintEl.innerHTML = "";
        const iconSvg = contextHint.icon ? SVG_ICONS[contextHint.icon] : "";
        if (iconSvg) this.hintEl.insertAdjacentHTML("beforeend", iconSvg);
        const span = document.createElement("span");
        span.textContent = contextHint.text;
        this.hintEl.appendChild(span);
      } else {
        this.hintEl.style.display = "none";
      }
    }
    const sig = orders.map((o) => {
      const it = items.find((x) => x.id === o.itemId);
      const exp = it && it.expressMax > 0 ? Math.ceil(it.expressTimer) : 0;
      const patBucket = Math.round(o.patience / 5);
      return `${o.id}:${o.color}:${o.kind}:${it?.stage ?? ""}:${it?.sorted ? 1 : 0}:${it?.brushed ? 1 : 0}:${exp}:${patBucket}:${o.leaving ? 1 : 0}`;
    }).join("|");
    if (sig !== this.lastOrdersSig) {
      this.lastOrdersSig = sig;
      this.renderOrderQueue(orders, items);
    }
  }
  updateWorldMarkers(world, layout, machines, items, spills, lintSprites, ctx) {
    if (!ctx.active) {
      this.markersEl.innerHTML = "";
      return;
    }
    const tags = [];
    for (const m of machines) {
      const p = world.projectToScreen(m.x, m.kind === "air_rack" ? 1.9 : 2.05, m.z);
      if (!p.visible) continue;
      const inReach = ctx.nearestMachineId === m.id;
      const tutNeeded = ctx.tutorialMachineId === m.id;
      let cls = "world-tag";
      let body = "";
      if (m.mismatchGrace > 0) {
        cls += " alert";
        body = `${SVG_ICONS.delicate}<span>${t("tagSwitchCold")}</span>`;
      } else if (m.done) {
        cls += " done";
        body = m.kind === "washer" ? `${SVG_ICONS.drop}<span>${t("tagTakeOut")}</span>` : m.kind === "air_rack" ? `${SVG_ICONS.air_rack}<span>${t("tagTakeOut")}</span>` : `${SVG_ICONS.sun}<span>${t("tagTakeOut")}</span>`;
      } else if (m.running) {
        const pct = Math.min(100, Math.round(m.progress / m.duration * 100));
        const icon = m.kind === "washer" ? m.mode === "delicate" ? SVG_ICONS.delicate : SVG_ICONS.soap : m.kind === "air_rack" ? SVG_ICONS.air_rack : SVG_ICONS.dryer;
        if (m.kind !== "air_rack" && m.duration - m.progress <= 2) cls += " near-finish";
        body = `${icon}<span class="mini-bar"><span class="mini-bar-fill" style="width:${pct}%"></span></span>`;
      } else if (inReach || tutNeeded) {
        body = m.kind === "washer" ? `${m.mode === "delicate" ? SVG_ICONS.delicate : SVG_ICONS.washer}<span>${m.mode === "delicate" ? t("station_washer_delicate") : t("station_washer")}</span>` : m.kind === "air_rack" ? `${SVG_ICONS.air_rack}<span>${t("station_air_rack")}</span>` : `${SVG_ICONS.dryer}<span>${t("station_dryer")}</span>`;
      } else {
        continue;
      }
      tags.push(`<div class="${cls}" style="left:${p.x.toFixed(0)}px;top:${p.y.toFixed(0)}px">${body}</div>`);
    }
    const cloak = layout.sortBasket && items.find((it) => it.holder === "player" && it.stage === "dirty" && it.needsSort);
    const sortTarget = cloak && !cloak.sorted;
    for (const it of items) {
      if (it.holder === "washer" || it.holder === "dryer") continue;
      // Merge the two overlapping labels at the basket, keeping the order colour.
      if (sortTarget && ctx.nearSortBasket && it === cloak) continue;
      const p = world.projectToScreen(it.x, it.y + 0.88, it.z);
      if (!p.visible) continue;
      const steps = [];
      function badge(key, label) {
        const title = t(label);
        steps.push(`<span class="item-step" aria-label="${title}" title="${title}">${SVG_ICONS[key]}</span>`);
      }
      const dry = () => badge(it.needsAirDry ? "air_rack" : "dryer", it.needsAirDry ? "tagAirDry" : "station_dryer");
      if (it.stage === "runaway") {
        badge("sock", "tagCatch");
      } else if (it.stage === "dirty") {
        if (it.needsSort && !it.sorted) badge("sort_basket", "tagSort");
        if (it.needsBrush && !it.brushed) badge("brush", "tagBrush");
        if (it.trolleyOnly && it.holder !== "trolley") badge("trolley", "tagTrolleyOnly");
        badge(it.requiredMode === "delicate" ? "delicate" : "washer", it.requiredMode === "delicate" ? "station_washer_delicate" : "station_washer");
        dry();
      } else if (it.stage === "wet") {
        dry();
        badge("stitch", "station_table");
      } else if (it.stage === "dry") {
        badge("stitch", "station_table");
        badge("ribbon", "tagTakeOut");
      } else if (it.stage === "folded") {
        badge("ribbon", "tagTakeOut");
      }
      const cls = it.stage === "runaway" ? "world-tag alert" : "world-tag";
      tags.push(
        `<div class="${cls}" style="left:${p.x.toFixed(0)}px;top:${p.y.toFixed(0)}px">
          <span class="color-dot ${it.color}" style="width:11px;height:11px;"></span>
          ${steps.slice(0, 3).join("")}
        </div>`
      );
    }
    for (const l of lintSprites) {
      const p = world.projectToScreen(l.x, 1.25, l.z);
      if (!p.visible) continue;
      tags.push(
        `<div class="world-tag alert" style="left:${p.x.toFixed(0)}px;top:${p.y.toFixed(0)}px">${SVG_ICONS.lint_sprite}<span>${t("tagSweep")}</span></div>`
      );
    }
    for (const s of spills) {
      if (ctx.nearestSpillId !== s.id) continue;
      const p = world.projectToScreen(s.x, 0.55, s.z);
      if (!p.visible) continue;
      tags.push(
        `<div class="world-tag alert" style="left:${p.x.toFixed(0)}px;top:${p.y.toFixed(0)}px">${SVG_ICONS.spill}<span>${t("tagSweep")}</span></div>`
      );
    }
    for (const r of layout.racks) {
      const showRackLabel = ctx.nearestRackColor === r.color || ctx.tutorialRackColor === r.color;
      if (!showRackLabel) continue;
      const p = world.projectToScreen(r.x, 1.85, r.z);
      if (!p.visible) continue;
      tags.push(
        `<div class="world-tag" style="left:${p.x.toFixed(0)}px;top:${p.y.toFixed(0)}px">
          <span class="color-dot ${r.color}" style="width:11px;height:11px;"></span>
          <span>${getColorName(r.color)}</span>
        </div>`
      );
    }
    if (ctx.nearTable || ctx.tutorialNeedTable) {
      const tp = world.projectToScreen(layout.table.x, 1.55, layout.table.z);
      if (tp.visible) {
        tags.push(
          `<div class="world-tag" style="left:${tp.x.toFixed(0)}px;top:${tp.y.toFixed(0)}px">${SVG_ICONS.stitch}<span>${t("station_table")}</span></div>`
        );
      }
    }
    if (layout.sortBasket && (sortTarget || (ctx.nearSortBasket && !cloak))) {
      const sp = world.projectToScreen(layout.sortBasket.x, 1.45, layout.sortBasket.z);
      if (sp.visible) {
        const dot = sortTarget && ctx.nearSortBasket ? `<span class="color-dot ${cloak.color}"></span>` : "";
        const label = t(ctx.nearSortBasket ? "station_sort" : "tagSort");
        tags.push(
          `<div class="world-tag${sortTarget ? " sort-target" : ""}" style="left:${sp.x.toFixed(0)}px;top:${sp.y.toFixed(0)}px">${dot}${SVG_ICONS.sort_basket}<span>${label}</span></div>`
        );
      }
    }
    if (layout.brushStation && ctx.nearBrushStation) {
      const bp = world.projectToScreen(layout.brushStation.x, 1.45, layout.brushStation.z);
      if (bp.visible) {
        tags.push(
          `<div class="world-tag" style="left:${bp.x.toFixed(0)}px;top:${bp.y.toFixed(0)}px">${SVG_ICONS.brush}<span>${t("station_brush")}</span></div>`
        );
      }
    }
    this.markersEl.innerHTML = tags.join("");
  }
};

// src/main.ts
async function boot() {
  const canvas = document.getElementById("game-canvas");
  const world = new DioramaWorld(canvas);
  const audio = new SoundManager();
  const [saveData] = await Promise.all([loadSaveData(), world.loadAssets()]);
  let save = saveData;
  save.lang = initLang(save.lang);
  save.pacingMode = normalizePace(save.pacingMode);
  audio.init(save.muted);
  const unlockHandler = () => audio.unlockFromGesture();
  window.addEventListener("pointerdown", unlockHandler, { once: true });
  window.addEventListener("keydown", unlockHandler, { once: true });
  let hud;
  let game;
  hud = new HudController(save, {
    onStartShift(shiftId, upgrade, seed, pacingMode) {
      audio.unlockFromGesture();
      audio.play("ui");
      save.lastSeed = seed;
      save.pacingMode = pacingMode;
      void persistSaveData(save);
      game.startShift(shiftId, upgrade, seed, pacingMode);
      setTouchControlsActive(true);
    },
    onSelectShiftPreview(shiftId) {
      game?.previewShiftOnTitle(shiftId);
    },
    onToggleMute() {
      const next = !audio.isMuted();
      audio.setMuted(next);
      save.muted = next;
      void persistSaveData(save);
      return next;
    },
    onTogglePacingMode() {
      const next = laundryPaceOrder[(laundryPaceOrder.indexOf(normalizePace(save.pacingMode)) + 1) % 3];
      save.pacingMode = next;
      audio.play("toggle");
      void persistSaveData(save);
      game?.setPacingMode(next);
      return next;
    },
    onPauseChange(paused) {
      if (game && game.screen === "playing") {
        game.paused = paused;
      }
    },
    onRecoverItems() {
      game.recoverItems();
    },
    onRestartShift() {
      audio.play("ui");
      game.startShift(game.shiftId, game.activeUpgrade, game.seed, game.pacingMode);
      setTouchControlsActive(true);
    },
    onReturnTitle() {
      audio.play("ui");
      game.returnToTitle();
      setTouchControlsActive(false);
    },
    onLangChanged(lang) {
      save.lang = lang;
      void persistSaveData(save);
      refreshTouchControlLabels();
      game?.refreshLocalization();
    }
  });
  game = new MonsterWashGame(world, audio, {
    onHudUpdate(snap, orders, items, tutorialText, contextHint) {
      hud.updateHud(snap, orders, items, tutorialText, contextHint);
    },
    onToast(text, icon) {
      hud.showToast(text, icon);
    },
    onShiftComplete(result) {
      setTouchControlsActive(false);
      const wasUnlocked = save.endlessUnlocked;
      const { rank, medal } = computeRankAndMedal(result.score, SHIFTS[result.shiftId].rankTargets);
      save = updateRecord(save, result.shiftId, result.score, rank, medal);
      void persistSaveData(save);
      hud.updateSave(save);
      hud.showResults({
        ...result,
        newlyUnlockedEndless: !wasUnlocked && save.endlessUnlocked
      });
    }
  });
  game.setPacingMode(save.pacingMode);
  registerAutoSave(() => save);
  window.game = {
    get state() {
      return game.getSnapshot();
    },
    sim(seconds) {
      const steps = Math.max(1, Math.round(seconds * 60));
      for (let i = 0; i < steps; i++) {
        game.step(1 / 60);
      }
      world.render();
    },
    pause() {
      game.paused = true;
    },
    resume() {
      game.paused = false;
    },
    startShift(shiftId) {
      const s = shiftId ?? hud.selectedShift;
      hud.selectedShift = s;
      document.getElementById("title-overlay")?.classList.add("hidden");
      document.getElementById("results-overlay")?.classList.add("hidden");
      document.getElementById("options-drawer")?.classList.remove("open");
      document.getElementById("hud-top")?.classList.remove("hidden");
      game.startShift(s, hud.selectedUpgrade, game.seed, hud.pacingMode);
      setTouchControlsActive(true);
    },
    recoverItems() {
      game.recoverItems();
    },
    setLang(lang) {
      setLang(lang);
    },
    getLang() {
      return getLang();
    },
    setPacingMode(mode) {
      save.pacingMode = mode;
      hud.syncPacingLabels(mode);
      game.setPacingMode(mode);
    },
    getPacingMode() {
      return game.pacingMode;
    },
    movePlayerTo(x, z) {
      game.movePlayerTo(x, z);
    },
    performPickDrop() {
      game.handlePickDrop();
    },
    performAction() {
      game.handleAction();
    },
    getDebugState() {
      return game.getDebugState();
    }
  };
  const onResize = () => world.resize();
  window.addEventListener("resize", onResize);
  world.resize();
  const timer = new THREE2.Timer();
  const loop = (now) => {
    timer.update(now);
    const dt = timer.getDelta();
    game.step(dt);
    hud.updateWorldMarkers(
      world,
      game.layout,
      game.machines,
      game.items,
      game.spills,
      game.lintSprites,
      game.getMarkerContext()
    );
    world.render();
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
void boot();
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

