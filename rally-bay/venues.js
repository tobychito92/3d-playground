import { harbour } from "./harbour.js";
import { garden } from "./garden.js";
import { arena } from "./arena.js";
import { resort } from "./resort.js";
import { group, batch } from "./art.js";

const places = [null, harbour, garden, arena, resort];
function build(scene, id) {
  const root = group(scene),
    g = group(root),
    animated = [];
  let seed = 32;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  places[id]({ root, g, random, animated });
  batch(g, false);
  return { root, animated };
}
export function scenery(scene) {
  const cache = new Map();
  return (t, id, theme, match, lite) => {
    if (places[id] && !cache.has(id)) cache.set(id, build(scene, id));
    for (const [key, v] of cache) {
      v.root.visible = key === id;
      if (v.root.visible) v.animated.forEach((fn) => fn(t, theme, match, lite));
    }
  };
}
