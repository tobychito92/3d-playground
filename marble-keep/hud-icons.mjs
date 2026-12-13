// The two game screens have independent bindings. Keep these stable across reordering.
export const marbleKeys = Object.freeze({
  plain:"1", ember:"2", storm:"3", split:"4", frost:"5", void:"7", crit:"8", iron:"9"
});
export function marbleShortcut(event){
  if(event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.isComposing ||
     event.defaultPrevented || event.target?.isContentEditable ||
     event.target?.closest?.('input,select,textarea,[role="textbox"],[role="dialog"]')) return;
  const digit = /^(?:Digit|Numpad)(\d)$/.exec(event.code)?.[1];
  if(event.code?.startsWith('Numpad') && event.key!==digit) return;
  return Object.keys(marbleKeys).find(k=>marbleKeys[k]===digit);
}

// 40-unit silhouettes, dark contours, coloured midtones and hard highlights.
// No fonts, bitmaps, network requests or SVG paint-server IDs.
const path=(fill,d,stroke="#14172c",width=1.8)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
const line=(c,d,w=2)=>path("none",d,c,w);
const dot=(x,y,r,c,s="none")=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${s}" stroke-width="2"/>`;
const ink="#171b31", ivory="#fff5d6", gold="#ffc158", aqua="#70efe1";
const orb=(x,y,r,c)=>dot(x,y,r,c,ink)+dot(x-r*.25,y-r*.31,r*.28,"white");
const eyes=line(ink,"M16 18v3m8-3v3",2.8);
const face=dot(20,19,11,"#ffcc91",ink)+eyes;
const icons={
 plain:dot(20,20,16,"#128fa9",ink)+dot(19,17,13,aqua)+dot(14,12,4.5,"white")+line("#adfff6","M32 22q-2 7-10 9",2.6),
 ember:path("#ff672e","M18 2Q34 10 34 23A14 14 0 1 1 6 23L10 12l3 6Q21 12 18 2Z")+path("#ffe365","M20 13Q32 28 23 33Q12 37 12 25L17 28Z","none")+dot(20,30,3,ivory),
 storm:path("#b986ff","M22 2L4 24h13l-4 14L36 14H23l6-12Z")+path("#fff1a5","M21 7L10 21h11l-3 9 12-13H19Z","none"),
 split:line("#a3ffdf","M20 29V17L9 10M20 17l11-7",4)+orb(10,10,7,aqua)+orb(30,10,7,aqua)+orb(20,29,9,"#86f7a6"),
 frost:[0,60,120].map(deg=>`<g transform="rotate(${deg} 20 20)">`+line("#97eaff","M20 3v34M14 7l6 6 6-6M14 33l6-6 6 6",3.3)+"</g>").join("")+dot(20,20,4,"white"),
 void:dot(20,20,15,"#7034b4",ink)+dot(20,20,9,ink)+line("#ecabff","M5 24C-4 37 38 23 37 13Q37 11 32 12M8 16Q11 5 24 8",3)+dot(29,6,3,ivory),
 crit:path("#ff8c30","M17 3l5 9 12-5-4 11 8 5-12 3-5 12-4-10-13 4 6-12-8-5 13-2Z")+path("#fff596","M21 8l-8 12 6 9 8-12Z"),
 iron:path("#8896af","M4 12l16-9 16 9v17l-16 9-16-9Z")+path("#edf4ff","M4 12l16 8 16-8L20 3Z")+path("#515f7c","M20 20l16-8v17l-16 9Z")+line(ivory,"M10 20v6l5 3",3),
 scout:path("#e85732","M25 14Q35 13 37 3Q25 2 21 9L15 6l-3 10Z")+path("#db5639","M6 20L2 33l13-3 5 7 12-4-1-12Z")+face+path("#eb7043","M6 19Q9-2 26 8l8 9-8-2-5-3-9 6Z")+line(gold,"M10 28l11 5 10-6",3)+line(ivory,"M2 17h5M1 23h5"),
 shield:path("#61a3d9","M20 2Q10 8 4 7v11q1 12 16 20 15-8 16-20V7Q29 8 20 2Z")+path("#27588d","M20 8l11 4q1 12-11 20Z","none")+line(ivory,"M9 12l11-5 11 5M20 9v22",2.5)+path(gold,"M20 10l7 8-7 8-7-8Z"),
 war_drummer:path("#db5046","M5 16h30v14Q20 40 5 30Z")+line(gold,"M6 29l5-9 5 13 5-12 5 12 5-13 3 9",2.5)+path(ivory,"M5 16a15 6 0 1 0 30 0a15 6 0 1 0-30 0")+line("#865122","M5 5l12 10M35 5L23 15",3)+dot(5,5,3.6,gold,ink)+dot(35,5,3.6,gold,ink),
 golem:path("#746297","M1 31l3-10 9-5h15l8 6 3 11-12 4-7-5-8 5Z")+path("#b199dd","M7 11l8-8h12l6 8-3 15-10 5-10-5Z")+path("#55446f","M9 13l11 4 12-4-3 12-9 5-9-5Z","none")+line(gold,"M13 18l4 2m6 0 4-2",3)+line("#ecdfff","M12 11l5-5h7"),
 medic:path("#359578","M5 36l5-12h20l5 12Z")+face+path("#edffe9","M7 17L5 6Q20 0 35 6l-2 11Z")+line("#168362","M20 6v8m-4-4h8",3.5)+line(ivory,"M13 29l7 6 7-6",3),
 tide_crab:line("#ff8754","M12 27l-6-1-3 5m11 0-4 1-1 4m19-9 6-1 3 5m-11 0 4 1 1 4",3)+path("#fa6746","M12 22Q0 20 3 5l5 7 5-6 2 14m13 2Q40 20 37 5l-5 7-5-6-2 14")+path("#ff9d63","M8 23Q20 8 32 23l-4 9H12Z")+dot(15,21,3,ivory,ink)+dot(25,21,3,ivory,ink),
 tunnel_miner:path("#854db1","M5 36l5-12h20l5 12Z")+face+path(gold,"M5 17l3-2Q8 4 20 4t12 11l3 2Z")+dot(20,11,5,ivory,ink)+line("#a46c43","M24 36l9-16",4)+path("#ceddea","M23 19q15-3 15 11l-6-6Z"),
 forge_carrier:path("#f66336","M6 25Q3 16 9 8l3 7L22 1l1 11 7-5q8 9 3 19Z")+path("#634458","M4 19l16-6 16 6-4 16H8Z")+path("#ff853c","M10 23l10-4 10 4-2 8H12Z")+line("#562b33","M17 22v10m6-10v10",3)+line(gold,"M20 8l-4 6",3)
};
export function hudIcon(kind){
  return `<svg aria-hidden="true" focusable="false" viewBox="0 0 40 40" width="36" height="36" stroke-linecap="round" stroke-linejoin="round">${icons[kind]}</svg>`;
}
