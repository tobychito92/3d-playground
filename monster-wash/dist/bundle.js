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
    helpSort: "\u6389\u8272\u6597\u7BF7 \u2192 \u5148\u653E\u5206\u985E\u7C43(E)\u518D\u6D17\uFF0C\u514D\u67D3\u6F2C",
    helpBrush: "\u6CE5\u6FD8\u9577\u9774 \u2192 \u5148\u5230\u5237\u6CE5\u53F0(E/F)\u5237\u4E7E\u6DE8",
    helpCold: "\u51B7\u6C34\u570D\u5DFE \u2192 \u6D17\u8863\u6A5F\u6309 F \u5207\u51B7\u6C34\u67D4\u6D17",
    helpSpill: "\u984F\u6599/\u6CE5\u5DF4/\u6CE1\u6CE1\u6EA2\u6C34 & \u68C9\u7D6E\u7CBE\u9748 \u2192 \u6309 F \u6E05\u9664",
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
    // Modes & Stations
    mode_standard: "\u6A19\u6E96\u6D17",
    mode_delicate: "\u51B7\u6C34\u67D4\u6D17",
    station_washer: "\u6D17\u8863\u6A5F",
    station_washer_delicate: "\u51B7\u6C34\u67D4\u6D17\u6A5F",
    station_dryer: "\u70D8\u8863\u6A5F",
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
    hintPutTable: "E \u653E\u4E0A\u647A\u8863\u53F0",
    hintFold: "F \u647A\u8863",
    hintFolding: "\u647A\u8863\u4E2D\u2026",
    hintTakeFolded: "E \u62FF\u8D77\u4EA4\u4EF6",
    hintSortCloak: "E \u5206\u985E\u9632\u6389\u8272",
    hintBrushBoots: "E / F \u5237\u53BB\u6CE5\u5DF4",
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
    tagBrush: "\u5148\u5237\u6CE5",
    // Forgiving missing-step feedback
    missSort: "\u7F3A\u6B65\u9A5F\uFF1A\u5148\u653E\u5206\u985E\u7C43\u9632\u6389\u8272\uFF01",
    missBrush: "\u7F3A\u6B65\u9A5F\uFF1A\u5148\u5230\u5237\u6CE5\u53F0\u5237\u6CE5\uFF01",
    missWash: "\u7F3A\u6B65\u9A5F\uFF1A\u9084\u6C92\u6D17\u8863\uFF01\u5148\u653E\u6D17\u8863\u6A5F",
    missDry: "\u7F3A\u6B65\u9A5F\uFF1A\u9084\u6C92\u70D8\u4E7E\uFF01\u5148\u653E\u70D8\u8863\u6A5F",
    missFold: "\u7F3A\u6B65\u9A5F\uFF1A\u9084\u6C92\u647A\u597D\uFF01\u5148\u653E\u647A\u8863\u53F0\u6309 F",
    missWrongRack: "\u9700\u653E\u5230 {rack} \u5594\uFF01",
    // Toasts
    toastDelicateIntro: "\u51B7\u6C34\u67D4\u6D17\u8863\u7269\uFF01\u653E\u5165\u5F8C\u6309 F \u5207\u67D4\u6D17",
    toastDelicateAlert: "\u9700\u51B7\u6C34\u67D4\u6D17\uFF01\u5FEB\u6309 F \u5207\u63DB",
    toastDelicateSwitched: "\u5DF2\u5207\u51B7\u6C34\u67D4\u6D17\u4E26\u958B\u59CB\u6D17\u8863\uFF01",
    toastShrunk: "\u6C92\u5207\u67D4\u6D17\u7A0D\u5FAE\u7E2E\u6C34\u4E86",
    toastSorted: "\u6597\u7BF7\u5DF2\u5206\u985E\u5B8C\u6210\uFF01\u53EF\u5B89\u5FC3\u6D17\u8863",
    toastColorBleed: "\u6C92\u5148\u5206\u985E\uFF01\u6597\u7BF7\u6389\u8272\u67D3\u9AD2\u5730\u677F\u4E86",
    toastBrushed: "\u9577\u9774\u6CE5\u5DF4\u5237\u4E7E\u6DE8\u4E86\uFF01",
    toastMudSplash: "\u6C92\u5237\u6CE5\u5DF4\u5C31\u6D17\uFF0C\u6CE5\u6C34\u6FFA\u51FA\u53BB\u4E86\uFF01",
    toastFoamOverflow: "\u73A9\u5076\u8D77\u5927\u6CE1\u6CE1\u4E86\uFF01\u6309 F \u6E05\u7406\u5730\u9762",
    toastCleanSpill: "\u5730\u9762\u62D6\u4E7E\u6DE8\u4E86\uFF01+15",
    toastLintSpawn: "\u68C9\u7D6E\u7CBE\u9748\u64CB\u8DEF\u4E86\uFF01\u9760\u8FD1\u6309 F \u9A45\u8D95",
    toastLintCleared: "\u9A45\u8D95\u68C9\u7D6E\u7CBE\u9748\uFF01+25",
    toastTableFull: "\u647A\u8863\u53F0\u5DF2\u6EFF\uFF01\u5148\u6309 F \u647A\u8863",
    toastWasherOnlyDirty: "\u6D17\u8863\u6A5F\u53EA\u80FD\u653E\u5F85\u6D17\u8863\u7269\uFF01",
    toastDryerOnlyWet: "\u70D8\u8863\u6A5F\u53EA\u80FD\u653E\u6FD5\u8863\u7269\uFF01",
    toastMachineBusy: "\u9019\u53F0\u6A5F\u5668\u6B63\u5728\u904B\u4F5C\u4E2D\uFF01",
    toastTrolleyFull: "\u63A8\u8ECA\u5DF2\u6EFF\uFF01",
    toastTrolleyRelease: "\u6309 F \u53EF\u653E\u958B\u63A8\u8ECA\u628A\u624B",
    toastTrolleyAttached: "\u63A8\u8ECA\u5DF2\u9023\u7D50\uFF01\u53EF\u642C\u904B\u539A\u91CD\u8863\u7269",
    toastCaughtSock: "\u6293\u5230\u8ABF\u76AE\u602A\u7378\u896A\u4E86\uFF01",
    toastSockEscape: "\u602A\u7378\u896A\u9003\u8DD1\u5566\uFF01\u5FEB\u6309 F \u6293\u56DE",
    toastOrderDone: "\u8A02\u55AE\u5B8C\u6210\uFF01+{pts} \u5206",
    toastExpressBonus: "\u5FEB\u6D17\u9054\u6A19\uFF01+{pts} \u5206",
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
    helpSort: "Dye Cloak \u2192 Sort Basket (E) before wash",
    helpBrush: "Muddy Boots \u2192 Brush Bench (E/F) first",
    helpCold: "Cold Scarf \u2192 Press F on washer for Cold",
    helpSpill: "Spills & Lint Sprite \u2192 Press F to clear",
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
    mode_standard: "Standard",
    mode_delicate: "Cold/Soft",
    station_washer: "Washer",
    station_washer_delicate: "Cold Washer",
    station_dryer: "Dryer",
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
    hintPutTable: "E Place on Table",
    hintFold: "F Fold",
    hintFolding: "Folding\u2026",
    hintTakeFolded: "E Pick to Deliver",
    hintSortCloak: "E Sort Cloak",
    hintBrushBoots: "E / F Brush Mud",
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
    missSort: "Missing step: Sort in Basket first!",
    missBrush: "Missing step: Brush mud first!",
    missWash: "Missing step: Wash it first!",
    missDry: "Missing step: Dry it first!",
    missFold: "Missing step: Fold on Table (F)!",
    missWrongRack: "Needs {rack}!",
    toastDelicateIntro: "Cold/Soft item! Press F on washer",
    toastDelicateAlert: "Needs Cold/Soft! Press F now",
    toastDelicateSwitched: "Switched to Cold/Soft wash!",
    toastShrunk: "Shrank a bit without Cold/Soft!",
    toastSorted: "Cloak sorted! Safe to wash",
    toastColorBleed: "Unsorted dye bled onto the floor!",
    toastBrushed: "Boots brushed squeaky clean!",
    toastMudSplash: "Unbrushed boots splashed mud!",
    toastFoamOverflow: "Plush foamed over! Press F to mop",
    toastCleanSpill: "Spill cleaned! +15",
    toastLintSpawn: "Lint Sprite blocks lane! Press F",
    toastLintCleared: "Lint Sprite swept! +25",
    toastTableFull: "Fold Table full! Press F to fold",
    toastWasherOnlyDirty: "Washers only take dirty laundry!",
    toastDryerOnlyWet: "Dryers only take wet laundry!",
    toastMachineBusy: "Machine is busy!",
    toastTrolleyFull: "Cart is full!",
    toastTrolleyRelease: "Press F to release cart",
    toastTrolleyAttached: "Cart attached! Great for heavy items",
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
  quilt: { iconKey: "quilt", labelKey: "item_quilt", basePts: 145 },
  boots: { iconKey: "boots", labelKey: "item_boots", basePts: 135 },
  scarf: { iconKey: "scarf", labelKey: "item_scarf", basePts: 125 },
  plush: { iconKey: "plush", labelKey: "item_plush", basePts: 130 },
  uniform: { iconKey: "uniform", labelKey: "item_uniform", basePts: 140 }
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
var SHIFTS = {
  regular: {
    id: "regular",
    icon: "shift_regular",
    durationSec: 240,
    spawnIntervalSec: 11.5,
    maxQueue: 3,
    itemWeights: { shirt: 0.4, sock: 0.32, raincoat: 0.28 },
    monsterPool: ["a", "b", "c"],
    delicateChance: 0.3,
    runawayChance: 0.28,
    lintSpriteIntervalSec: 0,
    hasSortBasket: false,
    hasBrushStation: false,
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
    durationSec: 270,
    spawnIntervalSec: 9,
    maxQueue: 3,
    itemWeights: { raincoat: 0.52, quilt: 0.16, sock: 0.18, shirt: 0.14 },
    monsterPool: ["a", "b", "c", "ogre"],
    delicateChance: 0.3,
    runawayChance: 0.25,
    lintSpriteIntervalSec: 0,
    hasSortBasket: false,
    hasBrushStation: false,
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
    durationSec: 300,
    spawnIntervalSec: 8.6,
    maxQueue: 3,
    itemWeights: { sock: 0.42, shirt: 0.33, raincoat: 0.25 },
    monsterPool: ["a", "b", "c", "chameleon"],
    delicateChance: 0.56,
    runawayChance: 0.58,
    lintSpriteIntervalSec: 36,
    hasSortBasket: false,
    hasBrushStation: false,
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
    durationSec: 240,
    spawnIntervalSec: 9.5,
    maxQueue: 3,
    itemWeights: { cloak: 0.46, scarf: 0.22, shirt: 0.2, plush: 0.12 },
    monsterPool: ["chameleon", "a", "b"],
    delicateChance: 0.35,
    runawayChance: 0.15,
    lintSpriteIntervalSec: 40,
    hasSortBasket: true,
    hasBrushStation: false,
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
    durationSec: 240,
    spawnIntervalSec: 9.2,
    maxQueue: 3,
    itemWeights: { boots: 0.44, quilt: 0.28, raincoat: 0.18, sock: 0.1 },
    monsterPool: ["ogre", "a", "c"],
    delicateChance: 0.18,
    runawayChance: 0.2,
    lintSpriteIntervalSec: 30,
    hasSortBasket: false,
    hasBrushStation: true,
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
    durationSec: 240,
    spawnIntervalSec: 9,
    maxQueue: 3,
    itemWeights: { scarf: 0.42, plush: 0.34, quilt: 0.14, shirt: 0.1 },
    monsterPool: ["yeti", "b", "c"],
    delicateChance: 0.65,
    runawayChance: 0.12,
    lintSpriteIntervalSec: 34,
    hasSortBasket: false,
    hasBrushStation: false,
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
    durationSec: 240,
    spawnIntervalSec: 8.2,
    maxQueue: 3,
    itemWeights: { uniform: 0.42, cloak: 0.18, boots: 0.16, plush: 0.12, sock: 0.12 },
    monsterPool: ["chameleon", "ogre", "yeti", "a"],
    delicateChance: 0.35,
    runawayChance: 0.42,
    lintSpriteIntervalSec: 26,
    hasSortBasket: true,
    hasBrushStation: true,
    goalOrders: 7,
    skyHex: "#c6cef0",
    floorTintHex: "#edf0ff",
    wallTintHex: "#e4e8fa",
    ambientIntensity: 1.38,
    sunHex: "#ffefc8",
    accentLightHex: "#ffd880",
    rankTargets: { S: 820, A: 560, B: 340 }
  },
  endless: {
    id: "endless",
    icon: "shift_endless",
    durationSec: 0,
    spawnIntervalSec: 9,
    maxQueue: 3,
    itemWeights: {
      shirt: 0.13,
      sock: 0.13,
      raincoat: 0.11,
      cloak: 0.13,
      quilt: 0.1,
      boots: 0.11,
      scarf: 0.1,
      plush: 0.1,
      uniform: 0.09
    },
    monsterPool: ["a", "b", "c", "chameleon", "ogre", "yeti"],
    delicateChance: 0.4,
    runawayChance: 0.38,
    lintSpriteIntervalSec: 32,
    hasSortBasket: true,
    hasBrushStation: true,
    goalOrders: 10,
    skyHex: "#fbe8d8",
    floorTintHex: "#ffffff",
    wallTintHex: "#ffffff",
    ambientIntensity: 1.5,
    sunHex: "#fff3e2",
    accentLightHex: "#ffdcb8",
    rankTargets: { S: 1e3, A: 650, B: 350 }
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
  lang: "zh-TW"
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
  return {
    schemaVersion: 1,
    records: obj.records && typeof obj.records === "object" ? obj.records : {},
    endlessUnlocked: Boolean(obj.endlessUnlocked),
    muted: Boolean(obj.muted),
    lastSeed: typeof obj.lastSeed === "string" && obj.lastSeed ? obj.lastSeed : "WASH26",
    lang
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
        } else if (applyFabric && fabricTex && fabricNorm && !lower.includes("eye") && !lower.includes("pupil") && !lower.includes("clasp") && !lower.includes("badge") && !lower.includes("btn") && !lower.includes("mud")) {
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
      const beacon = new THREE.Mesh(
        new THREE.SphereGeometry(0.14, 12, 10),
        new THREE.MeshStandardMaterial({
          color: kind === "washer" ? 8315075 : 16769154,
          emissive: kind === "washer" ? 4044952 : 15774761,
          emissiveIntensity: 0.45
        })
      );
      beacon.position.set(pos.x + fwdX * 0.32, 1.8, pos.z + fwdZ * 0.32);
      this.layoutGroup.add(beacon);
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.64, 0.78, 28),
        new THREE.MeshBasicMaterial({
          color: kind === "washer" ? 8315075 : 16769154,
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
    } else if (shiftId === "frost_dojo") {
      this.dirLight.intensity = 2.25;
      this.accentLight.intensity = 18;
      this.windowGlowMat.color.set(12120319);
      this.windowGlowMat.emissive.set(8313087);
      this.windowGlowMat.emissiveIntensity = 0.72;
    } else if (shiftId === "dye_workshop") {
      this.dirLight.intensity = 2.3;
      this.accentLight.intensity = 18;
      this.windowGlowMat.color.set(16766700);
      this.windowGlowMat.emissive.set(16752342);
      this.windowGlowMat.emissiveIntensity = 0.62;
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
    const showWeather = shiftId === "rainy" || shiftId === "midnight" || shiftId === "frost_dojo" || shiftId === "midnight_express";
    for (const d of this.weatherDrops) {
      d.visible = showWeather;
      const mat = d.material;
      if (shiftId === "rainy") {
        mat.color.set(10216191);
        d.scale.set(0.7, 2.2, 0.7);
      } else if (shiftId === "frost_dojo") {
        mat.color.set(16777215);
        d.scale.set(1.1, 1.1, 1.1);
      } else if (shiftId === "midnight" || shiftId === "midnight_express") {
        mat.color.set(16770984);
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
      if (m.running) {
        const wob = Math.sin(time * 32 + idx) * 0.022;
        vis.group.position.set(vis.baseX + wob, Math.abs(wob) * 0.5, vis.baseZ);
        vis.foamRing.visible = m.kind === "washer";
        if (vis.foamRing.visible) {
          vis.foamRing.rotation.z = time * 3.5;
          const sc = 0.92 + Math.sin(time * 10 + idx) * 0.1;
          vis.foamRing.scale.setScalar(sc);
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
      } else if (m.done) {
        bMat.color.set(8315075);
        bMat.emissive.set(4044952);
        rMat.color.set(5171384);
      } else if (m.running) {
        bMat.color.set(m.kind === "washer" && m.mode === "delicate" ? 10283263 : 16769154);
        bMat.emissive.set(m.kind === "washer" && m.mode === "delicate" ? 6080240 : 15774761);
        if (Math.random() < dt * 8) {
          this.spawnParticles(
            m.x + (Math.random() - 0.5) * 0.45,
            m.kind === "washer" ? 0.85 : 1.55,
            m.z + (m.kind === "washer" ? 0.55 : 0),
            m.kind === "washer" ? m.mode === "delicate" ? 13169919 : 16777215 : 16774614,
            1,
            0.4,
            1.4
          );
        }
      } else {
        const col = m.kind === "washer" ? m.mode === "delicate" ? 10283263 : 8315075 : 16769154;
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
      const hiddenInMachine = (item.holder === "washer" || item.holder === "dryer") && (item.stage === "washing" || item.stage === "drying");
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
    if (this.activeShift === "rainy" || this.activeShift === "midnight" || this.activeShift === "frost_dojo" || this.activeShift === "midnight_express") {
      for (const d of this.weatherDrops) {
        if (this.activeShift === "rainy") {
          d.position.y -= dt * 8.5;
          if (d.position.y < 0.1) d.position.y = 5.8;
        } else if (this.activeShift === "frost_dojo") {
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
  seed = "WASH26";
  rng = createSeededRng("WASH26");
  layout = getShiftLayout("regular");
  colliders = buildLayoutColliders(this.layout);
  score = 0;
  completedCount = 0;
  perfectCount = 0;
  combo = 1;
  comboTimer = 0;
  timeRemaining = 240;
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
  startShift(shiftId, upgrade, seedInput) {
    this.shiftId = shiftId;
    this.activeUpgrade = upgrade;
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
    this.initMachines();
    this.world.rebuildShiftLayout(shiftId);
    this.world.applyShiftAtmosphere(shiftId);
    this.spawnOrder(true);
    if (shiftId !== "regular") {
      this.spawnOrder(false);
    }
    this.spawnTimer = cfg.spawnIntervalSec * 0.72;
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
  spawnOrder(isFirst) {
    const cfg = SHIFTS[this.shiftId];
    if (this.orders.length >= cfg.maxQueue) return;
    const usedSlots = new Set(this.orders.map((o) => o.slotIndex));
    const freeSlot = [0, 1, 2].find((s) => !usedSlots.has(s));
    if (freeSlot === void 0) return;
    const colors = ["mint", "pink", "yellow"];
    let kind = "shirt";
    let requiredMode = "standard";
    let color = colors[Math.floor(this.rng() * colors.length)];
    if (isFirst && this.shiftId === "regular") {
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
    } else {
      kind = this.pickWeightedItemKind(cfg.itemWeights);
      if (kind === "scarf") {
        requiredMode = "delicate";
      } else if (kind === "raincoat" || kind === "boots" || kind === "quilt") {
        requiredMode = "standard";
      } else {
        requiredMode = this.rng() < cfg.delicateChance ? "delicate" : "standard";
      }
    }
    const needsSort = kind === "cloak" && this.layout.sortBasket !== null;
    const needsBrush = kind === "boots" && this.layout.brushStation !== null;
    const foamy = kind === "plush";
    const expressMax = kind === "uniform" ? 42 : 0;
    const monsterPool = cfg.monsterPool;
    let monsterVariant = monsterPool[Math.floor(this.rng() * monsterPool.length)];
    if (isFirst && this.shiftId === "dye_workshop") monsterVariant = "chameleon";
    if (isFirst && this.shiftId === "mudroom") monsterVariant = "ogre";
    if (isFirst && this.shiftId === "frost_dojo") monsterVariant = "yeti";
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
      brushed: !needsBrush,
      foamy,
      expressTimer: expressMax,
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
      expressMax,
      slotIndex: freeSlot,
      patience: 100,
      maxPatience: 100,
      happyTimer: 0,
      leaving: false
    };
    this.items.push(item);
    this.orders.push(order);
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
    if (item.stage === "wet") return { text: t("missDry"), icon: "dryer" };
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
      this.world.spawnParticles(bs.x, 1, bs.z, 9134662, 10, 2.3, -3);
    }
    this.hud.onToast(t("toastBrushed"), "brush");
  }
  loadIntoWasher(item, machine) {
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
      this.hud.onToast(t("toastColorBleed"), "spill");
    }
    if (item.needsBrush && !item.brushed) {
      item.brushed = true;
      item.stained = true;
      this.spawnSpill("mud", machine.x, machine.z + 1.15);
      this.world.spawnParticles(machine.x, 1, machine.z + 0.6, 8214588, 12, 2.6, -3.2);
      this.audio.play("warning");
      this.hud.onToast(t("toastMudSplash"), "spill");
    }
    if (item.requiredMode === "delicate" && machine.mode !== "delicate") {
      machine.running = false;
      machine.mismatchGrace = 3.4;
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
  }
  loadIntoDryer(item, machine) {
    machine.itemId = item.id;
    item.holder = "dryer";
    item.holderIndex = machine.id;
    item.x = machine.x;
    item.y = 0.65;
    item.z = machine.z;
    const baseDur = this.activeUpgrade === "fast_dry" ? 3.9 : 5.4;
    machine.duration = item.kind === "quilt" ? baseDur * 1.32 : baseDur;
    machine.progress = 0;
    machine.done = false;
    machine.running = true;
    item.stage = "drying";
    this.audio.play("dry_start");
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
    const expressBonus = item.expressMax > 0 && item.expressTimer > 0 ? 60 : 0;
    const comboMult = 1 + (this.combo - 1) * 0.25;
    const gained = Math.round((basePts + qualityBonus + expressBonus) * comboMult);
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
    const toastMsg = expressBonus > 0 ? tf("toastExpressBonus", { pts: gained }) : `${tf("toastOrderDone", { pts: gained })}${this.combo > 1 ? ` (x${this.combo})` : ""}`;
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
          this.player.carryingId = null;
          this.loadIntoWasher(carried, machine);
          return;
        }
        if (machine.kind === "dryer" && machine.itemId === null && carried.stage === "wet") {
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
        } else if (machine.kind === "dryer" && carried.stage !== "wet") {
          this.hud.onToast(t("toastDryerOnlyWet"), "dryer");
        } else {
          this.hud.onToast(t("toastMachineBusy"), "timer");
        }
        return;
      }
      if (nearTrolley && !this.trolley.attached) {
        if (this.trolley.itemIds.length < this.trolley.maxCapacity) {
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
          const [id] = this.trolley.itemIds.splice(matchIdx, 1);
          this.reindexTrolley();
          const it = this.getItem(id);
          if (machine.kind === "washer") this.loadIntoWasher(it, machine);
          else this.loadIntoDryer(it, machine);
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
        this.takeFromMachine(machine, it, true);
        return;
      }
      const tablePick2 = this.findTablePickableItem();
      if (tablePick2 && this.trolley.itemIds.length < this.trolley.maxCapacity) {
        this.removeFromTableIfPresent(tablePick2.id);
        tablePick2.holder = "trolley";
        tablePick2.holderIndex = this.trolley.itemIds.length;
        this.trolley.itemIds.push(tablePick2.id);
        this.audio.play("pickup");
        return;
      }
      const loose2 = this.findNearestLooseItem(2.4);
      if (loose2 && loose2.stage !== "folding" && this.trolley.itemIds.length < this.trolley.maxCapacity) {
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
      this.takeFromMachine(machine, it, false);
      return;
    }
    const tablePick = this.findTablePickableItem();
    if (tablePick) {
      this.removeFromTableIfPresent(tablePick.id);
      tablePick.holder = "player";
      this.player.carryingId = tablePick.id;
      this.audio.play("pickup");
      return;
    }
    if (nearTrolley && this.trolley.itemIds.length > 0) {
      const id = this.trolley.itemIds.pop();
      this.reindexTrolley();
      const it = this.getItem(id);
      it.holder = "player";
      this.player.carryingId = it.id;
      this.audio.play("pickup");
      return;
    }
    const loose = this.findNearestLooseItem();
    if (loose && loose.stage !== "folding") {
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
        this.spawnTimer = cfg.spawnIntervalSec * accel;
        this.spawnOrder(false);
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
    if (!carried) return null;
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
      if (m && (m.kind === "washer" && m.itemId === null && carried.stage === "dirty" || m.kind === "dryer" && m.itemId === null && carried.stage === "wet")) {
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
          return { icon: "washer", text: tf("hintLoadWasher", { mode: getModeName(machine.mode) }) };
        }
        if (!machine.running && machine.itemId === null) {
          return { icon: MODE_META[machine.mode].iconKey, text: tf("hintToggleMode", { mode: getModeName(machine.mode) }) };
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
  // New mechanics icons
  sort_basket: `<svg class="svg-ico" viewBox="0 0 24 24"><rect x="3.5" y="7" width="17" height="12.5" rx="3" fill="#bfa8f5" stroke="#3c1f3a" stroke-width="2"/><path d="M12 7v12.5" stroke="#3c1f3a" stroke-width="2"/><circle cx="7.8" cy="13" r="2.1" fill="#ff9ebb" stroke="#3c1f3a" stroke-width="1.4"/><circle cx="16.2" cy="13" r="2.1" fill="#8ae6cb" stroke="#3c1f3a" stroke-width="1.4"/></svg>`,
  brush: `<svg class="svg-ico" viewBox="0 0 24 24"><rect x="4" y="6" width="16" height="6" rx="3" fill="#ff8577" stroke="#3c1f3a" stroke-width="2"/><path d="M6 12v5.5M10 12v5.5M14 12v5.5M18 12v5.5" stroke="#ffe082" stroke-width="2.4" stroke-linecap="round"/><path d="M5 17.5h14" stroke="#3c1f3a" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  spill: `<svg class="svg-ico" viewBox="0 0 24 24"><path d="M4 15c0-3 3-5 6-4.5 1.5-2.5 6-2.5 7 0 2.5 0 4 2 3 4.5-1 2.8-5 3.8-8.5 3.5C7 18.8 4 17.5 4 15z" fill="#9ce8ff" stroke="#3c1f3a" stroke-width="2"/><circle cx="9.5" cy="14" r="1.5" fill="#fff8eb"/></svg>`,
  lint_sprite: `<svg class="svg-ico" viewBox="0 0 24 24"><path d="M6 15a4 4 0 0 1 1-7.8 4.8 4.8 0 0 1 9.2-.6A4 4 0 0 1 18 15c0 2.4-2.5 4-6 4s-6-1.6-6-4z" fill="#c7bed6" stroke="#3c1f3a" stroke-width="2"/><circle cx="9.6" cy="12.2" r="1.6" fill="#fff" stroke="#3c1f3a" stroke-width="1.3"/><circle cx="14.4" cy="12.2" r="1.6" fill="#fff" stroke="#3c1f3a" stroke-width="1.3"/></svg>`,
  express: `<svg class="svg-ico" viewBox="0 0 24 24"><path d="M13.5 2.5L5.5 13h5.5l-1 8.5L18.5 11H13l.5-8.5z" fill="#ffe082" stroke="#3c1f3a" stroke-width="2" stroke-linejoin="round"/></svg>`,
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
  // Shift card illustrated emblems (8 total)
  shift_regular: `<svg class="shift-svg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#fff3c4" stroke="#3c1f3a" stroke-width="2.6"/><circle cx="24" cy="21" r="8" fill="#ffe082" stroke="#3c1f3a" stroke-width="2.4"/><path d="M24 8v3M24 31v3M11 21h3M34 21h3M14.8 11.8l2.1 2.1M31.1 28.1l2.1 2.1M33.2 11.8l-2.1 2.1M16.9 28.1l-2.1 2.1" stroke="#3c1f3a" stroke-width="2.2" stroke-linecap="round"/><path d="M13 33c0-3 2.5-5 5.5-5 1 0 2 .3 2.8.8a4.5 4.5 0 0 1 8.4 1.2c2.2.3 3.8 2 3.8 4H13v-1z" fill="#fff8eb" stroke="#3c1f3a" stroke-width="2.2" stroke-linejoin="round"/></svg>`,
  shift_rainy: `<svg class="shift-svg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#d5ecf5" stroke="#3c1f3a" stroke-width="2.6"/><path d="M12 24c0-3.4 2.7-6 6-6 .9 0 1.8.2 2.6.6a6 6 0 0 1 11.4 1.8c2.7.5 4.5 2.5 4.5 5 0 2.8-2.2 4.6-5 4.6H16.5C13.9 30 12 27.6 12 24z" fill="#fff8eb" stroke="#3c1f3a" stroke-width="2.4" stroke-linejoin="round"/><path d="M17 33.5l-1.5 4M24 33.5l-1.5 4M31 33.5l-1.5 4" stroke="#4ca8d8" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  shift_midnight: `<svg class="shift-svg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#d8cef2" stroke="#3c1f3a" stroke-width="2.6"/><path d="M27.5 13a11 11 0 1 0 7.5 17.5A9 9 0 0 1 27.5 13z" fill="#ffe082" stroke="#3c1f3a" stroke-width="2.4" stroke-linejoin="round"/><circle cx="33" cy="15" r="2.2" fill="#fff8eb" stroke="#3c1f3a" stroke-width="1.8"/><circle cx="35.5" cy="22.5" r="1.6" fill="#ff9ebb" stroke="#3c1f3a" stroke-width="1.5"/></svg>`,
  shift_dye_workshop: `<svg class="shift-svg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#f7d6f0" stroke="#3c1f3a" stroke-width="2.6"/><path d="M24 11c0 0-9 10-9 16a9 9 0 0 0 18 0c0-6-9-16-9-16z" fill="#d06cc4" stroke="#3c1f3a" stroke-width="2.4"/><circle cx="20.5" cy="26" r="2.5" fill="#ffe082"/><circle cx="27" cy="29" r="2" fill="#8ae6cb"/></svg>`,
  shift_mudroom: `<svg class="shift-svg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#dcecd0" stroke="#3c1f3a" stroke-width="2.6"/><path d="M16 13h10v14h7a4 4 0 0 1 0 8H15V13h1z" fill="#ff8577" stroke="#3c1f3a" stroke-width="2.4" stroke-linejoin="round"/><path d="M14 31h20" stroke="#8b6246" stroke-width="4" stroke-linecap="round"/></svg>`,
  shift_frost_dojo: `<svg class="shift-svg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#d6f2ff" stroke="#3c1f3a" stroke-width="2.6"/><path d="M24 10v28M10 24h28M14 14l20 20M34 14L14 34" stroke="#3c1f3a" stroke-width="2.4" stroke-linecap="round"/><circle cx="24" cy="24" r="5.5" fill="#fff8eb" stroke="#3c1f3a" stroke-width="2.2"/></svg>`,
  shift_midnight_express: `<svg class="shift-svg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#c7d2fa" stroke="#3c1f3a" stroke-width="2.6"/><path d="M26 9L14 25h9l-2 14 13-16h-9l1-14z" fill="#ffe082" stroke="#3c1f3a" stroke-width="2.4" stroke-linejoin="round"/></svg>`,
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
  applyAllTranslations() {
    this.gameTitleEl.textContent = t("gameTitle");
    this.renderGlobePill(this.titleLangBtn);
    this.renderGlobePill(this.pauseLangBtn);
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
      <div class="help-tip">${SVG_ICONS.delicate}<span>${t("helpCold")}</span></div>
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
      this.actions.onStartShift(this.selectedShift, this.selectedUpgrade, sanitizeSeed(this.seedInput.value));
    });
    this.replayBtn.addEventListener("click", () => {
      this.startBtn.dataset.gate = "started";
      this.resultsOverlay.classList.add("hidden");
      this.setDrawerOpen(false, "playing");
      this.hudTop.classList.remove("hidden");
      this.actions.onStartShift(this.selectedShift, this.selectedUpgrade, sanitizeSeed(this.seedInput.value));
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
          this.renderTitleCards();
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
        this.renderTitleCards();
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
    for (const o of orders) {
      if (o.leaving) continue;
      const item = items.find((it) => it.id === o.itemId);
      const chip = document.createElement("div");
      chip.className = "order-chip";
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
        icon: SVG_ICONS.dryer,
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
      const expBadge = item && item.expressMax > 0 && item.expressTimer > 0 ? `<span class="express-pill">${SVG_ICONS.express}${Math.ceil(item.expressTimer)}</span>` : "";
      chip.innerHTML = `
        ${MONSTER_SVGS[o.monsterVariant]}
        ${SVG_ICONS[ITEM_META[o.kind].iconKey]}
        <span class="recipe-row">${stepsHtml}</span>
        ${expBadge}
        <span class="color-dot ${o.color}" title="${getColorName(o.color)}"></span>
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
      return `${o.id}:${o.color}:${o.kind}:${it?.stage ?? ""}:${it?.sorted ? 1 : 0}:${it?.brushed ? 1 : 0}:${exp}:${o.leaving ? 1 : 0}`;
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
      const p = world.projectToScreen(m.x, 2.05, m.z);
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
        body = m.kind === "washer" ? `${SVG_ICONS.drop}<span>${t("tagTakeOut")}</span>` : `${SVG_ICONS.sun}<span>${t("tagTakeOut")}</span>`;
      } else if (m.running) {
        const pct = Math.min(100, Math.round(m.progress / m.duration * 100));
        const icon = m.kind === "washer" ? m.mode === "delicate" ? SVG_ICONS.delicate : SVG_ICONS.soap : SVG_ICONS.dryer;
        body = `${icon}<span class="mini-bar"><span class="mini-bar-fill" style="width:${pct}%"></span></span>`;
      } else if (inReach || tutNeeded) {
        body = m.kind === "washer" ? `${m.mode === "delicate" ? SVG_ICONS.delicate : SVG_ICONS.washer}<span>${m.mode === "delicate" ? t("station_washer_delicate") : t("station_washer")}</span>` : `${SVG_ICONS.dryer}<span>${t("station_dryer")}</span>`;
      } else {
        continue;
      }
      tags.push(`<div class="${cls}" style="left:${p.x.toFixed(0)}px;top:${p.y.toFixed(0)}px">${body}</div>`);
    }
    for (const it of items) {
      if (it.holder === "washer" || it.holder === "dryer") continue;
      const p = world.projectToScreen(it.x, it.y + 0.88, it.z);
      if (!p.visible) continue;
      let badge = "";
      if (it.stage === "runaway") {
        badge = `${SVG_ICONS.sock}<span>${t("tagCatch")}</span>`;
      } else if (it.stage === "dirty") {
        if (it.needsSort && !it.sorted) badge = `${SVG_ICONS.sort_basket}<span>${t("tagSort")}</span>`;
        else if (it.needsBrush && !it.brushed) badge = `${SVG_ICONS.brush}<span>${t("tagBrush")}</span>`;
        else badge = it.requiredMode === "delicate" ? SVG_ICONS.delicate : SVG_ICONS.soap;
      } else if (it.stage === "wet") {
        badge = SVG_ICONS.drop;
      } else if (it.stage === "dry") {
        badge = SVG_ICONS.stitch;
      } else if (it.stage === "folded") {
        badge = SVG_ICONS.ribbon;
      }
      const cls = it.stage === "runaway" ? "world-tag alert" : "world-tag";
      tags.push(
        `<div class="${cls}" style="left:${p.x.toFixed(0)}px;top:${p.y.toFixed(0)}px">
          <span class="color-dot ${it.color}" style="width:11px;height:11px;"></span>
          ${badge}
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
    if (layout.sortBasket && ctx.nearSortBasket) {
      const sp = world.projectToScreen(layout.sortBasket.x, 1.45, layout.sortBasket.z);
      if (sp.visible) {
        tags.push(
          `<div class="world-tag" style="left:${sp.x.toFixed(0)}px;top:${sp.y.toFixed(0)}px">${SVG_ICONS.sort_basket}<span>${t("station_sort")}</span></div>`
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
  audio.init(save.muted);
  const unlockHandler = () => audio.unlockFromGesture();
  window.addEventListener("pointerdown", unlockHandler, { once: true });
  window.addEventListener("keydown", unlockHandler, { once: true });
  let hud;
  let game;
  hud = new HudController(save, {
    onStartShift(shiftId, upgrade, seed) {
      audio.unlockFromGesture();
      audio.play("ui");
      save.lastSeed = seed;
      void persistSaveData(save);
      game.startShift(shiftId, upgrade, seed);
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
      game.startShift(game.shiftId, game.activeUpgrade, game.seed);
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
      game.startShift(s, hud.selectedUpgrade, game.seed);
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
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ob3dsZXIvZGlzdC9ob3dsZXIuanMiLCAiLi4vc3JjL21haW4udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9pMThuLnRzIiwgIi4uL3NyYy9jb25maWcudHMiLCAiLi4vc3JjL3BsYXRmb3JtLnRzIiwgIi4uL3NyYy93b3JsZC50cyIsICIuLi9zcmMvZ2FtZS50cyIsICIuLi9zcmMvaWNvbnMudHMiLCAiLi4vc3JjL2h1ZC50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiLyohXG4gKiAgaG93bGVyLmpzIHYyLjIuNFxuICogIGhvd2xlcmpzLmNvbVxuICpcbiAqICAoYykgMjAxMy0yMDIwLCBKYW1lcyBTaW1wc29uIG9mIEdvbGRGaXJlIFN0dWRpb3NcbiAqICBnb2xkZmlyZXN0dWRpb3MuY29tXG4gKlxuICogIE1JVCBMaWNlbnNlXG4gKi9cblxuKGZ1bmN0aW9uKCkge1xuXG4gICd1c2Ugc3RyaWN0JztcblxuICAvKiogR2xvYmFsIE1ldGhvZHMgKiovXG4gIC8qKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKiovXG5cbiAgLyoqXG4gICAqIENyZWF0ZSB0aGUgZ2xvYmFsIGNvbnRyb2xsZXIuIEFsbCBjb250YWluZWQgbWV0aG9kcyBhbmQgcHJvcGVydGllcyBhcHBseVxuICAgKiB0byBhbGwgc291bmRzIHRoYXQgYXJlIGN1cnJlbnRseSBwbGF5aW5nIG9yIHdpbGwgYmUgaW4gdGhlIGZ1dHVyZS5cbiAgICovXG4gIHZhciBIb3dsZXJHbG9iYWwgPSBmdW5jdGlvbigpIHtcbiAgICB0aGlzLmluaXQoKTtcbiAgfTtcbiAgSG93bGVyR2xvYmFsLnByb3RvdHlwZSA9IHtcbiAgICAvKipcbiAgICAgKiBJbml0aWFsaXplIHRoZSBnbG9iYWwgSG93bGVyIG9iamVjdC5cbiAgICAgKiBAcmV0dXJuIHtIb3dsZXJ9XG4gICAgICovXG4gICAgaW5pdDogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXMgfHwgSG93bGVyO1xuXG4gICAgICAvLyBDcmVhdGUgYSBnbG9iYWwgSUQgY291bnRlci5cbiAgICAgIHNlbGYuX2NvdW50ZXIgPSAxMDAwO1xuXG4gICAgICAvLyBQb29sIG9mIHVubG9ja2VkIEhUTUw1IEF1ZGlvIG9iamVjdHMuXG4gICAgICBzZWxmLl9odG1sNUF1ZGlvUG9vbCA9IFtdO1xuICAgICAgc2VsZi5odG1sNVBvb2xTaXplID0gMTA7XG5cbiAgICAgIC8vIEludGVybmFsIHByb3BlcnRpZXMuXG4gICAgICBzZWxmLl9jb2RlY3MgPSB7fTtcbiAgICAgIHNlbGYuX2hvd2xzID0gW107XG4gICAgICBzZWxmLl9tdXRlZCA9IGZhbHNlO1xuICAgICAgc2VsZi5fdm9sdW1lID0gMTtcbiAgICAgIHNlbGYuX2NhblBsYXlFdmVudCA9ICdjYW5wbGF5dGhyb3VnaCc7XG4gICAgICBzZWxmLl9uYXZpZ2F0b3IgPSAodHlwZW9mIHdpbmRvdyAhPT0gJ3VuZGVmaW5lZCcgJiYgd2luZG93Lm5hdmlnYXRvcikgPyB3aW5kb3cubmF2aWdhdG9yIDogbnVsbDtcblxuICAgICAgLy8gUHVibGljIHByb3BlcnRpZXMuXG4gICAgICBzZWxmLm1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgc2VsZi5ub0F1ZGlvID0gZmFsc2U7XG4gICAgICBzZWxmLnVzaW5nV2ViQXVkaW8gPSB0cnVlO1xuICAgICAgc2VsZi5hdXRvU3VzcGVuZCA9IHRydWU7XG4gICAgICBzZWxmLmN0eCA9IG51bGw7XG5cbiAgICAgIC8vIFNldCB0byBmYWxzZSB0byBkaXNhYmxlIHRoZSBhdXRvIGF1ZGlvIHVubG9ja2VyLlxuICAgICAgc2VsZi5hdXRvVW5sb2NrID0gdHJ1ZTtcblxuICAgICAgLy8gU2V0dXAgdGhlIHZhcmlvdXMgc3RhdGUgdmFsdWVzIGZvciBnbG9iYWwgdHJhY2tpbmcuXG4gICAgICBzZWxmLl9zZXR1cCgpO1xuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogR2V0L3NldCB0aGUgZ2xvYmFsIHZvbHVtZSBmb3IgYWxsIHNvdW5kcy5cbiAgICAgKiBAcGFyYW0gIHtGbG9hdH0gdm9sIFZvbHVtZSBmcm9tIDAuMCB0byAxLjAuXG4gICAgICogQHJldHVybiB7SG93bGVyL0Zsb2F0fSAgICAgUmV0dXJucyBzZWxmIG9yIGN1cnJlbnQgdm9sdW1lLlxuICAgICAqL1xuICAgIHZvbHVtZTogZnVuY3Rpb24odm9sKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXMgfHwgSG93bGVyO1xuICAgICAgdm9sID0gcGFyc2VGbG9hdCh2b2wpO1xuXG4gICAgICAvLyBJZiB3ZSBkb24ndCBoYXZlIGFuIEF1ZGlvQ29udGV4dCBjcmVhdGVkIHlldCwgcnVuIHRoZSBzZXR1cC5cbiAgICAgIGlmICghc2VsZi5jdHgpIHtcbiAgICAgICAgc2V0dXBBdWRpb0NvbnRleHQoKTtcbiAgICAgIH1cblxuICAgICAgaWYgKHR5cGVvZiB2b2wgIT09ICd1bmRlZmluZWQnICYmIHZvbCA+PSAwICYmIHZvbCA8PSAxKSB7XG4gICAgICAgIHNlbGYuX3ZvbHVtZSA9IHZvbDtcblxuICAgICAgICAvLyBEb24ndCB1cGRhdGUgYW55IG9mIHRoZSBub2RlcyBpZiB3ZSBhcmUgbXV0ZWQuXG4gICAgICAgIGlmIChzZWxmLl9tdXRlZCkge1xuICAgICAgICAgIHJldHVybiBzZWxmO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gV2hlbiB1c2luZyBXZWIgQXVkaW8sIHdlIGp1c3QgbmVlZCB0byBhZGp1c3QgdGhlIG1hc3RlciBnYWluLlxuICAgICAgICBpZiAoc2VsZi51c2luZ1dlYkF1ZGlvKSB7XG4gICAgICAgICAgc2VsZi5tYXN0ZXJHYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUodm9sLCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIExvb3AgdGhyb3VnaCBhbmQgY2hhbmdlIHZvbHVtZSBmb3IgYWxsIEhUTUw1IGF1ZGlvIG5vZGVzLlxuICAgICAgICBmb3IgKHZhciBpPTA7IGk8c2VsZi5faG93bHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICBpZiAoIXNlbGYuX2hvd2xzW2ldLl93ZWJBdWRpbykge1xuICAgICAgICAgICAgLy8gR2V0IGFsbCBvZiB0aGUgc291bmRzIGluIHRoaXMgSG93bCBncm91cC5cbiAgICAgICAgICAgIHZhciBpZHMgPSBzZWxmLl9ob3dsc1tpXS5fZ2V0U291bmRJZHMoKTtcblxuICAgICAgICAgICAgLy8gTG9vcCB0aHJvdWdoIGFsbCBzb3VuZHMgYW5kIGNoYW5nZSB0aGUgdm9sdW1lcy5cbiAgICAgICAgICAgIGZvciAodmFyIGo9MDsgajxpZHMubGVuZ3RoOyBqKyspIHtcbiAgICAgICAgICAgICAgdmFyIHNvdW5kID0gc2VsZi5faG93bHNbaV0uX3NvdW5kQnlJZChpZHNbal0pO1xuXG4gICAgICAgICAgICAgIGlmIChzb3VuZCAmJiBzb3VuZC5fbm9kZSkge1xuICAgICAgICAgICAgICAgIHNvdW5kLl9ub2RlLnZvbHVtZSA9IHNvdW5kLl92b2x1bWUgKiB2b2w7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gc2VsZjtcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHNlbGYuX3ZvbHVtZTtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogSGFuZGxlIG11dGluZyBhbmQgdW5tdXRpbmcgZ2xvYmFsbHkuXG4gICAgICogQHBhcmFtICB7Qm9vbGVhbn0gbXV0ZWQgSXMgbXV0ZWQgb3Igbm90LlxuICAgICAqL1xuICAgIG11dGU6IGZ1bmN0aW9uKG11dGVkKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXMgfHwgSG93bGVyO1xuXG4gICAgICAvLyBJZiB3ZSBkb24ndCBoYXZlIGFuIEF1ZGlvQ29udGV4dCBjcmVhdGVkIHlldCwgcnVuIHRoZSBzZXR1cC5cbiAgICAgIGlmICghc2VsZi5jdHgpIHtcbiAgICAgICAgc2V0dXBBdWRpb0NvbnRleHQoKTtcbiAgICAgIH1cblxuICAgICAgc2VsZi5fbXV0ZWQgPSBtdXRlZDtcblxuICAgICAgLy8gV2l0aCBXZWIgQXVkaW8sIHdlIGp1c3QgbmVlZCB0byBtdXRlIHRoZSBtYXN0ZXIgZ2Fpbi5cbiAgICAgIGlmIChzZWxmLnVzaW5nV2ViQXVkaW8pIHtcbiAgICAgICAgc2VsZi5tYXN0ZXJHYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUobXV0ZWQgPyAwIDogc2VsZi5fdm9sdW1lLCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lKTtcbiAgICAgIH1cblxuICAgICAgLy8gTG9vcCB0aHJvdWdoIGFuZCBtdXRlIGFsbCBIVE1MNSBBdWRpbyBub2Rlcy5cbiAgICAgIGZvciAodmFyIGk9MDsgaTxzZWxmLl9ob3dscy5sZW5ndGg7IGkrKykge1xuICAgICAgICBpZiAoIXNlbGYuX2hvd2xzW2ldLl93ZWJBdWRpbykge1xuICAgICAgICAgIC8vIEdldCBhbGwgb2YgdGhlIHNvdW5kcyBpbiB0aGlzIEhvd2wgZ3JvdXAuXG4gICAgICAgICAgdmFyIGlkcyA9IHNlbGYuX2hvd2xzW2ldLl9nZXRTb3VuZElkcygpO1xuXG4gICAgICAgICAgLy8gTG9vcCB0aHJvdWdoIGFsbCBzb3VuZHMgYW5kIG1hcmsgdGhlIGF1ZGlvIG5vZGUgYXMgbXV0ZWQuXG4gICAgICAgICAgZm9yICh2YXIgaj0wOyBqPGlkcy5sZW5ndGg7IGorKykge1xuICAgICAgICAgICAgdmFyIHNvdW5kID0gc2VsZi5faG93bHNbaV0uX3NvdW5kQnlJZChpZHNbal0pO1xuXG4gICAgICAgICAgICBpZiAoc291bmQgJiYgc291bmQuX25vZGUpIHtcbiAgICAgICAgICAgICAgc291bmQuX25vZGUubXV0ZWQgPSAobXV0ZWQpID8gdHJ1ZSA6IHNvdW5kLl9tdXRlZDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIEhhbmRsZSBzdG9wcGluZyBhbGwgc291bmRzIGdsb2JhbGx5LlxuICAgICAqL1xuICAgIHN0b3A6IGZ1bmN0aW9uKCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzIHx8IEhvd2xlcjtcblxuICAgICAgLy8gTG9vcCB0aHJvdWdoIGFsbCBIb3dscyBhbmQgc3RvcCB0aGVtLlxuICAgICAgZm9yICh2YXIgaT0wOyBpPHNlbGYuX2hvd2xzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIHNlbGYuX2hvd2xzW2ldLnN0b3AoKTtcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIFVubG9hZCBhbmQgZGVzdHJveSBhbGwgY3VycmVudGx5IGxvYWRlZCBIb3dsIG9iamVjdHMuXG4gICAgICogQHJldHVybiB7SG93bGVyfVxuICAgICAqL1xuICAgIHVubG9hZDogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXMgfHwgSG93bGVyO1xuXG4gICAgICBmb3IgKHZhciBpPXNlbGYuX2hvd2xzLmxlbmd0aC0xOyBpPj0wOyBpLS0pIHtcbiAgICAgICAgc2VsZi5faG93bHNbaV0udW5sb2FkKCk7XG4gICAgICB9XG5cbiAgICAgIC8vIENyZWF0ZSBhIG5ldyBBdWRpb0NvbnRleHQgdG8gbWFrZSBzdXJlIGl0IGlzIGZ1bGx5IHJlc2V0LlxuICAgICAgaWYgKHNlbGYudXNpbmdXZWJBdWRpbyAmJiBzZWxmLmN0eCAmJiB0eXBlb2Ygc2VsZi5jdHguY2xvc2UgIT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgIHNlbGYuY3R4LmNsb3NlKCk7XG4gICAgICAgIHNlbGYuY3R4ID0gbnVsbDtcbiAgICAgICAgc2V0dXBBdWRpb0NvbnRleHQoKTtcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIENoZWNrIGZvciBjb2RlYyBzdXBwb3J0IG9mIHNwZWNpZmljIGV4dGVuc2lvbi5cbiAgICAgKiBAcGFyYW0gIHtTdHJpbmd9IGV4dCBBdWRpbyBmaWxlIGV4dGVudGlvbi5cbiAgICAgKiBAcmV0dXJuIHtCb29sZWFufVxuICAgICAqL1xuICAgIGNvZGVjczogZnVuY3Rpb24oZXh0KSB7XG4gICAgICByZXR1cm4gKHRoaXMgfHwgSG93bGVyKS5fY29kZWNzW2V4dC5yZXBsYWNlKC9eeC0vLCAnJyldO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBTZXR1cCB2YXJpb3VzIHN0YXRlIHZhbHVlcyBmb3IgZ2xvYmFsIHRyYWNraW5nLlxuICAgICAqIEByZXR1cm4ge0hvd2xlcn1cbiAgICAgKi9cbiAgICBfc2V0dXA6IGZ1bmN0aW9uKCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzIHx8IEhvd2xlcjtcblxuICAgICAgLy8gS2VlcHMgdHJhY2sgb2YgdGhlIHN1c3BlbmQvcmVzdW1lIHN0YXRlIG9mIHRoZSBBdWRpb0NvbnRleHQuXG4gICAgICBzZWxmLnN0YXRlID0gc2VsZi5jdHggPyBzZWxmLmN0eC5zdGF0ZSB8fCAnc3VzcGVuZGVkJyA6ICdzdXNwZW5kZWQnO1xuXG4gICAgICAvLyBBdXRvbWF0aWNhbGx5IGJlZ2luIHRoZSAzMC1zZWNvbmQgc3VzcGVuZCBwcm9jZXNzXG4gICAgICBzZWxmLl9hdXRvU3VzcGVuZCgpO1xuXG4gICAgICAvLyBDaGVjayBpZiBhdWRpbyBpcyBhdmFpbGFibGUuXG4gICAgICBpZiAoIXNlbGYudXNpbmdXZWJBdWRpbykge1xuICAgICAgICAvLyBObyBhdWRpbyBpcyBhdmFpbGFibGUgb24gdGhpcyBzeXN0ZW0gaWYgbm9BdWRpbyBpcyBzZXQgdG8gdHJ1ZS5cbiAgICAgICAgaWYgKHR5cGVvZiBBdWRpbyAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgdmFyIHRlc3QgPSBuZXcgQXVkaW8oKTtcblxuICAgICAgICAgICAgLy8gQ2hlY2sgaWYgdGhlIGNhbnBsYXl0aHJvdWdoIGV2ZW50IGlzIGF2YWlsYWJsZS5cbiAgICAgICAgICAgIGlmICh0eXBlb2YgdGVzdC5vbmNhbnBsYXl0aHJvdWdoID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgICAgICBzZWxmLl9jYW5QbGF5RXZlbnQgPSAnY2FucGxheSc7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSBjYXRjaChlKSB7XG4gICAgICAgICAgICBzZWxmLm5vQXVkaW8gPSB0cnVlO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBzZWxmLm5vQXVkaW8gPSB0cnVlO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIFRlc3QgdG8gbWFrZSBzdXJlIGF1ZGlvIGlzbid0IGRpc2FibGVkIGluIEludGVybmV0IEV4cGxvcmVyLlxuICAgICAgdHJ5IHtcbiAgICAgICAgdmFyIHRlc3QgPSBuZXcgQXVkaW8oKTtcbiAgICAgICAgaWYgKHRlc3QubXV0ZWQpIHtcbiAgICAgICAgICBzZWxmLm5vQXVkaW8gPSB0cnVlO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIChlKSB7fVxuXG4gICAgICAvLyBDaGVjayBmb3Igc3VwcG9ydGVkIGNvZGVjcy5cbiAgICAgIGlmICghc2VsZi5ub0F1ZGlvKSB7XG4gICAgICAgIHNlbGYuX3NldHVwQ29kZWNzKCk7XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBDaGVjayBmb3IgYnJvd3NlciBzdXBwb3J0IGZvciB2YXJpb3VzIGNvZGVjcyBhbmQgY2FjaGUgdGhlIHJlc3VsdHMuXG4gICAgICogQHJldHVybiB7SG93bGVyfVxuICAgICAqL1xuICAgIF9zZXR1cENvZGVjczogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXMgfHwgSG93bGVyO1xuICAgICAgdmFyIGF1ZGlvVGVzdCA9IG51bGw7XG5cbiAgICAgIC8vIE11c3Qgd3JhcCBpbiBhIHRyeS9jYXRjaCBiZWNhdXNlIElFMTEgaW4gc2VydmVyIG1vZGUgdGhyb3dzIGFuIGVycm9yLlxuICAgICAgdHJ5IHtcbiAgICAgICAgYXVkaW9UZXN0ID0gKHR5cGVvZiBBdWRpbyAhPT0gJ3VuZGVmaW5lZCcpID8gbmV3IEF1ZGlvKCkgOiBudWxsO1xuICAgICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICAgIHJldHVybiBzZWxmO1xuICAgICAgfVxuXG4gICAgICBpZiAoIWF1ZGlvVGVzdCB8fCB0eXBlb2YgYXVkaW9UZXN0LmNhblBsYXlUeXBlICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIHJldHVybiBzZWxmO1xuICAgICAgfVxuXG4gICAgICB2YXIgbXBlZ1Rlc3QgPSBhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL21wZWc7JykucmVwbGFjZSgvXm5vJC8sICcnKTtcblxuICAgICAgLy8gT3BlcmEgdmVyc2lvbiA8MzMgaGFzIG1peGVkIE1QMyBzdXBwb3J0LCBzbyB3ZSBuZWVkIHRvIGNoZWNrIGZvciBhbmQgYmxvY2sgaXQuXG4gICAgICB2YXIgdWEgPSBzZWxmLl9uYXZpZ2F0b3IgPyBzZWxmLl9uYXZpZ2F0b3IudXNlckFnZW50IDogJyc7XG4gICAgICB2YXIgY2hlY2tPcGVyYSA9IHVhLm1hdGNoKC9PUFJcXC8oXFxkKykvZyk7XG4gICAgICB2YXIgaXNPbGRPcGVyYSA9IChjaGVja09wZXJhICYmIHBhcnNlSW50KGNoZWNrT3BlcmFbMF0uc3BsaXQoJy8nKVsxXSwgMTApIDwgMzMpO1xuICAgICAgdmFyIGNoZWNrU2FmYXJpID0gdWEuaW5kZXhPZignU2FmYXJpJykgIT09IC0xICYmIHVhLmluZGV4T2YoJ0Nocm9tZScpID09PSAtMTtcbiAgICAgIHZhciBzYWZhcmlWZXJzaW9uID0gdWEubWF0Y2goL1ZlcnNpb25cXC8oLio/KSAvKTtcbiAgICAgIHZhciBpc09sZFNhZmFyaSA9IChjaGVja1NhZmFyaSAmJiBzYWZhcmlWZXJzaW9uICYmIHBhcnNlSW50KHNhZmFyaVZlcnNpb25bMV0sIDEwKSA8IDE1KTtcblxuICAgICAgc2VsZi5fY29kZWNzID0ge1xuICAgICAgICBtcDM6ICEhKCFpc09sZE9wZXJhICYmIChtcGVnVGVzdCB8fCBhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL21wMzsnKS5yZXBsYWNlKC9ebm8kLywgJycpKSksXG4gICAgICAgIG1wZWc6ICEhbXBlZ1Rlc3QsXG4gICAgICAgIG9wdXM6ICEhYXVkaW9UZXN0LmNhblBsYXlUeXBlKCdhdWRpby9vZ2c7IGNvZGVjcz1cIm9wdXNcIicpLnJlcGxhY2UoL15ubyQvLCAnJyksXG4gICAgICAgIG9nZzogISFhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL29nZzsgY29kZWNzPVwidm9yYmlzXCInKS5yZXBsYWNlKC9ebm8kLywgJycpLFxuICAgICAgICBvZ2E6ICEhYXVkaW9UZXN0LmNhblBsYXlUeXBlKCdhdWRpby9vZ2c7IGNvZGVjcz1cInZvcmJpc1wiJykucmVwbGFjZSgvXm5vJC8sICcnKSxcbiAgICAgICAgd2F2OiAhIShhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL3dhdjsgY29kZWNzPVwiMVwiJykgfHwgYXVkaW9UZXN0LmNhblBsYXlUeXBlKCdhdWRpby93YXYnKSkucmVwbGFjZSgvXm5vJC8sICcnKSxcbiAgICAgICAgYWFjOiAhIWF1ZGlvVGVzdC5jYW5QbGF5VHlwZSgnYXVkaW8vYWFjOycpLnJlcGxhY2UoL15ubyQvLCAnJyksXG4gICAgICAgIGNhZjogISFhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL3gtY2FmOycpLnJlcGxhY2UoL15ubyQvLCAnJyksXG4gICAgICAgIG00YTogISEoYXVkaW9UZXN0LmNhblBsYXlUeXBlKCdhdWRpby94LW00YTsnKSB8fCBhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL200YTsnKSB8fCBhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL2FhYzsnKSkucmVwbGFjZSgvXm5vJC8sICcnKSxcbiAgICAgICAgbTRiOiAhIShhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL3gtbTRiOycpIHx8IGF1ZGlvVGVzdC5jYW5QbGF5VHlwZSgnYXVkaW8vbTRiOycpIHx8IGF1ZGlvVGVzdC5jYW5QbGF5VHlwZSgnYXVkaW8vYWFjOycpKS5yZXBsYWNlKC9ebm8kLywgJycpLFxuICAgICAgICBtcDQ6ICEhKGF1ZGlvVGVzdC5jYW5QbGF5VHlwZSgnYXVkaW8veC1tcDQ7JykgfHwgYXVkaW9UZXN0LmNhblBsYXlUeXBlKCdhdWRpby9tcDQ7JykgfHwgYXVkaW9UZXN0LmNhblBsYXlUeXBlKCdhdWRpby9hYWM7JykpLnJlcGxhY2UoL15ubyQvLCAnJyksXG4gICAgICAgIHdlYmE6ICEhKCFpc09sZFNhZmFyaSAmJiBhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL3dlYm07IGNvZGVjcz1cInZvcmJpc1wiJykucmVwbGFjZSgvXm5vJC8sICcnKSksXG4gICAgICAgIHdlYm06ICEhKCFpc09sZFNhZmFyaSAmJiBhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL3dlYm07IGNvZGVjcz1cInZvcmJpc1wiJykucmVwbGFjZSgvXm5vJC8sICcnKSksXG4gICAgICAgIGRvbGJ5OiAhIWF1ZGlvVGVzdC5jYW5QbGF5VHlwZSgnYXVkaW8vbXA0OyBjb2RlY3M9XCJlYy0zXCInKS5yZXBsYWNlKC9ebm8kLywgJycpLFxuICAgICAgICBmbGFjOiAhIShhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL3gtZmxhYzsnKSB8fCBhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL2ZsYWM7JykpLnJlcGxhY2UoL15ubyQvLCAnJylcbiAgICAgIH07XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBTb21lIGJyb3dzZXJzL2RldmljZXMgd2lsbCBvbmx5IGFsbG93IGF1ZGlvIHRvIGJlIHBsYXllZCBhZnRlciBhIHVzZXIgaW50ZXJhY3Rpb24uXG4gICAgICogQXR0ZW1wdCB0byBhdXRvbWF0aWNhbGx5IHVubG9jayBhdWRpbyBvbiB0aGUgZmlyc3QgdXNlciBpbnRlcmFjdGlvbi5cbiAgICAgKiBDb25jZXB0IGZyb206IGh0dHA6Ly9wYXVsYmFrYXVzLmNvbS90dXRvcmlhbHMvaHRtbDUvd2ViLWF1ZGlvLW9uLWlvcy9cbiAgICAgKiBAcmV0dXJuIHtIb3dsZXJ9XG4gICAgICovXG4gICAgX3VubG9ja0F1ZGlvOiBmdW5jdGlvbigpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcyB8fCBIb3dsZXI7XG5cbiAgICAgIC8vIE9ubHkgcnVuIHRoaXMgaWYgV2ViIEF1ZGlvIGlzIHN1cHBvcnRlZCBhbmQgaXQgaGFzbid0IGFscmVhZHkgYmVlbiB1bmxvY2tlZC5cbiAgICAgIGlmIChzZWxmLl9hdWRpb1VubG9ja2VkIHx8ICFzZWxmLmN0eCkge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIHNlbGYuX2F1ZGlvVW5sb2NrZWQgPSBmYWxzZTtcbiAgICAgIHNlbGYuYXV0b1VubG9jayA9IGZhbHNlO1xuXG4gICAgICAvLyBTb21lIG1vYmlsZSBkZXZpY2VzL3BsYXRmb3JtcyBoYXZlIGRpc3RvcnRpb24gaXNzdWVzIHdoZW4gb3BlbmluZy9jbG9zaW5nIHRhYnMgYW5kL29yIHdlYiB2aWV3cy5cbiAgICAgIC8vIEJ1Z3MgaW4gdGhlIGJyb3dzZXIgKGVzcGVjaWFsbHkgTW9iaWxlIFNhZmFyaSkgY2FuIGNhdXNlIHRoZSBzYW1wbGVSYXRlIHRvIGNoYW5nZSBmcm9tIDQ0MTAwIHRvIDQ4MDAwLlxuICAgICAgLy8gQnkgY2FsbGluZyBIb3dsZXIudW5sb2FkKCksIHdlIGNyZWF0ZSBhIG5ldyBBdWRpb0NvbnRleHQgd2l0aCB0aGUgY29ycmVjdCBzYW1wbGVSYXRlLlxuICAgICAgaWYgKCFzZWxmLl9tb2JpbGVVbmxvYWRlZCAmJiBzZWxmLmN0eC5zYW1wbGVSYXRlICE9PSA0NDEwMCkge1xuICAgICAgICBzZWxmLl9tb2JpbGVVbmxvYWRlZCA9IHRydWU7XG4gICAgICAgIHNlbGYudW5sb2FkKCk7XG4gICAgICB9XG5cbiAgICAgIC8vIFNjcmF0Y2ggYnVmZmVyIGZvciBlbmFibGluZyBpT1MgdG8gZGlzcG9zZSBvZiB3ZWIgYXVkaW8gYnVmZmVycyBjb3JyZWN0bHksIGFzIHBlcjpcbiAgICAgIC8vIGh0dHA6Ly9zdGFja292ZXJmbG93LmNvbS9xdWVzdGlvbnMvMjQxMTk2ODRcbiAgICAgIHNlbGYuX3NjcmF0Y2hCdWZmZXIgPSBzZWxmLmN0eC5jcmVhdGVCdWZmZXIoMSwgMSwgMjIwNTApO1xuXG4gICAgICAvLyBDYWxsIHRoaXMgbWV0aG9kIG9uIHRvdWNoIHN0YXJ0IHRvIGNyZWF0ZSBhbmQgcGxheSBhIGJ1ZmZlcixcbiAgICAgIC8vIHRoZW4gY2hlY2sgaWYgdGhlIGF1ZGlvIGFjdHVhbGx5IHBsYXllZCB0byBkZXRlcm1pbmUgaWZcbiAgICAgIC8vIGF1ZGlvIGhhcyBub3cgYmVlbiB1bmxvY2tlZCBvbiBpT1MsIEFuZHJvaWQsIGV0Yy5cbiAgICAgIHZhciB1bmxvY2sgPSBmdW5jdGlvbihlKSB7XG4gICAgICAgIC8vIENyZWF0ZSBhIHBvb2wgb2YgdW5sb2NrZWQgSFRNTDUgQXVkaW8gb2JqZWN0cyB0aGF0IGNhblxuICAgICAgICAvLyBiZSB1c2VkIGZvciBwbGF5aW5nIHNvdW5kcyB3aXRob3V0IHVzZXIgaW50ZXJhY3Rpb24uIEhUTUw1XG4gICAgICAgIC8vIEF1ZGlvIG9iamVjdHMgbXVzdCBiZSBpbmRpdmlkdWFsbHkgdW5sb2NrZWQsIGFzIG9wcG9zZWRcbiAgICAgICAgLy8gdG8gdGhlIFdlYkF1ZGlvIEFQSSB3aGljaCBvbmx5IG5lZWRzIGEgc2luZ2xlIGFjdGl2YXRpb24uXG4gICAgICAgIC8vIFRoaXMgbXVzdCBvY2N1ciBiZWZvcmUgV2ViQXVkaW8gc2V0dXAgb3IgdGhlIHNvdXJjZS5vbmVuZGVkXG4gICAgICAgIC8vIGV2ZW50IHdpbGwgbm90IGZpcmUuXG4gICAgICAgIHdoaWxlIChzZWxmLl9odG1sNUF1ZGlvUG9vbC5sZW5ndGggPCBzZWxmLmh0bWw1UG9vbFNpemUpIHtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgdmFyIGF1ZGlvTm9kZSA9IG5ldyBBdWRpbygpO1xuXG4gICAgICAgICAgICAvLyBNYXJrIHRoaXMgQXVkaW8gb2JqZWN0IGFzIHVubG9ja2VkIHRvIGVuc3VyZSBpdCBjYW4gZ2V0IHJldHVybmVkXG4gICAgICAgICAgICAvLyB0byB0aGUgdW5sb2NrZWQgcG9vbCB3aGVuIHJlbGVhc2VkLlxuICAgICAgICAgICAgYXVkaW9Ob2RlLl91bmxvY2tlZCA9IHRydWU7XG5cbiAgICAgICAgICAgIC8vIEFkZCB0aGUgYXVkaW8gbm9kZSB0byB0aGUgcG9vbC5cbiAgICAgICAgICAgIHNlbGYuX3JlbGVhc2VIdG1sNUF1ZGlvKGF1ZGlvTm9kZSk7XG4gICAgICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICAgICAgc2VsZi5ub0F1ZGlvID0gdHJ1ZTtcbiAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIC8vIExvb3AgdGhyb3VnaCBhbnkgYXNzaWduZWQgYXVkaW8gbm9kZXMgYW5kIHVubG9jayB0aGVtLlxuICAgICAgICBmb3IgKHZhciBpPTA7IGk8c2VsZi5faG93bHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICBpZiAoIXNlbGYuX2hvd2xzW2ldLl93ZWJBdWRpbykge1xuICAgICAgICAgICAgLy8gR2V0IGFsbCBvZiB0aGUgc291bmRzIGluIHRoaXMgSG93bCBncm91cC5cbiAgICAgICAgICAgIHZhciBpZHMgPSBzZWxmLl9ob3dsc1tpXS5fZ2V0U291bmRJZHMoKTtcblxuICAgICAgICAgICAgLy8gTG9vcCB0aHJvdWdoIGFsbCBzb3VuZHMgYW5kIHVubG9jayB0aGUgYXVkaW8gbm9kZXMuXG4gICAgICAgICAgICBmb3IgKHZhciBqPTA7IGo8aWRzLmxlbmd0aDsgaisrKSB7XG4gICAgICAgICAgICAgIHZhciBzb3VuZCA9IHNlbGYuX2hvd2xzW2ldLl9zb3VuZEJ5SWQoaWRzW2pdKTtcblxuICAgICAgICAgICAgICBpZiAoc291bmQgJiYgc291bmQuX25vZGUgJiYgIXNvdW5kLl9ub2RlLl91bmxvY2tlZCkge1xuICAgICAgICAgICAgICAgIHNvdW5kLl9ub2RlLl91bmxvY2tlZCA9IHRydWU7XG4gICAgICAgICAgICAgICAgc291bmQuX25vZGUubG9hZCgpO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgLy8gRml4IEFuZHJvaWQgY2FuIG5vdCBwbGF5IGluIHN1c3BlbmQgc3RhdGUuXG4gICAgICAgIHNlbGYuX2F1dG9SZXN1bWUoKTtcblxuICAgICAgICAvLyBDcmVhdGUgYW4gZW1wdHkgYnVmZmVyLlxuICAgICAgICB2YXIgc291cmNlID0gc2VsZi5jdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBzZWxmLl9zY3JhdGNoQnVmZmVyO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChzZWxmLmN0eC5kZXN0aW5hdGlvbik7XG5cbiAgICAgICAgLy8gUGxheSB0aGUgZW1wdHkgYnVmZmVyLlxuICAgICAgICBpZiAodHlwZW9mIHNvdXJjZS5zdGFydCA9PT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgICBzb3VyY2Uubm90ZU9uKDApO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHNvdXJjZS5zdGFydCgwKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIENhbGxpbmcgcmVzdW1lKCkgb24gYSBzdGFjayBpbml0aWF0ZWQgYnkgdXNlciBnZXN0dXJlIGlzIHdoYXQgYWN0dWFsbHkgdW5sb2NrcyB0aGUgYXVkaW8gb24gQW5kcm9pZCBDaHJvbWUgPj0gNTUuXG4gICAgICAgIGlmICh0eXBlb2Ygc2VsZi5jdHgucmVzdW1lID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgICAgc2VsZi5jdHgucmVzdW1lKCk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBTZXR1cCBhIHRpbWVvdXQgdG8gY2hlY2sgdGhhdCB3ZSBhcmUgdW5sb2NrZWQgb24gdGhlIG5leHQgZXZlbnQgbG9vcC5cbiAgICAgICAgc291cmNlLm9uZW5kZWQgPSBmdW5jdGlvbigpIHtcbiAgICAgICAgICBzb3VyY2UuZGlzY29ubmVjdCgwKTtcblxuICAgICAgICAgIC8vIFVwZGF0ZSB0aGUgdW5sb2NrZWQgc3RhdGUgYW5kIHByZXZlbnQgdGhpcyBjaGVjayBmcm9tIGhhcHBlbmluZyBhZ2Fpbi5cbiAgICAgICAgICBzZWxmLl9hdWRpb1VubG9ja2VkID0gdHJ1ZTtcblxuICAgICAgICAgIC8vIFJlbW92ZSB0aGUgdG91Y2ggc3RhcnQgbGlzdGVuZXIuXG4gICAgICAgICAgZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcigndG91Y2hzdGFydCcsIHVubG9jaywgdHJ1ZSk7XG4gICAgICAgICAgZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcigndG91Y2hlbmQnLCB1bmxvY2ssIHRydWUpO1xuICAgICAgICAgIGRvY3VtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgdW5sb2NrLCB0cnVlKTtcbiAgICAgICAgICBkb2N1bWVudC5yZW1vdmVFdmVudExpc3RlbmVyKCdrZXlkb3duJywgdW5sb2NrLCB0cnVlKTtcblxuICAgICAgICAgIC8vIExldCBhbGwgc291bmRzIGtub3cgdGhhdCBhdWRpbyBoYXMgYmVlbiB1bmxvY2tlZC5cbiAgICAgICAgICBmb3IgKHZhciBpPTA7IGk8c2VsZi5faG93bHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgIHNlbGYuX2hvd2xzW2ldLl9lbWl0KCd1bmxvY2snKTtcbiAgICAgICAgICB9XG4gICAgICAgIH07XG4gICAgICB9O1xuXG4gICAgICAvLyBTZXR1cCBhIHRvdWNoIHN0YXJ0IGxpc3RlbmVyIHRvIGF0dGVtcHQgYW4gdW5sb2NrIGluLlxuICAgICAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcigndG91Y2hzdGFydCcsIHVubG9jaywgdHJ1ZSk7XG4gICAgICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCd0b3VjaGVuZCcsIHVubG9jaywgdHJ1ZSk7XG4gICAgICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIHVubG9jaywgdHJ1ZSk7XG4gICAgICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgdW5sb2NrLCB0cnVlKTtcblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIEdldCBhbiB1bmxvY2tlZCBIVE1MNSBBdWRpbyBvYmplY3QgZnJvbSB0aGUgcG9vbC4gSWYgbm9uZSBhcmUgbGVmdCxcbiAgICAgKiByZXR1cm4gYSBuZXcgQXVkaW8gb2JqZWN0IGFuZCB0aHJvdyBhIHdhcm5pbmcuXG4gICAgICogQHJldHVybiB7QXVkaW99IEhUTUw1IEF1ZGlvIG9iamVjdC5cbiAgICAgKi9cbiAgICBfb2J0YWluSHRtbDVBdWRpbzogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXMgfHwgSG93bGVyO1xuXG4gICAgICAvLyBSZXR1cm4gdGhlIG5leHQgb2JqZWN0IGZyb20gdGhlIHBvb2wgaWYgb25lIGV4aXN0cy5cbiAgICAgIGlmIChzZWxmLl9odG1sNUF1ZGlvUG9vbC5sZW5ndGgpIHtcbiAgICAgICAgcmV0dXJuIHNlbGYuX2h0bWw1QXVkaW9Qb29sLnBvcCgpO1xuICAgICAgfVxuXG4gICAgICAvLy5DaGVjayBpZiB0aGUgYXVkaW8gaXMgbG9ja2VkIGFuZCB0aHJvdyBhIHdhcm5pbmcuXG4gICAgICB2YXIgdGVzdFBsYXkgPSBuZXcgQXVkaW8oKS5wbGF5KCk7XG4gICAgICBpZiAodGVzdFBsYXkgJiYgdHlwZW9mIFByb21pc2UgIT09ICd1bmRlZmluZWQnICYmICh0ZXN0UGxheSBpbnN0YW5jZW9mIFByb21pc2UgfHwgdHlwZW9mIHRlc3RQbGF5LnRoZW4gPT09ICdmdW5jdGlvbicpKSB7XG4gICAgICAgIHRlc3RQbGF5LmNhdGNoKGZ1bmN0aW9uKCkge1xuICAgICAgICAgIGNvbnNvbGUud2FybignSFRNTDUgQXVkaW8gcG9vbCBleGhhdXN0ZWQsIHJldHVybmluZyBwb3RlbnRpYWxseSBsb2NrZWQgYXVkaW8gb2JqZWN0LicpO1xuICAgICAgICB9KTtcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIG5ldyBBdWRpbygpO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBSZXR1cm4gYW4gYWN0aXZhdGVkIEhUTUw1IEF1ZGlvIG9iamVjdCB0byB0aGUgcG9vbC5cbiAgICAgKiBAcmV0dXJuIHtIb3dsZXJ9XG4gICAgICovXG4gICAgX3JlbGVhc2VIdG1sNUF1ZGlvOiBmdW5jdGlvbihhdWRpbykge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzIHx8IEhvd2xlcjtcblxuICAgICAgLy8gRG9uJ3QgYWRkIGF1ZGlvIHRvIHRoZSBwb29sIGlmIHdlIGRvbid0IGtub3cgaWYgaXQgaGFzIGJlZW4gdW5sb2NrZWQuXG4gICAgICBpZiAoYXVkaW8uX3VubG9ja2VkKSB7XG4gICAgICAgIHNlbGYuX2h0bWw1QXVkaW9Qb29sLnB1c2goYXVkaW8pO1xuICAgICAgfVxuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogQXV0b21hdGljYWxseSBzdXNwZW5kIHRoZSBXZWIgQXVkaW8gQXVkaW9Db250ZXh0IGFmdGVyIG5vIHNvdW5kIGhhcyBwbGF5ZWQgZm9yIDMwIHNlY29uZHMuXG4gICAgICogVGhpcyBzYXZlcyBwcm9jZXNzaW5nL2VuZXJneSBhbmQgZml4ZXMgdmFyaW91cyBicm93c2VyLXNwZWNpZmljIGJ1Z3Mgd2l0aCBhdWRpbyBnZXR0aW5nIHN0dWNrLlxuICAgICAqIEByZXR1cm4ge0hvd2xlcn1cbiAgICAgKi9cbiAgICBfYXV0b1N1c3BlbmQ6IGZ1bmN0aW9uKCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuXG4gICAgICBpZiAoIXNlbGYuYXV0b1N1c3BlbmQgfHwgIXNlbGYuY3R4IHx8IHR5cGVvZiBzZWxmLmN0eC5zdXNwZW5kID09PSAndW5kZWZpbmVkJyB8fCAhSG93bGVyLnVzaW5nV2ViQXVkaW8pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICAvLyBDaGVjayBpZiBhbnkgc291bmRzIGFyZSBwbGF5aW5nLlxuICAgICAgZm9yICh2YXIgaT0wOyBpPHNlbGYuX2hvd2xzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIGlmIChzZWxmLl9ob3dsc1tpXS5fd2ViQXVkaW8pIHtcbiAgICAgICAgICBmb3IgKHZhciBqPTA7IGo8c2VsZi5faG93bHNbaV0uX3NvdW5kcy5sZW5ndGg7IGorKykge1xuICAgICAgICAgICAgaWYgKCFzZWxmLl9ob3dsc1tpXS5fc291bmRzW2pdLl9wYXVzZWQpIHtcbiAgICAgICAgICAgICAgcmV0dXJuIHNlbGY7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGlmIChzZWxmLl9zdXNwZW5kVGltZXIpIHtcbiAgICAgICAgY2xlYXJUaW1lb3V0KHNlbGYuX3N1c3BlbmRUaW1lcik7XG4gICAgICB9XG5cbiAgICAgIC8vIElmIG5vIHNvdW5kIGhhcyBwbGF5ZWQgYWZ0ZXIgMzAgc2Vjb25kcywgc3VzcGVuZCB0aGUgY29udGV4dC5cbiAgICAgIHNlbGYuX3N1c3BlbmRUaW1lciA9IHNldFRpbWVvdXQoZnVuY3Rpb24oKSB7XG4gICAgICAgIGlmICghc2VsZi5hdXRvU3VzcGVuZCkge1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIHNlbGYuX3N1c3BlbmRUaW1lciA9IG51bGw7XG4gICAgICAgIHNlbGYuc3RhdGUgPSAnc3VzcGVuZGluZyc7XG5cbiAgICAgICAgLy8gSGFuZGxlIHVwZGF0aW5nIHRoZSBzdGF0ZSBvZiB0aGUgYXVkaW8gY29udGV4dCBhZnRlciBzdXNwZW5kaW5nLlxuICAgICAgICB2YXIgaGFuZGxlU3VzcGVuc2lvbiA9IGZ1bmN0aW9uKCkge1xuICAgICAgICAgIHNlbGYuc3RhdGUgPSAnc3VzcGVuZGVkJztcblxuICAgICAgICAgIGlmIChzZWxmLl9yZXN1bWVBZnRlclN1c3BlbmQpIHtcbiAgICAgICAgICAgIGRlbGV0ZSBzZWxmLl9yZXN1bWVBZnRlclN1c3BlbmQ7XG4gICAgICAgICAgICBzZWxmLl9hdXRvUmVzdW1lKCk7XG4gICAgICAgICAgfVxuICAgICAgICB9O1xuXG4gICAgICAgIC8vIEVpdGhlciB0aGUgc3RhdGUgZ2V0cyBzdXNwZW5kZWQgb3IgaXQgaXMgaW50ZXJydXB0ZWQuXG4gICAgICAgIC8vIEVpdGhlciB3YXksIHdlIG5lZWQgdG8gdXBkYXRlIHRoZSBzdGF0ZSB0byBzdXNwZW5kZWQuXG4gICAgICAgIHNlbGYuY3R4LnN1c3BlbmQoKS50aGVuKGhhbmRsZVN1c3BlbnNpb24sIGhhbmRsZVN1c3BlbnNpb24pO1xuICAgICAgfSwgMzAwMDApO1xuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogQXV0b21hdGljYWxseSByZXN1bWUgdGhlIFdlYiBBdWRpbyBBdWRpb0NvbnRleHQgd2hlbiBhIG5ldyBzb3VuZCBpcyBwbGF5ZWQuXG4gICAgICogQHJldHVybiB7SG93bGVyfVxuICAgICAqL1xuICAgIF9hdXRvUmVzdW1lOiBmdW5jdGlvbigpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcblxuICAgICAgaWYgKCFzZWxmLmN0eCB8fCB0eXBlb2Ygc2VsZi5jdHgucmVzdW1lID09PSAndW5kZWZpbmVkJyB8fCAhSG93bGVyLnVzaW5nV2ViQXVkaW8pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICBpZiAoc2VsZi5zdGF0ZSA9PT0gJ3J1bm5pbmcnICYmIHNlbGYuY3R4LnN0YXRlICE9PSAnaW50ZXJydXB0ZWQnICYmIHNlbGYuX3N1c3BlbmRUaW1lcikge1xuICAgICAgICBjbGVhclRpbWVvdXQoc2VsZi5fc3VzcGVuZFRpbWVyKTtcbiAgICAgICAgc2VsZi5fc3VzcGVuZFRpbWVyID0gbnVsbDtcbiAgICAgIH0gZWxzZSBpZiAoc2VsZi5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgc2VsZi5zdGF0ZSA9PT0gJ3J1bm5pbmcnICYmIHNlbGYuY3R4LnN0YXRlID09PSAnaW50ZXJydXB0ZWQnKSB7XG4gICAgICAgIHNlbGYuY3R4LnJlc3VtZSgpLnRoZW4oZnVuY3Rpb24oKSB7XG4gICAgICAgICAgc2VsZi5zdGF0ZSA9ICdydW5uaW5nJztcblxuICAgICAgICAgIC8vIEVtaXQgdG8gYWxsIEhvd2xzIHRoYXQgdGhlIGF1ZGlvIGhhcyByZXN1bWVkLlxuICAgICAgICAgIGZvciAodmFyIGk9MDsgaTxzZWxmLl9ob3dscy5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgc2VsZi5faG93bHNbaV0uX2VtaXQoJ3Jlc3VtZScpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSk7XG5cbiAgICAgICAgaWYgKHNlbGYuX3N1c3BlbmRUaW1lcikge1xuICAgICAgICAgIGNsZWFyVGltZW91dChzZWxmLl9zdXNwZW5kVGltZXIpO1xuICAgICAgICAgIHNlbGYuX3N1c3BlbmRUaW1lciA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoc2VsZi5zdGF0ZSA9PT0gJ3N1c3BlbmRpbmcnKSB7XG4gICAgICAgIHNlbGYuX3Jlc3VtZUFmdGVyU3VzcGVuZCA9IHRydWU7XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH1cbiAgfTtcblxuICAvLyBTZXR1cCB0aGUgZ2xvYmFsIGF1ZGlvIGNvbnRyb2xsZXIuXG4gIHZhciBIb3dsZXIgPSBuZXcgSG93bGVyR2xvYmFsKCk7XG5cbiAgLyoqIEdyb3VwIE1ldGhvZHMgKiovXG4gIC8qKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKiovXG5cbiAgLyoqXG4gICAqIENyZWF0ZSBhbiBhdWRpbyBncm91cCBjb250cm9sbGVyLlxuICAgKiBAcGFyYW0ge09iamVjdH0gbyBQYXNzZWQgaW4gcHJvcGVydGllcyBmb3IgdGhpcyBncm91cC5cbiAgICovXG4gIHZhciBIb3dsID0gZnVuY3Rpb24obykge1xuICAgIHZhciBzZWxmID0gdGhpcztcblxuICAgIC8vIFRocm93IGFuIGVycm9yIGlmIG5vIHNvdXJjZSBpcyBwcm92aWRlZC5cbiAgICBpZiAoIW8uc3JjIHx8IG8uc3JjLmxlbmd0aCA9PT0gMCkge1xuICAgICAgY29uc29sZS5lcnJvcignQW4gYXJyYXkgb2Ygc291cmNlIGZpbGVzIG11c3QgYmUgcGFzc2VkIHdpdGggYW55IG5ldyBIb3dsLicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHNlbGYuaW5pdChvKTtcbiAgfTtcbiAgSG93bC5wcm90b3R5cGUgPSB7XG4gICAgLyoqXG4gICAgICogSW5pdGlhbGl6ZSBhIG5ldyBIb3dsIGdyb3VwIG9iamVjdC5cbiAgICAgKiBAcGFyYW0gIHtPYmplY3R9IG8gUGFzc2VkIGluIHByb3BlcnRpZXMgZm9yIHRoaXMgZ3JvdXAuXG4gICAgICogQHJldHVybiB7SG93bH1cbiAgICAgKi9cbiAgICBpbml0OiBmdW5jdGlvbihvKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAgIC8vIElmIHdlIGRvbid0IGhhdmUgYW4gQXVkaW9Db250ZXh0IGNyZWF0ZWQgeWV0LCBydW4gdGhlIHNldHVwLlxuICAgICAgaWYgKCFIb3dsZXIuY3R4KSB7XG4gICAgICAgIHNldHVwQXVkaW9Db250ZXh0KCk7XG4gICAgICB9XG5cbiAgICAgIC8vIFNldHVwIHVzZXItZGVmaW5lZCBkZWZhdWx0IHByb3BlcnRpZXMuXG4gICAgICBzZWxmLl9hdXRvcGxheSA9IG8uYXV0b3BsYXkgfHwgZmFsc2U7XG4gICAgICBzZWxmLl9mb3JtYXQgPSAodHlwZW9mIG8uZm9ybWF0ICE9PSAnc3RyaW5nJykgPyBvLmZvcm1hdCA6IFtvLmZvcm1hdF07XG4gICAgICBzZWxmLl9odG1sNSA9IG8uaHRtbDUgfHwgZmFsc2U7XG4gICAgICBzZWxmLl9tdXRlZCA9IG8ubXV0ZSB8fCBmYWxzZTtcbiAgICAgIHNlbGYuX2xvb3AgPSBvLmxvb3AgfHwgZmFsc2U7XG4gICAgICBzZWxmLl9wb29sID0gby5wb29sIHx8IDU7XG4gICAgICBzZWxmLl9wcmVsb2FkID0gKHR5cGVvZiBvLnByZWxvYWQgPT09ICdib29sZWFuJyB8fCBvLnByZWxvYWQgPT09ICdtZXRhZGF0YScpID8gby5wcmVsb2FkIDogdHJ1ZTtcbiAgICAgIHNlbGYuX3JhdGUgPSBvLnJhdGUgfHwgMTtcbiAgICAgIHNlbGYuX3Nwcml0ZSA9IG8uc3ByaXRlIHx8IHt9O1xuICAgICAgc2VsZi5fc3JjID0gKHR5cGVvZiBvLnNyYyAhPT0gJ3N0cmluZycpID8gby5zcmMgOiBbby5zcmNdO1xuICAgICAgc2VsZi5fdm9sdW1lID0gby52b2x1bWUgIT09IHVuZGVmaW5lZCA/IG8udm9sdW1lIDogMTtcbiAgICAgIHNlbGYuX3hociA9IHtcbiAgICAgICAgbWV0aG9kOiBvLnhociAmJiBvLnhoci5tZXRob2QgPyBvLnhoci5tZXRob2QgOiAnR0VUJyxcbiAgICAgICAgaGVhZGVyczogby54aHIgJiYgby54aHIuaGVhZGVycyA/IG8ueGhyLmhlYWRlcnMgOiBudWxsLFxuICAgICAgICB3aXRoQ3JlZGVudGlhbHM6IG8ueGhyICYmIG8ueGhyLndpdGhDcmVkZW50aWFscyA/IG8ueGhyLndpdGhDcmVkZW50aWFscyA6IGZhbHNlLFxuICAgICAgfTtcblxuICAgICAgLy8gU2V0dXAgYWxsIG90aGVyIGRlZmF1bHQgcHJvcGVydGllcy5cbiAgICAgIHNlbGYuX2R1cmF0aW9uID0gMDtcbiAgICAgIHNlbGYuX3N0YXRlID0gJ3VubG9hZGVkJztcbiAgICAgIHNlbGYuX3NvdW5kcyA9IFtdO1xuICAgICAgc2VsZi5fZW5kVGltZXJzID0ge307XG4gICAgICBzZWxmLl9xdWV1ZSA9IFtdO1xuICAgICAgc2VsZi5fcGxheUxvY2sgPSBmYWxzZTtcblxuICAgICAgLy8gU2V0dXAgZXZlbnQgbGlzdGVuZXJzLlxuICAgICAgc2VsZi5fb25lbmQgPSBvLm9uZW5kID8gW3tmbjogby5vbmVuZH1dIDogW107XG4gICAgICBzZWxmLl9vbmZhZGUgPSBvLm9uZmFkZSA/IFt7Zm46IG8ub25mYWRlfV0gOiBbXTtcbiAgICAgIHNlbGYuX29ubG9hZCA9IG8ub25sb2FkID8gW3tmbjogby5vbmxvYWR9XSA6IFtdO1xuICAgICAgc2VsZi5fb25sb2FkZXJyb3IgPSBvLm9ubG9hZGVycm9yID8gW3tmbjogby5vbmxvYWRlcnJvcn1dIDogW107XG4gICAgICBzZWxmLl9vbnBsYXllcnJvciA9IG8ub25wbGF5ZXJyb3IgPyBbe2ZuOiBvLm9ucGxheWVycm9yfV0gOiBbXTtcbiAgICAgIHNlbGYuX29ucGF1c2UgPSBvLm9ucGF1c2UgPyBbe2ZuOiBvLm9ucGF1c2V9XSA6IFtdO1xuICAgICAgc2VsZi5fb25wbGF5ID0gby5vbnBsYXkgPyBbe2ZuOiBvLm9ucGxheX1dIDogW107XG4gICAgICBzZWxmLl9vbnN0b3AgPSBvLm9uc3RvcCA/IFt7Zm46IG8ub25zdG9wfV0gOiBbXTtcbiAgICAgIHNlbGYuX29ubXV0ZSA9IG8ub25tdXRlID8gW3tmbjogby5vbm11dGV9XSA6IFtdO1xuICAgICAgc2VsZi5fb252b2x1bWUgPSBvLm9udm9sdW1lID8gW3tmbjogby5vbnZvbHVtZX1dIDogW107XG4gICAgICBzZWxmLl9vbnJhdGUgPSBvLm9ucmF0ZSA/IFt7Zm46IG8ub25yYXRlfV0gOiBbXTtcbiAgICAgIHNlbGYuX29uc2VlayA9IG8ub25zZWVrID8gW3tmbjogby5vbnNlZWt9XSA6IFtdO1xuICAgICAgc2VsZi5fb251bmxvY2sgPSBvLm9udW5sb2NrID8gW3tmbjogby5vbnVubG9ja31dIDogW107XG4gICAgICBzZWxmLl9vbnJlc3VtZSA9IFtdO1xuXG4gICAgICAvLyBXZWIgQXVkaW8gb3IgSFRNTDUgQXVkaW8/XG4gICAgICBzZWxmLl93ZWJBdWRpbyA9IEhvd2xlci51c2luZ1dlYkF1ZGlvICYmICFzZWxmLl9odG1sNTtcblxuICAgICAgLy8gQXV0b21hdGljYWxseSB0cnkgdG8gZW5hYmxlIGF1ZGlvLlxuICAgICAgaWYgKHR5cGVvZiBIb3dsZXIuY3R4ICE9PSAndW5kZWZpbmVkJyAmJiBIb3dsZXIuY3R4ICYmIEhvd2xlci5hdXRvVW5sb2NrKSB7XG4gICAgICAgIEhvd2xlci5fdW5sb2NrQXVkaW8oKTtcbiAgICAgIH1cblxuICAgICAgLy8gS2VlcCB0cmFjayBvZiB0aGlzIEhvd2wgZ3JvdXAgaW4gdGhlIGdsb2JhbCBjb250cm9sbGVyLlxuICAgICAgSG93bGVyLl9ob3dscy5wdXNoKHNlbGYpO1xuXG4gICAgICAvLyBJZiB0aGV5IHNlbGVjdGVkIGF1dG9wbGF5LCBhZGQgYSBwbGF5IGV2ZW50IHRvIHRoZSBsb2FkIHF1ZXVlLlxuICAgICAgaWYgKHNlbGYuX2F1dG9wbGF5KSB7XG4gICAgICAgIHNlbGYuX3F1ZXVlLnB1c2goe1xuICAgICAgICAgIGV2ZW50OiAncGxheScsXG4gICAgICAgICAgYWN0aW9uOiBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgIHNlbGYucGxheSgpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgICB9XG5cbiAgICAgIC8vIExvYWQgdGhlIHNvdXJjZSBmaWxlIHVubGVzcyBvdGhlcndpc2Ugc3BlY2lmaWVkLlxuICAgICAgaWYgKHNlbGYuX3ByZWxvYWQgJiYgc2VsZi5fcHJlbG9hZCAhPT0gJ25vbmUnKSB7XG4gICAgICAgIHNlbGYubG9hZCgpO1xuICAgICAgfVxuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogTG9hZCB0aGUgYXVkaW8gZmlsZS5cbiAgICAgKiBAcmV0dXJuIHtIb3dsZXJ9XG4gICAgICovXG4gICAgbG9hZDogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgdXJsID0gbnVsbDtcblxuICAgICAgLy8gSWYgbm8gYXVkaW8gaXMgYXZhaWxhYmxlLCBxdWl0IGltbWVkaWF0ZWx5LlxuICAgICAgaWYgKEhvd2xlci5ub0F1ZGlvKSB7XG4gICAgICAgIHNlbGYuX2VtaXQoJ2xvYWRlcnJvcicsIG51bGwsICdObyBhdWRpbyBzdXBwb3J0LicpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIC8vIE1ha2Ugc3VyZSBvdXIgc291cmNlIGlzIGluIGFuIGFycmF5LlxuICAgICAgaWYgKHR5cGVvZiBzZWxmLl9zcmMgPT09ICdzdHJpbmcnKSB7XG4gICAgICAgIHNlbGYuX3NyYyA9IFtzZWxmLl9zcmNdO1xuICAgICAgfVxuXG4gICAgICAvLyBMb29wIHRocm91Z2ggdGhlIHNvdXJjZXMgYW5kIHBpY2sgdGhlIGZpcnN0IG9uZSB0aGF0IGlzIGNvbXBhdGlibGUuXG4gICAgICBmb3IgKHZhciBpPTA7IGk8c2VsZi5fc3JjLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIHZhciBleHQsIHN0cjtcblxuICAgICAgICBpZiAoc2VsZi5fZm9ybWF0ICYmIHNlbGYuX2Zvcm1hdFtpXSkge1xuICAgICAgICAgIC8vIElmIGFuIGV4dGVuc2lvbiB3YXMgc3BlY2lmaWVkLCB1c2UgdGhhdCBpbnN0ZWFkLlxuICAgICAgICAgIGV4dCA9IHNlbGYuX2Zvcm1hdFtpXTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAvLyBNYWtlIHN1cmUgdGhlIHNvdXJjZSBpcyBhIHN0cmluZy5cbiAgICAgICAgICBzdHIgPSBzZWxmLl9zcmNbaV07XG4gICAgICAgICAgaWYgKHR5cGVvZiBzdHIgIT09ICdzdHJpbmcnKSB7XG4gICAgICAgICAgICBzZWxmLl9lbWl0KCdsb2FkZXJyb3InLCBudWxsLCAnTm9uLXN0cmluZyBmb3VuZCBpbiBzZWxlY3RlZCBhdWRpbyBzb3VyY2VzIC0gaWdub3JpbmcuJyk7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICAvLyBFeHRyYWN0IHRoZSBmaWxlIGV4dGVuc2lvbiBmcm9tIHRoZSBVUkwgb3IgYmFzZTY0IGRhdGEgVVJJLlxuICAgICAgICAgIGV4dCA9IC9eZGF0YTphdWRpb1xcLyhbXjssXSspOy9pLmV4ZWMoc3RyKTtcbiAgICAgICAgICBpZiAoIWV4dCkge1xuICAgICAgICAgICAgZXh0ID0gL1xcLihbXi5dKykkLy5leGVjKHN0ci5zcGxpdCgnPycsIDEpWzBdKTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBpZiAoZXh0KSB7XG4gICAgICAgICAgICBleHQgPSBleHRbMV0udG9Mb3dlckNhc2UoKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICAvLyBMb2cgYSB3YXJuaW5nIGlmIG5vIGV4dGVuc2lvbiB3YXMgZm91bmQuXG4gICAgICAgIGlmICghZXh0KSB7XG4gICAgICAgICAgY29uc29sZS53YXJuKCdObyBmaWxlIGV4dGVuc2lvbiB3YXMgZm91bmQuIENvbnNpZGVyIHVzaW5nIHRoZSBcImZvcm1hdFwiIHByb3BlcnR5IG9yIHNwZWNpZnkgYW4gZXh0ZW5zaW9uLicpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gQ2hlY2sgaWYgdGhpcyBleHRlbnNpb24gaXMgYXZhaWxhYmxlLlxuICAgICAgICBpZiAoZXh0ICYmIEhvd2xlci5jb2RlY3MoZXh0KSkge1xuICAgICAgICAgIHVybCA9IHNlbGYuX3NyY1tpXTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBpZiAoIXVybCkge1xuICAgICAgICBzZWxmLl9lbWl0KCdsb2FkZXJyb3InLCBudWxsLCAnTm8gY29kZWMgc3VwcG9ydCBmb3Igc2VsZWN0ZWQgYXVkaW8gc291cmNlcy4nKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICBzZWxmLl9zcmMgPSB1cmw7XG4gICAgICBzZWxmLl9zdGF0ZSA9ICdsb2FkaW5nJztcblxuICAgICAgLy8gSWYgdGhlIGhvc3RpbmcgcGFnZSBpcyBIVFRQUyBhbmQgdGhlIHNvdXJjZSBpc24ndCxcbiAgICAgIC8vIGRyb3AgZG93biB0byBIVE1MNSBBdWRpbyB0byBhdm9pZCBNaXhlZCBDb250ZW50IGVycm9ycy5cbiAgICAgIGlmICh3aW5kb3cubG9jYXRpb24ucHJvdG9jb2wgPT09ICdodHRwczonICYmIHVybC5zbGljZSgwLCA1KSA9PT0gJ2h0dHA6Jykge1xuICAgICAgICBzZWxmLl9odG1sNSA9IHRydWU7XG4gICAgICAgIHNlbGYuX3dlYkF1ZGlvID0gZmFsc2U7XG4gICAgICB9XG5cbiAgICAgIC8vIENyZWF0ZSBhIG5ldyBzb3VuZCBvYmplY3QgYW5kIGFkZCBpdCB0byB0aGUgcG9vbC5cbiAgICAgIG5ldyBTb3VuZChzZWxmKTtcblxuICAgICAgLy8gTG9hZCBhbmQgZGVjb2RlIHRoZSBhdWRpbyBkYXRhIGZvciBwbGF5YmFjay5cbiAgICAgIGlmIChzZWxmLl93ZWJBdWRpbykge1xuICAgICAgICBsb2FkQnVmZmVyKHNlbGYpO1xuICAgICAgfVxuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogUGxheSBhIHNvdW5kIG9yIHJlc3VtZSBwcmV2aW91cyBwbGF5YmFjay5cbiAgICAgKiBAcGFyYW0gIHtTdHJpbmcvTnVtYmVyfSBzcHJpdGUgICBTcHJpdGUgbmFtZSBmb3Igc3ByaXRlIHBsYXliYWNrIG9yIHNvdW5kIGlkIHRvIGNvbnRpbnVlIHByZXZpb3VzLlxuICAgICAqIEBwYXJhbSAge0Jvb2xlYW59IGludGVybmFsIEludGVybmFsIFVzZTogdHJ1ZSBwcmV2ZW50cyBldmVudCBmaXJpbmcuXG4gICAgICogQHJldHVybiB7TnVtYmVyfSAgICAgICAgICBTb3VuZCBJRC5cbiAgICAgKi9cbiAgICBwbGF5OiBmdW5jdGlvbihzcHJpdGUsIGludGVybmFsKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgaWQgPSBudWxsO1xuXG4gICAgICAvLyBEZXRlcm1pbmUgaWYgYSBzcHJpdGUsIHNvdW5kIGlkIG9yIG5vdGhpbmcgd2FzIHBhc3NlZFxuICAgICAgaWYgKHR5cGVvZiBzcHJpdGUgPT09ICdudW1iZXInKSB7XG4gICAgICAgIGlkID0gc3ByaXRlO1xuICAgICAgICBzcHJpdGUgPSBudWxsO1xuICAgICAgfSBlbHNlIGlmICh0eXBlb2Ygc3ByaXRlID09PSAnc3RyaW5nJyAmJiBzZWxmLl9zdGF0ZSA9PT0gJ2xvYWRlZCcgJiYgIXNlbGYuX3Nwcml0ZVtzcHJpdGVdKSB7XG4gICAgICAgIC8vIElmIHRoZSBwYXNzZWQgc3ByaXRlIGRvZXNuJ3QgZXhpc3QsIGRvIG5vdGhpbmcuXG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBlbHNlIGlmICh0eXBlb2Ygc3ByaXRlID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICAvLyBVc2UgdGhlIGRlZmF1bHQgc291bmQgc3ByaXRlIChwbGF5cyB0aGUgZnVsbCBhdWRpbyBsZW5ndGgpLlxuICAgICAgICBzcHJpdGUgPSAnX19kZWZhdWx0JztcblxuICAgICAgICAvLyBDaGVjayBpZiB0aGVyZSBpcyBhIHNpbmdsZSBwYXVzZWQgc291bmQgdGhhdCBpc24ndCBlbmRlZC5cbiAgICAgICAgLy8gSWYgdGhlcmUgaXMsIHBsYXkgdGhhdCBzb3VuZC4gSWYgbm90LCBjb250aW51ZSBhcyB1c3VhbC5cbiAgICAgICAgaWYgKCFzZWxmLl9wbGF5TG9jaykge1xuICAgICAgICAgIHZhciBudW0gPSAwO1xuICAgICAgICAgIGZvciAodmFyIGk9MDsgaTxzZWxmLl9zb3VuZHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgIGlmIChzZWxmLl9zb3VuZHNbaV0uX3BhdXNlZCAmJiAhc2VsZi5fc291bmRzW2ldLl9lbmRlZCkge1xuICAgICAgICAgICAgICBudW0rKztcbiAgICAgICAgICAgICAgaWQgPSBzZWxmLl9zb3VuZHNbaV0uX2lkO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cblxuICAgICAgICAgIGlmIChudW0gPT09IDEpIHtcbiAgICAgICAgICAgIHNwcml0ZSA9IG51bGw7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGlkID0gbnVsbDtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLy8gR2V0IHRoZSBzZWxlY3RlZCBub2RlLCBvciBnZXQgb25lIGZyb20gdGhlIHBvb2wuXG4gICAgICB2YXIgc291bmQgPSBpZCA/IHNlbGYuX3NvdW5kQnlJZChpZCkgOiBzZWxmLl9pbmFjdGl2ZVNvdW5kKCk7XG5cbiAgICAgIC8vIElmIHRoZSBzb3VuZCBkb2Vzbid0IGV4aXN0LCBkbyBub3RoaW5nLlxuICAgICAgaWYgKCFzb3VuZCkge1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH1cblxuICAgICAgLy8gU2VsZWN0IHRoZSBzcHJpdGUgZGVmaW5pdGlvbi5cbiAgICAgIGlmIChpZCAmJiAhc3ByaXRlKSB7XG4gICAgICAgIHNwcml0ZSA9IHNvdW5kLl9zcHJpdGUgfHwgJ19fZGVmYXVsdCc7XG4gICAgICB9XG5cbiAgICAgIC8vIElmIHRoZSBzb3VuZCBoYXNuJ3QgbG9hZGVkLCB3ZSBtdXN0IHdhaXQgdG8gZ2V0IHRoZSBhdWRpbydzIGR1cmF0aW9uLlxuICAgICAgLy8gV2UgYWxzbyBuZWVkIHRvIHdhaXQgdG8gbWFrZSBzdXJlIHdlIGRvbid0IHJ1biBpbnRvIHJhY2UgY29uZGl0aW9ucyB3aXRoXG4gICAgICAvLyB0aGUgb3JkZXIgb2YgZnVuY3Rpb24gY2FsbHMuXG4gICAgICBpZiAoc2VsZi5fc3RhdGUgIT09ICdsb2FkZWQnKSB7XG4gICAgICAgIC8vIFNldCB0aGUgc3ByaXRlIHZhbHVlIG9uIHRoaXMgc291bmQuXG4gICAgICAgIHNvdW5kLl9zcHJpdGUgPSBzcHJpdGU7XG5cbiAgICAgICAgLy8gTWFyayB0aGlzIHNvdW5kIGFzIG5vdCBlbmRlZCBpbiBjYXNlIGFub3RoZXIgc291bmQgaXMgcGxheWVkIGJlZm9yZSB0aGlzIG9uZSBsb2Fkcy5cbiAgICAgICAgc291bmQuX2VuZGVkID0gZmFsc2U7XG5cbiAgICAgICAgLy8gQWRkIHRoZSBzb3VuZCB0byB0aGUgcXVldWUgdG8gYmUgcGxheWVkIG9uIGxvYWQuXG4gICAgICAgIHZhciBzb3VuZElkID0gc291bmQuX2lkO1xuICAgICAgICBzZWxmLl9xdWV1ZS5wdXNoKHtcbiAgICAgICAgICBldmVudDogJ3BsYXknLFxuICAgICAgICAgIGFjdGlvbjogZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICBzZWxmLnBsYXkoc291bmRJZCk7XG4gICAgICAgICAgfVxuICAgICAgICB9KTtcblxuICAgICAgICByZXR1cm4gc291bmRJZDtcbiAgICAgIH1cblxuICAgICAgLy8gRG9uJ3QgcGxheSB0aGUgc291bmQgaWYgYW4gaWQgd2FzIHBhc3NlZCBhbmQgaXQgaXMgYWxyZWFkeSBwbGF5aW5nLlxuICAgICAgaWYgKGlkICYmICFzb3VuZC5fcGF1c2VkKSB7XG4gICAgICAgIC8vIFRyaWdnZXIgdGhlIHBsYXkgZXZlbnQsIGluIG9yZGVyIHRvIGtlZXAgaXRlcmF0aW5nIHRocm91Z2ggcXVldWUuXG4gICAgICAgIGlmICghaW50ZXJuYWwpIHtcbiAgICAgICAgICBzZWxmLl9sb2FkUXVldWUoJ3BsYXknKTtcbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiBzb3VuZC5faWQ7XG4gICAgICB9XG5cbiAgICAgIC8vIE1ha2Ugc3VyZSB0aGUgQXVkaW9Db250ZXh0IGlzbid0IHN1c3BlbmRlZCwgYW5kIHJlc3VtZSBpdCBpZiBpdCBpcy5cbiAgICAgIGlmIChzZWxmLl93ZWJBdWRpbykge1xuICAgICAgICBIb3dsZXIuX2F1dG9SZXN1bWUoKTtcbiAgICAgIH1cblxuICAgICAgLy8gRGV0ZXJtaW5lIGhvdyBsb25nIHRvIHBsYXkgZm9yIGFuZCB3aGVyZSB0byBzdGFydCBwbGF5aW5nLlxuICAgICAgdmFyIHNlZWsgPSBNYXRoLm1heCgwLCBzb3VuZC5fc2VlayA+IDAgPyBzb3VuZC5fc2VlayA6IHNlbGYuX3Nwcml0ZVtzcHJpdGVdWzBdIC8gMTAwMCk7XG4gICAgICB2YXIgZHVyYXRpb24gPSBNYXRoLm1heCgwLCAoKHNlbGYuX3Nwcml0ZVtzcHJpdGVdWzBdICsgc2VsZi5fc3ByaXRlW3Nwcml0ZV1bMV0pIC8gMTAwMCkgLSBzZWVrKTtcbiAgICAgIHZhciB0aW1lb3V0ID0gKGR1cmF0aW9uICogMTAwMCkgLyBNYXRoLmFicyhzb3VuZC5fcmF0ZSk7XG4gICAgICB2YXIgc3RhcnQgPSBzZWxmLl9zcHJpdGVbc3ByaXRlXVswXSAvIDEwMDA7XG4gICAgICB2YXIgc3RvcCA9IChzZWxmLl9zcHJpdGVbc3ByaXRlXVswXSArIHNlbGYuX3Nwcml0ZVtzcHJpdGVdWzFdKSAvIDEwMDA7XG4gICAgICBzb3VuZC5fc3ByaXRlID0gc3ByaXRlO1xuXG4gICAgICAvLyBNYXJrIHRoZSBzb3VuZCBhcyBlbmRlZCBpbnN0YW50bHkgc28gdGhhdCB0aGlzIGFzeW5jIHBsYXliYWNrXG4gICAgICAvLyBkb2Vzbid0IGdldCBncmFiYmVkIGJ5IGFub3RoZXIgY2FsbCB0byBwbGF5IHdoaWxlIHRoaXMgb25lIHdhaXRzIHRvIHN0YXJ0LlxuICAgICAgc291bmQuX2VuZGVkID0gZmFsc2U7XG5cbiAgICAgIC8vIFVwZGF0ZSB0aGUgcGFyYW1ldGVycyBvZiB0aGUgc291bmQuXG4gICAgICB2YXIgc2V0UGFyYW1zID0gZnVuY3Rpb24oKSB7XG4gICAgICAgIHNvdW5kLl9wYXVzZWQgPSBmYWxzZTtcbiAgICAgICAgc291bmQuX3NlZWsgPSBzZWVrO1xuICAgICAgICBzb3VuZC5fc3RhcnQgPSBzdGFydDtcbiAgICAgICAgc291bmQuX3N0b3AgPSBzdG9wO1xuICAgICAgICBzb3VuZC5fbG9vcCA9ICEhKHNvdW5kLl9sb29wIHx8IHNlbGYuX3Nwcml0ZVtzcHJpdGVdWzJdKTtcbiAgICAgIH07XG5cbiAgICAgIC8vIEVuZCB0aGUgc291bmQgaW5zdGFudGx5IGlmIHNlZWsgaXMgYXQgdGhlIGVuZC5cbiAgICAgIGlmIChzZWVrID49IHN0b3ApIHtcbiAgICAgICAgc2VsZi5fZW5kZWQoc291bmQpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIC8vIEJlZ2luIHRoZSBhY3R1YWwgcGxheWJhY2suXG4gICAgICB2YXIgbm9kZSA9IHNvdW5kLl9ub2RlO1xuICAgICAgaWYgKHNlbGYuX3dlYkF1ZGlvKSB7XG4gICAgICAgIC8vIEZpcmUgdGhpcyB3aGVuIHRoZSBzb3VuZCBpcyByZWFkeSB0byBwbGF5IHRvIGJlZ2luIFdlYiBBdWRpbyBwbGF5YmFjay5cbiAgICAgICAgdmFyIHBsYXlXZWJBdWRpbyA9IGZ1bmN0aW9uKCkge1xuICAgICAgICAgIHNlbGYuX3BsYXlMb2NrID0gZmFsc2U7XG4gICAgICAgICAgc2V0UGFyYW1zKCk7XG4gICAgICAgICAgc2VsZi5fcmVmcmVzaEJ1ZmZlcihzb3VuZCk7XG5cbiAgICAgICAgICAvLyBTZXR1cCB0aGUgcGxheWJhY2sgcGFyYW1zLlxuICAgICAgICAgIHZhciB2b2wgPSAoc291bmQuX211dGVkIHx8IHNlbGYuX211dGVkKSA/IDAgOiBzb3VuZC5fdm9sdW1lO1xuICAgICAgICAgIG5vZGUuZ2Fpbi5zZXRWYWx1ZUF0VGltZSh2b2wsIEhvd2xlci5jdHguY3VycmVudFRpbWUpO1xuICAgICAgICAgIHNvdW5kLl9wbGF5U3RhcnQgPSBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lO1xuXG4gICAgICAgICAgLy8gUGxheSB0aGUgc291bmQgdXNpbmcgdGhlIHN1cHBvcnRlZCBtZXRob2QuXG4gICAgICAgICAgaWYgKHR5cGVvZiBub2RlLmJ1ZmZlclNvdXJjZS5zdGFydCA9PT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgICAgIHNvdW5kLl9sb29wID8gbm9kZS5idWZmZXJTb3VyY2Uubm90ZUdyYWluT24oMCwgc2VlaywgODY0MDApIDogbm9kZS5idWZmZXJTb3VyY2Uubm90ZUdyYWluT24oMCwgc2VlaywgZHVyYXRpb24pO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBzb3VuZC5fbG9vcCA/IG5vZGUuYnVmZmVyU291cmNlLnN0YXJ0KDAsIHNlZWssIDg2NDAwKSA6IG5vZGUuYnVmZmVyU291cmNlLnN0YXJ0KDAsIHNlZWssIGR1cmF0aW9uKTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICAvLyBTdGFydCBhIG5ldyB0aW1lciBpZiBub25lIGlzIHByZXNlbnQuXG4gICAgICAgICAgaWYgKHRpbWVvdXQgIT09IEluZmluaXR5KSB7XG4gICAgICAgICAgICBzZWxmLl9lbmRUaW1lcnNbc291bmQuX2lkXSA9IHNldFRpbWVvdXQoc2VsZi5fZW5kZWQuYmluZChzZWxmLCBzb3VuZCksIHRpbWVvdXQpO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGlmICghaW50ZXJuYWwpIHtcbiAgICAgICAgICAgIHNldFRpbWVvdXQoZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICAgIHNlbGYuX2VtaXQoJ3BsYXknLCBzb3VuZC5faWQpO1xuICAgICAgICAgICAgICBzZWxmLl9sb2FkUXVldWUoKTtcbiAgICAgICAgICAgIH0sIDApO1xuICAgICAgICAgIH1cbiAgICAgICAgfTtcblxuICAgICAgICBpZiAoSG93bGVyLnN0YXRlID09PSAncnVubmluZycgJiYgSG93bGVyLmN0eC5zdGF0ZSAhPT0gJ2ludGVycnVwdGVkJykge1xuICAgICAgICAgIHBsYXlXZWJBdWRpbygpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHNlbGYuX3BsYXlMb2NrID0gdHJ1ZTtcblxuICAgICAgICAgIC8vIFdhaXQgZm9yIHRoZSBhdWRpbyBjb250ZXh0IHRvIHJlc3VtZSBiZWZvcmUgcGxheWluZy5cbiAgICAgICAgICBzZWxmLm9uY2UoJ3Jlc3VtZScsIHBsYXlXZWJBdWRpbyk7XG5cbiAgICAgICAgICAvLyBDYW5jZWwgdGhlIGVuZCB0aW1lci5cbiAgICAgICAgICBzZWxmLl9jbGVhclRpbWVyKHNvdW5kLl9pZCk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIEZpcmUgdGhpcyB3aGVuIHRoZSBzb3VuZCBpcyByZWFkeSB0byBwbGF5IHRvIGJlZ2luIEhUTUw1IEF1ZGlvIHBsYXliYWNrLlxuICAgICAgICB2YXIgcGxheUh0bWw1ID0gZnVuY3Rpb24oKSB7XG4gICAgICAgICAgbm9kZS5jdXJyZW50VGltZSA9IHNlZWs7XG4gICAgICAgICAgbm9kZS5tdXRlZCA9IHNvdW5kLl9tdXRlZCB8fCBzZWxmLl9tdXRlZCB8fCBIb3dsZXIuX211dGVkIHx8IG5vZGUubXV0ZWQ7XG4gICAgICAgICAgbm9kZS52b2x1bWUgPSBzb3VuZC5fdm9sdW1lICogSG93bGVyLnZvbHVtZSgpO1xuICAgICAgICAgIG5vZGUucGxheWJhY2tSYXRlID0gc291bmQuX3JhdGU7XG5cbiAgICAgICAgICAvLyBTb21lIGJyb3dzZXJzIHdpbGwgdGhyb3cgYW4gZXJyb3IgaWYgdGhpcyBpcyBjYWxsZWQgd2l0aG91dCB1c2VyIGludGVyYWN0aW9uLlxuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICB2YXIgcGxheSA9IG5vZGUucGxheSgpO1xuXG4gICAgICAgICAgICAvLyBTdXBwb3J0IG9sZGVyIGJyb3dzZXJzIHRoYXQgZG9uJ3Qgc3VwcG9ydCBwcm9taXNlcywgYW5kIHRodXMgZG9uJ3QgaGF2ZSB0aGlzIGlzc3VlLlxuICAgICAgICAgICAgaWYgKHBsYXkgJiYgdHlwZW9mIFByb21pc2UgIT09ICd1bmRlZmluZWQnICYmIChwbGF5IGluc3RhbmNlb2YgUHJvbWlzZSB8fCB0eXBlb2YgcGxheS50aGVuID09PSAnZnVuY3Rpb24nKSkge1xuICAgICAgICAgICAgICAvLyBJbXBsZW1lbnRzIGEgbG9jayB0byBwcmV2ZW50IERPTUV4Y2VwdGlvbjogVGhlIHBsYXkoKSByZXF1ZXN0IHdhcyBpbnRlcnJ1cHRlZCBieSBhIGNhbGwgdG8gcGF1c2UoKS5cbiAgICAgICAgICAgICAgc2VsZi5fcGxheUxvY2sgPSB0cnVlO1xuXG4gICAgICAgICAgICAgIC8vIFNldCBwYXJhbSB2YWx1ZXMgaW1tZWRpYXRlbHkuXG4gICAgICAgICAgICAgIHNldFBhcmFtcygpO1xuXG4gICAgICAgICAgICAgIC8vIFJlbGVhc2VzIHRoZSBsb2NrIGFuZCBleGVjdXRlcyBxdWV1ZWQgYWN0aW9ucy5cbiAgICAgICAgICAgICAgcGxheVxuICAgICAgICAgICAgICAgIC50aGVuKGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgICAgICAgc2VsZi5fcGxheUxvY2sgPSBmYWxzZTtcbiAgICAgICAgICAgICAgICAgIG5vZGUuX3VubG9ja2VkID0gdHJ1ZTtcbiAgICAgICAgICAgICAgICAgIGlmICghaW50ZXJuYWwpIHtcbiAgICAgICAgICAgICAgICAgICAgc2VsZi5fZW1pdCgncGxheScsIHNvdW5kLl9pZCk7XG4gICAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICBzZWxmLl9sb2FkUXVldWUoKTtcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICAgIC5jYXRjaChmdW5jdGlvbigpIHtcbiAgICAgICAgICAgICAgICAgIHNlbGYuX3BsYXlMb2NrID0gZmFsc2U7XG4gICAgICAgICAgICAgICAgICBzZWxmLl9lbWl0KCdwbGF5ZXJyb3InLCBzb3VuZC5faWQsICdQbGF5YmFjayB3YXMgdW5hYmxlIHRvIHN0YXJ0LiBUaGlzIGlzIG1vc3QgY29tbW9ubHkgYW4gaXNzdWUgJyArXG4gICAgICAgICAgICAgICAgICAgICdvbiBtb2JpbGUgZGV2aWNlcyBhbmQgQ2hyb21lIHdoZXJlIHBsYXliYWNrIHdhcyBub3Qgd2l0aGluIGEgdXNlciBpbnRlcmFjdGlvbi4nKTtcblxuICAgICAgICAgICAgICAgICAgLy8gUmVzZXQgdGhlIGVuZGVkIGFuZCBwYXVzZWQgdmFsdWVzLlxuICAgICAgICAgICAgICAgICAgc291bmQuX2VuZGVkID0gdHJ1ZTtcbiAgICAgICAgICAgICAgICAgIHNvdW5kLl9wYXVzZWQgPSB0cnVlO1xuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfSBlbHNlIGlmICghaW50ZXJuYWwpIHtcbiAgICAgICAgICAgICAgc2VsZi5fcGxheUxvY2sgPSBmYWxzZTtcbiAgICAgICAgICAgICAgc2V0UGFyYW1zKCk7XG4gICAgICAgICAgICAgIHNlbGYuX2VtaXQoJ3BsYXknLCBzb3VuZC5faWQpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAvLyBTZXR0aW5nIHJhdGUgYmVmb3JlIHBsYXlpbmcgd29uJ3Qgd29yayBpbiBJRSwgc28gd2Ugc2V0IGl0IGFnYWluIGhlcmUuXG4gICAgICAgICAgICBub2RlLnBsYXliYWNrUmF0ZSA9IHNvdW5kLl9yYXRlO1xuXG4gICAgICAgICAgICAvLyBJZiB0aGUgbm9kZSBpcyBzdGlsbCBwYXVzZWQsIHRoZW4gd2UgY2FuIGFzc3VtZSB0aGVyZSB3YXMgYSBwbGF5YmFjayBpc3N1ZS5cbiAgICAgICAgICAgIGlmIChub2RlLnBhdXNlZCkge1xuICAgICAgICAgICAgICBzZWxmLl9lbWl0KCdwbGF5ZXJyb3InLCBzb3VuZC5faWQsICdQbGF5YmFjayB3YXMgdW5hYmxlIHRvIHN0YXJ0LiBUaGlzIGlzIG1vc3QgY29tbW9ubHkgYW4gaXNzdWUgJyArXG4gICAgICAgICAgICAgICAgJ29uIG1vYmlsZSBkZXZpY2VzIGFuZCBDaHJvbWUgd2hlcmUgcGxheWJhY2sgd2FzIG5vdCB3aXRoaW4gYSB1c2VyIGludGVyYWN0aW9uLicpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIC8vIFNldHVwIHRoZSBlbmQgdGltZXIgb24gc3ByaXRlcyBvciBsaXN0ZW4gZm9yIHRoZSBlbmRlZCBldmVudC5cbiAgICAgICAgICAgIGlmIChzcHJpdGUgIT09ICdfX2RlZmF1bHQnIHx8IHNvdW5kLl9sb29wKSB7XG4gICAgICAgICAgICAgIHNlbGYuX2VuZFRpbWVyc1tzb3VuZC5faWRdID0gc2V0VGltZW91dChzZWxmLl9lbmRlZC5iaW5kKHNlbGYsIHNvdW5kKSwgdGltZW91dCk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICBzZWxmLl9lbmRUaW1lcnNbc291bmQuX2lkXSA9IGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgICAgIC8vIEZpcmUgZW5kZWQgb24gdGhpcyBhdWRpbyBub2RlLlxuICAgICAgICAgICAgICAgIHNlbGYuX2VuZGVkKHNvdW5kKTtcblxuICAgICAgICAgICAgICAgIC8vIENsZWFyIHRoaXMgbGlzdGVuZXIuXG4gICAgICAgICAgICAgICAgbm9kZS5yZW1vdmVFdmVudExpc3RlbmVyKCdlbmRlZCcsIHNlbGYuX2VuZFRpbWVyc1tzb3VuZC5faWRdLCBmYWxzZSk7XG4gICAgICAgICAgICAgIH07XG4gICAgICAgICAgICAgIG5vZGUuYWRkRXZlbnRMaXN0ZW5lcignZW5kZWQnLCBzZWxmLl9lbmRUaW1lcnNbc291bmQuX2lkXSwgZmFsc2UpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICAgICAgc2VsZi5fZW1pdCgncGxheWVycm9yJywgc291bmQuX2lkLCBlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfTtcblxuICAgICAgICAvLyBJZiB0aGlzIGlzIHN0cmVhbWluZyBhdWRpbywgbWFrZSBzdXJlIHRoZSBzcmMgaXMgc2V0IGFuZCBsb2FkIGFnYWluLlxuICAgICAgICBpZiAobm9kZS5zcmMgPT09ICdkYXRhOmF1ZGlvL3dhdjtiYXNlNjQsVWtsR1JpZ0FBQUJYUVZaRlptMTBJQklBQUFBQkFBRUFSS3dBQUloWUFRQUNBQkFBQUFCa1lYUmhBZ0FBQUFFQScpIHtcbiAgICAgICAgICBub2RlLnNyYyA9IHNlbGYuX3NyYztcbiAgICAgICAgICBub2RlLmxvYWQoKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFBsYXkgaW1tZWRpYXRlbHkgaWYgcmVhZHksIG9yIHdhaXQgZm9yIHRoZSAnY2FucGxheXRocm91Z2gnZSB2ZW50LlxuICAgICAgICB2YXIgbG9hZGVkTm9SZWFkeVN0YXRlID0gKHdpbmRvdyAmJiB3aW5kb3cuZWplY3RhKSB8fCAoIW5vZGUucmVhZHlTdGF0ZSAmJiBIb3dsZXIuX25hdmlnYXRvci5pc0NvY29vbkpTKTtcbiAgICAgICAgaWYgKG5vZGUucmVhZHlTdGF0ZSA+PSAzIHx8IGxvYWRlZE5vUmVhZHlTdGF0ZSkge1xuICAgICAgICAgIHBsYXlIdG1sNSgpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHNlbGYuX3BsYXlMb2NrID0gdHJ1ZTtcbiAgICAgICAgICBzZWxmLl9zdGF0ZSA9ICdsb2FkaW5nJztcblxuICAgICAgICAgIHZhciBsaXN0ZW5lciA9IGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgc2VsZi5fc3RhdGUgPSAnbG9hZGVkJztcbiAgICAgICAgICAgIFxuICAgICAgICAgICAgLy8gQmVnaW4gcGxheWJhY2suXG4gICAgICAgICAgICBwbGF5SHRtbDUoKTtcblxuICAgICAgICAgICAgLy8gQ2xlYXIgdGhpcyBsaXN0ZW5lci5cbiAgICAgICAgICAgIG5vZGUucmVtb3ZlRXZlbnRMaXN0ZW5lcihIb3dsZXIuX2NhblBsYXlFdmVudCwgbGlzdGVuZXIsIGZhbHNlKTtcbiAgICAgICAgICB9O1xuICAgICAgICAgIG5vZGUuYWRkRXZlbnRMaXN0ZW5lcihIb3dsZXIuX2NhblBsYXlFdmVudCwgbGlzdGVuZXIsIGZhbHNlKTtcblxuICAgICAgICAgIC8vIENhbmNlbCB0aGUgZW5kIHRpbWVyLlxuICAgICAgICAgIHNlbGYuX2NsZWFyVGltZXIoc291bmQuX2lkKTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gc291bmQuX2lkO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBQYXVzZSBwbGF5YmFjayBhbmQgc2F2ZSBjdXJyZW50IHBvc2l0aW9uLlxuICAgICAqIEBwYXJhbSAge051bWJlcn0gaWQgVGhlIHNvdW5kIElEIChlbXB0eSB0byBwYXVzZSBhbGwgaW4gZ3JvdXApLlxuICAgICAqIEByZXR1cm4ge0hvd2x9XG4gICAgICovXG4gICAgcGF1c2U6IGZ1bmN0aW9uKGlkKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAgIC8vIElmIHRoZSBzb3VuZCBoYXNuJ3QgbG9hZGVkIG9yIGEgcGxheSgpIHByb21pc2UgaXMgcGVuZGluZywgYWRkIGl0IHRvIHRoZSBsb2FkIHF1ZXVlIHRvIHBhdXNlIHdoZW4gY2FwYWJsZS5cbiAgICAgIGlmIChzZWxmLl9zdGF0ZSAhPT0gJ2xvYWRlZCcgfHwgc2VsZi5fcGxheUxvY2spIHtcbiAgICAgICAgc2VsZi5fcXVldWUucHVzaCh7XG4gICAgICAgICAgZXZlbnQ6ICdwYXVzZScsXG4gICAgICAgICAgYWN0aW9uOiBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgIHNlbGYucGF1c2UoaWQpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSk7XG5cbiAgICAgICAgcmV0dXJuIHNlbGY7XG4gICAgICB9XG5cbiAgICAgIC8vIElmIG5vIGlkIGlzIHBhc3NlZCwgZ2V0IGFsbCBJRCdzIHRvIGJlIHBhdXNlZC5cbiAgICAgIHZhciBpZHMgPSBzZWxmLl9nZXRTb3VuZElkcyhpZCk7XG5cbiAgICAgIGZvciAodmFyIGk9MDsgaTxpZHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgLy8gQ2xlYXIgdGhlIGVuZCB0aW1lci5cbiAgICAgICAgc2VsZi5fY2xlYXJUaW1lcihpZHNbaV0pO1xuXG4gICAgICAgIC8vIEdldCB0aGUgc291bmQuXG4gICAgICAgIHZhciBzb3VuZCA9IHNlbGYuX3NvdW5kQnlJZChpZHNbaV0pO1xuXG4gICAgICAgIGlmIChzb3VuZCAmJiAhc291bmQuX3BhdXNlZCkge1xuICAgICAgICAgIC8vIFJlc2V0IHRoZSBzZWVrIHBvc2l0aW9uLlxuICAgICAgICAgIHNvdW5kLl9zZWVrID0gc2VsZi5zZWVrKGlkc1tpXSk7XG4gICAgICAgICAgc291bmQuX3JhdGVTZWVrID0gMDtcbiAgICAgICAgICBzb3VuZC5fcGF1c2VkID0gdHJ1ZTtcblxuICAgICAgICAgIC8vIFN0b3AgY3VycmVudGx5IHJ1bm5pbmcgZmFkZXMuXG4gICAgICAgICAgc2VsZi5fc3RvcEZhZGUoaWRzW2ldKTtcblxuICAgICAgICAgIGlmIChzb3VuZC5fbm9kZSkge1xuICAgICAgICAgICAgaWYgKHNlbGYuX3dlYkF1ZGlvKSB7XG4gICAgICAgICAgICAgIC8vIE1ha2Ugc3VyZSB0aGUgc291bmQgaGFzIGJlZW4gY3JlYXRlZC5cbiAgICAgICAgICAgICAgaWYgKCFzb3VuZC5fbm9kZS5idWZmZXJTb3VyY2UpIHtcbiAgICAgICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgIGlmICh0eXBlb2Ygc291bmQuX25vZGUuYnVmZmVyU291cmNlLnN0b3AgPT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgICAgICAgICAgc291bmQuX25vZGUuYnVmZmVyU291cmNlLm5vdGVPZmYoMCk7XG4gICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgc291bmQuX25vZGUuYnVmZmVyU291cmNlLnN0b3AoMCk7XG4gICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAvLyBDbGVhbiB1cCB0aGUgYnVmZmVyIHNvdXJjZS5cbiAgICAgICAgICAgICAgc2VsZi5fY2xlYW5CdWZmZXIoc291bmQuX25vZGUpO1xuICAgICAgICAgICAgfSBlbHNlIGlmICghaXNOYU4oc291bmQuX25vZGUuZHVyYXRpb24pIHx8IHNvdW5kLl9ub2RlLmR1cmF0aW9uID09PSBJbmZpbml0eSkge1xuICAgICAgICAgICAgICBzb3VuZC5fbm9kZS5wYXVzZSgpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIC8vIEZpcmUgdGhlIHBhdXNlIGV2ZW50LCB1bmxlc3MgYHRydWVgIGlzIHBhc3NlZCBhcyB0aGUgMm5kIGFyZ3VtZW50LlxuICAgICAgICBpZiAoIWFyZ3VtZW50c1sxXSkge1xuICAgICAgICAgIHNlbGYuX2VtaXQoJ3BhdXNlJywgc291bmQgPyBzb3VuZC5faWQgOiBudWxsKTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogU3RvcCBwbGF5YmFjayBhbmQgcmVzZXQgdG8gc3RhcnQuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSBpZCBUaGUgc291bmQgSUQgKGVtcHR5IHRvIHN0b3AgYWxsIGluIGdyb3VwKS5cbiAgICAgKiBAcGFyYW0gIHtCb29sZWFufSBpbnRlcm5hbCBJbnRlcm5hbCBVc2U6IHRydWUgcHJldmVudHMgZXZlbnQgZmlyaW5nLlxuICAgICAqIEByZXR1cm4ge0hvd2x9XG4gICAgICovXG4gICAgc3RvcDogZnVuY3Rpb24oaWQsIGludGVybmFsKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAgIC8vIElmIHRoZSBzb3VuZCBoYXNuJ3QgbG9hZGVkLCBhZGQgaXQgdG8gdGhlIGxvYWQgcXVldWUgdG8gc3RvcCB3aGVuIGNhcGFibGUuXG4gICAgICBpZiAoc2VsZi5fc3RhdGUgIT09ICdsb2FkZWQnIHx8IHNlbGYuX3BsYXlMb2NrKSB7XG4gICAgICAgIHNlbGYuX3F1ZXVlLnB1c2goe1xuICAgICAgICAgIGV2ZW50OiAnc3RvcCcsXG4gICAgICAgICAgYWN0aW9uOiBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgIHNlbGYuc3RvcChpZCk7XG4gICAgICAgICAgfVxuICAgICAgICB9KTtcblxuICAgICAgICByZXR1cm4gc2VsZjtcbiAgICAgIH1cblxuICAgICAgLy8gSWYgbm8gaWQgaXMgcGFzc2VkLCBnZXQgYWxsIElEJ3MgdG8gYmUgc3RvcHBlZC5cbiAgICAgIHZhciBpZHMgPSBzZWxmLl9nZXRTb3VuZElkcyhpZCk7XG5cbiAgICAgIGZvciAodmFyIGk9MDsgaTxpZHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgLy8gQ2xlYXIgdGhlIGVuZCB0aW1lci5cbiAgICAgICAgc2VsZi5fY2xlYXJUaW1lcihpZHNbaV0pO1xuXG4gICAgICAgIC8vIEdldCB0aGUgc291bmQuXG4gICAgICAgIHZhciBzb3VuZCA9IHNlbGYuX3NvdW5kQnlJZChpZHNbaV0pO1xuXG4gICAgICAgIGlmIChzb3VuZCkge1xuICAgICAgICAgIC8vIFJlc2V0IHRoZSBzZWVrIHBvc2l0aW9uLlxuICAgICAgICAgIHNvdW5kLl9zZWVrID0gc291bmQuX3N0YXJ0IHx8IDA7XG4gICAgICAgICAgc291bmQuX3JhdGVTZWVrID0gMDtcbiAgICAgICAgICBzb3VuZC5fcGF1c2VkID0gdHJ1ZTtcbiAgICAgICAgICBzb3VuZC5fZW5kZWQgPSB0cnVlO1xuXG4gICAgICAgICAgLy8gU3RvcCBjdXJyZW50bHkgcnVubmluZyBmYWRlcy5cbiAgICAgICAgICBzZWxmLl9zdG9wRmFkZShpZHNbaV0pO1xuXG4gICAgICAgICAgaWYgKHNvdW5kLl9ub2RlKSB7XG4gICAgICAgICAgICBpZiAoc2VsZi5fd2ViQXVkaW8pIHtcbiAgICAgICAgICAgICAgLy8gTWFrZSBzdXJlIHRoZSBzb3VuZCdzIEF1ZGlvQnVmZmVyU291cmNlTm9kZSBoYXMgYmVlbiBjcmVhdGVkLlxuICAgICAgICAgICAgICBpZiAoc291bmQuX25vZGUuYnVmZmVyU291cmNlKSB7XG4gICAgICAgICAgICAgICAgaWYgKHR5cGVvZiBzb3VuZC5fbm9kZS5idWZmZXJTb3VyY2Uuc3RvcCA9PT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgICAgICAgICAgIHNvdW5kLl9ub2RlLmJ1ZmZlclNvdXJjZS5ub3RlT2ZmKDApO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICBzb3VuZC5fbm9kZS5idWZmZXJTb3VyY2Uuc3RvcCgwKTtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAvLyBDbGVhbiB1cCB0aGUgYnVmZmVyIHNvdXJjZS5cbiAgICAgICAgICAgICAgICBzZWxmLl9jbGVhbkJ1ZmZlcihzb3VuZC5fbm9kZSk7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0gZWxzZSBpZiAoIWlzTmFOKHNvdW5kLl9ub2RlLmR1cmF0aW9uKSB8fCBzb3VuZC5fbm9kZS5kdXJhdGlvbiA9PT0gSW5maW5pdHkpIHtcbiAgICAgICAgICAgICAgc291bmQuX25vZGUuY3VycmVudFRpbWUgPSBzb3VuZC5fc3RhcnQgfHwgMDtcbiAgICAgICAgICAgICAgc291bmQuX25vZGUucGF1c2UoKTtcblxuICAgICAgICAgICAgICAvLyBJZiB0aGlzIGlzIGEgbGl2ZSBzdHJlYW0sIHN0b3AgZG93bmxvYWQgb25jZSB0aGUgYXVkaW8gaXMgc3RvcHBlZC5cbiAgICAgICAgICAgICAgaWYgKHNvdW5kLl9ub2RlLmR1cmF0aW9uID09PSBJbmZpbml0eSkge1xuICAgICAgICAgICAgICAgIHNlbGYuX2NsZWFyU291bmQoc291bmQuX25vZGUpO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgaWYgKCFpbnRlcm5hbCkge1xuICAgICAgICAgICAgc2VsZi5fZW1pdCgnc3RvcCcsIHNvdW5kLl9pZCk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBNdXRlL3VubXV0ZSBhIHNpbmdsZSBzb3VuZCBvciBhbGwgc291bmRzIGluIHRoaXMgSG93bCBncm91cC5cbiAgICAgKiBAcGFyYW0gIHtCb29sZWFufSBtdXRlZCBTZXQgdG8gdHJ1ZSB0byBtdXRlIGFuZCBmYWxzZSB0byB1bm11dGUuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSBpZCAgICBUaGUgc291bmQgSUQgdG8gdXBkYXRlIChvbWl0IHRvIG11dGUvdW5tdXRlIGFsbCkuXG4gICAgICogQHJldHVybiB7SG93bH1cbiAgICAgKi9cbiAgICBtdXRlOiBmdW5jdGlvbihtdXRlZCwgaWQpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcblxuICAgICAgLy8gSWYgdGhlIHNvdW5kIGhhc24ndCBsb2FkZWQsIGFkZCBpdCB0byB0aGUgbG9hZCBxdWV1ZSB0byBtdXRlIHdoZW4gY2FwYWJsZS5cbiAgICAgIGlmIChzZWxmLl9zdGF0ZSAhPT0gJ2xvYWRlZCd8fCBzZWxmLl9wbGF5TG9jaykge1xuICAgICAgICBzZWxmLl9xdWV1ZS5wdXNoKHtcbiAgICAgICAgICBldmVudDogJ211dGUnLFxuICAgICAgICAgIGFjdGlvbjogZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICBzZWxmLm11dGUobXV0ZWQsIGlkKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0pO1xuXG4gICAgICAgIHJldHVybiBzZWxmO1xuICAgICAgfVxuXG4gICAgICAvLyBJZiBhcHBseWluZyBtdXRlL3VubXV0ZSB0byBhbGwgc291bmRzLCB1cGRhdGUgdGhlIGdyb3VwJ3MgdmFsdWUuXG4gICAgICBpZiAodHlwZW9mIGlkID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICBpZiAodHlwZW9mIG11dGVkID09PSAnYm9vbGVhbicpIHtcbiAgICAgICAgICBzZWxmLl9tdXRlZCA9IG11dGVkO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHJldHVybiBzZWxmLl9tdXRlZDtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBJZiBubyBpZCBpcyBwYXNzZWQsIGdldCBhbGwgSUQncyB0byBiZSBtdXRlZC5cbiAgICAgIHZhciBpZHMgPSBzZWxmLl9nZXRTb3VuZElkcyhpZCk7XG5cbiAgICAgIGZvciAodmFyIGk9MDsgaTxpZHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgLy8gR2V0IHRoZSBzb3VuZC5cbiAgICAgICAgdmFyIHNvdW5kID0gc2VsZi5fc291bmRCeUlkKGlkc1tpXSk7XG5cbiAgICAgICAgaWYgKHNvdW5kKSB7XG4gICAgICAgICAgc291bmQuX211dGVkID0gbXV0ZWQ7XG5cbiAgICAgICAgICAvLyBDYW5jZWwgYWN0aXZlIGZhZGUgYW5kIHNldCB0aGUgdm9sdW1lIHRvIHRoZSBlbmQgdmFsdWUuXG4gICAgICAgICAgaWYgKHNvdW5kLl9pbnRlcnZhbCkge1xuICAgICAgICAgICAgc2VsZi5fc3RvcEZhZGUoc291bmQuX2lkKTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBpZiAoc2VsZi5fd2ViQXVkaW8gJiYgc291bmQuX25vZGUpIHtcbiAgICAgICAgICAgIHNvdW5kLl9ub2RlLmdhaW4uc2V0VmFsdWVBdFRpbWUobXV0ZWQgPyAwIDogc291bmQuX3ZvbHVtZSwgSG93bGVyLmN0eC5jdXJyZW50VGltZSk7XG4gICAgICAgICAgfSBlbHNlIGlmIChzb3VuZC5fbm9kZSkge1xuICAgICAgICAgICAgc291bmQuX25vZGUubXV0ZWQgPSBIb3dsZXIuX211dGVkID8gdHJ1ZSA6IG11dGVkO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIHNlbGYuX2VtaXQoJ211dGUnLCBzb3VuZC5faWQpO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBHZXQvc2V0IHRoZSB2b2x1bWUgb2YgdGhpcyBzb3VuZCBvciBvZiB0aGUgSG93bCBncm91cC4gVGhpcyBtZXRob2QgY2FuIG9wdGlvbmFsbHkgdGFrZSAwLCAxIG9yIDIgYXJndW1lbnRzLlxuICAgICAqICAgdm9sdW1lKCkgLT4gUmV0dXJucyB0aGUgZ3JvdXAncyB2b2x1bWUgdmFsdWUuXG4gICAgICogICB2b2x1bWUoaWQpIC0+IFJldHVybnMgdGhlIHNvdW5kIGlkJ3MgY3VycmVudCB2b2x1bWUuXG4gICAgICogICB2b2x1bWUodm9sKSAtPiBTZXRzIHRoZSB2b2x1bWUgb2YgYWxsIHNvdW5kcyBpbiB0aGlzIEhvd2wgZ3JvdXAuXG4gICAgICogICB2b2x1bWUodm9sLCBpZCkgLT4gU2V0cyB0aGUgdm9sdW1lIG9mIHBhc3NlZCBzb3VuZCBpZC5cbiAgICAgKiBAcmV0dXJuIHtIb3dsL051bWJlcn0gUmV0dXJucyBzZWxmIG9yIGN1cnJlbnQgdm9sdW1lLlxuICAgICAqL1xuICAgIHZvbHVtZTogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgYXJncyA9IGFyZ3VtZW50cztcbiAgICAgIHZhciB2b2wsIGlkO1xuXG4gICAgICAvLyBEZXRlcm1pbmUgdGhlIHZhbHVlcyBiYXNlZCBvbiBhcmd1bWVudHMuXG4gICAgICBpZiAoYXJncy5sZW5ndGggPT09IDApIHtcbiAgICAgICAgLy8gUmV0dXJuIHRoZSB2YWx1ZSBvZiB0aGUgZ3JvdXBzJyB2b2x1bWUuXG4gICAgICAgIHJldHVybiBzZWxmLl92b2x1bWU7XG4gICAgICB9IGVsc2UgaWYgKGFyZ3MubGVuZ3RoID09PSAxIHx8IGFyZ3MubGVuZ3RoID09PSAyICYmIHR5cGVvZiBhcmdzWzFdID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICAvLyBGaXJzdCBjaGVjayBpZiB0aGlzIGlzIGFuIElELCBhbmQgaWYgbm90LCBhc3N1bWUgaXQgaXMgYSBuZXcgdm9sdW1lLlxuICAgICAgICB2YXIgaWRzID0gc2VsZi5fZ2V0U291bmRJZHMoKTtcbiAgICAgICAgdmFyIGluZGV4ID0gaWRzLmluZGV4T2YoYXJnc1swXSk7XG4gICAgICAgIGlmIChpbmRleCA+PSAwKSB7XG4gICAgICAgICAgaWQgPSBwYXJzZUludChhcmdzWzBdLCAxMCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdm9sID0gcGFyc2VGbG9hdChhcmdzWzBdKTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChhcmdzLmxlbmd0aCA+PSAyKSB7XG4gICAgICAgIHZvbCA9IHBhcnNlRmxvYXQoYXJnc1swXSk7XG4gICAgICAgIGlkID0gcGFyc2VJbnQoYXJnc1sxXSwgMTApO1xuICAgICAgfVxuXG4gICAgICAvLyBVcGRhdGUgdGhlIHZvbHVtZSBvciByZXR1cm4gdGhlIGN1cnJlbnQgdm9sdW1lLlxuICAgICAgdmFyIHNvdW5kO1xuICAgICAgaWYgKHR5cGVvZiB2b2wgIT09ICd1bmRlZmluZWQnICYmIHZvbCA+PSAwICYmIHZvbCA8PSAxKSB7XG4gICAgICAgIC8vIElmIHRoZSBzb3VuZCBoYXNuJ3QgbG9hZGVkLCBhZGQgaXQgdG8gdGhlIGxvYWQgcXVldWUgdG8gY2hhbmdlIHZvbHVtZSB3aGVuIGNhcGFibGUuXG4gICAgICAgIGlmIChzZWxmLl9zdGF0ZSAhPT0gJ2xvYWRlZCd8fCBzZWxmLl9wbGF5TG9jaykge1xuICAgICAgICAgIHNlbGYuX3F1ZXVlLnB1c2goe1xuICAgICAgICAgICAgZXZlbnQ6ICd2b2x1bWUnLFxuICAgICAgICAgICAgYWN0aW9uOiBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgICAgc2VsZi52b2x1bWUuYXBwbHkoc2VsZiwgYXJncyk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG5cbiAgICAgICAgICByZXR1cm4gc2VsZjtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFNldCB0aGUgZ3JvdXAgdm9sdW1lLlxuICAgICAgICBpZiAodHlwZW9mIGlkID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgIHNlbGYuX3ZvbHVtZSA9IHZvbDtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFVwZGF0ZSBvbmUgb3IgYWxsIHZvbHVtZXMuXG4gICAgICAgIGlkID0gc2VsZi5fZ2V0U291bmRJZHMoaWQpO1xuICAgICAgICBmb3IgKHZhciBpPTA7IGk8aWQubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAvLyBHZXQgdGhlIHNvdW5kLlxuICAgICAgICAgIHNvdW5kID0gc2VsZi5fc291bmRCeUlkKGlkW2ldKTtcblxuICAgICAgICAgIGlmIChzb3VuZCkge1xuICAgICAgICAgICAgc291bmQuX3ZvbHVtZSA9IHZvbDtcblxuICAgICAgICAgICAgLy8gU3RvcCBjdXJyZW50bHkgcnVubmluZyBmYWRlcy5cbiAgICAgICAgICAgIGlmICghYXJnc1syXSkge1xuICAgICAgICAgICAgICBzZWxmLl9zdG9wRmFkZShpZFtpXSk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmIChzZWxmLl93ZWJBdWRpbyAmJiBzb3VuZC5fbm9kZSAmJiAhc291bmQuX211dGVkKSB7XG4gICAgICAgICAgICAgIHNvdW5kLl9ub2RlLmdhaW4uc2V0VmFsdWVBdFRpbWUodm9sLCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lKTtcbiAgICAgICAgICAgIH0gZWxzZSBpZiAoc291bmQuX25vZGUgJiYgIXNvdW5kLl9tdXRlZCkge1xuICAgICAgICAgICAgICBzb3VuZC5fbm9kZS52b2x1bWUgPSB2b2wgKiBIb3dsZXIudm9sdW1lKCk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIHNlbGYuX2VtaXQoJ3ZvbHVtZScsIHNvdW5kLl9pZCk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBzb3VuZCA9IGlkID8gc2VsZi5fc291bmRCeUlkKGlkKSA6IHNlbGYuX3NvdW5kc1swXTtcbiAgICAgICAgcmV0dXJuIHNvdW5kID8gc291bmQuX3ZvbHVtZSA6IDA7XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBGYWRlIGEgY3VycmVudGx5IHBsYXlpbmcgc291bmQgYmV0d2VlbiB0d28gdm9sdW1lcyAoaWYgbm8gaWQgaXMgcGFzc2VkLCBhbGwgc291bmRzIHdpbGwgZmFkZSkuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSBmcm9tIFRoZSB2YWx1ZSB0byBmYWRlIGZyb20gKDAuMCB0byAxLjApLlxuICAgICAqIEBwYXJhbSAge051bWJlcn0gdG8gICBUaGUgdm9sdW1lIHRvIGZhZGUgdG8gKDAuMCB0byAxLjApLlxuICAgICAqIEBwYXJhbSAge051bWJlcn0gbGVuICBUaW1lIGluIG1pbGxpc2Vjb25kcyB0byBmYWRlLlxuICAgICAqIEBwYXJhbSAge051bWJlcn0gaWQgICBUaGUgc291bmQgaWQgKG9taXQgdG8gZmFkZSBhbGwgc291bmRzKS5cbiAgICAgKiBAcmV0dXJuIHtIb3dsfVxuICAgICAqL1xuICAgIGZhZGU6IGZ1bmN0aW9uKGZyb20sIHRvLCBsZW4sIGlkKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAgIC8vIElmIHRoZSBzb3VuZCBoYXNuJ3QgbG9hZGVkLCBhZGQgaXQgdG8gdGhlIGxvYWQgcXVldWUgdG8gZmFkZSB3aGVuIGNhcGFibGUuXG4gICAgICBpZiAoc2VsZi5fc3RhdGUgIT09ICdsb2FkZWQnIHx8IHNlbGYuX3BsYXlMb2NrKSB7XG4gICAgICAgIHNlbGYuX3F1ZXVlLnB1c2goe1xuICAgICAgICAgIGV2ZW50OiAnZmFkZScsXG4gICAgICAgICAgYWN0aW9uOiBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgIHNlbGYuZmFkZShmcm9tLCB0bywgbGVuLCBpZCk7XG4gICAgICAgICAgfVxuICAgICAgICB9KTtcblxuICAgICAgICByZXR1cm4gc2VsZjtcbiAgICAgIH1cblxuICAgICAgLy8gTWFrZSBzdXJlIHRoZSB0by9mcm9tL2xlbiB2YWx1ZXMgYXJlIG51bWJlcnMuXG4gICAgICBmcm9tID0gTWF0aC5taW4oTWF0aC5tYXgoMCwgcGFyc2VGbG9hdChmcm9tKSksIDEpO1xuICAgICAgdG8gPSBNYXRoLm1pbihNYXRoLm1heCgwLCBwYXJzZUZsb2F0KHRvKSksIDEpO1xuICAgICAgbGVuID0gcGFyc2VGbG9hdChsZW4pO1xuXG4gICAgICAvLyBTZXQgdGhlIHZvbHVtZSB0byB0aGUgc3RhcnQgcG9zaXRpb24uXG4gICAgICBzZWxmLnZvbHVtZShmcm9tLCBpZCk7XG5cbiAgICAgIC8vIEZhZGUgdGhlIHZvbHVtZSBvZiBvbmUgb3IgYWxsIHNvdW5kcy5cbiAgICAgIHZhciBpZHMgPSBzZWxmLl9nZXRTb3VuZElkcyhpZCk7XG4gICAgICBmb3IgKHZhciBpPTA7IGk8aWRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIC8vIEdldCB0aGUgc291bmQuXG4gICAgICAgIHZhciBzb3VuZCA9IHNlbGYuX3NvdW5kQnlJZChpZHNbaV0pO1xuXG4gICAgICAgIC8vIENyZWF0ZSBhIGxpbmVhciBmYWRlIG9yIGZhbGwgYmFjayB0byB0aW1lb3V0cyB3aXRoIEhUTUw1IEF1ZGlvLlxuICAgICAgICBpZiAoc291bmQpIHtcbiAgICAgICAgICAvLyBTdG9wIHRoZSBwcmV2aW91cyBmYWRlIGlmIG5vIHNwcml0ZSBpcyBiZWluZyB1c2VkIChvdGhlcndpc2UsIHZvbHVtZSBoYW5kbGVzIHRoaXMpLlxuICAgICAgICAgIGlmICghaWQpIHtcbiAgICAgICAgICAgIHNlbGYuX3N0b3BGYWRlKGlkc1tpXSk7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgLy8gSWYgd2UgYXJlIHVzaW5nIFdlYiBBdWRpbywgbGV0IHRoZSBuYXRpdmUgbWV0aG9kcyBkbyB0aGUgYWN0dWFsIGZhZGUuXG4gICAgICAgICAgaWYgKHNlbGYuX3dlYkF1ZGlvICYmICFzb3VuZC5fbXV0ZWQpIHtcbiAgICAgICAgICAgIHZhciBjdXJyZW50VGltZSA9IEhvd2xlci5jdHguY3VycmVudFRpbWU7XG4gICAgICAgICAgICB2YXIgZW5kID0gY3VycmVudFRpbWUgKyAobGVuIC8gMTAwMCk7XG4gICAgICAgICAgICBzb3VuZC5fdm9sdW1lID0gZnJvbTtcbiAgICAgICAgICAgIHNvdW5kLl9ub2RlLmdhaW4uc2V0VmFsdWVBdFRpbWUoZnJvbSwgY3VycmVudFRpbWUpO1xuICAgICAgICAgICAgc291bmQuX25vZGUuZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0bywgZW5kKTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBzZWxmLl9zdGFydEZhZGVJbnRlcnZhbChzb3VuZCwgZnJvbSwgdG8sIGxlbiwgaWRzW2ldLCB0eXBlb2YgaWQgPT09ICd1bmRlZmluZWQnKTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogU3RhcnRzIHRoZSBpbnRlcm5hbCBpbnRlcnZhbCB0byBmYWRlIGEgc291bmQuXG4gICAgICogQHBhcmFtICB7T2JqZWN0fSBzb3VuZCBSZWZlcmVuY2UgdG8gc291bmQgdG8gZmFkZS5cbiAgICAgKiBAcGFyYW0gIHtOdW1iZXJ9IGZyb20gVGhlIHZhbHVlIHRvIGZhZGUgZnJvbSAoMC4wIHRvIDEuMCkuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSB0byAgIFRoZSB2b2x1bWUgdG8gZmFkZSB0byAoMC4wIHRvIDEuMCkuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSBsZW4gIFRpbWUgaW4gbWlsbGlzZWNvbmRzIHRvIGZhZGUuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSBpZCAgIFRoZSBzb3VuZCBpZCB0byBmYWRlLlxuICAgICAqIEBwYXJhbSAge0Jvb2xlYW59IGlzR3JvdXAgICBJZiB0cnVlLCBzZXQgdGhlIHZvbHVtZSBvbiB0aGUgZ3JvdXAuXG4gICAgICovXG4gICAgX3N0YXJ0RmFkZUludGVydmFsOiBmdW5jdGlvbihzb3VuZCwgZnJvbSwgdG8sIGxlbiwgaWQsIGlzR3JvdXApIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcbiAgICAgIHZhciB2b2wgPSBmcm9tO1xuICAgICAgdmFyIGRpZmYgPSB0byAtIGZyb207XG4gICAgICB2YXIgc3RlcHMgPSBNYXRoLmFicyhkaWZmIC8gMC4wMSk7XG4gICAgICB2YXIgc3RlcExlbiA9IE1hdGgubWF4KDQsIChzdGVwcyA+IDApID8gbGVuIC8gc3RlcHMgOiBsZW4pO1xuICAgICAgdmFyIGxhc3RUaWNrID0gRGF0ZS5ub3coKTtcblxuICAgICAgLy8gU3RvcmUgdGhlIHZhbHVlIGJlaW5nIGZhZGVkIHRvLlxuICAgICAgc291bmQuX2ZhZGVUbyA9IHRvO1xuXG4gICAgICAvLyBVcGRhdGUgdGhlIHZvbHVtZSB2YWx1ZSBvbiBlYWNoIGludGVydmFsIHRpY2suXG4gICAgICBzb3VuZC5faW50ZXJ2YWwgPSBzZXRJbnRlcnZhbChmdW5jdGlvbigpIHtcbiAgICAgICAgLy8gVXBkYXRlIHRoZSB2b2x1bWUgYmFzZWQgb24gdGhlIHRpbWUgc2luY2UgdGhlIGxhc3QgdGljay5cbiAgICAgICAgdmFyIHRpY2sgPSAoRGF0ZS5ub3coKSAtIGxhc3RUaWNrKSAvIGxlbjtcbiAgICAgICAgbGFzdFRpY2sgPSBEYXRlLm5vdygpO1xuICAgICAgICB2b2wgKz0gZGlmZiAqIHRpY2s7XG5cbiAgICAgICAgLy8gUm91bmQgdG8gd2l0aGluIDIgZGVjaW1hbCBwb2ludHMuXG4gICAgICAgIHZvbCA9IE1hdGgucm91bmQodm9sICogMTAwKSAvIDEwMDtcblxuICAgICAgICAvLyBNYWtlIHN1cmUgdGhlIHZvbHVtZSBpcyBpbiB0aGUgcmlnaHQgYm91bmRzLlxuICAgICAgICBpZiAoZGlmZiA8IDApIHtcbiAgICAgICAgICB2b2wgPSBNYXRoLm1heCh0bywgdm9sKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB2b2wgPSBNYXRoLm1pbih0bywgdm9sKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIENoYW5nZSB0aGUgdm9sdW1lLlxuICAgICAgICBpZiAoc2VsZi5fd2ViQXVkaW8pIHtcbiAgICAgICAgICBzb3VuZC5fdm9sdW1lID0gdm9sO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHNlbGYudm9sdW1lKHZvbCwgc291bmQuX2lkLCB0cnVlKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFNldCB0aGUgZ3JvdXAncyB2b2x1bWUuXG4gICAgICAgIGlmIChpc0dyb3VwKSB7XG4gICAgICAgICAgc2VsZi5fdm9sdW1lID0gdm9sO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gV2hlbiB0aGUgZmFkZSBpcyBjb21wbGV0ZSwgc3RvcCBpdCBhbmQgZmlyZSBldmVudC5cbiAgICAgICAgaWYgKCh0byA8IGZyb20gJiYgdm9sIDw9IHRvKSB8fCAodG8gPiBmcm9tICYmIHZvbCA+PSB0bykpIHtcbiAgICAgICAgICBjbGVhckludGVydmFsKHNvdW5kLl9pbnRlcnZhbCk7XG4gICAgICAgICAgc291bmQuX2ludGVydmFsID0gbnVsbDtcbiAgICAgICAgICBzb3VuZC5fZmFkZVRvID0gbnVsbDtcbiAgICAgICAgICBzZWxmLnZvbHVtZSh0bywgc291bmQuX2lkKTtcbiAgICAgICAgICBzZWxmLl9lbWl0KCdmYWRlJywgc291bmQuX2lkKTtcbiAgICAgICAgfVxuICAgICAgfSwgc3RlcExlbik7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIEludGVybmFsIG1ldGhvZCB0aGF0IHN0b3BzIHRoZSBjdXJyZW50bHkgcGxheWluZyBmYWRlIHdoZW5cbiAgICAgKiBhIG5ldyBmYWRlIHN0YXJ0cywgdm9sdW1lIGlzIGNoYW5nZWQgb3IgdGhlIHNvdW5kIGlzIHN0b3BwZWQuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSBpZCBUaGUgc291bmQgaWQuXG4gICAgICogQHJldHVybiB7SG93bH1cbiAgICAgKi9cbiAgICBfc3RvcEZhZGU6IGZ1bmN0aW9uKGlkKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgc291bmQgPSBzZWxmLl9zb3VuZEJ5SWQoaWQpO1xuXG4gICAgICBpZiAoc291bmQgJiYgc291bmQuX2ludGVydmFsKSB7XG4gICAgICAgIGlmIChzZWxmLl93ZWJBdWRpbykge1xuICAgICAgICAgIHNvdW5kLl9ub2RlLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzKEhvd2xlci5jdHguY3VycmVudFRpbWUpO1xuICAgICAgICB9XG5cbiAgICAgICAgY2xlYXJJbnRlcnZhbChzb3VuZC5faW50ZXJ2YWwpO1xuICAgICAgICBzb3VuZC5faW50ZXJ2YWwgPSBudWxsO1xuICAgICAgICBzZWxmLnZvbHVtZShzb3VuZC5fZmFkZVRvLCBpZCk7XG4gICAgICAgIHNvdW5kLl9mYWRlVG8gPSBudWxsO1xuICAgICAgICBzZWxmLl9lbWl0KCdmYWRlJywgaWQpO1xuICAgICAgfVxuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogR2V0L3NldCB0aGUgbG9vcCBwYXJhbWV0ZXIgb24gYSBzb3VuZC4gVGhpcyBtZXRob2QgY2FuIG9wdGlvbmFsbHkgdGFrZSAwLCAxIG9yIDIgYXJndW1lbnRzLlxuICAgICAqICAgbG9vcCgpIC0+IFJldHVybnMgdGhlIGdyb3VwJ3MgbG9vcCB2YWx1ZS5cbiAgICAgKiAgIGxvb3AoaWQpIC0+IFJldHVybnMgdGhlIHNvdW5kIGlkJ3MgbG9vcCB2YWx1ZS5cbiAgICAgKiAgIGxvb3AobG9vcCkgLT4gU2V0cyB0aGUgbG9vcCB2YWx1ZSBmb3IgYWxsIHNvdW5kcyBpbiB0aGlzIEhvd2wgZ3JvdXAuXG4gICAgICogICBsb29wKGxvb3AsIGlkKSAtPiBTZXRzIHRoZSBsb29wIHZhbHVlIG9mIHBhc3NlZCBzb3VuZCBpZC5cbiAgICAgKiBAcmV0dXJuIHtIb3dsL0Jvb2xlYW59IFJldHVybnMgc2VsZiBvciBjdXJyZW50IGxvb3AgdmFsdWUuXG4gICAgICovXG4gICAgbG9vcDogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgYXJncyA9IGFyZ3VtZW50cztcbiAgICAgIHZhciBsb29wLCBpZCwgc291bmQ7XG5cbiAgICAgIC8vIERldGVybWluZSB0aGUgdmFsdWVzIGZvciBsb29wIGFuZCBpZC5cbiAgICAgIGlmIChhcmdzLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICAvLyBSZXR1cm4gdGhlIGdyb3UncyBsb29wIHZhbHVlLlxuICAgICAgICByZXR1cm4gc2VsZi5fbG9vcDtcbiAgICAgIH0gZWxzZSBpZiAoYXJncy5sZW5ndGggPT09IDEpIHtcbiAgICAgICAgaWYgKHR5cGVvZiBhcmdzWzBdID09PSAnYm9vbGVhbicpIHtcbiAgICAgICAgICBsb29wID0gYXJnc1swXTtcbiAgICAgICAgICBzZWxmLl9sb29wID0gbG9vcDtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAvLyBSZXR1cm4gdGhpcyBzb3VuZCdzIGxvb3AgdmFsdWUuXG4gICAgICAgICAgc291bmQgPSBzZWxmLl9zb3VuZEJ5SWQocGFyc2VJbnQoYXJnc1swXSwgMTApKTtcbiAgICAgICAgICByZXR1cm4gc291bmQgPyBzb3VuZC5fbG9vcCA6IGZhbHNlO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKGFyZ3MubGVuZ3RoID09PSAyKSB7XG4gICAgICAgIGxvb3AgPSBhcmdzWzBdO1xuICAgICAgICBpZCA9IHBhcnNlSW50KGFyZ3NbMV0sIDEwKTtcbiAgICAgIH1cblxuICAgICAgLy8gSWYgbm8gaWQgaXMgcGFzc2VkLCBnZXQgYWxsIElEJ3MgdG8gYmUgbG9vcGVkLlxuICAgICAgdmFyIGlkcyA9IHNlbGYuX2dldFNvdW5kSWRzKGlkKTtcbiAgICAgIGZvciAodmFyIGk9MDsgaTxpZHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgc291bmQgPSBzZWxmLl9zb3VuZEJ5SWQoaWRzW2ldKTtcblxuICAgICAgICBpZiAoc291bmQpIHtcbiAgICAgICAgICBzb3VuZC5fbG9vcCA9IGxvb3A7XG4gICAgICAgICAgaWYgKHNlbGYuX3dlYkF1ZGlvICYmIHNvdW5kLl9ub2RlICYmIHNvdW5kLl9ub2RlLmJ1ZmZlclNvdXJjZSkge1xuICAgICAgICAgICAgc291bmQuX25vZGUuYnVmZmVyU291cmNlLmxvb3AgPSBsb29wO1xuICAgICAgICAgICAgaWYgKGxvb3ApIHtcbiAgICAgICAgICAgICAgc291bmQuX25vZGUuYnVmZmVyU291cmNlLmxvb3BTdGFydCA9IHNvdW5kLl9zdGFydCB8fCAwO1xuICAgICAgICAgICAgICBzb3VuZC5fbm9kZS5idWZmZXJTb3VyY2UubG9vcEVuZCA9IHNvdW5kLl9zdG9wO1xuXG4gICAgICAgICAgICAgIC8vIElmIHBsYXlpbmcsIHJlc3RhcnQgcGxheWJhY2sgdG8gZW5zdXJlIGxvb3BpbmcgdXBkYXRlcy5cbiAgICAgICAgICAgICAgaWYgKHNlbGYucGxheWluZyhpZHNbaV0pKSB7XG4gICAgICAgICAgICAgICAgc2VsZi5wYXVzZShpZHNbaV0sIHRydWUpO1xuICAgICAgICAgICAgICAgIHNlbGYucGxheShpZHNbaV0sIHRydWUpO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBHZXQvc2V0IHRoZSBwbGF5YmFjayByYXRlIG9mIGEgc291bmQuIFRoaXMgbWV0aG9kIGNhbiBvcHRpb25hbGx5IHRha2UgMCwgMSBvciAyIGFyZ3VtZW50cy5cbiAgICAgKiAgIHJhdGUoKSAtPiBSZXR1cm5zIHRoZSBmaXJzdCBzb3VuZCBub2RlJ3MgY3VycmVudCBwbGF5YmFjayByYXRlLlxuICAgICAqICAgcmF0ZShpZCkgLT4gUmV0dXJucyB0aGUgc291bmQgaWQncyBjdXJyZW50IHBsYXliYWNrIHJhdGUuXG4gICAgICogICByYXRlKHJhdGUpIC0+IFNldHMgdGhlIHBsYXliYWNrIHJhdGUgb2YgYWxsIHNvdW5kcyBpbiB0aGlzIEhvd2wgZ3JvdXAuXG4gICAgICogICByYXRlKHJhdGUsIGlkKSAtPiBTZXRzIHRoZSBwbGF5YmFjayByYXRlIG9mIHBhc3NlZCBzb3VuZCBpZC5cbiAgICAgKiBAcmV0dXJuIHtIb3dsL051bWJlcn0gUmV0dXJucyBzZWxmIG9yIHRoZSBjdXJyZW50IHBsYXliYWNrIHJhdGUuXG4gICAgICovXG4gICAgcmF0ZTogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgYXJncyA9IGFyZ3VtZW50cztcbiAgICAgIHZhciByYXRlLCBpZDtcblxuICAgICAgLy8gRGV0ZXJtaW5lIHRoZSB2YWx1ZXMgYmFzZWQgb24gYXJndW1lbnRzLlxuICAgICAgaWYgKGFyZ3MubGVuZ3RoID09PSAwKSB7XG4gICAgICAgIC8vIFdlIHdpbGwgc2ltcGx5IHJldHVybiB0aGUgY3VycmVudCByYXRlIG9mIHRoZSBmaXJzdCBub2RlLlxuICAgICAgICBpZCA9IHNlbGYuX3NvdW5kc1swXS5faWQ7XG4gICAgICB9IGVsc2UgaWYgKGFyZ3MubGVuZ3RoID09PSAxKSB7XG4gICAgICAgIC8vIEZpcnN0IGNoZWNrIGlmIHRoaXMgaXMgYW4gSUQsIGFuZCBpZiBub3QsIGFzc3VtZSBpdCBpcyBhIG5ldyByYXRlIHZhbHVlLlxuICAgICAgICB2YXIgaWRzID0gc2VsZi5fZ2V0U291bmRJZHMoKTtcbiAgICAgICAgdmFyIGluZGV4ID0gaWRzLmluZGV4T2YoYXJnc1swXSk7XG4gICAgICAgIGlmIChpbmRleCA+PSAwKSB7XG4gICAgICAgICAgaWQgPSBwYXJzZUludChhcmdzWzBdLCAxMCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgcmF0ZSA9IHBhcnNlRmxvYXQoYXJnc1swXSk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoYXJncy5sZW5ndGggPT09IDIpIHtcbiAgICAgICAgcmF0ZSA9IHBhcnNlRmxvYXQoYXJnc1swXSk7XG4gICAgICAgIGlkID0gcGFyc2VJbnQoYXJnc1sxXSwgMTApO1xuICAgICAgfVxuXG4gICAgICAvLyBVcGRhdGUgdGhlIHBsYXliYWNrIHJhdGUgb3IgcmV0dXJuIHRoZSBjdXJyZW50IHZhbHVlLlxuICAgICAgdmFyIHNvdW5kO1xuICAgICAgaWYgKHR5cGVvZiByYXRlID09PSAnbnVtYmVyJykge1xuICAgICAgICAvLyBJZiB0aGUgc291bmQgaGFzbid0IGxvYWRlZCwgYWRkIGl0IHRvIHRoZSBsb2FkIHF1ZXVlIHRvIGNoYW5nZSBwbGF5YmFjayByYXRlIHdoZW4gY2FwYWJsZS5cbiAgICAgICAgaWYgKHNlbGYuX3N0YXRlICE9PSAnbG9hZGVkJyB8fCBzZWxmLl9wbGF5TG9jaykge1xuICAgICAgICAgIHNlbGYuX3F1ZXVlLnB1c2goe1xuICAgICAgICAgICAgZXZlbnQ6ICdyYXRlJyxcbiAgICAgICAgICAgIGFjdGlvbjogZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICAgIHNlbGYucmF0ZS5hcHBseShzZWxmLCBhcmdzKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcblxuICAgICAgICAgIHJldHVybiBzZWxmO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gU2V0IHRoZSBncm91cCByYXRlLlxuICAgICAgICBpZiAodHlwZW9mIGlkID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgIHNlbGYuX3JhdGUgPSByYXRlO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gVXBkYXRlIG9uZSBvciBhbGwgdm9sdW1lcy5cbiAgICAgICAgaWQgPSBzZWxmLl9nZXRTb3VuZElkcyhpZCk7XG4gICAgICAgIGZvciAodmFyIGk9MDsgaTxpZC5sZW5ndGg7IGkrKykge1xuICAgICAgICAgIC8vIEdldCB0aGUgc291bmQuXG4gICAgICAgICAgc291bmQgPSBzZWxmLl9zb3VuZEJ5SWQoaWRbaV0pO1xuXG4gICAgICAgICAgaWYgKHNvdW5kKSB7XG4gICAgICAgICAgICAvLyBLZWVwIHRyYWNrIG9mIG91ciBwb3NpdGlvbiB3aGVuIHRoZSByYXRlIGNoYW5nZWQgYW5kIHVwZGF0ZSB0aGUgcGxheWJhY2tcbiAgICAgICAgICAgIC8vIHN0YXJ0IHBvc2l0aW9uIHNvIHdlIGNhbiBwcm9wZXJseSBhZGp1c3QgdGhlIHNlZWsgcG9zaXRpb24gZm9yIHRpbWUgZWxhcHNlZC5cbiAgICAgICAgICAgIGlmIChzZWxmLnBsYXlpbmcoaWRbaV0pKSB7XG4gICAgICAgICAgICAgIHNvdW5kLl9yYXRlU2VlayA9IHNlbGYuc2VlayhpZFtpXSk7XG4gICAgICAgICAgICAgIHNvdW5kLl9wbGF5U3RhcnQgPSBzZWxmLl93ZWJBdWRpbyA/IEhvd2xlci5jdHguY3VycmVudFRpbWUgOiBzb3VuZC5fcGxheVN0YXJ0O1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgc291bmQuX3JhdGUgPSByYXRlO1xuXG4gICAgICAgICAgICAvLyBDaGFuZ2UgdGhlIHBsYXliYWNrIHJhdGUuXG4gICAgICAgICAgICBpZiAoc2VsZi5fd2ViQXVkaW8gJiYgc291bmQuX25vZGUgJiYgc291bmQuX25vZGUuYnVmZmVyU291cmNlKSB7XG4gICAgICAgICAgICAgIHNvdW5kLl9ub2RlLmJ1ZmZlclNvdXJjZS5wbGF5YmFja1JhdGUuc2V0VmFsdWVBdFRpbWUocmF0ZSwgSG93bGVyLmN0eC5jdXJyZW50VGltZSk7XG4gICAgICAgICAgICB9IGVsc2UgaWYgKHNvdW5kLl9ub2RlKSB7XG4gICAgICAgICAgICAgIHNvdW5kLl9ub2RlLnBsYXliYWNrUmF0ZSA9IHJhdGU7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIC8vIFJlc2V0IHRoZSB0aW1lcnMuXG4gICAgICAgICAgICB2YXIgc2VlayA9IHNlbGYuc2VlayhpZFtpXSk7XG4gICAgICAgICAgICB2YXIgZHVyYXRpb24gPSAoKHNlbGYuX3Nwcml0ZVtzb3VuZC5fc3ByaXRlXVswXSArIHNlbGYuX3Nwcml0ZVtzb3VuZC5fc3ByaXRlXVsxXSkgLyAxMDAwKSAtIHNlZWs7XG4gICAgICAgICAgICB2YXIgdGltZW91dCA9IChkdXJhdGlvbiAqIDEwMDApIC8gTWF0aC5hYnMoc291bmQuX3JhdGUpO1xuXG4gICAgICAgICAgICAvLyBTdGFydCBhIG5ldyBlbmQgdGltZXIgaWYgc291bmQgaXMgYWxyZWFkeSBwbGF5aW5nLlxuICAgICAgICAgICAgaWYgKHNlbGYuX2VuZFRpbWVyc1tpZFtpXV0gfHwgIXNvdW5kLl9wYXVzZWQpIHtcbiAgICAgICAgICAgICAgc2VsZi5fY2xlYXJUaW1lcihpZFtpXSk7XG4gICAgICAgICAgICAgIHNlbGYuX2VuZFRpbWVyc1tpZFtpXV0gPSBzZXRUaW1lb3V0KHNlbGYuX2VuZGVkLmJpbmQoc2VsZiwgc291bmQpLCB0aW1lb3V0KTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgc2VsZi5fZW1pdCgncmF0ZScsIHNvdW5kLl9pZCk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBzb3VuZCA9IHNlbGYuX3NvdW5kQnlJZChpZCk7XG4gICAgICAgIHJldHVybiBzb3VuZCA/IHNvdW5kLl9yYXRlIDogc2VsZi5fcmF0ZTtcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIEdldC9zZXQgdGhlIHNlZWsgcG9zaXRpb24gb2YgYSBzb3VuZC4gVGhpcyBtZXRob2QgY2FuIG9wdGlvbmFsbHkgdGFrZSAwLCAxIG9yIDIgYXJndW1lbnRzLlxuICAgICAqICAgc2VlaygpIC0+IFJldHVybnMgdGhlIGZpcnN0IHNvdW5kIG5vZGUncyBjdXJyZW50IHNlZWsgcG9zaXRpb24uXG4gICAgICogICBzZWVrKGlkKSAtPiBSZXR1cm5zIHRoZSBzb3VuZCBpZCdzIGN1cnJlbnQgc2VlayBwb3NpdGlvbi5cbiAgICAgKiAgIHNlZWsoc2VlaykgLT4gU2V0cyB0aGUgc2VlayBwb3NpdGlvbiBvZiB0aGUgZmlyc3Qgc291bmQgbm9kZS5cbiAgICAgKiAgIHNlZWsoc2VlaywgaWQpIC0+IFNldHMgdGhlIHNlZWsgcG9zaXRpb24gb2YgcGFzc2VkIHNvdW5kIGlkLlxuICAgICAqIEByZXR1cm4ge0hvd2wvTnVtYmVyfSBSZXR1cm5zIHNlbGYgb3IgdGhlIGN1cnJlbnQgc2VlayBwb3NpdGlvbi5cbiAgICAgKi9cbiAgICBzZWVrOiBmdW5jdGlvbigpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcbiAgICAgIHZhciBhcmdzID0gYXJndW1lbnRzO1xuICAgICAgdmFyIHNlZWssIGlkO1xuXG4gICAgICAvLyBEZXRlcm1pbmUgdGhlIHZhbHVlcyBiYXNlZCBvbiBhcmd1bWVudHMuXG4gICAgICBpZiAoYXJncy5sZW5ndGggPT09IDApIHtcbiAgICAgICAgLy8gV2Ugd2lsbCBzaW1wbHkgcmV0dXJuIHRoZSBjdXJyZW50IHBvc2l0aW9uIG9mIHRoZSBmaXJzdCBub2RlLlxuICAgICAgICBpZiAoc2VsZi5fc291bmRzLmxlbmd0aCkge1xuICAgICAgICAgIGlkID0gc2VsZi5fc291bmRzWzBdLl9pZDtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChhcmdzLmxlbmd0aCA9PT0gMSkge1xuICAgICAgICAvLyBGaXJzdCBjaGVjayBpZiB0aGlzIGlzIGFuIElELCBhbmQgaWYgbm90LCBhc3N1bWUgaXQgaXMgYSBuZXcgc2VlayBwb3NpdGlvbi5cbiAgICAgICAgdmFyIGlkcyA9IHNlbGYuX2dldFNvdW5kSWRzKCk7XG4gICAgICAgIHZhciBpbmRleCA9IGlkcy5pbmRleE9mKGFyZ3NbMF0pO1xuICAgICAgICBpZiAoaW5kZXggPj0gMCkge1xuICAgICAgICAgIGlkID0gcGFyc2VJbnQoYXJnc1swXSwgMTApO1xuICAgICAgICB9IGVsc2UgaWYgKHNlbGYuX3NvdW5kcy5sZW5ndGgpIHtcbiAgICAgICAgICBpZCA9IHNlbGYuX3NvdW5kc1swXS5faWQ7XG4gICAgICAgICAgc2VlayA9IHBhcnNlRmxvYXQoYXJnc1swXSk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoYXJncy5sZW5ndGggPT09IDIpIHtcbiAgICAgICAgc2VlayA9IHBhcnNlRmxvYXQoYXJnc1swXSk7XG4gICAgICAgIGlkID0gcGFyc2VJbnQoYXJnc1sxXSwgMTApO1xuICAgICAgfVxuXG4gICAgICAvLyBJZiB0aGVyZSBpcyBubyBJRCwgYmFpbCBvdXQuXG4gICAgICBpZiAodHlwZW9mIGlkID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICByZXR1cm4gMDtcbiAgICAgIH1cblxuICAgICAgLy8gSWYgdGhlIHNvdW5kIGhhc24ndCBsb2FkZWQsIGFkZCBpdCB0byB0aGUgbG9hZCBxdWV1ZSB0byBzZWVrIHdoZW4gY2FwYWJsZS5cbiAgICAgIGlmICh0eXBlb2Ygc2VlayA9PT0gJ251bWJlcicgJiYgKHNlbGYuX3N0YXRlICE9PSAnbG9hZGVkJyB8fCBzZWxmLl9wbGF5TG9jaykpIHtcbiAgICAgICAgc2VsZi5fcXVldWUucHVzaCh7XG4gICAgICAgICAgZXZlbnQ6ICdzZWVrJyxcbiAgICAgICAgICBhY3Rpb246IGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgc2VsZi5zZWVrLmFwcGx5KHNlbGYsIGFyZ3MpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSk7XG5cbiAgICAgICAgcmV0dXJuIHNlbGY7XG4gICAgICB9XG5cbiAgICAgIC8vIEdldCB0aGUgc291bmQuXG4gICAgICB2YXIgc291bmQgPSBzZWxmLl9zb3VuZEJ5SWQoaWQpO1xuXG4gICAgICBpZiAoc291bmQpIHtcbiAgICAgICAgaWYgKHR5cGVvZiBzZWVrID09PSAnbnVtYmVyJyAmJiBzZWVrID49IDApIHtcbiAgICAgICAgICAvLyBQYXVzZSB0aGUgc291bmQgYW5kIHVwZGF0ZSBwb3NpdGlvbiBmb3IgcmVzdGFydGluZyBwbGF5YmFjay5cbiAgICAgICAgICB2YXIgcGxheWluZyA9IHNlbGYucGxheWluZyhpZCk7XG4gICAgICAgICAgaWYgKHBsYXlpbmcpIHtcbiAgICAgICAgICAgIHNlbGYucGF1c2UoaWQsIHRydWUpO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIC8vIE1vdmUgdGhlIHBvc2l0aW9uIG9mIHRoZSB0cmFjayBhbmQgY2FuY2VsIHRpbWVyLlxuICAgICAgICAgIHNvdW5kLl9zZWVrID0gc2VlaztcbiAgICAgICAgICBzb3VuZC5fZW5kZWQgPSBmYWxzZTtcbiAgICAgICAgICBzZWxmLl9jbGVhclRpbWVyKGlkKTtcblxuICAgICAgICAgIC8vIFVwZGF0ZSB0aGUgc2VlayBwb3NpdGlvbiBmb3IgSFRNTDUgQXVkaW8uXG4gICAgICAgICAgaWYgKCFzZWxmLl93ZWJBdWRpbyAmJiBzb3VuZC5fbm9kZSAmJiAhaXNOYU4oc291bmQuX25vZGUuZHVyYXRpb24pKSB7XG4gICAgICAgICAgICBzb3VuZC5fbm9kZS5jdXJyZW50VGltZSA9IHNlZWs7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgLy8gU2VlayBhbmQgZW1pdCB3aGVuIHJlYWR5LlxuICAgICAgICAgIHZhciBzZWVrQW5kRW1pdCA9IGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgLy8gUmVzdGFydCB0aGUgcGxheWJhY2sgaWYgdGhlIHNvdW5kIHdhcyBwbGF5aW5nLlxuICAgICAgICAgICAgaWYgKHBsYXlpbmcpIHtcbiAgICAgICAgICAgICAgc2VsZi5wbGF5KGlkLCB0cnVlKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgc2VsZi5fZW1pdCgnc2VlaycsIGlkKTtcbiAgICAgICAgICB9O1xuXG4gICAgICAgICAgLy8gV2FpdCBmb3IgdGhlIHBsYXkgbG9jayB0byBiZSB1bnNldCBiZWZvcmUgZW1pdHRpbmcgKEhUTUw1IEF1ZGlvKS5cbiAgICAgICAgICBpZiAocGxheWluZyAmJiAhc2VsZi5fd2ViQXVkaW8pIHtcbiAgICAgICAgICAgIHZhciBlbWl0U2VlayA9IGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgICBpZiAoIXNlbGYuX3BsYXlMb2NrKSB7XG4gICAgICAgICAgICAgICAgc2Vla0FuZEVtaXQoKTtcbiAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBzZXRUaW1lb3V0KGVtaXRTZWVrLCAwKTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIHNldFRpbWVvdXQoZW1pdFNlZWssIDApO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBzZWVrQW5kRW1pdCgpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBpZiAoc2VsZi5fd2ViQXVkaW8pIHtcbiAgICAgICAgICAgIHZhciByZWFsVGltZSA9IHNlbGYucGxheWluZyhpZCkgPyBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lIC0gc291bmQuX3BsYXlTdGFydCA6IDA7XG4gICAgICAgICAgICB2YXIgcmF0ZVNlZWsgPSBzb3VuZC5fcmF0ZVNlZWsgPyBzb3VuZC5fcmF0ZVNlZWsgLSBzb3VuZC5fc2VlayA6IDA7XG4gICAgICAgICAgICByZXR1cm4gc291bmQuX3NlZWsgKyAocmF0ZVNlZWsgKyByZWFsVGltZSAqIE1hdGguYWJzKHNvdW5kLl9yYXRlKSk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHJldHVybiBzb3VuZC5fbm9kZS5jdXJyZW50VGltZTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIENoZWNrIGlmIGEgc3BlY2lmaWMgc291bmQgaXMgY3VycmVudGx5IHBsYXlpbmcgb3Igbm90IChpZiBpZCBpcyBwcm92aWRlZCksIG9yIGNoZWNrIGlmIGF0IGxlYXN0IG9uZSBvZiB0aGUgc291bmRzIGluIHRoZSBncm91cCBpcyBwbGF5aW5nIG9yIG5vdC5cbiAgICAgKiBAcGFyYW0gIHtOdW1iZXJ9ICBpZCBUaGUgc291bmQgaWQgdG8gY2hlY2suIElmIG5vbmUgaXMgcGFzc2VkLCB0aGUgd2hvbGUgc291bmQgZ3JvdXAgaXMgY2hlY2tlZC5cbiAgICAgKiBAcmV0dXJuIHtCb29sZWFufSBUcnVlIGlmIHBsYXlpbmcgYW5kIGZhbHNlIGlmIG5vdC5cbiAgICAgKi9cbiAgICBwbGF5aW5nOiBmdW5jdGlvbihpZCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuXG4gICAgICAvLyBDaGVjayB0aGUgcGFzc2VkIHNvdW5kIElEIChpZiBhbnkpLlxuICAgICAgaWYgKHR5cGVvZiBpZCA9PT0gJ251bWJlcicpIHtcbiAgICAgICAgdmFyIHNvdW5kID0gc2VsZi5fc291bmRCeUlkKGlkKTtcbiAgICAgICAgcmV0dXJuIHNvdW5kID8gIXNvdW5kLl9wYXVzZWQgOiBmYWxzZTtcbiAgICAgIH1cblxuICAgICAgLy8gT3RoZXJ3aXNlLCBsb29wIHRocm91Z2ggYWxsIHNvdW5kcyBhbmQgY2hlY2sgaWYgYW55IGFyZSBwbGF5aW5nLlxuICAgICAgZm9yICh2YXIgaT0wOyBpPHNlbGYuX3NvdW5kcy5sZW5ndGg7IGkrKykge1xuICAgICAgICBpZiAoIXNlbGYuX3NvdW5kc1tpXS5fcGF1c2VkKSB7XG4gICAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBHZXQgdGhlIGR1cmF0aW9uIG9mIHRoaXMgc291bmQuIFBhc3NpbmcgYSBzb3VuZCBpZCB3aWxsIHJldHVybiB0aGUgc3ByaXRlIGR1cmF0aW9uLlxuICAgICAqIEBwYXJhbSAge051bWJlcn0gaWQgVGhlIHNvdW5kIGlkIHRvIGNoZWNrLiBJZiBub25lIGlzIHBhc3NlZCwgcmV0dXJuIGZ1bGwgc291cmNlIGR1cmF0aW9uLlxuICAgICAqIEByZXR1cm4ge051bWJlcn0gQXVkaW8gZHVyYXRpb24gaW4gc2Vjb25kcy5cbiAgICAgKi9cbiAgICBkdXJhdGlvbjogZnVuY3Rpb24oaWQpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcbiAgICAgIHZhciBkdXJhdGlvbiA9IHNlbGYuX2R1cmF0aW9uO1xuXG4gICAgICAvLyBJZiB3ZSBwYXNzIGFuIElELCBnZXQgdGhlIHNvdW5kIGFuZCByZXR1cm4gdGhlIHNwcml0ZSBsZW5ndGguXG4gICAgICB2YXIgc291bmQgPSBzZWxmLl9zb3VuZEJ5SWQoaWQpO1xuICAgICAgaWYgKHNvdW5kKSB7XG4gICAgICAgIGR1cmF0aW9uID0gc2VsZi5fc3ByaXRlW3NvdW5kLl9zcHJpdGVdWzFdIC8gMTAwMDtcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIGR1cmF0aW9uO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBSZXR1cm5zIHRoZSBjdXJyZW50IGxvYWRlZCBzdGF0ZSBvZiB0aGlzIEhvd2wuXG4gICAgICogQHJldHVybiB7U3RyaW5nfSAndW5sb2FkZWQnLCAnbG9hZGluZycsICdsb2FkZWQnXG4gICAgICovXG4gICAgc3RhdGU6IGZ1bmN0aW9uKCkge1xuICAgICAgcmV0dXJuIHRoaXMuX3N0YXRlO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBVbmxvYWQgYW5kIGRlc3Ryb3kgdGhlIGN1cnJlbnQgSG93bCBvYmplY3QuXG4gICAgICogVGhpcyB3aWxsIGltbWVkaWF0ZWx5IHN0b3AgYWxsIHNvdW5kIGluc3RhbmNlcyBhdHRhY2hlZCB0byB0aGlzIGdyb3VwLlxuICAgICAqL1xuICAgIHVubG9hZDogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAgIC8vIFN0b3AgcGxheWluZyBhbnkgYWN0aXZlIHNvdW5kcy5cbiAgICAgIHZhciBzb3VuZHMgPSBzZWxmLl9zb3VuZHM7XG4gICAgICBmb3IgKHZhciBpPTA7IGk8c291bmRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIC8vIFN0b3AgdGhlIHNvdW5kIGlmIGl0IGlzIGN1cnJlbnRseSBwbGF5aW5nLlxuICAgICAgICBpZiAoIXNvdW5kc1tpXS5fcGF1c2VkKSB7XG4gICAgICAgICAgc2VsZi5zdG9wKHNvdW5kc1tpXS5faWQpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gUmVtb3ZlIHRoZSBzb3VyY2Ugb3IgZGlzY29ubmVjdC5cbiAgICAgICAgaWYgKCFzZWxmLl93ZWJBdWRpbykge1xuICAgICAgICAgIC8vIFNldCB0aGUgc291cmNlIHRvIDAtc2Vjb25kIHNpbGVuY2UgdG8gc3RvcCBhbnkgZG93bmxvYWRpbmcgKGV4Y2VwdCBpbiBJRSkuXG4gICAgICAgICAgc2VsZi5fY2xlYXJTb3VuZChzb3VuZHNbaV0uX25vZGUpO1xuXG4gICAgICAgICAgLy8gUmVtb3ZlIGFueSBldmVudCBsaXN0ZW5lcnMuXG4gICAgICAgICAgc291bmRzW2ldLl9ub2RlLnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2Vycm9yJywgc291bmRzW2ldLl9lcnJvckZuLCBmYWxzZSk7XG4gICAgICAgICAgc291bmRzW2ldLl9ub2RlLnJlbW92ZUV2ZW50TGlzdGVuZXIoSG93bGVyLl9jYW5QbGF5RXZlbnQsIHNvdW5kc1tpXS5fbG9hZEZuLCBmYWxzZSk7XG4gICAgICAgICAgc291bmRzW2ldLl9ub2RlLnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2VuZGVkJywgc291bmRzW2ldLl9lbmRGbiwgZmFsc2UpO1xuXG4gICAgICAgICAgLy8gUmVsZWFzZSB0aGUgQXVkaW8gb2JqZWN0IGJhY2sgdG8gdGhlIHBvb2wuXG4gICAgICAgICAgSG93bGVyLl9yZWxlYXNlSHRtbDVBdWRpbyhzb3VuZHNbaV0uX25vZGUpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gRW1wdHkgb3V0IGFsbCBvZiB0aGUgbm9kZXMuXG4gICAgICAgIGRlbGV0ZSBzb3VuZHNbaV0uX25vZGU7XG5cbiAgICAgICAgLy8gTWFrZSBzdXJlIGFsbCB0aW1lcnMgYXJlIGNsZWFyZWQgb3V0LlxuICAgICAgICBzZWxmLl9jbGVhclRpbWVyKHNvdW5kc1tpXS5faWQpO1xuICAgICAgfVxuXG4gICAgICAvLyBSZW1vdmUgdGhlIHJlZmVyZW5jZXMgaW4gdGhlIGdsb2JhbCBIb3dsZXIgb2JqZWN0LlxuICAgICAgdmFyIGluZGV4ID0gSG93bGVyLl9ob3dscy5pbmRleE9mKHNlbGYpO1xuICAgICAgaWYgKGluZGV4ID49IDApIHtcbiAgICAgICAgSG93bGVyLl9ob3dscy5zcGxpY2UoaW5kZXgsIDEpO1xuICAgICAgfVxuXG4gICAgICAvLyBEZWxldGUgdGhpcyBzb3VuZCBmcm9tIHRoZSBjYWNoZSAoaWYgbm8gb3RoZXIgSG93bCBpcyB1c2luZyBpdCkuXG4gICAgICB2YXIgcmVtQ2FjaGUgPSB0cnVlO1xuICAgICAgZm9yIChpPTA7IGk8SG93bGVyLl9ob3dscy5sZW5ndGg7IGkrKykge1xuICAgICAgICBpZiAoSG93bGVyLl9ob3dsc1tpXS5fc3JjID09PSBzZWxmLl9zcmMgfHwgc2VsZi5fc3JjLmluZGV4T2YoSG93bGVyLl9ob3dsc1tpXS5fc3JjKSA+PSAwKSB7XG4gICAgICAgICAgcmVtQ2FjaGUgPSBmYWxzZTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBpZiAoY2FjaGUgJiYgcmVtQ2FjaGUpIHtcbiAgICAgICAgZGVsZXRlIGNhY2hlW3NlbGYuX3NyY107XG4gICAgICB9XG5cbiAgICAgIC8vIENsZWFyIGdsb2JhbCBlcnJvcnMuXG4gICAgICBIb3dsZXIubm9BdWRpbyA9IGZhbHNlO1xuXG4gICAgICAvLyBDbGVhciBvdXQgYHNlbGZgLlxuICAgICAgc2VsZi5fc3RhdGUgPSAndW5sb2FkZWQnO1xuICAgICAgc2VsZi5fc291bmRzID0gW107XG4gICAgICBzZWxmID0gbnVsbDtcblxuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIExpc3RlbiB0byBhIGN1c3RvbSBldmVudC5cbiAgICAgKiBAcGFyYW0gIHtTdHJpbmd9ICAgZXZlbnQgRXZlbnQgbmFtZS5cbiAgICAgKiBAcGFyYW0gIHtGdW5jdGlvbn0gZm4gICAgTGlzdGVuZXIgdG8gY2FsbC5cbiAgICAgKiBAcGFyYW0gIHtOdW1iZXJ9ICAgaWQgICAgKG9wdGlvbmFsKSBPbmx5IGxpc3RlbiB0byBldmVudHMgZm9yIHRoaXMgc291bmQuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSAgIG9uY2UgIChJTlRFUk5BTCkgTWFya3MgZXZlbnQgdG8gZmlyZSBvbmx5IG9uY2UuXG4gICAgICogQHJldHVybiB7SG93bH1cbiAgICAgKi9cbiAgICBvbjogZnVuY3Rpb24oZXZlbnQsIGZuLCBpZCwgb25jZSkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuICAgICAgdmFyIGV2ZW50cyA9IHNlbGZbJ19vbicgKyBldmVudF07XG5cbiAgICAgIGlmICh0eXBlb2YgZm4gPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgZXZlbnRzLnB1c2gob25jZSA/IHtpZDogaWQsIGZuOiBmbiwgb25jZTogb25jZX0gOiB7aWQ6IGlkLCBmbjogZm59KTtcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIFJlbW92ZSBhIGN1c3RvbSBldmVudC4gQ2FsbCB3aXRob3V0IHBhcmFtZXRlcnMgdG8gcmVtb3ZlIGFsbCBldmVudHMuXG4gICAgICogQHBhcmFtICB7U3RyaW5nfSAgIGV2ZW50IEV2ZW50IG5hbWUuXG4gICAgICogQHBhcmFtICB7RnVuY3Rpb259IGZuICAgIExpc3RlbmVyIHRvIHJlbW92ZS4gTGVhdmUgZW1wdHkgdG8gcmVtb3ZlIGFsbC5cbiAgICAgKiBAcGFyYW0gIHtOdW1iZXJ9ICAgaWQgICAgKG9wdGlvbmFsKSBPbmx5IHJlbW92ZSBldmVudHMgZm9yIHRoaXMgc291bmQuXG4gICAgICogQHJldHVybiB7SG93bH1cbiAgICAgKi9cbiAgICBvZmY6IGZ1bmN0aW9uKGV2ZW50LCBmbiwgaWQpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcbiAgICAgIHZhciBldmVudHMgPSBzZWxmWydfb24nICsgZXZlbnRdO1xuICAgICAgdmFyIGkgPSAwO1xuXG4gICAgICAvLyBBbGxvdyBwYXNzaW5nIGp1c3QgYW4gZXZlbnQgYW5kIElELlxuICAgICAgaWYgKHR5cGVvZiBmbiA9PT0gJ251bWJlcicpIHtcbiAgICAgICAgaWQgPSBmbjtcbiAgICAgICAgZm4gPSBudWxsO1xuICAgICAgfVxuXG4gICAgICBpZiAoZm4gfHwgaWQpIHtcbiAgICAgICAgLy8gTG9vcCB0aHJvdWdoIGV2ZW50IHN0b3JlIGFuZCByZW1vdmUgdGhlIHBhc3NlZCBmdW5jdGlvbi5cbiAgICAgICAgZm9yIChpPTA7IGk8ZXZlbnRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgdmFyIGlzSWQgPSAoaWQgPT09IGV2ZW50c1tpXS5pZCk7XG4gICAgICAgICAgaWYgKGZuID09PSBldmVudHNbaV0uZm4gJiYgaXNJZCB8fCAhZm4gJiYgaXNJZCkge1xuICAgICAgICAgICAgZXZlbnRzLnNwbGljZShpLCAxKTtcbiAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChldmVudCkge1xuICAgICAgICAvLyBDbGVhciBvdXQgYWxsIGV2ZW50cyBvZiB0aGlzIHR5cGUuXG4gICAgICAgIHNlbGZbJ19vbicgKyBldmVudF0gPSBbXTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIENsZWFyIG91dCBhbGwgZXZlbnRzIG9mIGV2ZXJ5IHR5cGUuXG4gICAgICAgIHZhciBrZXlzID0gT2JqZWN0LmtleXMoc2VsZik7XG4gICAgICAgIGZvciAoaT0wOyBpPGtleXMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICBpZiAoKGtleXNbaV0uaW5kZXhPZignX29uJykgPT09IDApICYmIEFycmF5LmlzQXJyYXkoc2VsZltrZXlzW2ldXSkpIHtcbiAgICAgICAgICAgIHNlbGZba2V5c1tpXV0gPSBbXTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIExpc3RlbiB0byBhIGN1c3RvbSBldmVudCBhbmQgcmVtb3ZlIGl0IG9uY2UgZmlyZWQuXG4gICAgICogQHBhcmFtICB7U3RyaW5nfSAgIGV2ZW50IEV2ZW50IG5hbWUuXG4gICAgICogQHBhcmFtICB7RnVuY3Rpb259IGZuICAgIExpc3RlbmVyIHRvIGNhbGwuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSAgIGlkICAgIChvcHRpb25hbCkgT25seSBsaXN0ZW4gdG8gZXZlbnRzIGZvciB0aGlzIHNvdW5kLlxuICAgICAqIEByZXR1cm4ge0hvd2x9XG4gICAgICovXG4gICAgb25jZTogZnVuY3Rpb24oZXZlbnQsIGZuLCBpZCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuXG4gICAgICAvLyBTZXR1cCB0aGUgZXZlbnQgbGlzdGVuZXIuXG4gICAgICBzZWxmLm9uKGV2ZW50LCBmbiwgaWQsIDEpO1xuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogRW1pdCBhbGwgZXZlbnRzIG9mIGEgc3BlY2lmaWMgdHlwZSBhbmQgcGFzcyB0aGUgc291bmQgaWQuXG4gICAgICogQHBhcmFtICB7U3RyaW5nfSBldmVudCBFdmVudCBuYW1lLlxuICAgICAqIEBwYXJhbSAge051bWJlcn0gaWQgICAgU291bmQgSUQuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSBtc2cgICBNZXNzYWdlIHRvIGdvIHdpdGggZXZlbnQuXG4gICAgICogQHJldHVybiB7SG93bH1cbiAgICAgKi9cbiAgICBfZW1pdDogZnVuY3Rpb24oZXZlbnQsIGlkLCBtc2cpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcbiAgICAgIHZhciBldmVudHMgPSBzZWxmWydfb24nICsgZXZlbnRdO1xuXG4gICAgICAvLyBMb29wIHRocm91Z2ggZXZlbnQgc3RvcmUgYW5kIGZpcmUgYWxsIGZ1bmN0aW9ucy5cbiAgICAgIGZvciAodmFyIGk9ZXZlbnRzLmxlbmd0aC0xOyBpPj0wOyBpLS0pIHtcbiAgICAgICAgLy8gT25seSBmaXJlIHRoZSBsaXN0ZW5lciBpZiB0aGUgY29ycmVjdCBJRCBpcyB1c2VkLlxuICAgICAgICBpZiAoIWV2ZW50c1tpXS5pZCB8fCBldmVudHNbaV0uaWQgPT09IGlkIHx8IGV2ZW50ID09PSAnbG9hZCcpIHtcbiAgICAgICAgICBzZXRUaW1lb3V0KGZ1bmN0aW9uKGZuKSB7XG4gICAgICAgICAgICBmbi5jYWxsKHRoaXMsIGlkLCBtc2cpO1xuICAgICAgICAgIH0uYmluZChzZWxmLCBldmVudHNbaV0uZm4pLCAwKTtcblxuICAgICAgICAgIC8vIElmIHRoaXMgZXZlbnQgd2FzIHNldHVwIHdpdGggYG9uY2VgLCByZW1vdmUgaXQuXG4gICAgICAgICAgaWYgKGV2ZW50c1tpXS5vbmNlKSB7XG4gICAgICAgICAgICBzZWxmLm9mZihldmVudCwgZXZlbnRzW2ldLmZuLCBldmVudHNbaV0uaWQpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBQYXNzIHRoZSBldmVudCB0eXBlIGludG8gbG9hZCBxdWV1ZSBzbyB0aGF0IGl0IGNhbiBjb250aW51ZSBzdGVwcGluZy5cbiAgICAgIHNlbGYuX2xvYWRRdWV1ZShldmVudCk7XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBRdWV1ZSBvZiBhY3Rpb25zIGluaXRpYXRlZCBiZWZvcmUgdGhlIHNvdW5kIGhhcyBsb2FkZWQuXG4gICAgICogVGhlc2Ugd2lsbCBiZSBjYWxsZWQgaW4gc2VxdWVuY2UsIHdpdGggdGhlIG5leHQgb25seSBmaXJpbmdcbiAgICAgKiBhZnRlciB0aGUgcHJldmlvdXMgaGFzIGZpbmlzaGVkIGV4ZWN1dGluZyAoZXZlbiBpZiBhc3luYyBsaWtlIHBsYXkpLlxuICAgICAqIEByZXR1cm4ge0hvd2x9XG4gICAgICovXG4gICAgX2xvYWRRdWV1ZTogZnVuY3Rpb24oZXZlbnQpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcblxuICAgICAgaWYgKHNlbGYuX3F1ZXVlLmxlbmd0aCA+IDApIHtcbiAgICAgICAgdmFyIHRhc2sgPSBzZWxmLl9xdWV1ZVswXTtcblxuICAgICAgICAvLyBSZW1vdmUgdGhpcyB0YXNrIGlmIGEgbWF0Y2hpbmcgZXZlbnQgd2FzIHBhc3NlZC5cbiAgICAgICAgaWYgKHRhc2suZXZlbnQgPT09IGV2ZW50KSB7XG4gICAgICAgICAgc2VsZi5fcXVldWUuc2hpZnQoKTtcbiAgICAgICAgICBzZWxmLl9sb2FkUXVldWUoKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFJ1biB0aGUgdGFzayBpZiBubyBldmVudCB0eXBlIGlzIHBhc3NlZC5cbiAgICAgICAgaWYgKCFldmVudCkge1xuICAgICAgICAgIHRhc2suYWN0aW9uKCk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIEZpcmVkIHdoZW4gcGxheWJhY2sgZW5kcyBhdCB0aGUgZW5kIG9mIHRoZSBkdXJhdGlvbi5cbiAgICAgKiBAcGFyYW0gIHtTb3VuZH0gc291bmQgVGhlIHNvdW5kIG9iamVjdCB0byB3b3JrIHdpdGguXG4gICAgICogQHJldHVybiB7SG93bH1cbiAgICAgKi9cbiAgICBfZW5kZWQ6IGZ1bmN0aW9uKHNvdW5kKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgc3ByaXRlID0gc291bmQuX3Nwcml0ZTtcblxuICAgICAgLy8gSWYgd2UgYXJlIHVzaW5nIElFIGFuZCB0aGVyZSB3YXMgbmV0d29yayBsYXRlbmN5IHdlIG1heSBiZSBjbGlwcGluZ1xuICAgICAgLy8gYXVkaW8gYmVmb3JlIGl0IGNvbXBsZXRlcyBwbGF5aW5nLiBMZXRzIGNoZWNrIHRoZSBub2RlIHRvIG1ha2Ugc3VyZSBpdFxuICAgICAgLy8gYmVsaWV2ZXMgaXQgaGFzIGNvbXBsZXRlZCwgYmVmb3JlIGVuZGluZyB0aGUgcGxheWJhY2suXG4gICAgICBpZiAoIXNlbGYuX3dlYkF1ZGlvICYmIHNvdW5kLl9ub2RlICYmICFzb3VuZC5fbm9kZS5wYXVzZWQgJiYgIXNvdW5kLl9ub2RlLmVuZGVkICYmIHNvdW5kLl9ub2RlLmN1cnJlbnRUaW1lIDwgc291bmQuX3N0b3ApIHtcbiAgICAgICAgc2V0VGltZW91dChzZWxmLl9lbmRlZC5iaW5kKHNlbGYsIHNvdW5kKSwgMTAwKTtcbiAgICAgICAgcmV0dXJuIHNlbGY7XG4gICAgICB9XG5cbiAgICAgIC8vIFNob3VsZCB0aGlzIHNvdW5kIGxvb3A/XG4gICAgICB2YXIgbG9vcCA9ICEhKHNvdW5kLl9sb29wIHx8IHNlbGYuX3Nwcml0ZVtzcHJpdGVdWzJdKTtcblxuICAgICAgLy8gRmlyZSB0aGUgZW5kZWQgZXZlbnQuXG4gICAgICBzZWxmLl9lbWl0KCdlbmQnLCBzb3VuZC5faWQpO1xuXG4gICAgICAvLyBSZXN0YXJ0IHRoZSBwbGF5YmFjayBmb3IgSFRNTDUgQXVkaW8gbG9vcC5cbiAgICAgIGlmICghc2VsZi5fd2ViQXVkaW8gJiYgbG9vcCkge1xuICAgICAgICBzZWxmLnN0b3Aoc291bmQuX2lkLCB0cnVlKS5wbGF5KHNvdW5kLl9pZCk7XG4gICAgICB9XG5cbiAgICAgIC8vIFJlc3RhcnQgdGhpcyB0aW1lciBpZiBvbiBhIFdlYiBBdWRpbyBsb29wLlxuICAgICAgaWYgKHNlbGYuX3dlYkF1ZGlvICYmIGxvb3ApIHtcbiAgICAgICAgc2VsZi5fZW1pdCgncGxheScsIHNvdW5kLl9pZCk7XG4gICAgICAgIHNvdW5kLl9zZWVrID0gc291bmQuX3N0YXJ0IHx8IDA7XG4gICAgICAgIHNvdW5kLl9yYXRlU2VlayA9IDA7XG4gICAgICAgIHNvdW5kLl9wbGF5U3RhcnQgPSBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lO1xuXG4gICAgICAgIHZhciB0aW1lb3V0ID0gKChzb3VuZC5fc3RvcCAtIHNvdW5kLl9zdGFydCkgKiAxMDAwKSAvIE1hdGguYWJzKHNvdW5kLl9yYXRlKTtcbiAgICAgICAgc2VsZi5fZW5kVGltZXJzW3NvdW5kLl9pZF0gPSBzZXRUaW1lb3V0KHNlbGYuX2VuZGVkLmJpbmQoc2VsZiwgc291bmQpLCB0aW1lb3V0KTtcbiAgICAgIH1cblxuICAgICAgLy8gTWFyayB0aGUgbm9kZSBhcyBwYXVzZWQuXG4gICAgICBpZiAoc2VsZi5fd2ViQXVkaW8gJiYgIWxvb3ApIHtcbiAgICAgICAgc291bmQuX3BhdXNlZCA9IHRydWU7XG4gICAgICAgIHNvdW5kLl9lbmRlZCA9IHRydWU7XG4gICAgICAgIHNvdW5kLl9zZWVrID0gc291bmQuX3N0YXJ0IHx8IDA7XG4gICAgICAgIHNvdW5kLl9yYXRlU2VlayA9IDA7XG4gICAgICAgIHNlbGYuX2NsZWFyVGltZXIoc291bmQuX2lkKTtcblxuICAgICAgICAvLyBDbGVhbiB1cCB0aGUgYnVmZmVyIHNvdXJjZS5cbiAgICAgICAgc2VsZi5fY2xlYW5CdWZmZXIoc291bmQuX25vZGUpO1xuXG4gICAgICAgIC8vIEF0dGVtcHQgdG8gYXV0by1zdXNwZW5kIEF1ZGlvQ29udGV4dCBpZiBubyBzb3VuZHMgYXJlIHN0aWxsIHBsYXlpbmcuXG4gICAgICAgIEhvd2xlci5fYXV0b1N1c3BlbmQoKTtcbiAgICAgIH1cblxuICAgICAgLy8gV2hlbiB1c2luZyBhIHNwcml0ZSwgZW5kIHRoZSB0cmFjay5cbiAgICAgIGlmICghc2VsZi5fd2ViQXVkaW8gJiYgIWxvb3ApIHtcbiAgICAgICAgc2VsZi5zdG9wKHNvdW5kLl9pZCwgdHJ1ZSk7XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBDbGVhciB0aGUgZW5kIHRpbWVyIGZvciBhIHNvdW5kIHBsYXliYWNrLlxuICAgICAqIEBwYXJhbSAge051bWJlcn0gaWQgVGhlIHNvdW5kIElELlxuICAgICAqIEByZXR1cm4ge0hvd2x9XG4gICAgICovXG4gICAgX2NsZWFyVGltZXI6IGZ1bmN0aW9uKGlkKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAgIGlmIChzZWxmLl9lbmRUaW1lcnNbaWRdKSB7XG4gICAgICAgIC8vIENsZWFyIHRoZSB0aW1lb3V0IG9yIHJlbW92ZSB0aGUgZW5kZWQgbGlzdGVuZXIuXG4gICAgICAgIGlmICh0eXBlb2Ygc2VsZi5fZW5kVGltZXJzW2lkXSAhPT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICAgIGNsZWFyVGltZW91dChzZWxmLl9lbmRUaW1lcnNbaWRdKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB2YXIgc291bmQgPSBzZWxmLl9zb3VuZEJ5SWQoaWQpO1xuICAgICAgICAgIGlmIChzb3VuZCAmJiBzb3VuZC5fbm9kZSkge1xuICAgICAgICAgICAgc291bmQuX25vZGUucmVtb3ZlRXZlbnRMaXN0ZW5lcignZW5kZWQnLCBzZWxmLl9lbmRUaW1lcnNbaWRdLCBmYWxzZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgZGVsZXRlIHNlbGYuX2VuZFRpbWVyc1tpZF07XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBSZXR1cm4gdGhlIHNvdW5kIGlkZW50aWZpZWQgYnkgdGhpcyBJRCwgb3IgcmV0dXJuIG51bGwuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSBpZCBTb3VuZCBJRFxuICAgICAqIEByZXR1cm4ge09iamVjdH0gICAgU291bmQgb2JqZWN0IG9yIG51bGwuXG4gICAgICovXG4gICAgX3NvdW5kQnlJZDogZnVuY3Rpb24oaWQpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcblxuICAgICAgLy8gTG9vcCB0aHJvdWdoIGFsbCBzb3VuZHMgYW5kIGZpbmQgdGhlIG9uZSB3aXRoIHRoaXMgSUQuXG4gICAgICBmb3IgKHZhciBpPTA7IGk8c2VsZi5fc291bmRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIGlmIChpZCA9PT0gc2VsZi5fc291bmRzW2ldLl9pZCkge1xuICAgICAgICAgIHJldHVybiBzZWxmLl9zb3VuZHNbaV07XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIFJldHVybiBhbiBpbmFjdGl2ZSBzb3VuZCBmcm9tIHRoZSBwb29sIG9yIGNyZWF0ZSBhIG5ldyBvbmUuXG4gICAgICogQHJldHVybiB7U291bmR9IFNvdW5kIHBsYXliYWNrIG9iamVjdC5cbiAgICAgKi9cbiAgICBfaW5hY3RpdmVTb3VuZDogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAgIHNlbGYuX2RyYWluKCk7XG5cbiAgICAgIC8vIEZpbmQgdGhlIGZpcnN0IGluYWN0aXZlIG5vZGUgdG8gcmVjeWNsZS5cbiAgICAgIGZvciAodmFyIGk9MDsgaTxzZWxmLl9zb3VuZHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgaWYgKHNlbGYuX3NvdW5kc1tpXS5fZW5kZWQpIHtcbiAgICAgICAgICByZXR1cm4gc2VsZi5fc291bmRzW2ldLnJlc2V0KCk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLy8gSWYgbm8gaW5hY3RpdmUgbm9kZSB3YXMgZm91bmQsIGNyZWF0ZSBhIG5ldyBvbmUuXG4gICAgICByZXR1cm4gbmV3IFNvdW5kKHNlbGYpO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBEcmFpbiBleGNlc3MgaW5hY3RpdmUgc291bmRzIGZyb20gdGhlIHBvb2wuXG4gICAgICovXG4gICAgX2RyYWluOiBmdW5jdGlvbigpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcbiAgICAgIHZhciBsaW1pdCA9IHNlbGYuX3Bvb2w7XG4gICAgICB2YXIgY250ID0gMDtcbiAgICAgIHZhciBpID0gMDtcblxuICAgICAgLy8gSWYgdGhlcmUgYXJlIGxlc3Mgc291bmRzIHRoYW4gdGhlIG1heCBwb29sIHNpemUsIHdlIGFyZSBkb25lLlxuICAgICAgaWYgKHNlbGYuX3NvdW5kcy5sZW5ndGggPCBsaW1pdCkge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIC8vIENvdW50IHRoZSBudW1iZXIgb2YgaW5hY3RpdmUgc291bmRzLlxuICAgICAgZm9yIChpPTA7IGk8c2VsZi5fc291bmRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIGlmIChzZWxmLl9zb3VuZHNbaV0uX2VuZGVkKSB7XG4gICAgICAgICAgY250Kys7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLy8gUmVtb3ZlIGV4Y2VzcyBpbmFjdGl2ZSBzb3VuZHMsIGdvaW5nIGluIHJldmVyc2Ugb3JkZXIuXG4gICAgICBmb3IgKGk9c2VsZi5fc291bmRzLmxlbmd0aCAtIDE7IGk+PTA7IGktLSkge1xuICAgICAgICBpZiAoY250IDw9IGxpbWl0KSB7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHNlbGYuX3NvdW5kc1tpXS5fZW5kZWQpIHtcbiAgICAgICAgICAvLyBEaXNjb25uZWN0IHRoZSBhdWRpbyBzb3VyY2Ugd2hlbiB1c2luZyBXZWIgQXVkaW8uXG4gICAgICAgICAgaWYgKHNlbGYuX3dlYkF1ZGlvICYmIHNlbGYuX3NvdW5kc1tpXS5fbm9kZSkge1xuICAgICAgICAgICAgc2VsZi5fc291bmRzW2ldLl9ub2RlLmRpc2Nvbm5lY3QoMCk7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgLy8gUmVtb3ZlIHNvdW5kcyB1bnRpbCB3ZSBoYXZlIHRoZSBwb29sIHNpemUuXG4gICAgICAgICAgc2VsZi5fc291bmRzLnNwbGljZShpLCAxKTtcbiAgICAgICAgICBjbnQtLTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBHZXQgYWxsIElEJ3MgZnJvbSB0aGUgc291bmRzIHBvb2wuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSBpZCBPbmx5IHJldHVybiBvbmUgSUQgaWYgb25lIGlzIHBhc3NlZC5cbiAgICAgKiBAcmV0dXJuIHtBcnJheX0gICAgQXJyYXkgb2YgSURzLlxuICAgICAqL1xuICAgIF9nZXRTb3VuZElkczogZnVuY3Rpb24oaWQpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcblxuICAgICAgaWYgKHR5cGVvZiBpZCA9PT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgdmFyIGlkcyA9IFtdO1xuICAgICAgICBmb3IgKHZhciBpPTA7IGk8c2VsZi5fc291bmRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgaWRzLnB1c2goc2VsZi5fc291bmRzW2ldLl9pZCk7XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gaWRzO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgcmV0dXJuIFtpZF07XG4gICAgICB9XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIExvYWQgdGhlIHNvdW5kIGJhY2sgaW50byB0aGUgYnVmZmVyIHNvdXJjZS5cbiAgICAgKiBAcGFyYW0gIHtTb3VuZH0gc291bmQgVGhlIHNvdW5kIG9iamVjdCB0byB3b3JrIHdpdGguXG4gICAgICogQHJldHVybiB7SG93bH1cbiAgICAgKi9cbiAgICBfcmVmcmVzaEJ1ZmZlcjogZnVuY3Rpb24oc291bmQpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcblxuICAgICAgLy8gU2V0dXAgdGhlIGJ1ZmZlciBzb3VyY2UgZm9yIHBsYXliYWNrLlxuICAgICAgc291bmQuX25vZGUuYnVmZmVyU291cmNlID0gSG93bGVyLmN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIHNvdW5kLl9ub2RlLmJ1ZmZlclNvdXJjZS5idWZmZXIgPSBjYWNoZVtzZWxmLl9zcmNdO1xuXG4gICAgICAvLyBDb25uZWN0IHRvIHRoZSBjb3JyZWN0IG5vZGUuXG4gICAgICBpZiAoc291bmQuX3Bhbm5lcikge1xuICAgICAgICBzb3VuZC5fbm9kZS5idWZmZXJTb3VyY2UuY29ubmVjdChzb3VuZC5fcGFubmVyKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHNvdW5kLl9ub2RlLmJ1ZmZlclNvdXJjZS5jb25uZWN0KHNvdW5kLl9ub2RlKTtcbiAgICAgIH1cblxuICAgICAgLy8gU2V0dXAgbG9vcGluZyBhbmQgcGxheWJhY2sgcmF0ZS5cbiAgICAgIHNvdW5kLl9ub2RlLmJ1ZmZlclNvdXJjZS5sb29wID0gc291bmQuX2xvb3A7XG4gICAgICBpZiAoc291bmQuX2xvb3ApIHtcbiAgICAgICAgc291bmQuX25vZGUuYnVmZmVyU291cmNlLmxvb3BTdGFydCA9IHNvdW5kLl9zdGFydCB8fCAwO1xuICAgICAgICBzb3VuZC5fbm9kZS5idWZmZXJTb3VyY2UubG9vcEVuZCA9IHNvdW5kLl9zdG9wIHx8IDA7XG4gICAgICB9XG4gICAgICBzb3VuZC5fbm9kZS5idWZmZXJTb3VyY2UucGxheWJhY2tSYXRlLnNldFZhbHVlQXRUaW1lKHNvdW5kLl9yYXRlLCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lKTtcblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIFByZXZlbnQgbWVtb3J5IGxlYWtzIGJ5IGNsZWFuaW5nIHVwIHRoZSBidWZmZXIgc291cmNlIGFmdGVyIHBsYXliYWNrLlxuICAgICAqIEBwYXJhbSAge09iamVjdH0gbm9kZSBTb3VuZCdzIGF1ZGlvIG5vZGUgY29udGFpbmluZyB0aGUgYnVmZmVyIHNvdXJjZS5cbiAgICAgKiBAcmV0dXJuIHtIb3dsfVxuICAgICAqL1xuICAgIF9jbGVhbkJ1ZmZlcjogZnVuY3Rpb24obm9kZSkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuICAgICAgdmFyIGlzSU9TID0gSG93bGVyLl9uYXZpZ2F0b3IgJiYgSG93bGVyLl9uYXZpZ2F0b3IudmVuZG9yLmluZGV4T2YoJ0FwcGxlJykgPj0gMDtcblxuICAgICAgaWYgKCFub2RlLmJ1ZmZlclNvdXJjZSkge1xuICAgICAgICByZXR1cm4gc2VsZjtcbiAgICAgIH1cblxuICAgICAgaWYgKEhvd2xlci5fc2NyYXRjaEJ1ZmZlciAmJiBub2RlLmJ1ZmZlclNvdXJjZSkge1xuICAgICAgICBub2RlLmJ1ZmZlclNvdXJjZS5vbmVuZGVkID0gbnVsbDtcbiAgICAgICAgbm9kZS5idWZmZXJTb3VyY2UuZGlzY29ubmVjdCgwKTtcbiAgICAgICAgaWYgKGlzSU9TKSB7XG4gICAgICAgICAgdHJ5IHsgbm9kZS5idWZmZXJTb3VyY2UuYnVmZmVyID0gSG93bGVyLl9zY3JhdGNoQnVmZmVyOyB9IGNhdGNoKGUpIHt9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIG5vZGUuYnVmZmVyU291cmNlID0gbnVsbDtcblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIFNldCB0aGUgc291cmNlIHRvIGEgMC1zZWNvbmQgc2lsZW5jZSB0byBzdG9wIGFueSBkb3dubG9hZGluZyAoZXhjZXB0IGluIElFKS5cbiAgICAgKiBAcGFyYW0gIHtPYmplY3R9IG5vZGUgQXVkaW8gbm9kZSB0byBjbGVhci5cbiAgICAgKi9cbiAgICBfY2xlYXJTb3VuZDogZnVuY3Rpb24obm9kZSkge1xuICAgICAgdmFyIGNoZWNrSUUgPSAvTVNJRSB8VHJpZGVudFxcLy8udGVzdChIb3dsZXIuX25hdmlnYXRvciAmJiBIb3dsZXIuX25hdmlnYXRvci51c2VyQWdlbnQpO1xuICAgICAgaWYgKCFjaGVja0lFKSB7XG4gICAgICAgIG5vZGUuc3JjID0gJ2RhdGE6YXVkaW8vd2F2O2Jhc2U2NCxVa2xHUmlnQUFBQlhRVlpGWm0xMElCSUFBQUFCQUFFQVJLd0FBSWhZQVFBQ0FCQUFBQUJrWVhSaEFnQUFBQUVBJztcbiAgICAgIH1cbiAgICB9XG4gIH07XG5cbiAgLyoqIFNpbmdsZSBTb3VuZCBNZXRob2RzICoqL1xuICAvKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqL1xuXG4gIC8qKlxuICAgKiBTZXR1cCB0aGUgc291bmQgb2JqZWN0LCB3aGljaCBlYWNoIG5vZGUgYXR0YWNoZWQgdG8gYSBIb3dsIGdyb3VwIGlzIGNvbnRhaW5lZCBpbi5cbiAgICogQHBhcmFtIHtPYmplY3R9IGhvd2wgVGhlIEhvd2wgcGFyZW50IGdyb3VwLlxuICAgKi9cbiAgdmFyIFNvdW5kID0gZnVuY3Rpb24oaG93bCkge1xuICAgIHRoaXMuX3BhcmVudCA9IGhvd2w7XG4gICAgdGhpcy5pbml0KCk7XG4gIH07XG4gIFNvdW5kLnByb3RvdHlwZSA9IHtcbiAgICAvKipcbiAgICAgKiBJbml0aWFsaXplIGEgbmV3IFNvdW5kIG9iamVjdC5cbiAgICAgKiBAcmV0dXJuIHtTb3VuZH1cbiAgICAgKi9cbiAgICBpbml0OiBmdW5jdGlvbigpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcbiAgICAgIHZhciBwYXJlbnQgPSBzZWxmLl9wYXJlbnQ7XG5cbiAgICAgIC8vIFNldHVwIHRoZSBkZWZhdWx0IHBhcmFtZXRlcnMuXG4gICAgICBzZWxmLl9tdXRlZCA9IHBhcmVudC5fbXV0ZWQ7XG4gICAgICBzZWxmLl9sb29wID0gcGFyZW50Ll9sb29wO1xuICAgICAgc2VsZi5fdm9sdW1lID0gcGFyZW50Ll92b2x1bWU7XG4gICAgICBzZWxmLl9yYXRlID0gcGFyZW50Ll9yYXRlO1xuICAgICAgc2VsZi5fc2VlayA9IDA7XG4gICAgICBzZWxmLl9wYXVzZWQgPSB0cnVlO1xuICAgICAgc2VsZi5fZW5kZWQgPSB0cnVlO1xuICAgICAgc2VsZi5fc3ByaXRlID0gJ19fZGVmYXVsdCc7XG5cbiAgICAgIC8vIEdlbmVyYXRlIGEgdW5pcXVlIElEIGZvciB0aGlzIHNvdW5kLlxuICAgICAgc2VsZi5faWQgPSArK0hvd2xlci5fY291bnRlcjtcblxuICAgICAgLy8gQWRkIGl0c2VsZiB0byB0aGUgcGFyZW50J3MgcG9vbC5cbiAgICAgIHBhcmVudC5fc291bmRzLnB1c2goc2VsZik7XG5cbiAgICAgIC8vIENyZWF0ZSB0aGUgbmV3IG5vZGUuXG4gICAgICBzZWxmLmNyZWF0ZSgpO1xuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogQ3JlYXRlIGFuZCBzZXR1cCBhIG5ldyBzb3VuZCBvYmplY3QsIHdoZXRoZXIgSFRNTDUgQXVkaW8gb3IgV2ViIEF1ZGlvLlxuICAgICAqIEByZXR1cm4ge1NvdW5kfVxuICAgICAqL1xuICAgIGNyZWF0ZTogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgcGFyZW50ID0gc2VsZi5fcGFyZW50O1xuICAgICAgdmFyIHZvbHVtZSA9IChIb3dsZXIuX211dGVkIHx8IHNlbGYuX211dGVkIHx8IHNlbGYuX3BhcmVudC5fbXV0ZWQpID8gMCA6IHNlbGYuX3ZvbHVtZTtcblxuICAgICAgaWYgKHBhcmVudC5fd2ViQXVkaW8pIHtcbiAgICAgICAgLy8gQ3JlYXRlIHRoZSBnYWluIG5vZGUgZm9yIGNvbnRyb2xsaW5nIHZvbHVtZSAodGhlIHNvdXJjZSB3aWxsIGNvbm5lY3QgdG8gdGhpcykuXG4gICAgICAgIHNlbGYuX25vZGUgPSAodHlwZW9mIEhvd2xlci5jdHguY3JlYXRlR2FpbiA9PT0gJ3VuZGVmaW5lZCcpID8gSG93bGVyLmN0eC5jcmVhdGVHYWluTm9kZSgpIDogSG93bGVyLmN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNlbGYuX25vZGUuZ2Fpbi5zZXRWYWx1ZUF0VGltZSh2b2x1bWUsIEhvd2xlci5jdHguY3VycmVudFRpbWUpO1xuICAgICAgICBzZWxmLl9ub2RlLnBhdXNlZCA9IHRydWU7XG4gICAgICAgIHNlbGYuX25vZGUuY29ubmVjdChIb3dsZXIubWFzdGVyR2Fpbik7XG4gICAgICB9IGVsc2UgaWYgKCFIb3dsZXIubm9BdWRpbykge1xuICAgICAgICAvLyBHZXQgYW4gdW5sb2NrZWQgQXVkaW8gb2JqZWN0IGZyb20gdGhlIHBvb2wuXG4gICAgICAgIHNlbGYuX25vZGUgPSBIb3dsZXIuX29idGFpbkh0bWw1QXVkaW8oKTtcblxuICAgICAgICAvLyBMaXN0ZW4gZm9yIGVycm9ycyAoaHR0cDovL2Rldi53My5vcmcvaHRtbDUvc3BlYy1hdXRob3Itdmlldy9zcGVjLmh0bWwjbWVkaWFlcnJvcikuXG4gICAgICAgIHNlbGYuX2Vycm9yRm4gPSBzZWxmLl9lcnJvckxpc3RlbmVyLmJpbmQoc2VsZik7XG4gICAgICAgIHNlbGYuX25vZGUuYWRkRXZlbnRMaXN0ZW5lcignZXJyb3InLCBzZWxmLl9lcnJvckZuLCBmYWxzZSk7XG5cbiAgICAgICAgLy8gTGlzdGVuIGZvciAnY2FucGxheXRocm91Z2gnIGV2ZW50IHRvIGxldCB1cyBrbm93IHRoZSBzb3VuZCBpcyByZWFkeS5cbiAgICAgICAgc2VsZi5fbG9hZEZuID0gc2VsZi5fbG9hZExpc3RlbmVyLmJpbmQoc2VsZik7XG4gICAgICAgIHNlbGYuX25vZGUuYWRkRXZlbnRMaXN0ZW5lcihIb3dsZXIuX2NhblBsYXlFdmVudCwgc2VsZi5fbG9hZEZuLCBmYWxzZSk7XG5cbiAgICAgICAgLy8gTGlzdGVuIGZvciB0aGUgJ2VuZGVkJyBldmVudCBvbiB0aGUgc291bmQgdG8gYWNjb3VudCBmb3IgZWRnZS1jYXNlIHdoZXJlXG4gICAgICAgIC8vIGEgZmluaXRlIHNvdW5kIGhhcyBhIGR1cmF0aW9uIG9mIEluZmluaXR5LlxuICAgICAgICBzZWxmLl9lbmRGbiA9IHNlbGYuX2VuZExpc3RlbmVyLmJpbmQoc2VsZik7XG4gICAgICAgIHNlbGYuX25vZGUuYWRkRXZlbnRMaXN0ZW5lcignZW5kZWQnLCBzZWxmLl9lbmRGbiwgZmFsc2UpO1xuXG4gICAgICAgIC8vIFNldHVwIHRoZSBuZXcgYXVkaW8gbm9kZS5cbiAgICAgICAgc2VsZi5fbm9kZS5zcmMgPSBwYXJlbnQuX3NyYztcbiAgICAgICAgc2VsZi5fbm9kZS5wcmVsb2FkID0gcGFyZW50Ll9wcmVsb2FkID09PSB0cnVlID8gJ2F1dG8nIDogcGFyZW50Ll9wcmVsb2FkO1xuICAgICAgICBzZWxmLl9ub2RlLnZvbHVtZSA9IHZvbHVtZSAqIEhvd2xlci52b2x1bWUoKTtcblxuICAgICAgICAvLyBCZWdpbiBsb2FkaW5nIHRoZSBzb3VyY2UuXG4gICAgICAgIHNlbGYuX25vZGUubG9hZCgpO1xuICAgICAgfVxuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogUmVzZXQgdGhlIHBhcmFtZXRlcnMgb2YgdGhpcyBzb3VuZCB0byB0aGUgb3JpZ2luYWwgc3RhdGUgKGZvciByZWN5Y2xlKS5cbiAgICAgKiBAcmV0dXJuIHtTb3VuZH1cbiAgICAgKi9cbiAgICByZXNldDogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgcGFyZW50ID0gc2VsZi5fcGFyZW50O1xuXG4gICAgICAvLyBSZXNldCBhbGwgb2YgdGhlIHBhcmFtZXRlcnMgb2YgdGhpcyBzb3VuZC5cbiAgICAgIHNlbGYuX211dGVkID0gcGFyZW50Ll9tdXRlZDtcbiAgICAgIHNlbGYuX2xvb3AgPSBwYXJlbnQuX2xvb3A7XG4gICAgICBzZWxmLl92b2x1bWUgPSBwYXJlbnQuX3ZvbHVtZTtcbiAgICAgIHNlbGYuX3JhdGUgPSBwYXJlbnQuX3JhdGU7XG4gICAgICBzZWxmLl9zZWVrID0gMDtcbiAgICAgIHNlbGYuX3JhdGVTZWVrID0gMDtcbiAgICAgIHNlbGYuX3BhdXNlZCA9IHRydWU7XG4gICAgICBzZWxmLl9lbmRlZCA9IHRydWU7XG4gICAgICBzZWxmLl9zcHJpdGUgPSAnX19kZWZhdWx0JztcblxuICAgICAgLy8gR2VuZXJhdGUgYSBuZXcgSUQgc28gdGhhdCBpdCBpc24ndCBjb25mdXNlZCB3aXRoIHRoZSBwcmV2aW91cyBzb3VuZC5cbiAgICAgIHNlbGYuX2lkID0gKytIb3dsZXIuX2NvdW50ZXI7XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBIVE1MNSBBdWRpbyBlcnJvciBsaXN0ZW5lciBjYWxsYmFjay5cbiAgICAgKi9cbiAgICBfZXJyb3JMaXN0ZW5lcjogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAgIC8vIEZpcmUgYW4gZXJyb3IgZXZlbnQgYW5kIHBhc3MgYmFjayB0aGUgY29kZS5cbiAgICAgIHNlbGYuX3BhcmVudC5fZW1pdCgnbG9hZGVycm9yJywgc2VsZi5faWQsIHNlbGYuX25vZGUuZXJyb3IgPyBzZWxmLl9ub2RlLmVycm9yLmNvZGUgOiAwKTtcblxuICAgICAgLy8gQ2xlYXIgdGhlIGV2ZW50IGxpc3RlbmVyLlxuICAgICAgc2VsZi5fbm9kZS5yZW1vdmVFdmVudExpc3RlbmVyKCdlcnJvcicsIHNlbGYuX2Vycm9yRm4sIGZhbHNlKTtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogSFRNTDUgQXVkaW8gY2FucGxheXRocm91Z2ggbGlzdGVuZXIgY2FsbGJhY2suXG4gICAgICovXG4gICAgX2xvYWRMaXN0ZW5lcjogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgcGFyZW50ID0gc2VsZi5fcGFyZW50O1xuXG4gICAgICAvLyBSb3VuZCB1cCB0aGUgZHVyYXRpb24gdG8gYWNjb3VudCBmb3IgdGhlIGxvd2VyIHByZWNpc2lvbiBpbiBIVE1MNSBBdWRpby5cbiAgICAgIHBhcmVudC5fZHVyYXRpb24gPSBNYXRoLmNlaWwoc2VsZi5fbm9kZS5kdXJhdGlvbiAqIDEwKSAvIDEwO1xuXG4gICAgICAvLyBTZXR1cCBhIHNwcml0ZSBpZiBub25lIGlzIGRlZmluZWQuXG4gICAgICBpZiAoT2JqZWN0LmtleXMocGFyZW50Ll9zcHJpdGUpLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICBwYXJlbnQuX3Nwcml0ZSA9IHtfX2RlZmF1bHQ6IFswLCBwYXJlbnQuX2R1cmF0aW9uICogMTAwMF19O1xuICAgICAgfVxuXG4gICAgICBpZiAocGFyZW50Ll9zdGF0ZSAhPT0gJ2xvYWRlZCcpIHtcbiAgICAgICAgcGFyZW50Ll9zdGF0ZSA9ICdsb2FkZWQnO1xuICAgICAgICBwYXJlbnQuX2VtaXQoJ2xvYWQnKTtcbiAgICAgICAgcGFyZW50Ll9sb2FkUXVldWUoKTtcbiAgICAgIH1cblxuICAgICAgLy8gQ2xlYXIgdGhlIGV2ZW50IGxpc3RlbmVyLlxuICAgICAgc2VsZi5fbm9kZS5yZW1vdmVFdmVudExpc3RlbmVyKEhvd2xlci5fY2FuUGxheUV2ZW50LCBzZWxmLl9sb2FkRm4sIGZhbHNlKTtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogSFRNTDUgQXVkaW8gZW5kZWQgbGlzdGVuZXIgY2FsbGJhY2suXG4gICAgICovXG4gICAgX2VuZExpc3RlbmVyOiBmdW5jdGlvbigpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcbiAgICAgIHZhciBwYXJlbnQgPSBzZWxmLl9wYXJlbnQ7XG5cbiAgICAgIC8vIE9ubHkgaGFuZGxlIHRoZSBgZW5kZWRgYCBldmVudCBpZiB0aGUgZHVyYXRpb24gaXMgSW5maW5pdHkuXG4gICAgICBpZiAocGFyZW50Ll9kdXJhdGlvbiA9PT0gSW5maW5pdHkpIHtcbiAgICAgICAgLy8gVXBkYXRlIHRoZSBwYXJlbnQgZHVyYXRpb24gdG8gbWF0Y2ggdGhlIHJlYWwgYXVkaW8gZHVyYXRpb24uXG4gICAgICAgIC8vIFJvdW5kIHVwIHRoZSBkdXJhdGlvbiB0byBhY2NvdW50IGZvciB0aGUgbG93ZXIgcHJlY2lzaW9uIGluIEhUTUw1IEF1ZGlvLlxuICAgICAgICBwYXJlbnQuX2R1cmF0aW9uID0gTWF0aC5jZWlsKHNlbGYuX25vZGUuZHVyYXRpb24gKiAxMCkgLyAxMDtcblxuICAgICAgICAvLyBVcGRhdGUgdGhlIHNwcml0ZSB0aGF0IGNvcnJlc3BvbmRzIHRvIHRoZSByZWFsIGR1cmF0aW9uLlxuICAgICAgICBpZiAocGFyZW50Ll9zcHJpdGUuX19kZWZhdWx0WzFdID09PSBJbmZpbml0eSkge1xuICAgICAgICAgIHBhcmVudC5fc3ByaXRlLl9fZGVmYXVsdFsxXSA9IHBhcmVudC5fZHVyYXRpb24gKiAxMDAwO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gUnVuIHRoZSByZWd1bGFyIGVuZGVkIG1ldGhvZC5cbiAgICAgICAgcGFyZW50Ll9lbmRlZChzZWxmKTtcbiAgICAgIH1cblxuICAgICAgLy8gQ2xlYXIgdGhlIGV2ZW50IGxpc3RlbmVyIHNpbmNlIHRoZSBkdXJhdGlvbiBpcyBub3cgY29ycmVjdC5cbiAgICAgIHNlbGYuX25vZGUucmVtb3ZlRXZlbnRMaXN0ZW5lcignZW5kZWQnLCBzZWxmLl9lbmRGbiwgZmFsc2UpO1xuICAgIH1cbiAgfTtcblxuICAvKiogSGVscGVyIE1ldGhvZHMgKiovXG4gIC8qKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKiovXG5cbiAgdmFyIGNhY2hlID0ge307XG5cbiAgLyoqXG4gICAqIEJ1ZmZlciBhIHNvdW5kIGZyb20gVVJMLCBEYXRhIFVSSSBvciBjYWNoZSBhbmQgZGVjb2RlIHRvIGF1ZGlvIHNvdXJjZSAoV2ViIEF1ZGlvIEFQSSkuXG4gICAqIEBwYXJhbSAge0hvd2x9IHNlbGZcbiAgICovXG4gIHZhciBsb2FkQnVmZmVyID0gZnVuY3Rpb24oc2VsZikge1xuICAgIHZhciB1cmwgPSBzZWxmLl9zcmM7XG5cbiAgICAvLyBDaGVjayBpZiB0aGUgYnVmZmVyIGhhcyBhbHJlYWR5IGJlZW4gY2FjaGVkIGFuZCB1c2UgaXQgaW5zdGVhZC5cbiAgICBpZiAoY2FjaGVbdXJsXSkge1xuICAgICAgLy8gU2V0IHRoZSBkdXJhdGlvbiBmcm9tIHRoZSBjYWNoZS5cbiAgICAgIHNlbGYuX2R1cmF0aW9uID0gY2FjaGVbdXJsXS5kdXJhdGlvbjtcblxuICAgICAgLy8gTG9hZCB0aGUgc291bmQgaW50byB0aGlzIEhvd2wuXG4gICAgICBsb2FkU291bmQoc2VsZik7XG5cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAoL15kYXRhOlteO10rO2Jhc2U2NCwvLnRlc3QodXJsKSkge1xuICAgICAgLy8gRGVjb2RlIHRoZSBiYXNlNjQgZGF0YSBVUkkgd2l0aG91dCBYSFIsIHNpbmNlIHNvbWUgYnJvd3NlcnMgZG9uJ3Qgc3VwcG9ydCBpdC5cbiAgICAgIHZhciBkYXRhID0gYXRvYih1cmwuc3BsaXQoJywnKVsxXSk7XG4gICAgICB2YXIgZGF0YVZpZXcgPSBuZXcgVWludDhBcnJheShkYXRhLmxlbmd0aCk7XG4gICAgICBmb3IgKHZhciBpPTA7IGk8ZGF0YS5sZW5ndGg7ICsraSkge1xuICAgICAgICBkYXRhVmlld1tpXSA9IGRhdGEuY2hhckNvZGVBdChpKTtcbiAgICAgIH1cblxuICAgICAgZGVjb2RlQXVkaW9EYXRhKGRhdGFWaWV3LmJ1ZmZlciwgc2VsZik7XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIExvYWQgdGhlIGJ1ZmZlciBmcm9tIHRoZSBVUkwuXG4gICAgICB2YXIgeGhyID0gbmV3IFhNTEh0dHBSZXF1ZXN0KCk7XG4gICAgICB4aHIub3BlbihzZWxmLl94aHIubWV0aG9kLCB1cmwsIHRydWUpO1xuICAgICAgeGhyLndpdGhDcmVkZW50aWFscyA9IHNlbGYuX3hoci53aXRoQ3JlZGVudGlhbHM7XG4gICAgICB4aHIucmVzcG9uc2VUeXBlID0gJ2FycmF5YnVmZmVyJztcblxuICAgICAgLy8gQXBwbHkgYW55IGN1c3RvbSBoZWFkZXJzIHRvIHRoZSByZXF1ZXN0LlxuICAgICAgaWYgKHNlbGYuX3hoci5oZWFkZXJzKSB7XG4gICAgICAgIE9iamVjdC5rZXlzKHNlbGYuX3hoci5oZWFkZXJzKS5mb3JFYWNoKGZ1bmN0aW9uKGtleSkge1xuICAgICAgICAgIHhoci5zZXRSZXF1ZXN0SGVhZGVyKGtleSwgc2VsZi5feGhyLmhlYWRlcnNba2V5XSk7XG4gICAgICAgIH0pO1xuICAgICAgfVxuXG4gICAgICB4aHIub25sb2FkID0gZnVuY3Rpb24oKSB7XG4gICAgICAgIC8vIE1ha2Ugc3VyZSB3ZSBnZXQgYSBzdWNjZXNzZnVsIHJlc3BvbnNlIGJhY2suXG4gICAgICAgIHZhciBjb2RlID0gKHhoci5zdGF0dXMgKyAnJylbMF07XG4gICAgICAgIGlmIChjb2RlICE9PSAnMCcgJiYgY29kZSAhPT0gJzInICYmIGNvZGUgIT09ICczJykge1xuICAgICAgICAgIHNlbGYuX2VtaXQoJ2xvYWRlcnJvcicsIG51bGwsICdGYWlsZWQgbG9hZGluZyBhdWRpbyBmaWxlIHdpdGggc3RhdHVzOiAnICsgeGhyLnN0YXR1cyArICcuJyk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgZGVjb2RlQXVkaW9EYXRhKHhoci5yZXNwb25zZSwgc2VsZik7XG4gICAgICB9O1xuICAgICAgeGhyLm9uZXJyb3IgPSBmdW5jdGlvbigpIHtcbiAgICAgICAgLy8gSWYgdGhlcmUgaXMgYW4gZXJyb3IsIHN3aXRjaCB0byBIVE1MNSBBdWRpby5cbiAgICAgICAgaWYgKHNlbGYuX3dlYkF1ZGlvKSB7XG4gICAgICAgICAgc2VsZi5faHRtbDUgPSB0cnVlO1xuICAgICAgICAgIHNlbGYuX3dlYkF1ZGlvID0gZmFsc2U7XG4gICAgICAgICAgc2VsZi5fc291bmRzID0gW107XG4gICAgICAgICAgZGVsZXRlIGNhY2hlW3VybF07XG4gICAgICAgICAgc2VsZi5sb2FkKCk7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzYWZlWGhyU2VuZCh4aHIpO1xuICAgIH1cbiAgfTtcblxuICAvKipcbiAgICogU2VuZCB0aGUgWEhSIHJlcXVlc3Qgd3JhcHBlZCBpbiBhIHRyeS9jYXRjaC5cbiAgICogQHBhcmFtICB7T2JqZWN0fSB4aHIgWEhSIHRvIHNlbmQuXG4gICAqL1xuICB2YXIgc2FmZVhoclNlbmQgPSBmdW5jdGlvbih4aHIpIHtcbiAgICB0cnkge1xuICAgICAgeGhyLnNlbmQoKTtcbiAgICB9IGNhdGNoIChlKSB7XG4gICAgICB4aHIub25lcnJvcigpO1xuICAgIH1cbiAgfTtcblxuICAvKipcbiAgICogRGVjb2RlIGF1ZGlvIGRhdGEgZnJvbSBhbiBhcnJheSBidWZmZXIuXG4gICAqIEBwYXJhbSAge0FycmF5QnVmZmVyfSBhcnJheWJ1ZmZlciBUaGUgYXVkaW8gZGF0YS5cbiAgICogQHBhcmFtICB7SG93bH0gICAgICAgIHNlbGZcbiAgICovXG4gIHZhciBkZWNvZGVBdWRpb0RhdGEgPSBmdW5jdGlvbihhcnJheWJ1ZmZlciwgc2VsZikge1xuICAgIC8vIEZpcmUgYSBsb2FkIGVycm9yIGlmIHNvbWV0aGluZyBicm9rZS5cbiAgICB2YXIgZXJyb3IgPSBmdW5jdGlvbigpIHtcbiAgICAgIHNlbGYuX2VtaXQoJ2xvYWRlcnJvcicsIG51bGwsICdEZWNvZGluZyBhdWRpbyBkYXRhIGZhaWxlZC4nKTtcbiAgICB9O1xuXG4gICAgLy8gTG9hZCB0aGUgc291bmQgb24gc3VjY2Vzcy5cbiAgICB2YXIgc3VjY2VzcyA9IGZ1bmN0aW9uKGJ1ZmZlcikge1xuICAgICAgaWYgKGJ1ZmZlciAmJiBzZWxmLl9zb3VuZHMubGVuZ3RoID4gMCkge1xuICAgICAgICBjYWNoZVtzZWxmLl9zcmNdID0gYnVmZmVyO1xuICAgICAgICBsb2FkU291bmQoc2VsZiwgYnVmZmVyKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGVycm9yKCk7XG4gICAgICB9XG4gICAgfTtcblxuICAgIC8vIERlY29kZSB0aGUgYnVmZmVyIGludG8gYW4gYXVkaW8gc291cmNlLlxuICAgIGlmICh0eXBlb2YgUHJvbWlzZSAhPT0gJ3VuZGVmaW5lZCcgJiYgSG93bGVyLmN0eC5kZWNvZGVBdWRpb0RhdGEubGVuZ3RoID09PSAxKSB7XG4gICAgICBIb3dsZXIuY3R4LmRlY29kZUF1ZGlvRGF0YShhcnJheWJ1ZmZlcikudGhlbihzdWNjZXNzKS5jYXRjaChlcnJvcik7XG4gICAgfSBlbHNlIHtcbiAgICAgIEhvd2xlci5jdHguZGVjb2RlQXVkaW9EYXRhKGFycmF5YnVmZmVyLCBzdWNjZXNzLCBlcnJvcik7XG4gICAgfVxuICB9XG5cbiAgLyoqXG4gICAqIFNvdW5kIGlzIG5vdyBsb2FkZWQsIHNvIGZpbmlzaCBzZXR0aW5nIGV2ZXJ5dGhpbmcgdXAgYW5kIGZpcmUgdGhlIGxvYWRlZCBldmVudC5cbiAgICogQHBhcmFtICB7SG93bH0gc2VsZlxuICAgKiBAcGFyYW0gIHtPYmplY3R9IGJ1ZmZlciBUaGUgZGVjb2RlZCBidWZmZXIgc291bmQgc291cmNlLlxuICAgKi9cbiAgdmFyIGxvYWRTb3VuZCA9IGZ1bmN0aW9uKHNlbGYsIGJ1ZmZlcikge1xuICAgIC8vIFNldCB0aGUgZHVyYXRpb24uXG4gICAgaWYgKGJ1ZmZlciAmJiAhc2VsZi5fZHVyYXRpb24pIHtcbiAgICAgIHNlbGYuX2R1cmF0aW9uID0gYnVmZmVyLmR1cmF0aW9uO1xuICAgIH1cblxuICAgIC8vIFNldHVwIGEgc3ByaXRlIGlmIG5vbmUgaXMgZGVmaW5lZC5cbiAgICBpZiAoT2JqZWN0LmtleXMoc2VsZi5fc3ByaXRlKS5sZW5ndGggPT09IDApIHtcbiAgICAgIHNlbGYuX3Nwcml0ZSA9IHtfX2RlZmF1bHQ6IFswLCBzZWxmLl9kdXJhdGlvbiAqIDEwMDBdfTtcbiAgICB9XG5cbiAgICAvLyBGaXJlIHRoZSBsb2FkZWQgZXZlbnQuXG4gICAgaWYgKHNlbGYuX3N0YXRlICE9PSAnbG9hZGVkJykge1xuICAgICAgc2VsZi5fc3RhdGUgPSAnbG9hZGVkJztcbiAgICAgIHNlbGYuX2VtaXQoJ2xvYWQnKTtcbiAgICAgIHNlbGYuX2xvYWRRdWV1ZSgpO1xuICAgIH1cbiAgfTtcblxuICAvKipcbiAgICogU2V0dXAgdGhlIGF1ZGlvIGNvbnRleHQgd2hlbiBhdmFpbGFibGUsIG9yIHN3aXRjaCB0byBIVE1MNSBBdWRpbyBtb2RlLlxuICAgKi9cbiAgdmFyIHNldHVwQXVkaW9Db250ZXh0ID0gZnVuY3Rpb24oKSB7XG4gICAgLy8gSWYgd2UgaGF2ZSBhbHJlYWR5IGRldGVjdGVkIHRoYXQgV2ViIEF1ZGlvIGlzbid0IHN1cHBvcnRlZCwgZG9uJ3QgcnVuIHRoaXMgc3RlcCBhZ2Fpbi5cbiAgICBpZiAoIUhvd2xlci51c2luZ1dlYkF1ZGlvKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gQ2hlY2sgaWYgd2UgYXJlIHVzaW5nIFdlYiBBdWRpbyBhbmQgc2V0dXAgdGhlIEF1ZGlvQ29udGV4dCBpZiB3ZSBhcmUuXG4gICAgdHJ5IHtcbiAgICAgIGlmICh0eXBlb2YgQXVkaW9Db250ZXh0ICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICBIb3dsZXIuY3R4ID0gbmV3IEF1ZGlvQ29udGV4dCgpO1xuICAgICAgfSBlbHNlIGlmICh0eXBlb2Ygd2Via2l0QXVkaW9Db250ZXh0ICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICBIb3dsZXIuY3R4ID0gbmV3IHdlYmtpdEF1ZGlvQ29udGV4dCgpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgSG93bGVyLnVzaW5nV2ViQXVkaW8gPSBmYWxzZTtcbiAgICAgIH1cbiAgICB9IGNhdGNoKGUpIHtcbiAgICAgIEhvd2xlci51c2luZ1dlYkF1ZGlvID0gZmFsc2U7XG4gICAgfVxuXG4gICAgLy8gSWYgdGhlIGF1ZGlvIGNvbnRleHQgY3JlYXRpb24gc3RpbGwgZmFpbGVkLCBzZXQgdXNpbmcgd2ViIGF1ZGlvIHRvIGZhbHNlLlxuICAgIGlmICghSG93bGVyLmN0eCkge1xuICAgICAgSG93bGVyLnVzaW5nV2ViQXVkaW8gPSBmYWxzZTtcbiAgICB9XG5cbiAgICAvLyBDaGVjayBpZiBhIHdlYnZpZXcgaXMgYmVpbmcgdXNlZCBvbiBpT1M4IG9yIGVhcmxpZXIgKHJhdGhlciB0aGFuIHRoZSBicm93c2VyKS5cbiAgICAvLyBJZiBpdCBpcywgZGlzYWJsZSBXZWIgQXVkaW8gYXMgaXQgY2F1c2VzIGNyYXNoaW5nLlxuICAgIHZhciBpT1MgPSAoL2lQKGhvbmV8b2R8YWQpLy50ZXN0KEhvd2xlci5fbmF2aWdhdG9yICYmIEhvd2xlci5fbmF2aWdhdG9yLnBsYXRmb3JtKSk7XG4gICAgdmFyIGFwcFZlcnNpb24gPSBIb3dsZXIuX25hdmlnYXRvciAmJiBIb3dsZXIuX25hdmlnYXRvci5hcHBWZXJzaW9uLm1hdGNoKC9PUyAoXFxkKylfKFxcZCspXz8oXFxkKyk/Lyk7XG4gICAgdmFyIHZlcnNpb24gPSBhcHBWZXJzaW9uID8gcGFyc2VJbnQoYXBwVmVyc2lvblsxXSwgMTApIDogbnVsbDtcbiAgICBpZiAoaU9TICYmIHZlcnNpb24gJiYgdmVyc2lvbiA8IDkpIHtcbiAgICAgIHZhciBzYWZhcmkgPSAvc2FmYXJpLy50ZXN0KEhvd2xlci5fbmF2aWdhdG9yICYmIEhvd2xlci5fbmF2aWdhdG9yLnVzZXJBZ2VudC50b0xvd2VyQ2FzZSgpKTtcbiAgICAgIGlmIChIb3dsZXIuX25hdmlnYXRvciAmJiAhc2FmYXJpKSB7XG4gICAgICAgIEhvd2xlci51c2luZ1dlYkF1ZGlvID0gZmFsc2U7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQ3JlYXRlIGFuZCBleHBvc2UgdGhlIG1hc3RlciBHYWluTm9kZSB3aGVuIHVzaW5nIFdlYiBBdWRpbyAodXNlZnVsIGZvciBwbHVnaW5zIG9yIGFkdmFuY2VkIHVzYWdlKS5cbiAgICBpZiAoSG93bGVyLnVzaW5nV2ViQXVkaW8pIHtcbiAgICAgIEhvd2xlci5tYXN0ZXJHYWluID0gKHR5cGVvZiBIb3dsZXIuY3R4LmNyZWF0ZUdhaW4gPT09ICd1bmRlZmluZWQnKSA/IEhvd2xlci5jdHguY3JlYXRlR2Fpbk5vZGUoKSA6IEhvd2xlci5jdHguY3JlYXRlR2FpbigpO1xuICAgICAgSG93bGVyLm1hc3RlckdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZShIb3dsZXIuX211dGVkID8gMCA6IEhvd2xlci5fdm9sdW1lLCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lKTtcbiAgICAgIEhvd2xlci5tYXN0ZXJHYWluLmNvbm5lY3QoSG93bGVyLmN0eC5kZXN0aW5hdGlvbik7XG4gICAgfVxuXG4gICAgLy8gUmUtcnVuIHRoZSBzZXR1cCBvbiBIb3dsZXIuXG4gICAgSG93bGVyLl9zZXR1cCgpO1xuICB9O1xuXG4gIC8vIEFkZCBzdXBwb3J0IGZvciBBTUQgKEFzeW5jaHJvbm91cyBNb2R1bGUgRGVmaW5pdGlvbikgbGlicmFyaWVzIHN1Y2ggYXMgcmVxdWlyZS5qcy5cbiAgaWYgKHR5cGVvZiBkZWZpbmUgPT09ICdmdW5jdGlvbicgJiYgZGVmaW5lLmFtZCkge1xuICAgIGRlZmluZShbXSwgZnVuY3Rpb24oKSB7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBIb3dsZXI6IEhvd2xlcixcbiAgICAgICAgSG93bDogSG93bFxuICAgICAgfTtcbiAgICB9KTtcbiAgfVxuXG4gIC8vIEFkZCBzdXBwb3J0IGZvciBDb21tb25KUyBsaWJyYXJpZXMgc3VjaCBhcyBicm93c2VyaWZ5LlxuICBpZiAodHlwZW9mIGV4cG9ydHMgIT09ICd1bmRlZmluZWQnKSB7XG4gICAgZXhwb3J0cy5Ib3dsZXIgPSBIb3dsZXI7XG4gICAgZXhwb3J0cy5Ib3dsID0gSG93bDtcbiAgfVxuXG4gIC8vIEFkZCB0byBnbG9iYWwgaW4gTm9kZS5qcyAoZm9yIHRlc3RpbmcsIGV0YykuXG4gIGlmICh0eXBlb2YgZ2xvYmFsICE9PSAndW5kZWZpbmVkJykge1xuICAgIGdsb2JhbC5Ib3dsZXJHbG9iYWwgPSBIb3dsZXJHbG9iYWw7XG4gICAgZ2xvYmFsLkhvd2xlciA9IEhvd2xlcjtcbiAgICBnbG9iYWwuSG93bCA9IEhvd2w7XG4gICAgZ2xvYmFsLlNvdW5kID0gU291bmQ7XG4gIH0gZWxzZSBpZiAodHlwZW9mIHdpbmRvdyAhPT0gJ3VuZGVmaW5lZCcpIHsgIC8vIERlZmluZSBnbG9iYWxseSBpbiBjYXNlIEFNRCBpcyBub3QgYXZhaWxhYmxlIG9yIHVudXNlZC5cbiAgICB3aW5kb3cuSG93bGVyR2xvYmFsID0gSG93bGVyR2xvYmFsO1xuICAgIHdpbmRvdy5Ib3dsZXIgPSBIb3dsZXI7XG4gICAgd2luZG93Lkhvd2wgPSBIb3dsO1xuICAgIHdpbmRvdy5Tb3VuZCA9IFNvdW5kO1xuICB9XG59KSgpO1xuXG5cbi8qIVxuICogIFNwYXRpYWwgUGx1Z2luIC0gQWRkcyBzdXBwb3J0IGZvciBzdGVyZW8gYW5kIDNEIGF1ZGlvIHdoZXJlIFdlYiBBdWRpbyBpcyBzdXBwb3J0ZWQuXG4gKiAgXG4gKiAgaG93bGVyLmpzIHYyLjIuNFxuICogIGhvd2xlcmpzLmNvbVxuICpcbiAqICAoYykgMjAxMy0yMDIwLCBKYW1lcyBTaW1wc29uIG9mIEdvbGRGaXJlIFN0dWRpb3NcbiAqICBnb2xkZmlyZXN0dWRpb3MuY29tXG4gKlxuICogIE1JVCBMaWNlbnNlXG4gKi9cblxuKGZ1bmN0aW9uKCkge1xuXG4gICd1c2Ugc3RyaWN0JztcblxuICAvLyBTZXR1cCBkZWZhdWx0IHByb3BlcnRpZXMuXG4gIEhvd2xlckdsb2JhbC5wcm90b3R5cGUuX3BvcyA9IFswLCAwLCAwXTtcbiAgSG93bGVyR2xvYmFsLnByb3RvdHlwZS5fb3JpZW50YXRpb24gPSBbMCwgMCwgLTEsIDAsIDEsIDBdO1xuXG4gIC8qKiBHbG9iYWwgTWV0aG9kcyAqKi9cbiAgLyoqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKi9cblxuICAvKipcbiAgICogSGVscGVyIG1ldGhvZCB0byB1cGRhdGUgdGhlIHN0ZXJlbyBwYW5uaW5nIHBvc2l0aW9uIG9mIGFsbCBjdXJyZW50IEhvd2xzLlxuICAgKiBGdXR1cmUgSG93bHMgd2lsbCBub3QgdXNlIHRoaXMgdmFsdWUgdW5sZXNzIGV4cGxpY2l0bHkgc2V0LlxuICAgKiBAcGFyYW0gIHtOdW1iZXJ9IHBhbiBBIHZhbHVlIG9mIC0xLjAgaXMgYWxsIHRoZSB3YXkgbGVmdCBhbmQgMS4wIGlzIGFsbCB0aGUgd2F5IHJpZ2h0LlxuICAgKiBAcmV0dXJuIHtIb3dsZXIvTnVtYmVyfSAgICAgU2VsZiBvciBjdXJyZW50IHN0ZXJlbyBwYW5uaW5nIHZhbHVlLlxuICAgKi9cbiAgSG93bGVyR2xvYmFsLnByb3RvdHlwZS5zdGVyZW8gPSBmdW5jdGlvbihwYW4pIHtcbiAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAvLyBTdG9wIHJpZ2h0IGhlcmUgaWYgbm90IHVzaW5nIFdlYiBBdWRpby5cbiAgICBpZiAoIXNlbGYuY3R4IHx8ICFzZWxmLmN0eC5saXN0ZW5lcikge1xuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfVxuXG4gICAgLy8gTG9vcCB0aHJvdWdoIGFsbCBIb3dscyBhbmQgdXBkYXRlIHRoZWlyIHN0ZXJlbyBwYW5uaW5nLlxuICAgIGZvciAodmFyIGk9c2VsZi5faG93bHMubGVuZ3RoLTE7IGk+PTA7IGktLSkge1xuICAgICAgc2VsZi5faG93bHNbaV0uc3RlcmVvKHBhbik7XG4gICAgfVxuXG4gICAgcmV0dXJuIHNlbGY7XG4gIH07XG5cbiAgLyoqXG4gICAqIEdldC9zZXQgdGhlIHBvc2l0aW9uIG9mIHRoZSBsaXN0ZW5lciBpbiAzRCBjYXJ0ZXNpYW4gc3BhY2UuIFNvdW5kcyB1c2luZ1xuICAgKiAzRCBwb3NpdGlvbiB3aWxsIGJlIHJlbGF0aXZlIHRvIHRoZSBsaXN0ZW5lcidzIHBvc2l0aW9uLlxuICAgKiBAcGFyYW0gIHtOdW1iZXJ9IHggVGhlIHgtcG9zaXRpb24gb2YgdGhlIGxpc3RlbmVyLlxuICAgKiBAcGFyYW0gIHtOdW1iZXJ9IHkgVGhlIHktcG9zaXRpb24gb2YgdGhlIGxpc3RlbmVyLlxuICAgKiBAcGFyYW0gIHtOdW1iZXJ9IHogVGhlIHotcG9zaXRpb24gb2YgdGhlIGxpc3RlbmVyLlxuICAgKiBAcmV0dXJuIHtIb3dsZXIvQXJyYXl9ICAgU2VsZiBvciBjdXJyZW50IGxpc3RlbmVyIHBvc2l0aW9uLlxuICAgKi9cbiAgSG93bGVyR2xvYmFsLnByb3RvdHlwZS5wb3MgPSBmdW5jdGlvbih4LCB5LCB6KSB7XG4gICAgdmFyIHNlbGYgPSB0aGlzO1xuXG4gICAgLy8gU3RvcCByaWdodCBoZXJlIGlmIG5vdCB1c2luZyBXZWIgQXVkaW8uXG4gICAgaWYgKCFzZWxmLmN0eCB8fCAhc2VsZi5jdHgubGlzdGVuZXIpIHtcbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH1cblxuICAgIC8vIFNldCB0aGUgZGVmYXVsdHMgZm9yIG9wdGlvbmFsICd5JyAmICd6Jy5cbiAgICB5ID0gKHR5cGVvZiB5ICE9PSAnbnVtYmVyJykgPyBzZWxmLl9wb3NbMV0gOiB5O1xuICAgIHogPSAodHlwZW9mIHogIT09ICdudW1iZXInKSA/IHNlbGYuX3Bvc1syXSA6IHo7XG5cbiAgICBpZiAodHlwZW9mIHggPT09ICdudW1iZXInKSB7XG4gICAgICBzZWxmLl9wb3MgPSBbeCwgeSwgel07XG5cbiAgICAgIGlmICh0eXBlb2Ygc2VsZi5jdHgubGlzdGVuZXIucG9zaXRpb25YICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICBzZWxmLmN0eC5saXN0ZW5lci5wb3NpdGlvblguc2V0VGFyZ2V0QXRUaW1lKHNlbGYuX3Bvc1swXSwgSG93bGVyLmN0eC5jdXJyZW50VGltZSwgMC4xKTtcbiAgICAgICAgc2VsZi5jdHgubGlzdGVuZXIucG9zaXRpb25ZLnNldFRhcmdldEF0VGltZShzZWxmLl9wb3NbMV0sIEhvd2xlci5jdHguY3VycmVudFRpbWUsIDAuMSk7XG4gICAgICAgIHNlbGYuY3R4Lmxpc3RlbmVyLnBvc2l0aW9uWi5zZXRUYXJnZXRBdFRpbWUoc2VsZi5fcG9zWzJdLCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lLCAwLjEpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgc2VsZi5jdHgubGlzdGVuZXIuc2V0UG9zaXRpb24oc2VsZi5fcG9zWzBdLCBzZWxmLl9wb3NbMV0sIHNlbGYuX3Bvc1syXSk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHJldHVybiBzZWxmLl9wb3M7XG4gICAgfVxuXG4gICAgcmV0dXJuIHNlbGY7XG4gIH07XG5cbiAgLyoqXG4gICAqIEdldC9zZXQgdGhlIGRpcmVjdGlvbiB0aGUgbGlzdGVuZXIgaXMgcG9pbnRpbmcgaW4gdGhlIDNEIGNhcnRlc2lhbiBzcGFjZS5cbiAgICogQSBmcm9udCBhbmQgdXAgdmVjdG9yIG11c3QgYmUgcHJvdmlkZWQuIFRoZSBmcm9udCBpcyB0aGUgZGlyZWN0aW9uIHRoZVxuICAgKiBmYWNlIG9mIHRoZSBsaXN0ZW5lciBpcyBwb2ludGluZywgYW5kIHVwIGlzIHRoZSBkaXJlY3Rpb24gdGhlIHRvcCBvZiB0aGVcbiAgICogbGlzdGVuZXIgaXMgcG9pbnRpbmcuIFRodXMsIHRoZXNlIHZhbHVlcyBhcmUgZXhwZWN0ZWQgdG8gYmUgYXQgcmlnaHQgYW5nbGVzXG4gICAqIGZyb20gZWFjaCBvdGhlci5cbiAgICogQHBhcmFtICB7TnVtYmVyfSB4ICAgVGhlIHgtb3JpZW50YXRpb24gb2YgdGhlIGxpc3RlbmVyLlxuICAgKiBAcGFyYW0gIHtOdW1iZXJ9IHkgICBUaGUgeS1vcmllbnRhdGlvbiBvZiB0aGUgbGlzdGVuZXIuXG4gICAqIEBwYXJhbSAge051bWJlcn0geiAgIFRoZSB6LW9yaWVudGF0aW9uIG9mIHRoZSBsaXN0ZW5lci5cbiAgICogQHBhcmFtICB7TnVtYmVyfSB4VXAgVGhlIHgtb3JpZW50YXRpb24gb2YgdGhlIHRvcCBvZiB0aGUgbGlzdGVuZXIuXG4gICAqIEBwYXJhbSAge051bWJlcn0geVVwIFRoZSB5LW9yaWVudGF0aW9uIG9mIHRoZSB0b3Agb2YgdGhlIGxpc3RlbmVyLlxuICAgKiBAcGFyYW0gIHtOdW1iZXJ9IHpVcCBUaGUgei1vcmllbnRhdGlvbiBvZiB0aGUgdG9wIG9mIHRoZSBsaXN0ZW5lci5cbiAgICogQHJldHVybiB7SG93bGVyL0FycmF5fSAgICAgUmV0dXJucyBzZWxmIG9yIHRoZSBjdXJyZW50IG9yaWVudGF0aW9uIHZlY3RvcnMuXG4gICAqL1xuICBIb3dsZXJHbG9iYWwucHJvdG90eXBlLm9yaWVudGF0aW9uID0gZnVuY3Rpb24oeCwgeSwgeiwgeFVwLCB5VXAsIHpVcCkge1xuICAgIHZhciBzZWxmID0gdGhpcztcblxuICAgIC8vIFN0b3AgcmlnaHQgaGVyZSBpZiBub3QgdXNpbmcgV2ViIEF1ZGlvLlxuICAgIGlmICghc2VsZi5jdHggfHwgIXNlbGYuY3R4Lmxpc3RlbmVyKSB7XG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9XG5cbiAgICAvLyBTZXQgdGhlIGRlZmF1bHRzIGZvciBvcHRpb25hbCAneScgJiAneicuXG4gICAgdmFyIG9yID0gc2VsZi5fb3JpZW50YXRpb247XG4gICAgeSA9ICh0eXBlb2YgeSAhPT0gJ251bWJlcicpID8gb3JbMV0gOiB5O1xuICAgIHogPSAodHlwZW9mIHogIT09ICdudW1iZXInKSA/IG9yWzJdIDogejtcbiAgICB4VXAgPSAodHlwZW9mIHhVcCAhPT0gJ251bWJlcicpID8gb3JbM10gOiB4VXA7XG4gICAgeVVwID0gKHR5cGVvZiB5VXAgIT09ICdudW1iZXInKSA/IG9yWzRdIDogeVVwO1xuICAgIHpVcCA9ICh0eXBlb2YgelVwICE9PSAnbnVtYmVyJykgPyBvcls1XSA6IHpVcDtcblxuICAgIGlmICh0eXBlb2YgeCA9PT0gJ251bWJlcicpIHtcbiAgICAgIHNlbGYuX29yaWVudGF0aW9uID0gW3gsIHksIHosIHhVcCwgeVVwLCB6VXBdO1xuXG4gICAgICBpZiAodHlwZW9mIHNlbGYuY3R4Lmxpc3RlbmVyLmZvcndhcmRYICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICBzZWxmLmN0eC5saXN0ZW5lci5mb3J3YXJkWC5zZXRUYXJnZXRBdFRpbWUoeCwgSG93bGVyLmN0eC5jdXJyZW50VGltZSwgMC4xKTtcbiAgICAgICAgc2VsZi5jdHgubGlzdGVuZXIuZm9yd2FyZFkuc2V0VGFyZ2V0QXRUaW1lKHksIEhvd2xlci5jdHguY3VycmVudFRpbWUsIDAuMSk7XG4gICAgICAgIHNlbGYuY3R4Lmxpc3RlbmVyLmZvcndhcmRaLnNldFRhcmdldEF0VGltZSh6LCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lLCAwLjEpO1xuICAgICAgICBzZWxmLmN0eC5saXN0ZW5lci51cFguc2V0VGFyZ2V0QXRUaW1lKHhVcCwgSG93bGVyLmN0eC5jdXJyZW50VGltZSwgMC4xKTtcbiAgICAgICAgc2VsZi5jdHgubGlzdGVuZXIudXBZLnNldFRhcmdldEF0VGltZSh5VXAsIEhvd2xlci5jdHguY3VycmVudFRpbWUsIDAuMSk7XG4gICAgICAgIHNlbGYuY3R4Lmxpc3RlbmVyLnVwWi5zZXRUYXJnZXRBdFRpbWUoelVwLCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lLCAwLjEpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgc2VsZi5jdHgubGlzdGVuZXIuc2V0T3JpZW50YXRpb24oeCwgeSwgeiwgeFVwLCB5VXAsIHpVcCk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHJldHVybiBvcjtcbiAgICB9XG5cbiAgICByZXR1cm4gc2VsZjtcbiAgfTtcblxuICAvKiogR3JvdXAgTWV0aG9kcyAqKi9cbiAgLyoqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKi9cblxuICAvKipcbiAgICogQWRkIG5ldyBwcm9wZXJ0aWVzIHRvIHRoZSBjb3JlIGluaXQuXG4gICAqIEBwYXJhbSAge0Z1bmN0aW9ufSBfc3VwZXIgQ29yZSBpbml0IG1ldGhvZC5cbiAgICogQHJldHVybiB7SG93bH1cbiAgICovXG4gIEhvd2wucHJvdG90eXBlLmluaXQgPSAoZnVuY3Rpb24oX3N1cGVyKSB7XG4gICAgcmV0dXJuIGZ1bmN0aW9uKG8pIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcblxuICAgICAgLy8gU2V0dXAgdXNlci1kZWZpbmVkIGRlZmF1bHQgcHJvcGVydGllcy5cbiAgICAgIHNlbGYuX29yaWVudGF0aW9uID0gby5vcmllbnRhdGlvbiB8fCBbMSwgMCwgMF07XG4gICAgICBzZWxmLl9zdGVyZW8gPSBvLnN0ZXJlbyB8fCBudWxsO1xuICAgICAgc2VsZi5fcG9zID0gby5wb3MgfHwgbnVsbDtcbiAgICAgIHNlbGYuX3Bhbm5lckF0dHIgPSB7XG4gICAgICAgIGNvbmVJbm5lckFuZ2xlOiB0eXBlb2Ygby5jb25lSW5uZXJBbmdsZSAhPT0gJ3VuZGVmaW5lZCcgPyBvLmNvbmVJbm5lckFuZ2xlIDogMzYwLFxuICAgICAgICBjb25lT3V0ZXJBbmdsZTogdHlwZW9mIG8uY29uZU91dGVyQW5nbGUgIT09ICd1bmRlZmluZWQnID8gby5jb25lT3V0ZXJBbmdsZSA6IDM2MCxcbiAgICAgICAgY29uZU91dGVyR2FpbjogdHlwZW9mIG8uY29uZU91dGVyR2FpbiAhPT0gJ3VuZGVmaW5lZCcgPyBvLmNvbmVPdXRlckdhaW4gOiAwLFxuICAgICAgICBkaXN0YW5jZU1vZGVsOiB0eXBlb2Ygby5kaXN0YW5jZU1vZGVsICE9PSAndW5kZWZpbmVkJyA/IG8uZGlzdGFuY2VNb2RlbCA6ICdpbnZlcnNlJyxcbiAgICAgICAgbWF4RGlzdGFuY2U6IHR5cGVvZiBvLm1heERpc3RhbmNlICE9PSAndW5kZWZpbmVkJyA/IG8ubWF4RGlzdGFuY2UgOiAxMDAwMCxcbiAgICAgICAgcGFubmluZ01vZGVsOiB0eXBlb2Ygby5wYW5uaW5nTW9kZWwgIT09ICd1bmRlZmluZWQnID8gby5wYW5uaW5nTW9kZWwgOiAnSFJURicsXG4gICAgICAgIHJlZkRpc3RhbmNlOiB0eXBlb2Ygby5yZWZEaXN0YW5jZSAhPT0gJ3VuZGVmaW5lZCcgPyBvLnJlZkRpc3RhbmNlIDogMSxcbiAgICAgICAgcm9sbG9mZkZhY3RvcjogdHlwZW9mIG8ucm9sbG9mZkZhY3RvciAhPT0gJ3VuZGVmaW5lZCcgPyBvLnJvbGxvZmZGYWN0b3IgOiAxXG4gICAgICB9O1xuXG4gICAgICAvLyBTZXR1cCBldmVudCBsaXN0ZW5lcnMuXG4gICAgICBzZWxmLl9vbnN0ZXJlbyA9IG8ub25zdGVyZW8gPyBbe2ZuOiBvLm9uc3RlcmVvfV0gOiBbXTtcbiAgICAgIHNlbGYuX29ucG9zID0gby5vbnBvcyA/IFt7Zm46IG8ub25wb3N9XSA6IFtdO1xuICAgICAgc2VsZi5fb25vcmllbnRhdGlvbiA9IG8ub25vcmllbnRhdGlvbiA/IFt7Zm46IG8ub25vcmllbnRhdGlvbn1dIDogW107XG5cbiAgICAgIC8vIENvbXBsZXRlIGluaXRpbGl6YXRpb24gd2l0aCBob3dsZXIuanMgY29yZSdzIGluaXQgZnVuY3Rpb24uXG4gICAgICByZXR1cm4gX3N1cGVyLmNhbGwodGhpcywgbyk7XG4gICAgfTtcbiAgfSkoSG93bC5wcm90b3R5cGUuaW5pdCk7XG5cbiAgLyoqXG4gICAqIEdldC9zZXQgdGhlIHN0ZXJlbyBwYW5uaW5nIG9mIHRoZSBhdWRpbyBzb3VyY2UgZm9yIHRoaXMgc291bmQgb3IgYWxsIGluIHRoZSBncm91cC5cbiAgICogQHBhcmFtICB7TnVtYmVyfSBwYW4gIEEgdmFsdWUgb2YgLTEuMCBpcyBhbGwgdGhlIHdheSBsZWZ0IGFuZCAxLjAgaXMgYWxsIHRoZSB3YXkgcmlnaHQuXG4gICAqIEBwYXJhbSAge051bWJlcn0gaWQgKG9wdGlvbmFsKSBUaGUgc291bmQgSUQuIElmIG5vbmUgaXMgcGFzc2VkLCBhbGwgaW4gZ3JvdXAgd2lsbCBiZSB1cGRhdGVkLlxuICAgKiBAcmV0dXJuIHtIb3dsL051bWJlcn0gICAgUmV0dXJucyBzZWxmIG9yIHRoZSBjdXJyZW50IHN0ZXJlbyBwYW5uaW5nIHZhbHVlLlxuICAgKi9cbiAgSG93bC5wcm90b3R5cGUuc3RlcmVvID0gZnVuY3Rpb24ocGFuLCBpZCkge1xuICAgIHZhciBzZWxmID0gdGhpcztcblxuICAgIC8vIFN0b3AgcmlnaHQgaGVyZSBpZiBub3QgdXNpbmcgV2ViIEF1ZGlvLlxuICAgIGlmICghc2VsZi5fd2ViQXVkaW8pIHtcbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH1cblxuICAgIC8vIElmIHRoZSBzb3VuZCBoYXNuJ3QgbG9hZGVkLCBhZGQgaXQgdG8gdGhlIGxvYWQgcXVldWUgdG8gY2hhbmdlIHN0ZXJlbyBwYW4gd2hlbiBjYXBhYmxlLlxuICAgIGlmIChzZWxmLl9zdGF0ZSAhPT0gJ2xvYWRlZCcpIHtcbiAgICAgIHNlbGYuX3F1ZXVlLnB1c2goe1xuICAgICAgICBldmVudDogJ3N0ZXJlbycsXG4gICAgICAgIGFjdGlvbjogZnVuY3Rpb24oKSB7XG4gICAgICAgICAgc2VsZi5zdGVyZW8ocGFuLCBpZCk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9XG5cbiAgICAvLyBDaGVjayBmb3IgUGFubmVyU3RlcmVvTm9kZSBzdXBwb3J0IGFuZCBmYWxsYmFjayB0byBQYW5uZXJOb2RlIGlmIGl0IGRvZXNuJ3QgZXhpc3QuXG4gICAgdmFyIHBhbm5lclR5cGUgPSAodHlwZW9mIEhvd2xlci5jdHguY3JlYXRlU3RlcmVvUGFubmVyID09PSAndW5kZWZpbmVkJykgPyAnc3BhdGlhbCcgOiAnc3RlcmVvJztcblxuICAgIC8vIFNldHVwIHRoZSBncm91cCdzIHN0ZXJlbyBwYW5uaW5nIGlmIG5vIElEIGlzIHBhc3NlZC5cbiAgICBpZiAodHlwZW9mIGlkID09PSAndW5kZWZpbmVkJykge1xuICAgICAgLy8gUmV0dXJuIHRoZSBncm91cCdzIHN0ZXJlbyBwYW5uaW5nIGlmIG5vIHBhcmFtZXRlcnMgYXJlIHBhc3NlZC5cbiAgICAgIGlmICh0eXBlb2YgcGFuID09PSAnbnVtYmVyJykge1xuICAgICAgICBzZWxmLl9zdGVyZW8gPSBwYW47XG4gICAgICAgIHNlbGYuX3BvcyA9IFtwYW4sIDAsIDBdO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgcmV0dXJuIHNlbGYuX3N0ZXJlbztcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBDaGFuZ2UgdGhlIHN0cmVvIHBhbm5pbmcgb2Ygb25lIG9yIGFsbCBzb3VuZHMgaW4gZ3JvdXAuXG4gICAgdmFyIGlkcyA9IHNlbGYuX2dldFNvdW5kSWRzKGlkKTtcbiAgICBmb3IgKHZhciBpPTA7IGk8aWRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAvLyBHZXQgdGhlIHNvdW5kLlxuICAgICAgdmFyIHNvdW5kID0gc2VsZi5fc291bmRCeUlkKGlkc1tpXSk7XG5cbiAgICAgIGlmIChzb3VuZCkge1xuICAgICAgICBpZiAodHlwZW9mIHBhbiA9PT0gJ251bWJlcicpIHtcbiAgICAgICAgICBzb3VuZC5fc3RlcmVvID0gcGFuO1xuICAgICAgICAgIHNvdW5kLl9wb3MgPSBbcGFuLCAwLCAwXTtcblxuICAgICAgICAgIGlmIChzb3VuZC5fbm9kZSkge1xuICAgICAgICAgICAgLy8gSWYgd2UgYXJlIGZhbGxpbmcgYmFjaywgbWFrZSBzdXJlIHRoZSBwYW5uaW5nTW9kZWwgaXMgZXF1YWxwb3dlci5cbiAgICAgICAgICAgIHNvdW5kLl9wYW5uZXJBdHRyLnBhbm5pbmdNb2RlbCA9ICdlcXVhbHBvd2VyJztcblxuICAgICAgICAgICAgLy8gQ2hlY2sgaWYgdGhlcmUgaXMgYSBwYW5uZXIgc2V0dXAgYW5kIGNyZWF0ZSBhIG5ldyBvbmUgaWYgbm90LlxuICAgICAgICAgICAgaWYgKCFzb3VuZC5fcGFubmVyIHx8ICFzb3VuZC5fcGFubmVyLnBhbikge1xuICAgICAgICAgICAgICBzZXR1cFBhbm5lcihzb3VuZCwgcGFubmVyVHlwZSk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmIChwYW5uZXJUeXBlID09PSAnc3BhdGlhbCcpIHtcbiAgICAgICAgICAgICAgaWYgKHR5cGVvZiBzb3VuZC5fcGFubmVyLnBvc2l0aW9uWCAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgICAgICAgICBzb3VuZC5fcGFubmVyLnBvc2l0aW9uWC5zZXRWYWx1ZUF0VGltZShwYW4sIEhvd2xlci5jdHguY3VycmVudFRpbWUpO1xuICAgICAgICAgICAgICAgIHNvdW5kLl9wYW5uZXIucG9zaXRpb25ZLnNldFZhbHVlQXRUaW1lKDAsIEhvd2xlci5jdHguY3VycmVudFRpbWUpO1xuICAgICAgICAgICAgICAgIHNvdW5kLl9wYW5uZXIucG9zaXRpb25aLnNldFZhbHVlQXRUaW1lKDAsIEhvd2xlci5jdHguY3VycmVudFRpbWUpO1xuICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHNvdW5kLl9wYW5uZXIuc2V0UG9zaXRpb24ocGFuLCAwLCAwKTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgc291bmQuX3Bhbm5lci5wYW4uc2V0VmFsdWVBdFRpbWUocGFuLCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG5cbiAgICAgICAgICBzZWxmLl9lbWl0KCdzdGVyZW8nLCBzb3VuZC5faWQpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHJldHVybiBzb3VuZC5fc3RlcmVvO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIHNlbGY7XG4gIH07XG5cbiAgLyoqXG4gICAqIEdldC9zZXQgdGhlIDNEIHNwYXRpYWwgcG9zaXRpb24gb2YgdGhlIGF1ZGlvIHNvdXJjZSBmb3IgdGhpcyBzb3VuZCBvciBncm91cCByZWxhdGl2ZSB0byB0aGUgZ2xvYmFsIGxpc3RlbmVyLlxuICAgKiBAcGFyYW0gIHtOdW1iZXJ9IHggIFRoZSB4LXBvc2l0aW9uIG9mIHRoZSBhdWRpbyBzb3VyY2UuXG4gICAqIEBwYXJhbSAge051bWJlcn0geSAgVGhlIHktcG9zaXRpb24gb2YgdGhlIGF1ZGlvIHNvdXJjZS5cbiAgICogQHBhcmFtICB7TnVtYmVyfSB6ICBUaGUgei1wb3NpdGlvbiBvZiB0aGUgYXVkaW8gc291cmNlLlxuICAgKiBAcGFyYW0gIHtOdW1iZXJ9IGlkIChvcHRpb25hbCkgVGhlIHNvdW5kIElELiBJZiBub25lIGlzIHBhc3NlZCwgYWxsIGluIGdyb3VwIHdpbGwgYmUgdXBkYXRlZC5cbiAgICogQHJldHVybiB7SG93bC9BcnJheX0gICAgUmV0dXJucyBzZWxmIG9yIHRoZSBjdXJyZW50IDNEIHNwYXRpYWwgcG9zaXRpb246IFt4LCB5LCB6XS5cbiAgICovXG4gIEhvd2wucHJvdG90eXBlLnBvcyA9IGZ1bmN0aW9uKHgsIHksIHosIGlkKSB7XG4gICAgdmFyIHNlbGYgPSB0aGlzO1xuXG4gICAgLy8gU3RvcCByaWdodCBoZXJlIGlmIG5vdCB1c2luZyBXZWIgQXVkaW8uXG4gICAgaWYgKCFzZWxmLl93ZWJBdWRpbykge1xuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfVxuXG4gICAgLy8gSWYgdGhlIHNvdW5kIGhhc24ndCBsb2FkZWQsIGFkZCBpdCB0byB0aGUgbG9hZCBxdWV1ZSB0byBjaGFuZ2UgcG9zaXRpb24gd2hlbiBjYXBhYmxlLlxuICAgIGlmIChzZWxmLl9zdGF0ZSAhPT0gJ2xvYWRlZCcpIHtcbiAgICAgIHNlbGYuX3F1ZXVlLnB1c2goe1xuICAgICAgICBldmVudDogJ3BvcycsXG4gICAgICAgIGFjdGlvbjogZnVuY3Rpb24oKSB7XG4gICAgICAgICAgc2VsZi5wb3MoeCwgeSwgeiwgaWQpO1xuICAgICAgICB9XG4gICAgICB9KTtcblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfVxuXG4gICAgLy8gU2V0IHRoZSBkZWZhdWx0cyBmb3Igb3B0aW9uYWwgJ3knICYgJ3onLlxuICAgIHkgPSAodHlwZW9mIHkgIT09ICdudW1iZXInKSA/IDAgOiB5O1xuICAgIHogPSAodHlwZW9mIHogIT09ICdudW1iZXInKSA/IC0wLjUgOiB6O1xuXG4gICAgLy8gU2V0dXAgdGhlIGdyb3VwJ3Mgc3BhdGlhbCBwb3NpdGlvbiBpZiBubyBJRCBpcyBwYXNzZWQuXG4gICAgaWYgKHR5cGVvZiBpZCA9PT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgIC8vIFJldHVybiB0aGUgZ3JvdXAncyBzcGF0aWFsIHBvc2l0aW9uIGlmIG5vIHBhcmFtZXRlcnMgYXJlIHBhc3NlZC5cbiAgICAgIGlmICh0eXBlb2YgeCA9PT0gJ251bWJlcicpIHtcbiAgICAgICAgc2VsZi5fcG9zID0gW3gsIHksIHpdO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgcmV0dXJuIHNlbGYuX3BvcztcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBDaGFuZ2UgdGhlIHNwYXRpYWwgcG9zaXRpb24gb2Ygb25lIG9yIGFsbCBzb3VuZHMgaW4gZ3JvdXAuXG4gICAgdmFyIGlkcyA9IHNlbGYuX2dldFNvdW5kSWRzKGlkKTtcbiAgICBmb3IgKHZhciBpPTA7IGk8aWRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAvLyBHZXQgdGhlIHNvdW5kLlxuICAgICAgdmFyIHNvdW5kID0gc2VsZi5fc291bmRCeUlkKGlkc1tpXSk7XG5cbiAgICAgIGlmIChzb3VuZCkge1xuICAgICAgICBpZiAodHlwZW9mIHggPT09ICdudW1iZXInKSB7XG4gICAgICAgICAgc291bmQuX3BvcyA9IFt4LCB5LCB6XTtcblxuICAgICAgICAgIGlmIChzb3VuZC5fbm9kZSkge1xuICAgICAgICAgICAgLy8gQ2hlY2sgaWYgdGhlcmUgaXMgYSBwYW5uZXIgc2V0dXAgYW5kIGNyZWF0ZSBhIG5ldyBvbmUgaWYgbm90LlxuICAgICAgICAgICAgaWYgKCFzb3VuZC5fcGFubmVyIHx8IHNvdW5kLl9wYW5uZXIucGFuKSB7XG4gICAgICAgICAgICAgIHNldHVwUGFubmVyKHNvdW5kLCAnc3BhdGlhbCcpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAodHlwZW9mIHNvdW5kLl9wYW5uZXIucG9zaXRpb25YICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgICAgICBzb3VuZC5fcGFubmVyLnBvc2l0aW9uWC5zZXRWYWx1ZUF0VGltZSh4LCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lKTtcbiAgICAgICAgICAgICAgc291bmQuX3Bhbm5lci5wb3NpdGlvblkuc2V0VmFsdWVBdFRpbWUoeSwgSG93bGVyLmN0eC5jdXJyZW50VGltZSk7XG4gICAgICAgICAgICAgIHNvdW5kLl9wYW5uZXIucG9zaXRpb25aLnNldFZhbHVlQXRUaW1lKHosIEhvd2xlci5jdHguY3VycmVudFRpbWUpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgc291bmQuX3Bhbm5lci5zZXRQb3NpdGlvbih4LCB5LCB6KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG5cbiAgICAgICAgICBzZWxmLl9lbWl0KCdwb3MnLCBzb3VuZC5faWQpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHJldHVybiBzb3VuZC5fcG9zO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIHNlbGY7XG4gIH07XG5cbiAgLyoqXG4gICAqIEdldC9zZXQgdGhlIGRpcmVjdGlvbiB0aGUgYXVkaW8gc291cmNlIGlzIHBvaW50aW5nIGluIHRoZSAzRCBjYXJ0ZXNpYW4gY29vcmRpbmF0ZVxuICAgKiBzcGFjZS4gRGVwZW5kaW5nIG9uIGhvdyBkaXJlY3Rpb24gdGhlIHNvdW5kIGlzLCBiYXNlZCBvbiB0aGUgYGNvbmVgIGF0dHJpYnV0ZXMsXG4gICAqIGEgc291bmQgcG9pbnRpbmcgYXdheSBmcm9tIHRoZSBsaXN0ZW5lciBjYW4gYmUgcXVpZXQgb3Igc2lsZW50LlxuICAgKiBAcGFyYW0gIHtOdW1iZXJ9IHggIFRoZSB4LW9yaWVudGF0aW9uIG9mIHRoZSBzb3VyY2UuXG4gICAqIEBwYXJhbSAge051bWJlcn0geSAgVGhlIHktb3JpZW50YXRpb24gb2YgdGhlIHNvdXJjZS5cbiAgICogQHBhcmFtICB7TnVtYmVyfSB6ICBUaGUgei1vcmllbnRhdGlvbiBvZiB0aGUgc291cmNlLlxuICAgKiBAcGFyYW0gIHtOdW1iZXJ9IGlkIChvcHRpb25hbCkgVGhlIHNvdW5kIElELiBJZiBub25lIGlzIHBhc3NlZCwgYWxsIGluIGdyb3VwIHdpbGwgYmUgdXBkYXRlZC5cbiAgICogQHJldHVybiB7SG93bC9BcnJheX0gICAgUmV0dXJucyBzZWxmIG9yIHRoZSBjdXJyZW50IDNEIHNwYXRpYWwgb3JpZW50YXRpb246IFt4LCB5LCB6XS5cbiAgICovXG4gIEhvd2wucHJvdG90eXBlLm9yaWVudGF0aW9uID0gZnVuY3Rpb24oeCwgeSwgeiwgaWQpIHtcbiAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAvLyBTdG9wIHJpZ2h0IGhlcmUgaWYgbm90IHVzaW5nIFdlYiBBdWRpby5cbiAgICBpZiAoIXNlbGYuX3dlYkF1ZGlvKSB7XG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9XG5cbiAgICAvLyBJZiB0aGUgc291bmQgaGFzbid0IGxvYWRlZCwgYWRkIGl0IHRvIHRoZSBsb2FkIHF1ZXVlIHRvIGNoYW5nZSBvcmllbnRhdGlvbiB3aGVuIGNhcGFibGUuXG4gICAgaWYgKHNlbGYuX3N0YXRlICE9PSAnbG9hZGVkJykge1xuICAgICAgc2VsZi5fcXVldWUucHVzaCh7XG4gICAgICAgIGV2ZW50OiAnb3JpZW50YXRpb24nLFxuICAgICAgICBhY3Rpb246IGZ1bmN0aW9uKCkge1xuICAgICAgICAgIHNlbGYub3JpZW50YXRpb24oeCwgeSwgeiwgaWQpO1xuICAgICAgICB9XG4gICAgICB9KTtcblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfVxuXG4gICAgLy8gU2V0IHRoZSBkZWZhdWx0cyBmb3Igb3B0aW9uYWwgJ3knICYgJ3onLlxuICAgIHkgPSAodHlwZW9mIHkgIT09ICdudW1iZXInKSA/IHNlbGYuX29yaWVudGF0aW9uWzFdIDogeTtcbiAgICB6ID0gKHR5cGVvZiB6ICE9PSAnbnVtYmVyJykgPyBzZWxmLl9vcmllbnRhdGlvblsyXSA6IHo7XG5cbiAgICAvLyBTZXR1cCB0aGUgZ3JvdXAncyBzcGF0aWFsIG9yaWVudGF0aW9uIGlmIG5vIElEIGlzIHBhc3NlZC5cbiAgICBpZiAodHlwZW9mIGlkID09PSAndW5kZWZpbmVkJykge1xuICAgICAgLy8gUmV0dXJuIHRoZSBncm91cCdzIHNwYXRpYWwgb3JpZW50YXRpb24gaWYgbm8gcGFyYW1ldGVycyBhcmUgcGFzc2VkLlxuICAgICAgaWYgKHR5cGVvZiB4ID09PSAnbnVtYmVyJykge1xuICAgICAgICBzZWxmLl9vcmllbnRhdGlvbiA9IFt4LCB5LCB6XTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHJldHVybiBzZWxmLl9vcmllbnRhdGlvbjtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBDaGFuZ2UgdGhlIHNwYXRpYWwgb3JpZW50YXRpb24gb2Ygb25lIG9yIGFsbCBzb3VuZHMgaW4gZ3JvdXAuXG4gICAgdmFyIGlkcyA9IHNlbGYuX2dldFNvdW5kSWRzKGlkKTtcbiAgICBmb3IgKHZhciBpPTA7IGk8aWRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAvLyBHZXQgdGhlIHNvdW5kLlxuICAgICAgdmFyIHNvdW5kID0gc2VsZi5fc291bmRCeUlkKGlkc1tpXSk7XG5cbiAgICAgIGlmIChzb3VuZCkge1xuICAgICAgICBpZiAodHlwZW9mIHggPT09ICdudW1iZXInKSB7XG4gICAgICAgICAgc291bmQuX29yaWVudGF0aW9uID0gW3gsIHksIHpdO1xuXG4gICAgICAgICAgaWYgKHNvdW5kLl9ub2RlKSB7XG4gICAgICAgICAgICAvLyBDaGVjayBpZiB0aGVyZSBpcyBhIHBhbm5lciBzZXR1cCBhbmQgY3JlYXRlIGEgbmV3IG9uZSBpZiBub3QuXG4gICAgICAgICAgICBpZiAoIXNvdW5kLl9wYW5uZXIpIHtcbiAgICAgICAgICAgICAgLy8gTWFrZSBzdXJlIHdlIGhhdmUgYSBwb3NpdGlvbiB0byBzZXR1cCB0aGUgbm9kZSB3aXRoLlxuICAgICAgICAgICAgICBpZiAoIXNvdW5kLl9wb3MpIHtcbiAgICAgICAgICAgICAgICBzb3VuZC5fcG9zID0gc2VsZi5fcG9zIHx8IFswLCAwLCAtMC41XTtcbiAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgIHNldHVwUGFubmVyKHNvdW5kLCAnc3BhdGlhbCcpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAodHlwZW9mIHNvdW5kLl9wYW5uZXIub3JpZW50YXRpb25YICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgICAgICBzb3VuZC5fcGFubmVyLm9yaWVudGF0aW9uWC5zZXRWYWx1ZUF0VGltZSh4LCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lKTtcbiAgICAgICAgICAgICAgc291bmQuX3Bhbm5lci5vcmllbnRhdGlvblkuc2V0VmFsdWVBdFRpbWUoeSwgSG93bGVyLmN0eC5jdXJyZW50VGltZSk7XG4gICAgICAgICAgICAgIHNvdW5kLl9wYW5uZXIub3JpZW50YXRpb25aLnNldFZhbHVlQXRUaW1lKHosIEhvd2xlci5jdHguY3VycmVudFRpbWUpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgc291bmQuX3Bhbm5lci5zZXRPcmllbnRhdGlvbih4LCB5LCB6KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG5cbiAgICAgICAgICBzZWxmLl9lbWl0KCdvcmllbnRhdGlvbicsIHNvdW5kLl9pZCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgcmV0dXJuIHNvdW5kLl9vcmllbnRhdGlvbjtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIHJldHVybiBzZWxmO1xuICB9O1xuXG4gIC8qKlxuICAgKiBHZXQvc2V0IHRoZSBwYW5uZXIgbm9kZSdzIGF0dHJpYnV0ZXMgZm9yIGEgc291bmQgb3IgZ3JvdXAgb2Ygc291bmRzLlxuICAgKiBUaGlzIG1ldGhvZCBjYW4gb3B0aW9uYWxsIHRha2UgMCwgMSBvciAyIGFyZ3VtZW50cy5cbiAgICogICBwYW5uZXJBdHRyKCkgLT4gUmV0dXJucyB0aGUgZ3JvdXAncyB2YWx1ZXMuXG4gICAqICAgcGFubmVyQXR0cihpZCkgLT4gUmV0dXJucyB0aGUgc291bmQgaWQncyB2YWx1ZXMuXG4gICAqICAgcGFubmVyQXR0cihvKSAtPiBTZXQncyB0aGUgdmFsdWVzIG9mIGFsbCBzb3VuZHMgaW4gdGhpcyBIb3dsIGdyb3VwLlxuICAgKiAgIHBhbm5lckF0dHIobywgaWQpIC0+IFNldCdzIHRoZSB2YWx1ZXMgb2YgcGFzc2VkIHNvdW5kIGlkLlxuICAgKlxuICAgKiAgIEF0dHJpYnV0ZXM6XG4gICAqICAgICBjb25lSW5uZXJBbmdsZSAtICgzNjAgYnkgZGVmYXVsdCkgQSBwYXJhbWV0ZXIgZm9yIGRpcmVjdGlvbmFsIGF1ZGlvIHNvdXJjZXMsIHRoaXMgaXMgYW4gYW5nbGUsIGluIGRlZ3JlZXMsXG4gICAqICAgICAgICAgICAgICAgICAgICAgIGluc2lkZSBvZiB3aGljaCB0aGVyZSB3aWxsIGJlIG5vIHZvbHVtZSByZWR1Y3Rpb24uXG4gICAqICAgICBjb25lT3V0ZXJBbmdsZSAtICgzNjAgYnkgZGVmYXVsdCkgQSBwYXJhbWV0ZXIgZm9yIGRpcmVjdGlvbmFsIGF1ZGlvIHNvdXJjZXMsIHRoaXMgaXMgYW4gYW5nbGUsIGluIGRlZ3JlZXMsXG4gICAqICAgICAgICAgICAgICAgICAgICAgIG91dHNpZGUgb2Ygd2hpY2ggdGhlIHZvbHVtZSB3aWxsIGJlIHJlZHVjZWQgdG8gYSBjb25zdGFudCB2YWx1ZSBvZiBgY29uZU91dGVyR2FpbmAuXG4gICAqICAgICBjb25lT3V0ZXJHYWluIC0gKDAgYnkgZGVmYXVsdCkgQSBwYXJhbWV0ZXIgZm9yIGRpcmVjdGlvbmFsIGF1ZGlvIHNvdXJjZXMsIHRoaXMgaXMgdGhlIGdhaW4gb3V0c2lkZSBvZiB0aGVcbiAgICogICAgICAgICAgICAgICAgICAgICBgY29uZU91dGVyQW5nbGVgLiBJdCBpcyBhIGxpbmVhciB2YWx1ZSBpbiB0aGUgcmFuZ2UgYFswLCAxXWAuXG4gICAqICAgICBkaXN0YW5jZU1vZGVsIC0gKCdpbnZlcnNlJyBieSBkZWZhdWx0KSBEZXRlcm1pbmVzIGFsZ29yaXRobSB1c2VkIHRvIHJlZHVjZSB2b2x1bWUgYXMgYXVkaW8gbW92ZXMgYXdheSBmcm9tXG4gICAqICAgICAgICAgICAgICAgICAgICAgbGlzdGVuZXIuIENhbiBiZSBgbGluZWFyYCwgYGludmVyc2VgIG9yIGBleHBvbmVudGlhbC5cbiAgICogICAgIG1heERpc3RhbmNlIC0gKDEwMDAwIGJ5IGRlZmF1bHQpIFRoZSBtYXhpbXVtIGRpc3RhbmNlIGJldHdlZW4gc291cmNlIGFuZCBsaXN0ZW5lciwgYWZ0ZXIgd2hpY2ggdGhlIHZvbHVtZVxuICAgKiAgICAgICAgICAgICAgICAgICB3aWxsIG5vdCBiZSByZWR1Y2VkIGFueSBmdXJ0aGVyLlxuICAgKiAgICAgcmVmRGlzdGFuY2UgLSAoMSBieSBkZWZhdWx0KSBBIHJlZmVyZW5jZSBkaXN0YW5jZSBmb3IgcmVkdWNpbmcgdm9sdW1lIGFzIHNvdXJjZSBtb3ZlcyBmdXJ0aGVyIGZyb20gdGhlIGxpc3RlbmVyLlxuICAgKiAgICAgICAgICAgICAgICAgICBUaGlzIGlzIHNpbXBseSBhIHZhcmlhYmxlIG9mIHRoZSBkaXN0YW5jZSBtb2RlbCBhbmQgaGFzIGEgZGlmZmVyZW50IGVmZmVjdCBkZXBlbmRpbmcgb24gd2hpY2ggbW9kZWxcbiAgICogICAgICAgICAgICAgICAgICAgaXMgdXNlZCBhbmQgdGhlIHNjYWxlIG9mIHlvdXIgY29vcmRpbmF0ZXMuIEdlbmVyYWxseSwgdm9sdW1lIHdpbGwgYmUgZXF1YWwgdG8gMSBhdCB0aGlzIGRpc3RhbmNlLlxuICAgKiAgICAgcm9sbG9mZkZhY3RvciAtICgxIGJ5IGRlZmF1bHQpIEhvdyBxdWlja2x5IHRoZSB2b2x1bWUgcmVkdWNlcyBhcyBzb3VyY2UgbW92ZXMgZnJvbSBsaXN0ZW5lci4gVGhpcyBpcyBzaW1wbHkgYVxuICAgKiAgICAgICAgICAgICAgICAgICAgIHZhcmlhYmxlIG9mIHRoZSBkaXN0YW5jZSBtb2RlbCBhbmQgY2FuIGJlIGluIHRoZSByYW5nZSBvZiBgWzAsIDFdYCB3aXRoIGBsaW5lYXJgIGFuZCBgWzAsIFx1MjIxRV1gXG4gICAqICAgICAgICAgICAgICAgICAgICAgd2l0aCBgaW52ZXJzZWAgYW5kIGBleHBvbmVudGlhbGAuXG4gICAqICAgICBwYW5uaW5nTW9kZWwgLSAoJ0hSVEYnIGJ5IGRlZmF1bHQpIERldGVybWluZXMgd2hpY2ggc3BhdGlhbGl6YXRpb24gYWxnb3JpdGhtIGlzIHVzZWQgdG8gcG9zaXRpb24gYXVkaW8uXG4gICAqICAgICAgICAgICAgICAgICAgICAgQ2FuIGJlIGBIUlRGYCBvciBgZXF1YWxwb3dlcmAuXG4gICAqXG4gICAqIEByZXR1cm4ge0hvd2wvT2JqZWN0fSBSZXR1cm5zIHNlbGYgb3IgY3VycmVudCBwYW5uZXIgYXR0cmlidXRlcy5cbiAgICovXG4gIEhvd2wucHJvdG90eXBlLnBhbm5lckF0dHIgPSBmdW5jdGlvbigpIHtcbiAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgdmFyIGFyZ3MgPSBhcmd1bWVudHM7XG4gICAgdmFyIG8sIGlkLCBzb3VuZDtcblxuICAgIC8vIFN0b3AgcmlnaHQgaGVyZSBpZiBub3QgdXNpbmcgV2ViIEF1ZGlvLlxuICAgIGlmICghc2VsZi5fd2ViQXVkaW8pIHtcbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH1cblxuICAgIC8vIERldGVybWluZSB0aGUgdmFsdWVzIGJhc2VkIG9uIGFyZ3VtZW50cy5cbiAgICBpZiAoYXJncy5sZW5ndGggPT09IDApIHtcbiAgICAgIC8vIFJldHVybiB0aGUgZ3JvdXAncyBwYW5uZXIgYXR0cmlidXRlIHZhbHVlcy5cbiAgICAgIHJldHVybiBzZWxmLl9wYW5uZXJBdHRyO1xuICAgIH0gZWxzZSBpZiAoYXJncy5sZW5ndGggPT09IDEpIHtcbiAgICAgIGlmICh0eXBlb2YgYXJnc1swXSA9PT0gJ29iamVjdCcpIHtcbiAgICAgICAgbyA9IGFyZ3NbMF07XG5cbiAgICAgICAgLy8gU2V0IHRoZSBncm91J3MgcGFubmVyIGF0dHJpYnV0ZSB2YWx1ZXMuXG4gICAgICAgIGlmICh0eXBlb2YgaWQgPT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgICAgaWYgKCFvLnBhbm5lckF0dHIpIHtcbiAgICAgICAgICAgIG8ucGFubmVyQXR0ciA9IHtcbiAgICAgICAgICAgICAgY29uZUlubmVyQW5nbGU6IG8uY29uZUlubmVyQW5nbGUsXG4gICAgICAgICAgICAgIGNvbmVPdXRlckFuZ2xlOiBvLmNvbmVPdXRlckFuZ2xlLFxuICAgICAgICAgICAgICBjb25lT3V0ZXJHYWluOiBvLmNvbmVPdXRlckdhaW4sXG4gICAgICAgICAgICAgIGRpc3RhbmNlTW9kZWw6IG8uZGlzdGFuY2VNb2RlbCxcbiAgICAgICAgICAgICAgbWF4RGlzdGFuY2U6IG8ubWF4RGlzdGFuY2UsXG4gICAgICAgICAgICAgIHJlZkRpc3RhbmNlOiBvLnJlZkRpc3RhbmNlLFxuICAgICAgICAgICAgICByb2xsb2ZmRmFjdG9yOiBvLnJvbGxvZmZGYWN0b3IsXG4gICAgICAgICAgICAgIHBhbm5pbmdNb2RlbDogby5wYW5uaW5nTW9kZWxcbiAgICAgICAgICAgIH07XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgc2VsZi5fcGFubmVyQXR0ciA9IHtcbiAgICAgICAgICAgIGNvbmVJbm5lckFuZ2xlOiB0eXBlb2Ygby5wYW5uZXJBdHRyLmNvbmVJbm5lckFuZ2xlICE9PSAndW5kZWZpbmVkJyA/IG8ucGFubmVyQXR0ci5jb25lSW5uZXJBbmdsZSA6IHNlbGYuX2NvbmVJbm5lckFuZ2xlLFxuICAgICAgICAgICAgY29uZU91dGVyQW5nbGU6IHR5cGVvZiBvLnBhbm5lckF0dHIuY29uZU91dGVyQW5nbGUgIT09ICd1bmRlZmluZWQnID8gby5wYW5uZXJBdHRyLmNvbmVPdXRlckFuZ2xlIDogc2VsZi5fY29uZU91dGVyQW5nbGUsXG4gICAgICAgICAgICBjb25lT3V0ZXJHYWluOiB0eXBlb2Ygby5wYW5uZXJBdHRyLmNvbmVPdXRlckdhaW4gIT09ICd1bmRlZmluZWQnID8gby5wYW5uZXJBdHRyLmNvbmVPdXRlckdhaW4gOiBzZWxmLl9jb25lT3V0ZXJHYWluLFxuICAgICAgICAgICAgZGlzdGFuY2VNb2RlbDogdHlwZW9mIG8ucGFubmVyQXR0ci5kaXN0YW5jZU1vZGVsICE9PSAndW5kZWZpbmVkJyA/IG8ucGFubmVyQXR0ci5kaXN0YW5jZU1vZGVsIDogc2VsZi5fZGlzdGFuY2VNb2RlbCxcbiAgICAgICAgICAgIG1heERpc3RhbmNlOiB0eXBlb2Ygby5wYW5uZXJBdHRyLm1heERpc3RhbmNlICE9PSAndW5kZWZpbmVkJyA/IG8ucGFubmVyQXR0ci5tYXhEaXN0YW5jZSA6IHNlbGYuX21heERpc3RhbmNlLFxuICAgICAgICAgICAgcmVmRGlzdGFuY2U6IHR5cGVvZiBvLnBhbm5lckF0dHIucmVmRGlzdGFuY2UgIT09ICd1bmRlZmluZWQnID8gby5wYW5uZXJBdHRyLnJlZkRpc3RhbmNlIDogc2VsZi5fcmVmRGlzdGFuY2UsXG4gICAgICAgICAgICByb2xsb2ZmRmFjdG9yOiB0eXBlb2Ygby5wYW5uZXJBdHRyLnJvbGxvZmZGYWN0b3IgIT09ICd1bmRlZmluZWQnID8gby5wYW5uZXJBdHRyLnJvbGxvZmZGYWN0b3IgOiBzZWxmLl9yb2xsb2ZmRmFjdG9yLFxuICAgICAgICAgICAgcGFubmluZ01vZGVsOiB0eXBlb2Ygby5wYW5uZXJBdHRyLnBhbm5pbmdNb2RlbCAhPT0gJ3VuZGVmaW5lZCcgPyBvLnBhbm5lckF0dHIucGFubmluZ01vZGVsIDogc2VsZi5fcGFubmluZ01vZGVsXG4gICAgICAgICAgfTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gUmV0dXJuIHRoaXMgc291bmQncyBwYW5uZXIgYXR0cmlidXRlIHZhbHVlcy5cbiAgICAgICAgc291bmQgPSBzZWxmLl9zb3VuZEJ5SWQocGFyc2VJbnQoYXJnc1swXSwgMTApKTtcbiAgICAgICAgcmV0dXJuIHNvdW5kID8gc291bmQuX3Bhbm5lckF0dHIgOiBzZWxmLl9wYW5uZXJBdHRyO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoYXJncy5sZW5ndGggPT09IDIpIHtcbiAgICAgIG8gPSBhcmdzWzBdO1xuICAgICAgaWQgPSBwYXJzZUludChhcmdzWzFdLCAxMCk7XG4gICAgfVxuXG4gICAgLy8gVXBkYXRlIHRoZSB2YWx1ZXMgb2YgdGhlIHNwZWNpZmllZCBzb3VuZHMuXG4gICAgdmFyIGlkcyA9IHNlbGYuX2dldFNvdW5kSWRzKGlkKTtcbiAgICBmb3IgKHZhciBpPTA7IGk8aWRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICBzb3VuZCA9IHNlbGYuX3NvdW5kQnlJZChpZHNbaV0pO1xuXG4gICAgICBpZiAoc291bmQpIHtcbiAgICAgICAgLy8gTWVyZ2UgdGhlIG5ldyB2YWx1ZXMgaW50byB0aGUgc291bmQuXG4gICAgICAgIHZhciBwYSA9IHNvdW5kLl9wYW5uZXJBdHRyO1xuICAgICAgICBwYSA9IHtcbiAgICAgICAgICBjb25lSW5uZXJBbmdsZTogdHlwZW9mIG8uY29uZUlubmVyQW5nbGUgIT09ICd1bmRlZmluZWQnID8gby5jb25lSW5uZXJBbmdsZSA6IHBhLmNvbmVJbm5lckFuZ2xlLFxuICAgICAgICAgIGNvbmVPdXRlckFuZ2xlOiB0eXBlb2Ygby5jb25lT3V0ZXJBbmdsZSAhPT0gJ3VuZGVmaW5lZCcgPyBvLmNvbmVPdXRlckFuZ2xlIDogcGEuY29uZU91dGVyQW5nbGUsXG4gICAgICAgICAgY29uZU91dGVyR2FpbjogdHlwZW9mIG8uY29uZU91dGVyR2FpbiAhPT0gJ3VuZGVmaW5lZCcgPyBvLmNvbmVPdXRlckdhaW4gOiBwYS5jb25lT3V0ZXJHYWluLFxuICAgICAgICAgIGRpc3RhbmNlTW9kZWw6IHR5cGVvZiBvLmRpc3RhbmNlTW9kZWwgIT09ICd1bmRlZmluZWQnID8gby5kaXN0YW5jZU1vZGVsIDogcGEuZGlzdGFuY2VNb2RlbCxcbiAgICAgICAgICBtYXhEaXN0YW5jZTogdHlwZW9mIG8ubWF4RGlzdGFuY2UgIT09ICd1bmRlZmluZWQnID8gby5tYXhEaXN0YW5jZSA6IHBhLm1heERpc3RhbmNlLFxuICAgICAgICAgIHJlZkRpc3RhbmNlOiB0eXBlb2Ygby5yZWZEaXN0YW5jZSAhPT0gJ3VuZGVmaW5lZCcgPyBvLnJlZkRpc3RhbmNlIDogcGEucmVmRGlzdGFuY2UsXG4gICAgICAgICAgcm9sbG9mZkZhY3RvcjogdHlwZW9mIG8ucm9sbG9mZkZhY3RvciAhPT0gJ3VuZGVmaW5lZCcgPyBvLnJvbGxvZmZGYWN0b3IgOiBwYS5yb2xsb2ZmRmFjdG9yLFxuICAgICAgICAgIHBhbm5pbmdNb2RlbDogdHlwZW9mIG8ucGFubmluZ01vZGVsICE9PSAndW5kZWZpbmVkJyA/IG8ucGFubmluZ01vZGVsIDogcGEucGFubmluZ01vZGVsXG4gICAgICAgIH07XG5cbiAgICAgICAgLy8gQ3JlYXRlIGEgbmV3IHBhbm5lciBub2RlIGlmIG9uZSBkb2Vzbid0IGFscmVhZHkgZXhpc3QuXG4gICAgICAgIHZhciBwYW5uZXIgPSBzb3VuZC5fcGFubmVyO1xuICAgICAgICBpZiAoIXBhbm5lcikge1xuICAgICAgICAgIC8vIE1ha2Ugc3VyZSB3ZSBoYXZlIGEgcG9zaXRpb24gdG8gc2V0dXAgdGhlIG5vZGUgd2l0aC5cbiAgICAgICAgICBpZiAoIXNvdW5kLl9wb3MpIHtcbiAgICAgICAgICAgIHNvdW5kLl9wb3MgPSBzZWxmLl9wb3MgfHwgWzAsIDAsIC0wLjVdO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIC8vIENyZWF0ZSBhIG5ldyBwYW5uZXIgbm9kZS5cbiAgICAgICAgICBzZXR1cFBhbm5lcihzb3VuZCwgJ3NwYXRpYWwnKTtcbiAgICAgICAgICBwYW5uZXIgPSBzb3VuZC5fcGFubmVyXG4gICAgICAgIH1cblxuICAgICAgICAvLyBVcGRhdGUgdGhlIHBhbm5lciB2YWx1ZXMgb3IgY3JlYXRlIGEgbmV3IHBhbm5lciBpZiBub25lIGV4aXN0cy5cbiAgICAgICAgcGFubmVyLmNvbmVJbm5lckFuZ2xlID0gcGEuY29uZUlubmVyQW5nbGU7XG4gICAgICAgIHBhbm5lci5jb25lT3V0ZXJBbmdsZSA9IHBhLmNvbmVPdXRlckFuZ2xlO1xuICAgICAgICBwYW5uZXIuY29uZU91dGVyR2FpbiA9IHBhLmNvbmVPdXRlckdhaW47XG4gICAgICAgIHBhbm5lci5kaXN0YW5jZU1vZGVsID0gcGEuZGlzdGFuY2VNb2RlbDtcbiAgICAgICAgcGFubmVyLm1heERpc3RhbmNlID0gcGEubWF4RGlzdGFuY2U7XG4gICAgICAgIHBhbm5lci5yZWZEaXN0YW5jZSA9IHBhLnJlZkRpc3RhbmNlO1xuICAgICAgICBwYW5uZXIucm9sbG9mZkZhY3RvciA9IHBhLnJvbGxvZmZGYWN0b3I7XG4gICAgICAgIHBhbm5lci5wYW5uaW5nTW9kZWwgPSBwYS5wYW5uaW5nTW9kZWw7XG4gICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIHNlbGY7XG4gIH07XG5cbiAgLyoqIFNpbmdsZSBTb3VuZCBNZXRob2RzICoqL1xuICAvKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqL1xuXG4gIC8qKlxuICAgKiBBZGQgbmV3IHByb3BlcnRpZXMgdG8gdGhlIGNvcmUgU291bmQgaW5pdC5cbiAgICogQHBhcmFtICB7RnVuY3Rpb259IF9zdXBlciBDb3JlIFNvdW5kIGluaXQgbWV0aG9kLlxuICAgKiBAcmV0dXJuIHtTb3VuZH1cbiAgICovXG4gIFNvdW5kLnByb3RvdHlwZS5pbml0ID0gKGZ1bmN0aW9uKF9zdXBlcikge1xuICAgIHJldHVybiBmdW5jdGlvbigpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcbiAgICAgIHZhciBwYXJlbnQgPSBzZWxmLl9wYXJlbnQ7XG5cbiAgICAgIC8vIFNldHVwIHVzZXItZGVmaW5lZCBkZWZhdWx0IHByb3BlcnRpZXMuXG4gICAgICBzZWxmLl9vcmllbnRhdGlvbiA9IHBhcmVudC5fb3JpZW50YXRpb247XG4gICAgICBzZWxmLl9zdGVyZW8gPSBwYXJlbnQuX3N0ZXJlbztcbiAgICAgIHNlbGYuX3BvcyA9IHBhcmVudC5fcG9zO1xuICAgICAgc2VsZi5fcGFubmVyQXR0ciA9IHBhcmVudC5fcGFubmVyQXR0cjtcblxuICAgICAgLy8gQ29tcGxldGUgaW5pdGlsaXphdGlvbiB3aXRoIGhvd2xlci5qcyBjb3JlIFNvdW5kJ3MgaW5pdCBmdW5jdGlvbi5cbiAgICAgIF9zdXBlci5jYWxsKHRoaXMpO1xuXG4gICAgICAvLyBJZiBhIHN0ZXJlbyBvciBwb3NpdGlvbiB3YXMgc3BlY2lmaWVkLCBzZXQgaXQgdXAuXG4gICAgICBpZiAoc2VsZi5fc3RlcmVvKSB7XG4gICAgICAgIHBhcmVudC5zdGVyZW8oc2VsZi5fc3RlcmVvKTtcbiAgICAgIH0gZWxzZSBpZiAoc2VsZi5fcG9zKSB7XG4gICAgICAgIHBhcmVudC5wb3Moc2VsZi5fcG9zWzBdLCBzZWxmLl9wb3NbMV0sIHNlbGYuX3Bvc1syXSwgc2VsZi5faWQpO1xuICAgICAgfVxuICAgIH07XG4gIH0pKFNvdW5kLnByb3RvdHlwZS5pbml0KTtcblxuICAvKipcbiAgICogT3ZlcnJpZGUgdGhlIFNvdW5kLnJlc2V0IG1ldGhvZCB0byBjbGVhbiB1cCBwcm9wZXJ0aWVzIGZyb20gdGhlIHNwYXRpYWwgcGx1Z2luLlxuICAgKiBAcGFyYW0gIHtGdW5jdGlvbn0gX3N1cGVyIFNvdW5kIHJlc2V0IG1ldGhvZC5cbiAgICogQHJldHVybiB7U291bmR9XG4gICAqL1xuICBTb3VuZC5wcm90b3R5cGUucmVzZXQgPSAoZnVuY3Rpb24oX3N1cGVyKSB7XG4gICAgcmV0dXJuIGZ1bmN0aW9uKCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuICAgICAgdmFyIHBhcmVudCA9IHNlbGYuX3BhcmVudDtcblxuICAgICAgLy8gUmVzZXQgYWxsIHNwYXRpYWwgcGx1Z2luIHByb3BlcnRpZXMgb24gdGhpcyBzb3VuZC5cbiAgICAgIHNlbGYuX29yaWVudGF0aW9uID0gcGFyZW50Ll9vcmllbnRhdGlvbjtcbiAgICAgIHNlbGYuX3N0ZXJlbyA9IHBhcmVudC5fc3RlcmVvO1xuICAgICAgc2VsZi5fcG9zID0gcGFyZW50Ll9wb3M7XG4gICAgICBzZWxmLl9wYW5uZXJBdHRyID0gcGFyZW50Ll9wYW5uZXJBdHRyO1xuXG4gICAgICAvLyBJZiBhIHN0ZXJlbyBvciBwb3NpdGlvbiB3YXMgc3BlY2lmaWVkLCBzZXQgaXQgdXAuXG4gICAgICBpZiAoc2VsZi5fc3RlcmVvKSB7XG4gICAgICAgIHBhcmVudC5zdGVyZW8oc2VsZi5fc3RlcmVvKTtcbiAgICAgIH0gZWxzZSBpZiAoc2VsZi5fcG9zKSB7XG4gICAgICAgIHBhcmVudC5wb3Moc2VsZi5fcG9zWzBdLCBzZWxmLl9wb3NbMV0sIHNlbGYuX3Bvc1syXSwgc2VsZi5faWQpO1xuICAgICAgfSBlbHNlIGlmIChzZWxmLl9wYW5uZXIpIHtcbiAgICAgICAgLy8gRGlzY29ubmVjdCB0aGUgcGFubmVyLlxuICAgICAgICBzZWxmLl9wYW5uZXIuZGlzY29ubmVjdCgwKTtcbiAgICAgICAgc2VsZi5fcGFubmVyID0gdW5kZWZpbmVkO1xuICAgICAgICBwYXJlbnQuX3JlZnJlc2hCdWZmZXIoc2VsZik7XG4gICAgICB9XG5cbiAgICAgIC8vIENvbXBsZXRlIHJlc2V0dGluZyBvZiB0aGUgc291bmQuXG4gICAgICByZXR1cm4gX3N1cGVyLmNhbGwodGhpcyk7XG4gICAgfTtcbiAgfSkoU291bmQucHJvdG90eXBlLnJlc2V0KTtcblxuICAvKiogSGVscGVyIE1ldGhvZHMgKiovXG4gIC8qKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKiovXG5cbiAgLyoqXG4gICAqIENyZWF0ZSBhIG5ldyBwYW5uZXIgbm9kZSBhbmQgc2F2ZSBpdCBvbiB0aGUgc291bmQuXG4gICAqIEBwYXJhbSAge1NvdW5kfSBzb3VuZCBTcGVjaWZpYyBzb3VuZCB0byBzZXR1cCBwYW5uaW5nIG9uLlxuICAgKiBAcGFyYW0ge1N0cmluZ30gdHlwZSBUeXBlIG9mIHBhbm5lciB0byBjcmVhdGU6ICdzdGVyZW8nIG9yICdzcGF0aWFsJy5cbiAgICovXG4gIHZhciBzZXR1cFBhbm5lciA9IGZ1bmN0aW9uKHNvdW5kLCB0eXBlKSB7XG4gICAgdHlwZSA9IHR5cGUgfHwgJ3NwYXRpYWwnO1xuXG4gICAgLy8gQ3JlYXRlIHRoZSBuZXcgcGFubmVyIG5vZGUuXG4gICAgaWYgKHR5cGUgPT09ICdzcGF0aWFsJykge1xuICAgICAgc291bmQuX3Bhbm5lciA9IEhvd2xlci5jdHguY3JlYXRlUGFubmVyKCk7XG4gICAgICBzb3VuZC5fcGFubmVyLmNvbmVJbm5lckFuZ2xlID0gc291bmQuX3Bhbm5lckF0dHIuY29uZUlubmVyQW5nbGU7XG4gICAgICBzb3VuZC5fcGFubmVyLmNvbmVPdXRlckFuZ2xlID0gc291bmQuX3Bhbm5lckF0dHIuY29uZU91dGVyQW5nbGU7XG4gICAgICBzb3VuZC5fcGFubmVyLmNvbmVPdXRlckdhaW4gPSBzb3VuZC5fcGFubmVyQXR0ci5jb25lT3V0ZXJHYWluO1xuICAgICAgc291bmQuX3Bhbm5lci5kaXN0YW5jZU1vZGVsID0gc291bmQuX3Bhbm5lckF0dHIuZGlzdGFuY2VNb2RlbDtcbiAgICAgIHNvdW5kLl9wYW5uZXIubWF4RGlzdGFuY2UgPSBzb3VuZC5fcGFubmVyQXR0ci5tYXhEaXN0YW5jZTtcbiAgICAgIHNvdW5kLl9wYW5uZXIucmVmRGlzdGFuY2UgPSBzb3VuZC5fcGFubmVyQXR0ci5yZWZEaXN0YW5jZTtcbiAgICAgIHNvdW5kLl9wYW5uZXIucm9sbG9mZkZhY3RvciA9IHNvdW5kLl9wYW5uZXJBdHRyLnJvbGxvZmZGYWN0b3I7XG4gICAgICBzb3VuZC5fcGFubmVyLnBhbm5pbmdNb2RlbCA9IHNvdW5kLl9wYW5uZXJBdHRyLnBhbm5pbmdNb2RlbDtcblxuICAgICAgaWYgKHR5cGVvZiBzb3VuZC5fcGFubmVyLnBvc2l0aW9uWCAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgc291bmQuX3Bhbm5lci5wb3NpdGlvblguc2V0VmFsdWVBdFRpbWUoc291bmQuX3Bvc1swXSwgSG93bGVyLmN0eC5jdXJyZW50VGltZSk7XG4gICAgICAgIHNvdW5kLl9wYW5uZXIucG9zaXRpb25ZLnNldFZhbHVlQXRUaW1lKHNvdW5kLl9wb3NbMV0sIEhvd2xlci5jdHguY3VycmVudFRpbWUpO1xuICAgICAgICBzb3VuZC5fcGFubmVyLnBvc2l0aW9uWi5zZXRWYWx1ZUF0VGltZShzb3VuZC5fcG9zWzJdLCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHNvdW5kLl9wYW5uZXIuc2V0UG9zaXRpb24oc291bmQuX3Bvc1swXSwgc291bmQuX3Bvc1sxXSwgc291bmQuX3Bvc1syXSk7XG4gICAgICB9XG5cbiAgICAgIGlmICh0eXBlb2Ygc291bmQuX3Bhbm5lci5vcmllbnRhdGlvblggIT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgIHNvdW5kLl9wYW5uZXIub3JpZW50YXRpb25YLnNldFZhbHVlQXRUaW1lKHNvdW5kLl9vcmllbnRhdGlvblswXSwgSG93bGVyLmN0eC5jdXJyZW50VGltZSk7XG4gICAgICAgIHNvdW5kLl9wYW5uZXIub3JpZW50YXRpb25ZLnNldFZhbHVlQXRUaW1lKHNvdW5kLl9vcmllbnRhdGlvblsxXSwgSG93bGVyLmN0eC5jdXJyZW50VGltZSk7XG4gICAgICAgIHNvdW5kLl9wYW5uZXIub3JpZW50YXRpb25aLnNldFZhbHVlQXRUaW1lKHNvdW5kLl9vcmllbnRhdGlvblsyXSwgSG93bGVyLmN0eC5jdXJyZW50VGltZSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBzb3VuZC5fcGFubmVyLnNldE9yaWVudGF0aW9uKHNvdW5kLl9vcmllbnRhdGlvblswXSwgc291bmQuX29yaWVudGF0aW9uWzFdLCBzb3VuZC5fb3JpZW50YXRpb25bMl0pO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICBzb3VuZC5fcGFubmVyID0gSG93bGVyLmN0eC5jcmVhdGVTdGVyZW9QYW5uZXIoKTtcbiAgICAgIHNvdW5kLl9wYW5uZXIucGFuLnNldFZhbHVlQXRUaW1lKHNvdW5kLl9zdGVyZW8sIEhvd2xlci5jdHguY3VycmVudFRpbWUpO1xuICAgIH1cblxuICAgIHNvdW5kLl9wYW5uZXIuY29ubmVjdChzb3VuZC5fbm9kZSk7XG5cbiAgICAvLyBVcGRhdGUgdGhlIGNvbm5lY3Rpb25zLlxuICAgIGlmICghc291bmQuX3BhdXNlZCkge1xuICAgICAgc291bmQuX3BhcmVudC5wYXVzZShzb3VuZC5faWQsIHRydWUpLnBsYXkoc291bmQuX2lkLCB0cnVlKTtcbiAgICB9XG4gIH07XG59KSgpO1xuIiwgImltcG9ydCAqIGFzIFRIUkVFIGZyb20gJ3RocmVlJztcbmltcG9ydCB7IFNvdW5kTWFuYWdlciB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHsgU0hJRlRTIH0gZnJvbSAnLi9jb25maWcnO1xuaW1wb3J0IHsgTW9uc3Rlcldhc2hHYW1lIH0gZnJvbSAnLi9nYW1lJztcbmltcG9ydCB7IEh1ZENvbnRyb2xsZXIgfSBmcm9tICcuL2h1ZCc7XG5pbXBvcnQgeyBnZXRMYW5nLCBpbml0TGFuZywgc2V0TGFuZyB9IGZyb20gJy4vaTE4bic7XG5pbXBvcnQge1xuICBjb21wdXRlUmFua0FuZE1lZGFsLFxuICBsb2FkU2F2ZURhdGEsXG4gIHBlcnNpc3RTYXZlRGF0YSxcbiAgcmVmcmVzaFRvdWNoQ29udHJvbExhYmVscyxcbiAgcmVnaXN0ZXJBdXRvU2F2ZSxcbiAgc2V0VG91Y2hDb250cm9sc0FjdGl2ZSxcbiAgdXBkYXRlUmVjb3JkLFxufSBmcm9tICcuL3BsYXRmb3JtJztcbmltcG9ydCB0eXBlIHsgTGFuZywgU2F2ZURhdGEsIFNoaWZ0SWQsIFVwZ3JhZGVJZCB9IGZyb20gJy4vdHlwZXMnO1xuaW1wb3J0IHsgRGlvcmFtYVdvcmxkIH0gZnJvbSAnLi93b3JsZCc7XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3QoKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IGNhbnZhcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnYW1lLWNhbnZhcycpIGFzIEhUTUxDYW52YXNFbGVtZW50O1xuICBjb25zdCB3b3JsZCA9IG5ldyBEaW9yYW1hV29ybGQoY2FudmFzKTtcbiAgY29uc3QgYXVkaW8gPSBuZXcgU291bmRNYW5hZ2VyKCk7XG5cbiAgLy8gTG9hZCAzRCBtb2RlbHMgJiBzYXZlZCBwcm9ncmVzc2lvbiBjb25jdXJyZW50bHkgd2l0aG91dCBibG9ja2luZyBmb3JldmVyXG4gIGNvbnN0IFtzYXZlRGF0YV0gPSBhd2FpdCBQcm9taXNlLmFsbChbbG9hZFNhdmVEYXRhKCksIHdvcmxkLmxvYWRBc3NldHMoKV0pO1xuICBsZXQgc2F2ZTogU2F2ZURhdGEgPSBzYXZlRGF0YTtcbiAgc2F2ZS5sYW5nID0gaW5pdExhbmcoc2F2ZS5sYW5nKTtcbiAgYXVkaW8uaW5pdChzYXZlLm11dGVkKTtcblxuICBjb25zdCB1bmxvY2tIYW5kbGVyID0gKCkgPT4gYXVkaW8udW5sb2NrRnJvbUdlc3R1cmUoKTtcbiAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgdW5sb2NrSGFuZGxlciwgeyBvbmNlOiB0cnVlIH0pO1xuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIHVubG9ja0hhbmRsZXIsIHsgb25jZTogdHJ1ZSB9KTtcblxuICBsZXQgaHVkITogSHVkQ29udHJvbGxlcjtcbiAgbGV0IGdhbWUhOiBNb25zdGVyV2FzaEdhbWU7XG5cbiAgaHVkID0gbmV3IEh1ZENvbnRyb2xsZXIoc2F2ZSwge1xuICAgIG9uU3RhcnRTaGlmdChzaGlmdElkOiBTaGlmdElkLCB1cGdyYWRlOiBVcGdyYWRlSWQsIHNlZWQ6IHN0cmluZykge1xuICAgICAgYXVkaW8udW5sb2NrRnJvbUdlc3R1cmUoKTtcbiAgICAgIGF1ZGlvLnBsYXkoJ3VpJyk7XG4gICAgICBzYXZlLmxhc3RTZWVkID0gc2VlZDtcbiAgICAgIHZvaWQgcGVyc2lzdFNhdmVEYXRhKHNhdmUpO1xuICAgICAgZ2FtZS5zdGFydFNoaWZ0KHNoaWZ0SWQsIHVwZ3JhZGUsIHNlZWQpO1xuICAgICAgc2V0VG91Y2hDb250cm9sc0FjdGl2ZSh0cnVlKTtcbiAgICB9LFxuICAgIG9uU2VsZWN0U2hpZnRQcmV2aWV3KHNoaWZ0SWQ6IFNoaWZ0SWQpIHtcbiAgICAgIGdhbWU/LnByZXZpZXdTaGlmdE9uVGl0bGUoc2hpZnRJZCk7XG4gICAgfSxcbiAgICBvblRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgICBjb25zdCBuZXh0ID0gIWF1ZGlvLmlzTXV0ZWQoKTtcbiAgICAgIGF1ZGlvLnNldE11dGVkKG5leHQpO1xuICAgICAgc2F2ZS5tdXRlZCA9IG5leHQ7XG4gICAgICB2b2lkIHBlcnNpc3RTYXZlRGF0YShzYXZlKTtcbiAgICAgIHJldHVybiBuZXh0O1xuICAgIH0sXG4gICAgb25QYXVzZUNoYW5nZShwYXVzZWQ6IGJvb2xlYW4pIHtcbiAgICAgIGlmIChnYW1lICYmIGdhbWUuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgICAgZ2FtZS5wYXVzZWQgPSBwYXVzZWQ7XG4gICAgICB9XG4gICAgfSxcbiAgICBvblJlY292ZXJJdGVtcygpIHtcbiAgICAgIGdhbWUucmVjb3Zlckl0ZW1zKCk7XG4gICAgfSxcbiAgICBvblJlc3RhcnRTaGlmdCgpIHtcbiAgICAgIGF1ZGlvLnBsYXkoJ3VpJyk7XG4gICAgICBnYW1lLnN0YXJ0U2hpZnQoZ2FtZS5zaGlmdElkLCBnYW1lLmFjdGl2ZVVwZ3JhZGUsIGdhbWUuc2VlZCk7XG4gICAgICBzZXRUb3VjaENvbnRyb2xzQWN0aXZlKHRydWUpO1xuICAgIH0sXG4gICAgb25SZXR1cm5UaXRsZSgpIHtcbiAgICAgIGF1ZGlvLnBsYXkoJ3VpJyk7XG4gICAgICBnYW1lLnJldHVyblRvVGl0bGUoKTtcbiAgICAgIHNldFRvdWNoQ29udHJvbHNBY3RpdmUoZmFsc2UpO1xuICAgIH0sXG4gICAgb25MYW5nQ2hhbmdlZChsYW5nOiBMYW5nKSB7XG4gICAgICBzYXZlLmxhbmcgPSBsYW5nO1xuICAgICAgdm9pZCBwZXJzaXN0U2F2ZURhdGEoc2F2ZSk7XG4gICAgICByZWZyZXNoVG91Y2hDb250cm9sTGFiZWxzKCk7XG4gICAgICBnYW1lPy5yZWZyZXNoTG9jYWxpemF0aW9uKCk7XG4gICAgfSxcbiAgfSk7XG5cbiAgZ2FtZSA9IG5ldyBNb25zdGVyV2FzaEdhbWUod29ybGQsIGF1ZGlvLCB7XG4gICAgb25IdWRVcGRhdGUoc25hcCwgb3JkZXJzLCBpdGVtcywgdHV0b3JpYWxUZXh0LCBjb250ZXh0SGludCkge1xuICAgICAgaHVkLnVwZGF0ZUh1ZChzbmFwLCBvcmRlcnMsIGl0ZW1zLCB0dXRvcmlhbFRleHQsIGNvbnRleHRIaW50KTtcbiAgICB9LFxuICAgIG9uVG9hc3QodGV4dCwgaWNvbikge1xuICAgICAgaHVkLnNob3dUb2FzdCh0ZXh0LCBpY29uKTtcbiAgICB9LFxuICAgIG9uU2hpZnRDb21wbGV0ZShyZXN1bHQpIHtcbiAgICAgIHNldFRvdWNoQ29udHJvbHNBY3RpdmUoZmFsc2UpO1xuICAgICAgY29uc3Qgd2FzVW5sb2NrZWQgPSBzYXZlLmVuZGxlc3NVbmxvY2tlZDtcbiAgICAgIGNvbnN0IHsgcmFuaywgbWVkYWwgfSA9IGNvbXB1dGVSYW5rQW5kTWVkYWwocmVzdWx0LnNjb3JlLCBTSElGVFNbcmVzdWx0LnNoaWZ0SWRdLnJhbmtUYXJnZXRzKTtcbiAgICAgIHNhdmUgPSB1cGRhdGVSZWNvcmQoc2F2ZSwgcmVzdWx0LnNoaWZ0SWQsIHJlc3VsdC5zY29yZSwgcmFuaywgbWVkYWwpO1xuICAgICAgdm9pZCBwZXJzaXN0U2F2ZURhdGEoc2F2ZSk7XG4gICAgICBodWQudXBkYXRlU2F2ZShzYXZlKTtcbiAgICAgIGh1ZC5zaG93UmVzdWx0cyh7XG4gICAgICAgIC4uLnJlc3VsdCxcbiAgICAgICAgbmV3bHlVbmxvY2tlZEVuZGxlc3M6ICF3YXNVbmxvY2tlZCAmJiBzYXZlLmVuZGxlc3NVbmxvY2tlZCxcbiAgICAgIH0pO1xuICAgIH0sXG4gIH0pO1xuXG4gIHJlZ2lzdGVyQXV0b1NhdmUoKCkgPT4gc2F2ZSk7XG5cbiAgLy8gRXhwb3NlIGRldGVybWluaXN0aWMgZGVidWcgJiBwbGF5dGVzdCBoYW5kbGUgb24gd2luZG93LmdhbWVcbiAgd2luZG93LmdhbWUgPSB7XG4gICAgZ2V0IHN0YXRlKCkge1xuICAgICAgcmV0dXJuIGdhbWUuZ2V0U25hcHNob3QoKTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChzZWNvbmRzICogNjApKTtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBnYW1lLnN0ZXAoMSAvIDYwKTtcbiAgICAgIH1cbiAgICAgIHdvcmxkLnJlbmRlcigpO1xuICAgIH0sXG4gICAgcGF1c2UoKSB7XG4gICAgICBnYW1lLnBhdXNlZCA9IHRydWU7XG4gICAgfSxcbiAgICByZXN1bWUoKSB7XG4gICAgICBnYW1lLnBhdXNlZCA9IGZhbHNlO1xuICAgIH0sXG4gICAgc3RhcnRTaGlmdChzaGlmdElkPzogU2hpZnRJZCkge1xuICAgICAgY29uc3QgcyA9IHNoaWZ0SWQgPz8gaHVkLnNlbGVjdGVkU2hpZnQ7XG4gICAgICBodWQuc2VsZWN0ZWRTaGlmdCA9IHM7XG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpPy5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXN1bHRzLW92ZXJsYXknKT8uY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnb3B0aW9ucy1kcmF3ZXInKT8uY2xhc3NMaXN0LnJlbW92ZSgnb3BlbicpO1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC10b3AnKT8uY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgICBnYW1lLnN0YXJ0U2hpZnQocywgaHVkLnNlbGVjdGVkVXBncmFkZSwgZ2FtZS5zZWVkKTtcbiAgICAgIHNldFRvdWNoQ29udHJvbHNBY3RpdmUodHJ1ZSk7XG4gICAgfSxcbiAgICByZWNvdmVySXRlbXMoKSB7XG4gICAgICBnYW1lLnJlY292ZXJJdGVtcygpO1xuICAgIH0sXG4gICAgc2V0TGFuZyhsYW5nOiBMYW5nKSB7XG4gICAgICBzZXRMYW5nKGxhbmcpO1xuICAgIH0sXG4gICAgZ2V0TGFuZygpIHtcbiAgICAgIHJldHVybiBnZXRMYW5nKCk7XG4gICAgfSxcbiAgfTtcblxuICBjb25zdCBvblJlc2l6ZSA9ICgpID0+IHdvcmxkLnJlc2l6ZSgpO1xuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigncmVzaXplJywgb25SZXNpemUpO1xuICB3b3JsZC5yZXNpemUoKTtcblxuICBjb25zdCB0aW1lciA9IG5ldyBUSFJFRS5UaW1lcigpO1xuICBjb25zdCBsb29wID0gKG5vdzogbnVtYmVyKSA9PiB7XG4gICAgdGltZXIudXBkYXRlKG5vdyk7XG4gICAgY29uc3QgZHQgPSB0aW1lci5nZXREZWx0YSgpO1xuICAgIGdhbWUuc3RlcChkdCk7XG4gICAgaHVkLnVwZGF0ZVdvcmxkTWFya2VycyhcbiAgICAgIHdvcmxkLFxuICAgICAgZ2FtZS5sYXlvdXQsXG4gICAgICBnYW1lLm1hY2hpbmVzLFxuICAgICAgZ2FtZS5pdGVtcyxcbiAgICAgIGdhbWUuc3BpbGxzLFxuICAgICAgZ2FtZS5saW50U3ByaXRlcyxcbiAgICAgIGdhbWUuZ2V0TWFya2VyQ29udGV4dCgpLFxuICAgICk7XG4gICAgd29ybGQucmVuZGVyKCk7XG4gICAgcmVxdWVzdEFuaW1hdGlvbkZyYW1lKGxvb3ApO1xuICB9O1xuICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUobG9vcCk7XG59XG5cbnZvaWQgYm9vdCgpO1xuIiwgImltcG9ydCB7IEhvd2wsIEhvd2xlciB9IGZyb20gJ2hvd2xlcic7XG5cbmV4cG9ydCB0eXBlIFNmeE5hbWUgPVxuICB8ICdwaWNrdXAnXG4gIHwgJ2Ryb3AnXG4gIHwgJ3RvZ2dsZSdcbiAgfCAnd2FzaF9zdGFydCdcbiAgfCAnZHJ5X3N0YXJ0J1xuICB8ICdkaW5nJ1xuICB8ICdmb2xkJ1xuICB8ICdkZWxpdmVyJ1xuICB8ICdjYXRjaCdcbiAgfCAnc3RlcCdcbiAgfCAnd2FybmluZydcbiAgfCAndWknO1xuXG5jb25zdCBTRlhfRklMRVM6IFJlY29yZDxTZnhOYW1lLCB7IHNyYzogc3RyaW5nOyB2b2w6IG51bWJlciB9PiA9IHtcbiAgcGlja3VwOiB7IHNyYzogJ2Fzc2V0cy9hdWRpby9zZnhfcGlja3VwLndhdicsIHZvbDogMC41NSB9LFxuICBkcm9wOiB7IHNyYzogJ2Fzc2V0cy9hdWRpby9zZnhfZHJvcC53YXYnLCB2b2w6IDAuNSB9LFxuICB0b2dnbGU6IHsgc3JjOiAnYXNzZXRzL2F1ZGlvL3NmeF90b2dnbGUud2F2Jywgdm9sOiAwLjUgfSxcbiAgd2FzaF9zdGFydDogeyBzcmM6ICdhc3NldHMvYXVkaW8vc2Z4X3dhc2hfc3RhcnQud2F2Jywgdm9sOiAwLjYgfSxcbiAgZHJ5X3N0YXJ0OiB7IHNyYzogJ2Fzc2V0cy9hdWRpby9zZnhfZHJ5X3N0YXJ0LndhdicsIHZvbDogMC41NSB9LFxuICBkaW5nOiB7IHNyYzogJ2Fzc2V0cy9hdWRpby9zZnhfZGluZy53YXYnLCB2b2w6IDAuNjIgfSxcbiAgZm9sZDogeyBzcmM6ICdhc3NldHMvYXVkaW8vc2Z4X2ZvbGQud2F2Jywgdm9sOiAwLjU1IH0sXG4gIGRlbGl2ZXI6IHsgc3JjOiAnYXNzZXRzL2F1ZGlvL3NmeF9kZWxpdmVyLndhdicsIHZvbDogMC42OCB9LFxuICBjYXRjaDogeyBzcmM6ICdhc3NldHMvYXVkaW8vc2Z4X2NhdGNoLndhdicsIHZvbDogMC42NSB9LFxuICBzdGVwOiB7IHNyYzogJ2Fzc2V0cy9hdWRpby9zZnhfc3RlcC53YXYnLCB2b2w6IDAuMjIgfSxcbiAgd2FybmluZzogeyBzcmM6ICdhc3NldHMvYXVkaW8vc2Z4X3dhcm5pbmcud2F2Jywgdm9sOiAwLjQ1IH0sXG4gIHVpOiB7IHNyYzogJ2Fzc2V0cy9hdWRpby9zZnhfdWkud2F2Jywgdm9sOiAwLjQyIH0sXG59O1xuXG5leHBvcnQgY2xhc3MgU291bmRNYW5hZ2VyIHtcbiAgcHJpdmF0ZSBiZ206IEhvd2wgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBzZnggPSBuZXcgTWFwPFNmeE5hbWUsIEhvd2w+KCk7XG4gIHByaXZhdGUgdW5sb2NrZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBtdXRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBpbml0KG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5tdXRlZCA9IG11dGVkO1xuICAgIEhvd2xlci5tdXRlKG11dGVkKTtcblxuICAgIHRyeSB7XG4gICAgICB0aGlzLmJnbSA9IG5ldyBIb3dsKHtcbiAgICAgICAgc3JjOiBbJ2Fzc2V0cy9hdWRpby9iZ21fY296eS5tcDMnXSxcbiAgICAgICAgbG9vcDogdHJ1ZSxcbiAgICAgICAgdm9sdW1lOiAwLjI4LFxuICAgICAgICBwcmVsb2FkOiB0cnVlLFxuICAgICAgfSk7XG5cbiAgICAgIChPYmplY3Qua2V5cyhTRlhfRklMRVMpIGFzIFNmeE5hbWVbXSkuZm9yRWFjaCgoa2V5KSA9PiB7XG4gICAgICAgIGNvbnN0IGNmZyA9IFNGWF9GSUxFU1trZXldO1xuICAgICAgICB0aGlzLnNmeC5zZXQoXG4gICAgICAgICAga2V5LFxuICAgICAgICAgIG5ldyBIb3dsKHtcbiAgICAgICAgICAgIHNyYzogW2NmZy5zcmNdLFxuICAgICAgICAgICAgdm9sdW1lOiBjZmcudm9sLFxuICAgICAgICAgICAgcHJlbG9hZDogdHJ1ZSxcbiAgICAgICAgICB9KSxcbiAgICAgICAgKTtcbiAgICAgIH0pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gSWdub3JlIGF1ZGlvIGluaXRpYWxpemF0aW9uIGZhaWx1cmVzIGluIHJlc3RyaWN0ZWQgZW52aXJvbm1lbnRzXG4gICAgfVxuICB9XG5cbiAgdW5sb2NrRnJvbUdlc3R1cmUoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnVubG9ja2VkKSB7XG4gICAgICB0aGlzLnVubG9ja2VkID0gdHJ1ZTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGlmIChIb3dsZXIuY3R4ICYmIEhvd2xlci5jdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgICAgdm9pZCBIb3dsZXIuY3R4LnJlc3VtZSgpO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gSWdub3JlXG4gICAgICB9XG4gICAgfVxuICAgIGlmICh0aGlzLmJnbSAmJiAhdGhpcy5iZ21TdGFydGVkICYmICF0aGlzLm11dGVkKSB7XG4gICAgICB0cnkge1xuICAgICAgICB0aGlzLmJnbS5wbGF5KCk7XG4gICAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gSWdub3JlXG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLm11dGVkID0gbXV0ZWQ7XG4gICAgSG93bGVyLm11dGUobXV0ZWQpO1xuICAgIGlmICghbXV0ZWQgJiYgdGhpcy51bmxvY2tlZCAmJiB0aGlzLmJnbSAmJiAhdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0cnkge1xuICAgICAgICB0aGlzLmJnbS5wbGF5KCk7XG4gICAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gSWdub3JlXG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5tdXRlZDtcbiAgfVxuXG4gIHBsYXkobmFtZTogU2Z4TmFtZSwgcmF0ZSA9IDEuMCk6IHZvaWQge1xuICAgIGlmICh0aGlzLm11dGVkIHx8ICF0aGlzLnVubG9ja2VkKSByZXR1cm47XG4gICAgY29uc3QgaCA9IHRoaXMuc2Z4LmdldChuYW1lKTtcbiAgICBpZiAoIWgpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgaWQgPSBoLnBsYXkoKTtcbiAgICAgIGlmIChyYXRlICE9PSAxLjApIHtcbiAgICAgICAgaC5yYXRlKHJhdGUsIGlkKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIElnbm9yZVxuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCB0eXBlIHsgTGFuZyB9IGZyb20gJy4vdHlwZXMnO1xuXG5jb25zdCBMQU5HX1NUT1JBR0VfS0VZID0gJ21vbnN0ZXJfd2FzaF9sYW5nJztcblxuY29uc3QgRElDVCA9IHtcbiAgJ3poLVRXJzoge1xuICAgIGdhbWVUaXRsZTogJ1x1NjAyQVx1NzM3OFx1NkQxN1x1ODg2M1x1NjIzRicsXG4gICAgc3RhcnRTaGlmdDogJ1x1OTU4Qlx1NTlDQlx1NEUwQVx1NzNFRCcsXG4gICAgb3B0aW9uczogJ1x1OEEyRFx1NUI5QScsXG4gICAgcGF1c2VNZW51OiAnXHU2NkFCXHU1MDVDXHU4MjA3XHU4QTJEXHU1QjlBJyxcbiAgICB0aXRsZU1lbnU6ICdcdThBMkRcdTVCOUFcdTgyMDdcdThBQUFcdTY2MEUnLFxuICAgIGhlbHBCdG46ICdcdThBQUFcdTY2MEUnLFxuICAgIGhlbHBUaXRsZTogJ1x1NUZFQlx1OTAxRlx1NjMwN1x1NTM1NycsXG4gICAgY2xvc2U6ICdcdTk1RENcdTk1ODknLFxuICAgIGxhbmdBcmlhOiAnXHU1MjA3XHU2M0RCXHU4QTlFXHU4QTAwXHVGRjFBXHU0RTJEXHU2NTg3IC8gXHU4MkYxXHU2NTg3JyxcbiAgICBvcHRpb25zQXJpYTogJ1x1OTU4Qlx1NTU1Rlx1NjZBQlx1NTA1Q1x1ODIwN1x1OEEyRFx1NUI5QVx1OTA3OFx1NTVBRScsXG4gICAgdGl0bGVHZWFyQXJpYTogJ1x1OTU4Qlx1NTU1Rlx1OEEyRFx1NUI5QVx1ODIwN1x1OEFBQVx1NjYwRScsXG4gICAgc2NvcmVBcmlhOiAnXHU3NkVFXHU1MjREXHU1MjA2XHU2NTc4JyxcbiAgICB0aW1lckFyaWE6ICdcdTUyNjlcdTk5MThcdTY2NDJcdTk1OTMnLFxuICAgIGdvYWxBcmlhOiAnXHU4QTAyXHU1NUFFXHU5MDMyXHU1RUE2JyxcbiAgICBjb21ib0FyaWE6ICdcdTkwMjNcdTY0Q0FcdTUwMERcdTczODcnLFxuXG4gICAgLy8gQ29udHJvbHNcbiAgICBjdHJsTW92ZTogJ1x1NzlGQlx1NTJENScsXG4gICAgY3RybFBpY2s6ICdcdTUzRDYgLyBcdTY1M0UgLyBcdTRFQTQnLFxuICAgIGN0cmxBY3Q6ICdcdTY0N0EgLyBcdTY3RDRcdTZEMTcgLyBcdTZFMDUnLFxuICAgIGN0cmxSZWNvdmVyOiAnXHU1M0Q2XHU1NkRFXHU4ODYzXHU3MjY5JyxcbiAgICB0b3VjaFBpY2s6ICdcdTYyRkUvXHU2NTNFJyxcbiAgICB0b3VjaEFjdDogJ1x1NTJENVx1NEY1QycsXG5cbiAgICAvLyBIZWxwIGJ1bGxldHMgKHNob3J0LCBpY29uLWxlZClcbiAgICBoZWxwU29ydDogJ1x1NjM4OVx1ODI3Mlx1NjU5N1x1N0JGNyBcdTIxOTIgXHU1MTQ4XHU2NTNFXHU1MjA2XHU5ODVFXHU3QzQzKEUpXHU1MThEXHU2RDE3XHVGRjBDXHU1MTREXHU2N0QzXHU2RjJDJyxcbiAgICBoZWxwQnJ1c2g6ICdcdTZDRTVcdTZGRDhcdTk1NzdcdTk3NzQgXHUyMTkyIFx1NTE0OFx1NTIzMFx1NTIzN1x1NkNFNVx1NTNGMChFL0YpXHU1MjM3XHU0RTdFXHU2REU4JyxcbiAgICBoZWxwQ29sZDogJ1x1NTFCN1x1NkMzNFx1NTcwRFx1NURGRSBcdTIxOTIgXHU2RDE3XHU4ODYzXHU2QTVGXHU2MzA5IEYgXHU1MjA3XHU1MUI3XHU2QzM0XHU2N0Q0XHU2RDE3JyxcbiAgICBoZWxwU3BpbGw6ICdcdTk4NEZcdTY1OTkvXHU2Q0U1XHU1REY0L1x1NkNFMVx1NkNFMVx1NkVBMlx1NkMzNCAmIFx1NjhDOVx1N0Q2RVx1N0NCRVx1OTc0OCBcdTIxOTIgXHU2MzA5IEYgXHU2RTA1XHU5NjY0JyxcblxuICAgIC8vIFNlZWQgJiBkcmF3ZXIgYnV0dG9uc1xuICAgIHNlZWRMYWJlbDogJ1x1N0EyRVx1NUI1MFx1NzhCQycsXG4gICAgc2VlZFJhbmRvbTogJ1x1OTZBOFx1NkE1RicsXG4gICAgc291bmRPbjogJ1x1OTdGM1x1NjU0OFx1RkYxQVx1OTU4Qlx1NTU1RicsXG4gICAgc291bmRPZmY6ICdcdTk3RjNcdTY1NDhcdUZGMUFcdTk1RENcdTk1ODknLFxuICAgIGJ0blJlY292ZXI6ICdcdTUzRDZcdTU2REVcdTg4NjNcdTcyNjkgKFIpJyxcbiAgICBidG5SZXN1bWU6ICdcdTdFN0NcdTdFOENcdTRFMEFcdTczRUQnLFxuICAgIGJ0blJlc3RhcnQ6ICdcdTkxQ0RcdTk1OEJcdTY3MkNcdTczRUQnLFxuICAgIGJ0bkJhY2tUaXRsZTogJ1x1NTZERVx1NEUzQlx1NzU2Qlx1OTc2MicsXG5cbiAgICAvLyBSZXN1bHRzXG4gICAgcmVzVGl0bGU6ICdcdTRFMEJcdTczRURcdTdENTBcdTdCOTcnLFxuICAgIHJlc1Njb3JlOiAnXHU3RTNEXHU1MjA2JyxcbiAgICByZXNPcmRlcnM6ICdcdThBMDJcdTU1QUUnLFxuICAgIHJlc1BlcmZlY3Q6ICdcdTVCOENcdTdGOEUnLFxuICAgIHJlc1JlcGxheTogJ1x1NTQwQ1x1N0EyRVx1NUI1MFx1OTFDRFx1NzNBOScsXG4gICAgcmVzTmV4dDogJ1x1NEUwQlx1NEUwMFx1NzNFRCAvIFx1OTA3OFx1OTVEQycsXG4gICAgcmVzVW5sb2NrRW5kbGVzczogJ1x1NURGMlx1ODlFM1x1OTM5Nlx1MzAwQ1x1NzEyMVx1NzZFMVx1NTJBMFx1NzNFRFx1MzAwRFx1NkEyMVx1NUYwRlx1RkYwMScsXG4gICAgbWVkYWxHb2xkOiAnXHU5MUQxXHU3MjRDJyxcbiAgICBtZWRhbFNpbHZlcjogJ1x1OTI4MFx1NzI0QycsXG4gICAgbWVkYWxCcm9uemU6ICdcdTkyODVcdTcyNEMnLFxuICAgIG1lZGFsRG9uZTogJ1x1N0Q1MFx1Njk2RCcsXG4gICAgcmFua1M6ICdcdThBNTVcdTUwRjkgUyBcdTMwRkIgXHU2Q0UxXHU2Q0UxXHU1OTI3XHU1RTJCJyxcbiAgICByYW5rQTogJ1x1OEE1NVx1NTBGOSBBIFx1MzBGQiBcdTZEMTdcdTg4NjNcdTkwNTRcdTRFQkEnLFxuICAgIHJhbmtCOiAnXHU4QTU1XHU1MEY5IEIgXHUzMEZCIFx1NTJFNFx1NTJERVx1NUU2Qlx1NjI0QicsXG4gICAgcmFua0M6ICdcdThBNTVcdTUwRjkgQyBcdTMwRkIgXHU3RTdDXHU3RThDXHU1MkEwXHU2Q0I5JyxcblxuICAgIC8vIFNoaWZ0IG5hbWVzICYgc2hvcnQgYmFkZ2VzXG4gICAgc2hpZnRfcmVndWxhcjogJ1x1NjVFNVx1NUUzOFx1NjVFOVx1NzNFRCcsXG4gICAgc2hpZnRfcmFpbnk6ICdcdTk2RThcdTU5MjlcdTVDMTZcdTVDRjAnLFxuICAgIHNoaWZ0X21pZG5pZ2h0OiAnXHU1MzQ4XHU1OTFDXHU1RTdEXHU5NzQ4JyxcbiAgICBzaGlmdF9keWVfd29ya3Nob3A6ICdcdTY3RDNcdTU3NEFcdTVERTVcdTU3NEEnLFxuICAgIHNoaWZ0X211ZHJvb206ICdcdTZDRTVcdTZGRDhcdTczODRcdTk1REMnLFxuICAgIHNoaWZ0X2Zyb3N0X2Rvam86ICdcdTUxQjBcdTk3MUNcdTkwNTNcdTk5MjhcdTZCREJcdTVERkUnLFxuICAgIHNoaWZ0X21pZG5pZ2h0X2V4cHJlc3M6ICdcdTUzNDhcdTU5MUNcdTVGRUJcdTZEMTcnLFxuICAgIHNoaWZ0X2VuZGxlc3M6ICdcdTcxMjFcdTc2RTFcdTUyQTBcdTczRUQnLFxuXG4gICAgbG9ja2VkOiAnXHU2NzJBXHU4OUUzXHU5Mzk2JyxcbiAgICBlbmRsZXNzTGFiZWw6ICdcdTcxMjFcdTc2RTEnLFxuICAgIGxhc3RDYWxsOiAnXHU2NTM2XHU1QzNFJyxcbiAgICBtaW5Vbml0OiAnXHU1MjA2JyxcblxuICAgIC8vIFVwZ3JhZGVzXG4gICAgdXBfdHVyYm9fY2FydF9uYW1lOiAnXHU2RTI2XHU4RjJBXHU2M0E4XHU4RUNBJyxcbiAgICB1cF90dXJib19jYXJ0X2Rlc2M6ICdcdTkwMUZcdTVFQTYrMjAlIFx1MzBGQiBcdTg4REQ0XHU0RUY2JyxcbiAgICB1cF9idWJibGVfYm9vc3RfbmFtZTogJ1x1NUYzN1x1NjU0OFx1NkNFMVx1NkNFMScsXG4gICAgdXBfYnViYmxlX2Jvb3N0X2Rlc2M6ICdcdTZEMTdcdTg4NjNcdTdFMkVcdTc3RUQgMjUlJyxcbiAgICB1cF9mYXN0X2RyeV9uYW1lOiAnXHU2Njk2XHU5NjdEXHU3MEQ4XHU0RTdFJyxcbiAgICB1cF9mYXN0X2RyeV9kZXNjOiAnXHU3MEQ4XHU0RTdFXHU3RTJFXHU3N0VEIDI4JScsXG4gICAgdXBfYXV0b19zb3J0X25hbWU6ICdcdTgxRUFcdTUyRDVcdThGQThcdThCNTgnLFxuICAgIHVwX2F1dG9fc29ydF9kZXNjOiAnXHU4MUVBXHU1MkQ1XHU1MjA3XHU2M0RCXHU2N0Q0XHU2RDE3L1x1NkExOVx1NkU5NicsXG4gICAgdXBfc29ja19tYWduZXRfbmFtZTogJ1x1NTQzOFx1ODk2QVx1NzhDMVx1OTQzNScsXG4gICAgdXBfc29ja19tYWduZXRfZGVzYzogJ1x1NjI5M1x1ODk2QVx1N0JDNFx1NTcwRFx1NjRGNFx1NTkyNycsXG4gICAgdXBfZmxhc2hfZm9sZF9uYW1lOiAnXHU5NTgzXHU5NkZCXHU2NDdBXHU4ODYzJyxcbiAgICB1cF9mbGFzaF9mb2xkX2Rlc2M6ICdcdTYzMDkgRiBcdTc3QUNcdTk1OTNcdTY0N0FcdTU5N0QnLFxuXG4gICAgLy8gQ29sb3JzIC8gUmFja3NcbiAgICBjb2xvcl9taW50OiAnXHU4NTg0XHU4Mzc3XHU1MzQwJyxcbiAgICBjb2xvcl9waW5rOiAnXHU4MzQ5XHU4MzkzXHU1MzQwJyxcbiAgICBjb2xvcl95ZWxsb3c6ICdcdTY2OTZcdTk2N0RcdTUzNDAnLFxuXG4gICAgLy8gSXRlbXNcbiAgICBpdGVtX3NvY2s6ICdcdTYwMkFcdTczNzhcdTg5NkEnLFxuICAgIGl0ZW1fcmFpbmNvYXQ6ICdcdTUzOUFcdTk2RThcdTg4NjMnLFxuICAgIGl0ZW1fc2hpcnQ6ICdcdTZGOEVcdTg5NkZcdTg4NkInLFxuICAgIGl0ZW1fY2xvYWs6ICdcdTYzODlcdTgyNzJcdTY1OTdcdTdCRjcnLFxuICAgIGl0ZW1fcXVpbHQ6ICdcdTU0MzhcdTZDMzRcdTUzOUFcdTg4QUInLFxuICAgIGl0ZW1fYm9vdHM6ICdcdTZDRTVcdTZGRDhcdTk1NzdcdTk3NzQnLFxuICAgIGl0ZW1fc2NhcmY6ICdcdTUxQjdcdTZDMzRcdTU3MERcdTVERkUnLFxuICAgIGl0ZW1fcGx1c2g6ICdcdTY2MTNcdThENzdcdTZDRTFcdTczQTlcdTUwNzYnLFxuICAgIGl0ZW1fdW5pZm9ybTogJ1x1NUZFQlx1NkQxN1x1NTIzNlx1NjcwRCcsXG5cbiAgICAvLyBNb2RlcyAmIFN0YXRpb25zXG4gICAgbW9kZV9zdGFuZGFyZDogJ1x1NkExOVx1NkU5Nlx1NkQxNycsXG4gICAgbW9kZV9kZWxpY2F0ZTogJ1x1NTFCN1x1NkMzNFx1NjdENFx1NkQxNycsXG4gICAgc3RhdGlvbl93YXNoZXI6ICdcdTZEMTdcdTg4NjNcdTZBNUYnLFxuICAgIHN0YXRpb25fd2FzaGVyX2RlbGljYXRlOiAnXHU1MUI3XHU2QzM0XHU2N0Q0XHU2RDE3XHU2QTVGJyxcbiAgICBzdGF0aW9uX2RyeWVyOiAnXHU3MEQ4XHU4ODYzXHU2QTVGJyxcbiAgICBzdGF0aW9uX3RhYmxlOiAnXHU2NDdBXHU4ODYzXHU1M0YwJyxcbiAgICBzdGF0aW9uX3NvcnQ6ICdcdTUyMDZcdTk4NUVcdTdDNDMnLFxuICAgIHN0YXRpb25fYnJ1c2g6ICdcdTUyMzdcdTZDRTVcdTUzRjAnLFxuICAgIHN0YXRpb25fbGludDogJ1x1NjhDOVx1N0Q2RVx1N0NCRVx1OTc0OCcsXG4gICAgc3RhdGlvbl9zcGlsbDogJ1x1NkUwNVx1NzQwNlx1NkVBMlx1NkYyQycsXG5cbiAgICAvLyBUdXRvcmlhbCBzdGVwc1xuICAgIHR1dDA6ICcxLzUgXHU2QUMzXHU2QUFGXHU2MzA5IEUgXHU1M0Q2XHU4ODYzJyxcbiAgICB0dXQxR3JhY2U6ICcyLzUgXHU2MzA5IEYgXHU1MjA3XHU1MUI3XHU2QzM0XHU2N0Q0XHU2RDE3JyxcbiAgICB0dXQxOiAnMi81IFx1NjUzRVx1OTAzMlx1NkQxN1x1ODg2M1x1NkE1RiBFJyxcbiAgICB0dXQyVGFrZTogJzMvNSBcdTYzMDkgRSBcdTUzRDZcdTUxRkFcdTZGRDVcdTg4NjMnLFxuICAgIHR1dDJEcnk6ICczLzUgXHU2NTNFXHU5MDMyXHU3MEQ4XHU4ODYzXHU2QTVGIEUnLFxuICAgIHR1dDJXYWl0OiAnMy81IFx1N0I0OVx1NUY4NVx1NkQxN1x1ODg2M1x1NUI4Q1x1NjIxMCcsXG4gICAgdHV0M0ZvbGRpbmc6ICc0LzUgXHU2NDdBXHU4ODYzXHU0RTJEXHUyMDI2JyxcbiAgICB0dXQzRm9sZDogJzQvNSBcdTYzMDkgRiBcdTY0N0FcdTg4NjMnLFxuICAgIHR1dDNUYWtlOiAnNC81IFx1NjMwOSBFIFx1NTNENlx1NTFGQVx1NEU3RVx1ODg2MycsXG4gICAgdHV0M1B1dDogJzQvNSBcdTY1M0VcdTRFMEFcdTY0N0FcdTg4NjNcdTUzRjAgRScsXG4gICAgdHV0M1dhaXQ6ICc0LzUgXHU3QjQ5XHU1Rjg1XHU3MEQ4XHU0RTdFXHU1QjhDXHU2MjEwJyxcbiAgICB0dXQ0UGljazogJzUvNSBcdTYzMDkgRSBcdTUzRDZcdTg4NjNcdUZGMENcdTkwMDFcdTgxRjNcdTU0MENcdTgyNzJcdTY3QjYnLFxuICAgIHR1dDREZWxpdmVyOiAnNS81IFx1NTQwQ1x1ODI3Mlx1NTZERVx1ODg2M1x1NjdCNlx1NjMwOSBFIFx1NEVBNFx1NEVGNicsXG4gICAgdHV0RG9uZTogJ1x1NjU1OVx1NUI3OFx1NUI4Q1x1NjIxMFx1RkYwMVx1OTU4Qlx1NTlDQlx1NTkyN1x1OTg2Rlx1OEVBQlx1NjI0Qlx1NTQyNycsXG5cbiAgICAvLyBDb250ZXh0IGhpbnRzICYgV29ybGQgdGFnc1xuICAgIGhpbnRDYXRjaFNvY2s6ICdGIFx1NjI5M1x1OTAwM1x1OEREMVx1ODk2QScsXG4gICAgaGludFN3ZWVwTGludDogJ0YgXHU5QTQ1XHU4RDk1XHU2OEM5XHU3RDZFXHU3Q0JFXHU5NzQ4JyxcbiAgICBoaW50Q2xlYW5TcGlsbDogJ0YgXHU2MkQ2XHU0RTdFXHU2REU4XHU1NzMwXHU5NzYyJyxcbiAgICBoaW50U3dpdGNoQ29sZDogJ0YgXHU1MjA3XHU1MUI3XHU2QzM0XHU2N0Q0XHU2RDE3JyxcbiAgICBoaW50VGFrZVdldDogJ0UgXHU1M0Q2XHU2RkQ1XHU4ODYzJyxcbiAgICBoaW50VGFrZURyeTogJ0UgXHU1M0Q2XHU0RTdFXHU4ODYzJyxcbiAgICBoaW50TG9hZFdhc2hlcjogJ0UgXHU2NTNFXHU1MTY1IFx1RkY1QyBGIHttb2RlfScsXG4gICAgaGludFRvZ2dsZU1vZGU6ICdGIFx1NTIwN1x1NjNEQlx1RkYxQXttb2RlfScsXG4gICAgaGludExvYWREcnllcjogJ0UgXHU2NTNFXHU1MTY1XHU3MEQ4XHU4ODYzXHU2QTVGJyxcbiAgICBoaW50UHV0VGFibGU6ICdFIFx1NjUzRVx1NEUwQVx1NjQ3QVx1ODg2M1x1NTNGMCcsXG4gICAgaGludEZvbGQ6ICdGIFx1NjQ3QVx1ODg2MycsXG4gICAgaGludEZvbGRpbmc6ICdcdTY0N0FcdTg4NjNcdTRFMkRcdTIwMjYnLFxuICAgIGhpbnRUYWtlRm9sZGVkOiAnRSBcdTYyRkZcdThENzdcdTRFQTRcdTRFRjYnLFxuICAgIGhpbnRTb3J0Q2xvYWs6ICdFIFx1NTIwNlx1OTg1RVx1OTYzMlx1NjM4OVx1ODI3MicsXG4gICAgaGludEJydXNoQm9vdHM6ICdFIC8gRiBcdTUyMzdcdTUzQkJcdTZDRTVcdTVERjQnLFxuICAgIGhpbnREZWxpdmVyOiAnRSBcdTRFQTRcdTRFRjYgXHUzMEZCIHtyYWNrfScsXG4gICAgaGludFdyb25nUmFjazogJ1x1NjUzRVx1OTMyRlx1NjdCNiBcdTIxOTIgXHU5NzAwXHU2NTNFe3JhY2t9JyxcbiAgICBoaW50VHJvbGxleUNhcnJ5OiAnXHU2M0E4XHU4RUNBKHtufS97bWF4fSkgXHVGRjVDIEUgXHU4OEREXHU1Mzc4IFx1RkY1QyBGIFx1NjUzRVx1OTU4QicsXG4gICAgaGludFRyb2xsZXlQdXQ6ICdFIFx1NjUzRVx1NTE2NVx1NjNBOFx1OEVDQScsXG4gICAgaGludFRyb2xsZXlJZGxlOiAnRiBcdTYzQThcdThFQ0EgXHVGRjVDIEUgXHU1M0Q2XHU4ODYzICh7bn0ve21heH0pJyxcbiAgICBoaW50UGlja0l0ZW06ICdFIFx1NTNENntpdGVtfScsXG4gICAgdGFnU3dpdGNoQ29sZDogJ0YgXHU1MjA3XHU2N0Q0XHU2RDE3JyxcbiAgICB0YWdUYWtlT3V0OiAnRSBcdTUzRDZcdTUxRkEnLFxuICAgIHRhZ0NhdGNoOiAnRiBcdTYyOTMhJyxcbiAgICB0YWdTd2VlcDogJ0YgXHU2RTA1IScsXG4gICAgdGFnU29ydDogJ1x1NTE0OFx1NTIwNlx1OTg1RScsXG4gICAgdGFnQnJ1c2g6ICdcdTUxNDhcdTUyMzdcdTZDRTUnLFxuXG4gICAgLy8gRm9yZ2l2aW5nIG1pc3Npbmctc3RlcCBmZWVkYmFja1xuICAgIG1pc3NTb3J0OiAnXHU3RjNBXHU2QjY1XHU5QTVGXHVGRjFBXHU1MTQ4XHU2NTNFXHU1MjA2XHU5ODVFXHU3QzQzXHU5NjMyXHU2Mzg5XHU4MjcyXHVGRjAxJyxcbiAgICBtaXNzQnJ1c2g6ICdcdTdGM0FcdTZCNjVcdTlBNUZcdUZGMUFcdTUxNDhcdTUyMzBcdTUyMzdcdTZDRTVcdTUzRjBcdTUyMzdcdTZDRTVcdUZGMDEnLFxuICAgIG1pc3NXYXNoOiAnXHU3RjNBXHU2QjY1XHU5QTVGXHVGRjFBXHU5MDg0XHU2QzkyXHU2RDE3XHU4ODYzXHVGRjAxXHU1MTQ4XHU2NTNFXHU2RDE3XHU4ODYzXHU2QTVGJyxcbiAgICBtaXNzRHJ5OiAnXHU3RjNBXHU2QjY1XHU5QTVGXHVGRjFBXHU5MDg0XHU2QzkyXHU3MEQ4XHU0RTdFXHVGRjAxXHU1MTQ4XHU2NTNFXHU3MEQ4XHU4ODYzXHU2QTVGJyxcbiAgICBtaXNzRm9sZDogJ1x1N0YzQVx1NkI2NVx1OUE1Rlx1RkYxQVx1OTA4NFx1NkM5Mlx1NjQ3QVx1NTk3RFx1RkYwMVx1NTE0OFx1NjUzRVx1NjQ3QVx1ODg2M1x1NTNGMFx1NjMwOSBGJyxcbiAgICBtaXNzV3JvbmdSYWNrOiAnXHU5NzAwXHU2NTNFXHU1MjMwIHtyYWNrfSBcdTU1OTRcdUZGMDEnLFxuXG4gICAgLy8gVG9hc3RzXG4gICAgdG9hc3REZWxpY2F0ZUludHJvOiAnXHU1MUI3XHU2QzM0XHU2N0Q0XHU2RDE3XHU4ODYzXHU3MjY5XHVGRjAxXHU2NTNFXHU1MTY1XHU1RjhDXHU2MzA5IEYgXHU1MjA3XHU2N0Q0XHU2RDE3JyxcbiAgICB0b2FzdERlbGljYXRlQWxlcnQ6ICdcdTk3MDBcdTUxQjdcdTZDMzRcdTY3RDRcdTZEMTdcdUZGMDFcdTVGRUJcdTYzMDkgRiBcdTUyMDdcdTYzREInLFxuICAgIHRvYXN0RGVsaWNhdGVTd2l0Y2hlZDogJ1x1NURGMlx1NTIwN1x1NTFCN1x1NkMzNFx1NjdENFx1NkQxN1x1NEUyNlx1OTU4Qlx1NTlDQlx1NkQxN1x1ODg2M1x1RkYwMScsXG4gICAgdG9hc3RTaHJ1bms6ICdcdTZDOTJcdTUyMDdcdTY3RDRcdTZEMTdcdTdBMERcdTVGQUVcdTdFMkVcdTZDMzRcdTRFODYnLFxuICAgIHRvYXN0U29ydGVkOiAnXHU2NTk3XHU3QkY3XHU1REYyXHU1MjA2XHU5ODVFXHU1QjhDXHU2MjEwXHVGRjAxXHU1M0VGXHU1Qjg5XHU1RkMzXHU2RDE3XHU4ODYzJyxcbiAgICB0b2FzdENvbG9yQmxlZWQ6ICdcdTZDOTJcdTUxNDhcdTUyMDZcdTk4NUVcdUZGMDFcdTY1OTdcdTdCRjdcdTYzODlcdTgyNzJcdTY3RDNcdTlBRDJcdTU3MzBcdTY3N0ZcdTRFODYnLFxuICAgIHRvYXN0QnJ1c2hlZDogJ1x1OTU3N1x1OTc3NFx1NkNFNVx1NURGNFx1NTIzN1x1NEU3RVx1NkRFOFx1NEU4Nlx1RkYwMScsXG4gICAgdG9hc3RNdWRTcGxhc2g6ICdcdTZDOTJcdTUyMzdcdTZDRTVcdTVERjRcdTVDMzFcdTZEMTdcdUZGMENcdTZDRTVcdTZDMzRcdTZGRkFcdTUxRkFcdTUzQkJcdTRFODZcdUZGMDEnLFxuICAgIHRvYXN0Rm9hbU92ZXJmbG93OiAnXHU3M0E5XHU1MDc2XHU4RDc3XHU1OTI3XHU2Q0UxXHU2Q0UxXHU0RTg2XHVGRjAxXHU2MzA5IEYgXHU2RTA1XHU3NDA2XHU1NzMwXHU5NzYyJyxcbiAgICB0b2FzdENsZWFuU3BpbGw6ICdcdTU3MzBcdTk3NjJcdTYyRDZcdTRFN0VcdTZERThcdTRFODZcdUZGMDErMTUnLFxuICAgIHRvYXN0TGludFNwYXduOiAnXHU2OEM5XHU3RDZFXHU3Q0JFXHU5NzQ4XHU2NENCXHU4REVGXHU0RTg2XHVGRjAxXHU5NzYwXHU4RkQxXHU2MzA5IEYgXHU5QTQ1XHU4RDk1JyxcbiAgICB0b2FzdExpbnRDbGVhcmVkOiAnXHU5QTQ1XHU4RDk1XHU2OEM5XHU3RDZFXHU3Q0JFXHU5NzQ4XHVGRjAxKzI1JyxcbiAgICB0b2FzdFRhYmxlRnVsbDogJ1x1NjQ3QVx1ODg2M1x1NTNGMFx1NURGMlx1NkVGRlx1RkYwMVx1NTE0OFx1NjMwOSBGIFx1NjQ3QVx1ODg2MycsXG4gICAgdG9hc3RXYXNoZXJPbmx5RGlydHk6ICdcdTZEMTdcdTg4NjNcdTZBNUZcdTUzRUFcdTgwRkRcdTY1M0VcdTVGODVcdTZEMTdcdTg4NjNcdTcyNjlcdUZGMDEnLFxuICAgIHRvYXN0RHJ5ZXJPbmx5V2V0OiAnXHU3MEQ4XHU4ODYzXHU2QTVGXHU1M0VBXHU4MEZEXHU2NTNFXHU2RkQ1XHU4ODYzXHU3MjY5XHVGRjAxJyxcbiAgICB0b2FzdE1hY2hpbmVCdXN5OiAnXHU5MDE5XHU1M0YwXHU2QTVGXHU1NjY4XHU2QjYzXHU1NzI4XHU5MDRCXHU0RjVDXHU0RTJEXHVGRjAxJyxcbiAgICB0b2FzdFRyb2xsZXlGdWxsOiAnXHU2M0E4XHU4RUNBXHU1REYyXHU2RUZGXHVGRjAxJyxcbiAgICB0b2FzdFRyb2xsZXlSZWxlYXNlOiAnXHU2MzA5IEYgXHU1M0VGXHU2NTNFXHU5NThCXHU2M0E4XHU4RUNBXHU2MjhBXHU2MjRCJyxcbiAgICB0b2FzdFRyb2xsZXlBdHRhY2hlZDogJ1x1NjNBOFx1OEVDQVx1NURGMlx1OTAyM1x1N0Q1MFx1RkYwMVx1NTNFRlx1NjQyQ1x1OTA0Qlx1NTM5QVx1OTFDRFx1ODg2M1x1NzI2OScsXG4gICAgdG9hc3RDYXVnaHRTb2NrOiAnXHU2MjkzXHU1MjMwXHU4QUJGXHU3NkFFXHU2MDJBXHU3Mzc4XHU4OTZBXHU0RTg2XHVGRjAxJyxcbiAgICB0b2FzdFNvY2tFc2NhcGU6ICdcdTYwMkFcdTczNzhcdTg5NkFcdTkwMDNcdThERDFcdTU1NjZcdUZGMDFcdTVGRUJcdTYzMDkgRiBcdTYyOTNcdTU2REUnLFxuICAgIHRvYXN0T3JkZXJEb25lOiAnXHU4QTAyXHU1NUFFXHU1QjhDXHU2MjEwXHVGRjAxK3twdHN9IFx1NTIwNicsXG4gICAgdG9hc3RFeHByZXNzQm9udXM6ICdcdTVGRUJcdTZEMTdcdTkwNTRcdTZBMTlcdUZGMDEre3B0c30gXHU1MjA2JyxcbiAgICB0b2FzdE92ZXJ0aW1lOiAnXHU2NjQyXHU5NTkzXHU1MjMwXHVGRjAxXHU1QjhDXHU2MjEwXHU2MjRCXHU5MDhBXHU4QTAyXHU1NUFFXHU1MzczXHU1M0VGXHU0RTBCXHU3M0VEJyxcbiAgICB0b2FzdFJlY292ZXJlZDogJ1x1NURGMlx1NTNENlx1NTZERSB7bn0gXHU0RUY2XHU4ODYzXHU3MjY5XHVGRjAxJyxcbiAgICB0b2FzdEFsbFNhZmU6ICdcdTYyNDBcdTY3MDlcdTg4NjNcdTcyNjlcdTkwRkRcdTU3MjhcdTVCODlcdTUxNjhcdTRGNERcdTdGNkVcdUZGMDEnLFxuICB9LFxuICBlbjoge1xuICAgIGdhbWVUaXRsZTogJ01vbnN0ZXIgV2FzaCcsXG4gICAgc3RhcnRTaGlmdDogJ1N0YXJ0IFNoaWZ0JyxcbiAgICBvcHRpb25zOiAnTWVudScsXG4gICAgcGF1c2VNZW51OiAnUGF1c2UgJiBNZW51JyxcbiAgICB0aXRsZU1lbnU6ICdNZW51ICYgSGVscCcsXG4gICAgaGVscEJ0bjogJ0hlbHAnLFxuICAgIGhlbHBUaXRsZTogJ1F1aWNrIEd1aWRlJyxcbiAgICBjbG9zZTogJ0Nsb3NlJyxcbiAgICBsYW5nQXJpYTogJ1N3aXRjaCBsYW5ndWFnZTogVHJhZGl0aW9uYWwgQ2hpbmVzZSAvIEVuZ2xpc2gnLFxuICAgIG9wdGlvbnNBcmlhOiAnT3BlbiBwYXVzZSBhbmQgc2V0dGluZ3MgbWVudScsXG4gICAgdGl0bGVHZWFyQXJpYTogJ09wZW4gc2V0dGluZ3MgYW5kIGhlbHAnLFxuICAgIHNjb3JlQXJpYTogJ0N1cnJlbnQgc2NvcmUnLFxuICAgIHRpbWVyQXJpYTogJ1RpbWUgcmVtYWluaW5nJyxcbiAgICBnb2FsQXJpYTogJ09yZGVyIHByb2dyZXNzJyxcbiAgICBjb21ib0FyaWE6ICdDb21ibyBtdWx0aXBsaWVyJyxcblxuICAgIGN0cmxNb3ZlOiAnTW92ZScsXG4gICAgY3RybFBpY2s6ICdQaWNrIC8gRHJvcCcsXG4gICAgY3RybEFjdDogJ0ZvbGQgLyBNb2RlIC8gQ2xlYW4nLFxuICAgIGN0cmxSZWNvdmVyOiAnUmVjb3ZlciBJdGVtcycsXG4gICAgdG91Y2hQaWNrOiAnUGljaycsXG4gICAgdG91Y2hBY3Q6ICdBY3QnLFxuXG4gICAgaGVscFNvcnQ6ICdEeWUgQ2xvYWsgXHUyMTkyIFNvcnQgQmFza2V0IChFKSBiZWZvcmUgd2FzaCcsXG4gICAgaGVscEJydXNoOiAnTXVkZHkgQm9vdHMgXHUyMTkyIEJydXNoIEJlbmNoIChFL0YpIGZpcnN0JyxcbiAgICBoZWxwQ29sZDogJ0NvbGQgU2NhcmYgXHUyMTkyIFByZXNzIEYgb24gd2FzaGVyIGZvciBDb2xkJyxcbiAgICBoZWxwU3BpbGw6ICdTcGlsbHMgJiBMaW50IFNwcml0ZSBcdTIxOTIgUHJlc3MgRiB0byBjbGVhcicsXG5cbiAgICBzZWVkTGFiZWw6ICdTZWVkJyxcbiAgICBzZWVkUmFuZG9tOiAnUmFuZCcsXG4gICAgc291bmRPbjogJ0F1ZGlvOiBPTicsXG4gICAgc291bmRPZmY6ICdBdWRpbzogT0ZGJyxcbiAgICBidG5SZWNvdmVyOiAnUmVjb3ZlciBJdGVtcyAoUiknLFxuICAgIGJ0blJlc3VtZTogJ1Jlc3VtZScsXG4gICAgYnRuUmVzdGFydDogJ1Jlc3RhcnQgU2hpZnQnLFxuICAgIGJ0bkJhY2tUaXRsZTogJ1RpdGxlIFNjcmVlbicsXG5cbiAgICByZXNUaXRsZTogJ1NoaWZ0IENvbXBsZXRlJyxcbiAgICByZXNTY29yZTogJ1Njb3JlJyxcbiAgICByZXNPcmRlcnM6ICdPcmRlcnMnLFxuICAgIHJlc1BlcmZlY3Q6ICdQZXJmZWN0JyxcbiAgICByZXNSZXBsYXk6ICdSZXBsYXkgU2VlZCcsXG4gICAgcmVzTmV4dDogJ05leHQgLyBTaGlmdHMnLFxuICAgIHJlc1VubG9ja0VuZGxlc3M6ICdVbmxvY2tlZCBFbmRsZXNzIE92ZXJ0aW1lIScsXG4gICAgbWVkYWxHb2xkOiAnR29sZCcsXG4gICAgbWVkYWxTaWx2ZXI6ICdTaWx2ZXInLFxuICAgIG1lZGFsQnJvbnplOiAnQnJvbnplJyxcbiAgICBtZWRhbERvbmU6ICdDbGVhcicsXG4gICAgcmFua1M6ICdSYW5rIFMgXHUwMEI3IEJ1YmJsZSBNYXN0ZXInLFxuICAgIHJhbmtBOiAnUmFuayBBIFx1MDBCNyBTcGluIFBybycsXG4gICAgcmFua0I6ICdSYW5rIEIgXHUwMEI3IEhhbmR5IEhlbHBlcicsXG4gICAgcmFua0M6ICdSYW5rIEMgXHUwMEI3IEtlZXAgR29pbmcnLFxuXG4gICAgc2hpZnRfcmVndWxhcjogJ01vcm5pbmcgU2hpZnQnLFxuICAgIHNoaWZ0X3JhaW55OiAnUmFpbnkgUnVzaCcsXG4gICAgc2hpZnRfbWlkbmlnaHQ6ICdNaWRuaWdodCBHaG9zdHMnLFxuICAgIHNoaWZ0X2R5ZV93b3Jrc2hvcDogJ0R5ZSBXb3Jrc2hvcCcsXG4gICAgc2hpZnRfbXVkcm9vbTogJ011ZHJvb20nLFxuICAgIHNoaWZ0X2Zyb3N0X2Rvam86ICdGcm9zdCBEb2pvIFRvd2VscycsXG4gICAgc2hpZnRfbWlkbmlnaHRfZXhwcmVzczogJ01pZG5pZ2h0IEV4cHJlc3MnLFxuICAgIHNoaWZ0X2VuZGxlc3M6ICdFbmRsZXNzJyxcblxuICAgIGxvY2tlZDogJ0xvY2tlZCcsXG4gICAgZW5kbGVzc0xhYmVsOiAnRW5kbGVzcycsXG4gICAgbGFzdENhbGw6ICdMYXN0IENhbGwnLFxuICAgIG1pblVuaXQ6ICdtJyxcblxuICAgIHVwX3R1cmJvX2NhcnRfbmFtZTogJ1R1cmJvIENhcnQnLFxuICAgIHVwX3R1cmJvX2NhcnRfZGVzYzogJysyMCUgU3BlZWQgXHUwMEI3IDQgU2xvdHMnLFxuICAgIHVwX2J1YmJsZV9ib29zdF9uYW1lOiAnU3VwZXIgU3VkcycsXG4gICAgdXBfYnViYmxlX2Jvb3N0X2Rlc2M6ICcyNSUgRmFzdGVyIFdhc2gnLFxuICAgIHVwX2Zhc3RfZHJ5X25hbWU6ICdTdW4gRHJ5ZXInLFxuICAgIHVwX2Zhc3RfZHJ5X2Rlc2M6ICcyOCUgRmFzdGVyIERyeScsXG4gICAgdXBfYXV0b19zb3J0X25hbWU6ICdBdXRvLURpYWwnLFxuICAgIHVwX2F1dG9fc29ydF9kZXNjOiAnQXV0byBDb2xkL1N0ZCBNb2RlJyxcbiAgICB1cF9zb2NrX21hZ25ldF9uYW1lOiAnU29jayBNYWduZXQnLFxuICAgIHVwX3NvY2tfbWFnbmV0X2Rlc2M6ICdXaWRlciBDYXRjaCBSZWFjaCcsXG4gICAgdXBfZmxhc2hfZm9sZF9uYW1lOiAnRmxhc2ggRm9sZCcsXG4gICAgdXBfZmxhc2hfZm9sZF9kZXNjOiAnSW5zdGFudCBGb2xkIG9uIEYnLFxuXG4gICAgY29sb3JfbWludDogJ01pbnQgUmFjaycsXG4gICAgY29sb3JfcGluazogJ1BpbmsgUmFjaycsXG4gICAgY29sb3JfeWVsbG93OiAnR29sZCBSYWNrJyxcblxuICAgIGl0ZW1fc29jazogJ01vbnN0ZXIgU29jaycsXG4gICAgaXRlbV9yYWluY29hdDogJ1JhaW5jb2F0JyxcbiAgICBpdGVtX3NoaXJ0OiAnUHVmZnkgU2hpcnQnLFxuICAgIGl0ZW1fY2xvYWs6ICdEeWUgQ2xvYWsnLFxuICAgIGl0ZW1fcXVpbHQ6ICdIZWF2eSBRdWlsdCcsXG4gICAgaXRlbV9ib290czogJ011ZGR5IEJvb3RzJyxcbiAgICBpdGVtX3NjYXJmOiAnQ29sZCBTY2FyZicsXG4gICAgaXRlbV9wbHVzaDogJ0ZvYW15IFBsdXNoJyxcbiAgICBpdGVtX3VuaWZvcm06ICdFeHByZXNzIFVuaWZvcm0nLFxuXG4gICAgbW9kZV9zdGFuZGFyZDogJ1N0YW5kYXJkJyxcbiAgICBtb2RlX2RlbGljYXRlOiAnQ29sZC9Tb2Z0JyxcbiAgICBzdGF0aW9uX3dhc2hlcjogJ1dhc2hlcicsXG4gICAgc3RhdGlvbl93YXNoZXJfZGVsaWNhdGU6ICdDb2xkIFdhc2hlcicsXG4gICAgc3RhdGlvbl9kcnllcjogJ0RyeWVyJyxcbiAgICBzdGF0aW9uX3RhYmxlOiAnRm9sZCBUYWJsZScsXG4gICAgc3RhdGlvbl9zb3J0OiAnU29ydCBCYXNrZXQnLFxuICAgIHN0YXRpb25fYnJ1c2g6ICdCcnVzaCBCZW5jaCcsXG4gICAgc3RhdGlvbl9saW50OiAnTGludCBTcHJpdGUnLFxuICAgIHN0YXRpb25fc3BpbGw6ICdDbGVhbiBTcGlsbCcsXG5cbiAgICB0dXQwOiAnMS81IFBpY2sgaXRlbSBhdCBDb3VudGVyIChFKScsXG4gICAgdHV0MUdyYWNlOiAnMi81IFByZXNzIEYgZm9yIENvbGQvU29mdCcsXG4gICAgdHV0MTogJzIvNSBMb2FkIFdhc2hlciAoRSknLFxuICAgIHR1dDJUYWtlOiAnMy81IFRha2UgV2V0IEl0ZW0gKEUpJyxcbiAgICB0dXQyRHJ5OiAnMy81IExvYWQgRHJ5ZXIgKEUpJyxcbiAgICB0dXQyV2FpdDogJzMvNSBXYXNoaW5nXHUyMDI2JyxcbiAgICB0dXQzRm9sZGluZzogJzQvNSBGb2xkaW5nXHUyMDI2JyxcbiAgICB0dXQzRm9sZDogJzQvNSBQcmVzcyBGIHRvIEZvbGQnLFxuICAgIHR1dDNUYWtlOiAnNC81IFRha2UgRHJ5IEl0ZW0gKEUpJyxcbiAgICB0dXQzUHV0OiAnNC81IFBsYWNlIG9uIEZvbGQgVGFibGUgKEUpJyxcbiAgICB0dXQzV2FpdDogJzQvNSBEcnlpbmdcdTIwMjYnLFxuICAgIHR1dDRQaWNrOiAnNS81IFBpY2sgKEUpICYgTWF0Y2ggUmFjaycsXG4gICAgdHV0NERlbGl2ZXI6ICc1LzUgRGVsaXZlciB0byBNYXRjaGVkIFJhY2sgKEUpJyxcbiAgICB0dXREb25lOiAnVHV0b3JpYWwgQ2xlYXIhIEhhcHB5IFdhc2hpbmchJyxcblxuICAgIGhpbnRDYXRjaFNvY2s6ICdGIENhdGNoIFNvY2snLFxuICAgIGhpbnRTd2VlcExpbnQ6ICdGIFN3ZWVwIExpbnQgU3ByaXRlJyxcbiAgICBoaW50Q2xlYW5TcGlsbDogJ0YgTW9wIFNwaWxsJyxcbiAgICBoaW50U3dpdGNoQ29sZDogJ0YgU3dpdGNoIENvbGQvU29mdCcsXG4gICAgaGludFRha2VXZXQ6ICdFIFRha2UgV2V0JyxcbiAgICBoaW50VGFrZURyeTogJ0UgVGFrZSBEcnknLFxuICAgIGhpbnRMb2FkV2FzaGVyOiAnRSBMb2FkIHwgRiB7bW9kZX0nLFxuICAgIGhpbnRUb2dnbGVNb2RlOiAnRiBNb2RlOiB7bW9kZX0nLFxuICAgIGhpbnRMb2FkRHJ5ZXI6ICdFIExvYWQgRHJ5ZXInLFxuICAgIGhpbnRQdXRUYWJsZTogJ0UgUGxhY2Ugb24gVGFibGUnLFxuICAgIGhpbnRGb2xkOiAnRiBGb2xkJyxcbiAgICBoaW50Rm9sZGluZzogJ0ZvbGRpbmdcdTIwMjYnLFxuICAgIGhpbnRUYWtlRm9sZGVkOiAnRSBQaWNrIHRvIERlbGl2ZXInLFxuICAgIGhpbnRTb3J0Q2xvYWs6ICdFIFNvcnQgQ2xvYWsnLFxuICAgIGhpbnRCcnVzaEJvb3RzOiAnRSAvIEYgQnJ1c2ggTXVkJyxcbiAgICBoaW50RGVsaXZlcjogJ0UgRGVsaXZlciBcdTAwQjcge3JhY2t9JyxcbiAgICBoaW50V3JvbmdSYWNrOiAnV3JvbmcgUmFjayBcdTIxOTIge3JhY2t9JyxcbiAgICBoaW50VHJvbGxleUNhcnJ5OiAnQ2FydCAoe259L3ttYXh9KSB8IEUgTG9hZCB8IEYgTGV0IEdvJyxcbiAgICBoaW50VHJvbGxleVB1dDogJ0UgUHV0IGluIENhcnQnLFxuICAgIGhpbnRUcm9sbGV5SWRsZTogJ0YgUHVzaCBDYXJ0IHwgRSBUYWtlICh7bn0ve21heH0pJyxcbiAgICBoaW50UGlja0l0ZW06ICdFIFBpY2sge2l0ZW19JyxcbiAgICB0YWdTd2l0Y2hDb2xkOiAnRiBDb2xkJyxcbiAgICB0YWdUYWtlT3V0OiAnRSBUYWtlJyxcbiAgICB0YWdDYXRjaDogJ0YgQ2F0Y2ghJyxcbiAgICB0YWdTd2VlcDogJ0YgU3dlZXAhJyxcbiAgICB0YWdTb3J0OiAnU29ydCcsXG4gICAgdGFnQnJ1c2g6ICdCcnVzaCcsXG5cbiAgICBtaXNzU29ydDogJ01pc3Npbmcgc3RlcDogU29ydCBpbiBCYXNrZXQgZmlyc3QhJyxcbiAgICBtaXNzQnJ1c2g6ICdNaXNzaW5nIHN0ZXA6IEJydXNoIG11ZCBmaXJzdCEnLFxuICAgIG1pc3NXYXNoOiAnTWlzc2luZyBzdGVwOiBXYXNoIGl0IGZpcnN0IScsXG4gICAgbWlzc0RyeTogJ01pc3Npbmcgc3RlcDogRHJ5IGl0IGZpcnN0IScsXG4gICAgbWlzc0ZvbGQ6ICdNaXNzaW5nIHN0ZXA6IEZvbGQgb24gVGFibGUgKEYpIScsXG4gICAgbWlzc1dyb25nUmFjazogJ05lZWRzIHtyYWNrfSEnLFxuXG4gICAgdG9hc3REZWxpY2F0ZUludHJvOiAnQ29sZC9Tb2Z0IGl0ZW0hIFByZXNzIEYgb24gd2FzaGVyJyxcbiAgICB0b2FzdERlbGljYXRlQWxlcnQ6ICdOZWVkcyBDb2xkL1NvZnQhIFByZXNzIEYgbm93JyxcbiAgICB0b2FzdERlbGljYXRlU3dpdGNoZWQ6ICdTd2l0Y2hlZCB0byBDb2xkL1NvZnQgd2FzaCEnLFxuICAgIHRvYXN0U2hydW5rOiAnU2hyYW5rIGEgYml0IHdpdGhvdXQgQ29sZC9Tb2Z0IScsXG4gICAgdG9hc3RTb3J0ZWQ6ICdDbG9hayBzb3J0ZWQhIFNhZmUgdG8gd2FzaCcsXG4gICAgdG9hc3RDb2xvckJsZWVkOiAnVW5zb3J0ZWQgZHllIGJsZWQgb250byB0aGUgZmxvb3IhJyxcbiAgICB0b2FzdEJydXNoZWQ6ICdCb290cyBicnVzaGVkIHNxdWVha3kgY2xlYW4hJyxcbiAgICB0b2FzdE11ZFNwbGFzaDogJ1VuYnJ1c2hlZCBib290cyBzcGxhc2hlZCBtdWQhJyxcbiAgICB0b2FzdEZvYW1PdmVyZmxvdzogJ1BsdXNoIGZvYW1lZCBvdmVyISBQcmVzcyBGIHRvIG1vcCcsXG4gICAgdG9hc3RDbGVhblNwaWxsOiAnU3BpbGwgY2xlYW5lZCEgKzE1JyxcbiAgICB0b2FzdExpbnRTcGF3bjogJ0xpbnQgU3ByaXRlIGJsb2NrcyBsYW5lISBQcmVzcyBGJyxcbiAgICB0b2FzdExpbnRDbGVhcmVkOiAnTGludCBTcHJpdGUgc3dlcHQhICsyNScsXG4gICAgdG9hc3RUYWJsZUZ1bGw6ICdGb2xkIFRhYmxlIGZ1bGwhIFByZXNzIEYgdG8gZm9sZCcsXG4gICAgdG9hc3RXYXNoZXJPbmx5RGlydHk6ICdXYXNoZXJzIG9ubHkgdGFrZSBkaXJ0eSBsYXVuZHJ5IScsXG4gICAgdG9hc3REcnllck9ubHlXZXQ6ICdEcnllcnMgb25seSB0YWtlIHdldCBsYXVuZHJ5IScsXG4gICAgdG9hc3RNYWNoaW5lQnVzeTogJ01hY2hpbmUgaXMgYnVzeSEnLFxuICAgIHRvYXN0VHJvbGxleUZ1bGw6ICdDYXJ0IGlzIGZ1bGwhJyxcbiAgICB0b2FzdFRyb2xsZXlSZWxlYXNlOiAnUHJlc3MgRiB0byByZWxlYXNlIGNhcnQnLFxuICAgIHRvYXN0VHJvbGxleUF0dGFjaGVkOiAnQ2FydCBhdHRhY2hlZCEgR3JlYXQgZm9yIGhlYXZ5IGl0ZW1zJyxcbiAgICB0b2FzdENhdWdodFNvY2s6ICdDYXVnaHQgdGhlIHJ1bmF3YXkgc29jayEnLFxuICAgIHRvYXN0U29ja0VzY2FwZTogJ1NvY2sgZXNjYXBlZCEgQ2hhc2UgJiBwcmVzcyBGJyxcbiAgICB0b2FzdE9yZGVyRG9uZTogJ09yZGVyIGNvbXBsZXRlISAre3B0c30nLFxuICAgIHRvYXN0RXhwcmVzc0JvbnVzOiAnRXhwcmVzcyBCb251cyEgK3twdHN9JyxcbiAgICB0b2FzdE92ZXJ0aW1lOiAnVGltZSB1cCEgRmluaXNoIGFjdGl2ZSBvcmRlcnMnLFxuICAgIHRvYXN0UmVjb3ZlcmVkOiAnUmVjb3ZlcmVkIHtufSBpdGVtcyEnLFxuICAgIHRvYXN0QWxsU2FmZTogJ0FsbCBpdGVtcyBhcmUgc2FmZSEnLFxuICB9LFxufSBhcyBjb25zdDtcblxuZXhwb3J0IHR5cGUgVHJhbnNsYXRpb25LZXkgPSBrZXlvZiAodHlwZW9mIERJQ1QpWyd6aC1UVyddO1xuXG5sZXQgY3VycmVudExhbmc6IExhbmcgPSAnemgtVFcnO1xuY29uc3QgbGlzdGVuZXJzID0gbmV3IFNldDwobGFuZzogTGFuZykgPT4gdm9pZD4oKTtcblxuZXhwb3J0IGZ1bmN0aW9uIGluaXRMYW5nKHNhdmVkTGFuZz86IExhbmcpOiBMYW5nIHtcbiAgbGV0IGRldGVjdGVkOiBMYW5nID0gJ3poLVRXJztcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSB3aW5kb3cubG9jYWxTdG9yYWdlLmdldEl0ZW0oTEFOR19TVE9SQUdFX0tFWSk7XG4gICAgaWYgKHJhdyA9PT0gJ2VuJyB8fCByYXcgPT09ICd6aC1UVycpIHtcbiAgICAgIGRldGVjdGVkID0gcmF3O1xuICAgIH0gZWxzZSBpZiAoc2F2ZWRMYW5nID09PSAnZW4nIHx8IHNhdmVkTGFuZyA9PT0gJ3poLVRXJykge1xuICAgICAgZGV0ZWN0ZWQgPSBzYXZlZExhbmc7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICBpZiAoc2F2ZWRMYW5nID09PSAnZW4nIHx8IHNhdmVkTGFuZyA9PT0gJ3poLVRXJykge1xuICAgICAgZGV0ZWN0ZWQgPSBzYXZlZExhbmc7XG4gICAgfVxuICB9XG4gIGN1cnJlbnRMYW5nID0gZGV0ZWN0ZWQ7XG4gIGFwcGx5RG9jdW1lbnRMYW5nKGN1cnJlbnRMYW5nKTtcbiAgcmV0dXJuIGN1cnJlbnRMYW5nO1xufVxuXG5mdW5jdGlvbiBhcHBseURvY3VtZW50TGFuZyhsYW5nOiBMYW5nKTogdm9pZCB7XG4gIGRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5sYW5nID0gbGFuZyA9PT0gJ3poLVRXJyA/ICd6aC1IYW50JyA6ICdlbic7XG4gIGRvY3VtZW50LnRpdGxlID0gRElDVFtsYW5nXS5nYW1lVGl0bGU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRMYW5nKCk6IExhbmcge1xuICByZXR1cm4gY3VycmVudExhbmc7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzZXRMYW5nKGxhbmc6IExhbmcpOiB2b2lkIHtcbiAgaWYgKGN1cnJlbnRMYW5nID09PSBsYW5nKSByZXR1cm47XG4gIGN1cnJlbnRMYW5nID0gbGFuZztcbiAgdHJ5IHtcbiAgICB3aW5kb3cubG9jYWxTdG9yYWdlLnNldEl0ZW0oTEFOR19TVE9SQUdFX0tFWSwgbGFuZyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBTZWN1cml0eUVycm9yIGluIHNhbmRib3hlZCBpZnJhbWVcbiAgfVxuICBhcHBseURvY3VtZW50TGFuZyhsYW5nKTtcbiAgZm9yIChjb25zdCBjYiBvZiBsaXN0ZW5lcnMpIHtcbiAgICBjYihsYW5nKTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gdG9nZ2xlTGFuZygpOiBMYW5nIHtcbiAgY29uc3QgbmV4dDogTGFuZyA9IGN1cnJlbnRMYW5nID09PSAnemgtVFcnID8gJ2VuJyA6ICd6aC1UVyc7XG4gIHNldExhbmcobmV4dCk7XG4gIHJldHVybiBuZXh0O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gb25MYW5nQ2hhbmdlKGNiOiAobGFuZzogTGFuZykgPT4gdm9pZCk6ICgpID0+IHZvaWQge1xuICBsaXN0ZW5lcnMuYWRkKGNiKTtcbiAgcmV0dXJuICgpID0+IGxpc3RlbmVycy5kZWxldGUoY2IpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gdChrZXk6IFRyYW5zbGF0aW9uS2V5KTogc3RyaW5nIHtcbiAgcmV0dXJuIERJQ1RbY3VycmVudExhbmddW2tleV07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB0ZihrZXk6IFRyYW5zbGF0aW9uS2V5LCB2YXJzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBudW1iZXI+KTogc3RyaW5nIHtcbiAgbGV0IHN0cjogc3RyaW5nID0gRElDVFtjdXJyZW50TGFuZ11ba2V5XTtcbiAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXModmFycykpIHtcbiAgICBzdHIgPSBzdHIucmVwbGFjZShgeyR7a319YCwgU3RyaW5nKHYpKTtcbiAgfVxuICByZXR1cm4gc3RyO1xufVxuIiwgImltcG9ydCB7IHQsIHR5cGUgVHJhbnNsYXRpb25LZXkgfSBmcm9tICcuL2kxOG4nO1xuaW1wb3J0IHR5cGUgeyBJY29uTmFtZSB9IGZyb20gJy4vaWNvbnMnO1xuaW1wb3J0IHR5cGUgeyBJdGVtS2luZCwgT3JkZXJDb2xvciwgU2hpZnREZWYsIFNoaWZ0SWQsIFVwZ3JhZGVEZWYsIFVwZ3JhZGVJZCwgV2FzaE1vZGUgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IFNISUZUX09SREVSOiBTaGlmdElkW10gPSBbXG4gICdyZWd1bGFyJyxcbiAgJ3JhaW55JyxcbiAgJ21pZG5pZ2h0JyxcbiAgJ2R5ZV93b3Jrc2hvcCcsXG4gICdtdWRyb29tJyxcbiAgJ2Zyb3N0X2Rvam8nLFxuICAnbWlkbmlnaHRfZXhwcmVzcycsXG4gICdlbmRsZXNzJyxcbl07XG5cbmV4cG9ydCBjb25zdCBDT0xPUl9NRVRBOiBSZWNvcmQ8T3JkZXJDb2xvciwgeyBoZXg6IHN0cmluZzsgbnVtOiBudW1iZXI7IGxhYmVsS2V5OiBUcmFuc2xhdGlvbktleSB9PiA9IHtcbiAgbWludDogeyBoZXg6ICcjN2VlMGMzJywgbnVtOiAweDdlZTBjMywgbGFiZWxLZXk6ICdjb2xvcl9taW50JyB9LFxuICBwaW5rOiB7IGhleDogJyNmZjllYmInLCBudW06IDB4ZmY5ZWJiLCBsYWJlbEtleTogJ2NvbG9yX3BpbmsnIH0sXG4gIHllbGxvdzogeyBoZXg6ICcjZmZlMDgyJywgbnVtOiAweGZmZTA4MiwgbGFiZWxLZXk6ICdjb2xvcl95ZWxsb3cnIH0sXG59O1xuXG5leHBvcnQgZnVuY3Rpb24gZ2V0Q29sb3JOYW1lKGNvbG9yOiBPcmRlckNvbG9yKTogc3RyaW5nIHtcbiAgcmV0dXJuIHQoQ09MT1JfTUVUQVtjb2xvcl0ubGFiZWxLZXkpO1xufVxuXG5leHBvcnQgY29uc3QgSVRFTV9NRVRBOiBSZWNvcmQ8SXRlbUtpbmQsIHsgaWNvbktleTogSWNvbk5hbWU7IGxhYmVsS2V5OiBUcmFuc2xhdGlvbktleTsgYmFzZVB0czogbnVtYmVyIH0+ID0ge1xuICBzb2NrOiB7IGljb25LZXk6ICdzb2NrJywgbGFiZWxLZXk6ICdpdGVtX3NvY2snLCBiYXNlUHRzOiAxMDAgfSxcbiAgcmFpbmNvYXQ6IHsgaWNvbktleTogJ2NvYXQnLCBsYWJlbEtleTogJ2l0ZW1fcmFpbmNvYXQnLCBiYXNlUHRzOiAxMjAgfSxcbiAgc2hpcnQ6IHsgaWNvbktleTogJ3NoaXJ0JywgbGFiZWxLZXk6ICdpdGVtX3NoaXJ0JywgYmFzZVB0czogMTAwIH0sXG4gIGNsb2FrOiB7IGljb25LZXk6ICdjbG9haycsIGxhYmVsS2V5OiAnaXRlbV9jbG9haycsIGJhc2VQdHM6IDEzNSB9LFxuICBxdWlsdDogeyBpY29uS2V5OiAncXVpbHQnLCBsYWJlbEtleTogJ2l0ZW1fcXVpbHQnLCBiYXNlUHRzOiAxNDUgfSxcbiAgYm9vdHM6IHsgaWNvbktleTogJ2Jvb3RzJywgbGFiZWxLZXk6ICdpdGVtX2Jvb3RzJywgYmFzZVB0czogMTM1IH0sXG4gIHNjYXJmOiB7IGljb25LZXk6ICdzY2FyZicsIGxhYmVsS2V5OiAnaXRlbV9zY2FyZicsIGJhc2VQdHM6IDEyNSB9LFxuICBwbHVzaDogeyBpY29uS2V5OiAncGx1c2gnLCBsYWJlbEtleTogJ2l0ZW1fcGx1c2gnLCBiYXNlUHRzOiAxMzAgfSxcbiAgdW5pZm9ybTogeyBpY29uS2V5OiAndW5pZm9ybScsIGxhYmVsS2V5OiAnaXRlbV91bmlmb3JtJywgYmFzZVB0czogMTQwIH0sXG59O1xuXG5leHBvcnQgZnVuY3Rpb24gZ2V0SXRlbU5hbWUoa2luZDogSXRlbUtpbmQpOiBzdHJpbmcge1xuICByZXR1cm4gdChJVEVNX01FVEFba2luZF0ubGFiZWxLZXkpO1xufVxuXG5leHBvcnQgY29uc3QgTU9ERV9NRVRBOiBSZWNvcmQ8V2FzaE1vZGUsIHsgaWNvbktleTogSWNvbk5hbWU7IGxhYmVsS2V5OiBUcmFuc2xhdGlvbktleSB9PiA9IHtcbiAgc3RhbmRhcmQ6IHsgaWNvbktleTogJ3NvYXAnLCBsYWJlbEtleTogJ21vZGVfc3RhbmRhcmQnIH0sXG4gIGRlbGljYXRlOiB7IGljb25LZXk6ICdkZWxpY2F0ZScsIGxhYmVsS2V5OiAnbW9kZV9kZWxpY2F0ZScgfSxcbn07XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRNb2RlTmFtZShtb2RlOiBXYXNoTW9kZSk6IHN0cmluZyB7XG4gIHJldHVybiB0KE1PREVfTUVUQVttb2RlXS5sYWJlbEtleSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRTaGlmdE5hbWUoaWQ6IFNoaWZ0SWQpOiBzdHJpbmcge1xuICByZXR1cm4gdChgc2hpZnRfJHtpZH1gIGFzIFRyYW5zbGF0aW9uS2V5KTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldFVwZ3JhZGVOYW1lKGlkOiBVcGdyYWRlSWQpOiBzdHJpbmcge1xuICByZXR1cm4gdChgdXBfJHtpZH1fbmFtZWAgYXMgVHJhbnNsYXRpb25LZXkpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0VXBncmFkZURlc2MoaWQ6IFVwZ3JhZGVJZCk6IHN0cmluZyB7XG4gIHJldHVybiB0KGB1cF8ke2lkfV9kZXNjYCBhcyBUcmFuc2xhdGlvbktleSk7XG59XG5cbmV4cG9ydCBjb25zdCBTSElGVFM6IFJlY29yZDxTaGlmdElkLCBTaGlmdERlZj4gPSB7XG4gIHJlZ3VsYXI6IHtcbiAgICBpZDogJ3JlZ3VsYXInLFxuICAgIGljb246ICdzaGlmdF9yZWd1bGFyJyxcbiAgICBkdXJhdGlvblNlYzogMjQwLFxuICAgIHNwYXduSW50ZXJ2YWxTZWM6IDExLjUsXG4gICAgbWF4UXVldWU6IDMsXG4gICAgaXRlbVdlaWdodHM6IHsgc2hpcnQ6IDAuNDAsIHNvY2s6IDAuMzIsIHJhaW5jb2F0OiAwLjI4IH0sXG4gICAgbW9uc3RlclBvb2w6IFsnYScsICdiJywgJ2MnXSxcbiAgICBkZWxpY2F0ZUNoYW5jZTogMC4zMCxcbiAgICBydW5hd2F5Q2hhbmNlOiAwLjI4LFxuICAgIGxpbnRTcHJpdGVJbnRlcnZhbFNlYzogMCxcbiAgICBoYXNTb3J0QmFza2V0OiBmYWxzZSxcbiAgICBoYXNCcnVzaFN0YXRpb246IGZhbHNlLFxuICAgIGdvYWxPcmRlcnM6IDUsXG4gICAgc2t5SGV4OiAnI2ZmZjNkYScsXG4gICAgZmxvb3JUaW50SGV4OiAnI2ZmZmZmZicsXG4gICAgd2FsbFRpbnRIZXg6ICcjZmZmZmZmJyxcbiAgICBhbWJpZW50SW50ZW5zaXR5OiAxLjU1LFxuICAgIHN1bkhleDogJyNmZmY2ZGUnLFxuICAgIGFjY2VudExpZ2h0SGV4OiAnI2ZmZTViOCcsXG4gICAgcmFua1RhcmdldHM6IHsgUzogNTIwLCBBOiAzNjAsIEI6IDIwMCB9LFxuICB9LFxuICByYWlueToge1xuICAgIGlkOiAncmFpbnknLFxuICAgIGljb246ICdzaGlmdF9yYWlueScsXG4gICAgZHVyYXRpb25TZWM6IDI3MCxcbiAgICBzcGF3bkludGVydmFsU2VjOiA5LjAsXG4gICAgbWF4UXVldWU6IDMsXG4gICAgaXRlbVdlaWdodHM6IHsgcmFpbmNvYXQ6IDAuNTIsIHF1aWx0OiAwLjE2LCBzb2NrOiAwLjE4LCBzaGlydDogMC4xNCB9LFxuICAgIG1vbnN0ZXJQb29sOiBbJ2EnLCAnYicsICdjJywgJ29ncmUnXSxcbiAgICBkZWxpY2F0ZUNoYW5jZTogMC4zMCxcbiAgICBydW5hd2F5Q2hhbmNlOiAwLjI1LFxuICAgIGxpbnRTcHJpdGVJbnRlcnZhbFNlYzogMCxcbiAgICBoYXNTb3J0QmFza2V0OiBmYWxzZSxcbiAgICBoYXNCcnVzaFN0YXRpb246IGZhbHNlLFxuICAgIGdvYWxPcmRlcnM6IDYsXG4gICAgc2t5SGV4OiAnI2Q1ZWNmNScsXG4gICAgZmxvb3JUaW50SGV4OiAnI2VlZjhmYycsXG4gICAgd2FsbFRpbnRIZXg6ICcjZWRmNmZhJyxcbiAgICBhbWJpZW50SW50ZW5zaXR5OiAxLjQ0LFxuICAgIHN1bkhleDogJyNlOGY2ZmYnLFxuICAgIGFjY2VudExpZ2h0SGV4OiAnI2I4ZThmZicsXG4gICAgcmFua1RhcmdldHM6IHsgUzogNjQwLCBBOiA0NDAsIEI6IDI2MCB9LFxuICB9LFxuICBtaWRuaWdodDoge1xuICAgIGlkOiAnbWlkbmlnaHQnLFxuICAgIGljb246ICdzaGlmdF9taWRuaWdodCcsXG4gICAgZHVyYXRpb25TZWM6IDMwMCxcbiAgICBzcGF3bkludGVydmFsU2VjOiA4LjYsXG4gICAgbWF4UXVldWU6IDMsXG4gICAgaXRlbVdlaWdodHM6IHsgc29jazogMC40Miwgc2hpcnQ6IDAuMzMsIHJhaW5jb2F0OiAwLjI1IH0sXG4gICAgbW9uc3RlclBvb2w6IFsnYScsICdiJywgJ2MnLCAnY2hhbWVsZW9uJ10sXG4gICAgZGVsaWNhdGVDaGFuY2U6IDAuNTYsXG4gICAgcnVuYXdheUNoYW5jZTogMC41OCxcbiAgICBsaW50U3ByaXRlSW50ZXJ2YWxTZWM6IDM2LFxuICAgIGhhc1NvcnRCYXNrZXQ6IGZhbHNlLFxuICAgIGhhc0JydXNoU3RhdGlvbjogZmFsc2UsXG4gICAgZ29hbE9yZGVyczogNyxcbiAgICBza3lIZXg6ICcjZDhjZWYyJyxcbiAgICBmbG9vclRpbnRIZXg6ICcjZjVlZWZmJyxcbiAgICB3YWxsVGludEhleDogJyNlZWU2ZmEnLFxuICAgIGFtYmllbnRJbnRlbnNpdHk6IDEuMzgsXG4gICAgc3VuSGV4OiAnI2ZmZTlmNicsXG4gICAgYWNjZW50TGlnaHRIZXg6ICcjZDNiOGZmJyxcbiAgICByYW5rVGFyZ2V0czogeyBTOiA3MjAsIEE6IDUwMCwgQjogMzAwIH0sXG4gIH0sXG4gIGR5ZV93b3Jrc2hvcDoge1xuICAgIGlkOiAnZHllX3dvcmtzaG9wJyxcbiAgICBpY29uOiAnc2hpZnRfZHllX3dvcmtzaG9wJyxcbiAgICBkdXJhdGlvblNlYzogMjQwLFxuICAgIHNwYXduSW50ZXJ2YWxTZWM6IDkuNSxcbiAgICBtYXhRdWV1ZTogMyxcbiAgICBpdGVtV2VpZ2h0czogeyBjbG9hazogMC40Niwgc2NhcmY6IDAuMjIsIHNoaXJ0OiAwLjIwLCBwbHVzaDogMC4xMiB9LFxuICAgIG1vbnN0ZXJQb29sOiBbJ2NoYW1lbGVvbicsICdhJywgJ2InXSxcbiAgICBkZWxpY2F0ZUNoYW5jZTogMC4zNSxcbiAgICBydW5hd2F5Q2hhbmNlOiAwLjE1LFxuICAgIGxpbnRTcHJpdGVJbnRlcnZhbFNlYzogNDAsXG4gICAgaGFzU29ydEJhc2tldDogdHJ1ZSxcbiAgICBoYXNCcnVzaFN0YXRpb246IGZhbHNlLFxuICAgIGdvYWxPcmRlcnM6IDYsXG4gICAgc2t5SGV4OiAnI2Y4ZGZlYScsXG4gICAgZmxvb3JUaW50SGV4OiAnI2ZmZjRmOCcsXG4gICAgd2FsbFRpbnRIZXg6ICcjZmNlOGYyJyxcbiAgICBhbWJpZW50SW50ZW5zaXR5OiAxLjQ4LFxuICAgIHN1bkhleDogJyNmZmU2ZDgnLFxuICAgIGFjY2VudExpZ2h0SGV4OiAnI2ZmYWFlMCcsXG4gICAgcmFua1RhcmdldHM6IHsgUzogNjgwLCBBOiA0NzAsIEI6IDI4MCB9LFxuICB9LFxuICBtdWRyb29tOiB7XG4gICAgaWQ6ICdtdWRyb29tJyxcbiAgICBpY29uOiAnc2hpZnRfbXVkcm9vbScsXG4gICAgZHVyYXRpb25TZWM6IDI0MCxcbiAgICBzcGF3bkludGVydmFsU2VjOiA5LjIsXG4gICAgbWF4UXVldWU6IDMsXG4gICAgaXRlbVdlaWdodHM6IHsgYm9vdHM6IDAuNDQsIHF1aWx0OiAwLjI4LCByYWluY29hdDogMC4xOCwgc29jazogMC4xMCB9LFxuICAgIG1vbnN0ZXJQb29sOiBbJ29ncmUnLCAnYScsICdjJ10sXG4gICAgZGVsaWNhdGVDaGFuY2U6IDAuMTgsXG4gICAgcnVuYXdheUNoYW5jZTogMC4yMCxcbiAgICBsaW50U3ByaXRlSW50ZXJ2YWxTZWM6IDMwLFxuICAgIGhhc1NvcnRCYXNrZXQ6IGZhbHNlLFxuICAgIGhhc0JydXNoU3RhdGlvbjogdHJ1ZSxcbiAgICBnb2FsT3JkZXJzOiA2LFxuICAgIHNreUhleDogJyNlM2VkZDYnLFxuICAgIGZsb29yVGludEhleDogJyNmOGY1ZTgnLFxuICAgIHdhbGxUaW50SGV4OiAnI2VlZjJlMicsXG4gICAgYW1iaWVudEludGVuc2l0eTogMS41MCxcbiAgICBzdW5IZXg6ICcjZmZmNWQ2JyxcbiAgICBhY2NlbnRMaWdodEhleDogJyNkOGU4YTgnLFxuICAgIHJhbmtUYXJnZXRzOiB7IFM6IDcwMCwgQTogNDgwLCBCOiAyOTAgfSxcbiAgfSxcbiAgZnJvc3RfZG9qbzoge1xuICAgIGlkOiAnZnJvc3RfZG9qbycsXG4gICAgaWNvbjogJ3NoaWZ0X2Zyb3N0X2Rvam8nLFxuICAgIGR1cmF0aW9uU2VjOiAyNDAsXG4gICAgc3Bhd25JbnRlcnZhbFNlYzogOS4wLFxuICAgIG1heFF1ZXVlOiAzLFxuICAgIGl0ZW1XZWlnaHRzOiB7IHNjYXJmOiAwLjQyLCBwbHVzaDogMC4zNCwgcXVpbHQ6IDAuMTQsIHNoaXJ0OiAwLjEwIH0sXG4gICAgbW9uc3RlclBvb2w6IFsneWV0aScsICdiJywgJ2MnXSxcbiAgICBkZWxpY2F0ZUNoYW5jZTogMC42NSxcbiAgICBydW5hd2F5Q2hhbmNlOiAwLjEyLFxuICAgIGxpbnRTcHJpdGVJbnRlcnZhbFNlYzogMzQsXG4gICAgaGFzU29ydEJhc2tldDogZmFsc2UsXG4gICAgaGFzQnJ1c2hTdGF0aW9uOiBmYWxzZSxcbiAgICBnb2FsT3JkZXJzOiA2LFxuICAgIHNreUhleDogJyNkNGYwZmYnLFxuICAgIGZsb29yVGludEhleDogJyNlZWY5ZmYnLFxuICAgIHdhbGxUaW50SGV4OiAnI2U0ZjRmZicsXG4gICAgYW1iaWVudEludGVuc2l0eTogMS41MixcbiAgICBzdW5IZXg6ICcjZWZmYWZmJyxcbiAgICBhY2NlbnRMaWdodEhleDogJyNhOGU0ZmYnLFxuICAgIHJhbmtUYXJnZXRzOiB7IFM6IDcyMCwgQTogNTAwLCBCOiAzMDAgfSxcbiAgfSxcbiAgbWlkbmlnaHRfZXhwcmVzczoge1xuICAgIGlkOiAnbWlkbmlnaHRfZXhwcmVzcycsXG4gICAgaWNvbjogJ3NoaWZ0X21pZG5pZ2h0X2V4cHJlc3MnLFxuICAgIGR1cmF0aW9uU2VjOiAyNDAsXG4gICAgc3Bhd25JbnRlcnZhbFNlYzogOC4yLFxuICAgIG1heFF1ZXVlOiAzLFxuICAgIGl0ZW1XZWlnaHRzOiB7IHVuaWZvcm06IDAuNDIsIGNsb2FrOiAwLjE4LCBib290czogMC4xNiwgcGx1c2g6IDAuMTIsIHNvY2s6IDAuMTIgfSxcbiAgICBtb25zdGVyUG9vbDogWydjaGFtZWxlb24nLCAnb2dyZScsICd5ZXRpJywgJ2EnXSxcbiAgICBkZWxpY2F0ZUNoYW5jZTogMC4zNSxcbiAgICBydW5hd2F5Q2hhbmNlOiAwLjQyLFxuICAgIGxpbnRTcHJpdGVJbnRlcnZhbFNlYzogMjYsXG4gICAgaGFzU29ydEJhc2tldDogdHJ1ZSxcbiAgICBoYXNCcnVzaFN0YXRpb246IHRydWUsXG4gICAgZ29hbE9yZGVyczogNyxcbiAgICBza3lIZXg6ICcjYzZjZWYwJyxcbiAgICBmbG9vclRpbnRIZXg6ICcjZWRmMGZmJyxcbiAgICB3YWxsVGludEhleDogJyNlNGU4ZmEnLFxuICAgIGFtYmllbnRJbnRlbnNpdHk6IDEuMzgsXG4gICAgc3VuSGV4OiAnI2ZmZWZjOCcsXG4gICAgYWNjZW50TGlnaHRIZXg6ICcjZmZkODgwJyxcbiAgICByYW5rVGFyZ2V0czogeyBTOiA4MjAsIEE6IDU2MCwgQjogMzQwIH0sXG4gIH0sXG4gIGVuZGxlc3M6IHtcbiAgICBpZDogJ2VuZGxlc3MnLFxuICAgIGljb246ICdzaGlmdF9lbmRsZXNzJyxcbiAgICBkdXJhdGlvblNlYzogMCxcbiAgICBzcGF3bkludGVydmFsU2VjOiA5LjAsXG4gICAgbWF4UXVldWU6IDMsXG4gICAgaXRlbVdlaWdodHM6IHtcbiAgICAgIHNoaXJ0OiAwLjEzLFxuICAgICAgc29jazogMC4xMyxcbiAgICAgIHJhaW5jb2F0OiAwLjExLFxuICAgICAgY2xvYWs6IDAuMTMsXG4gICAgICBxdWlsdDogMC4xMCxcbiAgICAgIGJvb3RzOiAwLjExLFxuICAgICAgc2NhcmY6IDAuMTAsXG4gICAgICBwbHVzaDogMC4xMCxcbiAgICAgIHVuaWZvcm06IDAuMDksXG4gICAgfSxcbiAgICBtb25zdGVyUG9vbDogWydhJywgJ2InLCAnYycsICdjaGFtZWxlb24nLCAnb2dyZScsICd5ZXRpJ10sXG4gICAgZGVsaWNhdGVDaGFuY2U6IDAuNDAsXG4gICAgcnVuYXdheUNoYW5jZTogMC4zOCxcbiAgICBsaW50U3ByaXRlSW50ZXJ2YWxTZWM6IDMyLFxuICAgIGhhc1NvcnRCYXNrZXQ6IHRydWUsXG4gICAgaGFzQnJ1c2hTdGF0aW9uOiB0cnVlLFxuICAgIGdvYWxPcmRlcnM6IDEwLFxuICAgIHNreUhleDogJyNmYmU4ZDgnLFxuICAgIGZsb29yVGludEhleDogJyNmZmZmZmYnLFxuICAgIHdhbGxUaW50SGV4OiAnI2ZmZmZmZicsXG4gICAgYW1iaWVudEludGVuc2l0eTogMS41MCxcbiAgICBzdW5IZXg6ICcjZmZmM2UyJyxcbiAgICBhY2NlbnRMaWdodEhleDogJyNmZmRjYjgnLFxuICAgIHJhbmtUYXJnZXRzOiB7IFM6IDEwMDAsIEE6IDY1MCwgQjogMzUwIH0sXG4gIH0sXG59O1xuXG5leHBvcnQgY29uc3QgVVBHUkFERV9QQUlSUzogUmVjb3JkPFNoaWZ0SWQsIFtVcGdyYWRlRGVmLCBVcGdyYWRlRGVmXT4gPSB7XG4gIHJlZ3VsYXI6IFtcbiAgICB7IGlkOiAndHVyYm9fY2FydCcsIGljb246ICd0cm9sbGV5JyB9LFxuICAgIHsgaWQ6ICdidWJibGVfYm9vc3QnLCBpY29uOiAnc29hcCcgfSxcbiAgXSxcbiAgcmFpbnk6IFtcbiAgICB7IGlkOiAndHVyYm9fY2FydCcsIGljb246ICd0cm9sbGV5JyB9LFxuICAgIHsgaWQ6ICdmYXN0X2RyeScsIGljb246ICdkcnllcicgfSxcbiAgXSxcbiAgbWlkbmlnaHQ6IFtcbiAgICB7IGlkOiAnYXV0b19zb3J0JywgaWNvbjogJ3dhc2hlcicgfSxcbiAgICB7IGlkOiAnc29ja19tYWduZXQnLCBpY29uOiAnbWFnbmV0JyB9LFxuICBdLFxuICBkeWVfd29ya3Nob3A6IFtcbiAgICB7IGlkOiAnYnViYmxlX2Jvb3N0JywgaWNvbjogJ3NvYXAnIH0sXG4gICAgeyBpZDogJ2ZsYXNoX2ZvbGQnLCBpY29uOiAnc3RpdGNoJyB9LFxuICBdLFxuICBtdWRyb29tOiBbXG4gICAgeyBpZDogJ3R1cmJvX2NhcnQnLCBpY29uOiAndHJvbGxleScgfSxcbiAgICB7IGlkOiAnZmFzdF9kcnknLCBpY29uOiAnZHJ5ZXInIH0sXG4gIF0sXG4gIGZyb3N0X2Rvam86IFtcbiAgICB7IGlkOiAnYXV0b19zb3J0JywgaWNvbjogJ3dhc2hlcicgfSxcbiAgICB7IGlkOiAnZmFzdF9kcnknLCBpY29uOiAnZHJ5ZXInIH0sXG4gIF0sXG4gIG1pZG5pZ2h0X2V4cHJlc3M6IFtcbiAgICB7IGlkOiAndHVyYm9fY2FydCcsIGljb246ICd0cm9sbGV5JyB9LFxuICAgIHsgaWQ6ICdmbGFzaF9mb2xkJywgaWNvbjogJ3N0aXRjaCcgfSxcbiAgXSxcbiAgZW5kbGVzczogW1xuICAgIHsgaWQ6ICdmbGFzaF9mb2xkJywgaWNvbjogJ3N0aXRjaCcgfSxcbiAgICB7IGlkOiAnYXV0b19zb3J0JywgaWNvbjogJ3dhc2hlcicgfSxcbiAgXSxcbn07XG5cbmV4cG9ydCBmdW5jdGlvbiBzYW5pdGl6ZVNlZWQocmF3OiBzdHJpbmcpOiBzdHJpbmcge1xuICBjb25zdCBjbGVhbiA9IHJhdy50b1VwcGVyQ2FzZSgpLnJlcGxhY2UoL1teQS1aMC05XS9nLCAnJykuc2xpY2UoMCwgOCk7XG4gIHJldHVybiBjbGVhbiB8fCAnV0FTSDI2Jztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZVNlZWRlZFJuZyhzZWVkU3RyOiBzdHJpbmcpOiAoKSA9PiBudW1iZXIge1xuICBsZXQgaCA9IDIxNjYxMzYyNjEgPj4+IDA7XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgc2VlZFN0ci5sZW5ndGg7IGkrKykge1xuICAgIGggXj0gc2VlZFN0ci5jaGFyQ29kZUF0KGkpO1xuICAgIGggPSBNYXRoLmltdWwoaCwgMTY3Nzc2MTkpO1xuICB9XG4gIGxldCBhID0gaCA+Pj4gMDtcbiAgcmV0dXJuICgpID0+IHtcbiAgICBhIHw9IDA7XG4gICAgYSA9IChhICsgMHg2ZDJiNzlmNSkgfCAwO1xuICAgIGxldCB0VmFsID0gTWF0aC5pbXVsKGEgXiAoYSA+Pj4gMTUpLCAxIHwgYSk7XG4gICAgdFZhbCA9ICh0VmFsICsgTWF0aC5pbXVsKHRWYWwgXiAodFZhbCA+Pj4gNyksIDYxIHwgdFZhbCkpIF4gdFZhbDtcbiAgICByZXR1cm4gKCh0VmFsIF4gKHRWYWwgPj4+IDE0KSkgPj4+IDApIC8gNDI5NDk2NzI5NjtcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyB0IH0gZnJvbSAnLi9pMThuJztcbmltcG9ydCB0eXBlIHsgTGFuZywgUmFua0dyYWRlLCBTYXZlRGF0YSwgU2hpZnRJZCB9IGZyb20gJy4vdHlwZXMnO1xuXG5jb25zdCBTQVZFX0tFWSA9ICdtb25zdGVyX3dhc2hfc2F2ZV92MSc7XG5jb25zdCBtZW1TdG9yZSA9IG5ldyBNYXA8c3RyaW5nLCB1bmtub3duPigpO1xuXG5jb25zdCBERUZBVUxUX1NBVkU6IFNhdmVEYXRhID0ge1xuICBzY2hlbWFWZXJzaW9uOiAxLFxuICByZWNvcmRzOiB7fSxcbiAgZW5kbGVzc1VubG9ja2VkOiBmYWxzZSxcbiAgbXV0ZWQ6IGZhbHNlLFxuICBsYXN0U2VlZDogJ1dBU0gyNicsXG4gIGxhbmc6ICd6aC1UVycsXG59O1xuXG5mdW5jdGlvbiByZWFkRmFsbGJhY2soa2V5OiBzdHJpbmcpOiB1bmtub3duIHwgbnVsbCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gd2luZG93LmxvY2FsU3RvcmFnZS5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdykgcmV0dXJuIEpTT04ucGFyc2UocmF3KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gU2FuZGJveGVkIGlmcmFtZSB0aHJvd3MgU2VjdXJpdHlFcnJvcjsgZmFsbCBiYWNrIHRvIGluLW1lbW9yeSBtYXBcbiAgfVxuICByZXR1cm4gbWVtU3RvcmUuaGFzKGtleSkgPyBtZW1TdG9yZS5nZXQoa2V5KSEgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZUZhbGxiYWNrKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICBtZW1TdG9yZS5zZXQoa2V5LCB2YWx1ZSk7XG4gIHRyeSB7XG4gICAgd2luZG93LmxvY2FsU3RvcmFnZS5zZXRJdGVtKGtleSwgSlNPTi5zdHJpbmdpZnkodmFsdWUpKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIFNlY3VyaXR5RXJyb3IgaW4gc2FuZGJveGVkIGlmcmFtZVxuICB9XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU2F2ZURhdGEoKTogUHJvbWlzZTxTYXZlRGF0YT4ge1xuICBsZXQgcmF3OiB1bmtub3duID0gbnVsbDtcbiAgdHJ5IHtcbiAgICBpZiAod2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2UpIHtcbiAgICAgIHJhdyA9IGF3YWl0IFByb21pc2UucmFjZShbXG4gICAgICAgIHdpbmRvdy5waWxsb3dmb3J0LnN0b3JhZ2UuZ2V0KFNBVkVfS0VZLCBudWxsKSxcbiAgICAgICAgbmV3IFByb21pc2U8bnVsbD4oKHJlcykgPT4gc2V0VGltZW91dCgoKSA9PiByZXMobnVsbCksIDYwMCkpLFxuICAgICAgXSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHJhdyA9IHJlYWRGYWxsYmFjayhTQVZFX0tFWSk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICByYXcgPSByZWFkRmFsbGJhY2soU0FWRV9LRVkpO1xuICB9XG5cbiAgaWYgKCFyYXcgfHwgdHlwZW9mIHJhdyAhPT0gJ29iamVjdCcpIHtcbiAgICByZXR1cm4gc3RydWN0dXJlZENsb25lKERFRkFVTFRfU0FWRSk7XG4gIH1cbiAgY29uc3Qgb2JqID0gcmF3IGFzIFBhcnRpYWw8U2F2ZURhdGE+O1xuICBjb25zdCBsYW5nOiBMYW5nID0gb2JqLmxhbmcgPT09ICdlbicgPyAnZW4nIDogJ3poLVRXJztcbiAgcmV0dXJuIHtcbiAgICBzY2hlbWFWZXJzaW9uOiAxLFxuICAgIHJlY29yZHM6IG9iai5yZWNvcmRzICYmIHR5cGVvZiBvYmoucmVjb3JkcyA9PT0gJ29iamVjdCcgPyBvYmoucmVjb3JkcyA6IHt9LFxuICAgIGVuZGxlc3NVbmxvY2tlZDogQm9vbGVhbihvYmouZW5kbGVzc1VubG9ja2VkKSxcbiAgICBtdXRlZDogQm9vbGVhbihvYmoubXV0ZWQpLFxuICAgIGxhc3RTZWVkOiB0eXBlb2Ygb2JqLmxhc3RTZWVkID09PSAnc3RyaW5nJyAmJiBvYmoubGFzdFNlZWQgPyBvYmoubGFzdFNlZWQgOiAnV0FTSDI2JyxcbiAgICBsYW5nLFxuICB9O1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gcGVyc2lzdFNhdmVEYXRhKHNhdmU6IFNhdmVEYXRhKTogUHJvbWlzZTx2b2lkPiB7XG4gIHRyeSB7XG4gICAgaWYgKHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlKSB7XG4gICAgICBhd2FpdCB3aW5kb3cucGlsbG93Zm9ydC5zdG9yYWdlLnNldChTQVZFX0tFWSwgc2F2ZSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHdyaXRlRmFsbGJhY2soU0FWRV9LRVksIHNhdmUpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgd3JpdGVGYWxsYmFjayhTQVZFX0tFWSwgc2F2ZSk7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoZ2V0dGVyOiAoKSA9PiBTYXZlRGF0YSk6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZSgoKSA9PiAoeyBbU0FWRV9LRVldOiBnZXR0ZXIoKSB9KSwgeyBpbnRlcnZhbE1zOiAxMjAwMCB9KTtcbiAgfVxuICByZXR1cm4gKCkgPT4ge307XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjb21wdXRlUmFua0FuZE1lZGFsKFxuICBzY29yZTogbnVtYmVyLFxuICB0YXJnZXRzOiB7IFM6IG51bWJlcjsgQTogbnVtYmVyOyBCOiBudW1iZXIgfSxcbik6IHsgcmFuazogUmFua0dyYWRlOyBtZWRhbDogJ2dvbGQnIHwgJ3NpbHZlcicgfCAnYnJvbnplJyB8ICdub25lJyB9IHtcbiAgaWYgKHNjb3JlID49IHRhcmdldHMuUykgcmV0dXJuIHsgcmFuazogJ1MnLCBtZWRhbDogJ2dvbGQnIH07XG4gIGlmIChzY29yZSA+PSB0YXJnZXRzLkEpIHJldHVybiB7IHJhbms6ICdBJywgbWVkYWw6ICdzaWx2ZXInIH07XG4gIGlmIChzY29yZSA+PSB0YXJnZXRzLkIpIHJldHVybiB7IHJhbms6ICdCJywgbWVkYWw6ICdicm9uemUnIH07XG4gIHJldHVybiB7IHJhbms6ICdDJywgbWVkYWw6ICdub25lJyB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gdXBkYXRlUmVjb3JkKFxuICBzYXZlOiBTYXZlRGF0YSxcbiAgc2hpZnRJZDogU2hpZnRJZCxcbiAgc2NvcmU6IG51bWJlcixcbiAgcmFuazogUmFua0dyYWRlLFxuICBtZWRhbDogJ2dvbGQnIHwgJ3NpbHZlcicgfCAnYnJvbnplJyB8ICdub25lJyxcbik6IFNhdmVEYXRhIHtcbiAgY29uc3QgcHJldiA9IHNhdmUucmVjb3Jkc1tzaGlmdElkXTtcbiAgY29uc3Qgb3JkZXI6IFJlY29yZDxSYW5rR3JhZGUsIG51bWJlcj4gPSB7IFM6IDQsIEE6IDMsIEI6IDIsIEM6IDEgfTtcbiAgY29uc3QgbmV4dFJhbmsgPSAhcHJldiB8fCBvcmRlcltyYW5rXSA+IG9yZGVyW3ByZXYuYmVzdFJhbmtdID8gcmFuayA6IHByZXYuYmVzdFJhbms7XG4gIGNvbnN0IG1lZGFsT3JkZXIgPSB7IGdvbGQ6IDMsIHNpbHZlcjogMiwgYnJvbnplOiAxLCBub25lOiAwIH07XG4gIGNvbnN0IG5leHRNZWRhbCA9XG4gICAgIXByZXYgfHwgbWVkYWxPcmRlclttZWRhbF0gPiBtZWRhbE9yZGVyW3ByZXYubWVkYWxdID8gbWVkYWwgOiBwcmV2Lm1lZGFsO1xuXG4gIHNhdmUucmVjb3Jkc1tzaGlmdElkXSA9IHtcbiAgICBiZXN0U2NvcmU6IE1hdGgubWF4KHByZXY/LmJlc3RTY29yZSA/PyAwLCBzY29yZSksXG4gICAgYmVzdFJhbms6IG5leHRSYW5rLFxuICAgIG1lZGFsOiBuZXh0TWVkYWwsXG4gIH07XG4gIGlmIChzaGlmdElkICE9PSAnZW5kbGVzcycpIHtcbiAgICBzYXZlLmVuZGxlc3NVbmxvY2tlZCA9IHRydWU7XG4gIH1cbiAgcmV0dXJuIHNhdmU7XG59XG5cbmxldCB0b3VjaEFjdGl2ZSA9IGZhbHNlO1xuXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9sc0FjdGl2ZShhY3RpdmU6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdG91Y2hBY3RpdmUgPSBhY3RpdmU7XG4gIGlmICghYWN0aXZlKSB7XG4gICAgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKG51bGwpO1xuICAgIHJldHVybjtcbiAgfVxuICB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoe1xuICAgIGRwYWQ6ICd3YXNkJyxcbiAgICBhOiB7IGxhYmVsOiB0KCd0b3VjaFBpY2snKSwga2V5OiAnRScgfSxcbiAgICBiOiB7IGxhYmVsOiB0KCd0b3VjaEFjdCcpLCBrZXk6ICdGJyB9LFxuICB9KTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlZnJlc2hUb3VjaENvbnRyb2xMYWJlbHMoKTogdm9pZCB7XG4gIGlmICh0b3VjaEFjdGl2ZSkge1xuICAgIHNldFRvdWNoQ29udHJvbHNBY3RpdmUodHJ1ZSk7XG4gIH1cbn1cblxuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkSW5wdXRTdGF0ZSB7XG4gIG1vdmVYOiBudW1iZXI7XG4gIG1vdmVaOiBudW1iZXI7XG4gIHBpY2tQcmVzc2VkOiBib29sZWFuO1xuICBhY3Rpb25QcmVzc2VkOiBib29sZWFuO1xufVxuXG5sZXQgcHJldlBhZEEgPSBmYWxzZTtcbmxldCBwcmV2UGFkQiA9IGZhbHNlO1xuXG5leHBvcnQgZnVuY3Rpb24gcG9sbEhhcmR3YXJlR2FtZXBhZCgpOiBHYW1lcGFkSW5wdXRTdGF0ZSB7XG4gIGNvbnN0IHJlczogR2FtZXBhZElucHV0U3RhdGUgPSB7XG4gICAgbW92ZVg6IDAsXG4gICAgbW92ZVo6IDAsXG4gICAgcGlja1ByZXNzZWQ6IGZhbHNlLFxuICAgIGFjdGlvblByZXNzZWQ6IGZhbHNlLFxuICB9O1xuICB0cnkge1xuICAgIGNvbnN0IHBhZHMgPSBuYXZpZ2F0b3IuZ2V0R2FtZXBhZHMgPyBuYXZpZ2F0b3IuZ2V0R2FtZXBhZHMoKSA6IFtdO1xuICAgIGNvbnN0IHBhZCA9IHBhZHM/LlswXTtcbiAgICBpZiAoIXBhZCkge1xuICAgICAgcHJldlBhZEEgPSBmYWxzZTtcbiAgICAgIHByZXZQYWRCID0gZmFsc2U7XG4gICAgICByZXR1cm4gcmVzO1xuICAgIH1cbiAgICBjb25zdCBheDAgPSBwYWQuYXhlc1swXSA/PyAwO1xuICAgIGNvbnN0IGF4MSA9IHBhZC5heGVzWzFdID8/IDA7XG4gICAgaWYgKE1hdGguYWJzKGF4MCkgPiAwLjIyKSByZXMubW92ZVggPSBheDA7XG4gICAgaWYgKE1hdGguYWJzKGF4MSkgPiAwLjIyKSByZXMubW92ZVogPSBheDE7XG4gICAgaWYgKHBhZC5idXR0b25zWzE0XT8ucHJlc3NlZCkgcmVzLm1vdmVYID0gLTE7XG4gICAgaWYgKHBhZC5idXR0b25zWzE1XT8ucHJlc3NlZCkgcmVzLm1vdmVYID0gMTtcbiAgICBpZiAocGFkLmJ1dHRvbnNbMTJdPy5wcmVzc2VkKSByZXMubW92ZVogPSAtMTtcbiAgICBpZiAocGFkLmJ1dHRvbnNbMTNdPy5wcmVzc2VkKSByZXMubW92ZVogPSAxO1xuXG4gICAgY29uc3QgYURvd24gPSBCb29sZWFuKHBhZC5idXR0b25zWzBdPy5wcmVzc2VkKTtcbiAgICBjb25zdCBiRG93biA9IEJvb2xlYW4ocGFkLmJ1dHRvbnNbMV0/LnByZXNzZWQgfHwgcGFkLmJ1dHRvbnNbMl0/LnByZXNzZWQpO1xuICAgIHJlcy5waWNrUHJlc3NlZCA9IGFEb3duICYmICFwcmV2UGFkQTtcbiAgICByZXMuYWN0aW9uUHJlc3NlZCA9IGJEb3duICYmICFwcmV2UGFkQjtcbiAgICBwcmV2UGFkQSA9IGFEb3duO1xuICAgIHByZXZQYWRCID0gYkRvd247XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBnYW1lcGFkIHBlcm1pc3Npb24gZXJyb3JzXG4gIH1cbiAgcmV0dXJuIHJlcztcbn1cbiIsICJpbXBvcnQgKiBhcyBUSFJFRSBmcm9tICd0aHJlZSc7XG5pbXBvcnQgeyBHTFRGTG9hZGVyIH0gZnJvbSAndGhyZWUvYWRkb25zL2xvYWRlcnMvR0xURkxvYWRlci5qcyc7XG5pbXBvcnQgeyBFZmZlY3RDb21wb3NlciB9IGZyb20gJ3RocmVlL2FkZG9ucy9wb3N0cHJvY2Vzc2luZy9FZmZlY3RDb21wb3Nlci5qcyc7XG5pbXBvcnQgeyBSZW5kZXJQYXNzIH0gZnJvbSAndGhyZWUvYWRkb25zL3Bvc3Rwcm9jZXNzaW5nL1JlbmRlclBhc3MuanMnO1xuaW1wb3J0IHsgT3V0cHV0UGFzcyB9IGZyb20gJ3RocmVlL2FkZG9ucy9wb3N0cHJvY2Vzc2luZy9PdXRwdXRQYXNzLmpzJztcbmltcG9ydCB7IENPTE9SX01FVEEsIFNISUZUUyB9IGZyb20gJy4vY29uZmlnJztcbmltcG9ydCB0eXBlIHtcbiAgQ3VzdG9tZXJPcmRlcixcbiAgTGF1bmRyeUl0ZW0sXG4gIExpbnRTcHJpdGVTdGF0ZSxcbiAgTWFjaGluZVN0YXRlLFxuICBPcmRlckNvbG9yLFxuICBTaGlmdElkLFxuICBTcGlsbFN0YXRlLFxuICBUcm9sbGV5U3RhdGUsXG59IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIENvbGxpZGVyQm94IHtcbiAgbWluWDogbnVtYmVyO1xuICBtYXhYOiBudW1iZXI7XG4gIG1pblo6IG51bWJlcjtcbiAgbWF4WjogbnVtYmVyO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIFBsYWNlZE1hY2hpbmUge1xuICB4OiBudW1iZXI7XG4gIHo6IG51bWJlcjtcbiAgcm90WT86IG51bWJlcjtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBXb3JsZFBvc2l0aW9ucyB7XG4gIGNvdW50ZXJTcG90czogQXJyYXk8eyB4OiBudW1iZXI7IHo6IG51bWJlciB9PjtcbiAgY3VzdG9tZXJTbG90czogQXJyYXk8eyB4OiBudW1iZXI7IHo6IG51bWJlciB9PjtcbiAgd2FzaGVyczogUGxhY2VkTWFjaGluZVtdO1xuICBkcnllcnM6IFBsYWNlZE1hY2hpbmVbXTtcbiAgdGFibGU6IHsgeDogbnVtYmVyOyB6OiBudW1iZXIgfTtcbiAgcmFja3M6IEFycmF5PHsgY29sb3I6IE9yZGVyQ29sb3I7IHg6IG51bWJlcjsgejogbnVtYmVyIH0+O1xuICBzb3J0QmFza2V0OiB7IHg6IG51bWJlcjsgejogbnVtYmVyIH0gfCBudWxsO1xuICBicnVzaFN0YXRpb246IHsgeDogbnVtYmVyOyB6OiBudW1iZXIgfSB8IG51bGw7XG4gIHRyb2xsZXlTdGFydDogeyB4OiBudW1iZXI7IHo6IG51bWJlciB9O1xuICBwbGF5ZXJTdGFydDogeyB4OiBudW1iZXI7IHo6IG51bWJlciB9O1xuICBsaW50U3Bhd25zOiBBcnJheTx7IHg6IG51bWJlcjsgejogbnVtYmVyIH0+O1xufVxuXG5jb25zdCBCQVNFX0NPVU5URVJfU1BPVFMgPSBbXG4gIHsgeDogLTUuMywgejogMi4zNSB9LFxuICB7IHg6IC0zLjYsIHo6IDIuMzUgfSxcbiAgeyB4OiAtMS45LCB6OiAyLjM1IH0sXG5dO1xuXG5jb25zdCBCQVNFX0NVU1RPTUVSX1NMT1RTID0gW1xuICB7IHg6IC01LjMsIHo6IDMuOTUgfSxcbiAgeyB4OiAtMy42LCB6OiAzLjk1IH0sXG4gIHsgeDogLTEuOSwgejogMy45NSB9LFxuXTtcblxuY29uc3QgQkFTRV9SQUNLUzogQXJyYXk8eyBjb2xvcjogT3JkZXJDb2xvcjsgeDogbnVtYmVyOyB6OiBudW1iZXIgfT4gPSBbXG4gIHsgY29sb3I6ICdtaW50JywgeDogMS42LCB6OiAyLjQgfSxcbiAgeyBjb2xvcjogJ3BpbmsnLCB4OiAzLjksIHo6IDIuNCB9LFxuICB7IGNvbG9yOiAneWVsbG93JywgeDogNi4yLCB6OiAyLjQgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBTSElGVF9MQVlPVVRTOiBSZWNvcmQ8U2hpZnRJZCwgV29ybGRQb3NpdGlvbnM+ID0ge1xuICByZWd1bGFyOiB7XG4gICAgd2FzaGVyczogW1xuICAgICAgeyB4OiAtNC42LCB6OiAtMy43IH0sXG4gICAgICB7IHg6IC0yLjAsIHo6IC0zLjcgfSxcbiAgICAgIHsgeDogMC42LCB6OiAtMy43IH0sXG4gICAgXSxcbiAgICBkcnllcnM6IFtcbiAgICAgIHsgeDogMy40LCB6OiAtMy43IH0sXG4gICAgICB7IHg6IDUuOSwgejogLTMuNyB9LFxuICAgIF0sXG4gICAgdGFibGU6IHsgeDogNS40LCB6OiAtMC4zIH0sXG4gICAgY291bnRlclNwb3RzOiBCQVNFX0NPVU5URVJfU1BPVFMsXG4gICAgY3VzdG9tZXJTbG90czogQkFTRV9DVVNUT01FUl9TTE9UUyxcbiAgICByYWNrczogQkFTRV9SQUNLUyxcbiAgICBzb3J0QmFza2V0OiBudWxsLFxuICAgIGJydXNoU3RhdGlvbjogbnVsbCxcbiAgICB0cm9sbGV5U3RhcnQ6IHsgeDogMC4wLCB6OiAtMC40IH0sXG4gICAgcGxheWVyU3RhcnQ6IHsgeDogLTEuNCwgejogMC4zIH0sXG4gICAgbGludFNwYXduczogW3sgeDogMC4yLCB6OiAwLjQgfV0sXG4gIH0sXG4gIHJhaW55OiB7XG4gICAgd2FzaGVyczogW1xuICAgICAgeyB4OiAtNC42LCB6OiAtMy43IH0sXG4gICAgICB7IHg6IC0yLjAsIHo6IC0zLjcgfSxcbiAgICAgIHsgeDogMC42LCB6OiAtMy43IH0sXG4gICAgXSxcbiAgICBkcnllcnM6IFtcbiAgICAgIHsgeDogMy40LCB6OiAtMy43IH0sXG4gICAgICB7IHg6IDUuOSwgejogLTMuNyB9LFxuICAgIF0sXG4gICAgdGFibGU6IHsgeDogNS40LCB6OiAtMC4zIH0sXG4gICAgY291bnRlclNwb3RzOiBCQVNFX0NPVU5URVJfU1BPVFMsXG4gICAgY3VzdG9tZXJTbG90czogQkFTRV9DVVNUT01FUl9TTE9UUyxcbiAgICByYWNrczogQkFTRV9SQUNLUyxcbiAgICBzb3J0QmFza2V0OiBudWxsLFxuICAgIGJydXNoU3RhdGlvbjogbnVsbCxcbiAgICB0cm9sbGV5U3RhcnQ6IHsgeDogMC4wLCB6OiAtMC40IH0sXG4gICAgcGxheWVyU3RhcnQ6IHsgeDogLTEuNCwgejogMC4zIH0sXG4gICAgbGludFNwYXduczogW3sgeDogMC4yLCB6OiAwLjQgfV0sXG4gIH0sXG4gIG1pZG5pZ2h0OiB7XG4gICAgd2FzaGVyczogW1xuICAgICAgeyB4OiAtNC42LCB6OiAtMy43IH0sXG4gICAgICB7IHg6IC0yLjAsIHo6IC0zLjcgfSxcbiAgICAgIHsgeDogMC42LCB6OiAtMy43IH0sXG4gICAgXSxcbiAgICBkcnllcnM6IFtcbiAgICAgIHsgeDogMy40LCB6OiAtMy43IH0sXG4gICAgICB7IHg6IDUuOSwgejogLTMuNyB9LFxuICAgIF0sXG4gICAgdGFibGU6IHsgeDogNS40LCB6OiAtMC4zIH0sXG4gICAgY291bnRlclNwb3RzOiBCQVNFX0NPVU5URVJfU1BPVFMsXG4gICAgY3VzdG9tZXJTbG90czogQkFTRV9DVVNUT01FUl9TTE9UUyxcbiAgICByYWNrczogQkFTRV9SQUNLUyxcbiAgICBzb3J0QmFza2V0OiBudWxsLFxuICAgIGJydXNoU3RhdGlvbjogbnVsbCxcbiAgICB0cm9sbGV5U3RhcnQ6IHsgeDogMC4wLCB6OiAtMC40IH0sXG4gICAgcGxheWVyU3RhcnQ6IHsgeDogLTEuNCwgejogMC4zIH0sXG4gICAgbGludFNwYXduczogW1xuICAgICAgeyB4OiAtMi40LCB6OiAtMS4yIH0sXG4gICAgICB7IHg6IDIuMiwgejogLTAuNiB9LFxuICAgIF0sXG4gIH0sXG4gIGR5ZV93b3Jrc2hvcDoge1xuICAgIHdhc2hlcnM6IFtcbiAgICAgIHsgeDogLTMuMiwgejogLTMuNyB9LFxuICAgICAgeyB4OiAtMC42LCB6OiAtMy43IH0sXG4gICAgICB7IHg6IDIuMCwgejogLTMuNyB9LFxuICAgIF0sXG4gICAgZHJ5ZXJzOiBbXG4gICAgICB7IHg6IDUuNiwgejogLTMuMiwgcm90WTogLU1hdGguUEkgLyAyIH0sXG4gICAgICB7IHg6IDUuNiwgejogLTAuOCwgcm90WTogLU1hdGguUEkgLyAyIH0sXG4gICAgXSxcbiAgICB0YWJsZTogeyB4OiAwLjQsIHo6IC0wLjQgfSxcbiAgICBjb3VudGVyU3BvdHM6IEJBU0VfQ09VTlRFUl9TUE9UUyxcbiAgICBjdXN0b21lclNsb3RzOiBCQVNFX0NVU1RPTUVSX1NMT1RTLFxuICAgIHJhY2tzOiBCQVNFX1JBQ0tTLFxuICAgIHNvcnRCYXNrZXQ6IHsgeDogLTUuNiwgejogLTAuNiB9LFxuICAgIGJydXNoU3RhdGlvbjogbnVsbCxcbiAgICB0cm9sbGV5U3RhcnQ6IHsgeDogLTIuNywgejogLTAuNCB9LFxuICAgIHBsYXllclN0YXJ0OiB7IHg6IC0yLjIsIHo6IDAuOCB9LFxuICAgIGxpbnRTcGF3bnM6IFtcbiAgICAgIHsgeDogLTIuNCwgejogLTEuNyB9LFxuICAgICAgeyB4OiAzLjAsIHo6IC0wLjcgfSxcbiAgICAgIHsgeDogMC40LCB6OiAxLjIgfSxcbiAgICBdLFxuICB9LFxuICBtdWRyb29tOiB7XG4gICAgd2FzaGVyczogW1xuICAgICAgeyB4OiAtNS40LCB6OiAtMy42IH0sXG4gICAgICB7IHg6IC0yLjgsIHo6IC0zLjcgfSxcbiAgICAgIHsgeDogLTAuMiwgejogLTMuNyB9LFxuICAgIF0sXG4gICAgZHJ5ZXJzOiBbXG4gICAgICB7IHg6IDIuOCwgejogLTMuNyB9LFxuICAgICAgeyB4OiA1LjQsIHo6IC0zLjcgfSxcbiAgICBdLFxuICAgIHRhYmxlOiB7IHg6IDUuNCwgejogLTAuMyB9LFxuICAgIGNvdW50ZXJTcG90czogQkFTRV9DT1VOVEVSX1NQT1RTLFxuICAgIGN1c3RvbWVyU2xvdHM6IEJBU0VfQ1VTVE9NRVJfU0xPVFMsXG4gICAgcmFja3M6IEJBU0VfUkFDS1MsXG4gICAgc29ydEJhc2tldDogbnVsbCxcbiAgICBicnVzaFN0YXRpb246IHsgeDogLTUuNiwgejogLTAuNiB9LFxuICAgIHRyb2xsZXlTdGFydDogeyB4OiAxLjIsIHo6IC0wLjUgfSxcbiAgICBwbGF5ZXJTdGFydDogeyB4OiAtMS44LCB6OiAwLjQgfSxcbiAgICBsaW50U3Bhd25zOiBbXG4gICAgICB7IHg6IC0yLjQsIHo6IC0wLjYgfSxcbiAgICAgIHsgeDogMi40LCB6OiAtMC41IH0sXG4gICAgICB7IHg6IC0wLjQsIHo6IDEuMCB9LFxuICAgIF0sXG4gIH0sXG4gIGZyb3N0X2Rvam86IHtcbiAgICB3YXNoZXJzOiBbXG4gICAgICB7IHg6IC01LjYsIHo6IC0zLjIsIHJvdFk6IE1hdGguUEkgLyAyIH0sXG4gICAgICB7IHg6IC01LjYsIHo6IC0wLjcsIHJvdFk6IE1hdGguUEkgLyAyIH0sXG4gICAgICB7IHg6IC0yLjQsIHo6IC0zLjcgfSxcbiAgICBdLFxuICAgIGRyeWVyczogW1xuICAgICAgeyB4OiAyLjQsIHo6IC0zLjcgfSxcbiAgICAgIHsgeDogNS42LCB6OiAtMS40LCByb3RZOiAtTWF0aC5QSSAvIDIgfSxcbiAgICBdLFxuICAgIHRhYmxlOiB7IHg6IDAuMCwgejogLTAuOSB9LFxuICAgIGNvdW50ZXJTcG90czogQkFTRV9DT1VOVEVSX1NQT1RTLFxuICAgIGN1c3RvbWVyU2xvdHM6IEJBU0VfQ1VTVE9NRVJfU0xPVFMsXG4gICAgcmFja3M6IEJBU0VfUkFDS1MsXG4gICAgc29ydEJhc2tldDogbnVsbCxcbiAgICBicnVzaFN0YXRpb246IG51bGwsXG4gICAgdHJvbGxleVN0YXJ0OiB7IHg6IDAuMCwgejogMC44NSB9LFxuICAgIHBsYXllclN0YXJ0OiB7IHg6IC0yLjQsIHo6IDAuNCB9LFxuICAgIGxpbnRTcGF3bnM6IFtcbiAgICAgIHsgeDogLTIuOCwgejogLTAuOSB9LFxuICAgICAgeyB4OiAyLjgsIHo6IC0wLjkgfSxcbiAgICAgIHsgeDogMC4wLCB6OiAtMi42IH0sXG4gICAgXSxcbiAgfSxcbiAgbWlkbmlnaHRfZXhwcmVzczoge1xuICAgIHdhc2hlcnM6IFtcbiAgICAgIHsgeDogLTQuNiwgejogLTMuNyB9LFxuICAgICAgeyB4OiAtMi4wLCB6OiAtMy43IH0sXG4gICAgICB7IHg6IDAuNiwgejogLTMuNyB9LFxuICAgIF0sXG4gICAgZHJ5ZXJzOiBbXG4gICAgICB7IHg6IDMuNCwgejogLTMuNyB9LFxuICAgICAgeyB4OiA1LjksIHo6IC0zLjcgfSxcbiAgICBdLFxuICAgIHRhYmxlOiB7IHg6IDUuNCwgejogLTAuMyB9LFxuICAgIGNvdW50ZXJTcG90czogQkFTRV9DT1VOVEVSX1NQT1RTLFxuICAgIGN1c3RvbWVyU2xvdHM6IEJBU0VfQ1VTVE9NRVJfU0xPVFMsXG4gICAgcmFja3M6IEJBU0VfUkFDS1MsXG4gICAgc29ydEJhc2tldDogeyB4OiAtNS42LCB6OiAtMC44IH0sXG4gICAgYnJ1c2hTdGF0aW9uOiB7IHg6IC0yLjcsIHo6IC0wLjggfSxcbiAgICB0cm9sbGV5U3RhcnQ6IHsgeDogMC44LCB6OiAtMC4zIH0sXG4gICAgcGxheWVyU3RhcnQ6IHsgeDogLTAuNiwgejogMC42IH0sXG4gICAgbGludFNwYXduczogW1xuICAgICAgeyB4OiAtMC40LCB6OiAtMS44IH0sXG4gICAgICB7IHg6IDIuNywgejogLTAuNCB9LFxuICAgICAgeyB4OiAtNC4xLCB6OiAwLjUgfSxcbiAgICBdLFxuICB9LFxuICBlbmRsZXNzOiB7XG4gICAgd2FzaGVyczogW1xuICAgICAgeyB4OiAtNC42LCB6OiAtMy43IH0sXG4gICAgICB7IHg6IC0yLjAsIHo6IC0zLjcgfSxcbiAgICAgIHsgeDogMC42LCB6OiAtMy43IH0sXG4gICAgXSxcbiAgICBkcnllcnM6IFtcbiAgICAgIHsgeDogMy40LCB6OiAtMy43IH0sXG4gICAgICB7IHg6IDUuOSwgejogLTMuNyB9LFxuICAgIF0sXG4gICAgdGFibGU6IHsgeDogNS40LCB6OiAtMC4zIH0sXG4gICAgY291bnRlclNwb3RzOiBCQVNFX0NPVU5URVJfU1BPVFMsXG4gICAgY3VzdG9tZXJTbG90czogQkFTRV9DVVNUT01FUl9TTE9UUyxcbiAgICByYWNrczogQkFTRV9SQUNLUyxcbiAgICBzb3J0QmFza2V0OiB7IHg6IC01LjYsIHo6IC0wLjggfSxcbiAgICBicnVzaFN0YXRpb246IHsgeDogLTIuNywgejogLTAuOCB9LFxuICAgIHRyb2xsZXlTdGFydDogeyB4OiAwLjgsIHo6IC0wLjMgfSxcbiAgICBwbGF5ZXJTdGFydDogeyB4OiAtMC42LCB6OiAwLjYgfSxcbiAgICBsaW50U3Bhd25zOiBbXG4gICAgICB7IHg6IC0wLjQsIHo6IC0xLjggfSxcbiAgICAgIHsgeDogMi43LCB6OiAtMC40IH0sXG4gICAgICB7IHg6IC00LjEsIHo6IDAuNSB9LFxuICAgIF0sXG4gIH0sXG59O1xuXG5leHBvcnQgZnVuY3Rpb24gZ2V0U2hpZnRMYXlvdXQoc2hpZnRJZDogU2hpZnRJZCk6IFdvcmxkUG9zaXRpb25zIHtcbiAgcmV0dXJuIFNISUZUX0xBWU9VVFNbc2hpZnRJZF0gPz8gU0hJRlRfTEFZT1VUUy5yZWd1bGFyO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYnVpbGRMYXlvdXRDb2xsaWRlcnMobGF5b3V0OiBXb3JsZFBvc2l0aW9ucyk6IENvbGxpZGVyQm94W10ge1xuICBjb25zdCBib3hlczogQ29sbGlkZXJCb3hbXSA9IFtdO1xuICBmb3IgKGNvbnN0IHcgb2YgbGF5b3V0Lndhc2hlcnMpIHtcbiAgICBib3hlcy5wdXNoKHsgbWluWDogdy54IC0gMC43MiwgbWF4WDogdy54ICsgMC43MiwgbWluWjogdy56IC0gMC43MiwgbWF4Wjogdy56ICsgMC43MiB9KTtcbiAgfVxuICBmb3IgKGNvbnN0IGQgb2YgbGF5b3V0LmRyeWVycykge1xuICAgIGJveGVzLnB1c2goeyBtaW5YOiBkLnggLSAwLjcyLCBtYXhYOiBkLnggKyAwLjcyLCBtaW5aOiBkLnogLSAwLjcyLCBtYXhaOiBkLnogKyAwLjcyIH0pO1xuICB9XG4gIGJveGVzLnB1c2goe1xuICAgIG1pblg6IGxheW91dC50YWJsZS54IC0gMS4xMixcbiAgICBtYXhYOiBsYXlvdXQudGFibGUueCArIDEuMTIsXG4gICAgbWluWjogbGF5b3V0LnRhYmxlLnogLSAwLjcyLFxuICAgIG1heFo6IGxheW91dC50YWJsZS56ICsgMC43MixcbiAgfSk7XG4gIC8vIERyb3Atb2ZmIGNvdW50ZXJcbiAgYm94ZXMucHVzaCh7IG1pblg6IC02LjM1LCBtYXhYOiAtMC44NSwgbWluWjogMS42NSwgbWF4WjogMy4yNSB9KTtcbiAgLy8gUmV0dXJuIHJhY2tzXG4gIGZvciAoY29uc3QgciBvZiBsYXlvdXQucmFja3MpIHtcbiAgICBib3hlcy5wdXNoKHsgbWluWDogci54IC0gMC43MiwgbWF4WDogci54ICsgMC43MiwgbWluWjogci56IC0gMC42NSwgbWF4Wjogci56ICsgMC43MiB9KTtcbiAgfVxuICBpZiAobGF5b3V0LnNvcnRCYXNrZXQpIHtcbiAgICBib3hlcy5wdXNoKHtcbiAgICAgIG1pblg6IGxheW91dC5zb3J0QmFza2V0LnggLSAwLjcwLFxuICAgICAgbWF4WDogbGF5b3V0LnNvcnRCYXNrZXQueCArIDAuNzAsXG4gICAgICBtaW5aOiBsYXlvdXQuc29ydEJhc2tldC56IC0gMC41MixcbiAgICAgIG1heFo6IGxheW91dC5zb3J0QmFza2V0LnogKyAwLjUyLFxuICAgIH0pO1xuICB9XG4gIGlmIChsYXlvdXQuYnJ1c2hTdGF0aW9uKSB7XG4gICAgYm94ZXMucHVzaCh7XG4gICAgICBtaW5YOiBsYXlvdXQuYnJ1c2hTdGF0aW9uLnggLSAwLjcwLFxuICAgICAgbWF4WDogbGF5b3V0LmJydXNoU3RhdGlvbi54ICsgMC43MCxcbiAgICAgIG1pblo6IGxheW91dC5icnVzaFN0YXRpb24ueiAtIDAuNTIsXG4gICAgICBtYXhaOiBsYXlvdXQuYnJ1c2hTdGF0aW9uLnogKyAwLjUyLFxuICAgIH0pO1xuICB9XG4gIHJldHVybiBib3hlcztcbn1cblxuZXhwb3J0IGNvbnN0IFJPT01fQk9VTkRTID0ge1xuICBtaW5YOiAtNi44LFxuICBtYXhYOiA2LjksXG4gIG1pblo6IC0zLjIsXG4gIG1heFo6IDQuMyxcbn07XG5cbmludGVyZmFjZSBQYXJ0aWNsZSB7XG4gIG1lc2g6IFRIUkVFLk1lc2g7XG4gIHZ4OiBudW1iZXI7XG4gIHZ5OiBudW1iZXI7XG4gIHZ6OiBudW1iZXI7XG4gIGxpZmU6IG51bWJlcjtcbiAgbWF4TGlmZTogbnVtYmVyO1xuICBzY2FsZVN0YXJ0OiBudW1iZXI7XG4gIHNjYWxlRW5kOiBudW1iZXI7XG4gIGdyYXZpdHk6IG51bWJlcjtcbn1cblxuY29uc3QgRkFCUklDX0lURU1fS0VZUyA9IG5ldyBTZXQoW1xuICAnc29jaycsXG4gICdzaGlydCcsXG4gICdjbG9haycsXG4gICdxdWlsdCcsXG4gICdzY2FyZicsXG4gICdwbHVzaCcsXG4gICd1bmlmb3JtJyxcbiAgJ2ZvbGRlZCcsXG5dKTtcblxuZnVuY3Rpb24gYWRkUGx1bU91dGxpbmUocm9vdDogVEhSRUUuT2JqZWN0M0QsIHRoaWNrbmVzcyA9IDEuMDU1KTogdm9pZCB7XG4gIGNvbnN0IG91dGxpbmVNYXQgPSBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoe1xuICAgIGNvbG9yOiAweDNjMWYzYSxcbiAgICBzaWRlOiBUSFJFRS5CYWNrU2lkZSxcbiAgfSk7XG4gIGNvbnN0IHRvT3V0bGluZTogVEhSRUUuTWVzaFtdID0gW107XG4gIHJvb3QudHJhdmVyc2UoKG9iaikgPT4ge1xuICAgIGlmIChvYmogaW5zdGFuY2VvZiBUSFJFRS5NZXNoKSB7XG4gICAgICBjb25zdCBuID0gb2JqLm5hbWUudG9Mb3dlckNhc2UoKTtcbiAgICAgIGlmIChcbiAgICAgICAgbi5pbmNsdWRlcygnZ2xhc3MnKSB8fFxuICAgICAgICBuLmluY2x1ZGVzKCdkcnVtJykgfHxcbiAgICAgICAgbi5pbmNsdWRlcygncHVwaWwnKSB8fFxuICAgICAgICBuLmluY2x1ZGVzKCdvdXRsaW5lJykgfHxcbiAgICAgICAgbi5pbmNsdWRlcygnd2F0ZXInKVxuICAgICAgKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIHRvT3V0bGluZS5wdXNoKG9iaik7XG4gICAgfVxuICB9KTtcbiAgZm9yIChjb25zdCBtIG9mIHRvT3V0bGluZSkge1xuICAgIGNvbnN0IG8gPSBuZXcgVEhSRUUuTWVzaChtLmdlb21ldHJ5LCBvdXRsaW5lTWF0KTtcbiAgICBvLm5hbWUgPSBgJHttLm5hbWV9X291dGxpbmVgO1xuICAgIG8uc2NhbGUuc2V0U2NhbGFyKHRoaWNrbmVzcyk7XG4gICAgby5jYXN0U2hhZG93ID0gZmFsc2U7XG4gICAgby5yZWNlaXZlU2hhZG93ID0gZmFsc2U7XG4gICAgbS5hZGQobyk7XG4gIH1cbn1cblxuZnVuY3Rpb24gbm9ybWFsaXplQW5kR3JvdW5kKFxuICBzY2VuZU9iajogVEhSRUUuT2JqZWN0M0QsXG4gIHRhcmdldEhlaWdodDogbnVtYmVyIHwgdW5kZWZpbmVkLFxuICBmYWJyaWNUZXg/OiBUSFJFRS5UZXh0dXJlLFxuICBmYWJyaWNOb3JtPzogVEhSRUUuVGV4dHVyZSxcbiAgd29vZFRleD86IFRIUkVFLlRleHR1cmUsXG4gIGFwcGx5RmFicmljID0gZmFsc2UsXG4pOiBUSFJFRS5Hcm91cCB7XG4gIGNvbnN0IHdyYXBwZXIgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgd3JhcHBlci5hZGQoc2NlbmVPYmopO1xuICBzY2VuZU9iai50cmF2ZXJzZSgoY2hpbGQpID0+IHtcbiAgICBpZiAoY2hpbGQgaW5zdGFuY2VvZiBUSFJFRS5NZXNoKSB7XG4gICAgICBjaGlsZC5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgICAgIGNoaWxkLnJlY2VpdmVTaGFkb3cgPSB0cnVlO1xuICAgICAgaWYgKGNoaWxkLm1hdGVyaWFsIGluc3RhbmNlb2YgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwpIHtcbiAgICAgICAgY29uc3QgbG93ZXIgPSBjaGlsZC5uYW1lLnRvTG93ZXJDYXNlKCk7XG4gICAgICAgIGNvbnN0IG1hdE5hbWUgPSAoY2hpbGQubWF0ZXJpYWwubmFtZSB8fCAnJykudG9Mb3dlckNhc2UoKTtcbiAgICAgICAgaWYgKGxvd2VyLmluY2x1ZGVzKCdnbGFzcycpKSB7XG4gICAgICAgICAgY2hpbGQubWF0ZXJpYWwgPSBjaGlsZC5tYXRlcmlhbC5jbG9uZSgpO1xuICAgICAgICAgIGNoaWxkLm1hdGVyaWFsLnRyYW5zcGFyZW50ID0gdHJ1ZTtcbiAgICAgICAgICBjaGlsZC5tYXRlcmlhbC5vcGFjaXR5ID0gMC4zNjtcbiAgICAgICAgICBjaGlsZC5tYXRlcmlhbC5yb3VnaG5lc3MgPSAwLjA4O1xuICAgICAgICAgIGNoaWxkLmNhc3RTaGFkb3cgPSBmYWxzZTtcbiAgICAgICAgfSBlbHNlIGlmIChhcHBseUZhYnJpYyAmJiBmYWJyaWNUZXggJiYgZmFicmljTm9ybSAmJiAhbG93ZXIuaW5jbHVkZXMoJ2V5ZScpICYmICFsb3dlci5pbmNsdWRlcygncHVwaWwnKSAmJiAhbG93ZXIuaW5jbHVkZXMoJ2NsYXNwJykgJiYgIWxvd2VyLmluY2x1ZGVzKCdiYWRnZScpICYmICFsb3dlci5pbmNsdWRlcygnYnRuJykgJiYgIWxvd2VyLmluY2x1ZGVzKCdtdWQnKSkge1xuICAgICAgICAgIGNoaWxkLm1hdGVyaWFsID0gY2hpbGQubWF0ZXJpYWwuY2xvbmUoKTtcbiAgICAgICAgICBjaGlsZC5tYXRlcmlhbC5tYXAgPSBmYWJyaWNUZXg7XG4gICAgICAgICAgY2hpbGQubWF0ZXJpYWwubm9ybWFsTWFwID0gZmFicmljTm9ybTtcbiAgICAgICAgICBjaGlsZC5tYXRlcmlhbC5ub3JtYWxTY2FsZSA9IG5ldyBUSFJFRS5WZWN0b3IyKDAuNDUsIDAuNDUpO1xuICAgICAgICAgIGNoaWxkLm1hdGVyaWFsLnJvdWdobmVzcyA9IE1hdGgubWF4KGNoaWxkLm1hdGVyaWFsLnJvdWdobmVzcywgMC42Mik7XG4gICAgICAgIH0gZWxzZSBpZiAod29vZFRleCAmJiAobWF0TmFtZS5pbmNsdWRlcygnd29vZCcpIHx8IG1hdE5hbWUuaW5jbHVkZXMoJ2NvdW50ZXJ0b3AnKSB8fCBsb3dlci5pbmNsdWRlcygnY291bnRlcnRvcCcpIHx8IGxvd2VyLmluY2x1ZGVzKCd0YWJsZXRvcCcpIHx8IGxvd2VyLmluY2x1ZGVzKCdiZW5jaHRvcCcpKSkge1xuICAgICAgICAgIGNoaWxkLm1hdGVyaWFsID0gY2hpbGQubWF0ZXJpYWwuY2xvbmUoKTtcbiAgICAgICAgICBjaGlsZC5tYXRlcmlhbC5tYXAgPSB3b29kVGV4O1xuICAgICAgICAgIGNoaWxkLm1hdGVyaWFsLnJvdWdobmVzcyA9IDAuNDQ7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH0pO1xuXG4gIGNvbnN0IGJveCA9IG5ldyBUSFJFRS5Cb3gzKCkuc2V0RnJvbU9iamVjdChzY2VuZU9iaik7XG4gIGNvbnN0IHNpemUgPSBuZXcgVEhSRUUuVmVjdG9yMygpO1xuICBib3guZ2V0U2l6ZShzaXplKTtcbiAgaWYgKHRhcmdldEhlaWdodCAmJiBzaXplLnkgPiAwLjAwMSkge1xuICAgIGNvbnN0IHMgPSB0YXJnZXRIZWlnaHQgLyBzaXplLnk7XG4gICAgc2NlbmVPYmouc2NhbGUubXVsdGlwbHlTY2FsYXIocyk7XG4gICAgYm94LnNldEZyb21PYmplY3Qoc2NlbmVPYmopO1xuICB9XG4gIGNvbnN0IGNlbnRlciA9IG5ldyBUSFJFRS5WZWN0b3IzKCk7XG4gIGJveC5nZXRDZW50ZXIoY2VudGVyKTtcbiAgc2NlbmVPYmoucG9zaXRpb24ueCAtPSBjZW50ZXIueDtcbiAgc2NlbmVPYmoucG9zaXRpb24ueiAtPSBjZW50ZXIuejtcbiAgc2NlbmVPYmoucG9zaXRpb24ueSAtPSBib3gubWluLnk7XG4gIHJldHVybiB3cmFwcGVyO1xufVxuXG5leHBvcnQgY2xhc3MgRGlvcmFtYVdvcmxkIHtcbiAgcmVhZG9ubHkgc2NlbmUgPSBuZXcgVEhSRUUuU2NlbmUoKTtcbiAgcmVhZG9ubHkgY2FtZXJhOiBUSFJFRS5QZXJzcGVjdGl2ZUNhbWVyYTtcbiAgcmVhZG9ubHkgcmVuZGVyZXI6IFRIUkVFLldlYkdMUmVuZGVyZXI7XG4gIHJlYWRvbmx5IGNvbXBvc2VyOiBFZmZlY3RDb21wb3NlcjtcblxuICBwcml2YXRlIGhlbWlMaWdodCE6IFRIUkVFLkhlbWlzcGhlcmVMaWdodDtcbiAgcHJpdmF0ZSBkaXJMaWdodCE6IFRIUkVFLkRpcmVjdGlvbmFsTGlnaHQ7XG4gIHByaXZhdGUgYWNjZW50TGlnaHQhOiBUSFJFRS5Qb2ludExpZ2h0O1xuICBwcml2YXRlIHdpbmRvd0dsb3dNYXQhOiBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbDtcbiAgcHJpdmF0ZSBmbG9vck1hdCE6IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsO1xuICBwcml2YXRlIHdhbGxNYXQhOiBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbDtcblxuICBwcml2YXRlIGZhYnJpY1RleCE6IFRIUkVFLlRleHR1cmU7XG4gIHByaXZhdGUgZmFicmljTm9ybSE6IFRIUkVFLlRleHR1cmU7XG4gIHByaXZhdGUgd29vZFRleCE6IFRIUkVFLlRleHR1cmU7XG5cbiAgcHJpdmF0ZSB0ZW1wbGF0ZXMgPSBuZXcgTWFwPHN0cmluZywgVEhSRUUuR3JvdXA+KCk7XG4gIHByaXZhdGUgbGF5b3V0R3JvdXAgPSBuZXcgVEhSRUUuR3JvdXAoKTtcblxuICAvLyBTY2VuZSBub2Rlc1xuICBwcml2YXRlIGhlbHBlclJvb3QgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgcHJpdmF0ZSBoZWxwZXJNb2RlbDogVEhSRUUuR3JvdXAgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSB0YXJnZXRSaW5nITogVEhSRUUuTWVzaDtcbiAgcHJpdmF0ZSBtYXRjaGVkWm9uZVJpbmchOiBUSFJFRS5NZXNoO1xuICBwcml2YXRlIHR1dG9yaWFsQXJyb3chOiBUSFJFRS5Hcm91cDtcblxuICBwcml2YXRlIHRyb2xsZXlHcm91cCA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICBwcml2YXRlIHRyb2xsZXlTbG90QW5jaG9yczogVEhSRUUuR3JvdXBbXSA9IFtdO1xuXG4gIHByaXZhdGUgbWFjaGluZVZpc3VhbHM6IEFycmF5PHtcbiAgICBncm91cDogVEhSRUUuR3JvdXA7XG4gICAgYmFzZVg6IG51bWJlcjtcbiAgICBiYXNlWjogbnVtYmVyO1xuICAgIGRydW06IFRIUkVFLk9iamVjdDNEIHwgbnVsbDtcbiAgICBiZWFjb246IFRIUkVFLk1lc2g7XG4gICAgcmluZzogVEhSRUUuTWVzaDtcbiAgICBmb2FtUmluZzogVEhSRUUuTWVzaDtcbiAgfT4gPSBbXTtcblxuICBwcml2YXRlIHJhY2tWaXN1YWxzOiBBcnJheTx7IGNvbG9yOiBPcmRlckNvbG9yOyBncm91cDogVEhSRUUuR3JvdXA7IHJpbmc6IFRIUkVFLk1lc2ggfT4gPSBbXTtcbiAgcHJpdmF0ZSB0YWJsZVJpbmc6IFRIUkVFLk1lc2ggfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBzb3J0UmluZzogVEhSRUUuTWVzaCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGJydXNoUmluZzogVEhSRUUuTWVzaCB8IG51bGwgPSBudWxsO1xuXG4gIHByaXZhdGUgaXRlbU1lc2hlcyA9IG5ldyBNYXA8bnVtYmVyLCBUSFJFRS5Hcm91cD4oKTtcbiAgcHJpdmF0ZSBjdXN0b21lck1lc2hlcyA9IG5ldyBNYXA8bnVtYmVyLCBUSFJFRS5Hcm91cD4oKTtcbiAgcHJpdmF0ZSBzcGlsbE1lc2hlcyA9IG5ldyBNYXA8bnVtYmVyLCBUSFJFRS5Hcm91cD4oKTtcbiAgcHJpdmF0ZSBsaW50TWVzaGVzID0gbmV3IE1hcDxudW1iZXIsIFRIUkVFLkdyb3VwPigpO1xuICBwcml2YXRlIHBhcnRpY2xlczogUGFydGljbGVbXSA9IFtdO1xuICBwcml2YXRlIHdlYXRoZXJEcm9wczogVEhSRUUuTWVzaFtdID0gW107XG4gIHByaXZhdGUgYWN0aXZlU2hpZnQ6IFNoaWZ0SWQgPSAncmVndWxhcic7XG4gIHByaXZhdGUgYWN0aXZlTGF5b3V0OiBXb3JsZFBvc2l0aW9ucyA9IFNISUZUX0xBWU9VVFMucmVndWxhcjtcblxuICBwcml2YXRlIHNoYXJlZFBhcnRpY2xlR2VvID0gbmV3IFRIUkVFLkljb3NhaGVkcm9uR2VvbWV0cnkoMC4wOSwgMSk7XG5cbiAgY29uc3RydWN0b3IocHJpdmF0ZSBjYW52YXM6IEhUTUxDYW52YXNFbGVtZW50KSB7XG4gICAgY29uc3QgdyA9IGNhbnZhcy5jbGllbnRXaWR0aCB8fCB3aW5kb3cuaW5uZXJXaWR0aCB8fCAxMjgwO1xuICAgIGNvbnN0IGggPSBjYW52YXMuY2xpZW50SGVpZ2h0IHx8IHdpbmRvdy5pbm5lckhlaWdodCB8fCA3MjA7XG5cbiAgICB0aGlzLnJlbmRlcmVyID0gbmV3IFRIUkVFLldlYkdMUmVuZGVyZXIoeyBjYW52YXMsIGFudGlhbGlhczogdHJ1ZSwgcG93ZXJQcmVmZXJlbmNlOiAnaGlnaC1wZXJmb3JtYW5jZScgfSk7XG4gICAgdGhpcy5yZW5kZXJlci5zZXRQaXhlbFJhdGlvKE1hdGgubWluKHdpbmRvdy5kZXZpY2VQaXhlbFJhdGlvIHx8IDEsIDIpKTtcbiAgICB0aGlzLnJlbmRlcmVyLnNldFNpemUodywgaCwgZmFsc2UpO1xuICAgIHRoaXMucmVuZGVyZXIub3V0cHV0Q29sb3JTcGFjZSA9IFRIUkVFLlNSR0JDb2xvclNwYWNlO1xuICAgIHRoaXMucmVuZGVyZXIudG9uZU1hcHBpbmcgPSBUSFJFRS5BQ0VTRmlsbWljVG9uZU1hcHBpbmc7XG4gICAgdGhpcy5yZW5kZXJlci50b25lTWFwcGluZ0V4cG9zdXJlID0gMS4wNTtcbiAgICB0aGlzLnJlbmRlcmVyLnNoYWRvd01hcC5lbmFibGVkID0gdHJ1ZTtcbiAgICB0aGlzLnJlbmRlcmVyLnNoYWRvd01hcC50eXBlID0gVEhSRUUuUENGU2hhZG93TWFwO1xuXG4gICAgdGhpcy5jYW1lcmEgPSBuZXcgVEhSRUUuUGVyc3BlY3RpdmVDYW1lcmEoMzYsIHcgLyBoLCAwLjUsIDkwKTtcbiAgICB0aGlzLmNhbWVyYS5wb3NpdGlvbi5zZXQoMCwgMTIuOCwgMTIuNik7XG4gICAgdGhpcy5jYW1lcmEubG9va0F0KDAsIDAuMywgLTAuMik7XG5cbiAgICB0aGlzLmNvbXBvc2VyID0gbmV3IEVmZmVjdENvbXBvc2VyKHRoaXMucmVuZGVyZXIpO1xuICAgIHRoaXMuY29tcG9zZXIuYWRkUGFzcyhuZXcgUmVuZGVyUGFzcyh0aGlzLnNjZW5lLCB0aGlzLmNhbWVyYSkpO1xuICAgIHRoaXMuY29tcG9zZXIuYWRkUGFzcyhuZXcgT3V0cHV0UGFzcygpKTtcblxuICAgIHRoaXMuc2NlbmUuYWRkKHRoaXMubGF5b3V0R3JvdXApO1xuICAgIHRoaXMuc2V0dXBMaWdodGluZygpO1xuICAgIHRoaXMuYnVpbGRSb29tU2hlbGwoKTtcbiAgICB0aGlzLnNldHVwTWFya2VycygpO1xuXG4gICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzZXR1cExpZ2h0aW5nKCk6IHZvaWQge1xuICAgIHRoaXMuc2NlbmUuYmFja2dyb3VuZCA9IG5ldyBUSFJFRS5Db2xvcignI2ZmZjNkYScpO1xuICAgIHRoaXMuc2NlbmUuZm9nID0gbmV3IFRIUkVFLkZvZygnI2ZmZjNkYScsIDI2LCA1Mik7XG5cbiAgICB0aGlzLmhlbWlMaWdodCA9IG5ldyBUSFJFRS5IZW1pc3BoZXJlTGlnaHQoMHhmZmY5ZWUsIDB4ZDRiNmM4LCAxLjU1KTtcbiAgICB0aGlzLnNjZW5lLmFkZCh0aGlzLmhlbWlMaWdodCk7XG5cbiAgICB0aGlzLmRpckxpZ2h0ID0gbmV3IFRIUkVFLkRpcmVjdGlvbmFsTGlnaHQoMHhmZmY2ZGUsIDIuMzUpO1xuICAgIHRoaXMuZGlyTGlnaHQucG9zaXRpb24uc2V0KDgsIDE1LCA5KTtcbiAgICB0aGlzLmRpckxpZ2h0LmNhc3RTaGFkb3cgPSB0cnVlO1xuICAgIHRoaXMuZGlyTGlnaHQuc2hhZG93Lm1hcFNpemUuc2V0KDEwMjQsIDEwMjQpO1xuICAgIHRoaXMuZGlyTGlnaHQuc2hhZG93LmNhbWVyYS5uZWFyID0gMjtcbiAgICB0aGlzLmRpckxpZ2h0LnNoYWRvdy5jYW1lcmEuZmFyID0gMzg7XG4gICAgdGhpcy5kaXJMaWdodC5zaGFkb3cuY2FtZXJhLmxlZnQgPSAtMTI7XG4gICAgdGhpcy5kaXJMaWdodC5zaGFkb3cuY2FtZXJhLnJpZ2h0ID0gMTI7XG4gICAgdGhpcy5kaXJMaWdodC5zaGFkb3cuY2FtZXJhLnRvcCA9IDEyO1xuICAgIHRoaXMuZGlyTGlnaHQuc2hhZG93LmNhbWVyYS5ib3R0b20gPSAtMTI7XG4gICAgdGhpcy5kaXJMaWdodC5zaGFkb3cuYmlhcyA9IC0wLjAwMDg7XG4gICAgdGhpcy5zY2VuZS5hZGQodGhpcy5kaXJMaWdodCk7XG5cbiAgICB0aGlzLmFjY2VudExpZ2h0ID0gbmV3IFRIUkVFLlBvaW50TGlnaHQoMHhmZmU1YjgsIDE0LCAxOCwgMik7XG4gICAgdGhpcy5hY2NlbnRMaWdodC5wb3NpdGlvbi5zZXQoMCwgNC4yLCAtMS4yKTtcbiAgICB0aGlzLnNjZW5lLmFkZCh0aGlzLmFjY2VudExpZ2h0KTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRSb29tU2hlbGwoKTogdm9pZCB7XG4gICAgY29uc3QgdGV4TG9hZGVyID0gbmV3IFRIUkVFLlRleHR1cmVMb2FkZXIoKTtcbiAgICBjb25zdCBmbG9vclRleCA9IHRleExvYWRlci5sb2FkKCdhc3NldHMvdGV4dHVyZXMvZmxvb3JfdGlsZS5wbmcnKTtcbiAgICBmbG9vclRleC5jb2xvclNwYWNlID0gVEhSRUUuU1JHQkNvbG9yU3BhY2U7XG4gICAgZmxvb3JUZXgud3JhcFMgPSBUSFJFRS5SZXBlYXRXcmFwcGluZztcbiAgICBmbG9vclRleC53cmFwVCA9IFRIUkVFLlJlcGVhdFdyYXBwaW5nO1xuICAgIGZsb29yVGV4LnJlcGVhdC5zZXQoNywgNS41KTtcblxuICAgIGNvbnN0IGZsb29yTm9ybSA9IHRleExvYWRlci5sb2FkKCdhc3NldHMvdGV4dHVyZXMvZmxvb3JfdGlsZV9ub3JtYWwucG5nJyk7XG4gICAgZmxvb3JOb3JtLndyYXBTID0gVEhSRUUuUmVwZWF0V3JhcHBpbmc7XG4gICAgZmxvb3JOb3JtLndyYXBUID0gVEhSRUUuUmVwZWF0V3JhcHBpbmc7XG4gICAgZmxvb3JOb3JtLnJlcGVhdC5zZXQoNywgNS41KTtcblxuICAgIGNvbnN0IHdhbGxUZXggPSB0ZXhMb2FkZXIubG9hZCgnYXNzZXRzL3RleHR1cmVzL3dhbGxfY2xheS5wbmcnKTtcbiAgICB3YWxsVGV4LmNvbG9yU3BhY2UgPSBUSFJFRS5TUkdCQ29sb3JTcGFjZTtcbiAgICB3YWxsVGV4LndyYXBTID0gVEhSRUUuUmVwZWF0V3JhcHBpbmc7XG4gICAgd2FsbFRleC53cmFwVCA9IFRIUkVFLkNsYW1wVG9FZGdlV3JhcHBpbmc7XG4gICAgd2FsbFRleC5yZXBlYXQuc2V0KDQsIDEpO1xuXG4gICAgY29uc3QgcnVnVGV4ID0gdGV4TG9hZGVyLmxvYWQoJ2Fzc2V0cy90ZXh0dXJlcy9ydWdfc3RyaXBlLnBuZycpO1xuICAgIHJ1Z1RleC5jb2xvclNwYWNlID0gVEhSRUUuU1JHQkNvbG9yU3BhY2U7XG5cbiAgICB0aGlzLmZhYnJpY1RleCA9IHRleExvYWRlci5sb2FkKCdhc3NldHMvdGV4dHVyZXMvZmFicmljX3dlYXZlLnBuZycpO1xuICAgIHRoaXMuZmFicmljVGV4LmNvbG9yU3BhY2UgPSBUSFJFRS5TUkdCQ29sb3JTcGFjZTtcbiAgICB0aGlzLmZhYnJpY1RleC53cmFwUyA9IFRIUkVFLlJlcGVhdFdyYXBwaW5nO1xuICAgIHRoaXMuZmFicmljVGV4LndyYXBUID0gVEhSRUUuUmVwZWF0V3JhcHBpbmc7XG4gICAgdGhpcy5mYWJyaWNUZXgucmVwZWF0LnNldCgyLjUsIDIuNSk7XG5cbiAgICB0aGlzLmZhYnJpY05vcm0gPSB0ZXhMb2FkZXIubG9hZCgnYXNzZXRzL3RleHR1cmVzL2ZhYnJpY19ub3JtYWwucG5nJyk7XG4gICAgdGhpcy5mYWJyaWNOb3JtLndyYXBTID0gVEhSRUUuUmVwZWF0V3JhcHBpbmc7XG4gICAgdGhpcy5mYWJyaWNOb3JtLndyYXBUID0gVEhSRUUuUmVwZWF0V3JhcHBpbmc7XG4gICAgdGhpcy5mYWJyaWNOb3JtLnJlcGVhdC5zZXQoMi41LCAyLjUpO1xuXG4gICAgdGhpcy53b29kVGV4ID0gdGV4TG9hZGVyLmxvYWQoJ2Fzc2V0cy90ZXh0dXJlcy9jb3VudGVyX3dvb2QucG5nJyk7XG4gICAgdGhpcy53b29kVGV4LmNvbG9yU3BhY2UgPSBUSFJFRS5TUkdCQ29sb3JTcGFjZTtcbiAgICB0aGlzLndvb2RUZXgud3JhcFMgPSBUSFJFRS5SZXBlYXRXcmFwcGluZztcbiAgICB0aGlzLndvb2RUZXgud3JhcFQgPSBUSFJFRS5SZXBlYXRXcmFwcGluZztcbiAgICB0aGlzLndvb2RUZXgucmVwZWF0LnNldCgyLCAxKTtcblxuICAgIGNvbnN0IGZsb29yR2VvID0gbmV3IFRIUkVFLkJveEdlb21ldHJ5KDE2LjYsIDAuNSwgMTEuNCk7XG4gICAgdGhpcy5mbG9vck1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICBtYXA6IGZsb29yVGV4LFxuICAgICAgbm9ybWFsTWFwOiBmbG9vck5vcm0sXG4gICAgICBub3JtYWxTY2FsZTogbmV3IFRIUkVFLlZlY3RvcjIoMC41NSwgMC41NSksXG4gICAgICByb3VnaG5lc3M6IDAuNTgsXG4gICAgfSk7XG4gICAgY29uc3Qgc2xhYk1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IGNvbG9yOiAweGYwYzliOCwgcm91Z2huZXNzOiAwLjcgfSk7XG4gICAgY29uc3QgZmxvb3IgPSBuZXcgVEhSRUUuTWVzaChmbG9vckdlbywgW3NsYWJNYXQsIHNsYWJNYXQsIHRoaXMuZmxvb3JNYXQsIHNsYWJNYXQsIHNsYWJNYXQsIHNsYWJNYXRdKTtcbiAgICBmbG9vci5wb3NpdGlvbi5zZXQoMCwgLTAuMjUsIDAuMik7XG4gICAgZmxvb3IucmVjZWl2ZVNoYWRvdyA9IHRydWU7XG4gICAgdGhpcy5zY2VuZS5hZGQoZmxvb3IpO1xuXG4gICAgY29uc3QgcG9yY2ggPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgIG5ldyBUSFJFRS5Cb3hHZW9tZXRyeSg2LjgsIDAuMDQsIDEuOCksXG4gICAgICBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBjb2xvcjogMHhmZmUwYzIsIHJvdWdobmVzczogMC43MiB9KSxcbiAgICApO1xuICAgIHBvcmNoLnBvc2l0aW9uLnNldCgtMy42LCAwLjAyLCA0LjE1KTtcbiAgICBwb3JjaC5yZWNlaXZlU2hhZG93ID0gdHJ1ZTtcbiAgICB0aGlzLnNjZW5lLmFkZChwb3JjaCk7XG5cbiAgICBjb25zdCBydWcgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgIG5ldyBUSFJFRS5QbGFuZUdlb21ldHJ5KDUuMiwgMy4wKSxcbiAgICAgIG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IG1hcDogcnVnVGV4LCByb3VnaG5lc3M6IDAuODUgfSksXG4gICAgKTtcbiAgICBydWcucm90YXRpb24ueCA9IC1NYXRoLlBJIC8gMjtcbiAgICBydWcucG9zaXRpb24uc2V0KDAuMiwgMC4wMTUsIDAuMjUpO1xuICAgIHJ1Zy5yZWNlaXZlU2hhZG93ID0gdHJ1ZTtcbiAgICB0aGlzLnNjZW5lLmFkZChydWcpO1xuXG4gICAgdGhpcy53YWxsTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgbWFwOiB3YWxsVGV4LCByb3VnaG5lc3M6IDAuNzIgfSk7XG4gICAgY29uc3QgYmFja1dhbGwgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuQm94R2VvbWV0cnkoMTYuNiwgNC40LCAwLjQpLCB0aGlzLndhbGxNYXQpO1xuICAgIGJhY2tXYWxsLnBvc2l0aW9uLnNldCgwLCAyLjIsIC01LjIpO1xuICAgIGJhY2tXYWxsLnJlY2VpdmVTaGFkb3cgPSB0cnVlO1xuICAgIHRoaXMuc2NlbmUuYWRkKGJhY2tXYWxsKTtcblxuICAgIGNvbnN0IGxlZnRXYWxsID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkJveEdlb21ldHJ5KDAuNCwgNC40LCAxMS40KSwgdGhpcy53YWxsTWF0KTtcbiAgICBsZWZ0V2FsbC5wb3NpdGlvbi5zZXQoLTguMSwgMi4yLCAwLjIpO1xuICAgIGxlZnRXYWxsLnJlY2VpdmVTaGFkb3cgPSB0cnVlO1xuICAgIHRoaXMuc2NlbmUuYWRkKGxlZnRXYWxsKTtcblxuICAgIGNvbnN0IHdpbkZyYW1lID0gbmV3IFRIUkVFLk1lc2goXG4gICAgICBuZXcgVEhSRUUuQm94R2VvbWV0cnkoMi42LCAxLjgsIDAuMjQpLFxuICAgICAgbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgY29sb3I6IDB4M2MxZjNhLCByb3VnaG5lc3M6IDAuNDUgfSksXG4gICAgKTtcbiAgICB3aW5GcmFtZS5wb3NpdGlvbi5zZXQoMi4wLCAyLjc1LCAtNC45Nik7XG4gICAgdGhpcy5zY2VuZS5hZGQod2luRnJhbWUpO1xuXG4gICAgdGhpcy53aW5kb3dHbG93TWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgIGNvbG9yOiAweGM4ZjZmZixcbiAgICAgIGVtaXNzaXZlOiAweDljZThmZixcbiAgICAgIGVtaXNzaXZlSW50ZW5zaXR5OiAwLjU1LFxuICAgICAgcm91Z2huZXNzOiAwLjIsXG4gICAgfSk7XG4gICAgY29uc3Qgd2luUGFuZSA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5Cb3hHZW9tZXRyeSgyLjI2LCAxLjQ2LCAwLjI4KSwgdGhpcy53aW5kb3dHbG93TWF0KTtcbiAgICB3aW5QYW5lLnBvc2l0aW9uLnNldCgyLjAsIDIuNzUsIC00Ljk0KTtcbiAgICB0aGlzLnNjZW5lLmFkZCh3aW5QYW5lKTtcblxuICAgIGNvbnN0IG11bGxpb25WID0gbmV3IFRIUkVFLk1lc2goXG4gICAgICBuZXcgVEhSRUUuQm94R2VvbWV0cnkoMC4xLCAxLjQ4LCAwLjMyKSxcbiAgICAgIG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IGNvbG9yOiAweGZmZjhlYiwgcm91Z2huZXNzOiAwLjQ1IH0pLFxuICAgICk7XG4gICAgbXVsbGlvblYucG9zaXRpb24uc2V0KDIuMCwgMi43NSwgLTQuOTIpO1xuICAgIGNvbnN0IG11bGxpb25IID0gbmV3IFRIUkVFLk1lc2goXG4gICAgICBuZXcgVEhSRUUuQm94R2VvbWV0cnkoMi4yOCwgMC4xLCAwLjMyKSxcbiAgICAgIG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IGNvbG9yOiAweGZmZjhlYiwgcm91Z2huZXNzOiAwLjQ1IH0pLFxuICAgICk7XG4gICAgbXVsbGlvbkgucG9zaXRpb24uc2V0KDIuMCwgMi43NSwgLTQuOTIpO1xuICAgIHRoaXMuc2NlbmUuYWRkKG11bGxpb25WLCBtdWxsaW9uSCk7XG5cbiAgICBjb25zdCBmbGFnQ29scyA9IFsweGZmOWViYiwgMHg4YWU2Y2IsIDB4ZmZlMDgyLCAweGZmOWViYiwgMHg4YWU2Y2IsIDB4ZmZlMDgyXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDEwOyBpKyspIHtcbiAgICAgIGNvbnN0IGZ4ID0gLTYuMiArIGkgKiAxLjM4O1xuICAgICAgY29uc3QgZnkgPSA0LjA1IC0gTWF0aC5zaW4oKGkgLyA5KSAqIE1hdGguUEkpICogMC4zMjtcbiAgICAgIGNvbnN0IGZsYWcgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgICAgbmV3IFRIUkVFLkNvbmVHZW9tZXRyeSgwLjI0LCAwLjQyLCA0KSxcbiAgICAgICAgbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgY29sb3I6IGZsYWdDb2xzW2kgJSBmbGFnQ29scy5sZW5ndGhdLCByb3VnaG5lc3M6IDAuNSB9KSxcbiAgICAgICk7XG4gICAgICBmbGFnLnJvdGF0aW9uLnogPSBNYXRoLlBJO1xuICAgICAgZmxhZy5yb3RhdGlvbi55ID0gTWF0aC5QSSAvIDQ7XG4gICAgICBmbGFnLnBvc2l0aW9uLnNldChmeCwgZnksIC00Ljg1KTtcbiAgICAgIHRoaXMuc2NlbmUuYWRkKGZsYWcpO1xuICAgIH1cblxuICAgIGNvbnN0IGRyb3BHZW8gPSBuZXcgVEhSRUUuSWNvc2FoZWRyb25HZW9tZXRyeSgwLjA2LCAwKTtcbiAgICBjb25zdCBkcm9wTWF0ID0gbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHsgY29sb3I6IDB4YThlOGZmLCB0cmFuc3BhcmVudDogdHJ1ZSwgb3BhY2l0eTogMC43MiB9KTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDI4OyBpKyspIHtcbiAgICAgIGNvbnN0IGQgPSBuZXcgVEhSRUUuTWVzaChkcm9wR2VvLCBkcm9wTWF0KTtcbiAgICAgIGQudmlzaWJsZSA9IGZhbHNlO1xuICAgICAgZC5wb3NpdGlvbi5zZXQoKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMTQsIDEgKyBNYXRoLnJhbmRvbSgpICogNSwgLTQuNiArIE1hdGgucmFuZG9tKCkgKiA5KTtcbiAgICAgIHRoaXMuc2NlbmUuYWRkKGQpO1xuICAgICAgdGhpcy53ZWF0aGVyRHJvcHMucHVzaChkKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNldHVwTWFya2VycygpOiB2b2lkIHtcbiAgICB0aGlzLnRhcmdldFJpbmcgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgIG5ldyBUSFJFRS5SaW5nR2VvbWV0cnkoMC42OCwgMC44OCwgMzIpLFxuICAgICAgbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHsgY29sb3I6IDB4ZmY2YjlkLCBzaWRlOiBUSFJFRS5Eb3VibGVTaWRlLCB0cmFuc3BhcmVudDogdHJ1ZSwgb3BhY2l0eTogMC44OCB9KSxcbiAgICApO1xuICAgIHRoaXMudGFyZ2V0UmluZy5yb3RhdGlvbi54ID0gLU1hdGguUEkgLyAyO1xuICAgIHRoaXMudGFyZ2V0UmluZy5wb3NpdGlvbi55ID0gMC4wNDtcbiAgICB0aGlzLnRhcmdldFJpbmcudmlzaWJsZSA9IGZhbHNlO1xuICAgIHRoaXMuc2NlbmUuYWRkKHRoaXMudGFyZ2V0UmluZyk7XG5cbiAgICAvLyBMYXJnZSBnbG93aW5nIGZvcmdpdmluZyBkcm9wLXpvbmUgaGlnaGxpZ2h0IGZvciB0aGUgbmV4dCBtYXRjaGVkIHN0YXRpb25cbiAgICB0aGlzLm1hdGNoZWRab25lUmluZyA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgbmV3IFRIUkVFLlJpbmdHZW9tZXRyeSgwLjg2LCAxLjE4LCAzNiksXG4gICAgICBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoeyBjb2xvcjogMHgzZGI4OTgsIHNpZGU6IFRIUkVFLkRvdWJsZVNpZGUsIHRyYW5zcGFyZW50OiB0cnVlLCBvcGFjaXR5OiAwLjcyIH0pLFxuICAgICk7XG4gICAgdGhpcy5tYXRjaGVkWm9uZVJpbmcucm90YXRpb24ueCA9IC1NYXRoLlBJIC8gMjtcbiAgICB0aGlzLm1hdGNoZWRab25lUmluZy5wb3NpdGlvbi55ID0gMC4wMzU7XG4gICAgdGhpcy5tYXRjaGVkWm9uZVJpbmcudmlzaWJsZSA9IGZhbHNlO1xuICAgIHRoaXMuc2NlbmUuYWRkKHRoaXMubWF0Y2hlZFpvbmVSaW5nKTtcblxuICAgIHRoaXMudHV0b3JpYWxBcnJvdyA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICAgIGNvbnN0IGNvbmUgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgIG5ldyBUSFJFRS5Db25lR2VvbWV0cnkoMC4yNCwgMC40MiwgMTIpLFxuICAgICAgbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgY29sb3I6IDB4ZmZkMTY2LCBlbWlzc2l2ZTogMHhmZmE2MmIsIGVtaXNzaXZlSW50ZW5zaXR5OiAwLjM1IH0pLFxuICAgICk7XG4gICAgY29uZS5yb3RhdGlvbi54ID0gTWF0aC5QSTtcbiAgICBjb25zdCBzdGVtID0gbmV3IFRIUkVFLk1lc2goXG4gICAgICBuZXcgVEhSRUUuQ3lsaW5kZXJHZW9tZXRyeSgwLjA5LCAwLjA5LCAwLjMyLCAxMCksXG4gICAgICBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBjb2xvcjogMHhmZmQxNjYsIGVtaXNzaXZlOiAweGZmYTYyYiwgZW1pc3NpdmVJbnRlbnNpdHk6IDAuMzUgfSksXG4gICAgKTtcbiAgICBzdGVtLnBvc2l0aW9uLnkgPSAwLjMyO1xuICAgIHRoaXMudHV0b3JpYWxBcnJvdy5hZGQoY29uZSwgc3RlbSk7XG4gICAgYWRkUGx1bU91dGxpbmUodGhpcy50dXRvcmlhbEFycm93LCAxLjA4KTtcbiAgICB0aGlzLnR1dG9yaWFsQXJyb3cudmlzaWJsZSA9IGZhbHNlO1xuICAgIHRoaXMuc2NlbmUuYWRkKHRoaXMudHV0b3JpYWxBcnJvdyk7XG4gIH1cblxuICBhc3luYyBsb2FkQXNzZXRzKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGNvbnN0IGxvYWRlciA9IG5ldyBHTFRGTG9hZGVyKCk7XG4gICAgY29uc3QgcGF0aHM6IEFycmF5PFtzdHJpbmcsIHN0cmluZywgbnVtYmVyXT4gPSBbXG4gICAgICBbJ2hlbHBlcicsICdhc3NldHMvbW9kZWxzL2hlbHBlci5nbGInLCAxLjEyXSxcbiAgICAgIFsnd2FzaGVyJywgJ2Fzc2V0cy9tb2RlbHMvd2FzaGVyLmdsYicsIDEuNTVdLFxuICAgICAgWydkcnllcicsICdhc3NldHMvbW9kZWxzL2RyeWVyLmdsYicsIDEuNTVdLFxuICAgICAgWyd0cm9sbGV5JywgJ2Fzc2V0cy9tb2RlbHMvdHJvbGxleS5nbGInLCAxLjA1XSxcbiAgICAgIFsnY291bnRlcicsICdhc3NldHMvbW9kZWxzL2NvdW50ZXIuZ2xiJywgMS4xNV0sXG4gICAgICBbJ3JhY2snLCAnYXNzZXRzL21vZGVscy9yYWNrLmdsYicsIDEuNDhdLFxuICAgICAgWyd0YWJsZScsICdhc3NldHMvbW9kZWxzL3RhYmxlLmdsYicsIDEuMTVdLFxuICAgICAgWydzb3J0X2Jhc2tldCcsICdhc3NldHMvbW9kZWxzL3NvcnRfYmFza2V0LmdsYicsIDAuOTZdLFxuICAgICAgWydicnVzaF9zdGF0aW9uJywgJ2Fzc2V0cy9tb2RlbHMvYnJ1c2hfc3RhdGlvbi5nbGInLCAxLjAyXSxcbiAgICAgIFsnbW9uc3Rlcl9hJywgJ2Fzc2V0cy9tb2RlbHMvbW9uc3Rlcl9hLmdsYicsIDEuNTVdLFxuICAgICAgWydtb25zdGVyX2InLCAnYXNzZXRzL21vZGVscy9tb25zdGVyX2IuZ2xiJywgMS42NV0sXG4gICAgICBbJ21vbnN0ZXJfYycsICdhc3NldHMvbW9kZWxzL21vbnN0ZXJfYy5nbGInLCAxLjQ1XSxcbiAgICAgIFsnbW9uc3Rlcl9jaGFtZWxlb24nLCAnYXNzZXRzL21vZGVscy9tb25zdGVyX2NoYW1lbGVvbi5nbGInLCAxLjU4XSxcbiAgICAgIFsnbW9uc3Rlcl9vZ3JlJywgJ2Fzc2V0cy9tb2RlbHMvbW9uc3Rlcl9vZ3JlLmdsYicsIDEuNjRdLFxuICAgICAgWydtb25zdGVyX3lldGknLCAnYXNzZXRzL21vZGVscy9tb25zdGVyX3lldGkuZ2xiJywgMS42Nl0sXG4gICAgICBbJ2xpbnRfc3ByaXRlJywgJ2Fzc2V0cy9tb2RlbHMvbGludF9zcHJpdGUuZ2xiJywgMC45Ml0sXG4gICAgICBbJ3NvY2snLCAnYXNzZXRzL21vZGVscy9pdGVtX3NvY2suZ2xiJywgMC42OF0sXG4gICAgICBbJ3JhaW5jb2F0JywgJ2Fzc2V0cy9tb2RlbHMvaXRlbV9yYWluY29hdC5nbGInLCAwLjc2XSxcbiAgICAgIFsnc2hpcnQnLCAnYXNzZXRzL21vZGVscy9pdGVtX3NoaXJ0LmdsYicsIDAuNjhdLFxuICAgICAgWydjbG9haycsICdhc3NldHMvbW9kZWxzL2l0ZW1fY2xvYWsuZ2xiJywgMC44MF0sXG4gICAgICBbJ3F1aWx0JywgJ2Fzc2V0cy9tb2RlbHMvaXRlbV9xdWlsdC5nbGInLCAwLjU2XSxcbiAgICAgIFsnYm9vdHMnLCAnYXNzZXRzL21vZGVscy9pdGVtX2Jvb3RzLmdsYicsIDAuNjRdLFxuICAgICAgWydzY2FyZicsICdhc3NldHMvbW9kZWxzL2l0ZW1fc2NhcmYuZ2xiJywgMC41OF0sXG4gICAgICBbJ3BsdXNoJywgJ2Fzc2V0cy9tb2RlbHMvaXRlbV9wbHVzaC5nbGInLCAwLjcyXSxcbiAgICAgIFsndW5pZm9ybScsICdhc3NldHMvbW9kZWxzL2l0ZW1fdW5pZm9ybS5nbGInLCAwLjcyXSxcbiAgICAgIFsnZm9sZGVkJywgJ2Fzc2V0cy9tb2RlbHMvaXRlbV9mb2xkZWQuZ2xiJywgMC40Ml0sXG4gICAgICBbJ2Jhc2tldCcsICdhc3NldHMvbW9kZWxzL2RlY29yX2Jhc2tldC5nbGInLCAwLjY1XSxcbiAgICAgIFsnZGV0ZXJnZW50JywgJ2Fzc2V0cy9tb2RlbHMvZGVjb3JfZGV0ZXJnZW50LmdsYicsIDAuNTZdLFxuICAgICAgWydwbGFudCcsICdhc3NldHMvbW9kZWxzL2RlY29yX3BsYW50LmdsYicsIDEuMTVdLFxuICAgIF07XG5cbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIHBhdGhzLm1hcChhc3luYyAoW2tleSwgdXJsLCBoZWlnaHRdKSA9PiB7XG4gICAgICAgIGNvbnN0IGdsdGYgPSBhd2FpdCBsb2FkZXIubG9hZEFzeW5jKHVybCk7XG4gICAgICAgIGNvbnN0IG5vcm0gPSBub3JtYWxpemVBbmRHcm91bmQoXG4gICAgICAgICAgZ2x0Zi5zY2VuZSxcbiAgICAgICAgICBoZWlnaHQsXG4gICAgICAgICAgdGhpcy5mYWJyaWNUZXgsXG4gICAgICAgICAgdGhpcy5mYWJyaWNOb3JtLFxuICAgICAgICAgIHRoaXMud29vZFRleCxcbiAgICAgICAgICBGQUJSSUNfSVRFTV9LRVlTLmhhcyhrZXkpLFxuICAgICAgICApO1xuICAgICAgICBjb25zdCBpc1NtYWxsID0gRkFCUklDX0lURU1fS0VZUy5oYXMoa2V5KSB8fCBrZXkgPT09ICdyYWluY29hdCcgfHwga2V5ID09PSAnYm9vdHMnO1xuICAgICAgICBhZGRQbHVtT3V0bGluZShub3JtLCBpc1NtYWxsID8gMS4wNiA6IDEuMDQ1KTtcbiAgICAgICAgdGhpcy50ZW1wbGF0ZXMuc2V0KGtleSwgbm9ybSk7XG4gICAgICB9KSxcbiAgICApO1xuXG4gICAgdGhpcy5wb3B1bGF0ZVBlcnNpc3RlbnRBY3RvcnMoKTtcbiAgICB0aGlzLnJlYnVpbGRTaGlmdExheW91dCgncmVndWxhcicpO1xuICB9XG5cbiAgcHJpdmF0ZSBjbG9uZVRlbXBsYXRlKGtleTogc3RyaW5nKTogVEhSRUUuR3JvdXAge1xuICAgIGNvbnN0IHRwbCA9IHRoaXMudGVtcGxhdGVzLmdldChrZXkpO1xuICAgIGlmICghdHBsKSByZXR1cm4gbmV3IFRIUkVFLkdyb3VwKCk7XG4gICAgcmV0dXJuIHRwbC5jbG9uZSh0cnVlKTtcbiAgfVxuXG4gIHByaXZhdGUgcG9wdWxhdGVQZXJzaXN0ZW50QWN0b3JzKCk6IHZvaWQge1xuICAgIHRoaXMuaGVscGVyTW9kZWwgPSB0aGlzLmNsb25lVGVtcGxhdGUoJ2hlbHBlcicpO1xuICAgIHRoaXMuaGVscGVyUm9vdC5hZGQodGhpcy5oZWxwZXJNb2RlbCk7XG4gICAgdGhpcy5zY2VuZS5hZGQodGhpcy5oZWxwZXJSb290KTtcblxuICAgIGNvbnN0IGNvdW50ZXIgPSB0aGlzLmNsb25lVGVtcGxhdGUoJ2NvdW50ZXInKTtcbiAgICBjb3VudGVyLnBvc2l0aW9uLnNldCgtMy42LCAwLCAyLjQ1KTtcbiAgICB0aGlzLnNjZW5lLmFkZChjb3VudGVyKTtcblxuICAgIGNvbnN0IGRldDEgPSB0aGlzLmNsb25lVGVtcGxhdGUoJ2RldGVyZ2VudCcpO1xuICAgIGRldDEucG9zaXRpb24uc2V0KC02LjA1LCAxLjAzLCAyLjcyKTtcbiAgICB0aGlzLnNjZW5lLmFkZChkZXQxKTtcblxuICAgIGNvbnN0IHBsYW50MSA9IHRoaXMuY2xvbmVUZW1wbGF0ZSgncGxhbnQnKTtcbiAgICBwbGFudDEucG9zaXRpb24uc2V0KC03LjEsIDAsIC00LjEpO1xuICAgIHRoaXMuc2NlbmUuYWRkKHBsYW50MSk7XG5cbiAgICBjb25zdCBwbGFudDIgPSB0aGlzLmNsb25lVGVtcGxhdGUoJ3BsYW50Jyk7XG4gICAgcGxhbnQyLnBvc2l0aW9uLnNldCg3LjEsIDAsIC00LjEpO1xuICAgIHBsYW50Mi5zY2FsZS5zZXRTY2FsYXIoMC45KTtcbiAgICB0aGlzLnNjZW5lLmFkZChwbGFudDIpO1xuXG4gICAgY29uc3QgdHJvbGxleU1vZGVsID0gdGhpcy5jbG9uZVRlbXBsYXRlKCd0cm9sbGV5Jyk7XG4gICAgdGhpcy50cm9sbGV5R3JvdXAuYWRkKHRyb2xsZXlNb2RlbCk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA0OyBpKyspIHtcbiAgICAgIGNvbnN0IGEgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgICAgIGEucG9zaXRpb24uc2V0KFxuICAgICAgICBpICUgMiA9PT0gMCA/IC0wLjE4IDogMC4xOCxcbiAgICAgICAgMC43MiArIE1hdGguZmxvb3IoaSAvIDIpICogMC4xOCxcbiAgICAgICAgaSA8IDIgPyAtMC4xNiA6IDAuMTYsXG4gICAgICApO1xuICAgICAgdGhpcy50cm9sbGV5R3JvdXAuYWRkKGEpO1xuICAgICAgdGhpcy50cm9sbGV5U2xvdEFuY2hvcnMucHVzaChhKTtcbiAgICB9XG4gICAgdGhpcy5zY2VuZS5hZGQodGhpcy50cm9sbGV5R3JvdXApO1xuICB9XG5cbiAgcmVidWlsZFNoaWZ0TGF5b3V0KHNoaWZ0SWQ6IFNoaWZ0SWQpOiB2b2lkIHtcbiAgICB0aGlzLmFjdGl2ZVNoaWZ0ID0gc2hpZnRJZDtcbiAgICBjb25zdCBsYXlvdXQgPSBnZXRTaGlmdExheW91dChzaGlmdElkKTtcbiAgICB0aGlzLmFjdGl2ZUxheW91dCA9IGxheW91dDtcblxuICAgIHdoaWxlICh0aGlzLmxheW91dEdyb3VwLmNoaWxkcmVuLmxlbmd0aCA+IDApIHtcbiAgICAgIHRoaXMubGF5b3V0R3JvdXAucmVtb3ZlKHRoaXMubGF5b3V0R3JvdXAuY2hpbGRyZW5bMF0pO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IGcgb2YgdGhpcy5pdGVtTWVzaGVzLnZhbHVlcygpKSB0aGlzLnNjZW5lLnJlbW92ZShnKTtcbiAgICB0aGlzLml0ZW1NZXNoZXMuY2xlYXIoKTtcbiAgICBmb3IgKGNvbnN0IGcgb2YgdGhpcy5jdXN0b21lck1lc2hlcy52YWx1ZXMoKSkgdGhpcy5zY2VuZS5yZW1vdmUoZyk7XG4gICAgdGhpcy5jdXN0b21lck1lc2hlcy5jbGVhcigpO1xuICAgIGZvciAoY29uc3QgZyBvZiB0aGlzLnNwaWxsTWVzaGVzLnZhbHVlcygpKSB0aGlzLnNjZW5lLnJlbW92ZShnKTtcbiAgICB0aGlzLnNwaWxsTWVzaGVzLmNsZWFyKCk7XG4gICAgZm9yIChjb25zdCBnIG9mIHRoaXMubGludE1lc2hlcy52YWx1ZXMoKSkgdGhpcy5zY2VuZS5yZW1vdmUoZyk7XG4gICAgdGhpcy5saW50TWVzaGVzLmNsZWFyKCk7XG4gICAgdGhpcy5tYWNoaW5lVmlzdWFscyA9IFtdO1xuICAgIHRoaXMucmFja1Zpc3VhbHMgPSBbXTtcbiAgICB0aGlzLnRhYmxlUmluZyA9IG51bGw7XG4gICAgdGhpcy5zb3J0UmluZyA9IG51bGw7XG4gICAgdGhpcy5icnVzaFJpbmcgPSBudWxsO1xuXG4gICAgLy8gRm9sZGluZyB0YWJsZVxuICAgIGNvbnN0IHRhYmxlID0gdGhpcy5jbG9uZVRlbXBsYXRlKCd0YWJsZScpO1xuICAgIHRhYmxlLnBvc2l0aW9uLnNldChsYXlvdXQudGFibGUueCwgMCwgbGF5b3V0LnRhYmxlLnopO1xuICAgIHRoaXMubGF5b3V0R3JvdXAuYWRkKHRhYmxlKTtcblxuICAgIHRoaXMudGFibGVSaW5nID0gbmV3IFRIUkVFLk1lc2goXG4gICAgICBuZXcgVEhSRUUuUmluZ0dlb21ldHJ5KDAuOTUsIDEuMTIsIDMyKSxcbiAgICAgIG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7IGNvbG9yOiAweGZmOWViYiwgc2lkZTogVEhSRUUuRG91YmxlU2lkZSwgdHJhbnNwYXJlbnQ6IHRydWUsIG9wYWNpdHk6IDAuNDUgfSksXG4gICAgKTtcbiAgICB0aGlzLnRhYmxlUmluZy5yb3RhdGlvbi54ID0gLU1hdGguUEkgLyAyO1xuICAgIHRoaXMudGFibGVSaW5nLnBvc2l0aW9uLnNldChsYXlvdXQudGFibGUueCwgMC4wMiwgbGF5b3V0LnRhYmxlLnopO1xuICAgIHRoaXMubGF5b3V0R3JvdXAuYWRkKHRoaXMudGFibGVSaW5nKTtcblxuICAgIGNvbnN0IGRldDIgPSB0aGlzLmNsb25lVGVtcGxhdGUoJ2RldGVyZ2VudCcpO1xuICAgIGRldDIucG9zaXRpb24uc2V0KGxheW91dC50YWJsZS54ICsgMC43MiwgMC45OCwgbGF5b3V0LnRhYmxlLnogKyAwLjM2KTtcbiAgICB0aGlzLmxheW91dEdyb3VwLmFkZChkZXQyKTtcblxuICAgIC8vIFdhc2hlcnMgJiBEcnllcnNcbiAgICBjb25zdCBwbGFjZU1hY2hpbmUgPSAocG9zOiBQbGFjZWRNYWNoaW5lLCBraW5kOiAnd2FzaGVyJyB8ICdkcnllcicpID0+IHtcbiAgICAgIGNvbnN0IG0gPSB0aGlzLmNsb25lVGVtcGxhdGUoa2luZCk7XG4gICAgICBjb25zdCByb3RZID0gcG9zLnJvdFkgPz8gMDtcbiAgICAgIG0ucG9zaXRpb24uc2V0KHBvcy54LCAwLCBwb3Mueik7XG4gICAgICBtLnJvdGF0aW9uLnkgPSByb3RZO1xuICAgICAgdGhpcy5sYXlvdXRHcm91cC5hZGQobSk7XG4gICAgICBjb25zdCBkcnVtID0gbS5nZXRPYmplY3RCeU5hbWUoJ0RydW0nKSA/PyBudWxsO1xuXG4gICAgICBjb25zdCBmd2RYID0gTWF0aC5zaW4ocm90WSk7XG4gICAgICBjb25zdCBmd2RaID0gTWF0aC5jb3Mocm90WSk7XG5cbiAgICAgIGNvbnN0IGJlYWNvbiA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgICBuZXcgVEhSRUUuU3BoZXJlR2VvbWV0cnkoMC4xNCwgMTIsIDEwKSxcbiAgICAgICAgbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgICAgICBjb2xvcjoga2luZCA9PT0gJ3dhc2hlcicgPyAweDdlZTBjMyA6IDB4ZmZlMDgyLFxuICAgICAgICAgIGVtaXNzaXZlOiBraW5kID09PSAnd2FzaGVyJyA/IDB4M2RiODk4IDogMHhmMGI0MjksXG4gICAgICAgICAgZW1pc3NpdmVJbnRlbnNpdHk6IDAuNDUsXG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIGJlYWNvbi5wb3NpdGlvbi5zZXQocG9zLnggKyBmd2RYICogMC4zMiwgMS44MCwgcG9zLnogKyBmd2RaICogMC4zMik7XG4gICAgICB0aGlzLmxheW91dEdyb3VwLmFkZChiZWFjb24pO1xuXG4gICAgICBjb25zdCByaW5nID0gbmV3IFRIUkVFLk1lc2goXG4gICAgICAgIG5ldyBUSFJFRS5SaW5nR2VvbWV0cnkoMC42NCwgMC43OCwgMjgpLFxuICAgICAgICBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoe1xuICAgICAgICAgIGNvbG9yOiBraW5kID09PSAnd2FzaGVyJyA/IDB4N2VlMGMzIDogMHhmZmUwODIsXG4gICAgICAgICAgc2lkZTogVEhSRUUuRG91YmxlU2lkZSxcbiAgICAgICAgICB0cmFuc3BhcmVudDogdHJ1ZSxcbiAgICAgICAgICBvcGFjaXR5OiAwLjQ4LFxuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByaW5nLnJvdGF0aW9uLnggPSAtTWF0aC5QSSAvIDI7XG4gICAgICByaW5nLnBvc2l0aW9uLnNldChwb3MueCArIGZ3ZFggKiAwLjkyLCAwLjAyLCBwb3MueiArIGZ3ZFogKiAwLjkyKTtcbiAgICAgIHRoaXMubGF5b3V0R3JvdXAuYWRkKHJpbmcpO1xuXG4gICAgICBjb25zdCBmb2FtUmluZyA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgICBuZXcgVEhSRUUuVG9ydXNHZW9tZXRyeSgwLjM4LCAwLjA2LCA4LCAxOCksXG4gICAgICAgIG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IGNvbG9yOiAweGZmZmZmZiwgZW1pc3NpdmU6IDB4YzhmNmZmLCBlbWlzc2l2ZUludGVuc2l0eTogMC4zLCByb3VnaG5lc3M6IDAuMyB9KSxcbiAgICAgICk7XG4gICAgICBmb2FtUmluZy5wb3NpdGlvbi5zZXQocG9zLnggKyBmd2RYICogMC42NiwgMC42OCwgcG9zLnogKyBmd2RaICogMC42Nik7XG4gICAgICBmb2FtUmluZy5yb3RhdGlvbi55ID0gcm90WTtcbiAgICAgIGZvYW1SaW5nLnZpc2libGUgPSBmYWxzZTtcbiAgICAgIHRoaXMubGF5b3V0R3JvdXAuYWRkKGZvYW1SaW5nKTtcblxuICAgICAgdGhpcy5tYWNoaW5lVmlzdWFscy5wdXNoKHsgZ3JvdXA6IG0sIGJhc2VYOiBwb3MueCwgYmFzZVo6IHBvcy56LCBkcnVtLCBiZWFjb24sIHJpbmcsIGZvYW1SaW5nIH0pO1xuICAgIH07XG5cbiAgICBsYXlvdXQud2FzaGVycy5mb3JFYWNoKChwKSA9PiBwbGFjZU1hY2hpbmUocCwgJ3dhc2hlcicpKTtcbiAgICBsYXlvdXQuZHJ5ZXJzLmZvckVhY2goKHApID0+IHBsYWNlTWFjaGluZShwLCAnZHJ5ZXInKSk7XG5cbiAgICAvLyBSZXR1cm4gcmFja3MgKE1pbnQsIFBpbmssIFllbGxvdykgd2l0aCBsYXJnZSBnbG93aW5nIGRyb3AgcGFkc1xuICAgIGxheW91dC5yYWNrcy5mb3JFYWNoKChyKSA9PiB7XG4gICAgICBjb25zdCByYWNrID0gdGhpcy5jbG9uZVRlbXBsYXRlKCdyYWNrJyk7XG4gICAgICByYWNrLnBvc2l0aW9uLnNldChyLngsIDAsIHIueik7XG4gICAgICBjb25zdCBzaWduID0gcmFjay5nZXRPYmplY3RCeU5hbWUoJ0NvbG9yU2lnbicpO1xuICAgICAgaWYgKHNpZ24gaW5zdGFuY2VvZiBUSFJFRS5NZXNoKSB7XG4gICAgICAgIHNpZ24ubWF0ZXJpYWwgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgICAgICAgIGNvbG9yOiBDT0xPUl9NRVRBW3IuY29sb3JdLm51bSxcbiAgICAgICAgICByb3VnaG5lc3M6IDAuMzUsXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgICAgdGhpcy5sYXlvdXRHcm91cC5hZGQocmFjayk7XG5cbiAgICAgIGNvbnN0IHJpbmcgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgICAgbmV3IFRIUkVFLlJpbmdHZW9tZXRyeSgwLjY4LCAwLjg4LCAzMCksXG4gICAgICAgIG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7XG4gICAgICAgICAgY29sb3I6IENPTE9SX01FVEFbci5jb2xvcl0ubnVtLFxuICAgICAgICAgIHNpZGU6IFRIUkVFLkRvdWJsZVNpZGUsXG4gICAgICAgICAgdHJhbnNwYXJlbnQ6IHRydWUsXG4gICAgICAgICAgb3BhY2l0eTogMC41OCxcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmluZy5yb3RhdGlvbi54ID0gLU1hdGguUEkgLyAyO1xuICAgICAgcmluZy5wb3NpdGlvbi5zZXQoci54LCAwLjAyLCByLnogLSAwLjg4KTtcbiAgICAgIHRoaXMubGF5b3V0R3JvdXAuYWRkKHJpbmcpO1xuICAgICAgdGhpcy5yYWNrVmlzdWFscy5wdXNoKHsgY29sb3I6IHIuY29sb3IsIGdyb3VwOiByYWNrLCByaW5nIH0pO1xuICAgIH0pO1xuXG4gICAgLy8gU29ydCBCYXNrZXQgc3RhdGlvbiAod2hlbiBhY3RpdmUgaW4gc2hpZnQpXG4gICAgaWYgKGxheW91dC5zb3J0QmFza2V0KSB7XG4gICAgICBjb25zdCBzYiA9IHRoaXMuY2xvbmVUZW1wbGF0ZSgnc29ydF9iYXNrZXQnKTtcbiAgICAgIHNiLnBvc2l0aW9uLnNldChsYXlvdXQuc29ydEJhc2tldC54LCAwLCBsYXlvdXQuc29ydEJhc2tldC56KTtcbiAgICAgIHRoaXMubGF5b3V0R3JvdXAuYWRkKHNiKTtcblxuICAgICAgdGhpcy5zb3J0UmluZyA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgICBuZXcgVEhSRUUuUmluZ0dlb21ldHJ5KDAuNzYsIDAuOTQsIDMwKSxcbiAgICAgICAgbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHsgY29sb3I6IDB4ZDA2Y2M0LCBzaWRlOiBUSFJFRS5Eb3VibGVTaWRlLCB0cmFuc3BhcmVudDogdHJ1ZSwgb3BhY2l0eTogMC41NSB9KSxcbiAgICAgICk7XG4gICAgICB0aGlzLnNvcnRSaW5nLnJvdGF0aW9uLnggPSAtTWF0aC5QSSAvIDI7XG4gICAgICB0aGlzLnNvcnRSaW5nLnBvc2l0aW9uLnNldChsYXlvdXQuc29ydEJhc2tldC54LCAwLjAyLCBsYXlvdXQuc29ydEJhc2tldC56KTtcbiAgICAgIHRoaXMubGF5b3V0R3JvdXAuYWRkKHRoaXMuc29ydFJpbmcpO1xuICAgIH1cblxuICAgIC8vIEJydXNoIHN0YXRpb24gKHdoZW4gYWN0aXZlIGluIHNoaWZ0KVxuICAgIGlmIChsYXlvdXQuYnJ1c2hTdGF0aW9uKSB7XG4gICAgICBjb25zdCBicyA9IHRoaXMuY2xvbmVUZW1wbGF0ZSgnYnJ1c2hfc3RhdGlvbicpO1xuICAgICAgYnMucG9zaXRpb24uc2V0KGxheW91dC5icnVzaFN0YXRpb24ueCwgMCwgbGF5b3V0LmJydXNoU3RhdGlvbi56KTtcbiAgICAgIHRoaXMubGF5b3V0R3JvdXAuYWRkKGJzKTtcblxuICAgICAgdGhpcy5icnVzaFJpbmcgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgICAgbmV3IFRIUkVFLlJpbmdHZW9tZXRyeSgwLjc2LCAwLjk0LCAzMCksXG4gICAgICAgIG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7IGNvbG9yOiAweGZmODU3Nywgc2lkZTogVEhSRUUuRG91YmxlU2lkZSwgdHJhbnNwYXJlbnQ6IHRydWUsIG9wYWNpdHk6IDAuNTUgfSksXG4gICAgICApO1xuICAgICAgdGhpcy5icnVzaFJpbmcucm90YXRpb24ueCA9IC1NYXRoLlBJIC8gMjtcbiAgICAgIHRoaXMuYnJ1c2hSaW5nLnBvc2l0aW9uLnNldChsYXlvdXQuYnJ1c2hTdGF0aW9uLngsIDAuMDIsIGxheW91dC5icnVzaFN0YXRpb24ueik7XG4gICAgICB0aGlzLmxheW91dEdyb3VwLmFkZCh0aGlzLmJydXNoUmluZyk7XG4gICAgfVxuICB9XG5cbiAgYXBwbHlTaGlmdEF0bW9zcGhlcmUoc2hpZnRJZDogU2hpZnRJZCk6IHZvaWQge1xuICAgIHRoaXMuYWN0aXZlU2hpZnQgPSBzaGlmdElkO1xuICAgIGNvbnN0IGNmZyA9IFNISUZUU1tzaGlmdElkXTtcbiAgICB0aGlzLnNjZW5lLmJhY2tncm91bmQgPSBuZXcgVEhSRUUuQ29sb3IoY2ZnLnNreUhleCk7XG4gICAgdGhpcy5zY2VuZS5mb2cgPSBuZXcgVEhSRUUuRm9nKGNmZy5za3lIZXgsIDI2LCA1Mik7XG4gICAgdGhpcy5oZW1pTGlnaHQuaW50ZW5zaXR5ID0gY2ZnLmFtYmllbnRJbnRlbnNpdHk7XG4gICAgdGhpcy5kaXJMaWdodC5jb2xvci5zZXQoY2ZnLnN1bkhleCk7XG4gICAgdGhpcy5hY2NlbnRMaWdodC5jb2xvci5zZXQoY2ZnLmFjY2VudExpZ2h0SGV4KTtcbiAgICB0aGlzLmZsb29yTWF0LmNvbG9yLnNldChjZmcuZmxvb3JUaW50SGV4KTtcbiAgICB0aGlzLndhbGxNYXQuY29sb3Iuc2V0KGNmZy53YWxsVGludEhleCk7XG5cbiAgICBpZiAoc2hpZnRJZCA9PT0gJ21pZG5pZ2h0JyB8fCBzaGlmdElkID09PSAnbWlkbmlnaHRfZXhwcmVzcycpIHtcbiAgICAgIHRoaXMuZGlyTGlnaHQuaW50ZW5zaXR5ID0gMi4wNTtcbiAgICAgIHRoaXMuYWNjZW50TGlnaHQuaW50ZW5zaXR5ID0gMjI7XG4gICAgICB0aGlzLndpbmRvd0dsb3dNYXQuY29sb3Iuc2V0KDB4N2M2ZmQ2KTtcbiAgICAgIHRoaXMud2luZG93R2xvd01hdC5lbWlzc2l2ZS5zZXQoMHg5Yjg5ZmYpO1xuICAgICAgdGhpcy53aW5kb3dHbG93TWF0LmVtaXNzaXZlSW50ZW5zaXR5ID0gMC43ODtcbiAgICB9IGVsc2UgaWYgKHNoaWZ0SWQgPT09ICdmcm9zdF9kb2pvJykge1xuICAgICAgdGhpcy5kaXJMaWdodC5pbnRlbnNpdHkgPSAyLjI1O1xuICAgICAgdGhpcy5hY2NlbnRMaWdodC5pbnRlbnNpdHkgPSAxODtcbiAgICAgIHRoaXMud2luZG93R2xvd01hdC5jb2xvci5zZXQoMHhiOGYwZmYpO1xuICAgICAgdGhpcy53aW5kb3dHbG93TWF0LmVtaXNzaXZlLnNldCgweDdlZDhmZik7XG4gICAgICB0aGlzLndpbmRvd0dsb3dNYXQuZW1pc3NpdmVJbnRlbnNpdHkgPSAwLjcyO1xuICAgIH0gZWxzZSBpZiAoc2hpZnRJZCA9PT0gJ2R5ZV93b3Jrc2hvcCcpIHtcbiAgICAgIHRoaXMuZGlyTGlnaHQuaW50ZW5zaXR5ID0gMi4zO1xuICAgICAgdGhpcy5hY2NlbnRMaWdodC5pbnRlbnNpdHkgPSAxODtcbiAgICAgIHRoaXMud2luZG93R2xvd01hdC5jb2xvci5zZXQoMHhmZmQ2ZWMpO1xuICAgICAgdGhpcy53aW5kb3dHbG93TWF0LmVtaXNzaXZlLnNldCgweGZmOWVkNik7XG4gICAgICB0aGlzLndpbmRvd0dsb3dNYXQuZW1pc3NpdmVJbnRlbnNpdHkgPSAwLjYyO1xuICAgIH0gZWxzZSBpZiAoc2hpZnRJZCA9PT0gJ3JhaW55Jykge1xuICAgICAgdGhpcy5kaXJMaWdodC5pbnRlbnNpdHkgPSAyLjA4O1xuICAgICAgdGhpcy5hY2NlbnRMaWdodC5pbnRlbnNpdHkgPSAxNDtcbiAgICAgIHRoaXMud2luZG93R2xvd01hdC5jb2xvci5zZXQoMHg5YmQ2ZWUpO1xuICAgICAgdGhpcy53aW5kb3dHbG93TWF0LmVtaXNzaXZlLnNldCgweDdiYzhlOCk7XG4gICAgICB0aGlzLndpbmRvd0dsb3dNYXQuZW1pc3NpdmVJbnRlbnNpdHkgPSAwLjU1O1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmRpckxpZ2h0LmludGVuc2l0eSA9IDIuNDtcbiAgICAgIHRoaXMuYWNjZW50TGlnaHQuaW50ZW5zaXR5ID0gMTQ7XG4gICAgICB0aGlzLndpbmRvd0dsb3dNYXQuY29sb3Iuc2V0KDB4YzhmNmZmKTtcbiAgICAgIHRoaXMud2luZG93R2xvd01hdC5lbWlzc2l2ZS5zZXQoMHg5Y2U4ZmYpO1xuICAgICAgdGhpcy53aW5kb3dHbG93TWF0LmVtaXNzaXZlSW50ZW5zaXR5ID0gMC41NTtcbiAgICB9XG5cbiAgICBjb25zdCBzaG93V2VhdGhlciA9XG4gICAgICBzaGlmdElkID09PSAncmFpbnknIHx8IHNoaWZ0SWQgPT09ICdtaWRuaWdodCcgfHwgc2hpZnRJZCA9PT0gJ2Zyb3N0X2Rvam8nIHx8IHNoaWZ0SWQgPT09ICdtaWRuaWdodF9leHByZXNzJztcbiAgICBmb3IgKGNvbnN0IGQgb2YgdGhpcy53ZWF0aGVyRHJvcHMpIHtcbiAgICAgIGQudmlzaWJsZSA9IHNob3dXZWF0aGVyO1xuICAgICAgY29uc3QgbWF0ID0gZC5tYXRlcmlhbCBhcyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbDtcbiAgICAgIGlmIChzaGlmdElkID09PSAncmFpbnknKSB7XG4gICAgICAgIG1hdC5jb2xvci5zZXQoMHg5YmUyZmYpO1xuICAgICAgICBkLnNjYWxlLnNldCgwLjcsIDIuMiwgMC43KTtcbiAgICAgIH0gZWxzZSBpZiAoc2hpZnRJZCA9PT0gJ2Zyb3N0X2Rvam8nKSB7XG4gICAgICAgIG1hdC5jb2xvci5zZXQoMHhmZmZmZmYpO1xuICAgICAgICBkLnNjYWxlLnNldCgxLjEsIDEuMSwgMS4xKTtcbiAgICAgIH0gZWxzZSBpZiAoc2hpZnRJZCA9PT0gJ21pZG5pZ2h0JyB8fCBzaGlmdElkID09PSAnbWlkbmlnaHRfZXhwcmVzcycpIHtcbiAgICAgICAgbWF0LmNvbG9yLnNldCgweGZmZTdhOCk7XG4gICAgICAgIGQuc2NhbGUuc2V0KDEuMTUsIDEuMTUsIDEuMTUpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHNwYXduUGFydGljbGVzKFxuICAgIHg6IG51bWJlcixcbiAgICB5OiBudW1iZXIsXG4gICAgejogbnVtYmVyLFxuICAgIGNvbG9ySGV4OiBudW1iZXIsXG4gICAgY291bnQgPSA4LFxuICAgIHNwZWVkID0gMi4yLFxuICAgIGdyYXZpdHkgPSAtNC4wLFxuICApOiB2b2lkIHtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyBpKyspIHtcbiAgICAgIGNvbnN0IG1hdCA9IG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7IGNvbG9yOiBjb2xvckhleCB9KTtcbiAgICAgIGNvbnN0IG1lc2ggPSBuZXcgVEhSRUUuTWVzaCh0aGlzLnNoYXJlZFBhcnRpY2xlR2VvLCBtYXQpO1xuICAgICAgbWVzaC5wb3NpdGlvbi5zZXQoeCwgeSwgeik7XG4gICAgICB0aGlzLnNjZW5lLmFkZChtZXNoKTtcbiAgICAgIGNvbnN0IGFuZyA9IChpIC8gY291bnQpICogTWF0aC5QSSAqIDIgKyBNYXRoLnJhbmRvbSgpICogMC41O1xuICAgICAgY29uc3Qgc3BkID0gc3BlZWQgKiAoMC41ICsgTWF0aC5yYW5kb20oKSAqIDAuNyk7XG4gICAgICB0aGlzLnBhcnRpY2xlcy5wdXNoKHtcbiAgICAgICAgbWVzaCxcbiAgICAgICAgdng6IE1hdGguY29zKGFuZykgKiBzcGQsXG4gICAgICAgIHZ5OiBNYXRoLmFicyhncmF2aXR5KSA+IDAuNSA/IDEuNSArIE1hdGgucmFuZG9tKCkgKiAxLjggOiAwLjcgKyBNYXRoLnJhbmRvbSgpICogMC45LFxuICAgICAgICB2ejogTWF0aC5zaW4oYW5nKSAqIHNwZCxcbiAgICAgICAgbGlmZTogMCxcbiAgICAgICAgbWF4TGlmZTogMC40NSArIE1hdGgucmFuZG9tKCkgKiAwLjM1LFxuICAgICAgICBzY2FsZVN0YXJ0OiAwLjk1LFxuICAgICAgICBzY2FsZUVuZDogMC4wNSxcbiAgICAgICAgZ3Jhdml0eSxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlU3BpbGxNZXNoKGtpbmQ6IFNwaWxsU3RhdGVbJ2tpbmQnXSk6IFRIUkVFLkdyb3VwIHtcbiAgICBjb25zdCBnID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gICAgY29uc3QgY29sID0ga2luZCA9PT0gJ2R5ZScgPyAweGM4NGVjMiA6IGtpbmQgPT09ICdtdWQnID8gMHg3ZDU4M2MgOiAweGVhZmFmZjtcbiAgICBjb25zdCBlbWlzc2l2ZSA9IGtpbmQgPT09ICdkeWUnID8gMHg1YzE4NWEgOiBraW5kID09PSAnbXVkJyA/IDB4MjYxODBlIDogMHg4YmU0ZmY7XG4gICAgY29uc3QgbWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgIGNvbG9yOiBjb2wsXG4gICAgICBlbWlzc2l2ZSxcbiAgICAgIGVtaXNzaXZlSW50ZW5zaXR5OiBraW5kID09PSAnZm9hbScgPyAwLjI1IDogMC4xMixcbiAgICAgIHJvdWdobmVzczoga2luZCA9PT0gJ211ZCcgPyAwLjQ1IDogMC4xOCxcbiAgICAgIHRyYW5zcGFyZW50OiB0cnVlLFxuICAgICAgb3BhY2l0eToga2luZCA9PT0gJ2ZvYW0nID8gMC44OCA6IDAuODQsXG4gICAgfSk7XG4gICAgY29uc3QgcHVkZGxlID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkN5bGluZGVyR2VvbWV0cnkoMC43NiwgMC44MiwgMC4wNCwgMTgpLCBtYXQpO1xuICAgIHB1ZGRsZS5wb3NpdGlvbi55ID0gMC4wMjU7XG4gICAgcHVkZGxlLnJlY2VpdmVTaGFkb3cgPSB0cnVlO1xuICAgIGcuYWRkKHB1ZGRsZSk7XG5cbiAgICBjb25zdCBzdWIgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuQ3lsaW5kZXJHZW9tZXRyeSgwLjQyLCAwLjQ2LCAwLjA0LCAxNCksIG1hdCk7XG4gICAgc3ViLnBvc2l0aW9uLnNldCgwLjQ1LCAwLjAyNiwgMC4yNSk7XG4gICAgZy5hZGQoc3ViKTtcblxuICAgIC8vIEJ1YmJsZSAvIGRyb3BsZXQgZG9tZXMgb24gdG9wXG4gICAgY29uc3QgYk1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICBjb2xvcjoga2luZCA9PT0gJ2ZvYW0nID8gMHhmZmZmZmYgOiBjb2wsXG4gICAgICByb3VnaG5lc3M6IDAuMTUsXG4gICAgfSk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA0OyBpKyspIHtcbiAgICAgIGNvbnN0IGFuZyA9IChpIC8gNCkgKiBNYXRoLlBJICogMiArIDAuNDtcbiAgICAgIGNvbnN0IGIgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuSWNvc2FoZWRyb25HZW9tZXRyeShraW5kID09PSAnZm9hbScgPyAwLjE2IDogMC4xMCwgMSksIGJNYXQpO1xuICAgICAgYi5wb3NpdGlvbi5zZXQoTWF0aC5jb3MoYW5nKSAqIDAuMzIsIGtpbmQgPT09ICdmb2FtJyA/IDAuMTIgOiAwLjA2LCBNYXRoLnNpbihhbmcpICogMC4yOCk7XG4gICAgICBnLmFkZChiKTtcbiAgICB9XG4gICAgcmV0dXJuIGc7XG4gIH1cblxuICBzeW5jU3RhdGUocGFyYW1zOiB7XG4gICAgZHQ6IG51bWJlcjtcbiAgICB0aW1lOiBudW1iZXI7XG4gICAgcGxheWVyOiB7IHg6IG51bWJlcjsgejogbnVtYmVyOyByb3RZOiBudW1iZXI7IG1vdmluZzogYm9vbGVhbjsgY2Fycnlpbmc6IGJvb2xlYW47IHB1c2hpbmdUcm9sbGV5OiBib29sZWFuIH07XG4gICAgdHJvbGxleTogVHJvbGxleVN0YXRlO1xuICAgIG1hY2hpbmVzOiBNYWNoaW5lU3RhdGVbXTtcbiAgICBpdGVtczogTGF1bmRyeUl0ZW1bXTtcbiAgICBvcmRlcnM6IEN1c3RvbWVyT3JkZXJbXTtcbiAgICBzcGlsbHM6IFNwaWxsU3RhdGVbXTtcbiAgICBsaW50U3ByaXRlczogTGludFNwcml0ZVN0YXRlW107XG4gICAgaGlnaGxpZ2h0UG9zOiB7IHg6IG51bWJlcjsgejogbnVtYmVyIH0gfCBudWxsO1xuICAgIG1hdGNoZWRab25lOiB7IHg6IG51bWJlcjsgejogbnVtYmVyOyBjb2xvcjogbnVtYmVyIH0gfCBudWxsO1xuICAgIHR1dG9yaWFsUG9zOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyB6OiBudW1iZXIgfSB8IG51bGw7XG4gIH0pOiB2b2lkIHtcbiAgICBjb25zdCB7XG4gICAgICBkdCxcbiAgICAgIHRpbWUsXG4gICAgICBwbGF5ZXIsXG4gICAgICB0cm9sbGV5LFxuICAgICAgbWFjaGluZXMsXG4gICAgICBpdGVtcyxcbiAgICAgIG9yZGVycyxcbiAgICAgIHNwaWxscyxcbiAgICAgIGxpbnRTcHJpdGVzLFxuICAgICAgaGlnaGxpZ2h0UG9zLFxuICAgICAgbWF0Y2hlZFpvbmUsXG4gICAgICB0dXRvcmlhbFBvcyxcbiAgICB9ID0gcGFyYW1zO1xuXG4gICAgLy8gMS4gSGVscGVyIGFuaW1hdGlvblxuICAgIHRoaXMuaGVscGVyUm9vdC5wb3NpdGlvbi5zZXQocGxheWVyLngsIDAsIHBsYXllci56KTtcbiAgICB0aGlzLmhlbHBlclJvb3Qucm90YXRpb24ueSA9IHBsYXllci5yb3RZO1xuICAgIGlmICh0aGlzLmhlbHBlck1vZGVsKSB7XG4gICAgICBjb25zdCB3YWxrQm9iID0gcGxheWVyLm1vdmluZyA/IE1hdGguYWJzKE1hdGguc2luKHRpbWUgKiAxMykpIDogTWF0aC5zaW4odGltZSAqIDMuMikgKiAwLjE1O1xuICAgICAgY29uc3Qgc3kgPSBwbGF5ZXIubW92aW5nID8gMSArIE1hdGguc2luKHRpbWUgKiAyNikgKiAwLjA4IDogMSArIE1hdGguc2luKHRpbWUgKiAzLjIpICogMC4wMztcbiAgICAgIGNvbnN0IHN4eiA9IDEgLyBNYXRoLnNxcnQoc3kpO1xuICAgICAgdGhpcy5oZWxwZXJNb2RlbC5zY2FsZS5zZXQoc3h6LCBzeSwgc3h6KTtcbiAgICAgIHRoaXMuaGVscGVyTW9kZWwucG9zaXRpb24ueSA9IHBsYXllci5tb3ZpbmcgPyB3YWxrQm9iICogMC4xMyA6IE1hdGgubWF4KDAsIHdhbGtCb2IgKiAwLjA1KTtcblxuICAgICAgY29uc3QgYXJtTCA9IHRoaXMuaGVscGVyTW9kZWwuZ2V0T2JqZWN0QnlOYW1lKCdBcm1MJyk7XG4gICAgICBjb25zdCBhcm1SID0gdGhpcy5oZWxwZXJNb2RlbC5nZXRPYmplY3RCeU5hbWUoJ0FybVInKTtcbiAgICAgIGNvbnN0IHJhaXNlID0gcGxheWVyLmNhcnJ5aW5nIHx8IHBsYXllci5wdXNoaW5nVHJvbGxleSA/IDAuMjIgOiAwO1xuICAgICAgaWYgKGFybUwpIGFybUwucG9zaXRpb24ueSA9IDAuNTQgKyByYWlzZTtcbiAgICAgIGlmIChhcm1SKSBhcm1SLnBvc2l0aW9uLnkgPSAwLjU0ICsgcmFpc2U7XG4gICAgfVxuXG4gICAgLy8gMi4gU21vb3RoIGNhbWVyYSBmb2xsb3dcbiAgICBjb25zdCB0YXJnZXRDYW1YID0gVEhSRUUuTWF0aFV0aWxzLmNsYW1wKHBsYXllci54ICogMC40MiwgLTMuMCwgMy4wKTtcbiAgICBjb25zdCB0YXJnZXRDYW1aID0gVEhSRUUuTWF0aFV0aWxzLmNsYW1wKDEyLjIgKyBwbGF5ZXIueiAqIDAuMjUsIDExLjIsIDEzLjgpO1xuICAgIHRoaXMuY2FtZXJhLnBvc2l0aW9uLnggKz0gKHRhcmdldENhbVggLSB0aGlzLmNhbWVyYS5wb3NpdGlvbi54KSAqIE1hdGgubWluKDEsIGR0ICogNC41KTtcbiAgICB0aGlzLmNhbWVyYS5wb3NpdGlvbi56ICs9ICh0YXJnZXRDYW1aIC0gdGhpcy5jYW1lcmEucG9zaXRpb24ueikgKiBNYXRoLm1pbigxLCBkdCAqIDQuNSk7XG4gICAgdGhpcy5jYW1lcmEubG9va0F0KHRhcmdldENhbVggKiAwLjU1LCAwLjQsIC0wLjM1ICsgcGxheWVyLnogKiAwLjEyKTtcblxuICAgIC8vIDMuIFRyb2xsZXlcbiAgICB0aGlzLnRyb2xsZXlHcm91cC5wb3NpdGlvbi5zZXQodHJvbGxleS54LCAwLCB0cm9sbGV5LnopO1xuICAgIHRoaXMudHJvbGxleUdyb3VwLnJvdGF0aW9uLnkgPSB0cm9sbGV5LnJvdFk7XG5cbiAgICAvLyA0LiBNYWNoaW5lcyAoc3BpbiBkcnVtcywgZ2VudGxlIHZpYnJhdGlvbiB3b2JibGUsIGZvYW0gcmluZywgYmVhY29ucywgYnViYmxlcylcbiAgICBtYWNoaW5lcy5mb3JFYWNoKChtLCBpZHgpID0+IHtcbiAgICAgIGNvbnN0IHZpcyA9IHRoaXMubWFjaGluZVZpc3VhbHNbaWR4XTtcbiAgICAgIGlmICghdmlzKSByZXR1cm47XG4gICAgICBpZiAodmlzLmRydW0pIHtcbiAgICAgICAgdmlzLmRydW0ucm90YXRpb24ueSA9IG0uZHJ1bUFuZ2xlO1xuICAgICAgfVxuICAgICAgaWYgKG0ucnVubmluZykge1xuICAgICAgICBjb25zdCB3b2IgPSBNYXRoLnNpbih0aW1lICogMzIgKyBpZHgpICogMC4wMjI7XG4gICAgICAgIHZpcy5ncm91cC5wb3NpdGlvbi5zZXQodmlzLmJhc2VYICsgd29iLCBNYXRoLmFicyh3b2IpICogMC41LCB2aXMuYmFzZVopO1xuICAgICAgICB2aXMuZm9hbVJpbmcudmlzaWJsZSA9IG0ua2luZCA9PT0gJ3dhc2hlcic7XG4gICAgICAgIGlmICh2aXMuZm9hbVJpbmcudmlzaWJsZSkge1xuICAgICAgICAgIHZpcy5mb2FtUmluZy5yb3RhdGlvbi56ID0gdGltZSAqIDMuNTtcbiAgICAgICAgICBjb25zdCBzYyA9IDAuOTIgKyBNYXRoLnNpbih0aW1lICogMTAgKyBpZHgpICogMC4xO1xuICAgICAgICAgIHZpcy5mb2FtUmluZy5zY2FsZS5zZXRTY2FsYXIoc2MpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB2aXMuZ3JvdXAucG9zaXRpb24uc2V0KHZpcy5iYXNlWCwgMCwgdmlzLmJhc2VaKTtcbiAgICAgICAgdmlzLmZvYW1SaW5nLnZpc2libGUgPSBmYWxzZTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgYk1hdCA9IHZpcy5iZWFjb24ubWF0ZXJpYWwgYXMgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWw7XG4gICAgICBjb25zdCByTWF0ID0gdmlzLnJpbmcubWF0ZXJpYWwgYXMgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWw7XG4gICAgICBpZiAobS5taXNtYXRjaEdyYWNlID4gMCkge1xuICAgICAgICBjb25zdCBmbGFzaCA9IE1hdGguc2luKHRpbWUgKiAxNCkgPiAwO1xuICAgICAgICBiTWF0LmNvbG9yLnNldChmbGFzaCA/IDB4ZmY0NzdlIDogMHhmZmUwODIpO1xuICAgICAgICBiTWF0LmVtaXNzaXZlLnNldChmbGFzaCA/IDB4ZmY0NzdlIDogMHhmMGI0MjkpO1xuICAgICAgICByTWF0LmNvbG9yLnNldCgweGZmNDc3ZSk7XG4gICAgICB9IGVsc2UgaWYgKG0uZG9uZSkge1xuICAgICAgICBiTWF0LmNvbG9yLnNldCgweDdlZTBjMyk7XG4gICAgICAgIGJNYXQuZW1pc3NpdmUuc2V0KDB4M2RiODk4KTtcbiAgICAgICAgck1hdC5jb2xvci5zZXQoMHg0ZWU4YjgpO1xuICAgICAgfSBlbHNlIGlmIChtLnJ1bm5pbmcpIHtcbiAgICAgICAgYk1hdC5jb2xvci5zZXQobS5raW5kID09PSAnd2FzaGVyJyAmJiBtLm1vZGUgPT09ICdkZWxpY2F0ZScgPyAweDljZThmZiA6IDB4ZmZlMDgyKTtcbiAgICAgICAgYk1hdC5lbWlzc2l2ZS5zZXQobS5raW5kID09PSAnd2FzaGVyJyAmJiBtLm1vZGUgPT09ICdkZWxpY2F0ZScgPyAweDVjYzZmMCA6IDB4ZjBiNDI5KTtcbiAgICAgICAgaWYgKE1hdGgucmFuZG9tKCkgPCBkdCAqIDgpIHtcbiAgICAgICAgICB0aGlzLnNwYXduUGFydGljbGVzKFxuICAgICAgICAgICAgbS54ICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMC40NSxcbiAgICAgICAgICAgIG0ua2luZCA9PT0gJ3dhc2hlcicgPyAwLjg1IDogMS41NSxcbiAgICAgICAgICAgIG0ueiArIChtLmtpbmQgPT09ICd3YXNoZXInID8gMC41NSA6IDAuMCksXG4gICAgICAgICAgICBtLmtpbmQgPT09ICd3YXNoZXInID8gKG0ubW9kZSA9PT0gJ2RlbGljYXRlJyA/IDB4YzhmNGZmIDogMHhmZmZmZmYpIDogMHhmZmY1ZDYsXG4gICAgICAgICAgICAxLFxuICAgICAgICAgICAgMC40LFxuICAgICAgICAgICAgMS40LFxuICAgICAgICAgICk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IGNvbCA9IG0ua2luZCA9PT0gJ3dhc2hlcicgPyAobS5tb2RlID09PSAnZGVsaWNhdGUnID8gMHg5Y2U4ZmYgOiAweDdlZTBjMykgOiAweGZmZTA4MjtcbiAgICAgICAgYk1hdC5jb2xvci5zZXQoY29sKTtcbiAgICAgICAgYk1hdC5lbWlzc2l2ZS5zZXQoY29sKTtcbiAgICAgICAgck1hdC5jb2xvci5zZXQoY29sKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIC8vIDUuIExhdW5kcnkgSXRlbXMgc3luY1xuICAgIGNvbnN0IGFjdGl2ZUl0ZW1JZHMgPSBuZXcgU2V0PG51bWJlcj4oKTtcbiAgICBmb3IgKGNvbnN0IGl0ZW0gb2YgaXRlbXMpIHtcbiAgICAgIGFjdGl2ZUl0ZW1JZHMuYWRkKGl0ZW0uaWQpO1xuICAgICAgbGV0IG1lc2hHcm91cCA9IHRoaXMuaXRlbU1lc2hlcy5nZXQoaXRlbS5pZCk7XG4gICAgICBjb25zdCB3YW50Rm9sZGVkID0gaXRlbS5zdGFnZSA9PT0gJ2ZvbGRlZCc7XG4gICAgICBjb25zdCBleHBlY3RlZFRhZyA9IHdhbnRGb2xkZWQgPyBgZm9sZGVkXyR7aXRlbS5jb2xvcn1gIDogaXRlbS5raW5kO1xuICAgICAgaWYgKCFtZXNoR3JvdXAgfHwgbWVzaEdyb3VwLnVzZXJEYXRhLnRhZyAhPT0gZXhwZWN0ZWRUYWcpIHtcbiAgICAgICAgaWYgKG1lc2hHcm91cCkge1xuICAgICAgICAgIHRoaXMuc2NlbmUucmVtb3ZlKG1lc2hHcm91cCk7XG4gICAgICAgIH1cbiAgICAgICAgbWVzaEdyb3VwID0gdGhpcy5jbG9uZVRlbXBsYXRlKHdhbnRGb2xkZWQgPyAnZm9sZGVkJyA6IGl0ZW0ua2luZCk7XG4gICAgICAgIG1lc2hHcm91cC51c2VyRGF0YS50YWcgPSBleHBlY3RlZFRhZztcbiAgICAgICAgaWYgKHdhbnRGb2xkZWQpIHtcbiAgICAgICAgICBjb25zdCBmb2xkMSA9IG1lc2hHcm91cC5nZXRPYmplY3RCeU5hbWUoJ0ZvbGQxJyk7XG4gICAgICAgICAgY29uc3QgZm9sZDIgPSBtZXNoR3JvdXAuZ2V0T2JqZWN0QnlOYW1lKCdGb2xkMicpO1xuICAgICAgICAgIGNvbnN0IGNvbE51bSA9IENPTE9SX01FVEFbaXRlbS5jb2xvcl0ubnVtO1xuICAgICAgICAgIGZvciAoY29uc3QgcGFydCBvZiBbZm9sZDEsIGZvbGQyXSkge1xuICAgICAgICAgICAgaWYgKHBhcnQgaW5zdGFuY2VvZiBUSFJFRS5NZXNoKSB7XG4gICAgICAgICAgICAgIHBhcnQubWF0ZXJpYWwgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgICAgICAgICAgICAgIGNvbG9yOiBjb2xOdW0sXG4gICAgICAgICAgICAgICAgbWFwOiB0aGlzLmZhYnJpY1RleCxcbiAgICAgICAgICAgICAgICBub3JtYWxNYXA6IHRoaXMuZmFicmljTm9ybSxcbiAgICAgICAgICAgICAgICBub3JtYWxTY2FsZTogbmV3IFRIUkVFLlZlY3RvcjIoMC40LCAwLjQpLFxuICAgICAgICAgICAgICAgIHJvdWdobmVzczogMC42MixcbiAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIHRoaXMuc2NlbmUuYWRkKG1lc2hHcm91cCk7XG4gICAgICAgIHRoaXMuaXRlbU1lc2hlcy5zZXQoaXRlbS5pZCwgbWVzaEdyb3VwKTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgaGlkZGVuSW5NYWNoaW5lID1cbiAgICAgICAgKGl0ZW0uaG9sZGVyID09PSAnd2FzaGVyJyB8fCBpdGVtLmhvbGRlciA9PT0gJ2RyeWVyJykgJiZcbiAgICAgICAgKGl0ZW0uc3RhZ2UgPT09ICd3YXNoaW5nJyB8fCBpdGVtLnN0YWdlID09PSAnZHJ5aW5nJyk7XG4gICAgICBtZXNoR3JvdXAudmlzaWJsZSA9ICFoaWRkZW5Jbk1hY2hpbmU7XG5cbiAgICAgIGlmIChpdGVtLmtpbmQgPT09ICdzb2NrJykge1xuICAgICAgICBtZXNoR3JvdXAudHJhdmVyc2UoKG8pID0+IHtcbiAgICAgICAgICBpZiAoby5uYW1lLnN0YXJ0c1dpdGgoJ1J1bkV5ZScpIHx8IG8ubmFtZS5zdGFydHNXaXRoKCdSdW5QdXBpbCcpKSB7XG4gICAgICAgICAgICBvLnZpc2libGUgPSBpdGVtLnN0YWdlID09PSAncnVuYXdheSc7XG4gICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICAgIGlmIChpdGVtLmtpbmQgPT09ICdib290cycpIHtcbiAgICAgICAgbWVzaEdyb3VwLnRyYXZlcnNlKChvKSA9PiB7XG4gICAgICAgICAgaWYgKG8ubmFtZS5zdGFydHNXaXRoKCdNdWRTcG90JykpIHtcbiAgICAgICAgICAgIG8udmlzaWJsZSA9IGl0ZW0ubmVlZHNCcnVzaCAmJiAhaXRlbS5icnVzaGVkO1xuICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgICB9XG5cbiAgICAgIGlmIChpdGVtLmhvbGRlciA9PT0gJ3BsYXllcicpIHtcbiAgICAgICAgbWVzaEdyb3VwLnBvc2l0aW9uLnNldChcbiAgICAgICAgICBwbGF5ZXIueCArIE1hdGguc2luKHBsYXllci5yb3RZKSAqIDAuNTYsXG4gICAgICAgICAgMC42MiArICh0aGlzLmhlbHBlck1vZGVsPy5wb3NpdGlvbi55ID8/IDApLFxuICAgICAgICAgIHBsYXllci56ICsgTWF0aC5jb3MocGxheWVyLnJvdFkpICogMC41NixcbiAgICAgICAgKTtcbiAgICAgICAgbWVzaEdyb3VwLnJvdGF0aW9uLnkgPSBwbGF5ZXIucm90WTtcbiAgICAgIH0gZWxzZSBpZiAoaXRlbS5ob2xkZXIgPT09ICd0cm9sbGV5Jykge1xuICAgICAgICBjb25zdCBzbG90SWR4ID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMywgaXRlbS5ob2xkZXJJbmRleCkpO1xuICAgICAgICBjb25zdCBhbmNob3IgPSB0aGlzLnRyb2xsZXlTbG90QW5jaG9yc1tzbG90SWR4XTtcbiAgICAgICAgaWYgKGFuY2hvcikge1xuICAgICAgICAgIGNvbnN0IHdvcmxkUCA9IG5ldyBUSFJFRS5WZWN0b3IzKCk7XG4gICAgICAgICAgYW5jaG9yLmdldFdvcmxkUG9zaXRpb24od29ybGRQKTtcbiAgICAgICAgICBtZXNoR3JvdXAucG9zaXRpb24uY29weSh3b3JsZFApO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIG1lc2hHcm91cC5wb3NpdGlvbi5zZXQodHJvbGxleS54LCAwLjgsIHRyb2xsZXkueik7XG4gICAgICAgIH1cbiAgICAgICAgbWVzaEdyb3VwLnJvdGF0aW9uLnkgPSB0cm9sbGV5LnJvdFk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBob3BZID0gaXRlbS5zdGFnZSA9PT0gJ3J1bmF3YXknID8gTWF0aC5hYnMoTWF0aC5zaW4oaXRlbS5ob3BQaGFzZSkpICogMC4zNiA6IDA7XG4gICAgICAgIG1lc2hHcm91cC5wb3NpdGlvbi5zZXQoaXRlbS54LCBpdGVtLnkgKyBob3BZLCBpdGVtLnopO1xuICAgICAgICBtZXNoR3JvdXAucm90YXRpb24ueSA9IGl0ZW0ucm90WTtcbiAgICAgIH1cblxuICAgICAgaWYgKGl0ZW0uc3RhZ2UgPT09ICd3ZXQnICYmICFoaWRkZW5Jbk1hY2hpbmUgJiYgTWF0aC5yYW5kb20oKSA8IGR0ICogNCkge1xuICAgICAgICB0aGlzLnNwYXduUGFydGljbGVzKGl0ZW0ueCwgaXRlbS55ICsgMC4zLCBpdGVtLnosIDB4NzJkNmZmLCAxLCAwLjMsIC00LjUpO1xuICAgICAgfVxuICAgICAgY29uc3Qgc2MgPSBpdGVtLnNocnVuayA/IDAuNzIgOiAxLjA7XG4gICAgICBtZXNoR3JvdXAuc2NhbGUuc2V0U2NhbGFyKHNjKTtcbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IFtpZCwgZ10gb2YgdGhpcy5pdGVtTWVzaGVzLmVudHJpZXMoKSkge1xuICAgICAgaWYgKCFhY3RpdmVJdGVtSWRzLmhhcyhpZCkpIHtcbiAgICAgICAgdGhpcy5zY2VuZS5yZW1vdmUoZyk7XG4gICAgICAgIHRoaXMuaXRlbU1lc2hlcy5kZWxldGUoaWQpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDYuIEN1c3RvbWVyIE1vbnN0ZXJzIHN5bmNcbiAgICBjb25zdCBhY3RpdmVPcmRlcnMgPSBuZXcgU2V0PG51bWJlcj4oKTtcbiAgICBmb3IgKGNvbnN0IG8gb2Ygb3JkZXJzKSB7XG4gICAgICBhY3RpdmVPcmRlcnMuYWRkKG8uaWQpO1xuICAgICAgbGV0IG0gPSB0aGlzLmN1c3RvbWVyTWVzaGVzLmdldChvLmlkKTtcbiAgICAgIGlmICghbSB8fCBtLnVzZXJEYXRhLnZhcmlhbnQgIT09IG8ubW9uc3RlclZhcmlhbnQpIHtcbiAgICAgICAgaWYgKG0pIHRoaXMuc2NlbmUucmVtb3ZlKG0pO1xuICAgICAgICBtID0gdGhpcy5jbG9uZVRlbXBsYXRlKGBtb25zdGVyXyR7by5tb25zdGVyVmFyaWFudH1gKTtcbiAgICAgICAgbS51c2VyRGF0YS52YXJpYW50ID0gby5tb25zdGVyVmFyaWFudDtcbiAgICAgICAgdGhpcy5zY2VuZS5hZGQobSk7XG4gICAgICAgIHRoaXMuY3VzdG9tZXJNZXNoZXMuc2V0KG8uaWQsIG0pO1xuICAgICAgfVxuICAgICAgY29uc3Qgc2xvdCA9IHRoaXMuYWN0aXZlTGF5b3V0LmN1c3RvbWVyU2xvdHNbby5zbG90SW5kZXhdID8/IHRoaXMuYWN0aXZlTGF5b3V0LmN1c3RvbWVyU2xvdHNbMF07XG4gICAgICBjb25zdCBoYXBweUp1bXAgPVxuICAgICAgICBvLmhhcHB5VGltZXIgPiAwID8gTWF0aC5hYnMoTWF0aC5zaW4odGltZSAqIDE2KSkgKiAwLjQ1IDogTWF0aC5zaW4odGltZSAqIDMgKyBvLmlkKSAqIDAuMDQ7XG4gICAgICBtLnBvc2l0aW9uLnNldChzbG90LngsIE1hdGgubWF4KDAsIGhhcHB5SnVtcCksIHNsb3QueiArIChvLmxlYXZpbmcgPyAxLjQgOiAwKSk7XG4gICAgICBtLnJvdGF0aW9uLnkgPSBNYXRoLlBJICogMC43ODtcbiAgICB9XG4gICAgZm9yIChjb25zdCBbaWQsIGddIG9mIHRoaXMuY3VzdG9tZXJNZXNoZXMuZW50cmllcygpKSB7XG4gICAgICBpZiAoIWFjdGl2ZU9yZGVycy5oYXMoaWQpKSB7XG4gICAgICAgIHRoaXMuc2NlbmUucmVtb3ZlKGcpO1xuICAgICAgICB0aGlzLmN1c3RvbWVyTWVzaGVzLmRlbGV0ZShpZCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gNy4gU3BpbGxzIHN5bmNcbiAgICBjb25zdCBhY3RpdmVTcGlsbHMgPSBuZXcgU2V0PG51bWJlcj4oKTtcbiAgICBmb3IgKGNvbnN0IHMgb2Ygc3BpbGxzKSB7XG4gICAgICBhY3RpdmVTcGlsbHMuYWRkKHMuaWQpO1xuICAgICAgbGV0IGcgPSB0aGlzLnNwaWxsTWVzaGVzLmdldChzLmlkKTtcbiAgICAgIGlmICghZykge1xuICAgICAgICBnID0gdGhpcy5jcmVhdGVTcGlsbE1lc2gocy5raW5kKTtcbiAgICAgICAgdGhpcy5zY2VuZS5hZGQoZyk7XG4gICAgICAgIHRoaXMuc3BpbGxNZXNoZXMuc2V0KHMuaWQsIGcpO1xuICAgICAgfVxuICAgICAgZy5wb3NpdGlvbi5zZXQocy54LCAwLCBzLnopO1xuICAgICAgY29uc3QgcHVsc2UgPSAxICsgTWF0aC5zaW4odGltZSAqIDQgKyBzLmlkKSAqIDAuMDQ7XG4gICAgICBnLnNjYWxlLnNldChwdWxzZSwgMSwgcHVsc2UpO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IFtpZCwgZ10gb2YgdGhpcy5zcGlsbE1lc2hlcy5lbnRyaWVzKCkpIHtcbiAgICAgIGlmICghYWN0aXZlU3BpbGxzLmhhcyhpZCkpIHtcbiAgICAgICAgdGhpcy5zY2VuZS5yZW1vdmUoZyk7XG4gICAgICAgIHRoaXMuc3BpbGxNZXNoZXMuZGVsZXRlKGlkKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyA4LiBMaW50IFNwcml0ZXMgc3luY1xuICAgIGNvbnN0IGFjdGl2ZUxpbnQgPSBuZXcgU2V0PG51bWJlcj4oKTtcbiAgICBmb3IgKGNvbnN0IGwgb2YgbGludFNwcml0ZXMpIHtcbiAgICAgIGFjdGl2ZUxpbnQuYWRkKGwuaWQpO1xuICAgICAgbGV0IGcgPSB0aGlzLmxpbnRNZXNoZXMuZ2V0KGwuaWQpO1xuICAgICAgaWYgKCFnKSB7XG4gICAgICAgIGcgPSB0aGlzLmNsb25lVGVtcGxhdGUoJ2xpbnRfc3ByaXRlJyk7XG4gICAgICAgIHRoaXMuc2NlbmUuYWRkKGcpO1xuICAgICAgICB0aGlzLmxpbnRNZXNoZXMuc2V0KGwuaWQsIGcpO1xuICAgICAgfVxuICAgICAgY29uc3QgYm9iID0gTWF0aC5hYnMoTWF0aC5zaW4odGltZSAqIDUgKyBsLnBoYXNlKSkgKiAwLjE2O1xuICAgICAgZy5wb3NpdGlvbi5zZXQobC54LCBib2IsIGwueik7XG4gICAgICBnLnJvdGF0aW9uLnkgPSBNYXRoLnNpbih0aW1lICogMi41ICsgbC5waGFzZSkgKiAwLjQ1O1xuICAgICAgY29uc3Qgc3h6ID0gMSArIE1hdGguc2luKHRpbWUgKiA3ICsgbC5waGFzZSkgKiAwLjA2O1xuICAgICAgZy5zY2FsZS5zZXQoc3h6LCAxIC8gc3h6LCBzeHopO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IFtpZCwgZ10gb2YgdGhpcy5saW50TWVzaGVzLmVudHJpZXMoKSkge1xuICAgICAgaWYgKCFhY3RpdmVMaW50LmhhcyhpZCkpIHtcbiAgICAgICAgdGhpcy5zY2VuZS5yZW1vdmUoZyk7XG4gICAgICAgIHRoaXMubGludE1lc2hlcy5kZWxldGUoaWQpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDkuIEhpZ2hsaWdodCByaW5nLCBNYXRjaGVkIERyb3AgWm9uZSByaW5nICYgVHV0b3JpYWwgYXJyb3dcbiAgICBpZiAoaGlnaGxpZ2h0UG9zKSB7XG4gICAgICB0aGlzLnRhcmdldFJpbmcudmlzaWJsZSA9IHRydWU7XG4gICAgICB0aGlzLnRhcmdldFJpbmcucG9zaXRpb24uc2V0KGhpZ2hsaWdodFBvcy54LCAwLjA0NSwgaGlnaGxpZ2h0UG9zLnopO1xuICAgICAgY29uc3QgcHVsc2UgPSAxICsgTWF0aC5zaW4odGltZSAqIDcpICogMC4wODtcbiAgICAgIHRoaXMudGFyZ2V0UmluZy5zY2FsZS5zZXRTY2FsYXIocHVsc2UpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnRhcmdldFJpbmcudmlzaWJsZSA9IGZhbHNlO1xuICAgIH1cblxuICAgIGlmIChtYXRjaGVkWm9uZSkge1xuICAgICAgdGhpcy5tYXRjaGVkWm9uZVJpbmcudmlzaWJsZSA9IHRydWU7XG4gICAgICB0aGlzLm1hdGNoZWRab25lUmluZy5wb3NpdGlvbi5zZXQobWF0Y2hlZFpvbmUueCwgMC4wMzUsIG1hdGNoZWRab25lLnopO1xuICAgICAgKHRoaXMubWF0Y2hlZFpvbmVSaW5nLm1hdGVyaWFsIGFzIFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKS5jb2xvci5zZXQobWF0Y2hlZFpvbmUuY29sb3IpO1xuICAgICAgY29uc3QgcHVsc2UgPSAxICsgTWF0aC5zaW4odGltZSAqIDYpICogMC4xMTtcbiAgICAgIHRoaXMubWF0Y2hlZFpvbmVSaW5nLnNjYWxlLnNldFNjYWxhcihwdWxzZSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMubWF0Y2hlZFpvbmVSaW5nLnZpc2libGUgPSBmYWxzZTtcbiAgICB9XG5cbiAgICBpZiAodHV0b3JpYWxQb3MpIHtcbiAgICAgIHRoaXMudHV0b3JpYWxBcnJvdy52aXNpYmxlID0gdHJ1ZTtcbiAgICAgIHRoaXMudHV0b3JpYWxBcnJvdy5wb3NpdGlvbi5zZXQoXG4gICAgICAgIHR1dG9yaWFsUG9zLngsXG4gICAgICAgIHR1dG9yaWFsUG9zLnkgKyAxLjU1ICsgTWF0aC5zaW4odGltZSAqIDUuNSkgKiAwLjE2LFxuICAgICAgICB0dXRvcmlhbFBvcy56LFxuICAgICAgKTtcbiAgICAgIHRoaXMudHV0b3JpYWxBcnJvdy5yb3RhdGlvbi55ID0gdGltZSAqIDIuMjtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy50dXRvcmlhbEFycm93LnZpc2libGUgPSBmYWxzZTtcbiAgICB9XG5cbiAgICAvLyAxMC4gV2VhdGhlciBkcm9wcyAmIHBhcnRpY2xlIHVwZGF0ZXNcbiAgICBpZiAoXG4gICAgICB0aGlzLmFjdGl2ZVNoaWZ0ID09PSAncmFpbnknIHx8XG4gICAgICB0aGlzLmFjdGl2ZVNoaWZ0ID09PSAnbWlkbmlnaHQnIHx8XG4gICAgICB0aGlzLmFjdGl2ZVNoaWZ0ID09PSAnZnJvc3RfZG9qbycgfHxcbiAgICAgIHRoaXMuYWN0aXZlU2hpZnQgPT09ICdtaWRuaWdodF9leHByZXNzJ1xuICAgICkge1xuICAgICAgZm9yIChjb25zdCBkIG9mIHRoaXMud2VhdGhlckRyb3BzKSB7XG4gICAgICAgIGlmICh0aGlzLmFjdGl2ZVNoaWZ0ID09PSAncmFpbnknKSB7XG4gICAgICAgICAgZC5wb3NpdGlvbi55IC09IGR0ICogOC41O1xuICAgICAgICAgIGlmIChkLnBvc2l0aW9uLnkgPCAwLjEpIGQucG9zaXRpb24ueSA9IDUuODtcbiAgICAgICAgfSBlbHNlIGlmICh0aGlzLmFjdGl2ZVNoaWZ0ID09PSAnZnJvc3RfZG9qbycpIHtcbiAgICAgICAgICBkLnBvc2l0aW9uLnkgLT0gZHQgKiAxLjQ7XG4gICAgICAgICAgZC5wb3NpdGlvbi54ICs9IE1hdGguc2luKHRpbWUgKiAxLjggKyBkLnBvc2l0aW9uLnopICogZHQgKiAwLjQ7XG4gICAgICAgICAgaWYgKGQucG9zaXRpb24ueSA8IDAuMSkgZC5wb3NpdGlvbi55ID0gNS44O1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGQucG9zaXRpb24ueSArPSBNYXRoLnNpbih0aW1lICogMS42ICsgZC5wb3NpdGlvbi54KSAqIGR0ICogMC40O1xuICAgICAgICAgIGQucG9zaXRpb24ueCArPSBNYXRoLmNvcyh0aW1lICogMS4xICsgZC5wb3NpdGlvbi56KSAqIGR0ICogMC4yNTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIGZvciAobGV0IGkgPSB0aGlzLnBhcnRpY2xlcy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgcCA9IHRoaXMucGFydGljbGVzW2ldO1xuICAgICAgcC5saWZlICs9IGR0O1xuICAgICAgaWYgKHAubGlmZSA+PSBwLm1heExpZmUpIHtcbiAgICAgICAgdGhpcy5zY2VuZS5yZW1vdmUocC5tZXNoKTtcbiAgICAgICAgKHAubWVzaC5tYXRlcmlhbCBhcyBUSFJFRS5NYXRlcmlhbCkuZGlzcG9zZSgpO1xuICAgICAgICB0aGlzLnBhcnRpY2xlcy5zcGxpY2UoaSwgMSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgcC52eSArPSBwLmdyYXZpdHkgKiBkdDtcbiAgICAgIHAubWVzaC5wb3NpdGlvbi54ICs9IHAudnggKiBkdDtcbiAgICAgIHAubWVzaC5wb3NpdGlvbi55ICs9IHAudnkgKiBkdDtcbiAgICAgIHAubWVzaC5wb3NpdGlvbi56ICs9IHAudnogKiBkdDtcbiAgICAgIGNvbnN0IHROb3JtID0gcC5saWZlIC8gcC5tYXhMaWZlO1xuICAgICAgY29uc3QgcyA9IFRIUkVFLk1hdGhVdGlscy5sZXJwKHAuc2NhbGVTdGFydCwgcC5zY2FsZUVuZCwgdE5vcm0pO1xuICAgICAgcC5tZXNoLnNjYWxlLnNldFNjYWxhcihzKTtcbiAgICB9XG4gIH1cblxuICBwcm9qZWN0VG9TY3JlZW4od3g6IG51bWJlciwgd3k6IG51bWJlciwgd3o6IG51bWJlcik6IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHZpc2libGU6IGJvb2xlYW4gfSB7XG4gICAgY29uc3QgdiA9IG5ldyBUSFJFRS5WZWN0b3IzKHd4LCB3eSwgd3opO1xuICAgIHYucHJvamVjdCh0aGlzLmNhbWVyYSk7XG4gICAgY29uc3QgdyA9IHRoaXMuY2FudmFzLmNsaWVudFdpZHRoIHx8IHdpbmRvdy5pbm5lcldpZHRoO1xuICAgIGNvbnN0IGggPSB0aGlzLmNhbnZhcy5jbGllbnRIZWlnaHQgfHwgd2luZG93LmlubmVySGVpZ2h0O1xuICAgIHJldHVybiB7XG4gICAgICB4OiAodi54ICogMC41ICsgMC41KSAqIHcsXG4gICAgICB5OiAoLXYueSAqIDAuNSArIDAuNSkgKiBoLFxuICAgICAgdmlzaWJsZTogdi56IDwgMSAmJiB2LnggPj0gLTEuMSAmJiB2LnggPD0gMS4xICYmIHYueSA+PSAtMS4xICYmIHYueSA8PSAxLjEsXG4gICAgfTtcbiAgfVxuXG4gIHJlc2l6ZSgpOiB2b2lkIHtcbiAgICBjb25zdCBwYXJlbnQgPSB0aGlzLmNhbnZhcy5wYXJlbnRFbGVtZW50O1xuICAgIGNvbnN0IHcgPSBwYXJlbnQ/LmNsaWVudFdpZHRoIHx8IHdpbmRvdy5pbm5lcldpZHRoIHx8IDEyODA7XG4gICAgY29uc3QgaCA9IHBhcmVudD8uY2xpZW50SGVpZ2h0IHx8IHdpbmRvdy5pbm5lckhlaWdodCB8fCA3MjA7XG4gICAgY29uc3QgYXNwZWN0ID0gdyAvIGg7XG4gICAgdGhpcy5jYW1lcmEuYXNwZWN0ID0gYXNwZWN0O1xuICAgIHRoaXMuY2FtZXJhLmZvdiA9IGFzcGVjdCA8IDEuNiA/IE1hdGgubWluKDU0LCAzNiAqICgxLjYgLyBNYXRoLm1heCgwLjY1LCBhc3BlY3QpKSkgOiAzNjtcbiAgICB0aGlzLmNhbWVyYS51cGRhdGVQcm9qZWN0aW9uTWF0cml4KCk7XG4gICAgdGhpcy5yZW5kZXJlci5zZXRTaXplKHcsIGgsIGZhbHNlKTtcbiAgICB0aGlzLmNvbXBvc2VyLnNldFNpemUodywgaCk7XG4gIH1cblxuICByZW5kZXIoKTogdm9pZCB7XG4gICAgdGhpcy5jb21wb3Nlci5yZW5kZXIoKTtcbiAgfVxufVxuIiwgImltcG9ydCB7IFNvdW5kTWFuYWdlciB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHtcbiAgQ09MT1JfTUVUQSxcbiAgSVRFTV9NRVRBLFxuICBNT0RFX01FVEEsXG4gIFNISUZUUyxcbiAgY3JlYXRlU2VlZGVkUm5nLFxuICBnZXRDb2xvck5hbWUsXG4gIGdldEl0ZW1OYW1lLFxuICBnZXRNb2RlTmFtZSxcbiAgc2FuaXRpemVTZWVkLFxufSBmcm9tICcuL2NvbmZpZyc7XG5pbXBvcnQgeyBnZXRMYW5nLCB0LCB0ZiB9IGZyb20gJy4vaTE4bic7XG5pbXBvcnQgdHlwZSB7IEljb25OYW1lIH0gZnJvbSAnLi9pY29ucyc7XG5pbXBvcnQgeyBwb2xsSGFyZHdhcmVHYW1lcGFkIH0gZnJvbSAnLi9wbGF0Zm9ybSc7XG5pbXBvcnQgdHlwZSB7XG4gIENvbnRleHRIaW50LFxuICBDdXN0b21lck9yZGVyLFxuICBHYW1lU25hcHNob3QsXG4gIEl0ZW1LaW5kLFxuICBMYXVuZHJ5SXRlbSxcbiAgTGludFNwcml0ZVN0YXRlLFxuICBNYWNoaW5lU3RhdGUsXG4gIE9yZGVyQ29sb3IsXG4gIFNoaWZ0SWQsXG4gIFNwaWxsS2luZCxcbiAgU3BpbGxTdGF0ZSxcbiAgVHJvbGxleVN0YXRlLFxuICBVcGdyYWRlSWQsXG4gIFdhc2hNb2RlLFxuICBXb3JsZE1hcmtlckNvbnRleHQsXG59IGZyb20gJy4vdHlwZXMnO1xuaW1wb3J0IHtcbiAgYnVpbGRMYXlvdXRDb2xsaWRlcnMsXG4gIENvbGxpZGVyQm94LFxuICBEaW9yYW1hV29ybGQsXG4gIGdldFNoaWZ0TGF5b3V0LFxuICBST09NX0JPVU5EUyxcbiAgV29ybGRQb3NpdGlvbnMsXG59IGZyb20gJy4vd29ybGQnO1xuXG5leHBvcnQgaW50ZXJmYWNlIEh1ZENhbGxiYWNrcyB7XG4gIG9uSHVkVXBkYXRlKFxuICAgIHNuYXA6IEdhbWVTbmFwc2hvdCxcbiAgICBvcmRlcnM6IEN1c3RvbWVyT3JkZXJbXSxcbiAgICBpdGVtczogTGF1bmRyeUl0ZW1bXSxcbiAgICB0dXRvcmlhbFRleHQ6IHN0cmluZyB8IG51bGwsXG4gICAgY29udGV4dEhpbnQ6IENvbnRleHRIaW50IHwgbnVsbCxcbiAgKTogdm9pZDtcbiAgb25Ub2FzdCh0ZXh0OiBzdHJpbmcsIGljb24/OiBJY29uTmFtZSk6IHZvaWQ7XG4gIG9uU2hpZnRDb21wbGV0ZShyZXN1bHQ6IHtcbiAgICBzaGlmdElkOiBTaGlmdElkO1xuICAgIHNjb3JlOiBudW1iZXI7XG4gICAgY29tcGxldGVkQ291bnQ6IG51bWJlcjtcbiAgICBwZXJmZWN0Q291bnQ6IG51bWJlcjtcbiAgICBzZWVkOiBzdHJpbmc7XG4gIH0pOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBkaXN0MkQoYXg6IG51bWJlciwgYXo6IG51bWJlciwgYng6IG51bWJlciwgYno6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBNYXRoLmh5cG90KGF4IC0gYngsIGF6IC0gYnopO1xufVxuXG5mdW5jdGlvbiBkaXN0VG9BQUJCKFxuICBweDogbnVtYmVyLFxuICBwejogbnVtYmVyLFxuICBtaW5YOiBudW1iZXIsXG4gIG1heFg6IG51bWJlcixcbiAgbWluWjogbnVtYmVyLFxuICBtYXhaOiBudW1iZXIsXG4pOiBudW1iZXIge1xuICBjb25zdCBkeCA9IHB4IDwgbWluWCA/IG1pblggLSBweCA6IHB4ID4gbWF4WCA/IHB4IC0gbWF4WCA6IDA7XG4gIGNvbnN0IGR6ID0gcHogPCBtaW5aID8gbWluWiAtIHB6IDogcHogPiBtYXhaID8gcHogLSBtYXhaIDogMDtcbiAgcmV0dXJuIE1hdGguaHlwb3QoZHgsIGR6KTtcbn1cblxuZXhwb3J0IGNsYXNzIE1vbnN0ZXJXYXNoR2FtZSB7XG4gIHNjcmVlbjogJ3RpdGxlJyB8ICdwbGF5aW5nJyB8ICdnYW1lb3ZlcicgPSAndGl0bGUnO1xuICBwYXVzZWQgPSBmYWxzZTtcbiAgc2hpZnRJZDogU2hpZnRJZCA9ICdyZWd1bGFyJztcbiAgYWN0aXZlVXBncmFkZTogVXBncmFkZUlkID0gJ3R1cmJvX2NhcnQnO1xuICBzZWVkID0gJ1dBU0gyNic7XG4gIHByaXZhdGUgcm5nOiAoKSA9PiBudW1iZXIgPSBjcmVhdGVTZWVkZWRSbmcoJ1dBU0gyNicpO1xuXG4gIGxheW91dDogV29ybGRQb3NpdGlvbnMgPSBnZXRTaGlmdExheW91dCgncmVndWxhcicpO1xuICBjb2xsaWRlcnM6IENvbGxpZGVyQm94W10gPSBidWlsZExheW91dENvbGxpZGVycyh0aGlzLmxheW91dCk7XG5cbiAgc2NvcmUgPSAwO1xuICBjb21wbGV0ZWRDb3VudCA9IDA7XG4gIHBlcmZlY3RDb3VudCA9IDA7XG4gIGNvbWJvID0gMTtcbiAgY29tYm9UaW1lciA9IDA7XG4gIHRpbWVSZW1haW5pbmcgPSAyNDA7XG4gIGVsYXBzZWQgPSAwO1xuICBncmFjZU92ZXJ0aW1lID0gZmFsc2U7XG4gIGdyYWNlVGltZXIgPSAwO1xuXG4gIHR1dG9yaWFsU3RlcCA9IDA7IC8vIDAuLjQgYWN0aXZlLCA1IGRvbmVcbiAgcHJpdmF0ZSBkZWxpY2F0ZUhpbnRTaG93biA9IGZhbHNlO1xuXG4gIHBsYXllciA9IHtcbiAgICB4OiB0aGlzLmxheW91dC5wbGF5ZXJTdGFydC54LFxuICAgIHo6IHRoaXMubGF5b3V0LnBsYXllclN0YXJ0LnosXG4gICAgcm90WTogMCxcbiAgICBjYXJyeWluZ0lkOiBudWxsIGFzIG51bWJlciB8IG51bGwsXG4gICAgbW92aW5nOiBmYWxzZSxcbiAgICBzdGVwVGltZXI6IDAsXG4gIH07XG5cbiAgdHJvbGxleTogVHJvbGxleVN0YXRlID0ge1xuICAgIHg6IHRoaXMubGF5b3V0LnRyb2xsZXlTdGFydC54LFxuICAgIHo6IHRoaXMubGF5b3V0LnRyb2xsZXlTdGFydC56LFxuICAgIHJvdFk6IDAsXG4gICAgYXR0YWNoZWQ6IGZhbHNlLFxuICAgIGl0ZW1JZHM6IFtdLFxuICAgIG1heENhcGFjaXR5OiAzLFxuICB9O1xuXG4gIG1hY2hpbmVzOiBNYWNoaW5lU3RhdGVbXSA9IFtdO1xuICBpdGVtczogTGF1bmRyeUl0ZW1bXSA9IFtdO1xuICBvcmRlcnM6IEN1c3RvbWVyT3JkZXJbXSA9IFtdO1xuICBzcGlsbHM6IFNwaWxsU3RhdGVbXSA9IFtdO1xuICBsaW50U3ByaXRlczogTGludFNwcml0ZVN0YXRlW10gPSBbXTtcbiAgdGFibGVJdGVtSWRzOiBudW1iZXJbXSA9IFtdO1xuXG4gIHByaXZhdGUgbmV4dElkID0gMTtcbiAgcHJpdmF0ZSBzcGF3blRpbWVyID0gMDtcbiAgcHJpdmF0ZSBydW5hd2F5Q2hlY2tUaW1lciA9IDA7XG4gIHByaXZhdGUgbGludFNwYXduVGltZXIgPSAwO1xuICBwcml2YXRlIGtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgcHJpdmF0ZSBmb2xkVGltZXJzID0gbmV3IE1hcDxudW1iZXIsIG51bWJlcj4oKTtcblxuICBjb25zdHJ1Y3RvcihcbiAgICBwdWJsaWMgcmVhZG9ubHkgd29ybGQ6IERpb3JhbWFXb3JsZCxcbiAgICBwdWJsaWMgcmVhZG9ubHkgYXVkaW86IFNvdW5kTWFuYWdlcixcbiAgICBwcml2YXRlIHJlYWRvbmx5IGh1ZDogSHVkQ2FsbGJhY2tzLFxuICApIHtcbiAgICB0aGlzLmluaXRNYWNoaW5lcygpO1xuICAgIHRoaXMuYmluZElucHV0KCk7XG4gIH1cblxuICBwcml2YXRlIHJlc29sdmVDaXJjbGVDb2xsaXNpb24oeDogbnVtYmVyLCB6OiBudW1iZXIsIHJhZGl1czogbnVtYmVyLCBjb2xsaWRlTGludCA9IHRydWUpOiB7IHg6IG51bWJlcjsgejogbnVtYmVyIH0ge1xuICAgIGxldCBueCA9IE1hdGgubWF4KFJPT01fQk9VTkRTLm1pblggKyByYWRpdXMsIE1hdGgubWluKFJPT01fQk9VTkRTLm1heFggLSByYWRpdXMsIHgpKTtcbiAgICBsZXQgbnogPSBNYXRoLm1heChST09NX0JPVU5EUy5taW5aICsgcmFkaXVzLCBNYXRoLm1pbihST09NX0JPVU5EUy5tYXhaIC0gcmFkaXVzLCB6KSk7XG5cbiAgICBmb3IgKGxldCBwYXNzID0gMDsgcGFzcyA8IDI7IHBhc3MrKykge1xuICAgICAgZm9yIChjb25zdCBib3ggb2YgdGhpcy5jb2xsaWRlcnMpIHtcbiAgICAgICAgY29uc3QgY2xvc2VzdFggPSBNYXRoLm1heChib3gubWluWCwgTWF0aC5taW4obngsIGJveC5tYXhYKSk7XG4gICAgICAgIGNvbnN0IGNsb3Nlc3RaID0gTWF0aC5tYXgoYm94Lm1pblosIE1hdGgubWluKG56LCBib3gubWF4WikpO1xuICAgICAgICBjb25zdCBkeCA9IG54IC0gY2xvc2VzdFg7XG4gICAgICAgIGNvbnN0IGR6ID0gbnogLSBjbG9zZXN0WjtcbiAgICAgICAgY29uc3QgZDIgPSBkeCAqIGR4ICsgZHogKiBkejtcbiAgICAgICAgaWYgKGQyIDwgcmFkaXVzICogcmFkaXVzKSB7XG4gICAgICAgICAgY29uc3QgZCA9IE1hdGguc3FydChkMik7XG4gICAgICAgICAgaWYgKGQgPiAwLjAwMDEpIHtcbiAgICAgICAgICAgIGNvbnN0IHB1c2ggPSByYWRpdXMgLSBkO1xuICAgICAgICAgICAgbnggKz0gKGR4IC8gZCkgKiBwdXNoO1xuICAgICAgICAgICAgbnogKz0gKGR6IC8gZCkgKiBwdXNoO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBjb25zdCBwZW5MID0gTWF0aC5hYnMobnggLSBib3gubWluWCk7XG4gICAgICAgICAgICBjb25zdCBwZW5SID0gTWF0aC5hYnMoYm94Lm1heFggLSBueCk7XG4gICAgICAgICAgICBjb25zdCBwZW5UID0gTWF0aC5hYnMobnogLSBib3gubWluWik7XG4gICAgICAgICAgICBjb25zdCBwZW5CID0gTWF0aC5hYnMoYm94Lm1heFogLSBueik7XG4gICAgICAgICAgICBjb25zdCBtaW5QZW4gPSBNYXRoLm1pbihwZW5MLCBwZW5SLCBwZW5ULCBwZW5CKTtcbiAgICAgICAgICAgIGlmIChtaW5QZW4gPT09IHBlbkwpIG54ID0gYm94Lm1pblggLSByYWRpdXM7XG4gICAgICAgICAgICBlbHNlIGlmIChtaW5QZW4gPT09IHBlblIpIG54ID0gYm94Lm1heFggKyByYWRpdXM7XG4gICAgICAgICAgICBlbHNlIGlmIChtaW5QZW4gPT09IHBlblQpIG56ID0gYm94Lm1pblogLSByYWRpdXM7XG4gICAgICAgICAgICBlbHNlIG56ID0gYm94Lm1heFogKyByYWRpdXM7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICBpZiAoY29sbGlkZUxpbnQpIHtcbiAgICAgICAgZm9yIChjb25zdCBsIG9mIHRoaXMubGludFNwcml0ZXMpIHtcbiAgICAgICAgICBjb25zdCBkeCA9IG54IC0gbC54O1xuICAgICAgICAgIGNvbnN0IGR6ID0gbnogLSBsLno7XG4gICAgICAgICAgY29uc3QgbWluRCA9IHJhZGl1cyArIGwucmFkaXVzO1xuICAgICAgICAgIGNvbnN0IGQgPSBNYXRoLmh5cG90KGR4LCBkeik7XG4gICAgICAgICAgaWYgKGQgPCBtaW5EICYmIGQgPiAwLjAwMDEpIHtcbiAgICAgICAgICAgIGNvbnN0IHB1c2ggPSBtaW5EIC0gZDtcbiAgICAgICAgICAgIG54ICs9IChkeCAvIGQpICogcHVzaDtcbiAgICAgICAgICAgIG56ICs9IChkeiAvIGQpICogcHVzaDtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIHsgeDogbngsIHo6IG56IH07XG4gIH1cblxuICBwcml2YXRlIGluaXRNYWNoaW5lcygpOiB2b2lkIHtcbiAgICB0aGlzLm1hY2hpbmVzID0gW107XG4gICAgdGhpcy5sYXlvdXQud2FzaGVycy5mb3JFYWNoKChwLCBpKSA9PiB7XG4gICAgICB0aGlzLm1hY2hpbmVzLnB1c2goe1xuICAgICAgICBpZDogaSxcbiAgICAgICAga2luZDogJ3dhc2hlcicsXG4gICAgICAgIHg6IHAueCxcbiAgICAgICAgejogcC56LFxuICAgICAgICBtb2RlOiAnc3RhbmRhcmQnLFxuICAgICAgICBpdGVtSWQ6IG51bGwsXG4gICAgICAgIHByb2dyZXNzOiAwLFxuICAgICAgICBkdXJhdGlvbjogNS41LFxuICAgICAgICBydW5uaW5nOiBmYWxzZSxcbiAgICAgICAgZG9uZTogZmFsc2UsXG4gICAgICAgIG1pc21hdGNoR3JhY2U6IDAsXG4gICAgICAgIGRydW1BbmdsZTogMCxcbiAgICAgICAgZm9hbUJ1cnN0VHJpZ2dlcmVkOiBmYWxzZSxcbiAgICAgIH0pO1xuICAgIH0pO1xuICAgIHRoaXMubGF5b3V0LmRyeWVycy5mb3JFYWNoKChwLCBpKSA9PiB7XG4gICAgICB0aGlzLm1hY2hpbmVzLnB1c2goe1xuICAgICAgICBpZDogMTAgKyBpLFxuICAgICAgICBraW5kOiAnZHJ5ZXInLFxuICAgICAgICB4OiBwLngsXG4gICAgICAgIHo6IHAueixcbiAgICAgICAgbW9kZTogJ3N0YW5kYXJkJyxcbiAgICAgICAgaXRlbUlkOiBudWxsLFxuICAgICAgICBwcm9ncmVzczogMCxcbiAgICAgICAgZHVyYXRpb246IDUuNSxcbiAgICAgICAgcnVubmluZzogZmFsc2UsXG4gICAgICAgIGRvbmU6IGZhbHNlLFxuICAgICAgICBtaXNtYXRjaEdyYWNlOiAwLFxuICAgICAgICBkcnVtQW5nbGU6IDAsXG4gICAgICAgIGZvYW1CdXJzdFRyaWdnZXJlZDogZmFsc2UsXG4gICAgICB9KTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZElucHV0KCk6IHZvaWQge1xuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrRnJvbUdlc3R1cmUoKTtcbiAgICAgIGNvbnN0IGNvZGUgPSBlLmNvZGU7XG4gICAgICBjb25zdCBrZXkgPSBlLmtleS50b0xvd2VyQ2FzZSgpO1xuICAgICAgaWYgKFsnQXJyb3dVcCcsICdBcnJvd0Rvd24nLCAnQXJyb3dMZWZ0JywgJ0Fycm93UmlnaHQnLCAnU3BhY2UnXS5pbmNsdWRlcyhjb2RlKSkge1xuICAgICAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJykgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgfVxuICAgICAgdGhpcy5rZXlzLmFkZChrZXkpO1xuICAgICAgdGhpcy5rZXlzLmFkZChjb2RlKTtcblxuICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycgJiYgIXRoaXMucGF1c2VkICYmICFlLnJlcGVhdCkge1xuICAgICAgICBpZiAoa2V5ID09PSAnZScgfHwgY29kZSA9PT0gJ0tleUUnKSB7XG4gICAgICAgICAgdGhpcy5oYW5kbGVQaWNrRHJvcCgpO1xuICAgICAgICB9IGVsc2UgaWYgKGtleSA9PT0gJ2YnIHx8IGNvZGUgPT09ICdLZXlGJykge1xuICAgICAgICAgIHRoaXMuaGFuZGxlQWN0aW9uKCk7XG4gICAgICAgIH0gZWxzZSBpZiAoa2V5ID09PSAncicgfHwgY29kZSA9PT0gJ0tleVInKSB7XG4gICAgICAgICAgdGhpcy5yZWNvdmVySXRlbXMoKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0pO1xuXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleXVwJywgKGUpID0+IHtcbiAgICAgIHRoaXMua2V5cy5kZWxldGUoZS5rZXkudG9Mb3dlckNhc2UoKSk7XG4gICAgICB0aGlzLmtleXMuZGVsZXRlKGUuY29kZSk7XG4gICAgfSk7XG5cbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcignYmx1cicsICgpID0+IHtcbiAgICAgIHRoaXMua2V5cy5jbGVhcigpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJldmlld1NoaWZ0T25UaXRsZShzaGlmdElkOiBTaGlmdElkKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAndGl0bGUnKSByZXR1cm47XG4gICAgdGhpcy5zaGlmdElkID0gc2hpZnRJZDtcbiAgICB0aGlzLmxheW91dCA9IGdldFNoaWZ0TGF5b3V0KHNoaWZ0SWQpO1xuICAgIHRoaXMuY29sbGlkZXJzID0gYnVpbGRMYXlvdXRDb2xsaWRlcnModGhpcy5sYXlvdXQpO1xuICAgIHRoaXMucGxheWVyLnggPSB0aGlzLmxheW91dC5wbGF5ZXJTdGFydC54O1xuICAgIHRoaXMucGxheWVyLnogPSB0aGlzLmxheW91dC5wbGF5ZXJTdGFydC56O1xuICAgIHRoaXMudHJvbGxleS54ID0gdGhpcy5sYXlvdXQudHJvbGxleVN0YXJ0Lng7XG4gICAgdGhpcy50cm9sbGV5LnogPSB0aGlzLmxheW91dC50cm9sbGV5U3RhcnQuejtcbiAgICB0aGlzLmluaXRNYWNoaW5lcygpO1xuICAgIHRoaXMud29ybGQucmVidWlsZFNoaWZ0TGF5b3V0KHNoaWZ0SWQpO1xuICAgIHRoaXMud29ybGQuYXBwbHlTaGlmdEF0bW9zcGhlcmUoc2hpZnRJZCk7XG4gIH1cblxuICBzdGFydFNoaWZ0KHNoaWZ0SWQ6IFNoaWZ0SWQsIHVwZ3JhZGU6IFVwZ3JhZGVJZCwgc2VlZElucHV0OiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLnNoaWZ0SWQgPSBzaGlmdElkO1xuICAgIHRoaXMuYWN0aXZlVXBncmFkZSA9IHVwZ3JhZGU7XG4gICAgdGhpcy5zZWVkID0gc2FuaXRpemVTZWVkKHNlZWRJbnB1dCk7XG4gICAgdGhpcy5ybmcgPSBjcmVhdGVTZWVkZWRSbmcoYCR7dGhpcy5zZWVkfV8ke3NoaWZ0SWR9YCk7XG5cbiAgICB0aGlzLmxheW91dCA9IGdldFNoaWZ0TGF5b3V0KHNoaWZ0SWQpO1xuICAgIHRoaXMuY29sbGlkZXJzID0gYnVpbGRMYXlvdXRDb2xsaWRlcnModGhpcy5sYXlvdXQpO1xuXG4gICAgY29uc3QgY2ZnID0gU0hJRlRTW3NoaWZ0SWRdO1xuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gICAgdGhpcy5zY29yZSA9IDA7XG4gICAgdGhpcy5jb21wbGV0ZWRDb3VudCA9IDA7XG4gICAgdGhpcy5wZXJmZWN0Q291bnQgPSAwO1xuICAgIHRoaXMuY29tYm8gPSAxO1xuICAgIHRoaXMuY29tYm9UaW1lciA9IDA7XG4gICAgdGhpcy50aW1lUmVtYWluaW5nID0gY2ZnLmR1cmF0aW9uU2VjO1xuICAgIHRoaXMuZWxhcHNlZCA9IDA7XG4gICAgdGhpcy5ncmFjZU92ZXJ0aW1lID0gZmFsc2U7XG4gICAgdGhpcy5ncmFjZVRpbWVyID0gMDtcbiAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IHNoaWZ0SWQgPT09ICdyZWd1bGFyJyA/IDAgOiA1O1xuICAgIHRoaXMuZGVsaWNhdGVIaW50U2hvd24gPSBmYWxzZTtcblxuICAgIHRoaXMucGxheWVyLnggPSB0aGlzLmxheW91dC5wbGF5ZXJTdGFydC54O1xuICAgIHRoaXMucGxheWVyLnogPSB0aGlzLmxheW91dC5wbGF5ZXJTdGFydC56O1xuICAgIHRoaXMucGxheWVyLnJvdFkgPSAwO1xuICAgIHRoaXMucGxheWVyLmNhcnJ5aW5nSWQgPSBudWxsO1xuICAgIHRoaXMucGxheWVyLm1vdmluZyA9IGZhbHNlO1xuXG4gICAgdGhpcy50cm9sbGV5ID0ge1xuICAgICAgeDogdGhpcy5sYXlvdXQudHJvbGxleVN0YXJ0LngsXG4gICAgICB6OiB0aGlzLmxheW91dC50cm9sbGV5U3RhcnQueixcbiAgICAgIHJvdFk6IDAsXG4gICAgICBhdHRhY2hlZDogZmFsc2UsXG4gICAgICBpdGVtSWRzOiBbXSxcbiAgICAgIG1heENhcGFjaXR5OiB1cGdyYWRlID09PSAndHVyYm9fY2FydCcgPyA0IDogMyxcbiAgICB9O1xuXG4gICAgdGhpcy5pdGVtcyA9IFtdO1xuICAgIHRoaXMub3JkZXJzID0gW107XG4gICAgdGhpcy5zcGlsbHMgPSBbXTtcbiAgICB0aGlzLmxpbnRTcHJpdGVzID0gW107XG4gICAgdGhpcy50YWJsZUl0ZW1JZHMgPSBbXTtcbiAgICB0aGlzLmZvbGRUaW1lcnMuY2xlYXIoKTtcbiAgICB0aGlzLm5leHRJZCA9IDE7XG4gICAgdGhpcy5pbml0TWFjaGluZXMoKTtcblxuICAgIHRoaXMud29ybGQucmVidWlsZFNoaWZ0TGF5b3V0KHNoaWZ0SWQpO1xuICAgIHRoaXMud29ybGQuYXBwbHlTaGlmdEF0bW9zcGhlcmUoc2hpZnRJZCk7XG5cbiAgICB0aGlzLnNwYXduT3JkZXIodHJ1ZSk7XG4gICAgaWYgKHNoaWZ0SWQgIT09ICdyZWd1bGFyJykge1xuICAgICAgdGhpcy5zcGF3bk9yZGVyKGZhbHNlKTtcbiAgICB9XG4gICAgdGhpcy5zcGF3blRpbWVyID0gY2ZnLnNwYXduSW50ZXJ2YWxTZWMgKiAwLjcyO1xuICAgIHRoaXMucnVuYXdheUNoZWNrVGltZXIgPSA2LjA7XG4gICAgdGhpcy5saW50U3Bhd25UaW1lciA9IGNmZy5saW50U3ByaXRlSW50ZXJ2YWxTZWMgPiAwID8gTWF0aC5taW4oMTQsIGNmZy5saW50U3ByaXRlSW50ZXJ2YWxTZWMgKiAwLjQ1KSA6IDk5OTk7XG4gICAgdGhpcy5lbWl0SHVkKCk7XG4gIH1cblxuICByZXR1cm5Ub1RpdGxlKCk6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuID0gJ3RpdGxlJztcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuaXRlbXMgPSBbXTtcbiAgICB0aGlzLm9yZGVycyA9IFtdO1xuICAgIHRoaXMuc3BpbGxzID0gW107XG4gICAgdGhpcy5saW50U3ByaXRlcyA9IFtdO1xuICAgIHRoaXMudGFibGVJdGVtSWRzID0gW107XG4gICAgdGhpcy5wbGF5ZXIuY2FycnlpbmdJZCA9IG51bGw7XG4gICAgdGhpcy50cm9sbGV5LmF0dGFjaGVkID0gZmFsc2U7XG4gICAgdGhpcy50cm9sbGV5Lml0ZW1JZHMgPSBbXTtcbiAgICB0aGlzLmluaXRNYWNoaW5lcygpO1xuICAgIHRoaXMud29ybGQuYXBwbHlTaGlmdEF0bW9zcGhlcmUodGhpcy5zaGlmdElkKTtcbiAgfVxuXG4gIHJlZnJlc2hMb2NhbGl6YXRpb24oKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgIHRoaXMuZW1pdEh1ZCgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcGlja1dlaWdodGVkSXRlbUtpbmQod2VpZ2h0czogUGFydGlhbDxSZWNvcmQ8SXRlbUtpbmQsIG51bWJlcj4+KTogSXRlbUtpbmQge1xuICAgIGNvbnN0IGVudHJpZXMgPSBPYmplY3QuZW50cmllcyh3ZWlnaHRzKSBhcyBBcnJheTxbSXRlbUtpbmQsIG51bWJlcl0+O1xuICAgIGNvbnN0IHRvdGFsID0gZW50cmllcy5yZWR1Y2UoKGFjYywgWywgd10pID0+IGFjYyArIHcsIDApO1xuICAgIGxldCByID0gdGhpcy5ybmcoKSAqIHRvdGFsO1xuICAgIGZvciAoY29uc3QgW2ssIHddIG9mIGVudHJpZXMpIHtcbiAgICAgIHIgLT0gdztcbiAgICAgIGlmIChyIDw9IDApIHJldHVybiBrO1xuICAgIH1cbiAgICByZXR1cm4gZW50cmllc1swXT8uWzBdID8/ICdzaGlydCc7XG4gIH1cblxuICBwcml2YXRlIHNwYXduT3JkZXIoaXNGaXJzdDogYm9vbGVhbik6IHZvaWQge1xuICAgIGNvbnN0IGNmZyA9IFNISUZUU1t0aGlzLnNoaWZ0SWRdO1xuICAgIGlmICh0aGlzLm9yZGVycy5sZW5ndGggPj0gY2ZnLm1heFF1ZXVlKSByZXR1cm47XG5cbiAgICBjb25zdCB1c2VkU2xvdHMgPSBuZXcgU2V0KHRoaXMub3JkZXJzLm1hcCgobykgPT4gby5zbG90SW5kZXgpKTtcbiAgICBjb25zdCBmcmVlU2xvdCA9IFswLCAxLCAyXS5maW5kKChzKSA9PiAhdXNlZFNsb3RzLmhhcyhzKSk7XG4gICAgaWYgKGZyZWVTbG90ID09PSB1bmRlZmluZWQpIHJldHVybjtcblxuICAgIGNvbnN0IGNvbG9yczogT3JkZXJDb2xvcltdID0gWydtaW50JywgJ3BpbmsnLCAneWVsbG93J107XG4gICAgbGV0IGtpbmQ6IEl0ZW1LaW5kID0gJ3NoaXJ0JztcbiAgICBsZXQgcmVxdWlyZWRNb2RlOiBXYXNoTW9kZSA9ICdzdGFuZGFyZCc7XG4gICAgbGV0IGNvbG9yOiBPcmRlckNvbG9yID0gY29sb3JzW01hdGguZmxvb3IodGhpcy5ybmcoKSAqIGNvbG9ycy5sZW5ndGgpXTtcblxuICAgIGlmIChpc0ZpcnN0ICYmIHRoaXMuc2hpZnRJZCA9PT0gJ3JlZ3VsYXInKSB7XG4gICAgICBraW5kID0gJ3NoaXJ0JztcbiAgICAgIHJlcXVpcmVkTW9kZSA9ICdzdGFuZGFyZCc7XG4gICAgICBjb2xvciA9ICdtaW50JztcbiAgICB9IGVsc2UgaWYgKGlzRmlyc3QgJiYgdGhpcy5zaGlmdElkID09PSAnZHllX3dvcmtzaG9wJykge1xuICAgICAga2luZCA9ICdjbG9hayc7XG4gICAgICByZXF1aXJlZE1vZGUgPSAnc3RhbmRhcmQnO1xuICAgIH0gZWxzZSBpZiAoaXNGaXJzdCAmJiB0aGlzLnNoaWZ0SWQgPT09ICdtdWRyb29tJykge1xuICAgICAga2luZCA9ICdib290cyc7XG4gICAgICByZXF1aXJlZE1vZGUgPSAnc3RhbmRhcmQnO1xuICAgIH0gZWxzZSBpZiAoaXNGaXJzdCAmJiB0aGlzLnNoaWZ0SWQgPT09ICdmcm9zdF9kb2pvJykge1xuICAgICAga2luZCA9ICdzY2FyZic7XG4gICAgICByZXF1aXJlZE1vZGUgPSAnZGVsaWNhdGUnO1xuICAgIH0gZWxzZSBpZiAoaXNGaXJzdCAmJiB0aGlzLnNoaWZ0SWQgPT09ICdtaWRuaWdodF9leHByZXNzJykge1xuICAgICAga2luZCA9ICd1bmlmb3JtJztcbiAgICAgIHJlcXVpcmVkTW9kZSA9ICdzdGFuZGFyZCc7XG4gICAgfSBlbHNlIHtcbiAgICAgIGtpbmQgPSB0aGlzLnBpY2tXZWlnaHRlZEl0ZW1LaW5kKGNmZy5pdGVtV2VpZ2h0cyk7XG4gICAgICBpZiAoa2luZCA9PT0gJ3NjYXJmJykge1xuICAgICAgICByZXF1aXJlZE1vZGUgPSAnZGVsaWNhdGUnO1xuICAgICAgfSBlbHNlIGlmIChraW5kID09PSAncmFpbmNvYXQnIHx8IGtpbmQgPT09ICdib290cycgfHwga2luZCA9PT0gJ3F1aWx0Jykge1xuICAgICAgICByZXF1aXJlZE1vZGUgPSAnc3RhbmRhcmQnO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgcmVxdWlyZWRNb2RlID0gdGhpcy5ybmcoKSA8IGNmZy5kZWxpY2F0ZUNoYW5jZSA/ICdkZWxpY2F0ZScgOiAnc3RhbmRhcmQnO1xuICAgICAgfVxuICAgIH1cblxuICAgIGNvbnN0IG5lZWRzU29ydCA9IGtpbmQgPT09ICdjbG9haycgJiYgdGhpcy5sYXlvdXQuc29ydEJhc2tldCAhPT0gbnVsbDtcbiAgICBjb25zdCBuZWVkc0JydXNoID0ga2luZCA9PT0gJ2Jvb3RzJyAmJiB0aGlzLmxheW91dC5icnVzaFN0YXRpb24gIT09IG51bGw7XG4gICAgY29uc3QgZm9hbXkgPSBraW5kID09PSAncGx1c2gnO1xuICAgIGNvbnN0IGV4cHJlc3NNYXggPSBraW5kID09PSAndW5pZm9ybScgPyA0MiA6IDA7XG5cbiAgICBjb25zdCBtb25zdGVyUG9vbCA9IGNmZy5tb25zdGVyUG9vbDtcbiAgICBsZXQgbW9uc3RlclZhcmlhbnQgPSBtb25zdGVyUG9vbFtNYXRoLmZsb29yKHRoaXMucm5nKCkgKiBtb25zdGVyUG9vbC5sZW5ndGgpXTtcbiAgICBpZiAoaXNGaXJzdCAmJiB0aGlzLnNoaWZ0SWQgPT09ICdkeWVfd29ya3Nob3AnKSBtb25zdGVyVmFyaWFudCA9ICdjaGFtZWxlb24nO1xuICAgIGlmIChpc0ZpcnN0ICYmIHRoaXMuc2hpZnRJZCA9PT0gJ211ZHJvb20nKSBtb25zdGVyVmFyaWFudCA9ICdvZ3JlJztcbiAgICBpZiAoaXNGaXJzdCAmJiB0aGlzLnNoaWZ0SWQgPT09ICdmcm9zdF9kb2pvJykgbW9uc3RlclZhcmlhbnQgPSAneWV0aSc7XG5cbiAgICBjb25zdCBvcmRlcklkID0gdGhpcy5uZXh0SWQrKztcbiAgICBjb25zdCBpdGVtSWQgPSB0aGlzLm5leHRJZCsrO1xuICAgIGNvbnN0IHNwb3QgPSB0aGlzLmxheW91dC5jb3VudGVyU3BvdHNbZnJlZVNsb3RdO1xuXG4gICAgY29uc3QgaXRlbTogTGF1bmRyeUl0ZW0gPSB7XG4gICAgICBpZDogaXRlbUlkLFxuICAgICAga2luZCxcbiAgICAgIHJlcXVpcmVkTW9kZSxcbiAgICAgIGNvbG9yLFxuICAgICAgc3RhZ2U6ICdkaXJ0eScsXG4gICAgICB4OiBzcG90LngsXG4gICAgICB5OiAxLjA1LFxuICAgICAgejogc3BvdC56LFxuICAgICAgdng6IDAsXG4gICAgICB2ejogMCxcbiAgICAgIHJvdFk6IDAsXG4gICAgICBob2xkZXI6ICdjb3VudGVyJyxcbiAgICAgIGhvbGRlckluZGV4OiBmcmVlU2xvdCxcbiAgICAgIHNocnVuazogZmFsc2UsXG4gICAgICBuZWVkc1NvcnQsXG4gICAgICBzb3J0ZWQ6ICFuZWVkc1NvcnQsXG4gICAgICBzdGFpbmVkOiBmYWxzZSxcbiAgICAgIG5lZWRzQnJ1c2gsXG4gICAgICBicnVzaGVkOiAhbmVlZHNCcnVzaCxcbiAgICAgIGZvYW15LFxuICAgICAgZXhwcmVzc1RpbWVyOiBleHByZXNzTWF4LFxuICAgICAgZXhwcmVzc01heCxcbiAgICAgIHJ1bmF3YXlUaW1lcjpcbiAgICAgICAga2luZCA9PT0gJ3NvY2snICYmICEoaXNGaXJzdCAmJiB0aGlzLnNoaWZ0SWQgPT09ICdyZWd1bGFyJykgPyA4ICsgdGhpcy5ybmcoKSAqIDEwIDogOTk5OSxcbiAgICAgIGhvcFBoYXNlOiAwLFxuICAgICAgb3JkZXJJZCxcbiAgICB9O1xuXG4gICAgY29uc3Qgb3JkZXI6IEN1c3RvbWVyT3JkZXIgPSB7XG4gICAgICBpZDogb3JkZXJJZCxcbiAgICAgIG1vbnN0ZXJWYXJpYW50LFxuICAgICAgY29sb3IsXG4gICAgICBpdGVtSWQsXG4gICAgICBraW5kLFxuICAgICAgcmVxdWlyZWRNb2RlLFxuICAgICAgbmVlZHNTb3J0LFxuICAgICAgbmVlZHNCcnVzaCxcbiAgICAgIGV4cHJlc3NNYXgsXG4gICAgICBzbG90SW5kZXg6IGZyZWVTbG90LFxuICAgICAgcGF0aWVuY2U6IDEwMCxcbiAgICAgIG1heFBhdGllbmNlOiAxMDAsXG4gICAgICBoYXBweVRpbWVyOiAwLFxuICAgICAgbGVhdmluZzogZmFsc2UsXG4gICAgfTtcblxuICAgIHRoaXMuaXRlbXMucHVzaChpdGVtKTtcbiAgICB0aGlzLm9yZGVycy5wdXNoKG9yZGVyKTtcblxuICAgIGlmIChyZXF1aXJlZE1vZGUgPT09ICdkZWxpY2F0ZScgJiYgIXRoaXMuZGVsaWNhdGVIaW50U2hvd24pIHtcbiAgICAgIHRoaXMuZGVsaWNhdGVIaW50U2hvd24gPSB0cnVlO1xuICAgICAgdGhpcy5odWQub25Ub2FzdCh0KCd0b2FzdERlbGljYXRlSW50cm8nKSwgJ2RlbGljYXRlJyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzcGF3blNwaWxsKGtpbmQ6IFNwaWxsS2luZCwgeDogbnVtYmVyLCB6OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zcGlsbHMubGVuZ3RoID49IDQpIHJldHVybjtcbiAgICBjb25zdCBzYWZlID0gdGhpcy5yZXNvbHZlQ2lyY2xlQ29sbGlzaW9uKHgsIHosIDAuNSwgZmFsc2UpO1xuICAgIHRoaXMuc3BpbGxzLnB1c2goe1xuICAgICAgaWQ6IHRoaXMubmV4dElkKyssXG4gICAgICBraW5kLFxuICAgICAgeDogc2FmZS54LFxuICAgICAgejogc2FmZS56LFxuICAgICAgcmFkaXVzOiAwLjg1LFxuICAgICAgYWdlOiAwLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkxpbnRTcHJpdGUoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMubGludFNwcml0ZXMubGVuZ3RoID49IDIgfHwgdGhpcy5sYXlvdXQubGludFNwYXducy5sZW5ndGggPT09IDApIHJldHVybjtcbiAgICBjb25zdCBjYW5kaWRhdGVzID0gdGhpcy5sYXlvdXQubGludFNwYXducy5maWx0ZXIoXG4gICAgICAoc3ApID0+XG4gICAgICAgIGRpc3QyRChzcC54LCBzcC56LCB0aGlzLnBsYXllci54LCB0aGlzLnBsYXllci56KSA+IDEuOCAmJlxuICAgICAgICAhdGhpcy5saW50U3ByaXRlcy5zb21lKChsKSA9PiBkaXN0MkQobC5iYXNlWCwgbC5iYXNlWiwgc3AueCwgc3AueikgPCAxLjIpLFxuICAgICk7XG4gICAgaWYgKGNhbmRpZGF0ZXMubGVuZ3RoID09PSAwKSByZXR1cm47XG4gICAgY29uc3Qgc3AgPSBjYW5kaWRhdGVzW01hdGguZmxvb3IodGhpcy5ybmcoKSAqIGNhbmRpZGF0ZXMubGVuZ3RoKV07XG4gICAgdGhpcy5saW50U3ByaXRlcy5wdXNoKHtcbiAgICAgIGlkOiB0aGlzLm5leHRJZCsrLFxuICAgICAgeDogc3AueCxcbiAgICAgIHo6IHNwLnosXG4gICAgICBiYXNlWDogc3AueCxcbiAgICAgIGJhc2VaOiBzcC56LFxuICAgICAgcGhhc2U6IHRoaXMucm5nKCkgKiBNYXRoLlBJICogMixcbiAgICAgIHJhZGl1czogMC42MixcbiAgICB9KTtcbiAgICB0aGlzLmF1ZGlvLnBsYXkoJ3dhcm5pbmcnKTtcbiAgICB0aGlzLndvcmxkLnNwYXduUGFydGljbGVzKHNwLngsIDAuNiwgc3AueiwgMHhjN2JlZDYsIDEwLCAyLjAsIC0yLjUpO1xuICAgIHRoaXMuaHVkLm9uVG9hc3QodCgndG9hc3RMaW50U3Bhd24nKSwgJ2xpbnRfc3ByaXRlJyk7XG4gIH1cblxuICBwcml2YXRlIGdldEl0ZW0oaWQ6IG51bWJlciB8IG51bGwpOiBMYXVuZHJ5SXRlbSB8IHVuZGVmaW5lZCB7XG4gICAgaWYgKGlkID09PSBudWxsKSByZXR1cm4gdW5kZWZpbmVkO1xuICAgIHJldHVybiB0aGlzLml0ZW1zLmZpbmQoKGl0KSA9PiBpdC5pZCA9PT0gaWQpO1xuICB9XG5cbiAgcHJpdmF0ZSBmaW5kTmVhcmVzdE1hY2hpbmUobWF4RWRnZURpc3QgPSAxLjE4KTogTWFjaGluZVN0YXRlIHwgbnVsbCB7XG4gICAgbGV0IGJlc3Q6IE1hY2hpbmVTdGF0ZSB8IG51bGwgPSBudWxsO1xuICAgIGxldCBiZXN0Q2VudGVyRGlzdCA9IEluZmluaXR5O1xuICAgIGZvciAoY29uc3QgbSBvZiB0aGlzLm1hY2hpbmVzKSB7XG4gICAgICBjb25zdCBlZGdlRCA9IGRpc3RUb0FBQkIodGhpcy5wbGF5ZXIueCwgdGhpcy5wbGF5ZXIueiwgbS54IC0gMC43MiwgbS54ICsgMC43MiwgbS56IC0gMC43MiwgbS56ICsgMC43Mik7XG4gICAgICBpZiAoZWRnZUQgPCBtYXhFZGdlRGlzdCkge1xuICAgICAgICBjb25zdCBjZW50ZXJEID0gZGlzdDJEKHRoaXMucGxheWVyLngsIHRoaXMucGxheWVyLnosIG0ueCwgbS56KTtcbiAgICAgICAgaWYgKGNlbnRlckQgPCBiZXN0Q2VudGVyRGlzdCkge1xuICAgICAgICAgIGJlc3RDZW50ZXJEaXN0ID0gY2VudGVyRDtcbiAgICAgICAgICBiZXN0ID0gbTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gYmVzdDtcbiAgfVxuXG4gIHByaXZhdGUgZmluZE5lYXJlc3RSYWNrKG1heEVkZ2VEaXN0ID0gMS4zMik6ICh0eXBlb2YgdGhpcy5sYXlvdXQucmFja3MpW251bWJlcl0gfCBudWxsIHtcbiAgICBsZXQgYmVzdDogKHR5cGVvZiB0aGlzLmxheW91dC5yYWNrcylbbnVtYmVyXSB8IG51bGwgPSBudWxsO1xuICAgIGxldCBiZXN0Q2VudGVyRGlzdCA9IEluZmluaXR5O1xuICAgIGZvciAoY29uc3QgciBvZiB0aGlzLmxheW91dC5yYWNrcykge1xuICAgICAgY29uc3QgZWRnZUQgPSBkaXN0VG9BQUJCKHRoaXMucGxheWVyLngsIHRoaXMucGxheWVyLnosIHIueCAtIDAuNzIsIHIueCArIDAuNzIsIHIueiAtIDAuNjUsIHIueiArIDAuNzIpO1xuICAgICAgaWYgKGVkZ2VEIDwgbWF4RWRnZURpc3QpIHtcbiAgICAgICAgY29uc3QgY2VudGVyRCA9IGRpc3QyRCh0aGlzLnBsYXllci54LCB0aGlzLnBsYXllci56LCByLngsIHIueiAtIDAuMzUpO1xuICAgICAgICBpZiAoY2VudGVyRCA8IGJlc3RDZW50ZXJEaXN0KSB7XG4gICAgICAgICAgYmVzdENlbnRlckRpc3QgPSBjZW50ZXJEO1xuICAgICAgICAgIGJlc3QgPSByO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBiZXN0O1xuICB9XG5cbiAgcHJpdmF0ZSBpc05lYXJUYWJsZShtYXhFZGdlRGlzdCA9IDEuMTIpOiBib29sZWFuIHtcbiAgICBjb25zdCB0YiA9IHRoaXMubGF5b3V0LnRhYmxlO1xuICAgIHJldHVybiBkaXN0VG9BQUJCKHRoaXMucGxheWVyLngsIHRoaXMucGxheWVyLnosIHRiLnggLSAxLjEyLCB0Yi54ICsgMS4xMiwgdGIueiAtIDAuNzIsIHRiLnogKyAwLjcyKSA8IG1heEVkZ2VEaXN0O1xuICB9XG5cbiAgcHJpdmF0ZSBpc05lYXJTb3J0QmFza2V0KG1heEVkZ2VEaXN0ID0gMS4yKTogYm9vbGVhbiB7XG4gICAgY29uc3Qgc2IgPSB0aGlzLmxheW91dC5zb3J0QmFza2V0O1xuICAgIGlmICghc2IpIHJldHVybiBmYWxzZTtcbiAgICByZXR1cm4gZGlzdFRvQUFCQih0aGlzLnBsYXllci54LCB0aGlzLnBsYXllci56LCBzYi54IC0gMC43LCBzYi54ICsgMC43LCBzYi56IC0gMC41Miwgc2IueiArIDAuNTIpIDwgbWF4RWRnZURpc3Q7XG4gIH1cblxuICBwcml2YXRlIGlzTmVhckJydXNoU3RhdGlvbihtYXhFZGdlRGlzdCA9IDEuMik6IGJvb2xlYW4ge1xuICAgIGNvbnN0IGJzID0gdGhpcy5sYXlvdXQuYnJ1c2hTdGF0aW9uO1xuICAgIGlmICghYnMpIHJldHVybiBmYWxzZTtcbiAgICByZXR1cm4gZGlzdFRvQUFCQih0aGlzLnBsYXllci54LCB0aGlzLnBsYXllci56LCBicy54IC0gMC43LCBicy54ICsgMC43LCBicy56IC0gMC41MiwgYnMueiArIDAuNTIpIDwgbWF4RWRnZURpc3Q7XG4gIH1cblxuICBwcml2YXRlIGZpbmROZWFyZXN0U3BpbGwobWF4RGlzdCA9IDEuNzUpOiBTcGlsbFN0YXRlIHwgbnVsbCB7XG4gICAgbGV0IGJlc3Q6IFNwaWxsU3RhdGUgfCBudWxsID0gbnVsbDtcbiAgICBsZXQgYmVzdEQgPSBtYXhEaXN0O1xuICAgIGZvciAoY29uc3QgcyBvZiB0aGlzLnNwaWxscykge1xuICAgICAgY29uc3QgZCA9IGRpc3QyRCh0aGlzLnBsYXllci54LCB0aGlzLnBsYXllci56LCBzLngsIHMueik7XG4gICAgICBpZiAoZCA8IGJlc3REKSB7XG4gICAgICAgIGJlc3REID0gZDtcbiAgICAgICAgYmVzdCA9IHM7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBiZXN0O1xuICB9XG5cbiAgcHJpdmF0ZSBmaW5kTmVhcmVzdExpbnQobWF4RGlzdCA9IDEuOSk6IExpbnRTcHJpdGVTdGF0ZSB8IG51bGwge1xuICAgIGxldCBiZXN0OiBMaW50U3ByaXRlU3RhdGUgfCBudWxsID0gbnVsbDtcbiAgICBsZXQgYmVzdEQgPSBtYXhEaXN0O1xuICAgIGZvciAoY29uc3QgbCBvZiB0aGlzLmxpbnRTcHJpdGVzKSB7XG4gICAgICBjb25zdCBkID0gZGlzdDJEKHRoaXMucGxheWVyLngsIHRoaXMucGxheWVyLnosIGwueCwgbC56KTtcbiAgICAgIGlmIChkIDwgYmVzdEQpIHtcbiAgICAgICAgYmVzdEQgPSBkO1xuICAgICAgICBiZXN0ID0gbDtcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIGJlc3Q7XG4gIH1cblxuICBwcml2YXRlIGZpbmROZWFyZXN0TG9vc2VJdGVtKG1heERpc3QgPSAyLjQpOiBMYXVuZHJ5SXRlbSB8IG51bGwge1xuICAgIGxldCBiZXN0OiBMYXVuZHJ5SXRlbSB8IG51bGwgPSBudWxsO1xuICAgIGxldCBiZXN0RCA9IG1heERpc3Q7XG4gICAgZm9yIChjb25zdCBpdCBvZiB0aGlzLml0ZW1zKSB7XG4gICAgICBpZiAoaXQuaG9sZGVyID09PSAnY291bnRlcicgfHwgaXQuaG9sZGVyID09PSAnZmxvb3InIHx8IGl0LmhvbGRlciA9PT0gJ3RhYmxlJykge1xuICAgICAgICBjb25zdCBkID0gZGlzdDJEKHRoaXMucGxheWVyLngsIHRoaXMucGxheWVyLnosIGl0LngsIGl0LnopO1xuICAgICAgICBpZiAoZCA8IGJlc3REKSB7XG4gICAgICAgICAgYmVzdEQgPSBkO1xuICAgICAgICAgIGJlc3QgPSBpdDtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gYmVzdDtcbiAgfVxuXG4gIHByaXZhdGUgZmluZFRhYmxlUGlja2FibGVJdGVtKCk6IExhdW5kcnlJdGVtIHwgbnVsbCB7XG4gICAgaWYgKCF0aGlzLmlzTmVhclRhYmxlKCkgfHwgdGhpcy50YWJsZUl0ZW1JZHMubGVuZ3RoID09PSAwKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBmb2xkZWRJZCA9IHRoaXMudGFibGVJdGVtSWRzLmZpbmQoKGlkKSA9PiB0aGlzLmdldEl0ZW0oaWQpPy5zdGFnZSA9PT0gJ2ZvbGRlZCcpO1xuICAgIGlmIChmb2xkZWRJZCAhPT0gdW5kZWZpbmVkKSByZXR1cm4gdGhpcy5nZXRJdGVtKGZvbGRlZElkKSA/PyBudWxsO1xuICAgIGNvbnN0IG90aGVySWQgPSB0aGlzLnRhYmxlSXRlbUlkcy5maW5kKChpZCkgPT4ge1xuICAgICAgY29uc3Qgc3QgPSB0aGlzLmdldEl0ZW0oaWQpPy5zdGFnZTtcbiAgICAgIHJldHVybiBzdCAhPT0gdW5kZWZpbmVkICYmIHN0ICE9PSAnZm9sZGluZyc7XG4gICAgfSk7XG4gICAgcmV0dXJuIG90aGVySWQgIT09IHVuZGVmaW5lZCA/IHRoaXMuZ2V0SXRlbShvdGhlcklkKSA/PyBudWxsIDogbnVsbDtcbiAgfVxuXG4gIHByaXZhdGUgZmluZE5lYXJlc3RSdW5hd2F5U29jaygpOiBMYXVuZHJ5SXRlbSB8IG51bGwge1xuICAgIGNvbnN0IGNhdGNoRGlzdCA9IHRoaXMuYWN0aXZlVXBncmFkZSA9PT0gJ3NvY2tfbWFnbmV0JyA/IDIuNiA6IDEuOTU7XG4gICAgbGV0IGJlc3Q6IExhdW5kcnlJdGVtIHwgbnVsbCA9IG51bGw7XG4gICAgbGV0IGJlc3REID0gY2F0Y2hEaXN0O1xuICAgIGZvciAoY29uc3QgaXQgb2YgdGhpcy5pdGVtcykge1xuICAgICAgaWYgKGl0LnN0YWdlID09PSAncnVuYXdheScpIHtcbiAgICAgICAgY29uc3QgZCA9IGRpc3QyRCh0aGlzLnBsYXllci54LCB0aGlzLnBsYXllci56LCBpdC54LCBpdC56KTtcbiAgICAgICAgaWYgKGQgPCBiZXN0RCkge1xuICAgICAgICAgIGJlc3REID0gZDtcbiAgICAgICAgICBiZXN0ID0gaXQ7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIGJlc3Q7XG4gIH1cblxuICBwcml2YXRlIGdldE1pc3NpbmdTdGVwUHJvbXB0KGl0ZW06IExhdW5kcnlJdGVtLCB0YXJnZXRSYWNrQ29sb3I/OiBPcmRlckNvbG9yKTogeyB0ZXh0OiBzdHJpbmc7IGljb246IEljb25OYW1lIH0gfCBudWxsIHtcbiAgICBpZiAoaXRlbS5zdGFnZSA9PT0gJ2RpcnR5Jykge1xuICAgICAgaWYgKGl0ZW0ubmVlZHNTb3J0ICYmICFpdGVtLnNvcnRlZCkgcmV0dXJuIHsgdGV4dDogdCgnbWlzc1NvcnQnKSwgaWNvbjogJ3NvcnRfYmFza2V0JyB9O1xuICAgICAgaWYgKGl0ZW0ubmVlZHNCcnVzaCAmJiAhaXRlbS5icnVzaGVkKSByZXR1cm4geyB0ZXh0OiB0KCdtaXNzQnJ1c2gnKSwgaWNvbjogJ2JydXNoJyB9O1xuICAgICAgcmV0dXJuIHsgdGV4dDogdCgnbWlzc1dhc2gnKSwgaWNvbjogJ3dhc2hlcicgfTtcbiAgICB9XG4gICAgaWYgKGl0ZW0uc3RhZ2UgPT09ICd3ZXQnKSByZXR1cm4geyB0ZXh0OiB0KCdtaXNzRHJ5JyksIGljb246ICdkcnllcicgfTtcbiAgICBpZiAoaXRlbS5zdGFnZSA9PT0gJ2RyeScgfHwgaXRlbS5zdGFnZSA9PT0gJ2ZvbGRpbmcnKSByZXR1cm4geyB0ZXh0OiB0KCdtaXNzRm9sZCcpLCBpY29uOiAnc3RpdGNoJyB9O1xuICAgIGlmIChpdGVtLnN0YWdlID09PSAnZm9sZGVkJyAmJiB0YXJnZXRSYWNrQ29sb3IgJiYgaXRlbS5jb2xvciAhPT0gdGFyZ2V0UmFja0NvbG9yKSB7XG4gICAgICByZXR1cm4geyB0ZXh0OiB0ZignbWlzc1dyb25nUmFjaycsIHsgcmFjazogZ2V0Q29sb3JOYW1lKGl0ZW0uY29sb3IpIH0pLCBpY29uOiAncmliYm9uJyB9O1xuICAgIH1cbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuXG4gIHByaXZhdGUgc29ydEl0ZW0oaXRlbTogTGF1bmRyeUl0ZW0pOiB2b2lkIHtcbiAgICBpdGVtLnNvcnRlZCA9IHRydWU7XG4gICAgdGhpcy5hdWRpby5wbGF5KCdmb2xkJyk7XG4gICAgY29uc3Qgc2IgPSB0aGlzLmxheW91dC5zb3J0QmFza2V0O1xuICAgIGlmIChzYikge1xuICAgICAgdGhpcy53b3JsZC5zcGF3blBhcnRpY2xlcyhzYi54LCAxLjAsIHNiLnosIDB4ZDA2Y2M0LCAxMCwgMi4yLCAtMi41KTtcbiAgICB9XG4gICAgdGhpcy5odWQub25Ub2FzdCh0KCd0b2FzdFNvcnRlZCcpLCAnc29ydF9iYXNrZXQnKTtcbiAgfVxuXG4gIHByaXZhdGUgYnJ1c2hJdGVtKGl0ZW06IExhdW5kcnlJdGVtKTogdm9pZCB7XG4gICAgaXRlbS5icnVzaGVkID0gdHJ1ZTtcbiAgICB0aGlzLmF1ZGlvLnBsYXkoJ2ZvbGQnKTtcbiAgICBjb25zdCBicyA9IHRoaXMubGF5b3V0LmJydXNoU3RhdGlvbjtcbiAgICBpZiAoYnMpIHtcbiAgICAgIHRoaXMud29ybGQuc3Bhd25QYXJ0aWNsZXMoYnMueCwgMS4wLCBicy56LCAweDhiNjI0NiwgMTAsIDIuMywgLTMuMCk7XG4gICAgfVxuICAgIHRoaXMuaHVkLm9uVG9hc3QodCgndG9hc3RCcnVzaGVkJyksICdicnVzaCcpO1xuICB9XG5cbiAgcHJpdmF0ZSBsb2FkSW50b1dhc2hlcihpdGVtOiBMYXVuZHJ5SXRlbSwgbWFjaGluZTogTWFjaGluZVN0YXRlKTogdm9pZCB7XG4gICAgbWFjaGluZS5pdGVtSWQgPSBpdGVtLmlkO1xuICAgIGl0ZW0uaG9sZGVyID0gJ3dhc2hlcic7XG4gICAgaXRlbS5ob2xkZXJJbmRleCA9IG1hY2hpbmUuaWQ7XG4gICAgaXRlbS54ID0gbWFjaGluZS54O1xuICAgIGl0ZW0ueSA9IDAuNjU7XG4gICAgaXRlbS56ID0gbWFjaGluZS56O1xuXG4gICAgaWYgKHRoaXMuYWN0aXZlVXBncmFkZSA9PT0gJ2F1dG9fc29ydCcpIHtcbiAgICAgIG1hY2hpbmUubW9kZSA9IGl0ZW0ucmVxdWlyZWRNb2RlO1xuICAgIH1cblxuICAgIGNvbnN0IGJhc2VEdXIgPSB0aGlzLmFjdGl2ZVVwZ3JhZGUgPT09ICdidWJibGVfYm9vc3QnID8gNC4xIDogNS41O1xuICAgIG1hY2hpbmUuZHVyYXRpb24gPSBiYXNlRHVyO1xuICAgIG1hY2hpbmUucHJvZ3Jlc3MgPSAwO1xuICAgIG1hY2hpbmUuZG9uZSA9IGZhbHNlO1xuICAgIG1hY2hpbmUuZm9hbUJ1cnN0VHJpZ2dlcmVkID0gZmFsc2U7XG5cbiAgICAvLyBDb2xvci1ibGVlZGluZyBjbG9hayBjaGVjayAoYXZvaWRhYmxlIHZpYSBTb3J0IEJhc2tldCEpXG4gICAgaWYgKGl0ZW0ubmVlZHNTb3J0ICYmICFpdGVtLnNvcnRlZCkge1xuICAgICAgaXRlbS5zdGFpbmVkID0gdHJ1ZTtcbiAgICAgIHRoaXMuc3Bhd25TcGlsbCgnZHllJywgbWFjaGluZS54LCBtYWNoaW5lLnogKyAxLjE1KTtcbiAgICAgIHRoaXMud29ybGQuc3Bhd25QYXJ0aWNsZXMobWFjaGluZS54LCAxLjAsIG1hY2hpbmUueiArIDAuNiwgMHhkMDZjYzQsIDEyLCAyLjYsIC0zLjIpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCd3YXJuaW5nJyk7XG4gICAgICB0aGlzLmh1ZC5vblRvYXN0KHQoJ3RvYXN0Q29sb3JCbGVlZCcpLCAnc3BpbGwnKTtcbiAgICB9XG5cbiAgICAvLyBNdWRkeSBib290cyBjaGVjayAoYXZvaWRhYmxlIHZpYSBCcnVzaCBCZW5jaCEpXG4gICAgaWYgKGl0ZW0ubmVlZHNCcnVzaCAmJiAhaXRlbS5icnVzaGVkKSB7XG4gICAgICBpdGVtLmJydXNoZWQgPSB0cnVlO1xuICAgICAgaXRlbS5zdGFpbmVkID0gdHJ1ZTtcbiAgICAgIHRoaXMuc3Bhd25TcGlsbCgnbXVkJywgbWFjaGluZS54LCBtYWNoaW5lLnogKyAxLjE1KTtcbiAgICAgIHRoaXMud29ybGQuc3Bhd25QYXJ0aWNsZXMobWFjaGluZS54LCAxLjAsIG1hY2hpbmUueiArIDAuNiwgMHg3ZDU4M2MsIDEyLCAyLjYsIC0zLjIpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCd3YXJuaW5nJyk7XG4gICAgICB0aGlzLmh1ZC5vblRvYXN0KHQoJ3RvYXN0TXVkU3BsYXNoJyksICdzcGlsbCcpO1xuICAgIH1cblxuICAgIGlmIChpdGVtLnJlcXVpcmVkTW9kZSA9PT0gJ2RlbGljYXRlJyAmJiBtYWNoaW5lLm1vZGUgIT09ICdkZWxpY2F0ZScpIHtcbiAgICAgIG1hY2hpbmUucnVubmluZyA9IGZhbHNlO1xuICAgICAgbWFjaGluZS5taXNtYXRjaEdyYWNlID0gMy40O1xuICAgICAgaXRlbS5zdGFnZSA9ICd3YXNoaW5nJztcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgnd2FybmluZycpO1xuICAgICAgdGhpcy5odWQub25Ub2FzdCh0KCd0b2FzdERlbGljYXRlQWxlcnQnKSwgJ2RlbGljYXRlJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIG1hY2hpbmUubWlzbWF0Y2hHcmFjZSA9IDA7XG4gICAgICBtYWNoaW5lLnJ1bm5pbmcgPSB0cnVlO1xuICAgICAgaXRlbS5zdGFnZSA9ICd3YXNoaW5nJztcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgnd2FzaF9zdGFydCcpO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnR1dG9yaWFsU3RlcCA9PT0gMSkgdGhpcy50dXRvcmlhbFN0ZXAgPSAyO1xuICB9XG5cbiAgcHJpdmF0ZSBsb2FkSW50b0RyeWVyKGl0ZW06IExhdW5kcnlJdGVtLCBtYWNoaW5lOiBNYWNoaW5lU3RhdGUpOiB2b2lkIHtcbiAgICBtYWNoaW5lLml0ZW1JZCA9IGl0ZW0uaWQ7XG4gICAgaXRlbS5ob2xkZXIgPSAnZHJ5ZXInO1xuICAgIGl0ZW0uaG9sZGVySW5kZXggPSBtYWNoaW5lLmlkO1xuICAgIGl0ZW0ueCA9IG1hY2hpbmUueDtcbiAgICBpdGVtLnkgPSAwLjY1O1xuICAgIGl0ZW0ueiA9IG1hY2hpbmUuejtcblxuICAgIGNvbnN0IGJhc2VEdXIgPSB0aGlzLmFjdGl2ZVVwZ3JhZGUgPT09ICdmYXN0X2RyeScgPyAzLjkgOiA1LjQ7XG4gICAgbWFjaGluZS5kdXJhdGlvbiA9IGl0ZW0ua2luZCA9PT0gJ3F1aWx0JyA/IGJhc2VEdXIgKiAxLjMyIDogYmFzZUR1cjtcbiAgICBtYWNoaW5lLnByb2dyZXNzID0gMDtcbiAgICBtYWNoaW5lLmRvbmUgPSBmYWxzZTtcbiAgICBtYWNoaW5lLnJ1bm5pbmcgPSB0cnVlO1xuICAgIGl0ZW0uc3RhZ2UgPSAnZHJ5aW5nJztcbiAgICB0aGlzLmF1ZGlvLnBsYXkoJ2RyeV9zdGFydCcpO1xuICAgIGlmICh0aGlzLnR1dG9yaWFsU3RlcCA9PT0gMikgdGhpcy50dXRvcmlhbFN0ZXAgPSAzO1xuICB9XG5cbiAgcHJpdmF0ZSBwbGFjZU9uVGFibGUoaXRlbTogTGF1bmRyeUl0ZW0pOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy50YWJsZUl0ZW1JZHMubGVuZ3RoID49IDIpIHtcbiAgICAgIHRoaXMuaHVkLm9uVG9hc3QodCgndG9hc3RUYWJsZUZ1bGwnKSwgJ3N0aXRjaCcpO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICBjb25zdCBzbG90ID0gdGhpcy50YWJsZUl0ZW1JZHMubGVuZ3RoO1xuICAgIHRoaXMudGFibGVJdGVtSWRzLnB1c2goaXRlbS5pZCk7XG4gICAgaXRlbS5ob2xkZXIgPSAndGFibGUnO1xuICAgIGl0ZW0uaG9sZGVySW5kZXggPSBzbG90O1xuICAgIGl0ZW0ueCA9IHRoaXMubGF5b3V0LnRhYmxlLnggLSAwLjMyICsgc2xvdCAqIDAuNTI7XG4gICAgaXRlbS55ID0gMS4wMjtcbiAgICBpdGVtLnogPSB0aGlzLmxheW91dC50YWJsZS56O1xuICAgIHRoaXMuYXVkaW8ucGxheSgnZHJvcCcpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHJpdmF0ZSBkZWxpdmVyVG9SYWNrKGl0ZW06IExhdW5kcnlJdGVtLCByYWNrOiAodHlwZW9mIHRoaXMubGF5b3V0LnJhY2tzKVtudW1iZXJdKTogYm9vbGVhbiB7XG4gICAgY29uc3QgbWlzc2luZyA9IHRoaXMuZ2V0TWlzc2luZ1N0ZXBQcm9tcHQoaXRlbSwgcmFjay5jb2xvcik7XG4gICAgaWYgKG1pc3NpbmcpIHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgnd2FybmluZycpO1xuICAgICAgdGhpcy5odWQub25Ub2FzdChtaXNzaW5nLnRleHQsIG1pc3NpbmcuaWNvbik7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgY29uc3Qgb3JkZXIgPSB0aGlzLm9yZGVycy5maW5kKChvKSA9PiBvLmlkID09PSBpdGVtLm9yZGVySWQpO1xuICAgIGNvbnN0IGJhc2VQdHMgPSBJVEVNX01FVEFbaXRlbS5raW5kXS5iYXNlUHRzO1xuICAgIGNvbnN0IHBlcmZlY3QgPSAhaXRlbS5zaHJ1bmsgJiYgIWl0ZW0uc3RhaW5lZDtcbiAgICBjb25zdCBxdWFsaXR5Qm9udXMgPSBwZXJmZWN0ID8gMzAgOiAtMjA7XG4gICAgY29uc3QgZXhwcmVzc0JvbnVzID0gaXRlbS5leHByZXNzTWF4ID4gMCAmJiBpdGVtLmV4cHJlc3NUaW1lciA+IDAgPyA2MCA6IDA7XG4gICAgY29uc3QgY29tYm9NdWx0ID0gMSArICh0aGlzLmNvbWJvIC0gMSkgKiAwLjI1O1xuICAgIGNvbnN0IGdhaW5lZCA9IE1hdGgucm91bmQoKGJhc2VQdHMgKyBxdWFsaXR5Qm9udXMgKyBleHByZXNzQm9udXMpICogY29tYm9NdWx0KTtcblxuICAgIHRoaXMuc2NvcmUgKz0gZ2FpbmVkO1xuICAgIHRoaXMuY29tcGxldGVkQ291bnQgKz0gMTtcbiAgICBpZiAocGVyZmVjdCkgdGhpcy5wZXJmZWN0Q291bnQgKz0gMTtcbiAgICB0aGlzLmNvbWJvID0gTWF0aC5taW4oNSwgdGhpcy5jb21ibyArIDEpO1xuICAgIHRoaXMuY29tYm9UaW1lciA9IDE0LjA7XG5cbiAgICB0aGlzLmF1ZGlvLnBsYXkoJ2RlbGl2ZXInKTtcbiAgICB0aGlzLndvcmxkLnNwYXduUGFydGljbGVzKHJhY2sueCwgMS4xLCByYWNrLnosIDB4ZmZlMDgyLCAxMiwgMi44LCAtMy41KTtcbiAgICB0aGlzLndvcmxkLnNwYXduUGFydGljbGVzKHJhY2sueCwgMS4yLCByYWNrLnosIENPTE9SX01FVEFbcmFjay5jb2xvcl0ubnVtLCA4LCAyLjIsIC0zLjApO1xuXG4gICAgaWYgKG9yZGVyKSB7XG4gICAgICBvcmRlci5oYXBweVRpbWVyID0gMS4xO1xuICAgICAgb3JkZXIubGVhdmluZyA9IHRydWU7XG4gICAgICBjb25zdCBzbG90ID0gdGhpcy5sYXlvdXQuY3VzdG9tZXJTbG90c1tvcmRlci5zbG90SW5kZXhdID8/IHRoaXMubGF5b3V0LmN1c3RvbWVyU2xvdHNbMF07XG4gICAgICB0aGlzLndvcmxkLnNwYXduUGFydGljbGVzKHNsb3QueCwgMS41LCBzbG90LnosIDB4ZmY5ZWJiLCAxMCwgMi41LCAtMy4wKTtcbiAgICB9XG5cbiAgICB0aGlzLml0ZW1zID0gdGhpcy5pdGVtcy5maWx0ZXIoKGl0KSA9PiBpdC5pZCAhPT0gaXRlbS5pZCk7XG4gICAgY29uc3QgdG9hc3RNc2cgPVxuICAgICAgZXhwcmVzc0JvbnVzID4gMFxuICAgICAgICA/IHRmKCd0b2FzdEV4cHJlc3NCb251cycsIHsgcHRzOiBnYWluZWQgfSlcbiAgICAgICAgOiBgJHt0ZigndG9hc3RPcmRlckRvbmUnLCB7IHB0czogZ2FpbmVkIH0pfSR7dGhpcy5jb21ibyA+IDEgPyBgICh4JHt0aGlzLmNvbWJvfSlgIDogJyd9YDtcbiAgICB0aGlzLmh1ZC5vblRvYXN0KHRvYXN0TXNnLCBleHByZXNzQm9udXMgPiAwID8gJ2V4cHJlc3MnIDogJ2NvaW4nKTtcblxuICAgIGlmICh0aGlzLnR1dG9yaWFsU3RlcCA9PT0gNCkge1xuICAgICAgdGhpcy50dXRvcmlhbFN0ZXAgPSA1O1xuICAgICAgdGhpcy5odWQub25Ub2FzdCh0KCd0dXREb25lJyksICdyaWJib24nKTtcbiAgICB9XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBoYW5kbGVQaWNrRHJvcCgpOiB2b2lkIHtcbiAgICB0aGlzLnBlcmZvcm1QaWNrRHJvcCgpO1xuICAgIHRoaXMuZW1pdEh1ZCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBwZXJmb3JtUGlja0Ryb3AoKTogdm9pZCB7XG4gICAgY29uc3QgY2FycmllZCA9IHRoaXMuZ2V0SXRlbSh0aGlzLnBsYXllci5jYXJyeWluZ0lkKTtcbiAgICBjb25zdCBtYWNoaW5lID0gdGhpcy5maW5kTmVhcmVzdE1hY2hpbmUoKTtcbiAgICBjb25zdCByYWNrID0gdGhpcy5maW5kTmVhcmVzdFJhY2soKTtcbiAgICBjb25zdCBuZWFyVGFibGUgPSB0aGlzLmlzTmVhclRhYmxlKCk7XG4gICAgY29uc3QgbmVhclNvcnQgPSB0aGlzLmlzTmVhclNvcnRCYXNrZXQoKTtcbiAgICBjb25zdCBuZWFyQnJ1c2ggPSB0aGlzLmlzTmVhckJydXNoU3RhdGlvbigpO1xuICAgIGNvbnN0IG5lYXJUcm9sbGV5ID0gZGlzdDJEKHRoaXMucGxheWVyLngsIHRoaXMucGxheWVyLnosIHRoaXMudHJvbGxleS54LCB0aGlzLnRyb2xsZXkueikgPCAyLjI7XG5cbiAgICAvLyBDYXNlIDE6IEhvbGRpbmcgYW4gaXRlbVxuICAgIGlmIChjYXJyaWVkKSB7XG4gICAgICAvLyBTb3J0IEJhc2tldCBpbnRlcmFjdGlvbiAoZm9yIGNvbG9yLWJsZWVkaW5nIGNsb2FrcylcbiAgICAgIGlmIChuZWFyU29ydCAmJiBjYXJyaWVkLnN0YWdlID09PSAnZGlydHknICYmIGNhcnJpZWQubmVlZHNTb3J0ICYmICFjYXJyaWVkLnNvcnRlZCkge1xuICAgICAgICB0aGlzLnNvcnRJdGVtKGNhcnJpZWQpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIC8vIEJydXNoIFN0YXRpb24gaW50ZXJhY3Rpb24gKGZvciBtdWRkeSBib290cylcbiAgICAgIGlmIChuZWFyQnJ1c2ggJiYgY2FycmllZC5zdGFnZSA9PT0gJ2RpcnR5JyAmJiBjYXJyaWVkLm5lZWRzQnJ1c2ggJiYgIWNhcnJpZWQuYnJ1c2hlZCkge1xuICAgICAgICB0aGlzLmJydXNoSXRlbShjYXJyaWVkKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICBpZiAobWFjaGluZSkge1xuICAgICAgICBpZiAobWFjaGluZS5raW5kID09PSAnd2FzaGVyJyAmJiBtYWNoaW5lLml0ZW1JZCA9PT0gbnVsbCAmJiBjYXJyaWVkLnN0YWdlID09PSAnZGlydHknKSB7XG4gICAgICAgICAgdGhpcy5wbGF5ZXIuY2FycnlpbmdJZCA9IG51bGw7XG4gICAgICAgICAgdGhpcy5sb2FkSW50b1dhc2hlcihjYXJyaWVkLCBtYWNoaW5lKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgaWYgKG1hY2hpbmUua2luZCA9PT0gJ2RyeWVyJyAmJiBtYWNoaW5lLml0ZW1JZCA9PT0gbnVsbCAmJiBjYXJyaWVkLnN0YWdlID09PSAnd2V0Jykge1xuICAgICAgICAgIHRoaXMucGxheWVyLmNhcnJ5aW5nSWQgPSBudWxsO1xuICAgICAgICAgIHRoaXMubG9hZEludG9EcnllcihjYXJyaWVkLCBtYWNoaW5lKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgaWYgKG5lYXJUYWJsZSAmJiBjYXJyaWVkLnN0YWdlID09PSAnZHJ5Jykge1xuICAgICAgICBpZiAodGhpcy5wbGFjZU9uVGFibGUoY2FycmllZCkpIHtcbiAgICAgICAgICB0aGlzLnBsYXllci5jYXJyeWluZ0lkID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIC8vIEZvcmdpdmluZyByYWNrIGhhbmQtaW46IGNoZWNrIG1hdGNoZWQgcmFjayAmIHNob3cgb25lIG1pc3Npbmcgc3RlcCBpZiBub3QgcmVhZHlcbiAgICAgIGlmIChyYWNrKSB7XG4gICAgICAgIGlmICh0aGlzLmRlbGl2ZXJUb1JhY2soY2FycmllZCwgcmFjaykpIHtcbiAgICAgICAgICB0aGlzLnBsYXllci5jYXJyeWluZ0lkID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIGlmIChtYWNoaW5lKSB7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheSgnd2FybmluZycpO1xuICAgICAgICBpZiAobWFjaGluZS5raW5kID09PSAnd2FzaGVyJyAmJiBjYXJyaWVkLnN0YWdlICE9PSAnZGlydHknKSB7XG4gICAgICAgICAgdGhpcy5odWQub25Ub2FzdCh0KCd0b2FzdFdhc2hlck9ubHlEaXJ0eScpLCAnd2FzaGVyJyk7XG4gICAgICAgIH0gZWxzZSBpZiAobWFjaGluZS5raW5kID09PSAnZHJ5ZXInICYmIGNhcnJpZWQuc3RhZ2UgIT09ICd3ZXQnKSB7XG4gICAgICAgICAgdGhpcy5odWQub25Ub2FzdCh0KCd0b2FzdERyeWVyT25seVdldCcpLCAnZHJ5ZXInKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0aGlzLmh1ZC5vblRvYXN0KHQoJ3RvYXN0TWFjaGluZUJ1c3knKSwgJ3RpbWVyJyk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICBpZiAobmVhclRyb2xsZXkgJiYgIXRoaXMudHJvbGxleS5hdHRhY2hlZCkge1xuICAgICAgICBpZiAodGhpcy50cm9sbGV5Lml0ZW1JZHMubGVuZ3RoIDwgdGhpcy50cm9sbGV5Lm1heENhcGFjaXR5KSB7XG4gICAgICAgICAgdGhpcy5wbGF5ZXIuY2FycnlpbmdJZCA9IG51bGw7XG4gICAgICAgICAgY2FycmllZC5ob2xkZXIgPSAndHJvbGxleSc7XG4gICAgICAgICAgY2FycmllZC5ob2xkZXJJbmRleCA9IHRoaXMudHJvbGxleS5pdGVtSWRzLmxlbmd0aDtcbiAgICAgICAgICB0aGlzLnRyb2xsZXkuaXRlbUlkcy5wdXNoKGNhcnJpZWQuaWQpO1xuICAgICAgICAgIHRoaXMuYXVkaW8ucGxheSgnZHJvcCcpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0aGlzLmh1ZC5vblRvYXN0KHQoJ3RvYXN0VHJvbGxleUZ1bGwnKSwgJ3Ryb2xsZXknKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLy8gRHJvcCBnZW50bHkgb24gZmxvb3IgaW4gZnJvbnRcbiAgICAgIGNvbnN0IGRyb3BQb3MgPSB0aGlzLnJlc29sdmVDaXJjbGVDb2xsaXNpb24oXG4gICAgICAgIHRoaXMucGxheWVyLnggKyBNYXRoLnNpbih0aGlzLnBsYXllci5yb3RZKSAqIDAuNjUsXG4gICAgICAgIHRoaXMucGxheWVyLnogKyBNYXRoLmNvcyh0aGlzLnBsYXllci5yb3RZKSAqIDAuNjUsXG4gICAgICAgIDAuMzUsXG4gICAgICApO1xuICAgICAgdGhpcy5wbGF5ZXIuY2FycnlpbmdJZCA9IG51bGw7XG4gICAgICBjYXJyaWVkLmhvbGRlciA9ICdmbG9vcic7XG4gICAgICBjYXJyaWVkLnggPSBkcm9wUG9zLng7XG4gICAgICBjYXJyaWVkLnkgPSAwLjA1O1xuICAgICAgY2FycmllZC56ID0gZHJvcFBvcy56O1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdkcm9wJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gQ2FzZSAyOiBQdXNoaW5nIFRyb2xsZXlcbiAgICBpZiAodGhpcy50cm9sbGV5LmF0dGFjaGVkKSB7XG4gICAgICBpZiAobmVhclNvcnQpIHtcbiAgICAgICAgY29uc3QgbmVlZFNvcnRJdGVtID0gdGhpcy50cm9sbGV5Lml0ZW1JZHNcbiAgICAgICAgICAubWFwKChpZCkgPT4gdGhpcy5nZXRJdGVtKGlkKSlcbiAgICAgICAgICAuZmluZCgoaXQpID0+IGl0ICYmIGl0LnN0YWdlID09PSAnZGlydHknICYmIGl0Lm5lZWRzU29ydCAmJiAhaXQuc29ydGVkKTtcbiAgICAgICAgaWYgKG5lZWRTb3J0SXRlbSkge1xuICAgICAgICAgIHRoaXMuc29ydEl0ZW0obmVlZFNvcnRJdGVtKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGlmIChuZWFyQnJ1c2gpIHtcbiAgICAgICAgY29uc3QgbmVlZEJydXNoSXRlbSA9IHRoaXMudHJvbGxleS5pdGVtSWRzXG4gICAgICAgICAgLm1hcCgoaWQpID0+IHRoaXMuZ2V0SXRlbShpZCkpXG4gICAgICAgICAgLmZpbmQoKGl0KSA9PiBpdCAmJiBpdC5zdGFnZSA9PT0gJ2RpcnR5JyAmJiBpdC5uZWVkc0JydXNoICYmICFpdC5icnVzaGVkKTtcbiAgICAgICAgaWYgKG5lZWRCcnVzaEl0ZW0pIHtcbiAgICAgICAgICB0aGlzLmJydXNoSXRlbShuZWVkQnJ1c2hJdGVtKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgaWYgKG1hY2hpbmUgJiYgbWFjaGluZS5pdGVtSWQgPT09IG51bGwpIHtcbiAgICAgICAgY29uc3Qgd2FudFN0YWdlID0gbWFjaGluZS5raW5kID09PSAnd2FzaGVyJyA/ICdkaXJ0eScgOiAnd2V0JztcbiAgICAgICAgY29uc3QgbWF0Y2hJZHggPSB0aGlzLnRyb2xsZXkuaXRlbUlkcy5maW5kSW5kZXgoKGlkKSA9PiB0aGlzLmdldEl0ZW0oaWQpPy5zdGFnZSA9PT0gd2FudFN0YWdlKTtcbiAgICAgICAgaWYgKG1hdGNoSWR4ID49IDApIHtcbiAgICAgICAgICBjb25zdCBbaWRdID0gdGhpcy50cm9sbGV5Lml0ZW1JZHMuc3BsaWNlKG1hdGNoSWR4LCAxKTtcbiAgICAgICAgICB0aGlzLnJlaW5kZXhUcm9sbGV5KCk7XG4gICAgICAgICAgY29uc3QgaXQgPSB0aGlzLmdldEl0ZW0oaWQpITtcbiAgICAgICAgICBpZiAobWFjaGluZS5raW5kID09PSAnd2FzaGVyJykgdGhpcy5sb2FkSW50b1dhc2hlcihpdCwgbWFjaGluZSk7XG4gICAgICAgICAgZWxzZSB0aGlzLmxvYWRJbnRvRHJ5ZXIoaXQsIG1hY2hpbmUpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBpZiAobmVhclRhYmxlICYmIHRoaXMudGFibGVJdGVtSWRzLmxlbmd0aCA8IDIpIHtcbiAgICAgICAgY29uc3QgbWF0Y2hJZHggPSB0aGlzLnRyb2xsZXkuaXRlbUlkcy5maW5kSW5kZXgoKGlkKSA9PiB0aGlzLmdldEl0ZW0oaWQpPy5zdGFnZSA9PT0gJ2RyeScpO1xuICAgICAgICBpZiAobWF0Y2hJZHggPj0gMCkge1xuICAgICAgICAgIGNvbnN0IFtpZF0gPSB0aGlzLnRyb2xsZXkuaXRlbUlkcy5zcGxpY2UobWF0Y2hJZHgsIDEpO1xuICAgICAgICAgIHRoaXMucmVpbmRleFRyb2xsZXkoKTtcbiAgICAgICAgICB0aGlzLnBsYWNlT25UYWJsZSh0aGlzLmdldEl0ZW0oaWQpISk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGlmIChyYWNrKSB7XG4gICAgICAgIGNvbnN0IG1hdGNoSWR4ID0gdGhpcy50cm9sbGV5Lml0ZW1JZHMuZmluZEluZGV4KChpZCkgPT4ge1xuICAgICAgICAgIGNvbnN0IGl0ID0gdGhpcy5nZXRJdGVtKGlkKTtcbiAgICAgICAgICByZXR1cm4gaXQ/LnN0YWdlID09PSAnZm9sZGVkJyAmJiBpdC5jb2xvciA9PT0gcmFjay5jb2xvcjtcbiAgICAgICAgfSk7XG4gICAgICAgIGlmIChtYXRjaElkeCA+PSAwKSB7XG4gICAgICAgICAgY29uc3QgW2lkXSA9IHRoaXMudHJvbGxleS5pdGVtSWRzLnNwbGljZShtYXRjaElkeCwgMSk7XG4gICAgICAgICAgdGhpcy5yZWluZGV4VHJvbGxleSgpO1xuICAgICAgICAgIHRoaXMuZGVsaXZlclRvUmFjayh0aGlzLmdldEl0ZW0oaWQpISwgcmFjayk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIC8vIEZvcmdpdmluZyBmZWVkYmFjayBpZiB0cm9sbGV5IGhhcyBhbiB1bnJlYWR5IGl0ZW1cbiAgICAgICAgY29uc3QgZmlyc3RJZCA9IHRoaXMudHJvbGxleS5pdGVtSWRzWzBdO1xuICAgICAgICBjb25zdCBmaXJzdEl0ZW0gPSBmaXJzdElkICE9PSB1bmRlZmluZWQgPyB0aGlzLmdldEl0ZW0oZmlyc3RJZCkgOiB1bmRlZmluZWQ7XG4gICAgICAgIGlmIChmaXJzdEl0ZW0pIHtcbiAgICAgICAgICBjb25zdCBtaXNzaW5nID0gdGhpcy5nZXRNaXNzaW5nU3RlcFByb21wdChmaXJzdEl0ZW0sIHJhY2suY29sb3IpO1xuICAgICAgICAgIGlmIChtaXNzaW5nKSB7XG4gICAgICAgICAgICB0aGlzLmF1ZGlvLnBsYXkoJ3dhcm5pbmcnKTtcbiAgICAgICAgICAgIHRoaXMuaHVkLm9uVG9hc3QobWlzc2luZy50ZXh0LCBtaXNzaW5nLmljb24pO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBpZiAoXG4gICAgICAgIG1hY2hpbmUgJiZcbiAgICAgICAgbWFjaGluZS5kb25lICYmXG4gICAgICAgIG1hY2hpbmUuaXRlbUlkICE9PSBudWxsICYmXG4gICAgICAgIHRoaXMudHJvbGxleS5pdGVtSWRzLmxlbmd0aCA8IHRoaXMudHJvbGxleS5tYXhDYXBhY2l0eVxuICAgICAgKSB7XG4gICAgICAgIGNvbnN0IGl0ID0gdGhpcy5nZXRJdGVtKG1hY2hpbmUuaXRlbUlkKSE7XG4gICAgICAgIHRoaXMudGFrZUZyb21NYWNoaW5lKG1hY2hpbmUsIGl0LCB0cnVlKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICBjb25zdCB0YWJsZVBpY2sgPSB0aGlzLmZpbmRUYWJsZVBpY2thYmxlSXRlbSgpO1xuICAgICAgaWYgKHRhYmxlUGljayAmJiB0aGlzLnRyb2xsZXkuaXRlbUlkcy5sZW5ndGggPCB0aGlzLnRyb2xsZXkubWF4Q2FwYWNpdHkpIHtcbiAgICAgICAgdGhpcy5yZW1vdmVGcm9tVGFibGVJZlByZXNlbnQodGFibGVQaWNrLmlkKTtcbiAgICAgICAgdGFibGVQaWNrLmhvbGRlciA9ICd0cm9sbGV5JztcbiAgICAgICAgdGFibGVQaWNrLmhvbGRlckluZGV4ID0gdGhpcy50cm9sbGV5Lml0ZW1JZHMubGVuZ3RoO1xuICAgICAgICB0aGlzLnRyb2xsZXkuaXRlbUlkcy5wdXNoKHRhYmxlUGljay5pZCk7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheSgncGlja3VwJyk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgY29uc3QgbG9vc2UgPSB0aGlzLmZpbmROZWFyZXN0TG9vc2VJdGVtKDIuNCk7XG4gICAgICBpZiAobG9vc2UgJiYgbG9vc2Uuc3RhZ2UgIT09ICdmb2xkaW5nJyAmJiB0aGlzLnRyb2xsZXkuaXRlbUlkcy5sZW5ndGggPCB0aGlzLnRyb2xsZXkubWF4Q2FwYWNpdHkpIHtcbiAgICAgICAgdGhpcy5yZW1vdmVGcm9tVGFibGVJZlByZXNlbnQobG9vc2UuaWQpO1xuICAgICAgICBsb29zZS5ob2xkZXIgPSAndHJvbGxleSc7XG4gICAgICAgIGxvb3NlLmhvbGRlckluZGV4ID0gdGhpcy50cm9sbGV5Lml0ZW1JZHMubGVuZ3RoO1xuICAgICAgICB0aGlzLnRyb2xsZXkuaXRlbUlkcy5wdXNoKGxvb3NlLmlkKTtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdwaWNrdXAnKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICB0aGlzLmh1ZC5vblRvYXN0KHQoJ3RvYXN0VHJvbGxleVJlbGVhc2UnKSwgJ3Ryb2xsZXknKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBDYXNlIDM6IEhhbmRzIGZyZWUgLT4gUGljayB1cFxuICAgIGNvbnN0IHJvZ3VlID0gdGhpcy5maW5kTmVhcmVzdFJ1bmF3YXlTb2NrKCk7XG4gICAgaWYgKHJvZ3VlKSB7XG4gICAgICB0aGlzLmNhdGNoU29jayhyb2d1ZSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKG1hY2hpbmUgJiYgbWFjaGluZS5kb25lICYmIG1hY2hpbmUuaXRlbUlkICE9PSBudWxsKSB7XG4gICAgICBjb25zdCBpdCA9IHRoaXMuZ2V0SXRlbShtYWNoaW5lLml0ZW1JZCkhO1xuICAgICAgdGhpcy50YWtlRnJvbU1hY2hpbmUobWFjaGluZSwgaXQsIGZhbHNlKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCB0YWJsZVBpY2sgPSB0aGlzLmZpbmRUYWJsZVBpY2thYmxlSXRlbSgpO1xuICAgIGlmICh0YWJsZVBpY2spIHtcbiAgICAgIHRoaXMucmVtb3ZlRnJvbVRhYmxlSWZQcmVzZW50KHRhYmxlUGljay5pZCk7XG4gICAgICB0YWJsZVBpY2suaG9sZGVyID0gJ3BsYXllcic7XG4gICAgICB0aGlzLnBsYXllci5jYXJyeWluZ0lkID0gdGFibGVQaWNrLmlkO1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdwaWNrdXAnKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAobmVhclRyb2xsZXkgJiYgdGhpcy50cm9sbGV5Lml0ZW1JZHMubGVuZ3RoID4gMCkge1xuICAgICAgY29uc3QgaWQgPSB0aGlzLnRyb2xsZXkuaXRlbUlkcy5wb3AoKSE7XG4gICAgICB0aGlzLnJlaW5kZXhUcm9sbGV5KCk7XG4gICAgICBjb25zdCBpdCA9IHRoaXMuZ2V0SXRlbShpZCkhO1xuICAgICAgaXQuaG9sZGVyID0gJ3BsYXllcic7XG4gICAgICB0aGlzLnBsYXllci5jYXJyeWluZ0lkID0gaXQuaWQ7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ3BpY2t1cCcpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IGxvb3NlID0gdGhpcy5maW5kTmVhcmVzdExvb3NlSXRlbSgpO1xuICAgIGlmIChsb29zZSAmJiBsb29zZS5zdGFnZSAhPT0gJ2ZvbGRpbmcnKSB7XG4gICAgICB0aGlzLnJlbW92ZUZyb21UYWJsZUlmUHJlc2VudChsb29zZS5pZCk7XG4gICAgICBsb29zZS5ob2xkZXIgPSAncGxheWVyJztcbiAgICAgIHRoaXMucGxheWVyLmNhcnJ5aW5nSWQgPSBsb29zZS5pZDtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgncGlja3VwJyk7XG4gICAgICBpZiAodGhpcy50dXRvcmlhbFN0ZXAgPT09IDAgJiYgbG9vc2Uuc3RhZ2UgPT09ICdkaXJ0eScpIHtcbiAgICAgICAgdGhpcy50dXRvcmlhbFN0ZXAgPSAxO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdGFrZUZyb21NYWNoaW5lKG1hY2hpbmU6IE1hY2hpbmVTdGF0ZSwgaXRlbTogTGF1bmRyeUl0ZW0sIGludG9Ucm9sbGV5OiBib29sZWFuKTogdm9pZCB7XG4gICAgbWFjaGluZS5pdGVtSWQgPSBudWxsO1xuICAgIG1hY2hpbmUuZG9uZSA9IGZhbHNlO1xuICAgIG1hY2hpbmUucnVubmluZyA9IGZhbHNlO1xuICAgIG1hY2hpbmUucHJvZ3Jlc3MgPSAwO1xuXG4gICAgaWYgKGludG9Ucm9sbGV5KSB7XG4gICAgICBpdGVtLmhvbGRlciA9ICd0cm9sbGV5JztcbiAgICAgIGl0ZW0uaG9sZGVySW5kZXggPSB0aGlzLnRyb2xsZXkuaXRlbUlkcy5sZW5ndGg7XG4gICAgICB0aGlzLnRyb2xsZXkuaXRlbUlkcy5wdXNoKGl0ZW0uaWQpO1xuICAgIH0gZWxzZSB7XG4gICAgICBpdGVtLmhvbGRlciA9ICdwbGF5ZXInO1xuICAgICAgdGhpcy5wbGF5ZXIuY2FycnlpbmdJZCA9IGl0ZW0uaWQ7XG4gICAgfVxuICAgIHRoaXMuYXVkaW8ucGxheSgncGlja3VwJyk7XG4gIH1cblxuICBwcml2YXRlIHJlbW92ZUZyb21UYWJsZUlmUHJlc2VudChpdGVtSWQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGlkeCA9IHRoaXMudGFibGVJdGVtSWRzLmluZGV4T2YoaXRlbUlkKTtcbiAgICBpZiAoaWR4ID49IDApIHtcbiAgICAgIHRoaXMudGFibGVJdGVtSWRzLnNwbGljZShpZHgsIDEpO1xuICAgICAgdGhpcy50YWJsZUl0ZW1JZHMuZm9yRWFjaCgoaWQsIGkpID0+IHtcbiAgICAgICAgY29uc3QgaXQgPSB0aGlzLmdldEl0ZW0oaWQpO1xuICAgICAgICBpZiAoaXQpIHtcbiAgICAgICAgICBpdC5ob2xkZXJJbmRleCA9IGk7XG4gICAgICAgICAgaXQueCA9IHRoaXMubGF5b3V0LnRhYmxlLnggLSAwLjMyICsgaSAqIDAuNTI7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVpbmRleFRyb2xsZXkoKTogdm9pZCB7XG4gICAgdGhpcy50cm9sbGV5Lml0ZW1JZHMuZm9yRWFjaCgoaWQsIGlkeCkgPT4ge1xuICAgICAgY29uc3QgaXQgPSB0aGlzLmdldEl0ZW0oaWQpO1xuICAgICAgaWYgKGl0KSBpdC5ob2xkZXJJbmRleCA9IGlkeDtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgY2F0Y2hTb2NrKHNvY2s6IExhdW5kcnlJdGVtKTogdm9pZCB7XG4gICAgaWYgKHNvY2suc3RhZ2UgPT09ICdydW5hd2F5Jykgc29jay5zdGFnZSA9ICdkaXJ0eSc7XG4gICAgc29jay5ydW5hd2F5VGltZXIgPSAyNCArIHRoaXMucm5nKCkgKiAxMjtcbiAgICB0aGlzLmF1ZGlvLnBsYXkoJ2NhdGNoJyk7XG4gICAgdGhpcy53b3JsZC5zcGF3blBhcnRpY2xlcyhzb2NrLngsIDAuNSwgc29jay56LCAweGZmZTA4MiwgMTAsIDIuNSwgLTMpO1xuICAgIGlmICh0aGlzLnBsYXllci5jYXJyeWluZ0lkID09PSBudWxsICYmICF0aGlzLnRyb2xsZXkuYXR0YWNoZWQpIHtcbiAgICAgIHNvY2suaG9sZGVyID0gJ3BsYXllcic7XG4gICAgICB0aGlzLnBsYXllci5jYXJyeWluZ0lkID0gc29jay5pZDtcbiAgICB9IGVsc2UgaWYgKHRoaXMudHJvbGxleS5pdGVtSWRzLmxlbmd0aCA8IHRoaXMudHJvbGxleS5tYXhDYXBhY2l0eSkge1xuICAgICAgc29jay5ob2xkZXIgPSAndHJvbGxleSc7XG4gICAgICBzb2NrLmhvbGRlckluZGV4ID0gdGhpcy50cm9sbGV5Lml0ZW1JZHMubGVuZ3RoO1xuICAgICAgdGhpcy50cm9sbGV5Lml0ZW1JZHMucHVzaChzb2NrLmlkKTtcbiAgICB9IGVsc2Uge1xuICAgICAgc29jay5ob2xkZXIgPSAnZmxvb3InO1xuICAgIH1cbiAgICB0aGlzLmh1ZC5vblRvYXN0KHQoJ3RvYXN0Q2F1Z2h0U29jaycpLCAnc29jaycpO1xuICB9XG5cbiAgaGFuZGxlQWN0aW9uKCk6IHZvaWQge1xuICAgIHRoaXMucGVyZm9ybUFjdGlvbigpO1xuICAgIHRoaXMuZW1pdEh1ZCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBwZXJmb3JtQWN0aW9uKCk6IHZvaWQge1xuICAgIC8vIDEuIFN3ZWVwIExpbnQgU3ByaXRlIChjbGVhciBjb3VudGVyISlcbiAgICBjb25zdCBsaW50ID0gdGhpcy5maW5kTmVhcmVzdExpbnQoKTtcbiAgICBpZiAobGludCkge1xuICAgICAgdGhpcy5saW50U3ByaXRlcyA9IHRoaXMubGludFNwcml0ZXMuZmlsdGVyKChsKSA9PiBsLmlkICE9PSBsaW50LmlkKTtcbiAgICAgIHRoaXMuc2NvcmUgKz0gMjU7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2NhdGNoJyk7XG4gICAgICB0aGlzLndvcmxkLnNwYXduUGFydGljbGVzKGxpbnQueCwgMC42LCBsaW50LnosIDB4YzdiZWQ2LCAxNCwgMy4wLCAtMi41KTtcbiAgICAgIHRoaXMuaHVkLm9uVG9hc3QodCgndG9hc3RMaW50Q2xlYXJlZCcpLCAnbGludF9zcHJpdGUnKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyAyLiBDbGVhbiBTcGlsbCBvbiBmbG9vclxuICAgIGNvbnN0IHNwaWxsID0gdGhpcy5maW5kTmVhcmVzdFNwaWxsKCk7XG4gICAgaWYgKHNwaWxsKSB7XG4gICAgICB0aGlzLnNwaWxscyA9IHRoaXMuc3BpbGxzLmZpbHRlcigocykgPT4gcy5pZCAhPT0gc3BpbGwuaWQpO1xuICAgICAgdGhpcy5zY29yZSArPSAxNTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgnZm9sZCcpO1xuICAgICAgdGhpcy53b3JsZC5zcGF3blBhcnRpY2xlcyhzcGlsbC54LCAwLjI1LCBzcGlsbC56LCAweDhhZTZjYiwgMTIsIDIuNCwgLTIuMik7XG4gICAgICB0aGlzLmh1ZC5vblRvYXN0KHQoJ3RvYXN0Q2xlYW5TcGlsbCcpLCAnc3BpbGwnKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyAzLiBDYXRjaCBydW5hd2F5IHNvY2tcbiAgICBjb25zdCByb2d1ZSA9IHRoaXMuZmluZE5lYXJlc3RSdW5hd2F5U29jaygpO1xuICAgIGlmIChyb2d1ZSkge1xuICAgICAgdGhpcy5jYXRjaFNvY2socm9ndWUpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIDQuIEJydXNoIG11ZGR5IGJvb3RzIGF0IEJydXNoIFN0YXRpb24gd2l0aCBGIHRvb1xuICAgIGNvbnN0IGNhcnJpZWQgPSB0aGlzLmdldEl0ZW0odGhpcy5wbGF5ZXIuY2FycnlpbmdJZCk7XG4gICAgaWYgKGNhcnJpZWQgJiYgY2FycmllZC5zdGFnZSA9PT0gJ2RpcnR5JyAmJiBjYXJyaWVkLm5lZWRzQnJ1c2ggJiYgIWNhcnJpZWQuYnJ1c2hlZCAmJiB0aGlzLmlzTmVhckJydXNoU3RhdGlvbigpKSB7XG4gICAgICB0aGlzLmJydXNoSXRlbShjYXJyaWVkKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKGNhcnJpZWQgJiYgY2FycmllZC5zdGFnZSA9PT0gJ2RpcnR5JyAmJiBjYXJyaWVkLm5lZWRzU29ydCAmJiAhY2FycmllZC5zb3J0ZWQgJiYgdGhpcy5pc05lYXJTb3J0QmFza2V0KCkpIHtcbiAgICAgIHRoaXMuc29ydEl0ZW0oY2FycmllZCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gNS4gV2FzaGVyIG1vZGUgdG9nZ2xlIC8gc3RhcnRcbiAgICBjb25zdCBtYWNoaW5lID0gdGhpcy5maW5kTmVhcmVzdE1hY2hpbmUoKTtcbiAgICBpZiAobWFjaGluZSAmJiBtYWNoaW5lLmtpbmQgPT09ICd3YXNoZXInICYmICFtYWNoaW5lLnJ1bm5pbmcgJiYgIW1hY2hpbmUuZG9uZSkge1xuICAgICAgbWFjaGluZS5tb2RlID0gbWFjaGluZS5tb2RlID09PSAnc3RhbmRhcmQnID8gJ2RlbGljYXRlJyA6ICdzdGFuZGFyZCc7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ3RvZ2dsZScpO1xuICAgICAgdGhpcy53b3JsZC5zcGF3blBhcnRpY2xlcyhcbiAgICAgICAgbWFjaGluZS54LFxuICAgICAgICAxLjU1LFxuICAgICAgICBtYWNoaW5lLnogKyAwLjUsXG4gICAgICAgIG1hY2hpbmUubW9kZSA9PT0gJ2RlbGljYXRlJyA/IDB4OWNlOGZmIDogMHg3ZWUwYzMsXG4gICAgICAgIDYsXG4gICAgICAgIDEuNSxcbiAgICAgICAgMC41LFxuICAgICAgKTtcbiAgICAgIGlmIChtYWNoaW5lLml0ZW1JZCAhPT0gbnVsbCAmJiBtYWNoaW5lLm1pc21hdGNoR3JhY2UgPiAwKSB7XG4gICAgICAgIGNvbnN0IGl0ID0gdGhpcy5nZXRJdGVtKG1hY2hpbmUuaXRlbUlkKTtcbiAgICAgICAgaWYgKGl0ICYmIGl0LnJlcXVpcmVkTW9kZSA9PT0gbWFjaGluZS5tb2RlKSB7XG4gICAgICAgICAgbWFjaGluZS5taXNtYXRjaEdyYWNlID0gMDtcbiAgICAgICAgICBtYWNoaW5lLnJ1bm5pbmcgPSB0cnVlO1xuICAgICAgICAgIHRoaXMuYXVkaW8ucGxheSgnd2FzaF9zdGFydCcpO1xuICAgICAgICAgIHRoaXMuaHVkLm9uVG9hc3QodCgndG9hc3REZWxpY2F0ZVN3aXRjaGVkJyksICdkZWxpY2F0ZScpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gNi4gRm9sZCBkcnkgaXRlbSBvbiBGb2xkaW5nIFRhYmxlXG4gICAgaWYgKHRoaXMuaXNOZWFyVGFibGUoKSAmJiB0aGlzLnRhYmxlSXRlbUlkcy5sZW5ndGggPiAwKSB7XG4gICAgICBjb25zdCBkcnlJZCA9IHRoaXMudGFibGVJdGVtSWRzLmZpbmQoKGlkKSA9PiB0aGlzLmdldEl0ZW0oaWQpPy5zdGFnZSA9PT0gJ2RyeScpO1xuICAgICAgaWYgKGRyeUlkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgY29uc3QgaXQgPSB0aGlzLmdldEl0ZW0oZHJ5SWQpITtcbiAgICAgICAgaWYgKHRoaXMuYWN0aXZlVXBncmFkZSA9PT0gJ2ZsYXNoX2ZvbGQnKSB7XG4gICAgICAgICAgaXQuc3RhZ2UgPSAnZm9sZGVkJztcbiAgICAgICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2ZvbGQnKTtcbiAgICAgICAgICB0aGlzLndvcmxkLnNwYXduUGFydGljbGVzKGl0LngsIGl0LnkgKyAwLjMsIGl0LnosIDB4ZmY5ZWJiLCA4LCAyLjAsIC0yLjUpO1xuICAgICAgICAgIGlmICh0aGlzLnR1dG9yaWFsU3RlcCA9PT0gMykgdGhpcy50dXRvcmlhbFN0ZXAgPSA0O1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGl0LnN0YWdlID0gJ2ZvbGRpbmcnO1xuICAgICAgICAgIHRoaXMuZm9sZFRpbWVycy5zZXQoaXQuaWQsIDAuNDUpO1xuICAgICAgICAgIHRoaXMuYXVkaW8ucGxheSgnZm9sZCcpO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyA3LiBBdHRhY2ggLyBkZXRhY2ggdHJvbGxleVxuICAgIGNvbnN0IG5lYXJUcm9sbGV5ID0gZGlzdDJEKHRoaXMucGxheWVyLngsIHRoaXMucGxheWVyLnosIHRoaXMudHJvbGxleS54LCB0aGlzLnRyb2xsZXkueikgPCAyLjI7XG4gICAgaWYgKHRoaXMudHJvbGxleS5hdHRhY2hlZCkge1xuICAgICAgdGhpcy50cm9sbGV5LmF0dGFjaGVkID0gZmFsc2U7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ3RvZ2dsZScpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAobmVhclRyb2xsZXkgJiYgdGhpcy5wbGF5ZXIuY2FycnlpbmdJZCA9PT0gbnVsbCkge1xuICAgICAgdGhpcy50cm9sbGV5LmF0dGFjaGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgndG9nZ2xlJyk7XG4gICAgICB0aGlzLmh1ZC5vblRvYXN0KHQoJ3RvYXN0VHJvbGxleUF0dGFjaGVkJyksICd0cm9sbGV5Jyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICB9XG5cbiAgcmVjb3Zlckl0ZW1zKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgbGV0IHJlY292ZXJlZCA9IDA7XG4gICAgZm9yIChjb25zdCBpdCBvZiB0aGlzLml0ZW1zKSB7XG4gICAgICBpZiAoaXQuaG9sZGVyID09PSAnZmxvb3InIHx8IGl0LnN0YWdlID09PSAncnVuYXdheScpIHtcbiAgICAgICAgY29uc3QgZnJlZVNsb3QgPSBbMCwgMSwgMl0uZmluZChcbiAgICAgICAgICAoc2xvdCkgPT4gIXRoaXMuaXRlbXMuc29tZSgob3RoZXIpID0+IG90aGVyLmhvbGRlciA9PT0gJ2NvdW50ZXInICYmIG90aGVyLmhvbGRlckluZGV4ID09PSBzbG90KSxcbiAgICAgICAgKTtcbiAgICAgICAgaWYgKGZyZWVTbG90ICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICBpdC5ob2xkZXIgPSAnY291bnRlcic7XG4gICAgICAgICAgaXQuaG9sZGVySW5kZXggPSBmcmVlU2xvdDtcbiAgICAgICAgICBpdC54ID0gdGhpcy5sYXlvdXQuY291bnRlclNwb3RzW2ZyZWVTbG90XS54O1xuICAgICAgICAgIGl0LnkgPSAxLjA1O1xuICAgICAgICAgIGl0LnogPSB0aGlzLmxheW91dC5jb3VudGVyU3BvdHNbZnJlZVNsb3RdLno7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgaXQuaG9sZGVyID0gJ2Zsb29yJztcbiAgICAgICAgICBpdC54ID0gLTIuMCArIChyZWNvdmVyZWQgJSAzKSAqIDAuNztcbiAgICAgICAgICBpdC55ID0gMC4wNTtcbiAgICAgICAgICBpdC56ID0gMC44O1xuICAgICAgICB9XG4gICAgICAgIGlmIChpdC5zdGFnZSA9PT0gJ3J1bmF3YXknKSB7XG4gICAgICAgICAgaXQuc3RhZ2UgPSAnZGlydHknO1xuICAgICAgICAgIGl0LnJ1bmF3YXlUaW1lciA9IDE4O1xuICAgICAgICB9XG4gICAgICAgIHRoaXMud29ybGQuc3Bhd25QYXJ0aWNsZXMoaXQueCwgaXQueSArIDAuNCwgaXQueiwgMHg4YWU2Y2IsIDgsIDEuOCwgLTIpO1xuICAgICAgICByZWNvdmVyZWQrKztcbiAgICAgIH1cbiAgICB9XG4gICAgdGhpcy50cm9sbGV5LmF0dGFjaGVkID0gZmFsc2U7XG4gICAgY29uc3Qgc2FmZVQgPSB0aGlzLnJlc29sdmVDaXJjbGVDb2xsaXNpb24odGhpcy50cm9sbGV5LngsIHRoaXMudHJvbGxleS56LCAwLjU1KTtcbiAgICB0aGlzLnRyb2xsZXkueCA9IHNhZmVULng7XG4gICAgdGhpcy50cm9sbGV5LnogPSBzYWZlVC56O1xuICAgIHRoaXMuYXVkaW8ucGxheSgndWknKTtcbiAgICB0aGlzLmh1ZC5vblRvYXN0KFxuICAgICAgcmVjb3ZlcmVkID4gMCA/IHRmKCd0b2FzdFJlY292ZXJlZCcsIHsgbjogcmVjb3ZlcmVkIH0pIDogdCgndG9hc3RBbGxTYWZlJyksXG4gICAgICAncmVjb3ZlcicsXG4gICAgKTtcbiAgfVxuXG4gIHN0ZXAoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGNsYW1wZWREdCA9IE1hdGgubWluKGR0LCAwLjA1KTtcbiAgICB0aGlzLmVsYXBzZWQgKz0gY2xhbXBlZER0O1xuXG4gICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycgJiYgIXRoaXMucGF1c2VkKSB7XG4gICAgICB0aGlzLnN0ZXBTaW11bGF0aW9uKGNsYW1wZWREdCk7XG4gICAgfVxuXG4gICAgY29uc3QgaGlnaGxpZ2h0ID0gdGhpcy5jb21wdXRlSGlnaGxpZ2h0VGFyZ2V0KCk7XG4gICAgY29uc3QgbWF0Y2hlZFpvbmUgPSB0aGlzLmNvbXB1dGVNYXRjaGVkRHJvcFpvbmUoKTtcbiAgICBjb25zdCB0dXRvcmlhbFRhcmdldCA9IHRoaXMuY29tcHV0ZVR1dG9yaWFsV29ybGRQb3MoKTtcblxuICAgIHRoaXMud29ybGQuc3luY1N0YXRlKHtcbiAgICAgIGR0OiBjbGFtcGVkRHQsXG4gICAgICB0aW1lOiB0aGlzLmVsYXBzZWQsXG4gICAgICBwbGF5ZXI6IHtcbiAgICAgICAgeDogdGhpcy5wbGF5ZXIueCxcbiAgICAgICAgejogdGhpcy5wbGF5ZXIueixcbiAgICAgICAgcm90WTogdGhpcy5wbGF5ZXIucm90WSxcbiAgICAgICAgbW92aW5nOiB0aGlzLnBsYXllci5tb3ZpbmcsXG4gICAgICAgIGNhcnJ5aW5nOiB0aGlzLnBsYXllci5jYXJyeWluZ0lkICE9PSBudWxsLFxuICAgICAgICBwdXNoaW5nVHJvbGxleTogdGhpcy50cm9sbGV5LmF0dGFjaGVkLFxuICAgICAgfSxcbiAgICAgIHRyb2xsZXk6IHRoaXMudHJvbGxleSxcbiAgICAgIG1hY2hpbmVzOiB0aGlzLm1hY2hpbmVzLFxuICAgICAgaXRlbXM6IHRoaXMuaXRlbXMsXG4gICAgICBvcmRlcnM6IHRoaXMub3JkZXJzLFxuICAgICAgc3BpbGxzOiB0aGlzLnNwaWxscyxcbiAgICAgIGxpbnRTcHJpdGVzOiB0aGlzLmxpbnRTcHJpdGVzLFxuICAgICAgaGlnaGxpZ2h0UG9zOiBoaWdobGlnaHQsXG4gICAgICBtYXRjaGVkWm9uZSxcbiAgICAgIHR1dG9yaWFsUG9zOiB0dXRvcmlhbFRhcmdldCxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc3RlcFNpbXVsYXRpb24oZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGNmZyA9IFNISUZUU1t0aGlzLnNoaWZ0SWRdO1xuXG4gICAgLy8gU2hpZnQgdGltZXIgJiBncmFjZWZ1bCBvdmVydGltZVxuICAgIGlmIChjZmcuZHVyYXRpb25TZWMgPiAwKSB7XG4gICAgICBpZiAoIXRoaXMuZ3JhY2VPdmVydGltZSkge1xuICAgICAgICB0aGlzLnRpbWVSZW1haW5pbmcgPSBNYXRoLm1heCgwLCB0aGlzLnRpbWVSZW1haW5pbmcgLSBkdCk7XG4gICAgICAgIGlmICh0aGlzLnRpbWVSZW1haW5pbmcgPD0gMCkge1xuICAgICAgICAgIHRoaXMuZ3JhY2VPdmVydGltZSA9IHRydWU7XG4gICAgICAgICAgdGhpcy5ncmFjZVRpbWVyID0gMDtcbiAgICAgICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2RpbmcnKTtcbiAgICAgICAgICB0aGlzLmh1ZC5vblRvYXN0KHQoJ3RvYXN0T3ZlcnRpbWUnKSwgJ3RpbWVyJyk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuZ3JhY2VUaW1lciArPSBkdDtcbiAgICAgICAgaWYgKHRoaXMub3JkZXJzLmxlbmd0aCA9PT0gMCB8fCB0aGlzLmdyYWNlVGltZXIgPj0gMjIpIHtcbiAgICAgICAgICB0aGlzLmZpbmlzaFNoaWZ0KCk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuY29tYm8gPiAxKSB7XG4gICAgICB0aGlzLmNvbWJvVGltZXIgLT0gZHQ7XG4gICAgICBpZiAodGhpcy5jb21ib1RpbWVyIDw9IDApIHRoaXMuY29tYm8gPSAxO1xuICAgIH1cblxuICAgIC8vIEN1c3RvbWVyIHNwYXduaW5nXG4gICAgaWYgKCF0aGlzLmdyYWNlT3ZlcnRpbWUpIHtcbiAgICAgIHRoaXMuc3Bhd25UaW1lciAtPSBkdDtcbiAgICAgIGlmICh0aGlzLnNwYXduVGltZXIgPD0gMCkge1xuICAgICAgICBjb25zdCBhY2NlbCA9IHRoaXMuc2hpZnRJZCA9PT0gJ2VuZGxlc3MnID8gTWF0aC5tYXgoMC41NSwgMSAtIHRoaXMuY29tcGxldGVkQ291bnQgKiAwLjAyKSA6IDE7XG4gICAgICAgIHRoaXMuc3Bhd25UaW1lciA9IGNmZy5zcGF3bkludGVydmFsU2VjICogYWNjZWw7XG4gICAgICAgIHRoaXMuc3Bhd25PcmRlcihmYWxzZSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gTGludCBTcHJpdGUgc3Bhd25pbmcgJiBnZW50bGUgbGFuZSBzd2F5XG4gICAgaWYgKGNmZy5saW50U3ByaXRlSW50ZXJ2YWxTZWMgPiAwICYmICF0aGlzLmdyYWNlT3ZlcnRpbWUpIHtcbiAgICAgIHRoaXMubGludFNwYXduVGltZXIgLT0gZHQ7XG4gICAgICBpZiAodGhpcy5saW50U3Bhd25UaW1lciA8PSAwKSB7XG4gICAgICAgIHRoaXMubGludFNwYXduVGltZXIgPSBjZmcubGludFNwcml0ZUludGVydmFsU2VjO1xuICAgICAgICB0aGlzLnNwYXduTGludFNwcml0ZSgpO1xuICAgICAgfVxuICAgIH1cbiAgICBmb3IgKGNvbnN0IGwgb2YgdGhpcy5saW50U3ByaXRlcykge1xuICAgICAgbC5waGFzZSArPSBkdCAqIDIuMTtcbiAgICAgIGwueCA9IGwuYmFzZVggKyBNYXRoLnNpbihsLnBoYXNlKSAqIDAuMzU7XG4gICAgICBsLnogPSBsLmJhc2VaICsgTWF0aC5jb3MobC5waGFzZSAqIDAuOCkgKiAwLjIyO1xuICAgIH1cblxuICAgIC8vIEV4cHJlc3MgVW5pZm9ybSBjb3VudGRvd24gKGZvcmdpdmluZzogb25seSBib251cyBleHBpcmVzLCBuZXZlciBkZWxldGVzIGl0ZW0pXG4gICAgZm9yIChjb25zdCBpdCBvZiB0aGlzLml0ZW1zKSB7XG4gICAgICBpZiAoaXQuZXhwcmVzc1RpbWVyID4gMCkge1xuICAgICAgICBpdC5leHByZXNzVGltZXIgPSBNYXRoLm1heCgwLCBpdC5leHByZXNzVGltZXIgLSBkdCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gU3BpbGxzIGFnZVxuICAgIGZvciAoY29uc3QgcyBvZiB0aGlzLnNwaWxscykge1xuICAgICAgcy5hZ2UgKz0gZHQ7XG4gICAgfVxuXG4gICAgLy8gUGxheWVyIG1vdmVtZW50XG4gICAgbGV0IG14ID0gMDtcbiAgICBsZXQgbXogPSAwO1xuICAgIGlmICh0aGlzLmtleXMuaGFzKCdhJykgfHwgdGhpcy5rZXlzLmhhcygnS2V5QScpIHx8IHRoaXMua2V5cy5oYXMoJ0Fycm93TGVmdCcpKSBteCAtPSAxO1xuICAgIGlmICh0aGlzLmtleXMuaGFzKCdkJykgfHwgdGhpcy5rZXlzLmhhcygnS2V5RCcpIHx8IHRoaXMua2V5cy5oYXMoJ0Fycm93UmlnaHQnKSkgbXggKz0gMTtcbiAgICBpZiAodGhpcy5rZXlzLmhhcygndycpIHx8IHRoaXMua2V5cy5oYXMoJ0tleVcnKSB8fCB0aGlzLmtleXMuaGFzKCdBcnJvd1VwJykpIG16IC09IDE7XG4gICAgaWYgKHRoaXMua2V5cy5oYXMoJ3MnKSB8fCB0aGlzLmtleXMuaGFzKCdLZXlTJykgfHwgdGhpcy5rZXlzLmhhcygnQXJyb3dEb3duJykpIG16ICs9IDE7XG5cbiAgICBjb25zdCBncCA9IHBvbGxIYXJkd2FyZUdhbWVwYWQoKTtcbiAgICBpZiAoTWF0aC5hYnMoZ3AubW92ZVgpID4gMC4xKSBteCA9IGdwLm1vdmVYO1xuICAgIGlmIChNYXRoLmFicyhncC5tb3ZlWikgPiAwLjEpIG16ID0gZ3AubW92ZVo7XG4gICAgaWYgKGdwLnBpY2tQcmVzc2VkKSB0aGlzLmhhbmRsZVBpY2tEcm9wKCk7XG4gICAgaWYgKGdwLmFjdGlvblByZXNzZWQpIHRoaXMuaGFuZGxlQWN0aW9uKCk7XG5cbiAgICBjb25zdCBsZW4gPSBNYXRoLmh5cG90KG14LCBteik7XG4gICAgdGhpcy5wbGF5ZXIubW92aW5nID0gbGVuID4gMC4wODtcbiAgICBpZiAodGhpcy5wbGF5ZXIubW92aW5nKSB7XG4gICAgICBjb25zdCBueCA9IG14IC8gTWF0aC5tYXgoMSwgbGVuKTtcbiAgICAgIGNvbnN0IG56ID0gbXogLyBNYXRoLm1heCgxLCBsZW4pO1xuICAgICAgbGV0IHNwZWVkID0gNS40O1xuICAgICAgY29uc3QgY2FycmllZCA9IHRoaXMuZ2V0SXRlbSh0aGlzLnBsYXllci5jYXJyeWluZ0lkKTtcbiAgICAgIGlmIChjYXJyaWVkICYmIGNhcnJpZWQuc3RhZ2UgPT09ICd3ZXQnKSB7XG4gICAgICAgIGlmIChjYXJyaWVkLmtpbmQgPT09ICdxdWlsdCcpIHNwZWVkID0gMi4zNTtcbiAgICAgICAgZWxzZSBpZiAoY2FycmllZC5raW5kID09PSAncmFpbmNvYXQnKSBzcGVlZCA9IDMuMTtcbiAgICAgICAgZWxzZSBzcGVlZCA9IDMuNjtcbiAgICAgIH0gZWxzZSBpZiAodGhpcy50cm9sbGV5LmF0dGFjaGVkKSB7XG4gICAgICAgIHNwZWVkID0gdGhpcy5hY3RpdmVVcGdyYWRlID09PSAndHVyYm9fY2FydCcgPyA2LjIgOiA1LjI7XG4gICAgICB9XG5cbiAgICAgIC8vIFNwaWxsIHNsb3cgZWZmZWN0XG4gICAgICBjb25zdCBvblNwaWxsID0gdGhpcy5zcGlsbHMuZmluZCgocykgPT4gZGlzdDJEKHRoaXMucGxheWVyLngsIHRoaXMucGxheWVyLnosIHMueCwgcy56KSA8IHMucmFkaXVzICsgMC4yNSk7XG4gICAgICBpZiAob25TcGlsbCkge1xuICAgICAgICBzcGVlZCAqPSAwLjYyO1xuICAgICAgICBpZiAoTWF0aC5yYW5kb20oKSA8IGR0ICogOCkge1xuICAgICAgICAgIGNvbnN0IGNvbCA9IG9uU3BpbGwua2luZCA9PT0gJ2R5ZScgPyAweGQwNmNjNCA6IG9uU3BpbGwua2luZCA9PT0gJ211ZCcgPyAweDdkNTgzYyA6IDB4ZWFmYWZmO1xuICAgICAgICAgIHRoaXMud29ybGQuc3Bhd25QYXJ0aWNsZXModGhpcy5wbGF5ZXIueCwgMC4xNSwgdGhpcy5wbGF5ZXIueiwgY29sLCAxLCAwLjksIC0zLjUpO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IG5leHRQb3MgPSB0aGlzLnJlc29sdmVDaXJjbGVDb2xsaXNpb24oXG4gICAgICAgIHRoaXMucGxheWVyLnggKyBueCAqIHNwZWVkICogZHQsXG4gICAgICAgIHRoaXMucGxheWVyLnogKyBueiAqIHNwZWVkICogZHQsXG4gICAgICAgIDAuNDQsXG4gICAgICApO1xuICAgICAgdGhpcy5wbGF5ZXIueCA9IG5leHRQb3MueDtcbiAgICAgIHRoaXMucGxheWVyLnogPSBuZXh0UG9zLno7XG4gICAgICB0aGlzLnBsYXllci5yb3RZID0gTWF0aC5hdGFuMihueCwgbnopO1xuXG4gICAgICBpZiAodGhpcy50cm9sbGV5LmF0dGFjaGVkKSB7XG4gICAgICAgIGNvbnN0IHR4ID0gdGhpcy5wbGF5ZXIueCArIE1hdGguc2luKHRoaXMucGxheWVyLnJvdFkpICogMC45NjtcbiAgICAgICAgY29uc3QgdHogPSB0aGlzLnBsYXllci56ICsgTWF0aC5jb3ModGhpcy5wbGF5ZXIucm90WSkgKiAwLjk2O1xuICAgICAgICBjb25zdCBzYWZlVCA9IHRoaXMucmVzb2x2ZUNpcmNsZUNvbGxpc2lvbih0eCwgdHosIDAuNTIpO1xuICAgICAgICB0aGlzLnRyb2xsZXkueCA9IHNhZmVULng7XG4gICAgICAgIHRoaXMudHJvbGxleS56ID0gc2FmZVQuejtcbiAgICAgICAgdGhpcy50cm9sbGV5LnJvdFkgPSB0aGlzLnBsYXllci5yb3RZO1xuICAgICAgfVxuXG4gICAgICB0aGlzLnBsYXllci5zdGVwVGltZXIgLT0gZHQ7XG4gICAgICBpZiAodGhpcy5wbGF5ZXIuc3RlcFRpbWVyIDw9IDApIHtcbiAgICAgICAgdGhpcy5wbGF5ZXIuc3RlcFRpbWVyID0gMC4yODtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdzdGVwJywgMC45ICsgTWF0aC5yYW5kb20oKSAqIDAuMjUpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIE1hY2hpbmVzIHRpY2tcbiAgICBmb3IgKGNvbnN0IG0gb2YgdGhpcy5tYWNoaW5lcykge1xuICAgICAgaWYgKG0ubWlzbWF0Y2hHcmFjZSA+IDApIHtcbiAgICAgICAgbS5taXNtYXRjaEdyYWNlIC09IGR0O1xuICAgICAgICBpZiAobS5taXNtYXRjaEdyYWNlIDw9IDApIHtcbiAgICAgICAgICBtLm1pc21hdGNoR3JhY2UgPSAwO1xuICAgICAgICAgIG0ucnVubmluZyA9IHRydWU7XG4gICAgICAgICAgdGhpcy5hdWRpby5wbGF5KCd3YXNoX3N0YXJ0Jyk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGlmIChtLnJ1bm5pbmcgJiYgbS5pdGVtSWQgIT09IG51bGwpIHtcbiAgICAgICAgbS5wcm9ncmVzcyArPSBkdDtcbiAgICAgICAgbS5kcnVtQW5nbGUgKz0gZHQgKiAobS5raW5kID09PSAnd2FzaGVyJyAmJiBtLm1vZGUgPT09ICdkZWxpY2F0ZScgPyA1LjUgOiA5LjUpO1xuXG4gICAgICAgIGNvbnN0IGl0ID0gdGhpcy5nZXRJdGVtKG0uaXRlbUlkKTtcbiAgICAgICAgLy8gRm9hbS1wcm9uZSBwbHVzaCBvdmVyZmxvdyBjaGVja1xuICAgICAgICBpZiAoXG4gICAgICAgICAgbS5raW5kID09PSAnd2FzaGVyJyAmJlxuICAgICAgICAgIGl0Py5mb2FteSAmJlxuICAgICAgICAgICFtLmZvYW1CdXJzdFRyaWdnZXJlZCAmJlxuICAgICAgICAgIG0ucHJvZ3Jlc3MgPj0gbS5kdXJhdGlvbiAqIDAuNTVcbiAgICAgICAgKSB7XG4gICAgICAgICAgbS5mb2FtQnVyc3RUcmlnZ2VyZWQgPSB0cnVlO1xuICAgICAgICAgIHRoaXMuc3Bhd25TcGlsbCgnZm9hbScsIG0ueCwgbS56ICsgMS4xNSk7XG4gICAgICAgICAgdGhpcy53b3JsZC5zcGF3blBhcnRpY2xlcyhtLngsIDEuMSwgbS56ICsgMC42NSwgMHhmZmZmZmYsIDE0LCAyLjUsIC0yLjUpO1xuICAgICAgICAgIHRoaXMuYXVkaW8ucGxheSgnd2FybmluZycpO1xuICAgICAgICAgIHRoaXMuaHVkLm9uVG9hc3QodCgndG9hc3RGb2FtT3ZlcmZsb3cnKSwgJ2J1YmJsZScpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKG0ucHJvZ3Jlc3MgPj0gbS5kdXJhdGlvbikge1xuICAgICAgICAgIG0ucnVubmluZyA9IGZhbHNlO1xuICAgICAgICAgIG0uZG9uZSA9IHRydWU7XG4gICAgICAgICAgbS5wcm9ncmVzcyA9IG0uZHVyYXRpb247XG4gICAgICAgICAgaWYgKGl0KSB7XG4gICAgICAgICAgICBpZiAobS5raW5kID09PSAnd2FzaGVyJykge1xuICAgICAgICAgICAgICBpdC5zdGFnZSA9ICd3ZXQnO1xuICAgICAgICAgICAgICBpZiAoaXQucmVxdWlyZWRNb2RlID09PSAnZGVsaWNhdGUnICYmIG0ubW9kZSAhPT0gJ2RlbGljYXRlJykge1xuICAgICAgICAgICAgICAgIGl0LnNocnVuayA9IHRydWU7XG4gICAgICAgICAgICAgICAgdGhpcy5odWQub25Ub2FzdCh0KCd0b2FzdFNocnVuaycpLCAnZHJvcCcpO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICBpdC5zdGFnZSA9ICdkcnknO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2RpbmcnKTtcbiAgICAgICAgICB0aGlzLndvcmxkLnNwYXduUGFydGljbGVzKG0ueCwgMS40LCBtLnogKyAwLjUsIDB4OGFlNmNiLCAxMCwgMi4wLCAtMi41KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEZvbGRpbmcgdGltZXJzXG4gICAgZm9yIChjb25zdCBbaXRlbUlkLCB0UmVtXSBvZiB0aGlzLmZvbGRUaW1lcnMuZW50cmllcygpKSB7XG4gICAgICBjb25zdCByZW0gPSB0UmVtIC0gZHQ7XG4gICAgICBpZiAocmVtIDw9IDApIHtcbiAgICAgICAgdGhpcy5mb2xkVGltZXJzLmRlbGV0ZShpdGVtSWQpO1xuICAgICAgICBjb25zdCBpdCA9IHRoaXMuZ2V0SXRlbShpdGVtSWQpO1xuICAgICAgICBpZiAoaXQgJiYgaXQuc3RhZ2UgPT09ICdmb2xkaW5nJykge1xuICAgICAgICAgIGl0LnN0YWdlID0gJ2ZvbGRlZCc7XG4gICAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdmb2xkJyk7XG4gICAgICAgICAgdGhpcy53b3JsZC5zcGF3blBhcnRpY2xlcyhpdC54LCBpdC55ICsgMC4zLCBpdC56LCAweGZmOWViYiwgOCwgMi4wLCAtMi41KTtcbiAgICAgICAgICBpZiAodGhpcy50dXRvcmlhbFN0ZXAgPT09IDMpIHRoaXMudHV0b3JpYWxTdGVwID0gNDtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5mb2xkVGltZXJzLnNldChpdGVtSWQsIHJlbSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gUnVuYXdheSBzb2NrIHRyaWdnZXJzICYgaG9wcGluZyBBSVxuICAgIHRoaXMucnVuYXdheUNoZWNrVGltZXIgLT0gZHQ7XG4gICAgaWYgKHRoaXMucnVuYXdheUNoZWNrVGltZXIgPD0gMCkge1xuICAgICAgdGhpcy5ydW5hd2F5Q2hlY2tUaW1lciA9IDQuNTtcbiAgICAgIGZvciAoY29uc3QgaXQgb2YgdGhpcy5pdGVtcykge1xuICAgICAgICBpZiAoXG4gICAgICAgICAgaXQua2luZCA9PT0gJ3NvY2snICYmXG4gICAgICAgICAgaXQuc3RhZ2UgPT09ICdkaXJ0eScgJiZcbiAgICAgICAgICAoaXQuaG9sZGVyID09PSAnY291bnRlcicgfHwgaXQuaG9sZGVyID09PSAnZmxvb3InKSAmJlxuICAgICAgICAgICEodGhpcy5zaGlmdElkID09PSAncmVndWxhcicgJiYgdGhpcy5jb21wbGV0ZWRDb3VudCA9PT0gMClcbiAgICAgICAgKSB7XG4gICAgICAgICAgaWYgKHRoaXMucm5nKCkgPCBjZmcucnVuYXdheUNoYW5jZSkge1xuICAgICAgICAgICAgaXQuc3RhZ2UgPSAncnVuYXdheSc7XG4gICAgICAgICAgICBpdC5ob2xkZXIgPSAnZmxvb3InO1xuICAgICAgICAgICAgaXQueCA9IC0yLjIgKyAodGhpcy5ybmcoKSAtIDAuNSkgKiAzLjA7XG4gICAgICAgICAgICBpdC55ID0gMC4wNTtcbiAgICAgICAgICAgIGl0LnogPSAwLjQgKyAodGhpcy5ybmcoKSAtIDAuNSkgKiAxLjQ7XG4gICAgICAgICAgICBjb25zdCBhbmcgPSB0aGlzLnJuZygpICogTWF0aC5QSSAqIDI7XG4gICAgICAgICAgICBjb25zdCBzcGQgPSB0aGlzLmFjdGl2ZVVwZ3JhZGUgPT09ICdzb2NrX21hZ25ldCcgPyAxLjE1IDogMi4xNTtcbiAgICAgICAgICAgIGl0LnZ4ID0gTWF0aC5jb3MoYW5nKSAqIHNwZDtcbiAgICAgICAgICAgIGl0LnZ6ID0gTWF0aC5zaW4oYW5nKSAqIHNwZDtcbiAgICAgICAgICAgIHRoaXMuYXVkaW8ucGxheSgnd2FybmluZycpO1xuICAgICAgICAgICAgdGhpcy5odWQub25Ub2FzdCh0KCd0b2FzdFNvY2tFc2NhcGUnKSwgJ3NvY2snKTtcbiAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIGZvciAoY29uc3QgaXQgb2YgdGhpcy5pdGVtcykge1xuICAgICAgaWYgKGl0LnN0YWdlID09PSAncnVuYXdheScpIHtcbiAgICAgICAgaXQuaG9wUGhhc2UgKz0gZHQgKiAxMTtcbiAgICAgICAgY29uc3QgZHggPSBpdC54IC0gdGhpcy5wbGF5ZXIueDtcbiAgICAgICAgY29uc3QgZHogPSBpdC56IC0gdGhpcy5wbGF5ZXIuejtcbiAgICAgICAgY29uc3QgZCA9IE1hdGguaHlwb3QoZHgsIGR6KTtcbiAgICAgICAgY29uc3Qgc3BkID0gdGhpcy5hY3RpdmVVcGdyYWRlID09PSAnc29ja19tYWduZXQnID8gMS4xIDogMi4yO1xuICAgICAgICBpZiAoZCA8IDIuNiAmJiBkID4gMC4wNSkge1xuICAgICAgICAgIGl0LnZ4ID0gKGR4IC8gZCkgKiBzcGQ7XG4gICAgICAgICAgaXQudnogPSAoZHogLyBkKSAqIHNwZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBueCA9IGl0LnggKyBpdC52eCAqIGR0O1xuICAgICAgICBjb25zdCBueiA9IGl0LnogKyBpdC52eiAqIGR0O1xuICAgICAgICBpZiAobnggPCAtNi4xIHx8IG54ID4gMy42KSBpdC52eCA9IC1pdC52eDtcbiAgICAgICAgaWYgKG56IDwgLTIuMyB8fCBueiA+IDEuMykgaXQudnogPSAtaXQudno7XG4gICAgICAgIGNvbnN0IHNhZmUgPSB0aGlzLnJlc29sdmVDaXJjbGVDb2xsaXNpb24obngsIG56LCAwLjM1LCBmYWxzZSk7XG4gICAgICAgIGl0LnggPSBzYWZlLng7XG4gICAgICAgIGl0LnogPSBzYWZlLno7XG4gICAgICAgIGl0LnJvdFkgPSBNYXRoLmF0YW4yKGl0LnZ4LCBpdC52eik7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gU3luYyBjYXJyaWVkIC8gdHJvbGxleSBpdGVtIGNvb3JkaW5hdGVzXG4gICAgZm9yIChjb25zdCBpdCBvZiB0aGlzLml0ZW1zKSB7XG4gICAgICBpZiAoaXQuaG9sZGVyID09PSAncGxheWVyJykge1xuICAgICAgICBpdC54ID0gdGhpcy5wbGF5ZXIueCArIE1hdGguc2luKHRoaXMucGxheWVyLnJvdFkpICogMC41NjtcbiAgICAgICAgaXQueSA9IDAuNjU7XG4gICAgICAgIGl0LnogPSB0aGlzLnBsYXllci56ICsgTWF0aC5jb3ModGhpcy5wbGF5ZXIucm90WSkgKiAwLjU2O1xuICAgICAgfSBlbHNlIGlmIChpdC5ob2xkZXIgPT09ICd0cm9sbGV5Jykge1xuICAgICAgICBpdC54ID0gdGhpcy50cm9sbGV5Lng7XG4gICAgICAgIGl0LnkgPSAwLjc4ICsgTWF0aC5mbG9vcihpdC5ob2xkZXJJbmRleCAvIDIpICogMC4xODtcbiAgICAgICAgaXQueiA9IHRoaXMudHJvbGxleS56O1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIE9yZGVycyBsZWF2aW5nIGNsZWFudXBcbiAgICBmb3IgKGxldCBpID0gdGhpcy5vcmRlcnMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IG8gPSB0aGlzLm9yZGVyc1tpXTtcbiAgICAgIGlmIChvLmhhcHB5VGltZXIgPiAwKSBvLmhhcHB5VGltZXIgLT0gZHQ7XG4gICAgICBpZiAoby5sZWF2aW5nICYmIG8uaGFwcHlUaW1lciA8PSAwKSB7XG4gICAgICAgIHRoaXMub3JkZXJzLnNwbGljZShpLCAxKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLmVtaXRIdWQoKTtcbiAgfVxuXG4gIHByaXZhdGUgZmluaXNoU2hpZnQoKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgIHRoaXMudHJvbGxleS5hdHRhY2hlZCA9IGZhbHNlO1xuICAgIHRoaXMuaHVkLm9uU2hpZnRDb21wbGV0ZSh7XG4gICAgICBzaGlmdElkOiB0aGlzLnNoaWZ0SWQsXG4gICAgICBzY29yZTogdGhpcy5zY29yZSxcbiAgICAgIGNvbXBsZXRlZENvdW50OiB0aGlzLmNvbXBsZXRlZENvdW50LFxuICAgICAgcGVyZmVjdENvdW50OiB0aGlzLnBlcmZlY3RDb3VudCxcbiAgICAgIHNlZWQ6IHRoaXMuc2VlZCxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgY29tcHV0ZU1hdGNoZWREcm9wWm9uZSgpOiB7IHg6IG51bWJlcjsgejogbnVtYmVyOyBjb2xvcjogbnVtYmVyIH0gfCBudWxsIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FycmllZCA9XG4gICAgICB0aGlzLmdldEl0ZW0odGhpcy5wbGF5ZXIuY2FycnlpbmdJZCkgPz9cbiAgICAgICh0aGlzLnRyb2xsZXkuYXR0YWNoZWQgJiYgdGhpcy50cm9sbGV5Lml0ZW1JZHMubGVuZ3RoID4gMFxuICAgICAgICA/IHRoaXMuZ2V0SXRlbSh0aGlzLnRyb2xsZXkuaXRlbUlkc1swXSlcbiAgICAgICAgOiB1bmRlZmluZWQpO1xuICAgIGlmICghY2FycmllZCkgcmV0dXJuIG51bGw7XG5cbiAgICBpZiAoY2FycmllZC5zdGFnZSA9PT0gJ2RpcnR5Jykge1xuICAgICAgaWYgKGNhcnJpZWQubmVlZHNTb3J0ICYmICFjYXJyaWVkLnNvcnRlZCAmJiB0aGlzLmxheW91dC5zb3J0QmFza2V0KSB7XG4gICAgICAgIHJldHVybiB7IHg6IHRoaXMubGF5b3V0LnNvcnRCYXNrZXQueCwgejogdGhpcy5sYXlvdXQuc29ydEJhc2tldC56LCBjb2xvcjogMHhkMDZjYzQgfTtcbiAgICAgIH1cbiAgICAgIGlmIChjYXJyaWVkLm5lZWRzQnJ1c2ggJiYgIWNhcnJpZWQuYnJ1c2hlZCAmJiB0aGlzLmxheW91dC5icnVzaFN0YXRpb24pIHtcbiAgICAgICAgcmV0dXJuIHsgeDogdGhpcy5sYXlvdXQuYnJ1c2hTdGF0aW9uLngsIHo6IHRoaXMubGF5b3V0LmJydXNoU3RhdGlvbi56LCBjb2xvcjogMHhmZjg1NzcgfTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHcgPSB0aGlzLm1hY2hpbmVzLmZpbmQoKG0pID0+IG0ua2luZCA9PT0gJ3dhc2hlcicgJiYgbS5pdGVtSWQgPT09IG51bGwpO1xuICAgICAgaWYgKHcpIHJldHVybiB7IHg6IHcueCwgejogdy56ICsgMC45MiwgY29sb3I6IDB4M2RiODk4IH07XG4gICAgfSBlbHNlIGlmIChjYXJyaWVkLnN0YWdlID09PSAnd2V0Jykge1xuICAgICAgY29uc3QgZCA9IHRoaXMubWFjaGluZXMuZmluZCgobSkgPT4gbS5raW5kID09PSAnZHJ5ZXInICYmIG0uaXRlbUlkID09PSBudWxsKTtcbiAgICAgIGlmIChkKSByZXR1cm4geyB4OiBkLngsIHo6IGQueiArIDAuOTIsIGNvbG9yOiAweGYwYjQyOSB9O1xuICAgIH0gZWxzZSBpZiAoY2FycmllZC5zdGFnZSA9PT0gJ2RyeScpIHtcbiAgICAgIHJldHVybiB7IHg6IHRoaXMubGF5b3V0LnRhYmxlLngsIHo6IHRoaXMubGF5b3V0LnRhYmxlLnosIGNvbG9yOiAweGZmOWViYiB9O1xuICAgIH0gZWxzZSBpZiAoY2FycmllZC5zdGFnZSA9PT0gJ2ZvbGRlZCcpIHtcbiAgICAgIGNvbnN0IHIgPSB0aGlzLmxheW91dC5yYWNrcy5maW5kKChyaykgPT4gcmsuY29sb3IgPT09IGNhcnJpZWQuY29sb3IpO1xuICAgICAgaWYgKHIpIHJldHVybiB7IHg6IHIueCwgejogci56IC0gMC44OCwgY29sb3I6IENPTE9SX01FVEFbci5jb2xvcl0ubnVtIH07XG4gICAgfVxuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgcHJpdmF0ZSBjb21wdXRlSGlnaGxpZ2h0VGFyZ2V0KCk6IHsgeDogbnVtYmVyOyB6OiBudW1iZXIgfSB8IG51bGwge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBsaW50ID0gdGhpcy5maW5kTmVhcmVzdExpbnQoKTtcbiAgICBpZiAobGludCkgcmV0dXJuIHsgeDogbGludC54LCB6OiBsaW50LnogfTtcbiAgICBjb25zdCBzcGlsbCA9IHRoaXMuZmluZE5lYXJlc3RTcGlsbCgpO1xuICAgIGlmIChzcGlsbCkgcmV0dXJuIHsgeDogc3BpbGwueCwgejogc3BpbGwueiB9O1xuXG4gICAgY29uc3QgY2FycmllZCA9IHRoaXMuZ2V0SXRlbSh0aGlzLnBsYXllci5jYXJyeWluZ0lkKTtcbiAgICBjb25zdCBtID0gdGhpcy5maW5kTmVhcmVzdE1hY2hpbmUoKTtcbiAgICBjb25zdCByID0gdGhpcy5maW5kTmVhcmVzdFJhY2soKTtcbiAgICBjb25zdCBuZWFyVGFibGUgPSB0aGlzLmlzTmVhclRhYmxlKCk7XG4gICAgY29uc3QgbmVhclNvcnQgPSB0aGlzLmlzTmVhclNvcnRCYXNrZXQoKTtcbiAgICBjb25zdCBuZWFyQnJ1c2ggPSB0aGlzLmlzTmVhckJydXNoU3RhdGlvbigpO1xuXG4gICAgaWYgKGNhcnJpZWQpIHtcbiAgICAgIGlmIChuZWFyU29ydCAmJiB0aGlzLmxheW91dC5zb3J0QmFza2V0ICYmIGNhcnJpZWQubmVlZHNTb3J0ICYmICFjYXJyaWVkLnNvcnRlZCkge1xuICAgICAgICByZXR1cm4geyB4OiB0aGlzLmxheW91dC5zb3J0QmFza2V0LngsIHo6IHRoaXMubGF5b3V0LnNvcnRCYXNrZXQueiB9O1xuICAgICAgfVxuICAgICAgaWYgKG5lYXJCcnVzaCAmJiB0aGlzLmxheW91dC5icnVzaFN0YXRpb24gJiYgY2FycmllZC5uZWVkc0JydXNoICYmICFjYXJyaWVkLmJydXNoZWQpIHtcbiAgICAgICAgcmV0dXJuIHsgeDogdGhpcy5sYXlvdXQuYnJ1c2hTdGF0aW9uLngsIHo6IHRoaXMubGF5b3V0LmJydXNoU3RhdGlvbi56IH07XG4gICAgICB9XG4gICAgICBpZiAoXG4gICAgICAgIG0gJiZcbiAgICAgICAgKChtLmtpbmQgPT09ICd3YXNoZXInICYmIG0uaXRlbUlkID09PSBudWxsICYmIGNhcnJpZWQuc3RhZ2UgPT09ICdkaXJ0eScpIHx8XG4gICAgICAgICAgKG0ua2luZCA9PT0gJ2RyeWVyJyAmJiBtLml0ZW1JZCA9PT0gbnVsbCAmJiBjYXJyaWVkLnN0YWdlID09PSAnd2V0JykpXG4gICAgICApIHtcbiAgICAgICAgcmV0dXJuIHsgeDogbS54LCB6OiBtLnogKyAwLjkyIH07XG4gICAgICB9XG4gICAgICBpZiAobmVhclRhYmxlICYmIGNhcnJpZWQuc3RhZ2UgPT09ICdkcnknKSByZXR1cm4geyB4OiB0aGlzLmxheW91dC50YWJsZS54LCB6OiB0aGlzLmxheW91dC50YWJsZS56IH07XG4gICAgICBpZiAociAmJiBjYXJyaWVkLnN0YWdlID09PSAnZm9sZGVkJykgcmV0dXJuIHsgeDogci54LCB6OiByLnogLSAwLjg4IH07XG4gICAgfVxuXG4gICAgaWYgKG0pIHJldHVybiB7IHg6IG0ueCwgejogbS56ICsgMC45MiB9O1xuICAgIGlmIChyKSByZXR1cm4geyB4OiByLngsIHo6IHIueiAtIDAuODggfTtcbiAgICBpZiAobmVhclRhYmxlKSByZXR1cm4geyB4OiB0aGlzLmxheW91dC50YWJsZS54LCB6OiB0aGlzLmxheW91dC50YWJsZS56IH07XG4gICAgaWYgKG5lYXJTb3J0ICYmIHRoaXMubGF5b3V0LnNvcnRCYXNrZXQpIHJldHVybiB7IHg6IHRoaXMubGF5b3V0LnNvcnRCYXNrZXQueCwgejogdGhpcy5sYXlvdXQuc29ydEJhc2tldC56IH07XG4gICAgaWYgKG5lYXJCcnVzaCAmJiB0aGlzLmxheW91dC5icnVzaFN0YXRpb24pIHJldHVybiB7IHg6IHRoaXMubGF5b3V0LmJydXNoU3RhdGlvbi54LCB6OiB0aGlzLmxheW91dC5icnVzaFN0YXRpb24ueiB9O1xuICAgIGNvbnN0IHJvZ3VlID0gdGhpcy5maW5kTmVhcmVzdFJ1bmF3YXlTb2NrKCk7XG4gICAgaWYgKHJvZ3VlKSByZXR1cm4geyB4OiByb2d1ZS54LCB6OiByb2d1ZS56IH07XG4gICAgY29uc3QgbG9vc2UgPSB0aGlzLmZpbmROZWFyZXN0TG9vc2VJdGVtKCk7XG4gICAgaWYgKGxvb3NlKSByZXR1cm4geyB4OiBsb29zZS54LCB6OiBsb29zZS56IH07XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cblxuICBwcml2YXRlIGNvbXB1dGVUdXRvcmlhbFdvcmxkUG9zKCk6IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHo6IG51bWJlciB9IHwgbnVsbCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy50dXRvcmlhbFN0ZXAgPj0gNSkgcmV0dXJuIG51bGw7XG4gICAgaWYgKHRoaXMudHV0b3JpYWxTdGVwID09PSAwKSB7XG4gICAgICBjb25zdCBmaXJzdCA9IHRoaXMuaXRlbXMuZmluZCgoaXQpID0+IGl0LnN0YWdlID09PSAnZGlydHknKTtcbiAgICAgIHJldHVybiBmaXJzdCA/IHsgeDogZmlyc3QueCwgeTogZmlyc3QueSwgejogZmlyc3QueiB9IDogbnVsbDtcbiAgICB9XG4gICAgaWYgKHRoaXMudHV0b3JpYWxTdGVwID09PSAxKSB7XG4gICAgICBjb25zdCB3ID0gdGhpcy5tYWNoaW5lcy5maW5kKChtKSA9PiBtLmtpbmQgPT09ICd3YXNoZXInICYmIG0uaXRlbUlkID09PSBudWxsKTtcbiAgICAgIHJldHVybiB3ID8geyB4OiB3LngsIHk6IDEuNSwgejogdy56IH0gOiBudWxsO1xuICAgIH1cbiAgICBpZiAodGhpcy50dXRvcmlhbFN0ZXAgPT09IDIpIHtcbiAgICAgIGNvbnN0IHdEb25lID0gdGhpcy5tYWNoaW5lcy5maW5kKChtKSA9PiBtLmtpbmQgPT09ICd3YXNoZXInICYmIG0uZG9uZSk7XG4gICAgICBpZiAod0RvbmUpIHJldHVybiB7IHg6IHdEb25lLngsIHk6IDEuNSwgejogd0RvbmUueiB9O1xuICAgICAgY29uc3QgZCA9IHRoaXMubWFjaGluZXMuZmluZCgobSkgPT4gbS5raW5kID09PSAnZHJ5ZXInICYmIG0uaXRlbUlkID09PSBudWxsKTtcbiAgICAgIHJldHVybiBkID8geyB4OiBkLngsIHk6IDEuNSwgejogZC56IH0gOiBudWxsO1xuICAgIH1cbiAgICBpZiAodGhpcy50dXRvcmlhbFN0ZXAgPT09IDMpIHtcbiAgICAgIGNvbnN0IGREb25lID0gdGhpcy5tYWNoaW5lcy5maW5kKChtKSA9PiBtLmtpbmQgPT09ICdkcnllcicgJiYgbS5kb25lKTtcbiAgICAgIGlmIChkRG9uZSkgcmV0dXJuIHsgeDogZERvbmUueCwgeTogMS41LCB6OiBkRG9uZS56IH07XG4gICAgICByZXR1cm4geyB4OiB0aGlzLmxheW91dC50YWJsZS54LCB5OiAxLjI1LCB6OiB0aGlzLmxheW91dC50YWJsZS56IH07XG4gICAgfVxuICAgIGlmICh0aGlzLnR1dG9yaWFsU3RlcCA9PT0gNCkge1xuICAgICAgY29uc3QgZm9sZGVkT25UYWJsZSA9IHRoaXMudGFibGVJdGVtSWRzLnNvbWUoKGlkKSA9PiB0aGlzLmdldEl0ZW0oaWQpPy5zdGFnZSA9PT0gJ2ZvbGRlZCcpO1xuICAgICAgaWYgKGZvbGRlZE9uVGFibGUgJiYgdGhpcy5nZXRJdGVtKHRoaXMucGxheWVyLmNhcnJ5aW5nSWQpPy5zdGFnZSAhPT0gJ2ZvbGRlZCcpIHtcbiAgICAgICAgcmV0dXJuIHsgeDogdGhpcy5sYXlvdXQudGFibGUueCwgeTogMS4yNSwgejogdGhpcy5sYXlvdXQudGFibGUueiB9O1xuICAgICAgfVxuICAgICAgY29uc3QgaXRlbSA9IHRoaXMuZ2V0SXRlbSh0aGlzLnBsYXllci5jYXJyeWluZ0lkKSA/PyB0aGlzLml0ZW1zLmZpbmQoKGl0KSA9PiBpdC5zdGFnZSA9PT0gJ2ZvbGRlZCcpO1xuICAgICAgY29uc3QgciA9IGl0ZW0gPyB0aGlzLmxheW91dC5yYWNrcy5maW5kKChyaykgPT4gcmsuY29sb3IgPT09IGl0ZW0uY29sb3IpIDogdGhpcy5sYXlvdXQucmFja3NbMF07XG4gICAgICByZXR1cm4gciA/IHsgeDogci54LCB5OiAxLjQsIHo6IHIueiB9IDogbnVsbDtcbiAgICB9XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cblxuICBwcml2YXRlIGNvbXB1dGVUdXRvcmlhbFRleHQoKTogc3RyaW5nIHwgbnVsbCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy50dXRvcmlhbFN0ZXAgPj0gNSkgcmV0dXJuIG51bGw7XG4gICAgaWYgKHRoaXMudHV0b3JpYWxTdGVwID09PSAwKSByZXR1cm4gdCgndHV0MCcpO1xuICAgIGlmICh0aGlzLnR1dG9yaWFsU3RlcCA9PT0gMSkge1xuICAgICAgY29uc3QgZ3JhY2UgPSB0aGlzLm1hY2hpbmVzLnNvbWUoKG0pID0+IG0ua2luZCA9PT0gJ3dhc2hlcicgJiYgbS5taXNtYXRjaEdyYWNlID4gMCk7XG4gICAgICByZXR1cm4gZ3JhY2UgPyB0KCd0dXQxR3JhY2UnKSA6IHQoJ3R1dDEnKTtcbiAgICB9XG4gICAgaWYgKHRoaXMudHV0b3JpYWxTdGVwID09PSAyKSB7XG4gICAgICBpZiAodGhpcy5tYWNoaW5lcy5zb21lKChtKSA9PiBtLmtpbmQgPT09ICd3YXNoZXInICYmIG0uZG9uZSkpIHJldHVybiB0KCd0dXQyVGFrZScpO1xuICAgICAgaWYgKHRoaXMuaXRlbXMuc29tZSgoaXQpID0+IGl0LnN0YWdlID09PSAnd2V0JyAmJiBpdC5ob2xkZXIgIT09ICd3YXNoZXInKSkgcmV0dXJuIHQoJ3R1dDJEcnknKTtcbiAgICAgIHJldHVybiB0KCd0dXQyV2FpdCcpO1xuICAgIH1cbiAgICBpZiAodGhpcy50dXRvcmlhbFN0ZXAgPT09IDMpIHtcbiAgICAgIGlmICh0aGlzLnRhYmxlSXRlbUlkcy5zb21lKChpZCkgPT4gdGhpcy5nZXRJdGVtKGlkKT8uc3RhZ2UgPT09ICdmb2xkaW5nJykpIHJldHVybiB0KCd0dXQzRm9sZGluZycpO1xuICAgICAgaWYgKHRoaXMudGFibGVJdGVtSWRzLnNvbWUoKGlkKSA9PiB0aGlzLmdldEl0ZW0oaWQpPy5zdGFnZSA9PT0gJ2RyeScpKSByZXR1cm4gdCgndHV0M0ZvbGQnKTtcbiAgICAgIGlmICh0aGlzLm1hY2hpbmVzLnNvbWUoKG0pID0+IG0ua2luZCA9PT0gJ2RyeWVyJyAmJiBtLmRvbmUpKSByZXR1cm4gdCgndHV0M1Rha2UnKTtcbiAgICAgIGlmICh0aGlzLml0ZW1zLnNvbWUoKGl0KSA9PiBpdC5zdGFnZSA9PT0gJ2RyeScgJiYgaXQuaG9sZGVyICE9PSAnZHJ5ZXInKSkgcmV0dXJuIHQoJ3R1dDNQdXQnKTtcbiAgICAgIHJldHVybiB0KCd0dXQzV2FpdCcpO1xuICAgIH1cbiAgICBpZiAodGhpcy50dXRvcmlhbFN0ZXAgPT09IDQpIHtcbiAgICAgIGNvbnN0IGNhcnJpZWQgPSB0aGlzLmdldEl0ZW0odGhpcy5wbGF5ZXIuY2FycnlpbmdJZCk7XG4gICAgICBjb25zdCBmb2xkZWRPblRhYmxlID0gdGhpcy50YWJsZUl0ZW1JZHMuc29tZSgoaWQpID0+IHRoaXMuZ2V0SXRlbShpZCk/LnN0YWdlID09PSAnZm9sZGVkJyk7XG4gICAgICBpZiAoZm9sZGVkT25UYWJsZSAmJiBjYXJyaWVkPy5zdGFnZSAhPT0gJ2ZvbGRlZCcpIHJldHVybiB0KCd0dXQ0UGljaycpO1xuICAgICAgcmV0dXJuIHQoJ3R1dDREZWxpdmVyJyk7XG4gICAgfVxuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgcHJpdmF0ZSBjb21wdXRlQ29udGV4dEhpbnQoKTogQ29udGV4dEhpbnQgfCBudWxsIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIG51bGw7XG5cbiAgICBjb25zdCBsaW50ID0gdGhpcy5maW5kTmVhcmVzdExpbnQoKTtcbiAgICBpZiAobGludCkgcmV0dXJuIHsgaWNvbjogJ2xpbnRfc3ByaXRlJywgdGV4dDogdCgnaGludFN3ZWVwTGludCcpLCBhbGVydDogdHJ1ZSB9O1xuXG4gICAgY29uc3Qgc3BpbGwgPSB0aGlzLmZpbmROZWFyZXN0U3BpbGwoKTtcbiAgICBpZiAoc3BpbGwpIHJldHVybiB7IGljb246ICdzcGlsbCcsIHRleHQ6IHQoJ2hpbnRDbGVhblNwaWxsJykgfTtcblxuICAgIGNvbnN0IHJvZ3VlID0gdGhpcy5maW5kTmVhcmVzdFJ1bmF3YXlTb2NrKCk7XG4gICAgaWYgKHJvZ3VlKSByZXR1cm4geyBpY29uOiAnc29jaycsIHRleHQ6IHQoJ2hpbnRDYXRjaFNvY2snKSwgYWxlcnQ6IHRydWUgfTtcblxuICAgIGNvbnN0IGNhcnJpZWQgPSB0aGlzLmdldEl0ZW0odGhpcy5wbGF5ZXIuY2FycnlpbmdJZCk7XG4gICAgY29uc3QgbWFjaGluZSA9IHRoaXMuZmluZE5lYXJlc3RNYWNoaW5lKCk7XG4gICAgY29uc3QgcmFjayA9IHRoaXMuZmluZE5lYXJlc3RSYWNrKCk7XG4gICAgY29uc3QgbmVhclRhYmxlID0gdGhpcy5pc05lYXJUYWJsZSgpO1xuICAgIGNvbnN0IG5lYXJTb3J0ID0gdGhpcy5pc05lYXJTb3J0QmFza2V0KCk7XG4gICAgY29uc3QgbmVhckJydXNoID0gdGhpcy5pc05lYXJCcnVzaFN0YXRpb24oKTtcbiAgICBjb25zdCBuZWFyVHJvbGxleSA9IGRpc3QyRCh0aGlzLnBsYXllci54LCB0aGlzLnBsYXllci56LCB0aGlzLnRyb2xsZXkueCwgdGhpcy50cm9sbGV5LnopIDwgMi4yO1xuXG4gICAgaWYgKGNhcnJpZWQgJiYgbmVhclNvcnQgJiYgY2FycmllZC5zdGFnZSA9PT0gJ2RpcnR5JyAmJiBjYXJyaWVkLm5lZWRzU29ydCAmJiAhY2FycmllZC5zb3J0ZWQpIHtcbiAgICAgIHJldHVybiB7IGljb246ICdzb3J0X2Jhc2tldCcsIHRleHQ6IHQoJ2hpbnRTb3J0Q2xvYWsnKSB9O1xuICAgIH1cbiAgICBpZiAoY2FycmllZCAmJiBuZWFyQnJ1c2ggJiYgY2FycmllZC5zdGFnZSA9PT0gJ2RpcnR5JyAmJiBjYXJyaWVkLm5lZWRzQnJ1c2ggJiYgIWNhcnJpZWQuYnJ1c2hlZCkge1xuICAgICAgcmV0dXJuIHsgaWNvbjogJ2JydXNoJywgdGV4dDogdCgnaGludEJydXNoQm9vdHMnKSB9O1xuICAgIH1cblxuICAgIGlmIChtYWNoaW5lKSB7XG4gICAgICBpZiAobWFjaGluZS5raW5kID09PSAnd2FzaGVyJykge1xuICAgICAgICBpZiAobWFjaGluZS5taXNtYXRjaEdyYWNlID4gMCkgcmV0dXJuIHsgaWNvbjogJ2RlbGljYXRlJywgdGV4dDogdCgnaGludFN3aXRjaENvbGQnKSwgYWxlcnQ6IHRydWUgfTtcbiAgICAgICAgaWYgKG1hY2hpbmUuZG9uZSkgcmV0dXJuIHsgaWNvbjogJ2Ryb3AnLCB0ZXh0OiB0KCdoaW50VGFrZVdldCcpIH07XG4gICAgICAgIGlmIChjYXJyaWVkPy5zdGFnZSA9PT0gJ2RpcnR5JyAmJiBtYWNoaW5lLml0ZW1JZCA9PT0gbnVsbCkge1xuICAgICAgICAgIHJldHVybiB7IGljb246ICd3YXNoZXInLCB0ZXh0OiB0ZignaGludExvYWRXYXNoZXInLCB7IG1vZGU6IGdldE1vZGVOYW1lKG1hY2hpbmUubW9kZSkgfSkgfTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoIW1hY2hpbmUucnVubmluZyAmJiBtYWNoaW5lLml0ZW1JZCA9PT0gbnVsbCkge1xuICAgICAgICAgIHJldHVybiB7IGljb246IE1PREVfTUVUQVttYWNoaW5lLm1vZGVdLmljb25LZXksIHRleHQ6IHRmKCdoaW50VG9nZ2xlTW9kZScsIHsgbW9kZTogZ2V0TW9kZU5hbWUobWFjaGluZS5tb2RlKSB9KSB9O1xuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBpZiAobWFjaGluZS5kb25lKSByZXR1cm4geyBpY29uOiAnc3VuJywgdGV4dDogdCgnaGludFRha2VEcnknKSB9O1xuICAgICAgICBpZiAoY2FycmllZD8uc3RhZ2UgPT09ICd3ZXQnICYmIG1hY2hpbmUuaXRlbUlkID09PSBudWxsKSB7XG4gICAgICAgICAgcmV0dXJuIHsgaWNvbjogJ2RyeWVyJywgdGV4dDogdCgnaGludExvYWREcnllcicpIH07XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAobmVhclRhYmxlKSB7XG4gICAgICBpZiAoY2FycmllZD8uc3RhZ2UgPT09ICdkcnknKSByZXR1cm4geyBpY29uOiAnc3RpdGNoJywgdGV4dDogdCgnaGludFB1dFRhYmxlJykgfTtcbiAgICAgIGlmICh0aGlzLnRhYmxlSXRlbUlkcy5zb21lKChpZCkgPT4gdGhpcy5nZXRJdGVtKGlkKT8uc3RhZ2UgPT09ICdkcnknKSkge1xuICAgICAgICByZXR1cm4geyBpY29uOiAnc3RpdGNoJywgdGV4dDogdCgnaGludEZvbGQnKSB9O1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMudGFibGVJdGVtSWRzLnNvbWUoKGlkKSA9PiB0aGlzLmdldEl0ZW0oaWQpPy5zdGFnZSA9PT0gJ2ZvbGRpbmcnKSkge1xuICAgICAgICByZXR1cm4geyBpY29uOiAnc3RpdGNoJywgdGV4dDogdCgnaGludEZvbGRpbmcnKSB9O1xuICAgICAgfVxuICAgICAgaWYgKCFjYXJyaWVkICYmIHRoaXMudGFibGVJdGVtSWRzLnNvbWUoKGlkKSA9PiB0aGlzLmdldEl0ZW0oaWQpPy5zdGFnZSA9PT0gJ2ZvbGRlZCcpKSB7XG4gICAgICAgIHJldHVybiB7IGljb246ICdoYW5kJywgdGV4dDogdCgnaGludFRha2VGb2xkZWQnKSB9O1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChyYWNrICYmIGNhcnJpZWQpIHtcbiAgICAgIGNvbnN0IG1pc3NpbmcgPSB0aGlzLmdldE1pc3NpbmdTdGVwUHJvbXB0KGNhcnJpZWQsIHJhY2suY29sb3IpO1xuICAgICAgaWYgKG1pc3NpbmcpIHtcbiAgICAgICAgcmV0dXJuIHsgaWNvbjogbWlzc2luZy5pY29uLCB0ZXh0OiBtaXNzaW5nLnRleHQsIGFsZXJ0OiB0cnVlIH07XG4gICAgICB9XG4gICAgICByZXR1cm4geyBpY29uOiAncmliYm9uJywgdGV4dDogdGYoJ2hpbnREZWxpdmVyJywgeyByYWNrOiBnZXRDb2xvck5hbWUocmFjay5jb2xvcikgfSkgfTtcbiAgICB9XG5cbiAgICBpZiAodGhpcy50cm9sbGV5LmF0dGFjaGVkKSB7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBpY29uOiAndHJvbGxleScsXG4gICAgICAgIHRleHQ6IHRmKCdoaW50VHJvbGxleUNhcnJ5JywgeyBuOiB0aGlzLnRyb2xsZXkuaXRlbUlkcy5sZW5ndGgsIG1heDogdGhpcy50cm9sbGV5Lm1heENhcGFjaXR5IH0pLFxuICAgICAgfTtcbiAgICB9XG4gICAgaWYgKG5lYXJUcm9sbGV5KSB7XG4gICAgICBpZiAoY2FycmllZCkgcmV0dXJuIHsgaWNvbjogJ3Ryb2xsZXknLCB0ZXh0OiB0KCdoaW50VHJvbGxleVB1dCcpIH07XG4gICAgICByZXR1cm4ge1xuICAgICAgICBpY29uOiAndHJvbGxleScsXG4gICAgICAgIHRleHQ6IHRmKCdoaW50VHJvbGxleUlkbGUnLCB7IG46IHRoaXMudHJvbGxleS5pdGVtSWRzLmxlbmd0aCwgbWF4OiB0aGlzLnRyb2xsZXkubWF4Q2FwYWNpdHkgfSksXG4gICAgICB9O1xuICAgIH1cblxuICAgIGlmICghY2FycmllZCkge1xuICAgICAgY29uc3QgbG9vc2UgPSB0aGlzLmZpbmROZWFyZXN0TG9vc2VJdGVtKCk7XG4gICAgICBpZiAobG9vc2UpIHtcbiAgICAgICAgcmV0dXJuIHsgaWNvbjogSVRFTV9NRVRBW2xvb3NlLmtpbmRdLmljb25LZXksIHRleHQ6IHRmKCdoaW50UGlja0l0ZW0nLCB7IGl0ZW06IGdldEl0ZW1OYW1lKGxvb3NlLmtpbmQpIH0pIH07XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgZ2V0TWFya2VyQ29udGV4dCgpOiBXb3JsZE1hcmtlckNvbnRleHQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSB7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBhY3RpdmU6IGZhbHNlLFxuICAgICAgICBuZWFyZXN0TWFjaGluZUlkOiBudWxsLFxuICAgICAgICBuZWFyZXN0UmFja0NvbG9yOiBudWxsLFxuICAgICAgICBuZWFyVGFibGU6IGZhbHNlLFxuICAgICAgICBuZWFyU29ydEJhc2tldDogZmFsc2UsXG4gICAgICAgIG5lYXJCcnVzaFN0YXRpb246IGZhbHNlLFxuICAgICAgICBuZWFyZXN0U3BpbGxJZDogbnVsbCxcbiAgICAgICAgbmVhcmVzdExpbnRJZDogbnVsbCxcbiAgICAgICAgdHV0b3JpYWxNYWNoaW5lSWQ6IG51bGwsXG4gICAgICAgIHR1dG9yaWFsUmFja0NvbG9yOiBudWxsLFxuICAgICAgICB0dXRvcmlhbE5lZWRUYWJsZTogZmFsc2UsXG4gICAgICB9O1xuICAgIH1cblxuICAgIGNvbnN0IG5lYXJlc3RNYWNoaW5lID0gdGhpcy5maW5kTmVhcmVzdE1hY2hpbmUoKTtcbiAgICBjb25zdCBuZWFyZXN0UmFjayA9IHRoaXMuZmluZE5lYXJlc3RSYWNrKCk7XG4gICAgY29uc3QgbmVhclRhYmxlID0gdGhpcy5pc05lYXJUYWJsZSgpO1xuICAgIGNvbnN0IG5lYXJTb3J0QmFza2V0ID0gdGhpcy5pc05lYXJTb3J0QmFza2V0KCk7XG4gICAgY29uc3QgbmVhckJydXNoU3RhdGlvbiA9IHRoaXMuaXNOZWFyQnJ1c2hTdGF0aW9uKCk7XG4gICAgY29uc3QgbmVhcmVzdFNwaWxsID0gdGhpcy5maW5kTmVhcmVzdFNwaWxsKDIuOCk7XG4gICAgY29uc3QgbmVhcmVzdExpbnQgPSB0aGlzLmZpbmROZWFyZXN0TGludCgzLjIpO1xuXG4gICAgbGV0IHR1dG9yaWFsTWFjaGluZUlkOiBudW1iZXIgfCBudWxsID0gbnVsbDtcbiAgICBsZXQgdHV0b3JpYWxSYWNrQ29sb3I6IE9yZGVyQ29sb3IgfCBudWxsID0gbnVsbDtcbiAgICBsZXQgdHV0b3JpYWxOZWVkVGFibGUgPSBmYWxzZTtcblxuICAgIGlmICh0aGlzLnR1dG9yaWFsU3RlcCA9PT0gMSkge1xuICAgICAgY29uc3QgbSA9XG4gICAgICAgIHRoaXMubWFjaGluZXMuZmluZCgoeCkgPT4geC5raW5kID09PSAnd2FzaGVyJyAmJiB4Lm1pc21hdGNoR3JhY2UgPiAwKSA/P1xuICAgICAgICB0aGlzLm1hY2hpbmVzLmZpbmQoKHgpID0+IHgua2luZCA9PT0gJ3dhc2hlcicgJiYgeC5pdGVtSWQgPT09IG51bGwpO1xuICAgICAgdHV0b3JpYWxNYWNoaW5lSWQgPSBtPy5pZCA/PyBudWxsO1xuICAgIH0gZWxzZSBpZiAodGhpcy50dXRvcmlhbFN0ZXAgPT09IDIpIHtcbiAgICAgIGNvbnN0IHdEb25lID0gdGhpcy5tYWNoaW5lcy5maW5kKCh4KSA9PiB4LmtpbmQgPT09ICd3YXNoZXInICYmIHguZG9uZSk7XG4gICAgICBpZiAod0RvbmUpIHtcbiAgICAgICAgdHV0b3JpYWxNYWNoaW5lSWQgPSB3RG9uZS5pZDtcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5pdGVtcy5zb21lKChpdCkgPT4gaXQuc3RhZ2UgPT09ICd3ZXQnICYmIGl0LmhvbGRlciAhPT0gJ3dhc2hlcicpKSB7XG4gICAgICAgIHR1dG9yaWFsTWFjaGluZUlkID0gdGhpcy5tYWNoaW5lcy5maW5kKCh4KSA9PiB4LmtpbmQgPT09ICdkcnllcicgJiYgeC5pdGVtSWQgPT09IG51bGwpPy5pZCA/PyBudWxsO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAodGhpcy50dXRvcmlhbFN0ZXAgPT09IDMpIHtcbiAgICAgIGNvbnN0IGREb25lID0gdGhpcy5tYWNoaW5lcy5maW5kKCh4KSA9PiB4LmtpbmQgPT09ICdkcnllcicgJiYgeC5kb25lKTtcbiAgICAgIGlmIChkRG9uZSkge1xuICAgICAgICB0dXRvcmlhbE1hY2hpbmVJZCA9IGREb25lLmlkO1xuICAgICAgfSBlbHNlIGlmIChcbiAgICAgICAgdGhpcy5pdGVtcy5zb21lKChpdCkgPT4gKGl0LnN0YWdlID09PSAnZHJ5JyB8fCBpdC5zdGFnZSA9PT0gJ2ZvbGRpbmcnKSAmJiBpdC5ob2xkZXIgIT09ICdkcnllcicpXG4gICAgICApIHtcbiAgICAgICAgdHV0b3JpYWxOZWVkVGFibGUgPSB0cnVlO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAodGhpcy50dXRvcmlhbFN0ZXAgPT09IDQpIHtcbiAgICAgIGNvbnN0IGl0ZW0gPSB0aGlzLmdldEl0ZW0odGhpcy5wbGF5ZXIuY2FycnlpbmdJZCkgPz8gdGhpcy5pdGVtcy5maW5kKChpdCkgPT4gaXQuc3RhZ2UgPT09ICdmb2xkZWQnKTtcbiAgICAgIHR1dG9yaWFsUmFja0NvbG9yID0gaXRlbT8uY29sb3IgPz8gbnVsbDtcbiAgICB9XG5cbiAgICByZXR1cm4ge1xuICAgICAgYWN0aXZlOiB0cnVlLFxuICAgICAgbmVhcmVzdE1hY2hpbmVJZDogbmVhcmVzdE1hY2hpbmU/LmlkID8/IG51bGwsXG4gICAgICBuZWFyZXN0UmFja0NvbG9yOiBuZWFyZXN0UmFjaz8uY29sb3IgPz8gbnVsbCxcbiAgICAgIG5lYXJUYWJsZSxcbiAgICAgIG5lYXJTb3J0QmFza2V0LFxuICAgICAgbmVhckJydXNoU3RhdGlvbixcbiAgICAgIG5lYXJlc3RTcGlsbElkOiBuZWFyZXN0U3BpbGw/LmlkID8/IG51bGwsXG4gICAgICBuZWFyZXN0TGludElkOiBuZWFyZXN0TGludD8uaWQgPz8gbnVsbCxcbiAgICAgIHR1dG9yaWFsTWFjaGluZUlkLFxuICAgICAgdHV0b3JpYWxSYWNrQ29sb3IsXG4gICAgICB0dXRvcmlhbE5lZWRUYWJsZSxcbiAgICB9O1xuICB9XG5cbiAgZ2V0U25hcHNob3QoKTogR2FtZVNuYXBzaG90IHtcbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuOiB0aGlzLnNjcmVlbixcbiAgICAgIHNjb3JlOiB0aGlzLnNjb3JlLFxuICAgICAgbGl2ZXM6IDMsXG4gICAgICBjb21wbGV0ZWRDb3VudDogdGhpcy5jb21wbGV0ZWRDb3VudCxcbiAgICAgIGdvYWxPcmRlcnM6IFNISUZUU1t0aGlzLnNoaWZ0SWRdLmdvYWxPcmRlcnMsXG4gICAgICBjb21ibzogdGhpcy5jb21ibyxcbiAgICAgIHNoaWZ0SWQ6IHRoaXMuc2hpZnRJZCxcbiAgICAgIHNlZWQ6IHRoaXMuc2VlZCxcbiAgICAgIGxhbmc6IGdldExhbmcoKSxcbiAgICAgIHRpbWVSZW1haW5pbmc6IE1hdGgucm91bmQodGhpcy50aW1lUmVtYWluaW5nICogMTApIC8gMTAsXG4gICAgICBncmFjZU92ZXJ0aW1lOiB0aGlzLmdyYWNlT3ZlcnRpbWUsXG4gICAgICB0dXRvcmlhbFN0ZXA6IHRoaXMudHV0b3JpYWxTdGVwLFxuICAgICAgc3BpbGxzQ291bnQ6IHRoaXMuc3BpbGxzLmxlbmd0aCxcbiAgICAgIGxpbnRTcHJpdGVzQ291bnQ6IHRoaXMubGludFNwcml0ZXMubGVuZ3RoLFxuICAgICAgcGxheWVyOiB7XG4gICAgICAgIHg6IE1hdGgucm91bmQodGhpcy5wbGF5ZXIueCAqIDEwMCkgLyAxMDAsXG4gICAgICAgIHk6IDAsXG4gICAgICAgIHo6IE1hdGgucm91bmQodGhpcy5wbGF5ZXIueiAqIDEwMCkgLyAxMDAsXG4gICAgICAgIGNhcnJ5aW5nSWQ6IHRoaXMucGxheWVyLmNhcnJ5aW5nSWQsXG4gICAgICAgIHB1c2hpbmdUcm9sbGV5OiB0aGlzLnRyb2xsZXkuYXR0YWNoZWQsXG4gICAgICB9LFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIGVtaXRIdWQoKTogdm9pZCB7XG4gICAgdGhpcy5odWQub25IdWRVcGRhdGUoXG4gICAgICB0aGlzLmdldFNuYXBzaG90KCksXG4gICAgICB0aGlzLm9yZGVycyxcbiAgICAgIHRoaXMuaXRlbXMsXG4gICAgICB0aGlzLmNvbXB1dGVUdXRvcmlhbFRleHQoKSxcbiAgICAgIHRoaXMuY29tcHV0ZUNvbnRleHRIaW50KCksXG4gICAgKTtcbiAgfVxufVxuIiwgImV4cG9ydCBjb25zdCBTVkdfSUNPTlMgPSB7XG4gIGNvaW46IGA8c3ZnIGNsYXNzPVwic3ZnLWljb1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIj48Y2lyY2xlIGN4PVwiMTJcIiBjeT1cIjEyXCIgcj1cIjkuNVwiIGZpbGw9XCIjZmZlMDgyXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjIuMlwiLz48Y2lyY2xlIGN4PVwiMTJcIiBjeT1cIjEyXCIgcj1cIjVcIiBmaWxsPVwiI2ZmZDE2NlwiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIxLjZcIi8+PC9zdmc+YCxcbiAgYmFza2V0OiBgPHN2ZyBjbGFzcz1cInN2Zy1pY29cIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCI+PHBhdGggZD1cIk00IDEwaDE2bC0yIDEwSDZMNCAxMHpcIiBmaWxsPVwiI2ZmOWViYlwiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIyLjJcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiLz48cGF0aCBkPVwiTTMgMTBoMThcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMi42XCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz48cGF0aCBkPVwiTTggMTBsMi01TTE2IDEwbC0yLTVcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMi4yXCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz48L3N2Zz5gLFxuICB0aW1lcjogYDxzdmcgY2xhc3M9XCJzdmctaWNvXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiPjxjaXJjbGUgY3g9XCIxMlwiIGN5PVwiMTNcIiByPVwiOC41XCIgZmlsbD1cIiNmZmY4ZWJcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMi4yXCIvPjxwYXRoIGQ9XCJNMTIgOC41VjEzbDMgMlwiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIyLjJcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIvPjxwYXRoIGQ9XCJNOS41IDIuNWg1XCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjIuNFwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIi8+PC9zdmc+YCxcbiAgZmlyZTogYDxzdmcgY2xhc3M9XCJzdmctaWNvXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiPjxwYXRoIGQ9XCJNMTIgM2MyLjUgMyA2IDYuMiA2IDEwLjVhNiA2IDAgMSAxLTEyIDBjMC0yLjUgMS4zLTQuOCAzLTYuNSAwIDIgMS4yIDMgMi4zIDNDMTEuOCA3LjUgMTEuMiA1LjIgMTIgM3pcIiBmaWxsPVwiI2ZmOTY2NlwiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIyXCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIi8+PC9zdmc+YCxcbiAgZ2xvYmU6IGA8c3ZnIGNsYXNzPVwic3ZnLWljb1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIj48Y2lyY2xlIGN4PVwiMTJcIiBjeT1cIjEyXCIgcj1cIjlcIiBmaWxsPVwiIzhhZTZjYlwiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIyLjFcIi8+PGVsbGlwc2UgY3g9XCIxMlwiIGN5PVwiMTJcIiByeD1cIjQuMlwiIHJ5PVwiOVwiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjEuOFwiLz48cGF0aCBkPVwiTTMuNSA5aDE3TTMuNSAxNWgxN1wiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIxLjhcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIvPjwvc3ZnPmAsXG4gIGhlbHA6IGA8c3ZnIGNsYXNzPVwic3ZnLWljb1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIj48Y2lyY2xlIGN4PVwiMTJcIiBjeT1cIjEyXCIgcj1cIjkuMlwiIGZpbGw9XCIjZmZlMDgyXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjIuMVwiLz48cGF0aCBkPVwiTTkuNSA5LjJhMi43IDIuNyAwIDAgMSA1LjIuOWMwIDEuNy0yLjQgMi0yLjQgMy41XCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMi4yXCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz48Y2lyY2xlIGN4PVwiMTIuM1wiIGN5PVwiMTcuMlwiIHI9XCIxLjJcIiBmaWxsPVwiIzNjMWYzYVwiLz48L3N2Zz5gLFxuICBjaGVjazogYDxzdmcgY2xhc3M9XCJzdmctaWNvXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiPjxjaXJjbGUgY3g9XCIxMlwiIGN5PVwiMTJcIiByPVwiOVwiIGZpbGw9XCIjOGFlNmNiXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjIuMVwiLz48cGF0aCBkPVwiTTggMTIuMmwyLjggMi44IDUuNC01LjhcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIyLjRcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIi8+PC9zdmc+YCxcblxuICAvLyBTb2FwICYgV2FzaCBNYWNoaW5lIGN1c3RvbSBpY29uc1xuICBzb2FwOiBgPHN2ZyBjbGFzcz1cInN2Zy1pY29cIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCI+PHJlY3QgeD1cIjMuNVwiIHk9XCIxMFwiIHdpZHRoPVwiMTRcIiBoZWlnaHQ9XCI5XCIgcng9XCI0XCIgZmlsbD1cIiM4YWU2Y2JcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMi4xXCIvPjxwYXRoIGQ9XCJNNi41IDE0LjVoOFwiIHN0cm9rZT1cIiNmZmY4ZWJcIiBzdHJva2Utd2lkdGg9XCIyXCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz48Y2lyY2xlIGN4PVwiMTcuNVwiIGN5PVwiNy41XCIgcj1cIjNcIiBmaWxsPVwiI2M4ZjdlYVwiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIxLjhcIi8+PGNpcmNsZSBjeD1cIjExXCIgY3k9XCI2XCIgcj1cIjIuMlwiIGZpbGw9XCIjZmZmOGViXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjEuOFwiLz48L3N2Zz5gLFxuICBidWJibGU6IGA8c3ZnIGNsYXNzPVwic3ZnLWljb1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIj48Y2lyY2xlIGN4PVwiOS41XCIgY3k9XCIxMy41XCIgcj1cIjZcIiBmaWxsPVwiIzhhZTZjYlwiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIyXCIvPjxjaXJjbGUgY3g9XCIxNi41XCIgY3k9XCI3LjVcIiByPVwiMy44XCIgZmlsbD1cIiNiOGY1ZTVcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMlwiLz48Y2lyY2xlIGN4PVwiNy41XCIgY3k9XCIxMS41XCIgcj1cIjEuNFwiIGZpbGw9XCIjZmZmOGViXCIvPjwvc3ZnPmAsXG4gIHdhc2hlcjogYDxzdmcgY2xhc3M9XCJzdmctaWNvXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiPjxyZWN0IHg9XCI0XCIgeT1cIjNcIiB3aWR0aD1cIjE2XCIgaGVpZ2h0PVwiMThcIiByeD1cIjMuNVwiIGZpbGw9XCIjZDhmYWVmXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjIuMVwiLz48cGF0aCBkPVwiTTQgOGgxNlwiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIyXCIvPjxjaXJjbGUgY3g9XCI3LjVcIiBjeT1cIjUuNVwiIHI9XCIxXCIgZmlsbD1cIiMzYzFmM2FcIi8+PGNpcmNsZSBjeD1cIjE2LjVcIiBjeT1cIjUuNVwiIHI9XCIxLjJcIiBmaWxsPVwiI2ZmOWViYlwiLz48Y2lyY2xlIGN4PVwiMTJcIiBjeT1cIjE0XCIgcj1cIjQuM1wiIGZpbGw9XCIjOWNlOGZmXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjJcIi8+PHBhdGggZD1cIk05LjUgMTQuMmMxLTEuMiAyLTEuMiAyLjggMHMxLjcgMS4yIDIuMi4xXCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCIjZmZmOGViXCIgc3Ryb2tlLXdpZHRoPVwiMS44XCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz48L3N2Zz5gLFxuICBkcnllcjogYDxzdmcgY2xhc3M9XCJzdmctaWNvXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiPjxyZWN0IHg9XCI0XCIgeT1cIjNcIiB3aWR0aD1cIjE2XCIgaGVpZ2h0PVwiMThcIiByeD1cIjMuNVwiIGZpbGw9XCIjZmZmMGMyXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjIuMVwiLz48cGF0aCBkPVwiTTQgOGgxNlwiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIyXCIvPjxjaXJjbGUgY3g9XCI3LjVcIiBjeT1cIjUuNVwiIHI9XCIxXCIgZmlsbD1cIiMzYzFmM2FcIi8+PGNpcmNsZSBjeD1cIjE2LjVcIiBjeT1cIjUuNVwiIHI9XCIxLjJcIiBmaWxsPVwiI2YwYjQyOVwiLz48Y2lyY2xlIGN4PVwiMTJcIiBjeT1cIjE0XCIgcj1cIjQuM1wiIGZpbGw9XCIjZmZlMDgyXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjJcIi8+PGNpcmNsZSBjeD1cIjEyXCIgY3k9XCIxNFwiIHI9XCIxLjdcIiBmaWxsPVwiI2ZmOWViYlwiLz48L3N2Zz5gLFxuICBzdGl0Y2g6IGA8c3ZnIGNsYXNzPVwic3ZnLWljb1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIj48cmVjdCB4PVwiMy41XCIgeT1cIjYuNVwiIHdpZHRoPVwiMTdcIiBoZWlnaHQ9XCIxMlwiIHJ4PVwiM1wiIGZpbGw9XCIjZmZkOWU2XCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjIuMVwiLz48cGF0aCBkPVwiTTYuNSAxMC41aDNNMTEuNSAxMC41aDNNMTYuNSAxMC41aDFNNi41IDE0LjVoM00xMS41IDE0LjVoM1wiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIxLjlcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIvPjxwYXRoIGQ9XCJNMTYgNGw0IDRcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMi4xXCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz48Y2lyY2xlIGN4PVwiMTkuNVwiIGN5PVwiNC41XCIgcj1cIjEuNFwiIGZpbGw9XCIjZmZlMDgyXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjEuNFwiLz48L3N2Zz5gLFxuXG4gIGRlbGljYXRlOiBgPHN2ZyBjbGFzcz1cInN2Zy1pY29cIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCI+PGNpcmNsZSBjeD1cIjEyXCIgY3k9XCIxMlwiIHI9XCI4LjVcIiBmaWxsPVwiI2Q5ZjRmZlwiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIyXCIvPjxwYXRoIGQ9XCJNMTIgNXYxNE01IDEyaDE0TTcuMiA3LjJsOS42IDkuNk0xNi44IDcuMmwtOS42IDkuNlwiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIxLjlcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIvPjxjaXJjbGUgY3g9XCIxMlwiIGN5PVwiMTJcIiByPVwiMi42XCIgZmlsbD1cIiNmZjllYmJcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMS42XCIvPjwvc3ZnPmAsXG4gIHN1bjogYDxzdmcgY2xhc3M9XCJzdmctaWNvXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiPjxjaXJjbGUgY3g9XCIxMlwiIGN5PVwiMTJcIiByPVwiNVwiIGZpbGw9XCIjZmZlMDgyXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjJcIi8+PHBhdGggZD1cIk0xMiAydjNNMTIgMTl2M00yIDEyaDNNMTkgMTJoM001IDVsMi4yIDIuMk0xNi44IDE2LjhMMTkgMTlNMTkgNWwtMi4yIDIuMk03LjIgMTYuOEw1IDE5XCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjJcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIvPjwvc3ZnPmAsXG4gIHNvY2s6IGA8c3ZnIGNsYXNzPVwic3ZnLWljb1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIj48cGF0aCBkPVwiTTggNGg2djguNWw0IDIuOGEyLjggMi44IDAgMCAxLTMuMiA0LjZMOS4yIDE2LjRBMi41IDIuNSAwIDAgMSA4IDE0LjNWNHpcIiBmaWxsPVwiI2ZmODU3N1wiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIyXCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIi8+PHBhdGggZD1cIk04IDdoNlwiIHN0cm9rZT1cIiNmZmUwODJcIiBzdHJva2Utd2lkdGg9XCIyLjRcIi8+PC9zdmc+YCxcbiAgY29hdDogYDxzdmcgY2xhc3M9XCJzdmctaWNvXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiPjxwYXRoIGQ9XCJNOCA1bDQtMiA0IDIgNCA0LTIuNSAyLjVMMTYgMTB2MTBIOFYxMGwtMS41IDEuNUw0IDlsNC00elwiIGZpbGw9XCIjZmZlMDgyXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjJcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiLz48L3N2Zz5gLFxuICBzaGlydDogYDxzdmcgY2xhc3M9XCJzdmctaWNvXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiPjxwYXRoIGQ9XCJNOCA1aDhsNCA0LTIuNSAyLjVMMTYgMTB2MTBIOFYxMGwtMS41IDEuNUw0IDlsNC00elwiIGZpbGw9XCIjYmZhOGY1XCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjJcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiLz48L3N2Zz5gLFxuXG4gIC8vIDYgTmV3IFYyIExhdW5kcnkgSXRlbSBJY29uc1xuICBjbG9hazogYDxzdmcgY2xhc3M9XCJzdmctaWNvXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiPjxwYXRoIGQ9XCJNMTIgMy41Yy0yLjIgMC0zLjggMS41LTQuMyAzLjVMNCAyMGgxNkwxNi4zIDdjLS41LTItMi4xLTMuNS00LjMtMy41elwiIGZpbGw9XCIjZDA2Y2M0XCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjJcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiLz48Y2lyY2xlIGN4PVwiMTJcIiBjeT1cIjguNVwiIHI9XCIyXCIgZmlsbD1cIiNmZmUwODJcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMS42XCIvPjwvc3ZnPmAsXG4gIHF1aWx0OiBgPHN2ZyBjbGFzcz1cInN2Zy1pY29cIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCI+PHJlY3QgeD1cIjMuNVwiIHk9XCI0LjVcIiB3aWR0aD1cIjE3XCIgaGVpZ2h0PVwiMTVcIiByeD1cIjMuNVwiIGZpbGw9XCIjOWRlMGZmXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjIuMVwiLz48cGF0aCBkPVwiTTEyIDQuNXYxNU0zLjUgMTJoMTdcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMS44XCIvPjxyZWN0IHg9XCI1XCIgeT1cIjZcIiB3aWR0aD1cIjUuOFwiIGhlaWdodD1cIjQuOFwiIHJ4PVwiMVwiIGZpbGw9XCIjZmZmOGViXCIvPjxyZWN0IHg9XCIxMy4yXCIgeT1cIjEzLjJcIiB3aWR0aD1cIjUuOFwiIGhlaWdodD1cIjQuOFwiIHJ4PVwiMVwiIGZpbGw9XCIjZmY5ZWJiXCIvPjwvc3ZnPmAsXG4gIGJvb3RzOiBgPHN2ZyBjbGFzcz1cInN2Zy1pY29cIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCI+PHBhdGggZD1cIk03IDRoNnYxMGg0LjVhMi41IDIuNSAwIDAgMSAwIDVINi41VjRIN3pcIiBmaWxsPVwiI2ZmODU3N1wiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIyXCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIi8+PHBhdGggZD1cIk02LjUgMTYuNWgxMlwiIHN0cm9rZT1cIiM4YjYyNDZcIiBzdHJva2Utd2lkdGg9XCIzXCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz48L3N2Zz5gLFxuICBzY2FyZjogYDxzdmcgY2xhc3M9XCJzdmctaWNvXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiPjxyZWN0IHg9XCI0XCIgeT1cIjZcIiB3aWR0aD1cIjE2XCIgaGVpZ2h0PVwiNlwiIHJ4PVwiM1wiIGZpbGw9XCIjOWNlOGZmXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjJcIi8+PHBhdGggZD1cIk0xNCAxMnY4aDR2LThcIiBmaWxsPVwiI2JmYThmNVwiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIyXCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIi8+PHBhdGggZD1cIk04IDZ2Nk0xMiA2djZcIiBzdHJva2U9XCIjZmZmOGViXCIgc3Ryb2tlLXdpZHRoPVwiMlwiLz48L3N2Zz5gLFxuICBwbHVzaDogYDxzdmcgY2xhc3M9XCJzdmctaWNvXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiPjxjaXJjbGUgY3g9XCI3LjVcIiBjeT1cIjdcIiByPVwiMi42XCIgZmlsbD1cIiNmZmIzY2JcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMS44XCIvPjxjaXJjbGUgY3g9XCIxNi41XCIgY3k9XCI3XCIgcj1cIjIuNlwiIGZpbGw9XCIjZmZiM2NiXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjEuOFwiLz48Y2lyY2xlIGN4PVwiMTJcIiBjeT1cIjEzLjVcIiByPVwiN1wiIGZpbGw9XCIjZmZiM2NiXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjJcIi8+PGNpcmNsZSBjeD1cIjkuOFwiIGN5PVwiMTIuNVwiIHI9XCIxLjJcIiBmaWxsPVwiIzNjMWYzYVwiLz48Y2lyY2xlIGN4PVwiMTQuMlwiIGN5PVwiMTIuNVwiIHI9XCIxLjJcIiBmaWxsPVwiIzNjMWYzYVwiLz48Y2lyY2xlIGN4PVwiMTJcIiBjeT1cIjE1XCIgcj1cIjEuNFwiIGZpbGw9XCIjZmZmOGViXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjEuM1wiLz48L3N2Zz5gLFxuICB1bmlmb3JtOiBgPHN2ZyBjbGFzcz1cInN2Zy1pY29cIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCI+PHBhdGggZD1cIk04IDRoOGw0IDQtMi41IDIuNUwxNiA5LjVWMjBIOFY5LjVMNi41IDEwLjUgNCA4bDQtNHpcIiBmaWxsPVwiIzRmNjZiMFwiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIyXCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIi8+PHBhdGggZD1cIk04IDE0aDhcIiBzdHJva2U9XCIjZmZlMDgyXCIgc3Ryb2tlLXdpZHRoPVwiMi4yXCIvPjxjaXJjbGUgY3g9XCIxMy44XCIgY3k9XCIxMC4yXCIgcj1cIjEuNVwiIGZpbGw9XCIjZmZlMDgyXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjEuMlwiLz48L3N2Zz5gLFxuXG4gIC8vIE5ldyBtZWNoYW5pY3MgaWNvbnNcbiAgc29ydF9iYXNrZXQ6IGA8c3ZnIGNsYXNzPVwic3ZnLWljb1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIj48cmVjdCB4PVwiMy41XCIgeT1cIjdcIiB3aWR0aD1cIjE3XCIgaGVpZ2h0PVwiMTIuNVwiIHJ4PVwiM1wiIGZpbGw9XCIjYmZhOGY1XCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjJcIi8+PHBhdGggZD1cIk0xMiA3djEyLjVcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMlwiLz48Y2lyY2xlIGN4PVwiNy44XCIgY3k9XCIxM1wiIHI9XCIyLjFcIiBmaWxsPVwiI2ZmOWViYlwiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIxLjRcIi8+PGNpcmNsZSBjeD1cIjE2LjJcIiBjeT1cIjEzXCIgcj1cIjIuMVwiIGZpbGw9XCIjOGFlNmNiXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjEuNFwiLz48L3N2Zz5gLFxuICBicnVzaDogYDxzdmcgY2xhc3M9XCJzdmctaWNvXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiPjxyZWN0IHg9XCI0XCIgeT1cIjZcIiB3aWR0aD1cIjE2XCIgaGVpZ2h0PVwiNlwiIHJ4PVwiM1wiIGZpbGw9XCIjZmY4NTc3XCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjJcIi8+PHBhdGggZD1cIk02IDEydjUuNU0xMCAxMnY1LjVNMTQgMTJ2NS41TTE4IDEydjUuNVwiIHN0cm9rZT1cIiNmZmUwODJcIiBzdHJva2Utd2lkdGg9XCIyLjRcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIvPjxwYXRoIGQ9XCJNNSAxNy41aDE0XCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjEuOFwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIi8+PC9zdmc+YCxcbiAgc3BpbGw6IGA8c3ZnIGNsYXNzPVwic3ZnLWljb1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIj48cGF0aCBkPVwiTTQgMTVjMC0zIDMtNSA2LTQuNSAxLjUtMi41IDYtMi41IDcgMCAyLjUgMCA0IDIgMyA0LjUtMSAyLjgtNSAzLjgtOC41IDMuNUM3IDE4LjggNCAxNy41IDQgMTV6XCIgZmlsbD1cIiM5Y2U4ZmZcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMlwiLz48Y2lyY2xlIGN4PVwiOS41XCIgY3k9XCIxNFwiIHI9XCIxLjVcIiBmaWxsPVwiI2ZmZjhlYlwiLz48L3N2Zz5gLFxuICBsaW50X3Nwcml0ZTogYDxzdmcgY2xhc3M9XCJzdmctaWNvXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiPjxwYXRoIGQ9XCJNNiAxNWE0IDQgMCAwIDEgMS03LjggNC44IDQuOCAwIDAgMSA5LjItLjZBNCA0IDAgMCAxIDE4IDE1YzAgMi40LTIuNSA0LTYgNHMtNi0xLjYtNi00elwiIGZpbGw9XCIjYzdiZWQ2XCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjJcIi8+PGNpcmNsZSBjeD1cIjkuNlwiIGN5PVwiMTIuMlwiIHI9XCIxLjZcIiBmaWxsPVwiI2ZmZlwiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIxLjNcIi8+PGNpcmNsZSBjeD1cIjE0LjRcIiBjeT1cIjEyLjJcIiByPVwiMS42XCIgZmlsbD1cIiNmZmZcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMS4zXCIvPjwvc3ZnPmAsXG4gIGV4cHJlc3M6IGA8c3ZnIGNsYXNzPVwic3ZnLWljb1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIj48cGF0aCBkPVwiTTEzLjUgMi41TDUuNSAxM2g1LjVsLTEgOC41TDE4LjUgMTFIMTNsLjUtOC41elwiIGZpbGw9XCIjZmZlMDgyXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjJcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiLz48L3N2Zz5gLFxuXG4gIGRyb3A6IGA8c3ZnIGNsYXNzPVwic3ZnLWljb1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIj48cGF0aCBkPVwiTTEyIDMuNUMxMiAzLjUgNiAxMC41IDYgMTQuNWE2IDYgMCAwIDAgMTIgMEMxOCAxMC41IDEyIDMuNSAxMiAzLjV6XCIgZmlsbD1cIiM3MmQ2ZmZcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMlwiLz48L3N2Zz5gLFxuICByaWJib246IGA8c3ZnIGNsYXNzPVwic3ZnLWljb1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIj48cmVjdCB4PVwiNFwiIHk9XCI4XCIgd2lkdGg9XCIxNlwiIGhlaWdodD1cIjExXCIgcng9XCIzXCIgZmlsbD1cIiM4YWU2Y2JcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMlwiLz48cGF0aCBkPVwiTTEyIDh2MTFNNCAxM2gxNlwiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIyXCIvPjxjaXJjbGUgY3g9XCIxMlwiIGN5PVwiNi41XCIgcj1cIjIuNVwiIGZpbGw9XCIjZmY5ZWJiXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjEuOFwiLz48L3N2Zz5gLFxuICBoYW5kOiBgPHN2ZyBjbGFzcz1cInN2Zy1pY29cIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCI+PHBhdGggZD1cIk04IDEyVjYuNWExLjUgMS41IDAgMCAxIDMgMFYxMW0wLTUuNWExLjUgMS41IDAgMCAxIDMgMFYxMW0wLTQuNWExLjUgMS41IDAgMCAxIDMgMFYxM2MwIDQtMi41IDctNiA3cy02LTIuOC02LTYuMlYxMWExLjUgMS41IDAgMCAxIDMgMHYxXCIgZmlsbD1cIiNmZmU2YzdcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMlwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiLz48L3N2Zz5gLFxuICB0cm9sbGV5OiBgPHN2ZyBjbGFzcz1cInN2Zy1pY29cIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCI+PHBhdGggZD1cIk0zIDVoM2wyLjIgOS41aDkuOGwyLTYuNUg3LjJcIiBmaWxsPVwiI2Q4ZmFlZlwiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIyLjFcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIi8+PGNpcmNsZSBjeD1cIjEwXCIgY3k9XCIxOC41XCIgcj1cIjJcIiBmaWxsPVwiI2ZmZTA4MlwiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIxLjhcIi8+PGNpcmNsZSBjeD1cIjE3LjVcIiBjeT1cIjE4LjVcIiByPVwiMlwiIGZpbGw9XCIjZmZlMDgyXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjEuOFwiLz48L3N2Zz5gLFxuICBtYWduZXQ6IGA8c3ZnIGNsYXNzPVwic3ZnLWljb1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIj48cGF0aCBkPVwiTTYgNXY3YTYgNiAwIDAgMCAxMiAwVjVoLTMuNXY3YTIuNSAyLjUgMCAwIDEtNSAwVjVINnpcIiBmaWxsPVwiI2ZmOWViYlwiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIyXCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIi8+PHBhdGggZD1cIk02IDVoMy41djNINnpNMTQuNSA1SDE4djNoLTMuNXpcIiBmaWxsPVwiI2ZmZjhlYlwiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIxLjZcIi8+PC9zdmc+YCxcblxuICAvLyBNb25zdGVyIGN1c3RvbWVyIGljb25zICgzIG9yaWdpbmFsICsgMyBuZXcpXG4gIG1vbnN0ZXJfYTogYDxzdmcgY2xhc3M9XCJzdmctaWNvXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiPjxjaXJjbGUgY3g9XCIxMlwiIGN5PVwiMTNcIiByPVwiOFwiIGZpbGw9XCIjOGFlNmNiXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjJcIi8+PHBhdGggZD1cIk03IDdsMS41LTMuNU0xNyA3bC0xLjUtMy41XCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjIuMlwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIi8+PGNpcmNsZSBjeD1cIjkuNVwiIGN5PVwiMTJcIiByPVwiMS41XCIgZmlsbD1cIiMzYzFmM2FcIi8+PGNpcmNsZSBjeD1cIjE0LjVcIiBjeT1cIjEyXCIgcj1cIjEuNVwiIGZpbGw9XCIjM2MxZjNhXCIvPjwvc3ZnPmAsXG4gIG1vbnN0ZXJfYjogYDxzdmcgY2xhc3M9XCJzdmctaWNvXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiPjxjaXJjbGUgY3g9XCIxMlwiIGN5PVwiMTNcIiByPVwiOFwiIGZpbGw9XCIjZmY5ZWJiXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjJcIi8+PGNpcmNsZSBjeD1cIjEyXCIgY3k9XCIxMS41XCIgcj1cIjMuNFwiIGZpbGw9XCIjZmZmXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjEuOFwiLz48Y2lyY2xlIGN4PVwiMTJcIiBjeT1cIjExLjVcIiByPVwiMS41XCIgZmlsbD1cIiMzYzFmM2FcIi8+PC9zdmc+YCxcbiAgbW9uc3Rlcl9jOiBgPHN2ZyBjbGFzcz1cInN2Zy1pY29cIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCI+PGNpcmNsZSBjeD1cIjEyXCIgY3k9XCIxM1wiIHI9XCI4XCIgZmlsbD1cIiNmZmUwODJcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMlwiLz48Y2lyY2xlIGN4PVwiOS4yXCIgY3k9XCIxMS41XCIgcj1cIjEuNFwiIGZpbGw9XCIjM2MxZjNhXCIvPjxjaXJjbGUgY3g9XCIxNC44XCIgY3k9XCIxMS41XCIgcj1cIjEuNFwiIGZpbGw9XCIjM2MxZjNhXCIvPjxlbGxpcHNlIGN4PVwiMTJcIiBjeT1cIjE1XCIgcng9XCIzXCIgcnk9XCIxLjhcIiBmaWxsPVwiI2ZmOWViYlwiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIxLjVcIi8+PC9zdmc+YCxcbiAgbW9uc3Rlcl9jaGFtZWxlb246IGA8c3ZnIGNsYXNzPVwic3ZnLWljb1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIj48Y2lyY2xlIGN4PVwiMTJcIiBjeT1cIjEzXCIgcj1cIjcuNVwiIGZpbGw9XCIjNWNlMGQwXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjJcIi8+PHBhdGggZD1cIk05IDUuNWwzLTIuNSAzIDIuNVwiIGZpbGw9XCIjYmZhOGY1XCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjEuOFwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCIvPjxjaXJjbGUgY3g9XCI4LjVcIiBjeT1cIjExLjVcIiByPVwiMi40XCIgZmlsbD1cIiNmZmZcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMS42XCIvPjxjaXJjbGUgY3g9XCIxNS41XCIgY3k9XCIxMS41XCIgcj1cIjIuNFwiIGZpbGw9XCIjZmZmXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjEuNlwiLz48Y2lyY2xlIGN4PVwiOC41XCIgY3k9XCIxMS41XCIgcj1cIjFcIiBmaWxsPVwiIzNjMWYzYVwiLz48Y2lyY2xlIGN4PVwiMTUuNVwiIGN5PVwiMTEuNVwiIHI9XCIxXCIgZmlsbD1cIiMzYzFmM2FcIi8+PC9zdmc+YCxcbiAgbW9uc3Rlcl9vZ3JlOiBgPHN2ZyBjbGFzcz1cInN2Zy1pY29cIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCI+PGNpcmNsZSBjeD1cIjEyXCIgY3k9XCIxM1wiIHI9XCI4XCIgZmlsbD1cIiM3Y2I4NmVcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMlwiLz48Y2lyY2xlIGN4PVwiOS4yXCIgY3k9XCIxMS41XCIgcj1cIjEuNFwiIGZpbGw9XCIjM2MxZjNhXCIvPjxjaXJjbGUgY3g9XCIxNC44XCIgY3k9XCIxMS41XCIgcj1cIjEuNFwiIGZpbGw9XCIjM2MxZjNhXCIvPjxwYXRoIGQ9XCJNOC41IDE2bDEtMi41IDEgMi41TTEzLjUgMTZsMS0yLjUgMSAyLjVcIiBmaWxsPVwiI2ZmZjhlYlwiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIxLjVcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiLz48L3N2Zz5gLFxuICBtb25zdGVyX3lldGk6IGA8c3ZnIGNsYXNzPVwic3ZnLWljb1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIj48Y2lyY2xlIGN4PVwiMTJcIiBjeT1cIjEzLjVcIiByPVwiNy44XCIgZmlsbD1cIiNmMGZhZmZcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMlwiLz48cGF0aCBkPVwiTTYuNSA3LjVMNC41IDRNMTcuNSA3LjVMMTkuNSA0XCIgc3Ryb2tlPVwiI2JmYThmNVwiIHN0cm9rZS13aWR0aD1cIjIuNVwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIi8+PGVsbGlwc2UgY3g9XCIxMlwiIGN5PVwiMTNcIiByeD1cIjVcIiByeT1cIjMuNlwiIGZpbGw9XCIjOWNlOGZmXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjEuNlwiLz48Y2lyY2xlIGN4PVwiMTBcIiBjeT1cIjEyLjVcIiByPVwiMS4yXCIgZmlsbD1cIiMzYzFmM2FcIi8+PGNpcmNsZSBjeD1cIjE0XCIgY3k9XCIxMi41XCIgcj1cIjEuMlwiIGZpbGw9XCIjM2MxZjNhXCIvPjwvc3ZnPmAsXG5cbiAgZ2VhcjogYDxzdmcgY2xhc3M9XCJzdmctaWNvXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiPjxwYXRoIGQ9XCJNMTIgMi41bDEuNiAyLjEgMi42LS40LjggMi41IDIuNCAxLS40IDIuNiAxLjcgMi0xLjcgMiAuNCAyLjYtMi40IDEtLjggMi41LTIuNi0uNEwxMiAyMS41bC0xLjYtMi4xLTIuNi40LS44LTIuNS0yLjQtMSAuNC0yLjYtMS43LTIgMS43LTItLjQtMi42IDIuNC0xIC44LTIuNSAyLjYuNEwxMiAyLjV6XCIgZmlsbD1cIiNmZmUwODJcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMlwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCIvPjxjaXJjbGUgY3g9XCIxMlwiIGN5PVwiMTJcIiByPVwiMy4yXCIgZmlsbD1cIiNmZmY4ZWJcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMlwiLz48L3N2Zz5gLFxuICBzb3VuZF9vbjogYDxzdmcgY2xhc3M9XCJzdmctaWNvXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiPjxwYXRoIGQ9XCJNNCA5LjVoNGw1LTR2MTNsLTUtNEg0elwiIGZpbGw9XCIjOGFlNmNiXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjJcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiLz48cGF0aCBkPVwiTTE2LjUgOC41YTUgNSAwIDAgMSAwIDdNMTkgNmE4LjUgOC41IDAgMCAxIDAgMTJcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIyXCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz48L3N2Zz5gLFxuICBzb3VuZF9vZmY6IGA8c3ZnIGNsYXNzPVwic3ZnLWljb1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIj48cGF0aCBkPVwiTTQgOS41aDRsNS00djEzbC01LTRINHpcIiBmaWxsPVwiI2U2ZDhlNFwiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIyXCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIi8+PHBhdGggZD1cIk0xNiA5LjVsNSA1TTIxIDkuNWwtNSA1XCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjIuMlwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIi8+PC9zdmc+YCxcbiAgbG9jazogYDxzdmcgY2xhc3M9XCJzdmctaWNvXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiPjxyZWN0IHg9XCI1XCIgeT1cIjEwLjVcIiB3aWR0aD1cIjE0XCIgaGVpZ2h0PVwiMTBcIiByeD1cIjNcIiBmaWxsPVwiI2ZmZTA4MlwiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIyXCIvPjxwYXRoIGQ9XCJNOC41IDEwLjVWNy41YTMuNSAzLjUgMCAwIDEgNyAwdjNcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIyLjJcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIvPjxjaXJjbGUgY3g9XCIxMlwiIGN5PVwiMTUuNVwiIHI9XCIxLjRcIiBmaWxsPVwiIzNjMWYzYVwiLz48L3N2Zz5gLFxuICByZWNvdmVyOiBgPHN2ZyBjbGFzcz1cInN2Zy1pY29cIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCI+PHBhdGggZD1cIk00IDEyYTggOCAwIDEgMSAyLjMgNS42XCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMi4zXCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz48cGF0aCBkPVwiTTQgN3Y1aDVcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIyLjNcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIi8+PC9zdmc+YCxcbiAgcmVzdGFydDogYDxzdmcgY2xhc3M9XCJzdmctaWNvXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiPjxwYXRoIGQ9XCJNMjAgMTJhOCA4IDAgMSAxLTIuMy01LjZcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIyLjNcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIvPjxwYXRoIGQ9XCJNMjAgN3Y1aC01XCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMi4zXCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCIvPjwvc3ZnPmAsXG4gIGhvbWU6IGA8c3ZnIGNsYXNzPVwic3ZnLWljb1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIj48cGF0aCBkPVwiTTMuNSAxMS41TDEyIDRsOC41IDcuNVwiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjIuM1wiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiLz48cGF0aCBkPVwiTTYgMTAuNVYyMGgxMnYtOS41XCIgZmlsbD1cIiNmZmY4ZWJcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMi4xXCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIi8+PHJlY3QgeD1cIjEwXCIgeT1cIjEzLjVcIiB3aWR0aD1cIjRcIiBoZWlnaHQ9XCI2LjVcIiByeD1cIjFcIiBmaWxsPVwiI2ZmOWViYlwiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIxLjhcIi8+PC9zdmc+YCxcbiAgYXJyb3dfcmlnaHQ6IGA8c3ZnIGNsYXNzPVwic3ZnLWljb1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIj48cGF0aCBkPVwiTTUgMTJoMTNNMTMgNmw2IDYtNiA2XCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMi40XCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCIvPjwvc3ZnPmAsXG5cbiAgLy8gU2hpZnQgY2FyZCBpbGx1c3RyYXRlZCBlbWJsZW1zICg4IHRvdGFsKVxuICBzaGlmdF9yZWd1bGFyOiBgPHN2ZyBjbGFzcz1cInNoaWZ0LXN2Z1wiIHZpZXdCb3g9XCIwIDAgNDggNDhcIj48Y2lyY2xlIGN4PVwiMjRcIiBjeT1cIjI0XCIgcj1cIjIwXCIgZmlsbD1cIiNmZmYzYzRcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMi42XCIvPjxjaXJjbGUgY3g9XCIyNFwiIGN5PVwiMjFcIiByPVwiOFwiIGZpbGw9XCIjZmZlMDgyXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjIuNFwiLz48cGF0aCBkPVwiTTI0IDh2M00yNCAzMXYzTTExIDIxaDNNMzQgMjFoM00xNC44IDExLjhsMi4xIDIuMU0zMS4xIDI4LjFsMi4xIDIuMU0zMy4yIDExLjhsLTIuMSAyLjFNMTYuOSAyOC4xbC0yLjEgMi4xXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjIuMlwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIi8+PHBhdGggZD1cIk0xMyAzM2MwLTMgMi41LTUgNS41LTUgMSAwIDIgLjMgMi44LjhhNC41IDQuNSAwIDAgMSA4LjQgMS4yYzIuMi4zIDMuOCAyIDMuOCA0SDEzdi0xelwiIGZpbGw9XCIjZmZmOGViXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjIuMlwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCIvPjwvc3ZnPmAsXG4gIHNoaWZ0X3JhaW55OiBgPHN2ZyBjbGFzcz1cInNoaWZ0LXN2Z1wiIHZpZXdCb3g9XCIwIDAgNDggNDhcIj48Y2lyY2xlIGN4PVwiMjRcIiBjeT1cIjI0XCIgcj1cIjIwXCIgZmlsbD1cIiNkNWVjZjVcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMi42XCIvPjxwYXRoIGQ9XCJNMTIgMjRjMC0zLjQgMi43LTYgNi02IC45IDAgMS44LjIgMi42LjZhNiA2IDAgMCAxIDExLjQgMS44YzIuNy41IDQuNSAyLjUgNC41IDUgMCAyLjgtMi4yIDQuNi01IDQuNkgxNi41QzEzLjkgMzAgMTIgMjcuNiAxMiAyNHpcIiBmaWxsPVwiI2ZmZjhlYlwiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIyLjRcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiLz48cGF0aCBkPVwiTTE3IDMzLjVsLTEuNSA0TTI0IDMzLjVsLTEuNSA0TTMxIDMzLjVsLTEuNSA0XCIgc3Ryb2tlPVwiIzRjYThkOFwiIHN0cm9rZS13aWR0aD1cIjIuNlwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIi8+PC9zdmc+YCxcbiAgc2hpZnRfbWlkbmlnaHQ6IGA8c3ZnIGNsYXNzPVwic2hpZnQtc3ZnXCIgdmlld0JveD1cIjAgMCA0OCA0OFwiPjxjaXJjbGUgY3g9XCIyNFwiIGN5PVwiMjRcIiByPVwiMjBcIiBmaWxsPVwiI2Q4Y2VmMlwiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIyLjZcIi8+PHBhdGggZD1cIk0yNy41IDEzYTExIDExIDAgMSAwIDcuNSAxNy41QTkgOSAwIDAgMSAyNy41IDEzelwiIGZpbGw9XCIjZmZlMDgyXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjIuNFwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCIvPjxjaXJjbGUgY3g9XCIzM1wiIGN5PVwiMTVcIiByPVwiMi4yXCIgZmlsbD1cIiNmZmY4ZWJcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMS44XCIvPjxjaXJjbGUgY3g9XCIzNS41XCIgY3k9XCIyMi41XCIgcj1cIjEuNlwiIGZpbGw9XCIjZmY5ZWJiXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjEuNVwiLz48L3N2Zz5gLFxuICBzaGlmdF9keWVfd29ya3Nob3A6IGA8c3ZnIGNsYXNzPVwic2hpZnQtc3ZnXCIgdmlld0JveD1cIjAgMCA0OCA0OFwiPjxjaXJjbGUgY3g9XCIyNFwiIGN5PVwiMjRcIiByPVwiMjBcIiBmaWxsPVwiI2Y3ZDZmMFwiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIyLjZcIi8+PHBhdGggZD1cIk0yNCAxMWMwIDAtOSAxMC05IDE2YTkgOSAwIDAgMCAxOCAwYzAtNi05LTE2LTktMTZ6XCIgZmlsbD1cIiNkMDZjYzRcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMi40XCIvPjxjaXJjbGUgY3g9XCIyMC41XCIgY3k9XCIyNlwiIHI9XCIyLjVcIiBmaWxsPVwiI2ZmZTA4MlwiLz48Y2lyY2xlIGN4PVwiMjdcIiBjeT1cIjI5XCIgcj1cIjJcIiBmaWxsPVwiIzhhZTZjYlwiLz48L3N2Zz5gLFxuICBzaGlmdF9tdWRyb29tOiBgPHN2ZyBjbGFzcz1cInNoaWZ0LXN2Z1wiIHZpZXdCb3g9XCIwIDAgNDggNDhcIj48Y2lyY2xlIGN4PVwiMjRcIiBjeT1cIjI0XCIgcj1cIjIwXCIgZmlsbD1cIiNkY2VjZDBcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMi42XCIvPjxwYXRoIGQ9XCJNMTYgMTNoMTB2MTRoN2E0IDQgMCAwIDEgMCA4SDE1VjEzaDF6XCIgZmlsbD1cIiNmZjg1NzdcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMi40XCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIi8+PHBhdGggZD1cIk0xNCAzMWgyMFwiIHN0cm9rZT1cIiM4YjYyNDZcIiBzdHJva2Utd2lkdGg9XCI0XCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz48L3N2Zz5gLFxuICBzaGlmdF9mcm9zdF9kb2pvOiBgPHN2ZyBjbGFzcz1cInNoaWZ0LXN2Z1wiIHZpZXdCb3g9XCIwIDAgNDggNDhcIj48Y2lyY2xlIGN4PVwiMjRcIiBjeT1cIjI0XCIgcj1cIjIwXCIgZmlsbD1cIiNkNmYyZmZcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMi42XCIvPjxwYXRoIGQ9XCJNMjQgMTB2MjhNMTAgMjRoMjhNMTQgMTRsMjAgMjBNMzQgMTRMMTQgMzRcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMi40XCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz48Y2lyY2xlIGN4PVwiMjRcIiBjeT1cIjI0XCIgcj1cIjUuNVwiIGZpbGw9XCIjZmZmOGViXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjIuMlwiLz48L3N2Zz5gLFxuICBzaGlmdF9taWRuaWdodF9leHByZXNzOiBgPHN2ZyBjbGFzcz1cInNoaWZ0LXN2Z1wiIHZpZXdCb3g9XCIwIDAgNDggNDhcIj48Y2lyY2xlIGN4PVwiMjRcIiBjeT1cIjI0XCIgcj1cIjIwXCIgZmlsbD1cIiNjN2QyZmFcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMi42XCIvPjxwYXRoIGQ9XCJNMjYgOUwxNCAyNWg5bC0yIDE0IDEzLTE2aC05bDEtMTR6XCIgZmlsbD1cIiNmZmUwODJcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMi40XCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIi8+PC9zdmc+YCxcbiAgc2hpZnRfZW5kbGVzczogYDxzdmcgY2xhc3M9XCJzaGlmdC1zdmdcIiB2aWV3Qm94PVwiMCAwIDQ4IDQ4XCI+PGNpcmNsZSBjeD1cIjI0XCIgY3k9XCIyNFwiIHI9XCIyMFwiIGZpbGw9XCIjZmZkOWU4XCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjIuNlwiLz48cGF0aCBkPVwiTTE2IDI5Yy0zLjIgMC01LjUtMi4yLTUuNS01czIuMy01IDUuNS01YzQuMiAwIDcuNSAxMCAxMiAxMCAzLjIgMCA1LjUtMi4yIDUuNS01cy0yLjMtNS01LjUtNWMtNC41IDAtNy44IDEwLTEyIDEwelwiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjMuMlwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiLz48Y2lyY2xlIGN4PVwiMjRcIiBjeT1cIjEzLjVcIiByPVwiMi4zXCIgZmlsbD1cIiM4YWU2Y2JcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMS44XCIvPjwvc3ZnPmAsXG5cbiAgLy8gTWVkYWxzXG4gIG1lZGFsX2dvbGQ6IGA8c3ZnIGNsYXNzPVwibWVkYWwtc3ZnXCIgdmlld0JveD1cIjAgMCA0OCA0OFwiPjxwYXRoIGQ9XCJNMTYgNmgxNmwtMyAxMkgxOXpcIiBmaWxsPVwiI2ZmOWViYlwiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIyLjRcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiLz48Y2lyY2xlIGN4PVwiMjRcIiBjeT1cIjI5XCIgcj1cIjEyXCIgZmlsbD1cIiNmZmUwODJcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMi42XCIvPjxjaXJjbGUgY3g9XCIyNFwiIGN5PVwiMjlcIiByPVwiNy41XCIgZmlsbD1cIiNmZmQxNjZcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMS44XCIvPjwvc3ZnPmAsXG4gIG1lZGFsX3NpbHZlcjogYDxzdmcgY2xhc3M9XCJtZWRhbC1zdmdcIiB2aWV3Qm94PVwiMCAwIDQ4IDQ4XCI+PHBhdGggZD1cIk0xNiA2aDE2bC0zIDEySDE5elwiIGZpbGw9XCIjOGFlNmNiXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjIuNFwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCIvPjxjaXJjbGUgY3g9XCIyNFwiIGN5PVwiMjlcIiByPVwiMTJcIiBmaWxsPVwiI2U2ZWNmMlwiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIyLjZcIi8+PGNpcmNsZSBjeD1cIjI0XCIgY3k9XCIyOVwiIHI9XCI3LjVcIiBmaWxsPVwiI2NmZDllM1wiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIxLjhcIi8+PC9zdmc+YCxcbiAgbWVkYWxfYnJvbnplOiBgPHN2ZyBjbGFzcz1cIm1lZGFsLXN2Z1wiIHZpZXdCb3g9XCIwIDAgNDggNDhcIj48cGF0aCBkPVwiTTE2IDZoMTZsLTMgMTJIMTl6XCIgZmlsbD1cIiNiZmE4ZjVcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMi40XCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIi8+PGNpcmNsZSBjeD1cIjI0XCIgY3k9XCIyOVwiIHI9XCIxMlwiIGZpbGw9XCIjZjBiNjhhXCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjIuNlwiLz48Y2lyY2xlIGN4PVwiMjRcIiBjeT1cIjI5XCIgcj1cIjcuNVwiIGZpbGw9XCIjZTA5YTY4XCIgc3Ryb2tlPVwiIzNjMWYzYVwiIHN0cm9rZS13aWR0aD1cIjEuOFwiLz48L3N2Zz5gLFxuICBtZWRhbF9zdGFyOiBgPHN2ZyBjbGFzcz1cIm1lZGFsLXN2Z1wiIHZpZXdCb3g9XCIwIDAgNDggNDhcIj48Y2lyY2xlIGN4PVwiMjRcIiBjeT1cIjI0XCIgcj1cIjE0XCIgZmlsbD1cIiNkOGZhZWZcIiBzdHJva2U9XCIjM2MxZjNhXCIgc3Ryb2tlLXdpZHRoPVwiMi42XCIvPjxwYXRoIGQ9XCJNMjQgMTRsMi44IDUuOCA2LjQuOS00LjYgNC41IDEuMSA2LjQtNS43LTMtNS43IDMgMS4xLTYuNC00LjYtNC41IDYuNC0uOXpcIiBmaWxsPVwiI2ZmZTA4MlwiIHN0cm9rZT1cIiMzYzFmM2FcIiBzdHJva2Utd2lkdGg9XCIyXCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIi8+PC9zdmc+YCxcbn0gYXMgY29uc3Q7XG5cbmV4cG9ydCB0eXBlIEljb25OYW1lID0ga2V5b2YgdHlwZW9mIFNWR19JQ09OUztcbiIsICJpbXBvcnQge1xuICBJVEVNX01FVEEsXG4gIFNISUZUX09SREVSLFxuICBTSElGVFMsXG4gIFVQR1JBREVfUEFJUlMsXG4gIGdldENvbG9yTmFtZSxcbiAgZ2V0U2hpZnROYW1lLFxuICBnZXRVcGdyYWRlRGVzYyxcbiAgZ2V0VXBncmFkZU5hbWUsXG4gIHNhbml0aXplU2VlZCxcbn0gZnJvbSAnLi9jb25maWcnO1xuaW1wb3J0IHsgZ2V0TGFuZywgb25MYW5nQ2hhbmdlLCB0LCB0b2dnbGVMYW5nIH0gZnJvbSAnLi9pMThuJztcbmltcG9ydCB7IEljb25OYW1lLCBTVkdfSUNPTlMgfSBmcm9tICcuL2ljb25zJztcbmltcG9ydCB7IGNvbXB1dGVSYW5rQW5kTWVkYWwgfSBmcm9tICcuL3BsYXRmb3JtJztcbmltcG9ydCB0eXBlIHtcbiAgQ29udGV4dEhpbnQsXG4gIEN1c3RvbWVyT3JkZXIsXG4gIEdhbWVTbmFwc2hvdCxcbiAgTGFuZyxcbiAgTGF1bmRyeUl0ZW0sXG4gIExpbnRTcHJpdGVTdGF0ZSxcbiAgTWFjaGluZVN0YXRlLFxuICBNb25zdGVyVmFyaWFudCxcbiAgU2F2ZURhdGEsXG4gIFNoaWZ0SWQsXG4gIFNwaWxsU3RhdGUsXG4gIFVwZ3JhZGVJZCxcbiAgV29ybGRNYXJrZXJDb250ZXh0LFxufSBmcm9tICcuL3R5cGVzJztcbmltcG9ydCB7IERpb3JhbWFXb3JsZCwgV29ybGRQb3NpdGlvbnMgfSBmcm9tICcuL3dvcmxkJztcblxuY29uc3QgTU9OU1RFUl9TVkdTOiBSZWNvcmQ8TW9uc3RlclZhcmlhbnQsIHN0cmluZz4gPSB7XG4gIGE6IFNWR19JQ09OUy5tb25zdGVyX2EsXG4gIGI6IFNWR19JQ09OUy5tb25zdGVyX2IsXG4gIGM6IFNWR19JQ09OUy5tb25zdGVyX2MsXG4gIGNoYW1lbGVvbjogU1ZHX0lDT05TLm1vbnN0ZXJfY2hhbWVsZW9uLFxuICBvZ3JlOiBTVkdfSUNPTlMubW9uc3Rlcl9vZ3JlLFxuICB5ZXRpOiBTVkdfSUNPTlMubW9uc3Rlcl95ZXRpLFxufTtcblxuZXhwb3J0IGludGVyZmFjZSBIdWRBY3Rpb25zIHtcbiAgb25TdGFydFNoaWZ0KHNoaWZ0SWQ6IFNoaWZ0SWQsIHVwZ3JhZGU6IFVwZ3JhZGVJZCwgc2VlZDogc3RyaW5nKTogdm9pZDtcbiAgb25TZWxlY3RTaGlmdFByZXZpZXcoc2hpZnRJZDogU2hpZnRJZCk6IHZvaWQ7XG4gIG9uVG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBvblBhdXNlQ2hhbmdlKHBhdXNlZDogYm9vbGVhbik6IHZvaWQ7XG4gIG9uUmVjb3Zlckl0ZW1zKCk6IHZvaWQ7XG4gIG9uUmVzdGFydFNoaWZ0KCk6IHZvaWQ7XG4gIG9uUmV0dXJuVGl0bGUoKTogdm9pZDtcbiAgb25MYW5nQ2hhbmdlZChsYW5nOiBMYW5nKTogdm9pZDtcbn1cblxuZXhwb3J0IGNsYXNzIEh1ZENvbnRyb2xsZXIge1xuICBwcml2YXRlIGh1ZFRvcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtdG9wJykhO1xuICBwcml2YXRlIHNjb3JlQmFkZ2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXNjb3JlLWJhZGdlJykhO1xuICBwcml2YXRlIHNjb3JlRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXNjb3JlJykhO1xuICBwcml2YXRlIGdvYWxCYWRnZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtZ29hbC1iYWRnZScpITtcbiAgcHJpdmF0ZSBnb2FsRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWdvYWwnKSE7XG4gIHByaXZhdGUgY29tYm9CYWRnZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtY29tYm8tYmFkZ2UnKSE7XG4gIHByaXZhdGUgY29tYm9FbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtY29tYm8nKSE7XG4gIHByaXZhdGUgdGltZXJCYWRnZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtdGltZXItYmFkZ2UnKSE7XG4gIHByaXZhdGUgdGltZXJFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtdGltZXInKSE7XG4gIHByaXZhdGUgcXVldWVFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdvcmRlci1xdWV1ZScpITtcbiAgcHJpdmF0ZSB0dXRFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXRvcmlhbC1iYW5uZXInKSE7XG4gIHByaXZhdGUgaGludEVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbnRleHQtaGludCcpITtcbiAgcHJpdmF0ZSB0b2FzdEVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RvYXN0LW1zZycpITtcbiAgcHJpdmF0ZSBtYXJrZXJzRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnd29ybGQtbWFya2VycycpITtcblxuICBwcml2YXRlIG9wdGlvbnNCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW9wdGlvbnMnKSE7XG4gIHByaXZhdGUgdGl0bGVHZWFyQnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi10aXRsZS1nZWFyJykhO1xuICBwcml2YXRlIHRpdGxlTGFuZ0J0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbGFuZy10aXRsZScpITtcbiAgcHJpdmF0ZSBwYXVzZUxhbmdCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWxhbmctcGF1c2UnKSE7XG4gIHByaXZhdGUgY2xvc2VEcmF3ZXJCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNsb3NlLWRyYXdlcicpITtcbiAgcHJpdmF0ZSBkcmF3ZXJUaXRsZUVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RyYXdlci10aXRsZScpITtcbiAgcHJpdmF0ZSBvcHRpb25zRHJhd2VyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ29wdGlvbnMtZHJhd2VyJykhO1xuICBwcml2YXRlIGhlbHBUb2dnbGVCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWhlbHAtdG9nZ2xlJykhO1xuICBwcml2YXRlIGhlbHBCb3ggPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaGVscC1ndWlkZS1ib3gnKSE7XG4gIHByaXZhdGUgbXV0ZUJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpITtcbiAgcHJpdmF0ZSByZXN1bWVCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc3VtZScpITtcbiAgcHJpdmF0ZSByZWNvdmVyQnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZWNvdmVyJykhO1xuICBwcml2YXRlIHJlc3RhcnRCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc3RhcnQtc2hpZnQnKSE7XG4gIHByaXZhdGUgYmFja1RpdGxlQnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1iYWNrLXRpdGxlJykhO1xuICBwcml2YXRlIHJlcGxheUJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVzLXJlcGxheScpITtcbiAgcHJpdmF0ZSBuZXh0QnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXMtbmV4dCcpITtcblxuICBwcml2YXRlIHRpdGxlT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1vdmVybGF5JykhO1xuICBwcml2YXRlIGdhbWVUaXRsZUVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLWhlYWRpbmcnKSE7XG4gIHByaXZhdGUgc2hpZnRHcmlkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NoaWZ0LWdyaWQnKSE7XG4gIHByaXZhdGUgdXBncmFkZVJvdyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS11cGdyYWRlLXJvdycpITtcbiAgcHJpdmF0ZSBzZWVkTGFiZWxFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzZWVkLWxhYmVsJykhO1xuICBwcml2YXRlIHNlZWRSYW5kQnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yYW5kLXNlZWQnKSE7XG4gIHByaXZhdGUgc2VlZElucHV0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NlZWQtaW5wdXQnKSBhcyBIVE1MSW5wdXRFbGVtZW50O1xuICBwcml2YXRlIHN0YXJ0QnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydCcpITtcblxuICBwcml2YXRlIHJlc3VsdHNPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlc3VsdHMtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSByZXNUaXRsZUVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlcy10aXRsZScpITtcbiAgcHJpdmF0ZSByZXNNZWRhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXMtbWVkYWwnKSE7XG4gIHByaXZhdGUgcmVzUmFua0xhYmVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlcy1yYW5rLWxhYmVsJykhO1xuICBwcml2YXRlIHJlc1N0YXRzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlcy1zdGF0cycpITtcbiAgcHJpdmF0ZSByZXNVbmxvY2sgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVzLXVubG9jaycpITtcblxuICBzZWxlY3RlZFNoaWZ0OiBTaGlmdElkID0gJ3JlZ3VsYXInO1xuICBzZWxlY3RlZFVwZ3JhZGU6IFVwZ3JhZGVJZCA9IFVQR1JBREVfUEFJUlMucmVndWxhclswXS5pZDtcbiAgcHJpdmF0ZSB0b2FzdFRpbWVyOiBudW1iZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBsYXN0T3JkZXJzU2lnID0gJyc7XG4gIHByaXZhdGUgbGFzdEhpbnRTaWcgPSAnJztcbiAgcHJpdmF0ZSBsYXN0UmVzdWx0czoge1xuICAgIHNoaWZ0SWQ6IFNoaWZ0SWQ7XG4gICAgc2NvcmU6IG51bWJlcjtcbiAgICBjb21wbGV0ZWRDb3VudDogbnVtYmVyO1xuICAgIHBlcmZlY3RDb3VudDogbnVtYmVyO1xuICAgIHNlZWQ6IHN0cmluZztcbiAgICBuZXdseVVubG9ja2VkRW5kbGVzczogYm9vbGVhbjtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGxhc3RTbmFwOiBHYW1lU25hcHNob3QgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBsYXN0T3JkZXJzOiBDdXN0b21lck9yZGVyW10gPSBbXTtcbiAgcHJpdmF0ZSBsYXN0SXRlbXM6IExhdW5kcnlJdGVtW10gPSBbXTtcblxuICBjb25zdHJ1Y3RvcihcbiAgICBwcml2YXRlIHNhdmU6IFNhdmVEYXRhLFxuICAgIHByaXZhdGUgYWN0aW9uczogSHVkQWN0aW9ucyxcbiAgKSB7XG4gICAgdGhpcy5zZWVkSW5wdXQudmFsdWUgPSBzYXZlLmxhc3RTZWVkIHx8ICdXQVNIMjYnO1xuICAgIHRoaXMuYmluZEV2ZW50cygpO1xuICAgIHRoaXMuYXBwbHlBbGxUcmFuc2xhdGlvbnMoKTtcblxuICAgIG9uTGFuZ0NoYW5nZSgobGFuZykgPT4ge1xuICAgICAgdGhpcy5hcHBseUFsbFRyYW5zbGF0aW9ucygpO1xuICAgICAgdGhpcy5hY3Rpb25zLm9uTGFuZ0NoYW5nZWQobGFuZyk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckdsb2JlUGlsbChidG46IEhUTUxFbGVtZW50KTogdm9pZCB7XG4gICAgY29uc3QgbGFuZyA9IGdldExhbmcoKTtcbiAgICBidG4uc2V0QXR0cmlidXRlKCdhcmlhLWxhYmVsJywgdCgnbGFuZ0FyaWEnKSk7XG4gICAgYnRuLmlubmVySFRNTCA9IGAke1NWR19JQ09OUy5nbG9iZX08c3BhbiBjbGFzcz1cImxhbmctc2VnJHtsYW5nID09PSAnemgtVFcnID8gJyBhY3RpdmUnIDogJyd9XCI+XHU0RTJEXHU2NTg3PC9zcGFuPjxzcGFuIGNsYXNzPVwibGFuZy1zZXBcIj4vPC9zcGFuPjxzcGFuIGNsYXNzPVwibGFuZy1zZWcke2xhbmcgPT09ICdlbicgPyAnIGFjdGl2ZScgOiAnJ31cIj5FTjwvc3Bhbj5gO1xuICB9XG5cbiAgYXBwbHlBbGxUcmFuc2xhdGlvbnMoKTogdm9pZCB7XG4gICAgdGhpcy5nYW1lVGl0bGVFbC50ZXh0Q29udGVudCA9IHQoJ2dhbWVUaXRsZScpO1xuICAgIHRoaXMucmVuZGVyR2xvYmVQaWxsKHRoaXMudGl0bGVMYW5nQnRuKTtcbiAgICB0aGlzLnJlbmRlckdsb2JlUGlsbCh0aGlzLnBhdXNlTGFuZ0J0bik7XG5cbiAgICB0aGlzLm9wdGlvbnNCdG4uc2V0QXR0cmlidXRlKCdhcmlhLWxhYmVsJywgdCgnb3B0aW9uc0FyaWEnKSk7XG4gICAgdGhpcy5vcHRpb25zQnRuLmlubmVySFRNTCA9IGAke1NWR19JQ09OUy5nZWFyfTxzcGFuPiR7dCgnb3B0aW9ucycpfTwvc3Bhbj5gO1xuICAgIHRoaXMudGl0bGVHZWFyQnRuLnNldEF0dHJpYnV0ZSgnYXJpYS1sYWJlbCcsIHQoJ3RpdGxlR2VhckFyaWEnKSk7XG4gICAgdGhpcy50aXRsZUdlYXJCdG4uaW5uZXJIVE1MID0gYCR7U1ZHX0lDT05TLmdlYXJ9PHNwYW4+JHt0KCdvcHRpb25zJyl9PC9zcGFuPmA7XG4gICAgdGhpcy5jbG9zZURyYXdlckJ0bi5zZXRBdHRyaWJ1dGUoJ2FyaWEtbGFiZWwnLCB0KCdjbG9zZScpKTtcblxuICAgIHRoaXMuc2NvcmVCYWRnZS5zZXRBdHRyaWJ1dGUoJ3RpdGxlJywgdCgnc2NvcmVBcmlhJykpO1xuICAgIHRoaXMuc2NvcmVCYWRnZS5zZXRBdHRyaWJ1dGUoJ2FyaWEtbGFiZWwnLCB0KCdzY29yZUFyaWEnKSk7XG4gICAgdGhpcy50aW1lckJhZGdlLnNldEF0dHJpYnV0ZSgndGl0bGUnLCB0KCd0aW1lckFyaWEnKSk7XG4gICAgdGhpcy50aW1lckJhZGdlLnNldEF0dHJpYnV0ZSgnYXJpYS1sYWJlbCcsIHQoJ3RpbWVyQXJpYScpKTtcbiAgICB0aGlzLmdvYWxCYWRnZS5zZXRBdHRyaWJ1dGUoJ3RpdGxlJywgdCgnZ29hbEFyaWEnKSk7XG4gICAgdGhpcy5nb2FsQmFkZ2Uuc2V0QXR0cmlidXRlKCdhcmlhLWxhYmVsJywgdCgnZ29hbEFyaWEnKSk7XG4gICAgdGhpcy5jb21ib0JhZGdlLnNldEF0dHJpYnV0ZSgndGl0bGUnLCB0KCdjb21ib0FyaWEnKSk7XG4gICAgdGhpcy5jb21ib0JhZGdlLnNldEF0dHJpYnV0ZSgnYXJpYS1sYWJlbCcsIHQoJ2NvbWJvQXJpYScpKTtcblxuICAgIGNvbnN0IGlzUGxheWluZ0RyYXdlciA9IHRoaXMub3B0aW9uc0RyYXdlci5kYXRhc2V0Lm1vZGUgPT09ICdwbGF5aW5nJztcbiAgICB0aGlzLmRyYXdlclRpdGxlRWwudGV4dENvbnRlbnQgPSBpc1BsYXlpbmdEcmF3ZXIgPyB0KCdwYXVzZU1lbnUnKSA6IHQoJ3RpdGxlTWVudScpO1xuXG4gICAgY29uc3QgY3RybE1vdmUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbGJsLWN0cmwtbW92ZScpO1xuICAgIGNvbnN0IGN0cmxQaWNrID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xibC1jdHJsLXBpY2snKTtcbiAgICBjb25zdCBjdHJsQWN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xibC1jdHJsLWFjdCcpO1xuICAgIGNvbnN0IGN0cmxSZWMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbGJsLWN0cmwtcmVjb3ZlcicpO1xuICAgIGlmIChjdHJsTW92ZSkgY3RybE1vdmUudGV4dENvbnRlbnQgPSB0KCdjdHJsTW92ZScpO1xuICAgIGlmIChjdHJsUGljaykgY3RybFBpY2sudGV4dENvbnRlbnQgPSB0KCdjdHJsUGljaycpO1xuICAgIGlmIChjdHJsQWN0KSBjdHJsQWN0LnRleHRDb250ZW50ID0gdCgnY3RybEFjdCcpO1xuICAgIGlmIChjdHJsUmVjKSBjdHJsUmVjLnRleHRDb250ZW50ID0gdCgnY3RybFJlY292ZXInKTtcblxuICAgIHRoaXMuaGVscFRvZ2dsZUJ0bi5pbm5lckhUTUwgPSBgJHtTVkdfSUNPTlMuaGVscH08c3Bhbj4ke3QoJ2hlbHBUaXRsZScpfTwvc3Bhbj5gO1xuICAgIHRoaXMuaGVscEJveC5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwiaGVscC10aXBcIj4ke1NWR19JQ09OUy5zb3J0X2Jhc2tldH08c3Bhbj4ke3QoJ2hlbHBTb3J0Jyl9PC9zcGFuPjwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImhlbHAtdGlwXCI+JHtTVkdfSUNPTlMuYnJ1c2h9PHNwYW4+JHt0KCdoZWxwQnJ1c2gnKX08L3NwYW4+PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwiaGVscC10aXBcIj4ke1NWR19JQ09OUy5kZWxpY2F0ZX08c3Bhbj4ke3QoJ2hlbHBDb2xkJyl9PC9zcGFuPjwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImhlbHAtdGlwXCI+JHtTVkdfSUNPTlMubGludF9zcHJpdGV9PHNwYW4+JHt0KCdoZWxwU3BpbGwnKX08L3NwYW4+PC9kaXY+XG4gICAgYDtcblxuICAgIHRoaXMuc2VlZExhYmVsRWwudGV4dENvbnRlbnQgPSB0KCdzZWVkTGFiZWwnKTtcbiAgICB0aGlzLnNlZWRSYW5kQnRuLnRleHRDb250ZW50ID0gdCgnc2VlZFJhbmRvbScpO1xuICAgIHRoaXMuc3luY011dGVMYWJlbHModGhpcy5zYXZlLm11dGVkKTtcblxuICAgIHRoaXMucmVzdW1lQnRuLmlubmVySFRNTCA9IGAke1NWR19JQ09OUy5hcnJvd19yaWdodH08c3Bhbj4ke3QoJ2J0blJlc3VtZScpfTwvc3Bhbj5gO1xuICAgIHRoaXMucmVjb3ZlckJ0bi5pbm5lckhUTUwgPSBgJHtTVkdfSUNPTlMucmVjb3Zlcn08c3Bhbj4ke3QoJ2J0blJlY292ZXInKX08L3NwYW4+YDtcbiAgICB0aGlzLnJlc3RhcnRCdG4uaW5uZXJIVE1MID0gYCR7U1ZHX0lDT05TLnJlc3RhcnR9PHNwYW4+JHt0KCdidG5SZXN0YXJ0Jyl9PC9zcGFuPmA7XG4gICAgdGhpcy5iYWNrVGl0bGVCdG4uaW5uZXJIVE1MID0gYCR7U1ZHX0lDT05TLmhvbWV9PHNwYW4+JHt0KCdidG5CYWNrVGl0bGUnKX08L3NwYW4+YDtcblxuICAgIHRoaXMuc3RhcnRCdG4uaW5uZXJIVE1MID0gYCR7U1ZHX0lDT05TLnNvYXB9PHNwYW4+JHt0KCdzdGFydFNoaWZ0Jyl9PC9zcGFuPmA7XG4gICAgdGhpcy5yZXNUaXRsZUVsLnRleHRDb250ZW50ID0gdCgncmVzVGl0bGUnKTtcbiAgICB0aGlzLnJlcGxheUJ0bi5pbm5lckhUTUwgPSBgJHtTVkdfSUNPTlMucmVzdGFydH08c3Bhbj4ke3QoJ3Jlc1JlcGxheScpfTwvc3Bhbj5gO1xuICAgIHRoaXMubmV4dEJ0bi5pbm5lckhUTUwgPSBgJHtTVkdfSUNPTlMuYXJyb3dfcmlnaHR9PHNwYW4+JHt0KCdyZXNOZXh0Jyl9PC9zcGFuPmA7XG5cbiAgICB0aGlzLnJlbmRlclRpdGxlQ2FyZHMoKTtcbiAgICBpZiAodGhpcy5sYXN0UmVzdWx0cyAmJiAhdGhpcy5yZXN1bHRzT3ZlcmxheS5jbGFzc0xpc3QuY29udGFpbnMoJ2hpZGRlbicpKSB7XG4gICAgICB0aGlzLnJlbmRlclJlc3VsdHNDb250ZW50KHRoaXMubGFzdFJlc3VsdHMpO1xuICAgIH1cbiAgICB0aGlzLmxhc3RPcmRlcnNTaWcgPSAnJztcbiAgICB0aGlzLmxhc3RIaW50U2lnID0gJyc7XG4gICAgdGhpcy50b2FzdEVsLmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICBpZiAodGhpcy5sYXN0U25hcCAmJiB0aGlzLmxhc3RTbmFwLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICB0aGlzLnJlbmRlck9yZGVyUXVldWUodGhpcy5sYXN0T3JkZXJzLCB0aGlzLmxhc3RJdGVtcyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzZXREcmF3ZXJPcGVuKG9wZW46IGJvb2xlYW4sIG1vZGU/OiAndGl0bGUnIHwgJ3BsYXlpbmcnKTogdm9pZCB7XG4gICAgaWYgKG1vZGUpIHtcbiAgICAgIHRoaXMub3B0aW9uc0RyYXdlci5kYXRhc2V0Lm1vZGUgPSBtb2RlO1xuICAgIH1cbiAgICB0aGlzLm9wdGlvbnNEcmF3ZXIuY2xhc3NMaXN0LnRvZ2dsZSgnb3BlbicsIG9wZW4pO1xuICAgIHRoaXMuZHJhd2VyVGl0bGVFbC50ZXh0Q29udGVudCA9XG4gICAgICB0aGlzLm9wdGlvbnNEcmF3ZXIuZGF0YXNldC5tb2RlID09PSAncGxheWluZycgPyB0KCdwYXVzZU1lbnUnKSA6IHQoJ3RpdGxlTWVudScpO1xuICAgIGlmICh0aGlzLm9wdGlvbnNEcmF3ZXIuZGF0YXNldC5tb2RlID09PSAncGxheWluZycpIHtcbiAgICAgIHRoaXMuYWN0aW9ucy5vblBhdXNlQ2hhbmdlKG9wZW4pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYmluZEV2ZW50cygpOiB2b2lkIHtcbiAgICBjb25zdCBvbkxhbmdDbGljayA9ICgpID0+IHtcbiAgICAgIHRvZ2dsZUxhbmcoKTtcbiAgICB9O1xuICAgIHRoaXMudGl0bGVMYW5nQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgb25MYW5nQ2xpY2spO1xuICAgIHRoaXMucGF1c2VMYW5nQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgb25MYW5nQ2xpY2spO1xuXG4gICAgdGhpcy5vcHRpb25zQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgY29uc3QgbmV4dCA9ICF0aGlzLm9wdGlvbnNEcmF3ZXIuY2xhc3NMaXN0LmNvbnRhaW5zKCdvcGVuJyk7XG4gICAgICB0aGlzLnNldERyYXdlck9wZW4obmV4dCwgJ3BsYXlpbmcnKTtcbiAgICB9KTtcblxuICAgIHRoaXMudGl0bGVHZWFyQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgY29uc3QgbmV4dCA9ICF0aGlzLm9wdGlvbnNEcmF3ZXIuY2xhc3NMaXN0LmNvbnRhaW5zKCdvcGVuJyk7XG4gICAgICB0aGlzLnNldERyYXdlck9wZW4obmV4dCwgJ3RpdGxlJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmNsb3NlRHJhd2VyQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zZXREcmF3ZXJPcGVuKGZhbHNlKTtcbiAgICB9KTtcblxuICAgIHRoaXMucmVzdW1lQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zZXREcmF3ZXJPcGVuKGZhbHNlKTtcbiAgICB9KTtcblxuICAgIHRoaXMuaGVscFRvZ2dsZUJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuaGVscEJveC5jbGFzc0xpc3QudG9nZ2xlKCdvcGVuJyk7XG4gICAgfSk7XG5cbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB7XG4gICAgICBpZiAoZS5rZXkgPT09ICdFc2NhcGUnICYmICF0aGlzLmh1ZFRvcC5jbGFzc0xpc3QuY29udGFpbnMoJ2hpZGRlbicpKSB7XG4gICAgICAgIGNvbnN0IG5leHQgPSAhdGhpcy5vcHRpb25zRHJhd2VyLmNsYXNzTGlzdC5jb250YWlucygnb3BlbicpO1xuICAgICAgICB0aGlzLnNldERyYXdlck9wZW4obmV4dCwgJ3BsYXlpbmcnKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMubXV0ZUJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGNvbnN0IG0gPSB0aGlzLmFjdGlvbnMub25Ub2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLnNhdmUubXV0ZWQgPSBtO1xuICAgICAgdGhpcy5zeW5jTXV0ZUxhYmVscyhtKTtcbiAgICB9KTtcblxuICAgIHRoaXMucmVjb3ZlckJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYWN0aW9ucy5vblJlY292ZXJJdGVtcygpO1xuICAgICAgdGhpcy5zZXREcmF3ZXJPcGVuKGZhbHNlKTtcbiAgICB9KTtcblxuICAgIHRoaXMucmVzdGFydEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc2V0RHJhd2VyT3BlbihmYWxzZSk7XG4gICAgICB0aGlzLmFjdGlvbnMub25SZXN0YXJ0U2hpZnQoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYmFja1RpdGxlQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zZXREcmF3ZXJPcGVuKGZhbHNlKTtcbiAgICAgIHRoaXMuYWN0aW9ucy5vblJldHVyblRpdGxlKCk7XG4gICAgICB0aGlzLnNob3dUaXRsZSgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5zZWVkUmFuZEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGNvbnN0IGNoYXJzID0gJ0FCQ0RFRkdISktMTU5QUVJTVFVWV1hZWjIzNDU2Nzg5JztcbiAgICAgIGxldCBjb2RlID0gJyc7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IDY7IGkrKykgY29kZSArPSBjaGFyc1tNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBjaGFycy5sZW5ndGgpXTtcbiAgICAgIHRoaXMuc2VlZElucHV0LnZhbHVlID0gY29kZTtcbiAgICB9KTtcblxuICAgIHRoaXMuc3RhcnRCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnN0YXJ0QnRuLmRhdGFzZXQuZ2F0ZSA9ICdzdGFydGVkJztcbiAgICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5yZXN1bHRzT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuc2V0RHJhd2VyT3BlbihmYWxzZSwgJ3BsYXlpbmcnKTtcbiAgICAgIHRoaXMuaHVkVG9wLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5hY3Rpb25zLm9uU3RhcnRTaGlmdCh0aGlzLnNlbGVjdGVkU2hpZnQsIHRoaXMuc2VsZWN0ZWRVcGdyYWRlLCBzYW5pdGl6ZVNlZWQodGhpcy5zZWVkSW5wdXQudmFsdWUpKTtcbiAgICB9KTtcblxuICAgIHRoaXMucmVwbGF5QnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zdGFydEJ0bi5kYXRhc2V0LmdhdGUgPSAnc3RhcnRlZCc7XG4gICAgICB0aGlzLnJlc3VsdHNPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5zZXREcmF3ZXJPcGVuKGZhbHNlLCAncGxheWluZycpO1xuICAgICAgdGhpcy5odWRUb3AuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgICB0aGlzLmFjdGlvbnMub25TdGFydFNoaWZ0KHRoaXMuc2VsZWN0ZWRTaGlmdCwgdGhpcy5zZWxlY3RlZFVwZ3JhZGUsIHNhbml0aXplU2VlZCh0aGlzLnNlZWRJbnB1dC52YWx1ZSkpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5uZXh0QnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5yZXN1bHRzT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIGNvbnN0IGN1cklkeCA9IFNISUZUX09SREVSLmluZGV4T2YodGhpcy5zZWxlY3RlZFNoaWZ0KTtcbiAgICAgIGNvbnN0IG5leHQgPSBTSElGVF9PUkRFUlsoY3VySWR4ICsgMSkgJSBTSElGVF9PUkRFUi5sZW5ndGhdO1xuICAgICAgaWYgKG5leHQgIT09ICdlbmRsZXNzJyB8fCB0aGlzLnNhdmUuZW5kbGVzc1VubG9ja2VkKSB7XG4gICAgICAgIHRoaXMuc2VsZWN0ZWRTaGlmdCA9IG5leHQ7XG4gICAgICAgIHRoaXMuc2VsZWN0ZWRVcGdyYWRlID0gVVBHUkFERV9QQUlSU1tuZXh0XVswXS5pZDtcbiAgICAgIH1cbiAgICAgIHRoaXMuYWN0aW9ucy5vblJldHVyblRpdGxlKCk7XG4gICAgICB0aGlzLnNob3dUaXRsZSgpO1xuICAgIH0pO1xuICB9XG5cbiAgc3luY011dGVMYWJlbHMobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLm11dGVCdG4uaW5uZXJIVE1MID0gbXV0ZWRcbiAgICAgID8gYCR7U1ZHX0lDT05TLnNvdW5kX29mZn08c3Bhbj4ke3QoJ3NvdW5kT2ZmJyl9PC9zcGFuPmBcbiAgICAgIDogYCR7U1ZHX0lDT05TLnNvdW5kX29ufTxzcGFuPiR7dCgnc291bmRPbicpfTwvc3Bhbj5gO1xuICB9XG5cbiAgdXBkYXRlU2F2ZShzYXZlOiBTYXZlRGF0YSk6IHZvaWQge1xuICAgIHRoaXMuc2F2ZSA9IHNhdmU7XG4gICAgdGhpcy5yZW5kZXJUaXRsZUNhcmRzKCk7XG4gIH1cblxuICBzaG93VGl0bGUoKTogdm9pZCB7XG4gICAgdGhpcy5yZW5kZXJUaXRsZUNhcmRzKCk7XG4gICAgdGhpcy5zdGFydEJ0bi5kYXRhc2V0LmdhdGUgPSAncmVhZHknO1xuICAgIHRoaXMuc2V0RHJhd2VyT3BlbihmYWxzZSwgJ3RpdGxlJyk7XG4gICAgdGhpcy5odWRUb3AuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgdGhpcy5yZXN1bHRzT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLm1hcmtlcnNFbC5pbm5lckhUTUwgPSAnJztcbiAgICB0aGlzLnF1ZXVlRWwuaW5uZXJIVE1MID0gJyc7XG4gICAgdGhpcy50dXRFbC5zdHlsZS5kaXNwbGF5ID0gJ25vbmUnO1xuICAgIHRoaXMuaGludEVsLnN0eWxlLmRpc3BsYXkgPSAnbm9uZSc7XG4gICAgdGhpcy5hY3Rpb25zLm9uU2VsZWN0U2hpZnRQcmV2aWV3KHRoaXMuc2VsZWN0ZWRTaGlmdCk7XG4gIH1cblxuICBzaG93UmVzdWx0cyhyZXM6IHtcbiAgICBzaGlmdElkOiBTaGlmdElkO1xuICAgIHNjb3JlOiBudW1iZXI7XG4gICAgY29tcGxldGVkQ291bnQ6IG51bWJlcjtcbiAgICBwZXJmZWN0Q291bnQ6IG51bWJlcjtcbiAgICBzZWVkOiBzdHJpbmc7XG4gICAgbmV3bHlVbmxvY2tlZEVuZGxlc3M6IGJvb2xlYW47XG4gIH0pOiB2b2lkIHtcbiAgICB0aGlzLmxhc3RSZXN1bHRzID0gcmVzO1xuICAgIHRoaXMucmVuZGVyUmVzdWx0c0NvbnRlbnQocmVzKTtcbiAgICB0aGlzLnJlc3VsdHNPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJSZXN1bHRzQ29udGVudChyZXM6IHtcbiAgICBzaGlmdElkOiBTaGlmdElkO1xuICAgIHNjb3JlOiBudW1iZXI7XG4gICAgY29tcGxldGVkQ291bnQ6IG51bWJlcjtcbiAgICBwZXJmZWN0Q291bnQ6IG51bWJlcjtcbiAgICBzZWVkOiBzdHJpbmc7XG4gICAgbmV3bHlVbmxvY2tlZEVuZGxlc3M6IGJvb2xlYW47XG4gIH0pOiB2b2lkIHtcbiAgICBjb25zdCBjZmcgPSBTSElGVFNbcmVzLnNoaWZ0SWRdO1xuICAgIGNvbnN0IHsgcmFuaywgbWVkYWwgfSA9IGNvbXB1dGVSYW5rQW5kTWVkYWwocmVzLnNjb3JlLCBjZmcucmFua1RhcmdldHMpO1xuICAgIGNvbnN0IG1lZGFsTGFiZWwgPVxuICAgICAgbWVkYWwgPT09ICdnb2xkJ1xuICAgICAgICA/IHQoJ21lZGFsR29sZCcpXG4gICAgICAgIDogbWVkYWwgPT09ICdzaWx2ZXInXG4gICAgICAgICAgPyB0KCdtZWRhbFNpbHZlcicpXG4gICAgICAgICAgOiBtZWRhbCA9PT0gJ2Jyb256ZSdcbiAgICAgICAgICAgID8gdCgnbWVkYWxCcm9uemUnKVxuICAgICAgICAgICAgOiB0KCdtZWRhbERvbmUnKTtcbiAgICBjb25zdCBtZWRhbFN2ZyA9XG4gICAgICBtZWRhbCA9PT0gJ2dvbGQnXG4gICAgICAgID8gU1ZHX0lDT05TLm1lZGFsX2dvbGRcbiAgICAgICAgOiBtZWRhbCA9PT0gJ3NpbHZlcidcbiAgICAgICAgICA/IFNWR19JQ09OUy5tZWRhbF9zaWx2ZXJcbiAgICAgICAgICA6IG1lZGFsID09PSAnYnJvbnplJ1xuICAgICAgICAgICAgPyBTVkdfSUNPTlMubWVkYWxfYnJvbnplXG4gICAgICAgICAgICA6IFNWR19JQ09OUy5tZWRhbF9zdGFyO1xuICAgIHRoaXMucmVzTWVkYWwuaW5uZXJIVE1MID0gYCR7bWVkYWxTdmd9PGRpdiBzdHlsZT1cImZvbnQtd2VpZ2h0OjkwMDtmb250LXNpemU6MTNweDttYXJnaW4tdG9wOjJweDtcIj4ke21lZGFsTGFiZWx9PC9kaXY+YDtcbiAgICB0aGlzLnJlc1JhbmtMYWJlbC50ZXh0Q29udGVudCA9IHQoYHJhbmske3Jhbmt9YCBhcyAncmFua1MnIHwgJ3JhbmtBJyB8ICdyYW5rQicgfCAncmFua0MnKTtcbiAgICB0aGlzLnJlc1N0YXRzLmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJjbGF5LXBpbGxcIiBzdHlsZT1cInBhZGRpbmc6OHB4O2JvcmRlci1yYWRpdXM6MTRweDtcIj5cbiAgICAgICAgPGRpdiBzdHlsZT1cImZvbnQtc2l6ZToxMnB4O2ZvbnQtd2VpZ2h0OjcwMDtcIj4ke1NWR19JQ09OUy5jb2lufSAke3QoJ3Jlc1Njb3JlJyl9PC9kaXY+XG4gICAgICAgIDxkaXYgc3R5bGU9XCJmb250LWZhbWlseTp2YXIoLS1mb250LWRpc3BsYXkpO2ZvbnQtc2l6ZToyMHB4O1wiPiR7cmVzLnNjb3JlfTwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwiY2xheS1waWxsXCIgc3R5bGU9XCJwYWRkaW5nOjhweDtib3JkZXItcmFkaXVzOjE0cHg7XCI+XG4gICAgICAgIDxkaXYgc3R5bGU9XCJmb250LXNpemU6MTJweDtmb250LXdlaWdodDo3MDA7XCI+JHtTVkdfSUNPTlMuYmFza2V0fSAke3QoJ3Jlc09yZGVycycpfTwvZGl2PlxuICAgICAgICA8ZGl2IHN0eWxlPVwiZm9udC1mYW1pbHk6dmFyKC0tZm9udC1kaXNwbGF5KTtmb250LXNpemU6MjBweDtcIj4ke3Jlcy5jb21wbGV0ZWRDb3VudH08L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImNsYXktcGlsbFwiIHN0eWxlPVwicGFkZGluZzo4cHg7Ym9yZGVyLXJhZGl1czoxNHB4O1wiPlxuICAgICAgICA8ZGl2IHN0eWxlPVwiZm9udC1zaXplOjEycHg7Zm9udC13ZWlnaHQ6NzAwO1wiPiR7U1ZHX0lDT05TLnN0aXRjaH0gJHt0KCdyZXNQZXJmZWN0Jyl9PC9kaXY+XG4gICAgICAgIDxkaXYgc3R5bGU9XCJmb250LWZhbWlseTp2YXIoLS1mb250LWRpc3BsYXkpO2ZvbnQtc2l6ZToyMHB4O1wiPiR7cmVzLnBlcmZlY3RDb3VudH08L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG4gICAgaWYgKHJlcy5uZXdseVVubG9ja2VkRW5kbGVzcykge1xuICAgICAgdGhpcy5yZXNVbmxvY2suc3R5bGUuZGlzcGxheSA9ICdibG9jayc7XG4gICAgICB0aGlzLnJlc1VubG9jay50ZXh0Q29udGVudCA9IHQoJ3Jlc1VubG9ja0VuZGxlc3MnKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5yZXNVbmxvY2suc3R5bGUuZGlzcGxheSA9ICdub25lJztcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclRpdGxlQ2FyZHMoKTogdm9pZCB7XG4gICAgdGhpcy5zaGlmdEdyaWQuaW5uZXJIVE1MID0gJyc7XG4gICAgU0hJRlRfT1JERVIuZm9yRWFjaCgoaWQpID0+IHtcbiAgICAgIGNvbnN0IGNmZyA9IFNISUZUU1tpZF07XG4gICAgICBjb25zdCBsb2NrZWQgPSBpZCA9PT0gJ2VuZGxlc3MnICYmICF0aGlzLnNhdmUuZW5kbGVzc1VubG9ja2VkO1xuICAgICAgY29uc3QgcmVjID0gdGhpcy5zYXZlLnJlY29yZHNbaWRdO1xuICAgICAgY29uc3QgY2FyZCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgY2FyZC50eXBlID0gJ2J1dHRvbic7XG4gICAgICBjYXJkLmRhdGFzZXQuc2hpZnRJZCA9IGlkO1xuICAgICAgY2FyZC5jbGFzc05hbWUgPSBgc2hpZnQtY2FyZCR7dGhpcy5zZWxlY3RlZFNoaWZ0ID09PSBpZCA/ICcgc2VsZWN0ZWQnIDogJyd9JHtsb2NrZWQgPyAnIGxvY2tlZCcgOiAnJ31gO1xuICAgICAgY2FyZC5kaXNhYmxlZCA9IGxvY2tlZDtcbiAgICAgIGNhcmQuc2V0QXR0cmlidXRlKCdhcmlhLWxhYmVsJywgZ2V0U2hpZnROYW1lKGlkKSk7XG4gICAgICBjb25zdCBpY29uU3ZnID0gU1ZHX0lDT05TW2NmZy5pY29uIGFzIEljb25OYW1lXSA/PyAnJztcbiAgICAgIGNvbnN0IGJhZGdlID0gcmVjXG4gICAgICAgID8gYCR7cmVjLmJlc3RSYW5rfSBcdTAwQjcgJHtyZWMuYmVzdFNjb3JlfWBcbiAgICAgICAgOiBsb2NrZWRcbiAgICAgICAgICA/IGAke1NWR19JQ09OUy5sb2NrfTxzcGFuPiR7dCgnbG9ja2VkJyl9PC9zcGFuPmBcbiAgICAgICAgICA6IGNmZy5kdXJhdGlvblNlYyA+IDBcbiAgICAgICAgICAgID8gYCR7TWF0aC5yb3VuZChjZmcuZHVyYXRpb25TZWMgLyA2MCl9JHt0KCdtaW5Vbml0Jyl9IFx1MDBCNyAke2NmZy5nb2FsT3JkZXJzfWBcbiAgICAgICAgICAgIDogdCgnZW5kbGVzc0xhYmVsJyk7XG4gICAgICBjYXJkLmlubmVySFRNTCA9IGBcbiAgICAgICAgJHtpY29uU3ZnfVxuICAgICAgICA8ZGl2IGNsYXNzPVwic2hpZnQtbmFtZVwiPiR7Z2V0U2hpZnROYW1lKGlkKX08L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInNoaWZ0LWJhZGdlXCI+JHtiYWRnZX08L2Rpdj5cbiAgICAgIGA7XG4gICAgICBpZiAoIWxvY2tlZCkge1xuICAgICAgICBjYXJkLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICAgIHRoaXMuc2VsZWN0ZWRTaGlmdCA9IGlkO1xuICAgICAgICAgIHRoaXMuc2VsZWN0ZWRVcGdyYWRlID0gVVBHUkFERV9QQUlSU1tpZF1bMF0uaWQ7XG4gICAgICAgICAgdGhpcy5yZW5kZXJUaXRsZUNhcmRzKCk7XG4gICAgICAgICAgdGhpcy5hY3Rpb25zLm9uU2VsZWN0U2hpZnRQcmV2aWV3KGlkKTtcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgICB0aGlzLnNoaWZ0R3JpZC5hcHBlbmRDaGlsZChjYXJkKTtcbiAgICB9KTtcblxuICAgIHRoaXMudXBncmFkZVJvdy5pbm5lckhUTUwgPSAnJztcbiAgICBjb25zdCBwYWlyID0gVVBHUkFERV9QQUlSU1t0aGlzLnNlbGVjdGVkU2hpZnRdO1xuICAgIGlmICghcGFpci5zb21lKCh1KSA9PiB1LmlkID09PSB0aGlzLnNlbGVjdGVkVXBncmFkZSkpIHtcbiAgICAgIHRoaXMuc2VsZWN0ZWRVcGdyYWRlID0gcGFpclswXS5pZDtcbiAgICB9XG4gICAgZm9yIChjb25zdCB1cCBvZiBwYWlyKSB7XG4gICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGJ0bi50eXBlID0gJ2J1dHRvbic7XG4gICAgICBidG4uY2xhc3NOYW1lID0gYHVwZ3JhZGUtY2FyZCR7dGhpcy5zZWxlY3RlZFVwZ3JhZGUgPT09IHVwLmlkID8gJyBzZWxlY3RlZCcgOiAnJ31gO1xuICAgICAgYnRuLnNldEF0dHJpYnV0ZSgnYXJpYS1sYWJlbCcsIGdldFVwZ3JhZGVOYW1lKHVwLmlkKSk7XG4gICAgICBjb25zdCBpY29uU3ZnID0gU1ZHX0lDT05TW3VwLmljb24gYXMgSWNvbk5hbWVdID8/IFNWR19JQ09OUy5zb2FwO1xuICAgICAgYnRuLmlubmVySFRNTCA9IGBcbiAgICAgICAgJHtpY29uU3ZnfVxuICAgICAgICA8ZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ1cGdyYWRlLXRpdGxlXCI+JHtnZXRVcGdyYWRlTmFtZSh1cC5pZCl9PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInVwZ3JhZGUtZGVzY1wiPiR7Z2V0VXBncmFkZURlc2ModXAuaWQpfTwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIGA7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuc2VsZWN0ZWRVcGdyYWRlID0gdXAuaWQ7XG4gICAgICAgIHRoaXMucmVuZGVyVGl0bGVDYXJkcygpO1xuICAgICAgfSk7XG4gICAgICB0aGlzLnVwZ3JhZGVSb3cuYXBwZW5kQ2hpbGQoYnRuKTtcbiAgICB9XG4gIH1cblxuICBzaG93VG9hc3QodGV4dDogc3RyaW5nLCBpY29uPzogSWNvbk5hbWUpOiB2b2lkIHtcbiAgICBjb25zdCBpY29uSHRtbCA9IGljb24gJiYgU1ZHX0lDT05TW2ljb25dID8gU1ZHX0lDT05TW2ljb25dIDogJyc7XG4gICAgdGhpcy50b2FzdEVsLmlubmVySFRNTCA9ICcnO1xuICAgIGlmIChpY29uSHRtbCkge1xuICAgICAgdGhpcy50b2FzdEVsLmluc2VydEFkamFjZW50SFRNTCgnYmVmb3JlZW5kJywgaWNvbkh0bWwpO1xuICAgIH1cbiAgICBjb25zdCBzcGFuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpO1xuICAgIHNwYW4udGV4dENvbnRlbnQgPSB0ZXh0O1xuICAgIHRoaXMudG9hc3RFbC5hcHBlbmRDaGlsZChzcGFuKTtcbiAgICB0aGlzLnRvYXN0RWwuY2xhc3NMaXN0LmFkZCgndmlzaWJsZScpO1xuICAgIGlmICh0aGlzLnRvYXN0VGltZXIgIT09IG51bGwpIHdpbmRvdy5jbGVhclRpbWVvdXQodGhpcy50b2FzdFRpbWVyKTtcbiAgICB0aGlzLnRvYXN0VGltZXIgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICB0aGlzLnRvYXN0RWwuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgIH0sIDI0MDApO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJPcmRlclF1ZXVlKG9yZGVyczogQ3VzdG9tZXJPcmRlcltdLCBpdGVtczogTGF1bmRyeUl0ZW1bXSk6IHZvaWQge1xuICAgIHRoaXMucXVldWVFbC5pbm5lckhUTUwgPSAnJztcbiAgICBmb3IgKGNvbnN0IG8gb2Ygb3JkZXJzKSB7XG4gICAgICBpZiAoby5sZWF2aW5nKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IGl0ZW0gPSBpdGVtcy5maW5kKChpdCkgPT4gaXQuaWQgPT09IG8uaXRlbUlkKTtcbiAgICAgIGNvbnN0IGNoaXAgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGNoaXAuY2xhc3NOYW1lID0gJ29yZGVyLWNoaXAnO1xuXG4gICAgICAvLyBDb21wYWN0IGljb24gcmVjaXBlIHN0ZXBzXG4gICAgICBjb25zdCBzdGVwczogQXJyYXk8eyBpY29uOiBzdHJpbmc7IGRvbmU6IGJvb2xlYW47IGFjdGl2ZTogYm9vbGVhbiB9PiA9IFtdO1xuICAgICAgaWYgKG8ubmVlZHNTb3J0KSB7XG4gICAgICAgIGNvbnN0IGRvbmUgPSBCb29sZWFuKGl0ZW0/LnNvcnRlZCk7XG4gICAgICAgIHN0ZXBzLnB1c2goeyBpY29uOiBTVkdfSUNPTlMuc29ydF9iYXNrZXQsIGRvbmUsIGFjdGl2ZTogIWRvbmUgfSk7XG4gICAgICB9XG4gICAgICBpZiAoby5uZWVkc0JydXNoKSB7XG4gICAgICAgIGNvbnN0IGRvbmUgPSBCb29sZWFuKGl0ZW0/LmJydXNoZWQpO1xuICAgICAgICBzdGVwcy5wdXNoKHsgaWNvbjogU1ZHX0lDT05TLmJydXNoLCBkb25lLCBhY3RpdmU6ICFkb25lIH0pO1xuICAgICAgfVxuICAgICAgY29uc3Qgd2FzaGVkID0gaXRlbSA/IGl0ZW0uc3RhZ2UgIT09ICdkaXJ0eScgJiYgaXRlbS5zdGFnZSAhPT0gJ3J1bmF3YXknIDogZmFsc2U7XG4gICAgICBjb25zdCB3YXNoQWN0aXZlID0gQm9vbGVhbihcbiAgICAgICAgaXRlbSAmJlxuICAgICAgICAgIChpdGVtLnN0YWdlID09PSAnZGlydHknIHx8IGl0ZW0uc3RhZ2UgPT09ICd3YXNoaW5nJykgJiZcbiAgICAgICAgICAoIW8ubmVlZHNTb3J0IHx8IGl0ZW0uc29ydGVkKSAmJlxuICAgICAgICAgICghby5uZWVkc0JydXNoIHx8IGl0ZW0uYnJ1c2hlZCksXG4gICAgICApO1xuICAgICAgc3RlcHMucHVzaCh7XG4gICAgICAgIGljb246IG8ucmVxdWlyZWRNb2RlID09PSAnZGVsaWNhdGUnID8gU1ZHX0lDT05TLmRlbGljYXRlIDogU1ZHX0lDT05TLndhc2hlcixcbiAgICAgICAgZG9uZTogd2FzaGVkICYmIGl0ZW0/LnN0YWdlICE9PSAnd2FzaGluZycsXG4gICAgICAgIGFjdGl2ZTogd2FzaEFjdGl2ZSxcbiAgICAgIH0pO1xuICAgICAgY29uc3QgZHJpZWQgPSBpdGVtID8gaXRlbS5zdGFnZSA9PT0gJ2RyeScgfHwgaXRlbS5zdGFnZSA9PT0gJ2ZvbGRpbmcnIHx8IGl0ZW0uc3RhZ2UgPT09ICdmb2xkZWQnIDogZmFsc2U7XG4gICAgICBzdGVwcy5wdXNoKHtcbiAgICAgICAgaWNvbjogU1ZHX0lDT05TLmRyeWVyLFxuICAgICAgICBkb25lOiBkcmllZCxcbiAgICAgICAgYWN0aXZlOiBCb29sZWFuKGl0ZW0gJiYgKGl0ZW0uc3RhZ2UgPT09ICd3ZXQnIHx8IGl0ZW0uc3RhZ2UgPT09ICdkcnlpbmcnKSksXG4gICAgICB9KTtcbiAgICAgIGNvbnN0IGZvbGRlZCA9IGl0ZW0/LnN0YWdlID09PSAnZm9sZGVkJztcbiAgICAgIHN0ZXBzLnB1c2goe1xuICAgICAgICBpY29uOiBTVkdfSUNPTlMuc3RpdGNoLFxuICAgICAgICBkb25lOiBmb2xkZWQsXG4gICAgICAgIGFjdGl2ZTogQm9vbGVhbihpdGVtICYmIChpdGVtLnN0YWdlID09PSAnZHJ5JyB8fCBpdGVtLnN0YWdlID09PSAnZm9sZGluZycpKSxcbiAgICAgIH0pO1xuXG4gICAgICBjb25zdCBzdGVwc0h0bWwgPSBzdGVwc1xuICAgICAgICAubWFwKFxuICAgICAgICAgIChzdCkgPT5cbiAgICAgICAgICAgIGA8c3BhbiBjbGFzcz1cInJlY2lwZS1zdGVwJHtzdC5kb25lID8gJyBkb25lJyA6ICcnfSR7c3QuYWN0aXZlID8gJyBhY3RpdmUnIDogJyd9XCI+JHtzdC5pY29ufTwvc3Bhbj5gLFxuICAgICAgICApXG4gICAgICAgIC5qb2luKCcnKTtcblxuICAgICAgY29uc3QgZXhwQmFkZ2UgPVxuICAgICAgICBpdGVtICYmIGl0ZW0uZXhwcmVzc01heCA+IDAgJiYgaXRlbS5leHByZXNzVGltZXIgPiAwXG4gICAgICAgICAgPyBgPHNwYW4gY2xhc3M9XCJleHByZXNzLXBpbGxcIj4ke1NWR19JQ09OUy5leHByZXNzfSR7TWF0aC5jZWlsKGl0ZW0uZXhwcmVzc1RpbWVyKX08L3NwYW4+YFxuICAgICAgICAgIDogJyc7XG5cbiAgICAgIGNoaXAuaW5uZXJIVE1MID0gYFxuICAgICAgICAke01PTlNURVJfU1ZHU1tvLm1vbnN0ZXJWYXJpYW50XX1cbiAgICAgICAgJHtTVkdfSUNPTlNbSVRFTV9NRVRBW28ua2luZF0uaWNvbktleV19XG4gICAgICAgIDxzcGFuIGNsYXNzPVwicmVjaXBlLXJvd1wiPiR7c3RlcHNIdG1sfTwvc3Bhbj5cbiAgICAgICAgJHtleHBCYWRnZX1cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJjb2xvci1kb3QgJHtvLmNvbG9yfVwiIHRpdGxlPVwiJHtnZXRDb2xvck5hbWUoby5jb2xvcil9XCI+PC9zcGFuPlxuICAgICAgYDtcbiAgICAgIHRoaXMucXVldWVFbC5hcHBlbmRDaGlsZChjaGlwKTtcbiAgICB9XG4gIH1cblxuICB1cGRhdGVIdWQoXG4gICAgc25hcDogR2FtZVNuYXBzaG90LFxuICAgIG9yZGVyczogQ3VzdG9tZXJPcmRlcltdLFxuICAgIGl0ZW1zOiBMYXVuZHJ5SXRlbVtdLFxuICAgIHR1dG9yaWFsVGV4dDogc3RyaW5nIHwgbnVsbCxcbiAgICBjb250ZXh0SGludDogQ29udGV4dEhpbnQgfCBudWxsLFxuICApOiB2b2lkIHtcbiAgICB0aGlzLmxhc3RTbmFwID0gc25hcDtcbiAgICB0aGlzLmxhc3RPcmRlcnMgPSBvcmRlcnM7XG4gICAgdGhpcy5sYXN0SXRlbXMgPSBpdGVtcztcblxuICAgIHRoaXMuc2NvcmVFbC50ZXh0Q29udGVudCA9IFN0cmluZyhzbmFwLnNjb3JlKTtcbiAgICB0aGlzLmdvYWxFbC50ZXh0Q29udGVudCA9IGAke3NuYXAuY29tcGxldGVkQ291bnR9LyR7c25hcC5nb2FsT3JkZXJzfWA7XG4gICAgaWYgKHNuYXAuY29tYm8gPiAxKSB7XG4gICAgICB0aGlzLmNvbWJvQmFkZ2UuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgICB0aGlzLmNvbWJvRWwudGV4dENvbnRlbnQgPSBgeCR7c25hcC5jb21ib31gO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmNvbWJvQmFkZ2UuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuXG4gICAgaWYgKFNISUZUU1tzbmFwLnNoaWZ0SWRdLmR1cmF0aW9uU2VjID09PSAwKSB7XG4gICAgICB0aGlzLnRpbWVyRWwudGV4dENvbnRlbnQgPSB0KCdlbmRsZXNzTGFiZWwnKTtcbiAgICB9IGVsc2UgaWYgKHNuYXAuZ3JhY2VPdmVydGltZSkge1xuICAgICAgdGhpcy50aW1lckVsLnRleHRDb250ZW50ID0gdCgnbGFzdENhbGwnKTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3Qgc2VjID0gTWF0aC5tYXgoMCwgTWF0aC5jZWlsKHNuYXAudGltZVJlbWFpbmluZykpO1xuICAgICAgY29uc3QgbSA9IE1hdGguZmxvb3Ioc2VjIC8gNjApO1xuICAgICAgY29uc3QgcyA9IHNlYyAlIDYwO1xuICAgICAgdGhpcy50aW1lckVsLnRleHRDb250ZW50ID0gYCR7U3RyaW5nKG0pLnBhZFN0YXJ0KDIsICcwJyl9OiR7U3RyaW5nKHMpLnBhZFN0YXJ0KDIsICcwJyl9YDtcbiAgICB9XG5cbiAgICBpZiAodHV0b3JpYWxUZXh0KSB7XG4gICAgICB0aGlzLnR1dEVsLnN0eWxlLmRpc3BsYXkgPSAnYmxvY2snO1xuICAgICAgdGhpcy50dXRFbC50ZXh0Q29udGVudCA9IHR1dG9yaWFsVGV4dDtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy50dXRFbC5zdHlsZS5kaXNwbGF5ID0gJ25vbmUnO1xuICAgIH1cblxuICAgIGNvbnN0IGhpbnRTaWcgPSBjb250ZXh0SGludCA/IGAke2NvbnRleHRIaW50Lmljb24gPz8gJyd9fCR7Y29udGV4dEhpbnQudGV4dH18JHtjb250ZXh0SGludC5hbGVydCA/IDEgOiAwfWAgOiAnJztcbiAgICBpZiAoaGludFNpZyAhPT0gdGhpcy5sYXN0SGludFNpZykge1xuICAgICAgdGhpcy5sYXN0SGludFNpZyA9IGhpbnRTaWc7XG4gICAgICBpZiAoY29udGV4dEhpbnQpIHtcbiAgICAgICAgdGhpcy5oaW50RWwuc3R5bGUuZGlzcGxheSA9ICdpbmxpbmUtZmxleCc7XG4gICAgICAgIHRoaXMuaGludEVsLmNsYXNzTGlzdC50b2dnbGUoJ2FsZXJ0LWhpbnQnLCBCb29sZWFuKGNvbnRleHRIaW50LmFsZXJ0KSk7XG4gICAgICAgIHRoaXMuaGludEVsLmlubmVySFRNTCA9ICcnO1xuICAgICAgICBjb25zdCBpY29uU3ZnID0gY29udGV4dEhpbnQuaWNvbiA/IFNWR19JQ09OU1tjb250ZXh0SGludC5pY29uIGFzIEljb25OYW1lXSA6ICcnO1xuICAgICAgICBpZiAoaWNvblN2ZykgdGhpcy5oaW50RWwuaW5zZXJ0QWRqYWNlbnRIVE1MKCdiZWZvcmVlbmQnLCBpY29uU3ZnKTtcbiAgICAgICAgY29uc3Qgc3BhbiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nKTtcbiAgICAgICAgc3Bhbi50ZXh0Q29udGVudCA9IGNvbnRleHRIaW50LnRleHQ7XG4gICAgICAgIHRoaXMuaGludEVsLmFwcGVuZENoaWxkKHNwYW4pO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5oaW50RWwuc3R5bGUuZGlzcGxheSA9ICdub25lJztcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBzaWcgPSBvcmRlcnNcbiAgICAgIC5tYXAoKG8pID0+IHtcbiAgICAgICAgY29uc3QgaXQgPSBpdGVtcy5maW5kKCh4KSA9PiB4LmlkID09PSBvLml0ZW1JZCk7XG4gICAgICAgIGNvbnN0IGV4cCA9IGl0ICYmIGl0LmV4cHJlc3NNYXggPiAwID8gTWF0aC5jZWlsKGl0LmV4cHJlc3NUaW1lcikgOiAwO1xuICAgICAgICByZXR1cm4gYCR7by5pZH06JHtvLmNvbG9yfToke28ua2luZH06JHtpdD8uc3RhZ2UgPz8gJyd9OiR7aXQ/LnNvcnRlZCA/IDEgOiAwfToke2l0Py5icnVzaGVkID8gMSA6IDB9OiR7ZXhwfToke28ubGVhdmluZyA/IDEgOiAwfWA7XG4gICAgICB9KVxuICAgICAgLmpvaW4oJ3wnKTtcbiAgICBpZiAoc2lnICE9PSB0aGlzLmxhc3RPcmRlcnNTaWcpIHtcbiAgICAgIHRoaXMubGFzdE9yZGVyc1NpZyA9IHNpZztcbiAgICAgIHRoaXMucmVuZGVyT3JkZXJRdWV1ZShvcmRlcnMsIGl0ZW1zKTtcbiAgICB9XG4gIH1cblxuICB1cGRhdGVXb3JsZE1hcmtlcnMoXG4gICAgd29ybGQ6IERpb3JhbWFXb3JsZCxcbiAgICBsYXlvdXQ6IFdvcmxkUG9zaXRpb25zLFxuICAgIG1hY2hpbmVzOiBNYWNoaW5lU3RhdGVbXSxcbiAgICBpdGVtczogTGF1bmRyeUl0ZW1bXSxcbiAgICBzcGlsbHM6IFNwaWxsU3RhdGVbXSxcbiAgICBsaW50U3ByaXRlczogTGludFNwcml0ZVN0YXRlW10sXG4gICAgY3R4OiBXb3JsZE1hcmtlckNvbnRleHQsXG4gICk6IHZvaWQge1xuICAgIGlmICghY3R4LmFjdGl2ZSkge1xuICAgICAgdGhpcy5tYXJrZXJzRWwuaW5uZXJIVE1MID0gJyc7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHRhZ3M6IHN0cmluZ1tdID0gW107XG5cbiAgICBmb3IgKGNvbnN0IG0gb2YgbWFjaGluZXMpIHtcbiAgICAgIGNvbnN0IHAgPSB3b3JsZC5wcm9qZWN0VG9TY3JlZW4obS54LCAyLjA1LCBtLnopO1xuICAgICAgaWYgKCFwLnZpc2libGUpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgaW5SZWFjaCA9IGN0eC5uZWFyZXN0TWFjaGluZUlkID09PSBtLmlkO1xuICAgICAgY29uc3QgdHV0TmVlZGVkID0gY3R4LnR1dG9yaWFsTWFjaGluZUlkID09PSBtLmlkO1xuICAgICAgbGV0IGNscyA9ICd3b3JsZC10YWcnO1xuICAgICAgbGV0IGJvZHkgPSAnJztcbiAgICAgIGlmIChtLm1pc21hdGNoR3JhY2UgPiAwKSB7XG4gICAgICAgIGNscyArPSAnIGFsZXJ0JztcbiAgICAgICAgYm9keSA9IGAke1NWR19JQ09OUy5kZWxpY2F0ZX08c3Bhbj4ke3QoJ3RhZ1N3aXRjaENvbGQnKX08L3NwYW4+YDtcbiAgICAgIH0gZWxzZSBpZiAobS5kb25lKSB7XG4gICAgICAgIGNscyArPSAnIGRvbmUnO1xuICAgICAgICBib2R5ID1cbiAgICAgICAgICBtLmtpbmQgPT09ICd3YXNoZXInXG4gICAgICAgICAgICA/IGAke1NWR19JQ09OUy5kcm9wfTxzcGFuPiR7dCgndGFnVGFrZU91dCcpfTwvc3Bhbj5gXG4gICAgICAgICAgICA6IGAke1NWR19JQ09OUy5zdW59PHNwYW4+JHt0KCd0YWdUYWtlT3V0Jyl9PC9zcGFuPmA7XG4gICAgICB9IGVsc2UgaWYgKG0ucnVubmluZykge1xuICAgICAgICBjb25zdCBwY3QgPSBNYXRoLm1pbigxMDAsIE1hdGgucm91bmQoKG0ucHJvZ3Jlc3MgLyBtLmR1cmF0aW9uKSAqIDEwMCkpO1xuICAgICAgICBjb25zdCBpY29uID1cbiAgICAgICAgICBtLmtpbmQgPT09ICd3YXNoZXInID8gKG0ubW9kZSA9PT0gJ2RlbGljYXRlJyA/IFNWR19JQ09OUy5kZWxpY2F0ZSA6IFNWR19JQ09OUy5zb2FwKSA6IFNWR19JQ09OUy5kcnllcjtcbiAgICAgICAgYm9keSA9IGAke2ljb259PHNwYW4gY2xhc3M9XCJtaW5pLWJhclwiPjxzcGFuIGNsYXNzPVwibWluaS1iYXItZmlsbFwiIHN0eWxlPVwid2lkdGg6JHtwY3R9JVwiPjwvc3Bhbj48L3NwYW4+YDtcbiAgICAgIH0gZWxzZSBpZiAoaW5SZWFjaCB8fCB0dXROZWVkZWQpIHtcbiAgICAgICAgYm9keSA9XG4gICAgICAgICAgbS5raW5kID09PSAnd2FzaGVyJ1xuICAgICAgICAgICAgPyBgJHttLm1vZGUgPT09ICdkZWxpY2F0ZScgPyBTVkdfSUNPTlMuZGVsaWNhdGUgOiBTVkdfSUNPTlMud2FzaGVyfTxzcGFuPiR7bS5tb2RlID09PSAnZGVsaWNhdGUnID8gdCgnc3RhdGlvbl93YXNoZXJfZGVsaWNhdGUnKSA6IHQoJ3N0YXRpb25fd2FzaGVyJyl9PC9zcGFuPmBcbiAgICAgICAgICAgIDogYCR7U1ZHX0lDT05TLmRyeWVyfTxzcGFuPiR7dCgnc3RhdGlvbl9kcnllcicpfTwvc3Bhbj5gO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICB0YWdzLnB1c2goYDxkaXYgY2xhc3M9XCIke2Nsc31cIiBzdHlsZT1cImxlZnQ6JHtwLngudG9GaXhlZCgwKX1weDt0b3A6JHtwLnkudG9GaXhlZCgwKX1weFwiPiR7Ym9keX08L2Rpdj5gKTtcbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IGl0IG9mIGl0ZW1zKSB7XG4gICAgICBpZiAoaXQuaG9sZGVyID09PSAnd2FzaGVyJyB8fCBpdC5ob2xkZXIgPT09ICdkcnllcicpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgcCA9IHdvcmxkLnByb2plY3RUb1NjcmVlbihpdC54LCBpdC55ICsgMC44OCwgaXQueik7XG4gICAgICBpZiAoIXAudmlzaWJsZSkgY29udGludWU7XG4gICAgICBsZXQgYmFkZ2UgPSAnJztcbiAgICAgIGlmIChpdC5zdGFnZSA9PT0gJ3J1bmF3YXknKSB7XG4gICAgICAgIGJhZGdlID0gYCR7U1ZHX0lDT05TLnNvY2t9PHNwYW4+JHt0KCd0YWdDYXRjaCcpfTwvc3Bhbj5gO1xuICAgICAgfSBlbHNlIGlmIChpdC5zdGFnZSA9PT0gJ2RpcnR5Jykge1xuICAgICAgICBpZiAoaXQubmVlZHNTb3J0ICYmICFpdC5zb3J0ZWQpIGJhZGdlID0gYCR7U1ZHX0lDT05TLnNvcnRfYmFza2V0fTxzcGFuPiR7dCgndGFnU29ydCcpfTwvc3Bhbj5gO1xuICAgICAgICBlbHNlIGlmIChpdC5uZWVkc0JydXNoICYmICFpdC5icnVzaGVkKSBiYWRnZSA9IGAke1NWR19JQ09OUy5icnVzaH08c3Bhbj4ke3QoJ3RhZ0JydXNoJyl9PC9zcGFuPmA7XG4gICAgICAgIGVsc2UgYmFkZ2UgPSBpdC5yZXF1aXJlZE1vZGUgPT09ICdkZWxpY2F0ZScgPyBTVkdfSUNPTlMuZGVsaWNhdGUgOiBTVkdfSUNPTlMuc29hcDtcbiAgICAgIH0gZWxzZSBpZiAoaXQuc3RhZ2UgPT09ICd3ZXQnKSB7XG4gICAgICAgIGJhZGdlID0gU1ZHX0lDT05TLmRyb3A7XG4gICAgICB9IGVsc2UgaWYgKGl0LnN0YWdlID09PSAnZHJ5Jykge1xuICAgICAgICBiYWRnZSA9IFNWR19JQ09OUy5zdGl0Y2g7XG4gICAgICB9IGVsc2UgaWYgKGl0LnN0YWdlID09PSAnZm9sZGVkJykge1xuICAgICAgICBiYWRnZSA9IFNWR19JQ09OUy5yaWJib247XG4gICAgICB9XG4gICAgICBjb25zdCBjbHMgPSBpdC5zdGFnZSA9PT0gJ3J1bmF3YXknID8gJ3dvcmxkLXRhZyBhbGVydCcgOiAnd29ybGQtdGFnJztcbiAgICAgIHRhZ3MucHVzaChcbiAgICAgICAgYDxkaXYgY2xhc3M9XCIke2Nsc31cIiBzdHlsZT1cImxlZnQ6JHtwLngudG9GaXhlZCgwKX1weDt0b3A6JHtwLnkudG9GaXhlZCgwKX1weFwiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY29sb3ItZG90ICR7aXQuY29sb3J9XCIgc3R5bGU9XCJ3aWR0aDoxMXB4O2hlaWdodDoxMXB4O1wiPjwvc3Bhbj5cbiAgICAgICAgICAke2JhZGdlfVxuICAgICAgICA8L2Rpdj5gLFxuICAgICAgKTtcbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IGwgb2YgbGludFNwcml0ZXMpIHtcbiAgICAgIGNvbnN0IHAgPSB3b3JsZC5wcm9qZWN0VG9TY3JlZW4obC54LCAxLjI1LCBsLnopO1xuICAgICAgaWYgKCFwLnZpc2libGUpIGNvbnRpbnVlO1xuICAgICAgdGFncy5wdXNoKFxuICAgICAgICBgPGRpdiBjbGFzcz1cIndvcmxkLXRhZyBhbGVydFwiIHN0eWxlPVwibGVmdDoke3AueC50b0ZpeGVkKDApfXB4O3RvcDoke3AueS50b0ZpeGVkKDApfXB4XCI+JHtTVkdfSUNPTlMubGludF9zcHJpdGV9PHNwYW4+JHt0KCd0YWdTd2VlcCcpfTwvc3Bhbj48L2Rpdj5gLFxuICAgICAgKTtcbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IHMgb2Ygc3BpbGxzKSB7XG4gICAgICBpZiAoY3R4Lm5lYXJlc3RTcGlsbElkICE9PSBzLmlkKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHAgPSB3b3JsZC5wcm9qZWN0VG9TY3JlZW4ocy54LCAwLjU1LCBzLnopO1xuICAgICAgaWYgKCFwLnZpc2libGUpIGNvbnRpbnVlO1xuICAgICAgdGFncy5wdXNoKFxuICAgICAgICBgPGRpdiBjbGFzcz1cIndvcmxkLXRhZyBhbGVydFwiIHN0eWxlPVwibGVmdDoke3AueC50b0ZpeGVkKDApfXB4O3RvcDoke3AueS50b0ZpeGVkKDApfXB4XCI+JHtTVkdfSUNPTlMuc3BpbGx9PHNwYW4+JHt0KCd0YWdTd2VlcCcpfTwvc3Bhbj48L2Rpdj5gLFxuICAgICAgKTtcbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IHIgb2YgbGF5b3V0LnJhY2tzKSB7XG4gICAgICBjb25zdCBzaG93UmFja0xhYmVsID0gY3R4Lm5lYXJlc3RSYWNrQ29sb3IgPT09IHIuY29sb3IgfHwgY3R4LnR1dG9yaWFsUmFja0NvbG9yID09PSByLmNvbG9yO1xuICAgICAgaWYgKCFzaG93UmFja0xhYmVsKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHAgPSB3b3JsZC5wcm9qZWN0VG9TY3JlZW4oci54LCAxLjg1LCByLnopO1xuICAgICAgaWYgKCFwLnZpc2libGUpIGNvbnRpbnVlO1xuICAgICAgdGFncy5wdXNoKFxuICAgICAgICBgPGRpdiBjbGFzcz1cIndvcmxkLXRhZ1wiIHN0eWxlPVwibGVmdDoke3AueC50b0ZpeGVkKDApfXB4O3RvcDoke3AueS50b0ZpeGVkKDApfXB4XCI+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJjb2xvci1kb3QgJHtyLmNvbG9yfVwiIHN0eWxlPVwid2lkdGg6MTFweDtoZWlnaHQ6MTFweDtcIj48L3NwYW4+XG4gICAgICAgICAgPHNwYW4+JHtnZXRDb2xvck5hbWUoci5jb2xvcil9PC9zcGFuPlxuICAgICAgICA8L2Rpdj5gLFxuICAgICAgKTtcbiAgICB9XG5cbiAgICBpZiAoY3R4Lm5lYXJUYWJsZSB8fCBjdHgudHV0b3JpYWxOZWVkVGFibGUpIHtcbiAgICAgIGNvbnN0IHRwID0gd29ybGQucHJvamVjdFRvU2NyZWVuKGxheW91dC50YWJsZS54LCAxLjU1LCBsYXlvdXQudGFibGUueik7XG4gICAgICBpZiAodHAudmlzaWJsZSkge1xuICAgICAgICB0YWdzLnB1c2goXG4gICAgICAgICAgYDxkaXYgY2xhc3M9XCJ3b3JsZC10YWdcIiBzdHlsZT1cImxlZnQ6JHt0cC54LnRvRml4ZWQoMCl9cHg7dG9wOiR7dHAueS50b0ZpeGVkKDApfXB4XCI+JHtTVkdfSUNPTlMuc3RpdGNofTxzcGFuPiR7dCgnc3RhdGlvbl90YWJsZScpfTwvc3Bhbj48L2Rpdj5gLFxuICAgICAgICApO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChsYXlvdXQuc29ydEJhc2tldCAmJiBjdHgubmVhclNvcnRCYXNrZXQpIHtcbiAgICAgIGNvbnN0IHNwID0gd29ybGQucHJvamVjdFRvU2NyZWVuKGxheW91dC5zb3J0QmFza2V0LngsIDEuNDUsIGxheW91dC5zb3J0QmFza2V0LnopO1xuICAgICAgaWYgKHNwLnZpc2libGUpIHtcbiAgICAgICAgdGFncy5wdXNoKFxuICAgICAgICAgIGA8ZGl2IGNsYXNzPVwid29ybGQtdGFnXCIgc3R5bGU9XCJsZWZ0OiR7c3AueC50b0ZpeGVkKDApfXB4O3RvcDoke3NwLnkudG9GaXhlZCgwKX1weFwiPiR7U1ZHX0lDT05TLnNvcnRfYmFza2V0fTxzcGFuPiR7dCgnc3RhdGlvbl9zb3J0Jyl9PC9zcGFuPjwvZGl2PmAsXG4gICAgICAgICk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKGxheW91dC5icnVzaFN0YXRpb24gJiYgY3R4Lm5lYXJCcnVzaFN0YXRpb24pIHtcbiAgICAgIGNvbnN0IGJwID0gd29ybGQucHJvamVjdFRvU2NyZWVuKGxheW91dC5icnVzaFN0YXRpb24ueCwgMS40NSwgbGF5b3V0LmJydXNoU3RhdGlvbi56KTtcbiAgICAgIGlmIChicC52aXNpYmxlKSB7XG4gICAgICAgIHRhZ3MucHVzaChcbiAgICAgICAgICBgPGRpdiBjbGFzcz1cIndvcmxkLXRhZ1wiIHN0eWxlPVwibGVmdDoke2JwLngudG9GaXhlZCgwKX1weDt0b3A6JHticC55LnRvRml4ZWQoMCl9cHhcIj4ke1NWR19JQ09OUy5icnVzaH08c3Bhbj4ke3QoJ3N0YXRpb25fYnJ1c2gnKX08L3NwYW4+PC9kaXY+YCxcbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLm1hcmtlcnNFbC5pbm5lckhUTUwgPSB0YWdzLmpvaW4oJycpO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQVVBLEtBQUMsV0FBVztBQUVWO0FBU0EsVUFBSUEsZ0JBQWUsV0FBVztBQUM1QixhQUFLLEtBQUs7QUFBQSxNQUNaO0FBQ0EsTUFBQUEsY0FBYSxZQUFZO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxRQUt2QixNQUFNLFdBQVc7QUFDZixjQUFJLE9BQU8sUUFBUUM7QUFHbkIsZUFBSyxXQUFXO0FBR2hCLGVBQUssa0JBQWtCLENBQUM7QUFDeEIsZUFBSyxnQkFBZ0I7QUFHckIsZUFBSyxVQUFVLENBQUM7QUFDaEIsZUFBSyxTQUFTLENBQUM7QUFDZixlQUFLLFNBQVM7QUFDZCxlQUFLLFVBQVU7QUFDZixlQUFLLGdCQUFnQjtBQUNyQixlQUFLLGFBQWMsT0FBTyxXQUFXLGVBQWUsT0FBTyxZQUFhLE9BQU8sWUFBWTtBQUczRixlQUFLLGFBQWE7QUFDbEIsZUFBSyxVQUFVO0FBQ2YsZUFBSyxnQkFBZ0I7QUFDckIsZUFBSyxjQUFjO0FBQ25CLGVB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QUEsSUFDVCxXQUFXO0FBQUEsSUFDWCxXQUFXO0FBQUEsSUFDWCxTQUFTO0FBQUEsSUFDVCxXQUFXO0FBQUEsSUFDWCxPQUFPO0FBQUEsSUFDUCxVQUFVO0FBQUEsSUFDVixhQUFhO0FBQUEsSUFDYixlQUFlO0FBQUEsSUFDZixXQUFXO0FBQUEsSUFDWCxXQUFXO0FBQUEsSUFDWCxVQUFVO0FBQUEsSUFDVixXQUFXO0FBQUEsSUFFWCxVQUFVO0FBQUEsSUFDVixVQUFVO0FBQUEsSUFDVixTQUFTO0FBQUEsSUFDVCxhQUFhO0FBQUEsSUFDYixXQUFXO0FBQUEsSUFDWCxVQUFVO0FBQUEsSUFFVixVQUFVO0FBQUEsSUFDVixXQUFXO0FBQUEsSUFDWCxVQUFVO0FBQUEsSUFDVixXQUFXO0FBQUEsSUFFWCxXQUFXO0FBQUEsSUFDWCxZQUFZO0FBQUEsSUFDWixTQUFTO0FBQUEsSUFDVCxVQUFVO0FBQUEsSUFDVixZQUFZO0FBQUEsSUFDWixXQUFXO0FBQUEsSUFDWCxZQUFZO0FBQUEsSUFDWixjQUFjO0FBQUEsSUFFZCxVQUFVO0FBQUEsSUFDVixVQUFVO0FBQUEsSUFDVixXQUFXO0FBQUEsSUFDWCxZQUFZO0FBQUEsSUFDWixXQUFXO0FBQUEsSUFDWCxTQUFTO0FBQUEsSUFDVCxrQkFBa0I7QUFBQSxJQUNsQixXQUFXO0FBQUEsSUFDWCxhQUFhO0FBQUEsSUFDYixhQUFhO0FBQUEsSUFDYixXQUFXO0FBQUEsSUFDWCxPQUFPO0FBQUEsSUFDUCxPQUFPO0FBQUEsSUFDUCxPQUFPO0FBQUEsSUFDUCxPQUFPO0FBQUEsSUFFUCxlQUFlO0FBQUEsSUFDZixhQUFhO0FBQUEsSUFDYixnQkFBZ0I7QUFBQSxJQUNoQixvQkFBb0I7QUFBQSxJQUNwQixlQUFlO0FBQUEsSUFDZixrQkFBa0I7QUFBQSxJQUNsQix3QkFBd0I7QUFBQSxJQUN4QixlQUFlO0FBQUEsSUFFZixRQUFRO0FBQUEsSUFDUixjQUFjO0FBQUEsSUFDZCxVQUFVO0FBQUEsSUFDVixTQUFTO0FBQUEsSUFFVCxvQkFBb0I7QUFBQSxJQUNwQixvQkFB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QUcsVUFBVSxJQUFJLFFBQVE7QUFDbEUsZUFBUyxlQUFlLGdCQUFnQixHQUFHLFVBQVUsT0FBTyxNQUFNO0FBQ2xFLGVBQVMsZUFBZSxTQUFTLEdBQUcsVUFBVSxPQUFPLFFBQVE7QUFDN0QsV0FBSyxXQUFXLEdBQUcsSUFBSSxpQkFBaUIsS0FBSyxJQUFJO0FBQ2pELDZCQUF1QixJQUFJO0FBQUEsSUFDN0I7QUFBQSxJQUNBLGVBQWU7QUFDYixXQUFLLGFBQWE7QUFBQSxJQUNwQjtBQUFBLElBQ0EsUUFBUSxNQUFZO0FBQ2xCLGNBQVEsSUFBSTtBQUFBLElBQ2Q7QUFBQSxJQUNBLFVBQVU7QUFDUixhQUFPLFFBQVE7QUFBQSxJQUNqQjtBQUFBLEVBQ0Y7QUFFQSxRQUFNLFdBQVcsTUFBTSxNQUFNLE9BQU87QUFDcEMsU0FBTyxpQkFBaUIsVUFBVSxRQUFRO0FBQzFDLFFBQU0sT0FBTztBQUViLFFBQU0sUUFBUSxJQUFVLGFBQU07QUFDOUIsUUFBTSxPQUFPLENBQUMsUUFBZ0I7QUFDNUIsVUFBTSxPQUFPLEdBQUc7QUFDaEIsVUFBTSxLQUFLLE1BQU0sU0FBUztBQUMxQixTQUFLLEtBQUssRUFBRTtBQUNaLFFBQUk7QUFBQSxNQUNGO0FBQUEsTUFDQSxLQUFLO0FBQUEsTUFDTCxLQUFLO0FBQUEsTUFDTCxLQUFLO0FBQUEsTUFDTCxLQUFLO0FBQUEsTUFDTCxLQUFLO0FBQUEsTUFDTCxLQUFLLGlCQUFpQjtBQUFBLElBQ3hCO0FBQ0EsVUFBTSxPQUFPO0FBQ2IsMEJBQXNCLElBQUk7QUFBQSxFQUM1QjtBQUNBLHdCQUFzQixJQUFJO0FBQzVCO0FBRUEsS0FBSyxLQUFLOyIsCiAgIm5hbWVzIjogWyJIb3dsZXJHbG9iYWwiLCAiSG93bGVyIiwgImUiLCAiaSIsICJIb3dsIiwgIlNvdW5kIiwgIlRIUkVFIiwgInNwIiwgInRhYmxlUGljayIsICJsb29zZSJdCn0K
