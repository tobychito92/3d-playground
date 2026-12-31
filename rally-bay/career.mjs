export const venues = [
  "海灣主場",
  "香港維港",
  "京都櫻庭",
  "國際競技場",
  "熱帶度假村",
];
export const tour = [
  ["業餘公開賽", 0, 0, 0],
  ["地區聯賽", 4, 0, 1],
  ["全國錦標賽", 2, 1, 3],
  ["國際邀請賽", 1, 2, 2],
  ["世界冠軍賽", 3, 2, 4],
];
export const gear = [
  ["經典拍", "均衡", 0, 0],
  ["赤焰拍", "力量 +10%", 100, 0xff593c],
  ["冰川拍", "接球範圍 +10 cm", 140, 0x51eaff],
  ["流星拍", "旋轉球速 +15%", 180, 0xffc634],
];
export function restore(data = {}) {
  const integer = (v, max = 10000000) =>
    Number.isInteger(v) && v >= 0 && v <= max ? v : 0;
  const owned = gear.map((_, i) => i === 0 || data?.owned?.[i] === true);
  return {
    rank: integer(data?.rank, 4),
    xp: integer(data?.xp),
    coins: integer(data?.coins),
    titles: integer(data?.titles),
    owned,
    bat: owned[integer(data?.bat, 3)] ? integer(data?.bat, 3) : 0,
    training: integer(data?.training, 5),
  };
}
export function equip(c, i) {
  if (!gear[i]) return false;
  if (!c.owned[i]) {
    if (c.coins < gear[i][2]) return false;
    c.coins -= gear[i][2];
    c.owned[i] = true;
  }
  c.bat = i;
  return true;
}
export function train(c) {
  if (c.training >= 5 || c.coins < 80) return false;
  c.training++;
  c.coins -= 80;
  return true;
}
export function award(c, won) {
  const final = won && c.rank === 4,
    coins = final ? 250 : won ? 100 : 30,
    xp = won ? 120 : 45;
  c.xp += xp;
  c.coins += coins;
  if (won) c.rank = (c.rank + 1) % tour.length;
  if (final) c.titles++;
  return { coins, xp, final };
}
