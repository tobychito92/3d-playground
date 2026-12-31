import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
export const cream = 0xfffcf2,
  ink = 0x102343,
  lime = 0xdfff31,
  pi = Math.PI;
export function group(parent, x = 0, y = 0, z = 0) {
  const g = new T.Group();
  parent.add(g);
  g.position.set(x, y, z);
  return g;
}
const mats = new Map();
export function shape(p, c, g, x, y, z) {
  if (!mats.has(c)) mats.set(c, new T.MeshLambertMaterial({ color: c }));
  const o = new T.Mesh(g, mats.get(c));
  o.position.set(x, y, z);
  p.add(o);
  return o;
}
export const box = (p, c, x, y, z, w, h, d, r = 0) =>
  shape(
    p,
    c,
    r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d),
    x,
    y,
    z,
  );
export function orb(p, c, x, y, z, w, h = w, d = w, n = 12) {
  const o = shape(
    p,
    c,
    new T.SphereGeometry(1, n, Math.ceil(n * 0.68)),
    x,
    y,
    z,
  );
  o.scale.set(w, h, d);
  return o;
}
export function rod(p, c, a, b, r, s = r, n = 12) {
  const start = new T.Vector3(...a),
    end = new T.Vector3(...b),
    dir = end.clone().sub(start);
  const m = shape(
    p,
    c,
    new T.CylinderGeometry(s, r, dir.length(), n),
    ...start.lerp(end, 0.5).toArray(),
  );
  m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), dir.normalize());
  return m;
}
export function texture(w, h, paint) {
  let cv = document.createElement("canvas");
  cv.width = w;
  cv.height = h;
  paint(cv.getContext("2d"), w, h);
  let map = new T.CanvasTexture(cv);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}
export function label(p, map, x, y, z, w, h) {
  let o = new T.Mesh(
    new T.PlaneGeometry(w, h),
    new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false }),
  );
  p.add(o);
  o.position.set(x, y, z);
  return o;
}
// Batch rigid colored geometry in the parent's coordinates.
export function batch(p, cast = true) {
  const shapes = [];
  p.updateWorldMatrix(true, true);
  let inv = p.matrixWorld.clone().invert();
  p.traverse((o) => {
    if (!o.isMesh) return;
    let g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    g.applyMatrix4(inv.clone().multiply(o.matrixWorld));
    g.deleteAttribute("uv");
    let count = g.attributes.position.count,
      cols = new Float32Array(count * 3);
    for (let j = 0; j < count; j++) o.material.color.toArray(cols, j * 3);
    g.setAttribute("color", new T.BufferAttribute(cols, 3));
    shapes.push(g);
  });
  p.clear();
  let mesh = new T.Mesh(
    mergeGeometries(shapes),
    new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }),
  );
  mesh.castShadow = cast;
  mesh.receiveShadow = false;
  p.add(mesh);
  return mesh;
}

// Elliptical rings, in metres. Interpolate smooth normals around the seam
// without needing an external model or a second skeleton for each outfit.
export function loft(p, c, rings, n = 24) {
  const pos = [],
    indices = [];
  rings.forEach(([y, w, d, z = 0, x = 0], j) => {
    for (let i = 0; i < n; i++) {
      let a = (i * pi * 2) / n;
      pos.push(x + w * Math.sin(a), y, z + d * Math.cos(a));
      if (j > 0) {
        let u = n * j + i,
          v = n * j + ((i + 1) % n);
        indices.push(u - n, v - n, u, u, v - n, v);
      }
    }
  });
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  return shape(p, c, g, 0, 0, 0);
}
export function softShadow(scene, width, depth, strength) {
  const m = label(
    scene,
    texture(64, 64, (c) => {
      const fade = c.createRadialGradient(32, 32, 0, 32, 32, 31);
      fade.addColorStop(0, "rgba(3,17,47,1)");
      fade.addColorStop(0.47, "rgba(3,17,47,.58)");
      fade.addColorStop(1, "rgba(3,17,47,0)");
      c.fillStyle = fade;
      c.fillRect(0, 0, 64, 64);
    }),
    0,
    0.006,
    0,
    width,
    depth,
  );
  m.rotation.x = -pi / 2;
  m.material.opacity = strength;
  return m;
}
