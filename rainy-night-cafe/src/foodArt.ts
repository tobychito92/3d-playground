import { SPECIALS } from './extraMenu';
// Shared visual parts keep WebGL, software 3D, and the menu recognizable.
type Part = readonly [shape:'box'|'disk'|'dot', color:number, x:number, y:number, z:number, w:number, h:number, d:number];
const p = (shape:Part[0], color:number, x:number, y:number, z:number, w:number, h:number, d:number): Part => [shape,color,x,y,z,w,h,d];
const cup = (color:number) => [p('disk',color,0,.14,0,.177,.238,.177),p('disk',0xd4f6f4,0,.26,0,.184,.015,.184)];
const bowl = (color:number) => [p('disk',color,0,.072,0,.326,.104,.326)];
const ice = p('box',0xd8f9ff,.024,.281,.018,.068,.040,.068);
const lemon = p('disk',0xffd956,-.050,.282,-.015,.082,.022,.082);
const redBean = [p('dot',0x952b40,-.04,.13,.01,.07,.05,.08),p('dot',0xc65d66,.035,.156,-.026,.063,.048,.062)];
const rice = p('dot',0xfff7db,-.025,.087,.027,.236,.13,.196);
const pork = p('box',0xbf6542,.055,.129,-.005,.144,.044,.121);
const bread = p('box',0xd0914d,0,.057,0,.21,.066,.172);
const flat = [p('box',0xd6aa5e,-.02,.133,-.013,.212,.025,.16),p('box',0xf0c67d,.016,.142,.035,.168,.024,.119)];
const visuals: Record<string, Part[]> = {
  egg_tart:[p('disk',0xc27c35,0,.062,0,.237,.079,.237),p('disk',0xffcf4c,0,.112,0,.184,.033,.184),p('dot',0xffefac,.017,.134,-.018,.081,.024,.081)],
  condensed_toast:[bread,p('box',0xf4c983,0,.097,0,.180,.018,.142),p('box',0xffeea8,-.026,.116,.02,.098,.021,.043)],
  corned_egg:[p('dot',0xffd352,0,.075,0,.178,.094,.150),p('box',0xaa5847,.031,.131,.016,.11,.024,.087)],
  corned_beef_egg:[bread,p('box',0xe0725f,0,.096,0,.177,.028,.159),p('box',0xffd35a,.01,.126,0,.182,.023,.152),p('box',0xe8b475,0,.157,0,.214,.04,.173)],
  flat_noodles:[...bowl(0x4d9c83),...flat],
  beef_hor_fun:[...bowl(0x226b5d),...flat,p('box',0x8d432d,.046,.167,-.046,.110,.025,.060),p('box',0x54a744,-.03,.176,.033,.145,.018,.028),p('box',0x74ba53,.045,.168,.053,.048,.021,.107)],
  steamed_rice:[rice],
  pork_rice_base:[rice,pork],
  tomato_pork_rice:[rice,pork,p('dot',0xd04630,.057,.16,.035,.078,.050,.066),p('dot',0xff6440,.008,.161,-.036,.074,.036,.083),p('box',0x5ca74b,.069,.16,-.053,.034,.02,.072)],
  cola_base:cup(0x58342b),
  salted_lemon_cola:[...cup(0x694138),lemon],
  lemon_cola:[...cup(0x633329),lemon,ice,p('disk',0x92bb52,.063,.309,.035,.022,.124,.022)],
  red_bean_base:[...cup(0xc4868a),...redBean],
  red_bean_ice:[...cup(0xe5a1a7),...redBean,ice,p('dot',0x9d3559,-.045,.278,-.032,.068,.046,.072),p('disk',0xdbc2fa,.055,.312,.035,.022,.113,.022)],
  hot_water:[p('disk',0xf4f4df,0,.103,0,.187,.17,.187),p('disk',0xb6d8cd,0,.19,0,.148,.014,.148),p('dot',0xf4f4df,.089,.115,0,.064,.068,.029)],
  hot_lemon_water:[p('disk',0xfff7dd,0,.099,0,.183,.165,.183),p('disk',0xf4d275,0,.187,0,.152,.02,.152),p('disk',0xffe85a,-.036,.202,-.021,.078,.015,.077),p('dot',0xfff7dd,.093,.111,0,.061,.079,.030)],
};
export function foodParts(key:string): Part[] | undefined {return visuals[key];}

const symbols: Record<string,string> = {
  egg_tart:'<path d="M3 12h18l-3 7H6z" fill="#bd7836"/><ellipse cx="12" cy="11" rx="9" ry="5" fill="#ffc75b"/><path d="M9 10h6" stroke="#fff2ba"/>',
  condensed_toast:'<path d="M6 9a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v10H6z" fill="#e5a550"/><path d="m9 14 5-4m-3 6 4-3" stroke="#fff0aa"/>',
  corned_beef_egg:'<path d="m3 17 8-12 10 12z" fill="#f0bc70"/><path d="m6 14 12 0" stroke="#b75243"/><path d="m7 11 9 0" stroke="#ffdd55"/>',
  beef_hor_fun:'<path d="M3 10h18l-3 8H6z" fill="#227858"/><ellipse cx="12" cy="10" rx="9" ry="3" fill="#bc7539"/><path d="M8 10h3m3-1h3" stroke="#98cd55"/>',
  tomato_pork_rice:'<ellipse cx="12" cy="15" rx="9" ry="5" fill="#fff7df"/><path d="M9 13c0-6 9-7 10-2 0 4-8 6-10 2z" fill="#e8553d"/><path d="M12 9l4-2" stroke="#4d8a51"/>',
  lemon_cola:'<path d="m7 7 1 13h8l1-13z" fill="#743d34"/><path d="m14 10 4-6" stroke="#96d769"/><circle cx="8" cy="7" r="3" fill="#ffdb45"/>',
  red_bean_ice:'<path d="m6 8 2 12h8l2-12z" fill="#f8b6b3"/><path d="M15 9l3-6" stroke="#ad7cc3"/><circle cx="10" cy="14" r="2" fill="#a53857"/><circle cx="14" cy="17" r="1.5" fill="#a53857"/>',
  hot_lemon_water:'<path d="M16 10h3c3 0 3 5-2 5" fill="none"/><path d="M4 9h13v5c0 3-3 5-6 5s-7-2-7-5z" fill="#fff1b3"/><path d="M9 6V4m4 2V3" stroke="#d4983d"/>',
};
const iconFamily: Record<string,string> = {
  corned_egg:'corned_beef_egg',flat_noodles:'beef_hor_fun',steamed_rice:'tomato_pork_rice',
  pork_rice_base:'tomato_pork_rice',cola_base:'lemon_cola',salted_lemon_cola:'lemon_cola',
  red_bean_base:'red_bean_ice',hot_water:'hot_lemon_water',
};
export function foodIcon(key:string): string | undefined {
  const body = symbols[iconFamily[key] ?? key];
  return body ? `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true" stroke="#31261e" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${body}</svg>` : undefined;
}

// Keep the same serving silhouette and main ingredient colour on the order
// ticket and on the player's tray, including in the software renderer.
const garnish = [
  p('box',0x4e9858,.056,.182,.025,.066,.014,.024),
  p('box',0x92bd53,-.029,.181,-.034,.023,.016,.072),
];
const strands = (color:number) => [-.075,-.04,0,.04,.075].map((z,i)=>
  p('box',color,i%2?.01:-.01,.135,z,.171+(i%2)*.034,.022,.026));
const pieces = (color:number,height:number) => [
  p('dot',color,-.055,height,.032,.119,.052,.077),
  p('dot',color,.056,height,-.036,.123,.044,.081),
  p('dot',color,.041,height,.058,.078,.037,.057),
];
const eggs = [-.046,.046].flatMap(x=>[
  p('dot',0xfffcdf,x,.127,.025,.112,.026,.107),
  p('dot',0xffbc36,x,.146,.025,.051,.035,.057),
]);
const chips = [-2,-1,0,1,2].map(i=>p('box',0xfbd260,.038*i,.063,i%2*.025,.03,.051,.201));
const cream = p('dot',0xffefc3,0,.286,0,.157,.128,.154);
const straw = p('disk',0xe47762,.057,.331,0,.014,.157,.014);
for (const [id,[,,form,color,base]] of Object.entries(SPECIALS)) {
  const tint = '#'+color.toString(16).padStart(6,'0');
  switch(form) {
    case 'hot':
      visuals[id] = [visuals.hot_lemon_water[0],visuals.hot_lemon_water[3],p('disk',color,0,.188,0,.158,.017,.158)];
      if (id==='lemon_coffee') visuals[id].push(visuals.hot_lemon_water[2]);
      symbols[id] = `<path d="M16 10h3c4 0 3 6-2 5" fill="none"/><path d="M4 9h13v6q-6 9-13 0z" fill="#fffbf0"/><ellipse cx="10.5" cy="9" rx="6.5" ry="2" fill="${tint}"/><path d="M8 4V2m5 3V3"/>`;
      break;
    case 'iced':
      visuals[id] = [...cup(color),straw,ice];
      if (id==='black_cow') visuals[id].push(cream);
      else visuals[id].push(p('dot',id==='fresh_bean'?0x962f51:0xffdd63,-.04,.277,-.021,.067,.053,.074));
      symbols[id] = `<path d="M5 7h14l-2 14H7z" fill="${tint}"/><path d="m13 10 3-7h4" fill="none"/><path d="M9 12v2m5 2v1" stroke="#f9ffff"/>`;
      break;
    case 'rice':
      visuals[id] = id.startsWith('baked_') ?
        [...bowl(0xd3b7a4),p('disk',color,0,.125,0,.29,.05,.29),...pieces(0xc1752b,.15)] :
        [rice,...pieces(color,.146),...garnish];
      if (id==='boss_set') visuals[id].push(...eggs);
      symbols[id] = `<ellipse cx="12" cy="15" rx="10" ry="5" fill="#c3e5dd"/><path d="M4 14c0-10 16-10 16 0q-8 6-16 0z" fill="#fffce1"/><ellipse cx="14" cy="10" rx="6" ry="4" fill="${tint}"/><path d="m10 9 3-3m1 5 3-3" stroke="#fff6c7"/>`;
      break;
    case 'noodles':
      visuals[id] = [...bowl(0xb9423c),...strands(base==='vermicelli'?0xfff7e0:0xffcf70),...pieces(color,.151),...garnish];
      symbols[id] = `<path d="M2 11h20q-2 9-10 9T2 11z" fill="#f9f3db"/><ellipse cx="12" cy="11" rx="10" ry="3" fill="${tint}"/><path d="m6 11 2-2 2 2 2-2 2 2" fill="none" stroke="#ffe488"/><path d="m13 8 5-6m-2 6 6-5"/>`;
      break;
    case 'snacks':
      visuals[id] = id==='fries' ? [...chips,p('box',color,.014,.113,.042,.198,.046,.036)] :
        [...pieces(color,.068),p('dot',color,0,.107,-.006,.135,.076,.091)];
      symbols[id] = id==='fries' ? '<path d="m8 13-2-9m5 7V3m5 10 2-9" stroke="#edb332" stroke-width="3"/><path d="M4 10h16l-3 11H7z" fill="#e45132"/>' :
        `<ellipse cx="12" cy="16" rx="10" ry="4" fill="#f2f6db"/><path d="M6 14C0 10 7 3 11 8c3-4 12 0 7 5l-6 3z" fill="${tint}"/>`;
      break;
    case 'bakery':
      visuals[id] = id.includes('bun') ?
        [p('dot',0xc57e31,0,.06,0,.266,.089,.191),p('box',color,0,.104,0,.264,.049,.175),p('dot',0xe7a047,0,.151,0,.249,.12,.181)] :
        [bread,p('box',color,0,.103,0,.184,.031,.147)];
      if (id==='double_egg') visuals[id].push(...eggs);
      if (id==='giant_toast') visuals[id].push(p('box',0xdf9331,0,.15,0,.21,.064,.17),p('box',0xffeb91,0,.197,0,.075,.027,.079));
      symbols[id] = `<path d="M3 13h18q0 6-4 6H7q-4 0-4-6z" fill="#cd813e"/><rect x="2" y="10" width="20" height="5" rx="2" fill="${tint}"/><path d="M3 10C4 1 20 1 21 10z" fill="#eeb063"/>`;
  }
}
Object.assign(visuals,{
  macaroni:[...bowl(0xe7e2ca),...pieces(0xf4cc68,.137)],
  vermicelli:[...bowl(0x6c939f),...strands(0xfff6e3)],
  wings:pieces(0xdf8a76,.071), battered:pieces(0xf8de8b,.067),
  egg_salad:[...bowl(0xf2dcaa),...pieces(0xffda47,.138)],
  black_coffee:visuals.lemon_coffee.slice(0,3),
  fruit:[...pieces(0xf9a43a,.09),...pieces(0xf47862,.137)],
  soda:cup(0xbfe2e6),
});
Object.assign(iconFamily,{
  macaroni:'ham_mac',vermicelli:'mustard_pork',wings:'swiss_wings',battered:'squid',
  egg_salad:'egg_bun',black_coffee:'lemon_coffee',fruit:'fruit_ice',soda:'ribena',
});
