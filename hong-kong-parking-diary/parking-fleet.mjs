// Names describe visual inspirations; dimensions, handling and transmissions are gameplay design choices.
const fleet = [
  ["yaris","hatchback","Toyota Yaris 靈感小車","Toyota Yaris-inspired hatch","短車頭、收窄車尾，掉頭靈活。","Short nose and a tapered tail for nimble U-turns.",
    [3.95,1.70,1.47,2.49,.71,.68,1140,10.4,6.4], [0x64b3ec,.38,1.20,-.28,.97,.55,.65]],
  ["jazz","hatchback","Honda Jazz 靈感高頂揭背車","Honda Jazz-inspired tall hatch","高頂揭背車，車尾直，視野開揚。","Tall hatch with an upright tail and open sightlines.",
    [4.00,1.71,1.54,2.53,.74,.655,1180,10.2,6.12], [0xf2bd55,.36,1.25,-.39,1.02,.71,.68]],
  ["mx5","hatchback","Mazda MX-5 靈感開篷跑車","Mazda MX-5-inspired roadster","長車頭、低座位；入彎快，留意前角。","Long nose, low seating and quick steering; mind the front corners.",
    [3.92,1.74,1.24,2.32,.76,.66,1065,12.2,7.5], [0xd9495a,.39,.99,.20,.76,.35,.56]],
  ["model3","hatchback","Tesla Model 3 靈感快背房車","Tesla Model 3-inspired fastback","闊身快背房車，軸距長，倒車有鏡頭。","Wide fastback with a long wheelbase and reversing camera.",
    [4.72,1.88,1.43,2.84,.86,.605,1700,11.2,6.9], [0xb5abd6,.41,1.15,-.19,.97,.58,.63],[true,false]],
  ["defender","van","Land Rover Defender 靈感越野車","Land Rover Defender-inspired 4×4","高座位、方正車身，車闊要預多啲位。","Upright body and a high seat; leave room for its wider stance.",
    [4.66,1.97,1.93,2.78,.8,.58,2230,9.8,5.3], [0x83a46f,.49,1.55,-.50,1.29,.95,.82],[true,false]],
  ["alphard","van","Toyota Alphard 靈感七人車","Toyota Alphard-inspired people carrier","長軸距七人車，窄位轉彎要預多一步。","Long-wheelbase people carrier; allow an extra move in tight bays.",
    [4.95,1.86,1.91,3,.91,.56,2200,9.65,5], [0xdbcdb4,.48,1.54,-1.05,1.29,1.48,.84],[true,false]],
  ["nv200","van","Nissan NV200 靈感送貨 Van","Nissan NV200-inspired delivery van","短頭窄身，適合後巷；冇倒車鏡頭。","Short nose and a slim body for alleys, without a reversing camera.",
    [4.43,1.72,1.85,2.72,.77,.628,1480,9.7,5.45], [0x6eb9b8,.41,1.47,-.99,1.23,1.40,.84],[false,true]],
];

export function expandParkingFleet(registry) {
  const added = Object.fromEntries(fleet.map(([id,baseVehicle,nameZh,nameEn,descZh,descEn,d,k,flags=[]]) => {
    const [length,width,height,wheelbase,frontOverhang,maxSteerRad,mass,maxForwardSpeed,accelForce] = d;
    const [color,eyeX,eyeY,eyeZ,mirrorY,mirrorFront,dashY] = k;
    const [hasRearCam=false,hasReverseBeep=false] = flags;
    const mirrorX=width/2+.17;
    const rearOverhang=+(length-wheelbase-frontOverhang).toFixed(4);
    const spec={
      ...registry[baseVehicle],id,baseVehicle,nameZh,nameEn,descZh,descEn,color,
      length,width,height,wheelbase,frontOverhang,rearOverhang,maxSteerRad,mass,maxForwardSpeed,accelForce,
      maxReverseSpeed:id==="mx5"?4.8:baseVehicle==="van"?4.1:4.45,
      brakeForce:id==="mx5"?12.1:id==="model3"?11.8:baseVehicle==="van"?10.7:11.25,
      driverEye:{x:eyeX,y:eyeY,z:eyeZ},
      leftMirrorPos:{x:-mirrorX,y:mirrorY,z:-mirrorFront},rightMirrorPos:{x:mirrorX,y:mirrorY,z:-mirrorFront},
      centerMirrorPos:{x:0,y:Math.min(height-.08,eyeY+.11),z:eyeZ-.31},
      dashY,dashZ:eyeZ-.53,dashColor:0x263640,accentColor:color,hasRearCam,hasReverseBeep,
    };
    delete spec.modelPath;
    return [id,spec];
  }));
  Object.assign(registry,added);
  return added;
}
