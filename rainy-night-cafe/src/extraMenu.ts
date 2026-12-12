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

// One mise en place can serve several orders. Shared action IDs must produce
// identical ingredients so the station picker can safely coalesce them.
const bases = {
  red:["scoop_red_bean","prep",1.2,["盛紅豆加奶","Add red beans & milk"],"red_bean_base",["紅豆奶底","Red beans & milk"]],
  cola:["pour_cola","cup",.9,["倒可樂","Pour cola"],"cola_base",["可樂","Cola"]],
  macaroni:['cook_mac','stove',1.6,['煮通粉','Boil macaroni'],'macaroni',['通粉','Macaroni']],
  noodles:['boil_noodles','stove',1.6,['烚麵','Boil noodles'],'boiled_noodles'],
  vermicelli:['soak_rice_vermicelli','stove',1.5,['浸米粉','Soak rice noodles'],'vermicelli',['米粉','Rice noodles']],
  rice:['steam_rice','stove',2,['蒸白飯','Steam rice'],'steamed_rice',['白飯','Steamed rice']],
  flat:['soften_flat_noodle','stove',1.6,['浸軟河粉','Soften flat noodles'],'flat_noodles',['河粉','Flat noodles']],
  wings:['marinate','prep',1.2,['醃雞翼','Marinate wings'],'wings',['醃雞翼','Marinated wings']],
  fry:['coat','prep',1,['上炸粉','Coat with batter'],'battered',['炸物拼盤','Battered snacks']],
  toast:['toast_bread','griddle',1.3,['烘多士','Toast bread'],'toasted_bread'],
  eggSalad:['mix_egg','prep',1.1,['拌蛋沙律','Mix egg salad'],'egg_salad',['蛋沙律','Egg salad']],
  water:['pour_water','kettle',1.1,['斟熱水','Pour hot water'],'hot_water',['熱水','Hot water']],
  coffee:['brew_black','espresso',1.4,['沖咖啡','Brew coffee'],'black_coffee',['咖啡底','Coffee base']],
  fruit:['cut_fruit','prep',1,['切生果','Chop fruit'],'fruit',['鮮果','Fresh fruit']],
  soda:['soda_water','cup',.8,['斟梳打','Pour soda'],'soda',['梳打底','Soda']],
  tea:['brew_tea','kettle',1.4,['煲茶','Brew tea'],'brewed_tea'],
  sweet:['dip_egg_bread','prep',1.2,['沾蛋漿','Dip in egg'],'egg_bread'],
} as const satisfies Record<string, ExtraStep>;

type Special = readonly [
  names:Words, price:number, form:'rice'|'noodles'|'snacks'|'bakery'|'hot'|'iced',
  tint:number, base:keyof typeof bases | null, station:KitchenStationId, action:Words
];
export const SPECIALS = {
  ham_mac:[['火腿通粉','Ham Macaroni'],32,'noodles',0xe98f92,'macaroni','prep',['加火腿上湯','Add ham & broth']],
  satay_beef:[['沙嗲牛麵','Satay Beef Noodles'],39,'noodles',0x9d5328,'noodles','curry',['淋沙嗲牛肉','Add satay beef']],
  mustard_pork:[['雪菜肉絲米','Pickled Greens & Pork'],38,'noodles',0x7e9845,'vermicelli','griddle',['炒雪菜肉絲','Fry pork & greens']],
  diced_pork:[['五香肉丁麵','Spiced Pork Noodles'],38,'noodles',0xc74f2d,'noodles','prep',['加五香肉丁','Top with spiced pork']],
  chicken_noodles:[['雞扒公仔麵','Chicken Steak Ramen'],44,'noodles',0xda852b,'noodles','griddle',['煎雞扒','Sear chicken']],
  fish_vermicelli:[['魚蛋米粉','Fish Ball Vermicelli'],35,'noodles',0xffecc6,'vermicelli','curry',['煮魚蛋湯','Ladle fish ball soup']],
  wonton:[['鮮蝦雲吞麵','Shrimp Wonton Noodles'],42,'noodles',0xffb578,'noodles','stove',['灼雲吞','Poach wontons']],
  bbq_rice:[['叉燒煎蛋飯','BBQ Pork & Egg Rice'],48,'rice',0xcb3d2a,'rice','griddle',['叉燒煎蛋','Fry egg & BBQ pork']],
  corn_rice:[['粟米肉粒飯','Sweetcorn Pork Rice'],45,'rice',0xffce35,'rice','curry',['煮粟米肉粒','Simmer pork & corn']],
  brisket:[['咖喱牛腩飯','Brisket Curry Rice'],58,'rice',0x94531f,'rice','curry',['淋咖喱牛腩','Spoon on brisket curry']],
  prawn_rice:[['滑蛋蝦仁飯','Shrimp & Egg Rice'],55,'rice',0xffad66,'rice','griddle',['炒滑蛋蝦仁','Scramble eggs & shrimp']],
  baked_pork:[['焗豬扒飯','Baked Pork Chop Rice'],62,'rice',0xe37426,'rice','griddle',['焗芝士豬扒','Bake cheesy pork chop']],
  baked_seafood:[['焗海鮮飯','Baked Seafood Rice'],68,'rice',0xffec94,'rice','griddle',['焗白汁海鮮','Bake creamy seafood']],
  baked_chicken:[['焗雞皇飯','Chicken à la King'],59,'rice',0xffcc71,'rice','griddle',['焗雞皇汁','Bake in chicken sauce']],
  chicken_rice:[['海南雞飯','Hainan Chicken Rice'],58,'rice',0xf6d697,'rice','prep',['斬雞配薑蓉','Carve chicken & add ginger']],
  roast_duck:[['燒鴨飯','Roast Duck Rice'],52,'rice',0x9c3528,'rice','prep',['斬燒鴨','Carve roast duck']],
  singapore:[['星洲炒米','Singapore Noodles'],51,'noodles',0xe4ac27,'vermicelli','griddle',['咖喱炒米','Fry with curry']],
  rib_noodles:[['豉椒排骨炒麵','Black Bean Rib Noodles'],54,'noodles',0x72402d,'noodles','griddle',['炒豉椒排骨','Fry black bean ribs']],
  fukien:[['福建炒飯','Fukien Fried Rice'],58,'rice',0xa25823,'rice','griddle',['炒飯勾芡','Fry rice & thicken sauce']],
  yangzhou:[['揚州炒飯','Yangzhou Fried Rice'],49,'rice',0xf59179,'rice','griddle',['蝦仁叉燒炒飯','Fry shrimp & BBQ pork']],
  wet_beef:[['濕炒牛河','Beef Ho Fun in Gravy'],54,'noodles',0x733825,'flat','griddle',['牛肉打芡','Wok-fry with beef gravy']],
  soy_noodles:[['豉油皇炒麵','Soy Sauce Noodles'],36,'noodles',0x8d552f,'noodles','griddle',['豉油皇炒麵','Toss in soy sauce']],
  salty_fish:[['鹹魚雞粒炒飯','Salted Fish Fried Rice'],53,'rice',0xc4ac84,'rice','griddle',['爆香鹹魚雞粒','Fry salted fish & chicken']],
  swiss_wings:[['瑞士雞翼','Sweet Soy Wings'],36,'snacks',0x8a4124,'wings','curry',['瑞士汁炆雞翼','Braise in sweet soy']],
  fried_leg:[['炸雞髀','Fried Chicken Leg'],32,'snacks',0xb86528,'fry','griddle',['炸脆雞髀','Fry chicken leg']],
  fries:[['炸薯條','Chips'],24,'snacks',0xffce58,'fry','griddle',['炸薯條','Fry chips']],
  spicy_wings:[['椒鹽雞翼','Pepper Wings'],39,'snacks',0xc58c42,'wings','griddle',['椒鹽煎雞翼','Pepper-fry wings']],
  squid:[['炸魷魚鬚','Crispy Squid'],38,'snacks',0xf4b269,'fry','griddle',['炸魷魚鬚','Fry squid']],
  double_egg:[['雙蛋多士','Double Egg Toast'],28,'bakery',0xffdc45,'toast','griddle',['煎雙蛋','Fry two eggs']],
  peanut_toast:[['奶醬多','Peanut Milk Toast'],24,'bakery',0xb46932,'toast','prep',['搽花生醬煉奶','Spread peanut butter & milk']],
  coconut_bun:[['雞尾包','Coconut Bun'],16,'bakery',0xffedc4,null,'bakery',['拎雞尾包','Take coconut bun']],
  mexican_bun:[['墨西哥包','Mexican Bun'],17,'bakery',0xbd7943,null,'bakery',['拎墨西哥包','Take Mexican bun']],
  sausage_bun:[['腸仔包','Sausage Bun'],19,'bakery',0xb84237,null,'bakery',['拎腸仔包','Take sausage bun']],
  egg_bun:[['蛋沙律包','Egg Salad Roll'],25,'bakery',0xffdc9e,'eggSalad','prep',['夾蛋沙律包','Fill roll with egg salad']],
  horlicks:[['好立克','Malted Milk'],22,'hot',0xe5b87b,'water','cup',['沖好立克','Stir in malt']],
  ovaltine:[['阿華田','Chocolate Malt'],22,'hot',0x834b28,'water','cup',['沖阿華田','Stir in chocolate malt']],
  lemon_coffee:[['檸啡','Lemon Coffee'],26,'hot',0x523025,'coffee','prep',['加檸檬片','Add lemon']],
  ribena:[['利賓納','Blackcurrant Soda'],25,'iced',0x8f2759,'soda','ice',['加黑加侖子冰','Add blackcurrant ice']],
  almond:[['杏霜','Almond Milk'],24,'hot',0xffefcd,'water','cup',['拌杏仁粉','Mix almond powder']],
  fresh_bean:[['鮮奶紅豆冰','Fresh Milk Bean Ice'],31,'iced',0xf5c7cf,'red','ice',['加鮮奶碎冰','Add milk & crushed ice']],
  pineapple_ice:[['菠蘿冰','Pineapple Ice'],29,'iced',0xf9c33a,'fruit','ice',['菠蘿加冰','Ice pineapple']],
  fruit_ice:[['雜果冰','Fruit Punch'],30,'iced',0xee8661,'fruit','ice',['雜果加冰','Ice fruit punch']],
  black_cow:[['黑牛','Cola Float'],32,'iced',0x5b342d,'cola','ice',['加朱古力雪糕','Add chocolate ice cream']],
  royal_tea:[['特濃茶走','Royal Milk Tea'],36,'hot',0xb06542,'tea','cup',['特濃茶加煉奶','Blend strong tea & condensed milk']],
  giant_toast:[['巨型西多','Giant French Toast'],55,'bakery',0xffb345,'sweet','griddle',['煎厚西多淋蜜糖','Fry thick toast & drizzle honey']],
  boss_set:[['老闆特餐','Boss Special'],88,'rice',0xa93132,'rice','griddle',['煎牛扒雙蛋','Sear steak & two eggs']],
} as const satisfies Record<string, Special>;

type SpecialId = keyof typeof SPECIALS;
function makeSpecial(id:SpecialId): ExtraDish {
  const [names,price,form,,base,station,action] = SPECIALS[id];
  const variant = form === 'hot' || form === 'iced' ? form : undefined;
  const category = variant ? 'drink' : form === 'bakery' ? 'bakery' : 'hot';
  const last: ExtraStep = ['finish_'+id, station, !base ? 0 : station==='griddle' ? 2.1 : 1.1, action];
  return {names,price,variant,category,steps:base ? [bases[base],last] : [last]};
}


// Existing toasted bread also serves as the base for condensed-milk toast.
const original = {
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

export const EXTRA_MENU = {
  ...original,
  ...Object.fromEntries((Object.keys(SPECIALS) as SpecialId[]).map(id => [id,makeSpecial(id)])) as Record<SpecialId,ExtraDish>,
};
export type ExtraRecipeId = keyof typeof EXTRA_MENU;
type Steps = typeof original[keyof typeof original]['steps'][number] | typeof bases[keyof typeof bases];
export type ExtraOptionId = Exclude<Steps[0], 'toast_bread'|'brew_tea'|'dip_egg_bread'|'boil_noodles'> | `finish_${SpecialId}`;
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

// Frame-time lookups should only inspect the actions at this workstation.
export const recipeSteps = new Map(EXTRA_IDS.map(id=>[id,extraActions.filter(a=>a.recipe===id)]));
export const stationSteps = new Map<KitchenStationId,typeof extraActions>();
export const stepLabels = new Map<string,Words>();
for (const action of extraActions) {
  if (!stationSteps.has(action.station)) stationSteps.set(action.station,[]);
  stationSteps.get(action.station)!.push(action);
  stepLabels.set(action.id,action.words);
}
