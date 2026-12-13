export const CARE_GOLD = 90;
export const CARE_SILVER = 70;
export const EXTRA_CARGO_POINTS = 150;

// Score includes three sources; the medal depends only on care.
export function describeMoverResult({careScore, parBonus, specialBonus, bonusLoadedCount}) {
  const extraPoints = bonusLoadedCount * EXTRA_CARGO_POINTS;
  const next = careScore >= CARE_SILVER ? CARE_GOLD : CARE_SILVER;
  const medalReason = careScore >= CARE_GOLD
    ? `護貨達 ${CARE_GOLD} 分，獲得金牌`
    : `${next === CARE_GOLD ? "金牌" : "銀牌"}門檻 ${next}，護貨差 ${next-careScore} 分`;
  return {carePoints:careScore*10,timePoints:parBonus,specialPoints:specialBonus,
    extraPoints,coldPoints:specialBonus-extraPoints,medalReason};
}
