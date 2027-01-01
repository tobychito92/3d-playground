import * as T from "three";
import {
  group,
  rod,
  orb,
  shape,
  batch,
  pi,
  cream,
  ink,
  texture,
} from "./art.js";
import noon from "./assets/day.webp";
import sunset from "./assets/sunset.webp";
import night from "./assets/night.webp";
export const panoramas = [noon, sunset, night];
export const skies = ["晴空", "日落", "夜賽"];
// Cylindrical environment for the distant capes. Sample the panorama just
// above the waterline for reflections on a separate world-space sea surface.
const vertexShader = `
 varying vec3 world;
 void main(){
   world=(modelMatrix*vec4(position,1.)).xyz;
   gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
 }`;
const fragment = `
 varying vec3 world;
 uniform sampler2D panorama;
 float azimuth(vec3 r){
   float x=atan(r.x,-r.z)/1.59+.5;
   return 1.-abs(1.-abs(x));
 }`;
const skyShader =
  fragment +
  `
 void main(){
   vec3 ray=normalize(world-cameraPosition);
   vec2 q=vec2(azimuth(ray), .204+asin(ray.y)/.55);
   gl_FragColor=texture2D(panorama,q);
   #include <colorspace_fragment>
 }`;
const waterShader =
  fragment +
  `
 uniform float time;
 uniform sampler2D waves;
 uniform vec3 deep;
 uniform vec3 shoal;
 uniform vec3 spark;
 uniform float source;
 uniform float venue;
 void main(){
   vec3 ray=normalize(world-cameraPosition);
   vec2 p=world.xz*vec2(.044,.18);
   vec2 a=texture2D(waves,p+vec2(.012,.038)*time).rg-.5;
   vec2 b=texture2D(waves,p*2.4+vec2(.016,-.051)*time).gb-.5;
   float micro=sin(p.y*28.+time*1.8+sin(p.x*30.+time))*0.11;
   float ripple=a.x+.54*b.x+micro;
   float x=azimuth(ray);
   float d=clamp((-ray.y-.023)*4.,0.,1.);
   vec3 sea=mix(deep,shoal,smoothstep(.07,.92,d+.16*ripple));
   vec3 ref=texture2D(panorama,vec2(x+.009*(a.y+b.y),.214+.37*abs(ray.y+.15*ripple))).rgb;
   vec3 base=texture2D(panorama,vec2(x,.16-.1*d+.02*ripple)).rgb;
   float glitter=pow(max(0.,1.-abs(source-x+.09*b.y)*4.75),6.);
   vec3 rgb=mix(base,sea,smoothstep(.0,.69,d)*.94);
   rgb=mix(rgb,ref,.14+.19*ripple);
   rgb+=spark*(.016+.24*glitter)*smoothstep(.09,.3,ripple);
   rgb+=spark*(.25+1.65*glitter)*smoothstep(.41,.55,ripple);
   if(venue==1.){
     // Stretch the city lights into the wakes. Keep the near water dark.
     float col=ray.x*42.+.49*ripple+.21*a.y;
     vec3 tint=mix(vec3(.08,.74,1.),vec3(1.,.49,.12),smoothstep(-.7,.7,cos(col*.84)));
     float lights=pow(max(0.,sin(3.4*col)+.64*ripple),5.);
     rgb+=tint*.21*lights*(1.-.85*d);
   }else if(venue==2.){
     rgb=mix(rgb,sea*vec3(.59,.68,.58),.67);
   }
   gl_FragColor=vec4(rgb,1.);
   #include <colorspace_fragment>
 }`;
function sailing(g, scale, color, x, z) {
  const boat = group(g, x, -0.68, z);
  boat.scale.setScalar(scale);
  orb(boat, cream, 0, 0.03, 0, 1.36, 0.27, 0.44, 16);
  orb(boat, ink, 0, 0.04, 0, 1.38, 0.13, 0.455, 16);
  orb(boat, 0xfff7d3, -0.2, 0.223, 0.02, 0.59, 0.19, 0.28);
  rod(boat, cream, [0, 0.04, 0], [0, 3.22, 0], 0.03, 0.016);
  rod(boat, 0x66334c, [-1.15, 0.5, 0.02], [1.13, 0.5, 0.02], 0.018);
  for (let s of [-1, 1]) {
    const sail = (u, v) => [
      s * (0.04 + (1 - v) * u * (s < 0 ? 1.14 : 1)),
      0.53 + (s < 0 ? 2.56 : 2.2) * v,
      0.02 + Math.sin(u * pi) * 0.22 * (1 - v),
    ];
    for (let j = 0; j < 8; j++) {
      let pos = [];
      for (let i = 0; i < 4; i++) {
        const l = i / 4,
          r = (i + 1) / 4,
          t = (j + 1) / 8,
          b = j / 8;
        pos.push(
          ...sail(l, b),
          ...sail(l, t),
          ...sail(r, b),
          ...sail(r, b),
          ...sail(l, t),
          ...sail(r, t),
        );
      }
      const geo = new T.BufferGeometry();
      geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
      geo.computeVertexNormals();
      shape(
        boat,
        s === 1 ? cream : j === 2 || j === 5 ? cream : color,
        geo,
        0,
        0,
        0,
      );
    }
  }
  batch(boat, false);
  return boat;
}
export function seascape(scene, rng) {
  const load = new T.TextureLoader();
  const textures = panoramas.map((url) => {
    let map = load.load(url);
    map.colorSpace = T.SRGBColorSpace;
    return map;
  });
  const noise = texture(256, 256, (c, w, h) => {
    const img = c.createImageData(w, h);
    for (let i = 0; i < img.data.length; i += 4) {
      img.data[i] = rng() * 255;
      img.data[i + 1] = rng() * 255;
      img.data[i + 2] = rng() * 255;
      img.data[i + 3] = 255;
    }
    c.putImageData(img, 0, 0);
  });
  noise.colorSpace = T.NoColorSpace;
  noise.wrapS = noise.wrapT = T.RepeatWrapping;
  const uniforms = {
    panorama: { value: textures[0] },
    time: { value: 0 },
    waves: { value: noise },
    deep: { value: new T.Color() },
    shoal: { value: new T.Color() },
    spark: { value: new T.Color() },
    source: { value: 0.5 },
    venue: { value: 0 },
  };
  const sky = new T.Mesh(
    new T.SphereGeometry(90, 32, 16),
    new T.ShaderMaterial({
      vertexShader,
      fragmentShader: skyShader,
      uniforms,
      side: T.BackSide,
      depthWrite: false,
    }),
  );
  sky.renderOrder = 9;
  const water = new T.Mesh(
    new T.PlaneGeometry(164, 104),
    new T.ShaderMaterial({
      vertexShader,
      fragmentShader: waterShader,
      uniforms,
    }),
  );
  water.rotation.x = -pi / 2;
  water.position.set(0, -0.68, -32);
  water.renderOrder = 8;
  scene.add(sky, water);
  const boats = [
    sailing(scene, 1, 0xff6738, -7.8, -21),
    sailing(scene, 0.62, 0x00beda, 6.22, -25),
    sailing(scene, 0.53, 0xffad28, 10, -21),
    sailing(scene, 0.56, 0xff7758, -3.41, -39),
  ];
  const flock = Array.from({ length: 5 }, (_, i) => {
    const bird = group(scene);
    for (const s of [1, -1]) {
      const wing = group(bird);
      rod(wing, cream, [0, 0, 0], [s * 0.28, 0.1, 0], 0.023, 0.035, 5);
      rod(
        wing,
        cream,
        [s * 0.28, 0.1, 0],
        [s * 0.55, -0.034, 0.05],
        0.035,
        0.002,
        5,
      );
      batch(wing, false);
    }
    bird.scale.setScalar(0.62 + 0.19 * rng());
    return bird;
  });
  let theme = -1;
  return (t, light, cam, venue) => {
    if (theme !== light) {
      theme = light;
      uniforms.panorama.value = textures[light];
      uniforms.deep.value.setHex([0x137eb1, 0x573e79, 0x061944][light]);
      uniforms.shoal.value.setHex([0x09cfca, 0xba6b71, 0x0d4983][light]);
      uniforms.spark.value.setHex([0xffffff, 0xffcc6f, 0x7fcaff][light]);
      uniforms.source.value = [0.38, 0.594, 0.39][light];
    }
    sky.position.copy(cam.position);
    uniforms.time.value = t;
    uniforms.venue.value = venue;
    boats.forEach((o, i) => {
      o.visible = venue === 0;
      o.rotation.z = 0.046 * Math.sin(t * 0.81 + i);
      o.position.y = -0.68 + 0.054 * Math.sin(t * 1.28 + 2 * i);
      o.rotation.y = 0.21 * Math.sin(i + t * 0.061);
    });
    flock.forEach((o, i) => {
      o.visible = light !== 2 && venue !== 3;
      o.position.set(
        -6 + i * 0.94 + Math.sin(t * 0.074) * 14,
        4 + Math.abs(i - 2) * 0.41 + Math.sin(t * 0.66 + i) * 0.22,
        -33 - i * 0.83,
      );
      o.children.forEach(
        (w, k) => (w.rotation.z = Math.sin(t * 4.9 + i) * 0.36 * (k ? 1 : -1)),
      );
    });
  };
}
