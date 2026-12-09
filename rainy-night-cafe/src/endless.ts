import type { NightArrivalEntry, RecipeId } from './types';

import { EXTRA_MENU, EXTRA_IDS } from './extraMenu';

const FOODS: RecipeId[] = ['pineapple_bun','pineapple_butter','luncheon_noodles','french_toast','club_sandwich','curry_fishballs', ...EXTRA_IDS.filter(id=>EXTRA_MENU[id].category!=='drink')];
const DRINKS: RecipeId[] = ['hot_milk_tea','iced_milk_tea','iced_lemon_tea','yuenyeung', ...EXTRA_IDS.filter(id=>EXTRA_MENU[id].category==='drink')];

export const MARKET_MISSES = 3;
export const MARKET_STORAGE = 'hk_cafe_market_v1';
export function marketTier(served: number): number {
  return Math.min(6, 1 + Math.floor(served / 4));
}

export function marketStream(seed: number) {
  let state = seed >>> 0 || 0x6d2b79f5;
  const rng = () => {
    state ^= state << 13; state ^= state >>> 17; state ^= state << 5;
    return (state >>> 0) / 4294967296;
  };
  const pick = <T>(pool: T[]) => pool[Math.floor(rng() * pool.length)];
  let admitted = 0;
  let lastDish: RecipeId | undefined;
  return (served: number): { entry: NightArrivalEntry; nextIn: number } => {
    const tier = marketTier(served);
    const nextIn = Math.max(11, 22 - (tier - 1) * 2 + rng() * 4 - 2);
    const group = admitted >= 3 && admitted % 4 === 3;
    const opening = admitted < 2;
    const takeaway = admitted === 0 || (!opening && rng() < 0.5);
    admitted++;
    if (group) return { entry: { time: 0, kind: 'group', groupItems: [pick(FOODS), pick(DRINKS)] }, nextIn };
    const pool = opening ? [...FOODS.slice(0, 2), ...DRINKS.slice(0, 2)] : [...FOODS, ...DRINKS];
    const recipe = pick(pool.filter((r) => r !== lastDish));
    lastDish = recipe;
    return { entry: { time: 0, kind: takeaway ? 'takeaway' : 'dine_in', recipe }, nextIn };
  };
}
