import { test } from "node:test";
import assert from "node:assert/strict";
import { Match } from "./match.mjs";
import { seed } from "./benchmark.mjs";
import {
  inviteCode,
  parseInvite,
  nickname,
  pretty,
  roomSeal,
  FriendRoom,
} from "./friend-room.mjs";
import { Duel, validShot, friendBoard } from "./duel.mjs";
test("Invitations accept copied links and formatted codes. Wrong room cannot open a packet", async () => {
  const code = inviteCode(),
    link = "https://example.org/play/#rally=" + pretty(code);
  assert.equal(parseInvite(link), code);
  assert.equal(parseInvite(pretty(code.toLowerCase())), code);
  assert.equal(parseInvite("#rally=hello"), null);
  const a = await roomSeal(code),
    b = await roomSeal(code),
    c = await roomSeal(inviteCode());
  assert.equal(a.topic, b.topic);
  assert.notEqual(a.topic, c.topic);
  const p = await a.seal({ move: "hit" });
  assert.deepEqual(await b.open(p), { move: "hit" });
  assert.equal(await c.open(p), null);
  assert.equal(await c.open("!"), null);
  assert.equal(nickname("<script>1234567890"), "script1234");
});
test("Ordered room commands ignore stale, out-of-order and duplicate packets", () => {
  const delivered = [];
  const room = new FriendRoom(inviteCode(), true, "T", {
    change() {},
    packet: (x) => delivered.push(x),
  });
  const peer = inviteCode();
  room.accept({ from: peer, data: "K", seq: 1, paused: false });
  const send = (n, seq) =>
    room.receive({
      kind: "play",
      n,
      seq,
      from: peer,
      to: room.id,
      data: n,
      paused: false,
    });
  send(2, 2);
  send(1, 3);
  send(1, 4);
  send(2, 5);
  send(3, 5);
  assert.deepEqual(delivered, [1, 2]);
  room.queue(["ready"]);
  assert.equal(room.pending.size, 1);
  room.receive({
    kind: "ack",
    from: peer,
    to: room.id,
    ack: 1,
    seq: 6,
    paused: true,
  });
  assert.equal(room.pending.size, 0);
  assert(room.otherPaused);
});
test("Only valid launches can be applied and profiles are plain text", () => {
  const p = [
    "shot",
    1,
    0,
    1,
    "drive",
    0.72,
    1,
    0.75,
    0.98,
    6.79,
    -1.55,
    -5,
    1.24,
    7.05,
  ];
  assert(validShot(p));
  for (const [k, v] of [
    [3, -1],
    [4, "__proto__"],
    [5, Infinity],
    [6, NaN],
    [7, -20],
    [8, 42],
    [9, 0.2],
    [10, 1.4],
    [11, 99],
    [12, 5],
    [13, -5],
  ]) {
    const copy = p.slice();
    copy[k] = v;
    assert(!validShot(copy));
  }
  const board = friendBoard([
    ["A", "B", 5, 0],
    ["B", "A", 1, 5],
    ["<b>", "A", -1, 1],
  ]);
  assert.deepEqual(
    board.map((x) => [x.name, x.wins]),
    [
      ["A", 2],
      ["B", 0],
    ],
  );
});
function setup(delay = 0, limit = 5) {
  let time = 0;
  const games = [],
    players = [],
    wires = [[], []],
    out = [],
    mistakes = [];
  for (let i = 0; i < 2; i++) {
    const game = new Match(seed(42 + i), (event, m) => {
      if (event === "hit") {
        if (!m.receiving) out.push(m.type);
        else if (!m.serve && m.shots < 2) mistakes.push("early hit");
      }
      players[i].event(event, m);
    });
    game.auto = true;
    games.push(game);
    const room = {
      paired: true,
      ready: true,
      host: i === 0,
      rtt: delay * 2000,
      name: i ? "K" : "T",
      otherName: i ? "T" : "K",
      queue(data) {
        if (data[0] === "shot") assert(validShot(data), JSON.stringify(data));
        wires[1 - i].push({ at: time + delay, data: structuredClone(data) });
      },
      send() {},
    };
    players.push(new Duel(game, room, {}));
  }
  players[0].request(0, 0, limit);
  function step() {
    time += 1 / 160;
    for (let j = 0; j < 2; j++) {
      while (wires[j][0]?.at <= time) players[j].receive(wires[j].shift().data);
      players[j].advance(1 / 160);
    }
  }
  const advance = (n) => {
    for (let k = 0; k < n; k++) step();
  };
  advance(Math.ceil(160 * delay) + 1);
  return { games, players, step, advance, out, mistakes };
}
for (const delay of [0, 0.045, 0.18, 0.45]) {
  test(
    "Mirrored serves, rallies, scores and rematches at " +
      delay * 2000 +
      " ms RTT",
    () => {
      const {
        games: [a, b],
        players,
        step,
        advance,
        out,
        mistakes,
      } = setup(delay);
      assert.deepEqual([a.server, b.server], [0, 1]);
      b.input();
      assert.equal(b.phase, "ready");
      a.input("spin", 0.42, 0.1);
      advance(Math.ceil(160 * delay) + 1);
      assert(b.receiving && b.serve);
      assert.equal(a.target.x, -b.target.x);
      assert.equal(a.target.z, -b.target.z);
      let served = 0;
      for (
        let k = 0;
        k < 60000 && !(a.phase === "done" && b.phase === "done");
        k++
      ) {
        for (const m of [a, b]) {
          if (m.phase === "ready" && !m.server) {
            m.input();
            served++;
          }
          if (
            m.legal &&
            m.quality > 0.73 &&
            !m.pending &&
            m.shots < (m === a ? 4 : 3) &&
            m.round % 2 === 0
          )
            m.input("drive", 0.4, 0);
        }
        step();
      }
      assert(a.over && b.over && a.phase === "done" && b.phase === "done", [
        a.phase,
        b.phase,
        a.shots,
        b.shots,
        a.round,
        b.round,
        JSON.stringify(a.score),
        JSON.stringify(b.score),
      ]);
      assert.equal(a.stats.longest, b.stats.longest);
      assert.equal(a.round, b.round);
      assert.deepEqual(a.score, [...b.score].reverse());
      assert.notEqual(a.won, b.won);
      assert.equal(players[0].results.length, 1);
      assert.equal(players[1].results.length, 1);
      assert.equal(mistakes.length, 0);
      assert(out.length > served + 1);
      players[0].request();
      players[1].request();
      advance(Math.ceil(160 * delay) * 2 + 4);
      assert.equal(players[0].number, 2);
      assert.equal(players[1].number, 2);
      assert.deepEqual(a.score, [0, 0]);
      assert.equal(b.server, 0);
    },
  );
}
test("Shared suspension, fair gear and momentum decision", () => {
  const {
    games: [a, b],
    players,
    advance,
  } = setup();
  a.input();
  advance(2);
  const p = b.ball.clone();
  players.forEach((d) => (d.room.ready = false));
  advance(99);
  assert(b.ball.equals(p));
  players.forEach((d) => (d.room.ready = true));
  a.shots = b.shots = 4;
  a.receiving = false;
  b.receiving = true;
  b.bounced = false;
  b.you.pos.set(0, 0, 2.21);
  b.you.velocity.z = -4;
  b.ball.set(0.28, 1.4, 1.8);
  b.input("drive", 1, 0);
  b.returnShot();
  advance(5);
  assert.deepEqual(a.score, [1, 0]);
  assert.deepEqual(b.score, [0, 1]);
  assert.equal(a.gear + b.gear, 0);
});
