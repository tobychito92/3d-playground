import type { NightArrivalEntry, NightConfig, RecipeId } from './types';

export const SHIFT_LABELS = [
  { title:['街坊開檔','Neighbourhood Opening'], note:['由菠蘿包學起','Learn the counter'], icon:'🥐', goal:5 },
  { title:['糖油下午茶','Teatime Rush'], note:['西多士・凍飲','Toast & cold drinks'], icon:'🫖', goal:5 },
  { title:['雨夜繁忙場','Rainy Night Rush'], note:['堂食外賣一齊嚟','Dine-in & takeaway'], icon:'☔', goal:6 },
  { title:['上班前早餐','Breakfast Express'], note:['外賣集中出單','Takeaway bursts'], icon:'🌅', goal:6 },
  { title:['午市鑊氣','Wok Lunch'], note:['熱食・孖人枱','Wok dishes & tables'], icon:'🍳', goal:7 },
  { title:['酷熱凍飲場','Heatwave Coolers'], note:['凍飲單接住嚟','Chilled drink waves'], icon:'🧊', goal:8 },
  { title:['霓虹夜宵','Neon Supper'], note:['多人套餐・短單交替','Shared sets & quick orders'], icon:'🌃', goal:8 },
  { title:['節日晚市','Festival Service'], note:['兩輪高峰・全餐單混搭','Two peaks & full-menu mix'], icon:'🏮', goal:9 },
] as const;

const dine = (time:number, recipe:RecipeId): NightArrivalEntry => ({time,kind:'dine_in',recipe});
const take = (time:number, recipe:RecipeId): NightArrivalEntry => ({time,kind:'takeaway',recipe});
const pair = (time:number, a:RecipeId, b:RecipeId): NightArrivalEntry => ({time,kind:'group',groupItems:[a,b]});
function shift(night:number, duration:number, arrivals:NightArrivalEntry[], patience:[number,number,number,number,number]): NightConfig {
  const [preOrderPatience,orderPatience,takeawayPatience,groupPatience,checkoutPatience] = patience;
  return {night,duration,arrivals,preOrderPatience,orderPatience,takeawayPatience,groupPatience,checkoutPatience};
}

export const EXTRA_SHIFTS: NightConfig[] = [
  shift(4,150,[
    take(2,'egg_tart'),take(10,'hot_lemon_water'),dine(20,'condensed_toast'),
    take(40,'hot_milk_tea'),take(47,'corned_beef_egg'),dine(66,'pineapple_butter'),
    pair(86,'condensed_toast','yuenyeung'),take(108,'egg_tart'),take(115,'corned_beef_egg'),
    dine(134,'hot_lemon_water'),
  ],[61,89,76,110,60]),
  shift(5,176,[
    dine(2,'beef_hor_fun'),dine(12,'tomato_pork_rice'),take(26,'hot_lemon_water'),
    pair(41,'corned_beef_egg','iced_milk_tea'),dine(62,'tomato_pork_rice'),
    dine(78,'luncheon_noodles'),take(93,'beef_hor_fun'),pair(113,'curry_fishballs','lemon_cola'),
    dine(132,'tomato_pork_rice'),take(149,'hot_milk_tea'),dine(163,'egg_tart'),
  ],[62,102,98,122,58]),
  shift(6,162,[
    take(2,'red_bean_ice'),dine(10,'lemon_cola'),take(18,'iced_lemon_tea'),
    take(37,'lemon_cola'),take(45,'iced_milk_tea'),pair(62,'egg_tart','red_bean_ice'),
    dine(81,'lemon_cola'),take(97,'red_bean_ice'),dine(109,'iced_lemon_tea'),
    take(120,'pineapple_bun'),take(136,'lemon_cola'),dine(145,'red_bean_ice'),
  ],[58,87,84,111,56]),
  shift(7,188,[
    pair(2,'beef_hor_fun','yuenyeung'),take(16,'curry_fishballs'),dine(31,'french_toast'),
    pair(47,'tomato_pork_rice','hot_lemon_water'),take(60,'egg_tart'),dine(75,'corned_beef_egg'),
    pair(93,'condensed_toast','red_bean_ice'),take(108,'lemon_cola'),dine(125,'club_sandwich'),
    pair(143,'luncheon_noodles','iced_lemon_tea'),take(156,'curry_fishballs'),dine(172,'yuenyeung'),
  ],[58,99,89,119,55]),
  shift(8,205,[
    dine(2,'corned_beef_egg'),take(7,'red_bean_ice'),pair(16,'tomato_pork_rice','lemon_cola'),
    take(25,'condensed_toast'),dine(44,'club_sandwich'),take(65,'hot_lemon_water'),
    dine(82,'egg_tart'),pair(101,'beef_hor_fun','iced_milk_tea'),dine(118,'pineapple_butter'),
    take(136,'pineapple_bun'),take(151,'red_bean_ice'),dine(160,'luncheon_noodles'),
    pair(169,'french_toast','yuenyeung'),take(182,'curry_fishballs'),
    dine(194,'iced_lemon_tea'),take(199,'hot_milk_tea'),
  ],[56,103,90,128,54]),
];
