// All coordinates are metres. The outer edge of each 50 mm stripe fixes
// the court dimensions. The whole non-volley stripe belongs to the kitchen.
export const court = Object.freeze({
  half: 3.05,
  line: 6.7,
  kitchen: 2.13,
  post: 3.34,
  postHalf: 0.061,
  postHeight: 1.014,
  baseHalf: 0.119,
  baseDepth: 0.25,
  baseHeight: 0.14,
  radius: 0.072,
  stripe: 0.05,
});
const zero = (n) => (Math.abs(n) < 1e-7 ? 0 : n);

// Signed margin to the controlling edge of the legal landing area. At
// corners report the most violated edge. A painted centre line is shared.
export function landingCall(b, side, serve, serverX, delay = 0) {
  const x = b.x,
    z = b.z,
    depth = side * z;
  const right = x >= 0 ? 1 : -1;
  let margin = zero(court.half - Math.abs(x)),
    edge = "side",
    coord = right * court.half;
  const end = zero(court.line - depth);
  if (end < margin) {
    margin = end;
    edge = "end";
    coord = side * court.line;
  }
  if (serve) {
    const across = zero(court.stripe / 2 - x * Math.sign(serverX));
    if (across < margin) {
      margin = across;
      edge = "centre";
      coord = (Math.sign(serverX) * court.stripe) / 2;
    }
  }
  const front = zero(depth - (serve ? court.kitchen : 0));
  if (front <= margin) {
    margin = front;
    edge = serve ? "kitchen" : "net";
    coord = serve ? side * court.kitchen : 0;
  }
  const exclusive = edge === "kitchen" || edge === "net";
  const valid = margin > 0 || (!exclusive && margin === 0);
  const painted =
    edge !== "net" &&
    (exclusive
      ? margin <= 0 && margin >= -court.stripe - 1e-7
      : margin >= 0 && margin <= court.stripe + 1e-7);
  return {
    x,
    z,
    side,
    serve: !!serve,
    serverX,
    edge,
    margin,
    coord,
    painted,
    valid,
    delay,
  };
}
export function lineWords(call) {
  const { edge, margin, valid, painted, serve } = call;
  const name = {
    side: call.x > 0 ? "右邊線" : "左邊線",
    end: "底線",
    centre: "中線",
    kitchen: "非截擊區線",
    net: "球網",
  }[edge];
  const verdict = valid
    ? painted
      ? "壓線 · 界內"
      : "界內"
    : edge === "kitchen"
      ? "發球入禁區"
      : edge === "centre"
        ? "發球唔對角"
        : edge === "net"
          ? "未過網"
          : "出界";
  const mm = Math.round(Math.abs(margin) * 1e7) / 1e4;
  const distance =
    mm === 0
      ? "正在線邊"
      : (valid ? "界內 " : "越界 ") +
        (mm < 10
          ? (mm < 0.1 ? "< 0.1" : mm.toFixed(1)) + " mm"
          : (mm / 10).toFixed(1) + " cm");
  const reason =
    edge === "kitchen"
      ? "發球要越過整條非截擊區線。"
      : edge === "centre"
        ? "發球要落對角，中線計界內。"
        : edge === "net"
          ? "回球要落喺球網另一邊。"
          : serve
            ? "發球壓邊線或底線計界內。"
            : "邊線同底線都計界內。";
  return { name, verdict, distance, reason };
}
