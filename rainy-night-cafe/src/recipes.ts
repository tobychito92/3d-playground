import {
  getHeldItemLabel,
  getRecipeStepVerb,
  getStationLabel,
  getStationOptionLabel,
  getStationOptionVerb,
  t,
} from './i18n';
import { dishKey, SPECIALS, EXTRA_IDS, EXTRA_MENU, recipeSteps, stationSteps } from './extraMenu';
import type { DrinkOption, HeldItem, IntermediateId, KitchenStationId, RecipeId, StationOptionId } from './types';

export interface RecipeStepHint {
  station: KitchenStationId;
}

export interface RecipeDef {
  id: RecipeId;
  index: number;
  price: number;
  variant?: 'hot' | 'iced';
  category: 'bakery' | 'drink' | 'hot';
  steps: RecipeStepHint[];
}

export interface StationActionOption {
  id: StationOptionId;
  label: string;
  verb: string;
  duration: number; // 0 = instant
  output: HeldItem;
  targetRecipes: RecipeId[];
  iconKey: string;
}

export const RECIPES: Record<RecipeId, RecipeDef> = {
  ...Object.fromEntries(EXTRA_IDS.map((id, i) => {
    const def = EXTRA_MENU[id];
    return [id, {id, index: 11 + i, price:def.price, category:def.category,
      variant: 'variant' in def ? def.variant : undefined,
      steps:def.steps.map((step) => ({station:step[1]}))}];
  })) as Record<typeof EXTRA_IDS[number], RecipeDef>,

  pineapple_bun: {
    id: 'pineapple_bun',
    index: 1,
    price: 18,
    category: 'bakery',
    steps: [{ station: 'bakery' }],
  },
  pineapple_butter: {
    id: 'pineapple_butter',
    index: 2,
    price: 25,
    category: 'bakery',
    steps: [{ station: 'bakery' }, { station: 'prep' }],
  },
  hot_milk_tea: {
    id: 'hot_milk_tea',
    index: 3,
    price: 20,
    variant: 'hot',
    category: 'drink',
    steps: [{ station: 'kettle' }, { station: 'cup' }],
  },
  iced_milk_tea: {
    id: 'iced_milk_tea',
    index: 4,
    price: 23,
    variant: 'iced',
    category: 'drink',
    steps: [{ station: 'kettle' }, { station: 'cup' }, { station: 'ice' }],
  },
  iced_lemon_tea: {
    id: 'iced_lemon_tea',
    index: 5,
    price: 24,
    variant: 'iced',
    category: 'drink',
    steps: [{ station: 'kettle' }, { station: 'prep' }, { station: 'ice' }],
  },
  yuenyeung: {
    id: 'yuenyeung',
    index: 6,
    price: 25,
    variant: 'hot',
    category: 'drink',
    steps: [{ station: 'kettle' }, { station: 'espresso' }, { station: 'cup' }],
  },
  luncheon_noodles: {
    id: 'luncheon_noodles',
    index: 7,
    price: 38,
    category: 'hot',
    steps: [{ station: 'stove' }, { station: 'prep' }, { station: 'griddle' }],
  },
  french_toast: {
    id: 'french_toast',
    index: 8,
    price: 32,
    category: 'hot',
    steps: [{ station: 'prep' }, { station: 'griddle' }, { station: 'prep' }],
  },
  club_sandwich: {
    id: 'club_sandwich',
    index: 9,
    price: 36,
    category: 'hot',
    steps: [{ station: 'griddle' }, { station: 'prep' }, { station: 'prep' }],
  },
  curry_fishballs: {
    id: 'curry_fishballs',
    index: 10,
    price: 28,
    category: 'hot',
    steps: [{ station: 'curry' }, { station: 'prep' }],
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
  ...EXTRA_IDS.map(id=>RECIPES[id]),
];

function makeOption(
  id: StationOptionId,
  duration: number,
  output: HeldItem,
  targetRecipes: RecipeId[],
  iconKey: string
): StationActionOption {
  return {
    id,
    label: getStationOptionLabel(id),
    verb: getStationOptionVerb(id),
    duration,
    output,
    targetRecipes,
    iconKey,
  };
}

/**
 * Returns the valid interaction options for a station given the player's current held item.
 * Most stations return 0 or 1 option; shared branching stations (like cup counter with brewed_tea)
 * return 2+ options so the UI can show compact contextual sticker choices.
 */
function getBaseStationOptions(stationId: KitchenStationId, held: HeldItem | null): StationActionOption[] {
  if (stationId === 'bakery') {
    if (!held) {
      return [
        makeOption(
          'take_bun',
          0,
          { kind: 'dish', recipe: 'pineapple_bun' },
          ['pineapple_bun', 'pineapple_butter'],
          'pineapple_bun'
        ),
      ];
    }
    return [];
  }

  if (stationId === 'kettle') {
    if (!held) {
      return [
        makeOption(
          'brew_tea',
          1.4,
          { kind: 'prep', item: 'brewed_tea' },
          ['hot_milk_tea', 'iced_milk_tea', 'iced_lemon_tea', 'yuenyeung'],
          'brewed_tea'
        ),
      ];
    }
    return [];
  }

  if (stationId === 'espresso') {
    if (held?.kind === 'prep' && held.item === 'brewed_tea') {
      return [
        makeOption(
          'pull_coffee',
          1.3,
          { kind: 'prep', item: 'tea_with_coffee' },
          ['yuenyeung'],
          'tea_with_coffee'
        ),
      ];
    }
    return [];
  }

  if (stationId === 'cup') {
    if (held?.kind === 'prep' && held.item === 'brewed_tea') {
      return [
        makeOption(
          'pour_hot_tea',
          1.1,
          { kind: 'dish', recipe: 'hot_milk_tea' },
          ['hot_milk_tea'],
          'hot_milk_tea'
        ),
        makeOption(
          'pour_cold_tea',
          1.1,
          { kind: 'prep', item: 'cold_milk_tea_base' },
          ['iced_milk_tea'],
          'iced_milk_tea'
        ),
      ];
    }
    if (held?.kind === 'prep' && held.item === 'tea_with_coffee') {
      return [
        makeOption(
          'mix_yuenyeung',
          1.0,
          { kind: 'dish', recipe: 'yuenyeung' },
          ['yuenyeung'],
          'yuenyeung'
        ),
      ];
    }
    return [];
  }

  if (stationId === 'ice') {
    if (held?.kind === 'prep' && held.item === 'cold_milk_tea_base') {
      return [
        makeOption(
          'ice_milk_tea',
          0.9,
          { kind: 'dish', recipe: 'iced_milk_tea' },
          ['iced_milk_tea'],
          'iced_milk_tea'
        ),
      ];
    }
    if (held?.kind === 'prep' && held.item === 'lemon_tea_base') {
      return [
        makeOption(
          'ice_lemon_tea',
          0.9,
          { kind: 'dish', recipe: 'iced_lemon_tea' },
          ['iced_lemon_tea'],
          'iced_lemon_tea'
        ),
      ];
    }
    return [];
  }

  if (stationId === 'stove') {
    if (!held) {
      return [
        makeOption(
          'boil_noodles',
          1.6,
          { kind: 'prep', item: 'boiled_noodles' },
          ['luncheon_noodles'],
          'boiled_noodles'
        ),
      ];
    }
    return [];
  }

  if (stationId === 'curry') {
    if (!held) {
      return [
        makeOption(
          'simmer_fishballs',
          1.5,
          { kind: 'prep', item: 'simmered_fishballs' },
          ['curry_fishballs'],
          'curry_fishballs'
        ),
      ];
    }
    return [];
  }

  if (stationId === 'griddle') {
    if (!held) {
      return [
        makeOption(
          'toast_bread',
          1.3,
          { kind: 'prep', item: 'toasted_bread' },
          ['club_sandwich'],
          'toasted_bread'
        ),
      ];
    }
    if (held.kind === 'prep' && held.item === 'noodle_bowl') {
      return [
        makeOption(
          'fry_luncheon_egg',
          1.5,
          { kind: 'dish', recipe: 'luncheon_noodles' },
          ['luncheon_noodles'],
          'luncheon_noodles'
        ),
      ];
    }
    if (held.kind === 'prep' && held.item === 'egg_bread') {
      return [
        makeOption(
          'fry_french_toast',
          1.4,
          { kind: 'prep', item: 'fried_toast' },
          ['french_toast'],
          'fried_toast'
        ),
      ];
    }
    return [];
  }

  if (stationId === 'prep') {
    if (!held) {
      return [
        makeOption(
          'dip_egg_bread',
          1.2,
          { kind: 'prep', item: 'egg_bread' },
          ['french_toast'],
          'egg_bread'
        ),
      ];
    }
    if (held.kind === 'dish' && held.recipe === 'pineapple_bun') {
      return [
        makeOption(
          'butter_bun',
          1.1,
          { kind: 'dish', recipe: 'pineapple_butter' },
          ['pineapple_butter'],
          'pineapple_butter'
        ),
      ];
    }
    if (held.kind === 'prep' && held.item === 'brewed_tea') {
      return [
        makeOption(
          'muddle_lemon',
          1.1,
          { kind: 'prep', item: 'lemon_tea_base' },
          ['iced_lemon_tea'],
          'lemon_tea_base'
        ),
      ];
    }
    if (held.kind === 'prep' && held.item === 'boiled_noodles') {
      return [
        makeOption(
          'scoop_noodles',
          1.0,
          { kind: 'prep', item: 'noodle_bowl' },
          ['luncheon_noodles'],
          'noodle_bowl'
        ),
      ];
    }
    if (held.kind === 'prep' && held.item === 'fried_toast') {
      return [
        makeOption(
          'plate_syrup',
          0.9,
          { kind: 'dish', recipe: 'french_toast' },
          ['french_toast'],
          'french_toast'
        ),
      ];
    }
    if (held.kind === 'prep' && held.item === 'toasted_bread') {
      return [
        makeOption(
          'assemble_club',
          1.2,
          { kind: 'prep', item: 'assembled_sandwich' },
          ['club_sandwich'],
          'assembled_sandwich'
        ),
      ];
    }
    if (held.kind === 'prep' && held.item === 'assembled_sandwich') {
      return [
        makeOption(
          'slice_club',
          0.9,
          { kind: 'dish', recipe: 'club_sandwich' },
          ['club_sandwich'],
          'club_sandwich'
        ),
      ];
    }
    if (held.kind === 'prep' && held.item === 'simmered_fishballs') {
      return [
        makeOption(
          'skewer_fishballs',
          0.9,
          { kind: 'dish', recipe: 'curry_fishballs' },
          ['curry_fishballs'],
          'curry_fishballs'
        ),
      ];
    }
    return [];
  }

  return [];
}

export function getStationOptions(station: KitchenStationId, item: HeldItem | null): StationActionOption[] {
  const options = getBaseStationOptions(station, item);
  const key = dishKey(item);
  for (const action of stationSteps.get(station) ?? []) {
    if (action.input !== key) continue;
    const existing = options.find(opt => opt.id === action.id);
    if (existing) {
      existing.targetRecipes.push(action.recipe);
    } else {
      options.push(makeOption(action.id as StationOptionId, action.duration, action.output, [action.recipe], dishKey(action.output)));
    }
  }
  return options;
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
    return { stationLabel: t('next.serveOrPack'), verb: t('next.deliver'), iconKey: recipeId };
  }
  if (held?.kind === 'bag' && held.recipe === recipeId) {
    return { stationLabel: t('next.pickupCounter'), verb: t('next.handoff'), iconKey: 'bag' };
  }

  const added = recipeSteps.get(recipeId as typeof EXTRA_IDS[number]) ?? [];
  if (added.length) {
    const step = added.find(action=>action.input === dishKey(held)) ?? added[0];
    return {stationLabel:getStationLabel(step.station), verb:getRecipeStepVerb(recipeId, step.index), iconKey:recipeId};
  }

  // If holding a matching intermediate, point directly to next step
  if (held?.kind === 'prep') {
    switch (held.item) {
      case 'brewed_tea':
        if (recipeId === 'hot_milk_tea') {
          return { stationLabel: getStationLabel('cup'), verb: getRecipeStepVerb('hot_milk_tea', 1), iconKey: 'hot_milk_tea' };
        }
        if (recipeId === 'iced_milk_tea') {
          return { stationLabel: getStationLabel('cup'), verb: getRecipeStepVerb('iced_milk_tea', 1), iconKey: 'iced_milk_tea' };
        }
        if (recipeId === 'iced_lemon_tea') {
          return { stationLabel: getStationLabel('prep'), verb: getRecipeStepVerb('iced_lemon_tea', 1), iconKey: 'iced_lemon_tea' };
        }
        if (recipeId === 'yuenyeung') {
          return { stationLabel: getStationLabel('espresso'), verb: getRecipeStepVerb('yuenyeung', 1), iconKey: 'yuenyeung' };
        }
        break;
      case 'cold_milk_tea_base':
        return { stationLabel: getStationLabel('ice'), verb: getRecipeStepVerb('iced_milk_tea', 2), iconKey: 'iced_milk_tea' };
      case 'lemon_tea_base':
        return { stationLabel: getStationLabel('ice'), verb: getRecipeStepVerb('iced_lemon_tea', 2), iconKey: 'iced_lemon_tea' };
      case 'tea_with_coffee':
        return { stationLabel: getStationLabel('cup'), verb: getRecipeStepVerb('yuenyeung', 2), iconKey: 'yuenyeung' };
      case 'boiled_noodles':
        return { stationLabel: getStationLabel('prep'), verb: getRecipeStepVerb('luncheon_noodles', 1), iconKey: 'luncheon_noodles' };
      case 'noodle_bowl':
        return { stationLabel: getStationLabel('griddle'), verb: getRecipeStepVerb('luncheon_noodles', 2), iconKey: 'luncheon_noodles' };
      case 'egg_bread':
        return { stationLabel: getStationLabel('griddle'), verb: getRecipeStepVerb('french_toast', 1), iconKey: 'french_toast' };
      case 'fried_toast':
        return { stationLabel: getStationLabel('prep'), verb: getRecipeStepVerb('french_toast', 2), iconKey: 'french_toast' };
      case 'toasted_bread':
        return { stationLabel: getStationLabel('prep'), verb: getRecipeStepVerb('club_sandwich', 1), iconKey: 'club_sandwich' };
      case 'assembled_sandwich':
        return { stationLabel: getStationLabel('prep'), verb: getRecipeStepVerb('club_sandwich', 2), iconKey: 'club_sandwich' };
      case 'simmered_fishballs':
        return { stationLabel: getStationLabel('prep'), verb: getRecipeStepVerb('curry_fishballs', 1), iconKey: 'curry_fishballs' };
    }
  }

  if (held?.kind === 'dish' && held.recipe === 'pineapple_bun' && recipeId === 'pineapple_butter') {
    return {
      stationLabel: getStationLabel('prep'),
      verb: getRecipeStepVerb('pineapple_butter', 1),
      iconKey: 'pineapple_butter',
    };
  }

  // Otherwise point to step 1 of the recipe
  const first = RECIPES[recipeId].steps[0];
  return {
    stationLabel: getStationLabel(first.station),
    verb: getRecipeStepVerb(recipeId, 0),
    iconKey: recipeId,
  };
}

export function getHeldLabel(held: HeldItem | null): string {
  return getHeldItemLabel(held);
}

// Re-export type convenience if needed
export type { IntermediateId };

export function getMenuSection(id:RecipeId): 'rice' | 'noodles' | 'snacks' | 'bakery' | 'drink' {
  const def = RECIPES[id];
  if (def.category !== 'hot') return def.category;
  const form = SPECIALS[id as keyof typeof SPECIALS]?.[2];
  if (id==='tomato_pork_rice' || form==='rice') return 'rice';
  if (id==='luncheon_noodles' || id==='beef_hor_fun' || form==='noodles') return 'noodles';
  if (id==='french_toast' || id==='club_sandwich' || id==='corned_beef_egg') return 'bakery';
  return 'snacks';
}

export function recipeOptions(id:RecipeId): DrinkOption[] {
  switch(getMenuSection(id)) {
    case 'drink':
      if (RECIPES[id].variant==='iced') return ['noIce','lessSweet','plain','later','lightIced'];
      if (id==='hot_milk_tea' || id==='yuenyeung') return ['lessSweet','teaSilk','later'];
      return ['lessSweet','later'];
    case 'bakery':
      if (id==='club_sandwich' || id==='corned_beef_egg') return ['noCrust','toast','addEgg','toastTrim'];
      if (id==='egg_tart' || id==='giant_toast' || id==='french_toast') return ['separate'];
      return ['toast','separate'];
    case 'rice': case 'noodles': return ['swap','extra','noGreen','lightOil','addEgg','separate','eggLarge','lean'];
    case 'snacks': return ['lightOil','separate'];
  }
}

// Re-use the kitchen's actual first step so prepped portions follow exactly
// the same remaining station path as an order made from scratch.
export function prepFor(id:RecipeId): HeldItem | null {
  const {steps} = RECIPES[id];
  if (steps.length < 2) return null;
  const start = getStationOptions(steps[0].station,null).find(o=>o.targetRecipes.includes(id));
  return start ? {...start.output} : null;
}
