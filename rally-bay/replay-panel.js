import { lineViewer } from "./line-viewer.js";
import { names, colors } from "./physics.mjs";
import { rivals } from "./opponent.mjs";

function elapsed(t) {
  const tenths = Math.floor(t * 10 + 0.00001);
  return (
    Math.floor(tenths / 600) +
    ":" +
    String(Math.floor(tenths / 10) % 60).padStart(2, "0") +
    "." +
    (tenths % 10)
  );
}
function moveMarker(id, p) {
  const node = document.getElementById("flight-" + id);
  node.style.display = p ? "" : "none";
  if (p) {
    node.setAttribute("cx", p.x.toFixed(3));
    node.setAttribute("cy", p.z.toFixed(3));
  }
}

export function replayPanel($, put) {
  const map = $("#flight-map"),
    toggle = $("#flightToggle");
  const lines = lineViewer($, put);
  let active = null,
    segment = null;
  function start(clip) {
    active = clip;
    segment = null;
    lines.start(clip);
    put("#duration", elapsed(clip.duration));
    put("#rate", clip.speed + "×");
    const markers = $("#hitMarkers");
    markers.replaceChildren();
    // Keep the track legible and cheap even for a marathon rally.
    const step = Math.max(1, Math.ceil(clip.marks.length / 88));
    for (let i = 1; i < clip.marks.length; i += step) {
      const mark = clip.marks[i];
      const dot = document.createElement("i");
      if (mark.receiving) dot.classList.add("away");
      dot.style.left = (100 * mark.time) / clip.duration + "%";
      markers.append(dot);
    }
  }
  function route() {
    map.hidden = !map.hidden;
    toggle.setAttribute("aria-pressed", String(!map.hidden));
    segment = null;
  }
  function drawPath(m, mark) {
    if (map.hidden) return;
    if (segment !== mark) {
      segment = mark;
      const path = [];
      const stride = Math.max(1, Math.floor((mark.end - mark.start) / 124));
      const add = (p) => path.push(p.x.toFixed(3) + "," + p.z.toFixed(3));
      for (let i = mark.start; i < mark.end; i += stride)
        add(active.at(i).ball);
      // A hit is both the end of one stroke and the start of the next.
      add(active.at(Math.min(active.n - 1, mark.end + 1)).ball);
      const line = $("#flight-line");
      line.setAttribute("points", path.join(" "));
      line.setAttribute(
        "stroke",
        "#" + colors[m.type].toString(16).padStart(6, "0"),
      );
      moveMarker("bounce", mark.bounce?.point);
      put(
        "#flight-label",
        m.serve ? "發球" : m.perfect ? "PERFECT" : m.lastHand || names[m.type],
      );
    }
    for (const id of ["you", "cpu", "mate", "wing"]) {
      const visible = m.doubles || id === "you" || id === "cpu";
      moveMarker(id, visible ? m[id].pos : null);
    }
    moveMarker("ball", m.ball);
  }
  function show(m, rival) {
    const i = active.markIndex,
      mark = active.marks[i];
    const name =
      m.mode === "local"
        ? m.receiving
          ? "P2"
          : "P1"
        : m.partnerHit
          ? m.receiving
            ? "對方"
            : "隊友"
          : m.receiving
            ? m.drill
              ? "教練"
              : m.mode === "friends"
                ? rival
                : rivals[m.level].name
            : "你";
    const title =
      name +
      " · " +
      (mark.around
        ? "繞柱球"
        : mark.postHit
          ? "撞柱"
          : m.serve
            ? "發球"
            : names[m.type]) +
      "  " +
      m.speed +
      " km/h";
    put("#hitCount", m.shots + " / " + active.marks.at(-1).shots + " 拍");
    put("#shotType", title);
    put(
      "#run",
      active.playing
        ? "暫停"
        : active.elapsed >= active.duration
          ? "再睇"
          : "播放",
    );
    put("#elapsed", elapsed(active.elapsed));
    $("#prevStroke").disabled = active.elapsed < 0.0001;
    $("#nextStroke").disabled = active.elapsed >= active.duration - 0.0001;
    const seek = $("#seek");
    seek.value = (1000 * active.elapsed) / active.duration;
    const value = elapsed(active.elapsed) + "，第 " + m.shots + " 拍，" + title;
    if (value !== seek.getAttribute("aria-valuetext"))
      seek.setAttribute("aria-valuetext", value);
    drawPath(m, mark);
    lines.show();
  }
  return {
    start,
    show,
    route,
    lines,
    clear() {
      lines.clear();
      active = null;
      segment = null;
    },
  };
}
