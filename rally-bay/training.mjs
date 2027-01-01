import { names, court } from "./physics.mjs";

export const lessons = [
  {
    id: "serve",
    name: "蓄力發球",
    key: "Space",
    tip: "按住發球，見到 45% 或以上就放手。唔使推搖桿，球會自動瞄向斜對角。",
  },
  {
    id: "return",
    name: "接發平擊",
    key: "Space",
    tip: "撳開波。等對方嘅發球彈地一次，見到「出拍」先撳平擊。太早按會揮空。",
  },
  {
    id: "direct",
    name: "左右調動",
    key: "Q / E",
    tip: "按住平擊，向靶心一邊推搖桿再放手。鍵盤可以按住 Q 向左，E 向右。",
  },
  {
    id: "drop",
    name: "網前吊球",
    key: "K",
    tip: "喺後場輕撳吊球，令個波落喺對面網前淺色禁區。落點愈近網，對手就要跑得愈前。",
  },
  {
    id: "volley",
    name: "網前截擊",
    key: "Space",
    tip: "站喺禁區線外，等波過網，即刻平擊。呢球係來回球，可以喺彈地前截擊。",
  },
  {
    id: "smash",
    name: "高波扣殺",
    key: "J",
    tip: "教練會打高波。等橙色扣殺提示先出手。低波按扣殺會轉成平擊。",
  },
  {
    id: "spin",
    name: "三種旋轉",
    key: "V + L",
    tip: "每球先用右上角 ↻ 或 V 揀指定旋轉，再用旋轉鍵回擊。側旋向旁彎，上旋向前彈，下旋落地減速。",
  },
  {
    id: "lob",
    name: "越頂高吊",
    key: "I",
    tip: "用高吊越過網前對手，球要落喺後場最後 1.5 米內。按耐啲可以打深啲。",
  },
  {
    id: "atp",
    name: "繞柱救波",
    key: "Space",
    tip: "等斜線小球彈地，跟住個波跑出邊線。見到「繞柱」先撳平擊，放開方向鍵就會沿同一邊打返去。喺網柱外側過網，低過網帶都可以入界。",
  },
];
export function academy(index) {
  const lesson = lessons[index] ?? lessons[0];
  return {
    name: lesson.name,
    index: lessons.indexOf(lesson),
    rounds: Array.from({ length: 5 }, (_, n) => exercise(lesson.id, n)),
  };
}
export function lessonStars(points) {
  return Math.max(0, Math.min(3, points - 2));
}
export function progress(data) {
  return lessons.map((_, i) =>
    Number.isInteger(data?.[i]) && data[i] >= 0 && data[i] <= 5 ? data[i] : 0,
  );
}
// A separate feed definition keeps drills reproducible without overriding
// the stroke solver, net, footwork, kitchen checks or line judging.
export function exercise(id, n) {
  const side = n % 2 ? -1 : 1;
  const ball = {
    id,
    feed: "drive",
    side,
    pace: 0.26 + 0.04 * n,
    x: [0, -0.45, 0.45, -0.2, 0.2][n % 5],
    z: 4.1,
    shot: "drive",
    goal: null,
  };
  switch (id) {
    case "atp":
      return {
        ...ball,
        atp: true,
        net: true,
        feed: "drop",
        x: side * (2.95 - 0.026 * n),
        z: 1.1 + 0.075 * n,
        pace: 0.26 + n * 0.034,
        cue: side > 0 ? "右邊繞柱" : "左邊繞柱",
      };
    case "serve":
      return {
        ...ball,
        serve: true,
        shot: "drive",
        cue: "蓄力 45% 以上",
        goal: [-side * 1.65, 5.53],
        radius: 0.8,
      };
    case "return":
      return {
        ...ball,
        receive: true,
        x: side * (1.21 + 0.14 * n),
        z: 4.8,
        cue: "彈地後平擊",
      };
    case "direct":
      return {
        ...ball,
        feed: "lob",
        cue: side > 0 ? "向左平擊" : "向右平擊",
        goal: [-side * 2.46, 5.27],
        radius: 1.16,
      };
    case "drop":
      return { ...ball, shot: "drop", cue: "吊入網前禁區" };
    case "volley":
      return { ...ball, net: true, pace: 0.18 + 0.065 * n, cue: "落地前平擊" };
    case "smash":
      return {
        ...ball,
        shot: "smash",
        feed: "lob",
        pace: 0.16 + 0.06 * n,
        cue: "高波扣殺",
      };
    case "spin": {
      const shot = ["spin", "top", "slice", "spin", "top"][n % 5];
      return { ...ball, shot, cue: "用" + names[shot] + "回擊" };
    }
    case "lob":
      return { ...ball, shot: "lob", cue: "高吊至底線" };
    default:
      throw Error("Unknown drill");
  }
}
export const spinType = (type) => ["spin", "top", "slice"].includes(type);
export function grade(task, hit, landing, reason) {
  if (!hit)
    return reason === "落網"
      ? "來球落網"
      : task.receive
        ? "等彈地再平擊"
        : "見到出拍先按";
  const { type, power, volley } = hit;
  if (reason) return reason === "落網" ? "落網 · 早少少出拍" : reason;
  if (task.serve) {
    if (power < 0.45) return "撳耐啲 · 蓄力到 45%";
  } else if (type !== task.shot) {
    if (task.id === "smash") return "要趁高波扣殺";
    return spinType(task.shot)
      ? "轉去" + names[task.shot] + "再打"
      : "今球用" + names[task.shot];
  }
  if (task.atp && !hit.around) return "等波飛出邊線再平擊";
  if (task.id === "volley" && !volley) return "早啲出拍 · 唔等落地";
  if (task.id === "return" && volley) return "等彈地再回擊";
  if (task.id === "lob" && landing.z > -(court.line - 1.5))
    return "高吊再深少少";
  if (task.id === "drop" && landing.z < -court.kitchen)
    return "太深 · 輕撳吊球";
  if (task.goal) {
    const [x, z] = task.goal;
    if (Math.hypot(landing.x - x, landing.z + z) > task.radius) {
      if (task.serve) return "放開方向 · 瞄斜角";
      if (Math.abs(landing.x - x) > 0.9)
        return x < 0 ? "向左瞄準再放手" : "向右瞄準再放手";
      return landing.z < -z ? "減少蓄力" : "加多啲力";
    }
  }
  return "";
}
