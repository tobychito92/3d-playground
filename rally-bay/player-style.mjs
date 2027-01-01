export const skinTones = [
  ["蜜桃", 0xffc5a0],
  ["杏色", 0xf69d6b],
  ["暖沙", 0xd98550],
  ["古銅", 0xaf593b],
  ["栗色", 0x85472f],
  ["可可", 0x56332d],
];
export const hairColors = [
  ["朱古力", 0x421b32],
  ["墨黑", 0x1d1824],
  ["栗棕", 0x71302a],
  ["金啡", 0xd98033],
  ["銀灰", 0xb8c4d5],
  ["靛藍", 0x332f70],
];
export const haircuts = [
  "球帽馬尾",
  "短髮球帽",
  "高髻太陽帽",
  "鬈髮頭帶",
  "雙辮頭帶",
];
const profiles = [
  { cut: 0, skin: 1, hair: 0, number: 7 },
  { cut: 1, skin: 3, hair: 1, number: 1 },
];
export function restorePlayer(data, seat = 0) {
  const p = { ...profiles[seat === 1 ? 1 : 0] };
  for (const [key, max] of [
    ["cut", haircuts.length],
    ["skin", skinTones.length],
    ["hair", hairColors.length],
    ["number", 100],
  ]) {
    if (Number.isInteger(data?.[key]) && data[key] >= 0 && data[key] < max)
      p[key] = data[key];
  }
  return p;
}
export const shirtNumber = (n) => String(n).padStart(2, "0");
export const canWear = (prefs, n) =>
  Number.isInteger(n) &&
  n >= 0 &&
  n < 5 &&
  (n !== 3 || prefs.champion) &&
  (n !== 4 || !!prefs.career.titles);
export function appearanceFor(cpu, look, partner, custom) {
  if (custom)
    return {
      ...custom,
      skin: skinTones[custom.skin][1],
      hair: hairColors[custom.hair][1],
    };
  if (cpu)
    return {
      skin: [0xe3975e, 0xaf593b, 0xb96d44][look],
      hair: partner ? 0x613132 : 0x28162a,
      cut: partner ? 2 : [3, 1, 2][look],
      number: partner ? 2 : 1,
    };
  return {
    skin: 0xf69d6b,
    hair: 0x421b32,
    cut: partner ? 4 : 0,
    number: partner ? 12 : 7,
  };
}
