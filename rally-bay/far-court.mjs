import { Vector3 } from "three";
import { PlayerControl, player } from "./player-control.mjs";

function rotate(out, v) {
  out.set(-v.x, v.y, -v.z);
}
function copyPlayer(out, from) {
  rotate(out.pos, from.pos);
  rotate(out.velocity, from.velocity);
  rotate(out.reach, from.reach);
  for (const key of [
    "type",
    "swing",
    "energy",
    "stride",
    "faceX",
    "faceY",
    "pace",
    "volley",
    "celebrate",
  ])
    out[key] = from[key];
}

// A player's coordinate system, not a second game. There is one ball flight,
// one net, one set of fault checks and one point decision per rally.
export class FarCourt extends PlayerControl {
  constructor(world) {
    super();
    this.world = world;
    this.random = world.random;
    this.local = true;
    this.mode = "local";
    this.you = player(1);
    this.cpu = player(-1);
    this.score = [0, 0];
    for (const key of ["ball", "v", "a", "target", "landing", "runTo"])
      this[key] = new Vector3();
    this.stats = { perfects: 0, smashes: 0, volleys: 0, returns: 0, speed: 0 };
    this.emit = (event) => {
      if (event === "miss") world.emit("localMiss", world);
    };
  }
  sync() {
    const w = this.world;
    for (const key of [
      "phase",
      "clock",
      "type",
      "shots",
      "serve",
      "level",
      "limit",
      "bounced",
      "crossed",
      "cord",
      "around",
      "postHit",
      "power",
      "duration",
      "hitTime",
      "speed",
      "over",
      "perfect",
      "lastHand",
      "venue",
      "roomSky",
    ])
      this[key] = w[key];
    this.server = 1 - w.server;
    this.serverX = -w.serverX;
    this.receiving = w.live && !w.receiving;
    this.score[0] = w.score[1];
    this.score[1] = w.score[0];
    this.auto = w.auto;
    for (const key of ["ball", "v", "a", "target", "landing"])
      rotate(this[key], w[key]);
    copyPlayer(this.you, w.cpu);
    copyPlayer(this.cpu, w.you);
  }
  ready() {
    this.pending = null;
    this.manual = 0;
    this.highCue = false;
    this.sync();
  }
  afterHit() {
    this.sync();
    this.pending = null;
    this.highCue = false;
    this.planRun();
  }
  move(dt, dx, dz) {
    const remote = this.world.cpu;
    copyPlayer(this.you, remote);
    this.auto = this.world.auto;
    this.assist(dt, dx, dz);
    rotate(remote.pos, this.you.pos);
    rotate(remote.velocity, this.you.velocity);
    remote.stride = this.you.stride;
  }
  launch(hitter, type, x, z, power, quality, serve = false) {
    const w = this.world;
    if (hitter !== this.you) return;
    if (serve) {
      w.phase = "playing";
      w.label = "";
    }
    w.launch(w.cpu, type, -x, -z, power, quality, serve);
  }
}
