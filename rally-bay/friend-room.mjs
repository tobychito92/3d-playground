// A two-seat, invite-only Realtime room. The relay only sees a topic derived
// from the invite and sealed packets. No names, game saves or database writes.
// Reuses the public browser endpoint used by Playground's other friend games.
const endpoint =
  "wss://lnggjsuvvsrfmyysysrk.supabase.co/realtime/v1/websocket?apikey=sb_publishable_WFJ7l2kHPGd9KfPIssXc9A_JN3JbFTg&vsn=1.0.0";
const alphabet = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
const id = () =>
  Array.from(
    crypto.getRandomValues(new Uint8Array(20)),
    (b) => alphabet[b & 31],
  ).join("");
export const inviteCode = id;
export function parseInvite(input) {
  if (typeof input !== "string" || input.length > 1024) return null;
  const code = input
    .trim()
    .split("#rally=")
    .pop()
    .replace(/[-\s]/g, "")
    .toUpperCase()
    .replace(/[OI]/g, (c) => (c === "O" ? "0" : "1"));
  return code.length === 20 &&
    Array.from(code).every((c) => alphabet.includes(c))
    ? code
    : null;
}
export const pretty = (code) => code.match(/.{4}/g).join("-");
const encoder = new TextEncoder(),
  decoder = new TextDecoder("utf-8", { fatal: true });
const b64 = (bytes) => btoa(String.fromCharCode(...bytes));
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
export async function roomSeal(code) {
  if (!code || parseInvite(code) !== code) throw Error("Invalid invite");
  const derive = (label) =>
    crypto.subtle.digest(
      "SHA-256",
      encoder.encode("rally-bay-v5/" + label + "/" + code),
    );
  const [topicBytes, secret] = await Promise.all([
    derive("group"),
    derive("key"),
  ]);
  const topic =
    "realtime:rally5-" +
    Array.from(new Uint8Array(topicBytes), (b) =>
      b.toString(16).padStart(2, "0"),
    ).join("");
  const key = await crypto.subtle.importKey("raw", secret, "AES-GCM", false, [
    "encrypt",
    "decrypt",
  ]);
  const params = { name: "AES-GCM", additionalData: encoder.encode(topic) };
  return {
    topic,
    async seal(obj) {
      const iv = crypto.getRandomValues(new Uint8Array(12)),
        bytes = encoder.encode(JSON.stringify(obj));
      if (bytes.length > 2304) throw RangeError("Packet too long");
      const body = await crypto.subtle.encrypt({ ...params, iv }, key, bytes);
      return b64(iv) + b64(new Uint8Array(body));
    },
    async open(s) {
      if (typeof s !== "string" || s.length < 40 || s.length > 3200)
        return null;
      try {
        const bytes = await crypto.subtle.decrypt(
          { ...params, iv: unb64(s.slice(0, 16)) },
          key,
          unb64(s.slice(16)),
        );
        return JSON.parse(decoder.decode(bytes));
      } catch {
        return null;
      }
    },
  };
}
const validID = (v) =>
  typeof v === "string" && v.length === 20 && parseInvite(v) === v;
export function nickname(value) {
  return typeof value === "string"
    ? Array.from(
        value
          .normalize("NFC")
          .replace(/[^\p{L}\p{M}\p{N} _-]/gu, "")
          .trim(),
      )
        .slice(0, 10)
        .join("")
    : "";
}
const ACCEPTED = new Set([
  "hello",
  "seat",
  "full",
  "bye",
  "play",
  "pulse",
  "pong",
  "pose",
  "ack",
]);
// Reliable ordered messages carry only strokes, point rulings and room
// decisions. Motion samples can be lost. RTT never delays local controls.
export class FriendRoom {
  constructor(code, host, name, cb) {
    this.host = host;
    this.code = code;
    this.id = id();
    this.name = nickname(name) || (host ? "海風" : "浪花");
    this.cb = cb;
    this.joined = false;
    this.other = null;
    this.otherName = "";
    this.serial = 0;
    this.received = 0;
    this.pending = new Map();
    this.state = "connecting";
    this.started = Date.now();
    this.inQueue = this.outQueue = Promise.resolve();
    this.receiving = this.sending = 0;
    this.peerSeen = 0;
    this.lastPulse = 0;
    this.lastAttempt = 0;
    this.seq = 0;
    this.seenSeq = 0;
    this.paused = false;
    this.otherPaused = false;
    this.rtt = 0;
  }
  async open() {
    try {
      this.box = await roomSeal(this.code);
      if (this.closed) return;
      this.timer = setInterval(() => this.poll(), 240);
      this.connect();
    } catch {
      this.end("unsupported");
    }
  }
  get paired() {
    return this.state === "paired";
  }
  get ready() {
    return this.paired && !this.paused && !this.otherPaused;
  }
  change() {
    const next =
      this.failure ||
      (!this.joined
        ? this.other
          ? "reconnecting"
          : "connecting"
        : !this.other
          ? this.host
            ? "waiting"
            : "searching"
          : Date.now() - this.peerSeen > 4100
            ? "reconnecting"
            : "paired");
    const tag = [next, this.otherPaused, this.paused].join(".");
    this.state = next;
    if (this.tag !== tag) {
      this.tag = tag;
      this.cb.change(this);
    }
  }
  connect() {
    if (this.closed || this.ws) return;
    this.lastAttempt = Date.now();
    let ws;
    try {
      ws = new WebSocket(endpoint);
    } catch {
      return;
    }
    this.ws = ws;
    ws.onopen = () => {
      if (this.ws !== ws) return;
      this.joinRef = this.post(this.box.topic, "phx_join", {
        config: {
          broadcast: { self: false, ack: false },
          presence: { enabled: false },
          postgres_changes: [],
          private: false,
        },
      });
    };
    ws.onerror = () => ws.close();
    ws.onclose = () => {
      if (this.ws !== ws) return;
      this.ws = null;
      this.joined = false;
      this.change();
    };
    ws.onmessage = ({ data }) => {
      if (this.ws !== ws || typeof data !== "string" || data.length > 4600)
        return;
      let m;
      try {
        m = JSON.parse(data);
      } catch {
        return;
      }
      if (m?.topic !== this.box.topic) return;
      if (m.event === "phx_reply" && m.ref === this.joinRef) {
        if (m.payload?.status !== "ok") return this.end("service");
        this.joined = this.everJoined = true;
        this.lastHeartbeat = Date.now();
        this.lastPulse = 0;
        this.change();
        this.poll();
      } else if (m.event === "phx_error" || m.event === "phx_close") ws.close();
      else if (
        m.event === "broadcast" &&
        m.payload?.event === "rally" &&
        this.receiving < 20
      ) {
        this.receiving++;
        this.inQueue = this.inQueue
          .then(async () => {
            const p = await this.box.open(m.payload.payload);
            if (p && this.ws === ws && !this.closed) this.receive(p);
          })
          .catch(() => this.end("invalid"))
          .finally(() => this.receiving--);
      }
    };
  }
  post(topic, event, payload) {
    if (this.ws?.readyState !== 1 || this.ws.bufferedAmount > 32000)
      return null;
    const ref = String(++this.serial);
    try {
      this.ws.send(JSON.stringify({ topic, event, payload, ref }));
      return ref;
    } catch {
      return null;
    }
  }
  send(kind, data = null, to = this.other, n = 0) {
    if (!this.joined || this.closed || this.sending >= 18)
      return Promise.resolve(false);
    const ws = this.ws;
    this.sending++;
    const job = this.outQueue
      .then(async () => {
        if (ws !== this.ws || this.closed) return false;
        const payload = await this.box.seal({
          from: this.id,
          to,
          kind,
          data,
          ack: this.received,
          n,
          seq: ++this.seq,
          paused: this.paused,
        });
        if (ws !== this.ws || this.closed) return false;
        return !!this.post(this.box.topic, "broadcast", {
          event: "rally",
          type: "broadcast",
          payload,
        });
      })
      .catch(() => false);
    this.outQueue = job.finally(() => this.sending--);
    return job;
  }
  queue(data) {
    if (this.closed || !this.other) return;
    if (this.pending.size >= 16) return this.end("timeout");
    const n = ++this.tx;
    this.pending.set(n, { data, time: Date.now() });
    void this.send("play", data, this.other, n);
  }
  pause(value) {
    if (this.paused === value) return;
    this.paused = value;
    if (this.other) void this.send("pulse", Date.now());
    this.change();
  }
  accept(p) {
    this.other = p.from;
    this.otherName = nickname(p.data) || "好友";
    this.tx = 0;
    this.received = 0;
    this.pending.clear();
    this.peerSeen = Date.now();
    this.seenSeq = p.seq;
    this.otherPaused = p.paused;
  }
  receive(p) {
    if (
      !validID(p.from) ||
      p.from === this.id ||
      !ACCEPTED.has(p.kind) ||
      typeof p.paused !== "boolean" ||
      !Number.isSafeInteger(p.seq) ||
      p.seq < 1
    )
      return;
    if (this.host && p.kind === "hello" && p.to === null) {
      if (this.other && p.from !== this.other) {
        void this.send("full", null, p.from);
        return;
      }
      if (!this.other) this.accept(p);
      void this.send("seat", this.name, p.from);
      this.change();
      return;
    }
    if (p.to !== this.id) return;
    if (!this.host && !this.other) {
      if (p.kind === "full") return this.end("full");
      if (p.kind !== "seat") return;
      this.accept(p);
      void this.send("pulse", Date.now());
      this.change();
      return;
    }
    if (p.from !== this.other || p.seq <= this.seenSeq) return;
    this.seenSeq = p.seq;
    this.peerSeen = Date.now();
    if (p.kind === "bye") return this.end("ended");
    if (Number.isSafeInteger(p.ack) && p.ack >= 0 && p.ack <= this.tx) {
      for (const k of this.pending.keys())
        if (k <= p.ack) this.pending.delete(k);
    }
    this.otherPaused = p.paused;
    this.change();
    if (p.kind === "play") {
      if (p.n === this.received + 1) {
        this.received++;
        this.cb.packet(p.data);
      }
      void this.send("ack");
    } else if (p.kind === "pose") this.cb.pose?.(p.data);
    else if (p.kind === "pulse" && Number.isSafeInteger(p.data))
      void this.send("pong", p.data);
    else if (p.kind === "pong" && Number.isSafeInteger(p.data)) {
      const d = Date.now() - p.data;
      if (d >= 0 && d <= 8000)
        this.rtt = this.rtt ? Math.round(this.rtt * 0.7 + d * 0.3) : d;
    }
  }
  poll() {
    if (this.closed) return;
    const now = Date.now();
    if (!this.everJoined && now - this.started > 14000)
      return this.end("service");
    if (!this.other && now - this.started > (this.host ? 900000 : 24000))
      return this.end(this.host ? "timeout" : "notFound");
    if (this.other && now - this.peerSeen > 45000) return this.end("timeout");
    if (!this.ws && now - this.lastAttempt > 1450) this.connect();
    if (!this.joined && this.ws && now - this.lastAttempt > 10000)
      this.ws.close();
    if (this.joined) {
      if (now - this.lastHeartbeat > 19000) {
        this.post("phoenix", "heartbeat", {});
        this.lastHeartbeat = now;
      }
      if (now - this.lastPulse > 1050) {
        if (this.other) void this.send("pulse", now);
        else if (!this.host) void this.send("hello", this.name, null);
        this.lastPulse = now;
      }
      for (const [n, m] of this.pending)
        if (now - m.time > Math.max(550, this.rtt * 1.5)) {
          void this.send("play", m.data, this.other, n);
          m.time = now;
          break;
        }
    }
    this.change();
  }
  end(reason) {
    if (this.closed) return;
    this.closed = true;
    this.failure = reason;
    clearInterval(this.timer);
    const ws = this.ws;
    this.ws = null;
    this.joined = false;
    if (ws && ws.readyState < 2) ws.close();
    this.change();
  }
  async leave() {
    if (this.closed) return;
    if (this.other) await this.send("bye");
    this.end("left");
  }
}
