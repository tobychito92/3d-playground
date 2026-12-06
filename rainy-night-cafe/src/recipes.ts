import { HeldItem, IntermediateId, KitchenStationId, RecipeId } from './types';

export interface RecipeStepHint {
  station: KitchenStationId;
  verb: string;
}

export interface RecipeDef {
  id: RecipeId;
  index: number;
  name: string;
  short: string;
  price: number;
  variant?: 'hot' | 'iced';
  category: 'bakery' | 'drink' | 'hot';
  steps: RecipeStepHint[];
  stepSummary: string;
}

export interface IntermediateDef {
  id: IntermediateId;
  name: string;
  short: string;
  nextHint: string;
}

export interface StationActionOption {
  id: string;
  label: string;
  verb: string;
  duration: number; // 0 = instant
  output: HeldItem;
  targetRecipes: RecipeId[];
  iconKey: string;
}

export const RECIPES: Record<RecipeId, RecipeDef> = {
  pineapple_bun: {
    id: 'pineapple_bun',
    index: 1,
    name: '菠蘿包',
    short: '菠蘿包',
    price: 18,
    category: 'bakery',
    steps: [{ station: 'bakery', verb: '即攞' }],
    stepSummary: '麵包櫃即攞',
  },
  pineapple_butter: {
    id: 'pineapple_butter',
    index: 2,
    name: '菠蘿油',
    short: '菠蘿油',
    price: 25,
    category: 'bakery',
    steps: [
      { station: 'bakery', verb: '攞包' },
      { station: 'prep', verb: '切夾牛油' },
    ],
    stepSummary: '麵包櫃 → 備餐板夾油',
  },
  hot_milk_tea: {
    id: 'hot_milk_tea',
    index: 3,
    name: '熱奶茶',
    short: '熱奶茶',
    price: 20,
    variant: 'hot',
    category: 'drink',
    steps: [
      { station: 'kettle', verb: '煲茶' },
      { station: 'cup', verb: '熱杯沖奶' },
    ],
    stepSummary: '茶壺 → 杯架熱杯',
  },
  iced_milk_tea: {
    id: 'iced_milk_tea',
    index: 4,
    name: '凍奶茶',
    short: '凍奶茶',
    price: 23,
    variant: 'iced',
    category: 'drink',
    steps: [
      { station: 'kettle', verb: '煲茶' },
      { station: 'cup', verb: '凍杯沖奶' },
      { station: 'ice', verb: '加冰' },
    ],
    stepSummary: '茶壺 → 杯架凍杯 → 冰櫃',
  },
  iced_lemon_tea: {
    id: 'iced_lemon_tea',
    index: 5,
    name: '凍檸茶',
    short: '凍檸茶',
    price: 24,
    variant: 'iced',
    category: 'drink',
    steps: [
      { station: 'kettle', verb: '煲茶' },
      { station: 'prep', verb: '篤檸檬' },
      { station: 'ice', verb: '加冰' },
    ],
    stepSummary: '茶壺 → 備餐板篤檸 → 冰櫃',
  },
  yuenyeung: {
    id: 'yuenyeung',
    index: 6,
    name: '鴛鴦',
    short: '鴛鴦',
    price: 25,
    variant: 'hot',
    category: 'drink',
    steps: [
      { station: 'kettle', verb: '煲茶' },
      { station: 'espresso', verb: '拉啡' },
      { station: 'cup', verb: '混合上杯' },
    ],
    stepSummary: '茶壺 → 咖啡機 → 杯架混合',
  },
  luncheon_noodles: {
    id: 'luncheon_noodles',
    index: 7,
    name: '餐蛋麵',
    short: '餐蛋麵',
    price: 38,
    category: 'hot',
    steps: [
      { station: 'stove', verb: '烚麵' },
      { station: 'prep', verb: '撈入碗' },
      { station: 'griddle', verb: '加煎餐蛋' },
    ],
    stepSummary: '煮麵爐 → 備餐板裝碗 → 煎板',
  },
  french_toast: {
    id: 'french_toast',
    index: 8,
    name: '西多士',
    short: '西多士',
    price: 32,
    category: 'hot',
    steps: [
      { station: 'prep', verb: '沾蛋漿' },
      { station: 'griddle', verb: '煎金黃' },
      { station: 'prep', verb: '淋糖漿' },
    ],
    stepSummary: '備餐板沾蛋 → 煎板 → 淋糖漿',
  },
  club_sandwich: {
    id: 'club_sandwich',
    index: 9,
    name: '公司三文治',
    short: '公司治',
    price: 36,
    category: 'hot',
    steps: [
      { station: 'griddle', verb: '烘多士' },
      { station: 'prep', verb: '夾火腿蛋菜' },
      { station: 'prep', verb: '斜切上碟' },
    ],
    stepSummary: '煎板烘底 → 備餐板夾餡 → 斜切',
  },
  curry_fishballs: {
    id: 'curry_fishballs',
    index: 10,
    name: '咖喱魚蛋',
    short: '魚蛋',
    price: 28,
    category: 'hot',
    steps: [
      { station: 'curry', verb: '炆魚蛋' },
      { station: 'prep', verb: '串起上碟' },
    ],
    stepSummary: '咖喱鍋 → 備餐板串起',
  },
};

export const RECIPE_LIST: RecipeDef[] = [
  RECIPES.pineapple_bun,
  RECIPES.pineapple_butter,
  RECIPES.hot_milk_tea,
  RECIPES.iced_milk_tea,
  RECIPES.iced_lemon_tea,
  RECIPES.yuenyeung,
  RECIPES.luncheon_noodles,
  RECIPES.french_toast,
  RECIPES.club_sandwich,
  RECIPES.curry_fishballs,
];

export const INTERMEDIATES: Record<IntermediateId, IntermediateDef> = {
  brewed_tea: {
    id: 'brewed_tea',
    name: '茶底',
    short: '茶底',
    nextHint: '杯架(奶) / 備餐板(檸) / 咖啡機(鴛鴦)',
  },
  cold_milk_tea_base: {
    id: 'cold_milk_tea_base',
    name: '凍奶茶底',
    short: '凍奶底',
    nextHint: '去冰櫃加冰',
  },
  lemon_tea_base: {
    id: 'lemon_tea_base',
    name: '檸茶底',
    short: '檸茶底',
    nextHint: '去冰櫃加冰',
  },
  tea_with_coffee: {
    id: 'tea_with_coffee',
    name: '茶啡底',
    short: '茶啡底',
    nextHint: '去杯架混合',
  },
  boiled_noodles: {
    id: 'boiled_noodles',
    name: '熟麵',
    short: '熟麵',
    nextHint: '去備餐板裝碗',
  },
  noodle_bowl: {
    id: 'noodle_bowl',
    name: '湯麵碗',
    short: '麵碗',
    nextHint: '去煎板加餐蛋',
  },
  egg_bread: {
    id: 'egg_bread',
    name: '蛋漿包',
    short: '蛋漿包',
    nextHint: '去煎板煎西多',
  },
  fried_toast: {
    id: 'fried_toast',
    name: '煎西多',
    short: '煎西多',
    nextHint: '去備餐板淋糖漿',
  },
  toasted_bread: {
    id: 'toasted_bread',
    name: '烘多士',
    short: '烘多士',
    nextHint: '去備餐板夾餡',
  },
  assembled_sandwich: {
    id: 'assembled_sandwich',
    name: '未切三文治',
    short: '未切治',
    nextHint: '喺備餐板斜切',
  },
  simmered_fishballs: {
    id: 'simmered_fishballs',
    name: '咖喱魚蛋料',
    short: '鍋魚蛋',
    nextHint: '去備餐板串起',
  },
};

export const STATION_LABELS: Record<KitchenStationId, string> = {
  bakery: '麵包櫃',
  kettle: '茶壺',
  espresso: '咖啡機',
  cup: '杯架',
  ice: '冰櫃',
  stove: '煮麵爐',
  griddle: '煎板',
  curry: '咖喱鍋',
  prep: '備餐板',
};

/**
 * Returns the valid interaction options for a station given the player's current held item.
 * Most stations return 0 or 1 option; shared branching stations (like cup counter with brewed_tea)
 * return 2+ options so the UI can show compact contextual sticker choices.
 */
export function getStationOptions(stationId: KitchenStationId, held: HeldItem | null): StationActionOption[] {
  if (stationId === 'bakery') {
    if (!held) {
      return [
        {
          id: 'take_bun',
          label: '菠蘿包',
          verb: '攞菠蘿包',
          duration: 0,
          output: { kind: 'dish', recipe: 'pineapple_bun' },
          targetRecipes: ['pineapple_bun', 'pineapple_butter'],
          iconKey: 'pineapple_bun',
        },
      ];
    }
    return [];
  }

  if (stationId === 'kettle') {
    if (!held) {
      return [
        {
          id: 'brew_tea',
          label: '茶底',
          verb: '煲茶',
          duration: 1.4,
          output: { kind: 'prep', item: 'brewed_tea' },
          targetRecipes: ['hot_milk_tea', 'iced_milk_tea', 'iced_lemon_tea', 'yuenyeung'],
          iconKey: 'brewed_tea',
        },
      ];
    }
    return [];
  }

  if (stationId === 'espresso') {
    if (held?.kind === 'prep' && held.item === 'brewed_tea') {
      return [
        {
          id: 'pull_coffee',
          label: '茶啡底',
          verb: '拉啡',
          duration: 1.3,
          output: { kind: 'prep', item: 'tea_with_coffee' },
          targetRecipes: ['yuenyeung'],
          iconKey: 'tea_with_coffee',
        },
      ];
    }
    return [];
  }

  if (stationId === 'cup') {
    if (held?.kind === 'prep' && held.item === 'brewed_tea') {
      return [
        {
          id: 'pour_hot_tea',
          label: '熱奶茶',
          verb: '熱杯沖奶',
          duration: 1.1,
          output: { kind: 'dish', recipe: 'hot_milk_tea' },
          targetRecipes: ['hot_milk_tea'],
          iconKey: 'hot_milk_tea',
        },
        {
          id: 'pour_cold_tea',
          label: '凍奶茶底',
          verb: '凍杯沖奶',
          duration: 1.1,
          output: { kind: 'prep', item: 'cold_milk_tea_base' },
          targetRecipes: ['iced_milk_tea'],
          iconKey: 'iced_milk_tea',
        },
      ];
    }
    if (held?.kind === 'prep' && held.item === 'tea_with_coffee') {
      return [
        {
          id: 'mix_yuenyeung',
          label: '鴛鴦',
          verb: '混合鴛鴦',
          duration: 1.0,
          output: { kind: 'dish', recipe: 'yuenyeung' },
          targetRecipes: ['yuenyeung'],
          iconKey: 'yuenyeung',
        },
      ];
    }
    return [];
  }

  if (stationId === 'ice') {
    if (held?.kind === 'prep' && held.item === 'cold_milk_tea_base') {
      return [
        {
          id: 'ice_milk_tea',
          label: '凍奶茶',
          verb: '加冰',
          duration: 0.9,
          output: { kind: 'dish', recipe: 'iced_milk_tea' },
          targetRecipes: ['iced_milk_tea'],
          iconKey: 'iced_milk_tea',
        },
      ];
    }
    if (held?.kind === 'prep' && held.item === 'lemon_tea_base') {
      return [
        {
          id: 'ice_lemon_tea',
          label: '凍檸茶',
          verb: '加冰',
          duration: 0.9,
          output: { kind: 'dish', recipe: 'iced_lemon_tea' },
          targetRecipes: ['iced_lemon_tea'],
          iconKey: 'iced_lemon_tea',
        },
      ];
    }
    return [];
  }

  if (stationId === 'stove') {
    if (!held) {
      return [
        {
          id: 'boil_noodles',
          label: '熟麵',
          verb: '烚麵',
          duration: 1.6,
          output: { kind: 'prep', item: 'boiled_noodles' },
          targetRecipes: ['luncheon_noodles'],
          iconKey: 'boiled_noodles',
        },
      ];
    }
    return [];
  }

  if (stationId === 'curry') {
    if (!held) {
      return [
        {
          id: 'simmer_fishballs',
          label: '咖喱魚蛋',
          verb: '炆魚蛋',
          duration: 1.5,
          output: { kind: 'prep', item: 'simmered_fishballs' },
          targetRecipes: ['curry_fishballs'],
          iconKey: 'curry_fishballs',
        },
      ];
    }
    return [];
  }

  if (stationId === 'griddle') {
    if (!held) {
      return [
        {
          id: 'toast_bread',
          label: '烘多士',
          verb: '烘多士',
          duration: 1.3,
          output: { kind: 'prep', item: 'toasted_bread' },
          targetRecipes: ['club_sandwich'],
          iconKey: 'toasted_bread',
        },
      ];
    }
    if (held.kind === 'prep' && held.item === 'noodle_bowl') {
      return [
        {
          id: 'fry_luncheon_egg',
          label: '餐蛋麵',
          verb: '加煎餐蛋',
          duration: 1.5,
          output: { kind: 'dish', recipe: 'luncheon_noodles' },
          targetRecipes: ['luncheon_noodles'],
          iconKey: 'luncheon_noodles',
        },
      ];
    }
    if (held.kind === 'prep' && held.item === 'egg_bread') {
      return [
        {
          id: 'fry_french_toast',
          label: '煎西多',
          verb: '煎西多',
          duration: 1.4,
          output: { kind: 'prep', item: 'fried_toast' },
          targetRecipes: ['french_toast'],
          iconKey: 'fried_toast',
        },
      ];
    }
    return [];
  }

  if (stationId === 'prep') {
    if (!held) {
      return [
        {
          id: 'dip_egg_bread',
          label: '蛋漿包',
          verb: '沾蛋漿',
          duration: 1.2,
          output: { kind: 'prep', item: 'egg_bread' },
          targetRecipes: ['french_toast'],
          iconKey: 'egg_bread',
        },
      ];
    }
    if (held.kind === 'dish' && held.recipe === 'pineapple_bun') {
      return [
        {
          id: 'butter_bun',
          label: '菠蘿油',
          verb: '切夾牛油',
          duration: 1.1,
          output: { kind: 'dish', recipe: 'pineapple_butter' },
          targetRecipes: ['pineapple_butter'],
          iconKey: 'pineapple_butter',
        },
      ];
    }
    if (held.kind === 'prep' && held.item === 'brewed_tea') {
      return [
        {
          id: 'muddle_lemon',
          label: '檸茶底',
          verb: '篤檸檬',
          duration: 1.1,
          output: { kind: 'prep', item: 'lemon_tea_base' },
          targetRecipes: ['iced_lemon_tea'],
          iconKey: 'lemon_tea_base',
        },
      ];
    }
    if (held.kind === 'prep' && held.item === 'boiled_noodles') {
      return [
        {
          id: 'scoop_noodles',
          label: '湯麵碗',
          verb: '撈入碗',
          duration: 1.0,
          output: { kind: 'prep', item: 'noodle_bowl' },
          targetRecipes: ['luncheon_noodles'],
          iconKey: 'noodle_bowl',
        },
      ];
    }
    if (held.kind === 'prep' && held.item === 'fried_toast') {
      return [
        {
          id: 'plate_syrup',
          label: '西多士',
          verb: '淋糖漿',
          duration: 0.9,
          output: { kind: 'dish', recipe: 'french_toast' },
          targetRecipes: ['french_toast'],
          iconKey: 'french_toast',
        },
      ];
    }
    if (held.kind === 'prep' && held.item === 'toasted_bread') {
      return [
        {
          id: 'assemble_club',
          label: '夾餡三文治',
          verb: '夾火腿蛋菜',
          duration: 1.2,
          output: { kind: 'prep', item: 'assembled_sandwich' },
          targetRecipes: ['club_sandwich'],
          iconKey: 'assembled_sandwich',
        },
      ];
    }
    if (held.kind === 'prep' && held.item === 'assembled_sandwich') {
      return [
        {
          id: 'slice_club',
          label: '公司三文治',
          verb: '斜切上碟',
          duration: 0.9,
          output: { kind: 'dish', recipe: 'club_sandwich' },
          targetRecipes: ['club_sandwich'],
          iconKey: 'club_sandwich',
        },
      ];
    }
    if (held.kind === 'prep' && held.item === 'simmered_fishballs') {
      return [
        {
          id: 'skewer_fishballs',
          label: '咖喱魚蛋',
          verb: '串起上碟',
          duration: 0.9,
          output: { kind: 'dish', recipe: 'curry_fishballs' },
          targetRecipes: ['curry_fishballs'],
          iconKey: 'curry_fishballs',
        },
      ];
    }
    return [];
  }

  return [];
}

/**
 * Returns a concise next-step hint (station + short verb + iconKey) for a target recipe
 * given what the player is currently holding.
 */
export function getNextStepForRecipe(
  recipeId: RecipeId,
  held: HeldItem | null
): { stationLabel: string; verb: string; iconKey: string } {
  if (held?.kind === 'dish' && held.recipe === recipeId) {
    return { stationLabel: '上菜/打包', verb: '送餐', iconKey: recipeId };
  }
  if (held?.kind === 'bag' && held.recipe === recipeId) {
    return { stationLabel: '外賣取餐', verb: '交餐', iconKey: 'bag' };
  }

  // If holding a matching intermediate, point directly to next step
  if (held?.kind === 'prep') {
    switch (held.item) {
      case 'brewed_tea':
        if (recipeId === 'hot_milk_tea') return { stationLabel: '杯架', verb: '熱杯沖奶', iconKey: 'hot_milk_tea' };
        if (recipeId === 'iced_milk_tea') return { stationLabel: '杯架', verb: '凍杯沖奶', iconKey: 'iced_milk_tea' };
        if (recipeId === 'iced_lemon_tea') return { stationLabel: '備餐板', verb: '篤檸檬', iconKey: 'iced_lemon_tea' };
        if (recipeId === 'yuenyeung') return { stationLabel: '咖啡機', verb: '拉啡', iconKey: 'yuenyeung' };
        break;
      case 'cold_milk_tea_base':
        return { stationLabel: '冰櫃', verb: '加冰', iconKey: 'iced_milk_tea' };
      case 'lemon_tea_base':
        return { stationLabel: '冰櫃', verb: '加冰', iconKey: 'iced_lemon_tea' };
      case 'tea_with_coffee':
        return { stationLabel: '杯架', verb: '混合上杯', iconKey: 'yuenyeung' };
      case 'boiled_noodles':
        return { stationLabel: '備餐板', verb: '撈入碗', iconKey: 'luncheon_noodles' };
      case 'noodle_bowl':
        return { stationLabel: '煎板', verb: '加煎餐蛋', iconKey: 'luncheon_noodles' };
      case 'egg_bread':
        return { stationLabel: '煎板', verb: '煎金黃', iconKey: 'french_toast' };
      case 'fried_toast':
        return { stationLabel: '備餐板', verb: '淋糖漿', iconKey: 'french_toast' };
      case 'toasted_bread':
        return { stationLabel: '備餐板', verb: '夾火腿蛋菜', iconKey: 'club_sandwich' };
      case 'assembled_sandwich':
        return { stationLabel: '備餐板', verb: '斜切上碟', iconKey: 'club_sandwich' };
      case 'simmered_fishballs':
        return { stationLabel: '備餐板', verb: '串起上碟', iconKey: 'curry_fishballs' };
    }
  }

  if (held?.kind === 'dish' && held.recipe === 'pineapple_bun' && recipeId === 'pineapple_butter') {
    return { stationLabel: '備餐板', verb: '切夾牛油', iconKey: 'pineapple_butter' };
  }

  // Otherwise point to step 1 of the recipe
  const first = RECIPES[recipeId].steps[0];
  return {
    stationLabel: STATION_LABELS[first.station],
    verb: first.verb,
    iconKey: recipeId,
  };
}

export function getHeldLabel(held: HeldItem | null): string {
  if (!held) return '空手';
  if (held.kind === 'dish') return RECIPES[held.recipe].short;
  if (held.kind === 'prep') return INTERMEDIATES[held.item].short;
  const code = `#${String(held.orderNumber).padStart(2, '0')}`;
  return `${code} ${RECIPES[held.recipe].short}`;
}
