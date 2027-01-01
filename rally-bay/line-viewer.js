import { court, lineWords } from "./boundaries.mjs";

// Draw both the magnified ruling and the locator from the same physical
// dimensions. Only the centre of the marker represents surface contact.
function diagram(call, small = false) {
  const { half, line, kitchen, stripe } = court;
  const { x, z, edge, coord, serve, serverX, side } = call;
  const vertical = edge === "side" || edge === "centre";
  const endX = vertical ? coord : x,
    endZ = vertical ? z : coord;
  const width = small ? 103 : 320,
    height = small ? 200 : 185;
  const scale = small
    ? Math.min(
        13.4,
        43 / Math.max(half, Math.abs(x)),
        92 / Math.max(line, Math.abs(z)),
      )
    : Math.min(
        Math.abs(call.margin) < 0.016 ? 4400 : 1450,
        236 / (Math.abs(x - endX) + 0.032),
        124 / (Math.abs(z - endZ) + 0.026),
      );
  const offsetX = width / 2 - (small ? 0 : ((x + endX) * scale) / 2);
  const offsetZ = height / 2 - (small ? 0 : ((z + endZ) * scale) / 2);
  const px = (n) => +(n * scale + offsetX).toFixed(3),
    pz = (n) => +(n * scale + offsetZ).toFixed(3);
  function rect(x0, z0, x1, z1, color) {
    return (
      '<rect x="' +
      px(Math.min(x0, x1)) +
      '" y="' +
      pz(Math.min(z0, z1)) +
      '" width="' +
      Math.abs(px(x1) - px(x0)) +
      '" height="' +
      Math.abs(pz(z1) - pz(z0)) +
      '" fill="' +
      color +
      '"/>'
    );
  }
  const stroke = (x0, z0, x1, z1, color, weight = 1, dash = "") =>
    '<path d="M' +
    x0 +
    " " +
    z0 +
    "L" +
    x1 +
    " " +
    z1 +
    '" stroke="' +
    color +
    '" stroke-width="' +
    weight +
    '" stroke-dasharray="' +
    dash +
    '"/>';
  const white = "#f6faff",
    gold = "#e5ff44",
    navy = "#04162e";
  const back = call.valid ? "#0c685f" : "#78452e";
  let art =
    '<svg viewBox="0 0 ' +
    width +
    " " +
    height +
    '" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="' +
    width +
    '" height="' +
    height +
    '" fill="' +
    (small ? "#081d38" : back) +
    '"/>' +
    rect(-half, -line, half, line, "#165992") +
    rect(-half, -kitchen, half, kitchen, "#087d88");
  if (serve)
    art += rect(
      0,
      side * kitchen,
      -Math.sign(serverX) * half,
      side * line,
      "#167cac",
    );
  for (const sign of [-1, 1]) {
    const s = small ? 0.097 : stripe;
    art +=
      rect(sign * half, -line, sign * (half - s), line, white) +
      rect(-half, sign * line, half, sign * (line - s), white) +
      rect(-half, sign * kitchen, half, sign * (kitchen - s), white) +
      rect(-s / 2, sign * kitchen, s / 2, sign * line, white);
  }
  art +=
    stroke(px(-court.post), pz(0), px(court.post), pz(0), navy, small ? 3 : 7) +
    stroke(px(-court.post), pz(0), px(court.post), pz(0), white, small ? 1 : 2);
  if (!small) {
    const ex = px(endX),
      ez = pz(endZ);
    art +=
      stroke(px(x), pz(z), ex, ez, navy, 4) +
      stroke(px(x), pz(z), ex, ez, gold, 2, "4 3");
    const a = vertical ? 0 : 11,
      b = vertical ? 11 : 0;
    art +=
      stroke(ex - a, ez - b, ex + a, ez + b, navy, 5) +
      stroke(ex - a, ez - b, ex + a, ez + b, gold, 2);
    const cm =
      [1, 2, 5, 10, 20, 50, 100, 200].find((n) => n * scale >= 1950) || 200;
    const l = (cm * scale) / 100;
    art +=
      '<g transform="translate(10 9)"><rect width="' +
      (Math.max(l, 40) + 16) +
      '" height="31" rx="6" fill="#071937d5"/><text x="8" y="15" font-size="11" font-weight="bold" font-family="Arial" fill="#fff">' +
      cm +
      ' cm</text><path fill="none" stroke="white" stroke-width="1.4" d="M8 19v5h' +
      l +
      'v-5"/></g>';
  }
  const r = small ? 5 : 9;
  art +=
    '<circle cx="' +
    px(x) +
    '" cy="' +
    pz(z) +
    '" r="' +
    r +
    '" fill="none" stroke="' +
    navy +
    '" stroke-width="4"/><circle cx="' +
    px(x) +
    '" cy="' +
    pz(z) +
    '" r="' +
    r +
    '" fill="none" stroke="' +
    gold +
    '" stroke-width="1.8"/><circle cx="' +
    px(x) +
    '" cy="' +
    pz(z) +
    '" r="' +
    (small ? 2.3 : 3.1) +
    '" fill="' +
    gold +
    '" stroke="' +
    navy +
    '" stroke-width="1.3"/></svg>';
  return art;
}

export function lineViewer($, put) {
  const panel = $("#lineCard"),
    toggle = $("#lineToggle");
  let clip,
    selected = null,
    calls = [];
  const close = () => {
    if (!panel.hidden) {
      panel.hidden = true;
      $("#replay").classList.remove("checking");
      toggle.setAttribute("aria-pressed", "false");
      writeToggle(false);
    }
    selected = null;
  };
  function writeToggle(active) {
    put("#lineToggle", active ? "收起" : "判線");
  }
  function start(record) {
    close();
    clip = record;
    calls = record.marks.filter((m) => m.call);
    toggle.hidden = !calls.length;
  }
  function inspect(mark) {
    if (!mark) return;
    selected = mark;
    clip.seek(mark.bounce.time);
    $("#replay").classList.add("checking");
    panel.hidden = false;
    toggle.setAttribute("aria-pressed", "true");
    writeToggle(true);
    const c = mark.call,
      { name, distance, verdict, reason } = lineWords(c);
    panel.classList.toggle("out", !c.valid);
    put("#callResult", verdict);
    put("#callEdge", name + " · " + distance);
    put("#callHint", reason);
    put("#callNo", "落點 " + (calls.indexOf(mark) + 1) + " / " + calls.length);
    $("#zoomCourt").innerHTML = diagram(c);
    $("#smallCourt").innerHTML = diagram(c, true);
  }
  function toggleCheck() {
    if (selected) {
      close();
      return;
    }
    // A volley or net fault has no ground contact. Select the nearest
    // actual landing and show its stroke number on the transport.
    let chosen = null;
    for (const m of calls) {
      if (m === clip.marks[clip.markIndex]) {
        chosen = m;
        break;
      }
      if (
        !chosen ||
        Math.abs(m.bounce.time - clip.elapsed) <
          Math.abs(chosen.bounce.time - clip.elapsed)
      )
        chosen = m;
    }
    inspect(chosen);
  }
  function move(direction) {
    if (!selected) return false;
    inspect(calls[calls.indexOf(selected) + direction]);
    return true;
  }
  function show() {
    if (!selected) return;
    $("#prevStroke").disabled = selected === calls[0];
    $("#nextStroke").disabled = selected === calls.at(-1);
  }
  function clear() {
    close();
    calls = [];
    clip = null;
  }
  return {
    start,
    close,
    clear,
    toggle: toggleCheck,
    show,
    move,
    get active() {
      return !!selected;
    },
  };
}
