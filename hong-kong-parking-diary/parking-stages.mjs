// Twelve new playable layouts that reuse the existing Hong Kong environments.
// Coordinates are metres. Heading zero points toward -Z (same as driving physics).
const H = Math.PI / 2, P = Math.PI;
const pose = (x, z, yaw=0) => ({ x,z,yaw });
const bay = (x,z,yaw,width,length,code,anyDirection=false) => ({
  ...pose(x,z,yaw), width,length, labelZh: code+" 車位", labelEn: "BAY "+code, anyDirection
});
const obs = (kind,x,z,width,length,height,yaw=0,more={}) => ({
  kind,...pose(x,z,yaw),width,length,height,...more
});
const cone=(x,z)=>obs("cone",x,z,.48,.48,.54);
const pillar=(x,z,h=3.2)=>obs("pillar",x,z,.68,.68,h);
const rail=(x,z,l)=>obs("railing",x,z,.22,l,1.03);
const car=(x,z,yaw,color=0x426576)=>obs("npc_car",x,z,1.78,4.44,1.53,yaw,{npcModel:"sedan",color});
const crate=(x,z,yaw=0)=>obs("container",x,z,2.45,6.1,2.6,yaw,{color:0x8b5639});
const rows = [
  { base:"lok_fu_1", zh:"地庫左倒 L 位", en:"Basement Left Reverse", 
    bz:"先駛過車位，向左倒入柱後嘅 L 位。留意轉彎時右邊車頭。", be:"Pass the slot, then reverse left behind the pillars. Watch the right front corner as you swing.", 
    spawn:pose(.3,6.8), bay:bay(-4.7,-.8,-H,2.65,5.65,"C-04"),
    keep:/wall/, add:[pillar(-1.7,-3.1),pillar(-1.7,1.8),car(-4.6,-4.1,-H),car(-4.5,2.65,-H,0x856a70)] },
  { base:"lok_fu_2", zh:"地庫盡頭三手調頭", en:"Basement Dead-End Turn",
    bz:"雪糕筒封咗直路，喺盡頭調頭，再車頭向外泊入 C-18。", be:"Cones close the through lane. Turn at the dead end, then leave the nose facing out in C-18.",
    spawn:pose(-1.8,-5.9,P), bay:bay(4.3,3.6,H,2.72,5.35,"C-18"),
    keep:/wall/, add:[cone(-5.7,3.3),cone(-3.8,3.3),car(4.6,.4,H),car(4.6,6.65,H,0x8d5446),pillar(2.0,-1.55)] },
  { base:"west_kowloon_1", zh:"海濱反向斜位", en:"Waterfront Reverse Angle",
    bz:"斜格朝向海邊，先越過入口，再用倒車鏡對齊兩條斜線。", be:"Pass the mouth of the seaward bay, then use your mirrors to reverse between its diagonal lines.",
    man:"diagonal", spawn:pose(-2.4,8), bay:bay(4.55,1,.99,2.77,5.75,"W-19"),
    keep:/curb|rail/,add:[car(4.45,-3.1,.99),car(4.45,5.3,.99,0xaa704d),cone(-4.4,1.3)] },
  { base:"west_kowloon_2", zh:"海旁活動臨時位", en:"Promenade Event Bay",
    bz:"沿臨時雪糕筒通道入場，可選車頭或車尾先入位。", be:"Follow the temporary cone corridor into the lot. Either parking direction is accepted.",
    man:"straight", spawn:pose(-1.5,9.5), bay:bay(3.9,-6.55,-.44,3.0,6.05,"EV-02",true),
    keep:/curb|rail/, add:[cone(-3.1,5.2),cone(-2.5,2.7),cone(1.45,5.2),cone(2.05,2.7),car(5.65,1.45,-.44),cone(6.8,-5.2)] },
  { base:"sham_shui_po_1", zh:"深水埗右邊 S 位", en:"Sham Shui Po Right Curb",
    bz:"今次泊右邊咪錶位，預留左邊車頭擺幅，再倒入兩車之間。", be:"Parallel park along the right curb. Leave room for the nose to swing left while backing between the cars.",
    spawn:pose(.1,-4.4), bay:bay(3.02,.45,0,2.38,5.95,"M-16"),
    keep:/curb/, add:[car(3.02,-5.15,0),car(3.02,5.9,0,0x7c5461),car(-3.22,5.5,P)] },
  { base:"sham_shui_po_2", zh:"夜市街邊短位", en:"Night Market Short Slot",
    bz:"避開對面圍住嘅工程雪糕筒，再泊入夜市旁短位。", be:"Watch the work-zone cones across the road before backing into the short night-market slot.",
    spawn:pose(.4,-6.8), bay:bay(-3.05,1.3,0,2.28,5.4,"M-22"),
    keep:/curb/, add:[car(-3.1,-3.9,0),car(-3.1,6.38,0,0x8c795c),cone(3.13,-2.45),cone(2.78,.2),cone(3.13,3.0)] },
  { base:"sai_ying_pun_1", zh:"斜街反向平行泊", en:"Reverse-Facing Hill Slot",
    bz:"沿斜街低速調位，車頭跟指定方向。停定後拉手掣，唔好溜後。", be:"Set up slowly on the slope, follow the indicated heading, and secure the handbrake without rolling.",
    spawn:pose(.25,6.35,P), bay:bay(2.9,-1.4,P,2.43,5.85,"H-07"),
    keep:/curb/, add:[car(2.85,4.02,P),car(2.85,-7.2,P,0x8e654d),cone(-3.35,.3)] },
  { base:"sai_ying_pun_2", zh:"坡頂斜角卸貨", en:"Crest Delivery Angle",
    bz:"駛過路旁貨車再轉入坡頂斜角貨位，泊定前留意車尾。", be:"Pass the roadside van, then angle into the delivery bay at the crest. Mind your rear corner.",
    spawn:pose(-1.85,8.5), bay:bay(2.15,-5.25,-.32,2.85,5.85,"H-12"),
    keep:/curb/, add:[car(2.68,2.42,0,0x84676c),cone(-3.3,.7),cone(-3.1,-1.1),cone(3.74,-9.1)] },
  { base:"kowloon_city_1", zh:"小巴尾入備用坑", en:"Minibus Reverse Holding Berth",
    bz:"喺疏導區先對正，車尾向站牌慢慢倒入備用坑。", be:"Line up in the staging area and back the minibus toward the sign into the holding berth.",
    spawn:pose(3.2,9.0,P), bay:bay(1.8,-2.4,P,3.05,7.85,"MB-03"),
    add:[rail(3.9,-3.5,8.4),rail(-.35,-4.5,6.5),pillar(5,-7.9,5),pillar(-6.3,-7.3,5),cone(-3.6,4.75)] },
  { base:"kowloon_city_2", zh:"雙層巴分隔島入坑", en:"Double-Decker Island Approach",
    bz:"沿安全島一側轉入外側長坑，記住雙層巴士轉彎掃過嘅範圍較大。", be:"Use the outside of the safety island to line up with the long berth. Leave room for the double-decker’s swing.",
    spawn:pose(4.5,12.6,0), bay:bay(5.6,-4.8,0,3.55,12.25,"BB-04"),
    add:[rail(3.24,-3.2,13.2),rail(8,-5.2,9.9),pillar(-6.4,-8,5),pillar(-6.4,2.7,5),
      obs("curb",5.6,-11.55,3.7,.54,.3),cone(2.4,7.8),cone(2.6,10.1)] },
  { base:"kwai_chung_1", zh:"葵涌西面卸貨台", en:"Kwai Chung West-Side Dock",
    bz:"貨台喺左邊，沿貨櫃間空地拉直車身，再倒入卸貨台。", be:"The dock is to the left. Use the open space between containers to straighten up before reversing.",
    spawn:pose(3.2,-5.4,0), bay:bay(-5.2,4.1,-H,3.57,9.6,"DK-09"),
    bounds:{minX:-11.6,maxX:11.2,minZ:-16,maxZ:16.5},
    add:[obs("dock",-12.75,2.6,2.3,20.8,1.25),crate(-6,-.28,-H),crate(-6,8.62,-H),crate(10,-8.9),cone(4.8,9.6)] },
  { base:"kwai_chung_2", zh:"貨櫃轉角斜線位", en:"Container Corner Slant",
    bz:"先沿雪糕筒轉過貨櫃角，然後對準斜位。兩個方向都可以。", be:"Round the container corner by following the cones, then line up on the slant. Either heading counts.",
    spawn:pose(-4.8,11.3), bay:bay(3.15,-4.4,.31,3.75,10.15,"DK-12",true),
    add:[crate(-7.75,-3.9),crate(8.4,-6.1),crate(4,-13.75,H),cone(-2.35,5.4),cone(-1.9,3.2),cone(6.2,3.7)] },
];

// Each set is specific to the layout; being in the same vehicle class is not enough
// to qualify if the model cannot reasonably fit or negotiate the approach.
const vehiclePlans = [
  ["jazz", "hatchback","van","yaris","mx5"],
  ["mx5", "hatchback","van","yaris","nv200"],
  ["model3", "hatchback","van","defender","mx5"],
  ["alphard", "hatchback","van","model3","defender"],
  ["yaris", "hatchback","van","jazz","mx5"],
  ["mx5", "hatchback","yaris","jazz"],
  ["jazz", "hatchback","van","mx5","yaris"],
  ["nv200", "hatchback","van","alphard","defender"],
  ["minibus", "van","hatchback","alphard","nv200","model3"],
  ["bus", "minibus","alphard","defender","nv200"],
  ["truck", "minibus","van","nv200","defender","alphard"],
  ["truck", "minibus","nv200","defender","alphard"],
];

export function extraParkingStages(original) {
  return rows.map((row, i) => {
    const base = original.find(ch => ch.id === row.base);
    if (!base) throw new Error("Missing parking environment: " + row.base);
    const id = base.locationId + "_" + (3 + i%2);
    const number = 13 + i;
    const [defaultVehicle,...alternates] = vehiclePlans[i];
    const template = base.signs[0];
    const sign = { ...template, textZh: row.bay.labelZh + " · " + row.zh, textEn: row.bay.labelEn + " · " + row.en };
    // Reposition the berth signs to their new front stops rather than the old berth location.
    if (base.locationId === "kowloon_city") { sign.x = row.bay.x; sign.z = row.bay.z - row.bay.length*.5 - .65; }
    if (id === "kwai_chung_3") { sign.x = -11.56; sign.z = row.bay.z; sign.yaw = H; }
    return {
      ...base, id,index:number, titleZh:row.zh,titleEn:row.en,briefZh:row.bz,briefEn:row.be,
      manoeuvre:row.man ?? base.manoeuvre, spawn:{...row.spawn},bay:{...row.bay},
      lotBounds:{...(row.bounds ?? base.lotBounds)},
      defaultVehicle, allowedVehicles:[defaultVehicle,...alternates],
      obstacles:[...base.obstacles.filter(o => row.keep?.test(o.id)),...row.add].map((o,j)=>({...o,id:id+"_"+j})),
      signs:[sign,...base.signs.slice(1).map(s=>({...s}))],
    };
  });
}
