import type { KitchenStationId, HeldItem, Language } from './types';

type Words = readonly [zh: string, en: string];
type ExtraStep = readonly [id: string, station: KitchenStationId, seconds: number, label: Words, next?: string, item?: Words];
type ExtraDish = {
  names: Words;
  price: number;
  category: 'bakery' | 'drink' | 'hot';
  variant?: 'hot' | 'iced';
  initial?: string;
  steps: readonly ExtraStep[];
};

// Existing toasted bread also serves as the base for condensed-milk toast.
export const EXTRA_MENU = {
  egg_tart: {names:['蛋撻','Egg Tart'], price:16, category:'bakery', steps:[
    ['take_tart','bakery',0,['拎蛋撻','Pick up egg tart']],
  ]},
  condensed_toast: {names:['奶油多士','Condensed Milk Toast'], price:24, category:'bakery', steps:[
    ['toast_bread','griddle',1.6,['烘多士','Toast bread'],'toasted_bread'],
    ['spread_condensed','prep',0.9,['搽牛油煉奶','Add butter & condensed milk']],
  ]},
  corned_beef_egg: {names:['咸牛肉蛋治','Corned Beef & Egg Sandwich'], price:34, category:'hot', steps:[
    ['scramble_corned','griddle',1.8,['炒咸牛肉蛋','Scramble corned beef & egg'],'corned_egg',['咸牛肉炒蛋','Corned beef scramble']],
    ['assemble_corned','prep',0.9,['夾三文治','Assemble sandwich']],
  ]},
  beef_hor_fun: {names:['乾炒牛河','Beef Chow Fun'], price:52, category:'hot', steps:[
    ['soften_flat_noodle','stove',1.6,['浸軟河粉','Soften flat noodles'],'flat_noodles',['河粉','Flat noodles']],
    ['wok_beef','griddle',2.3,['猛火炒牛河','Wok-fry beef & noodles']],
  ]},
  tomato_pork_rice: {names:['番茄豬扒飯','Tomato Pork Chop Rice'], price:54, category:'hot', steps:[
    ['steam_rice','stove',2.0,['蒸白飯','Steam rice'],'steamed_rice',['白飯','Steamed rice']],
    ['sear_pork','griddle',2.1,['煎豬扒','Sear pork chop'],'pork_rice_base',['豬扒飯底','Pork chop over rice']],
    ['plate_tomato','prep',0.9,['淋番茄汁','Spoon on tomato sauce']],
  ]},
  lemon_cola: {names:['咸檸樂','Salted Lemon Cola'], price:26, category:'drink', variant:'iced', steps:[
    ['pour_cola','cup',0.9,['倒可樂','Pour cola'],'cola_base',['可樂','Cola']],
    ['muddle_salted_lemon','prep',1.0,['壓咸檸檬','Crush salted lemon'],'salted_lemon_cola',['咸檸可樂底','Salted lemon cola base']],
    ['ice_cola','ice',0.8,['加冰','Add ice']],
  ]},
  red_bean_ice: {names:['紅豆冰','Red Bean Ice'], price:29, category:'drink', variant:'iced', steps:[
    ['scoop_red_bean','prep',1.2,['盛紅豆加奶','Add red beans & milk'],'red_bean_base',['紅豆奶底','Red beans & milk']],
    ['ice_red_bean','ice',1.0,['加碎冰','Add crushed ice']],
  ]},
  hot_lemon_water: {names:['熱檸水','Hot Lemon Water'], price:18, category:'drink', variant:'hot', steps:[
    ['pour_water','kettle',1.1,['斟熱水','Pour hot water'],'hot_water',['熱水','Hot water']],
    ['slice_hot_lemon','prep',0.9,['加檸檬片','Add lemon slices']],
  ]},
} as const satisfies Record<string, ExtraDish>;

export type ExtraRecipeId = keyof typeof EXTRA_MENU;
type Steps = typeof EXTRA_MENU[ExtraRecipeId]['steps'][number];
export type ExtraOptionId = Exclude<Steps[0], 'toast_bread'>;
export type ExtraIntermediateId = Exclude<NonNullable<Steps[4]>, 'toasted_bread'>;
export const EXTRA_IDS = Object.keys(EXTRA_MENU) as ExtraRecipeId[];
export function extraDish(id: string): ExtraDish | undefined {
  return Object.hasOwn(EXTRA_MENU, id) ? EXTRA_MENU[id as ExtraRecipeId] : undefined;
}
export const local = (words: Words, lang: Language) => words[lang === 'en' ? 1 : 0];

export const extraActions = EXTRA_IDS.flatMap((recipe) => {
  const def: ExtraDish = EXTRA_MENU[recipe];
  return def.steps.map(([id, station, duration, words, next, item], index) => ({
    id, station, duration, words, item, index, recipe, next,
    input: index ? def.steps[index-1][4] ?? '' : '',
    output: (next ? {kind:'prep', item:next} : {kind:'dish', recipe}) as HeldItem,
  }));
});

export function dishKey(item: HeldItem | null): string {
  return !item ? '' : item.kind === 'prep' ? item.item : item.kind === 'dish' ? item.recipe : 'bag';
}
