import * as T from "three";
import { batch, texture } from "./art.js";

// Distant illuminated architecture doesn't need a separate material for
// each lamp. Combine solid lamp meshes, and billboard just their soft falloff.
export function lit(group) {
  const o = batch(group, false);
  o.material.dispose();
  o.material = new T.MeshBasicMaterial({
    vertexColors: true,
    side: T.DoubleSide,
    fog: false,
  });
  return o;
}
export function halos(root, points, color, radius) {
  const tex = texture(96, 96, (c) => {
    const g = c.createRadialGradient(48, 48, 0, 48, 48, 48);
    for (const [stop, alpha] of [
      [0, 0.85],
      [0.13, 0.4],
      [0.43, 0.11],
      [1, 0],
    ])
      g.addColorStop(stop, "rgba(255,255,255," + alpha + ")");
    c.fillStyle = g;
    c.fillRect(0, 0, 96, 96);
  });
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(points.flat(), 3));
  const glow = new T.Points(
    geo,
    new T.PointsMaterial({
      size: radius,
      color,
      map: tex,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
    }),
  );
  root.add(glow);
  return glow;
}
export function ridge(g, random, z, y, h, color) {
  const data = [],
    indices = [];
  for (let i = 0; i <= 86; i++) {
    const x = i - 43,
      u = i / 86;
    const top =
      y +
      h *
        (0.56 +
          0.31 * Math.sin(u * 27) +
          0.12 * Math.sin(u * 74) +
          0.14 * random());
    data.push(x, -1, z, x, top, z);
    const k = i * 2;
    if (k) indices.push(k - 2, k, k + 1, k - 2, k + 1, k - 1);
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(data, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  g.add(new T.Mesh(geo, new T.MeshLambertMaterial({ color })));
}
