import { MathUtils } from "three";
const { clamp, smoothstep } = MathUtils;
export const swingTime = 0.38;

// The two renderers use the same ball-relative stroke path. Coordinates
// are player-local, so a right-handed backhand also mirrors on the far side.
export function strokePose(p) {
  const f = clamp(p.swing / swingTime, 0, 1);
  const strike = smoothstep(f, 0.24, 0.94);
  const block = p.volley && p.type !== "smash";
  const follow =
    f > 0 && f < 1
      ? Math.sin((1 - f) * Math.PI) * (block ? 0.52 : 0.74 + 0.26 * p.pace)
      : 0;
  const bx = p.side * p.reach.x,
    y = p.reach.y,
    bz = p.side * p.reach.z;
  const side = bx < -0.07 ? -1 : 1;
  const slam = p.type === "smash" ? f : 0;
  const across = p.type === "spin" ? 0.32 : p.type === "dink" ? 0.066 : 0.164;
  const lift = Math.max(
    0.506 - y,
    slam
      ? -0.53
      : p.type === "slice"
        ? -0.26
        : p.type === "top"
          ? 0.49
          : p.type === "lob"
            ? 0.395
            : 0.185,
  );
  const lunge = smoothstep(Math.hypot(bx, bz), 0.76, 1.44) * strike;
  const takeoff = smoothstep(y, 1.72, 2.38) * strike;
  const low = Math.max(0, 0.85 - y) * strike;
  const tx = bx - side * follow * across,
    ty = y + lift * follow,
    tz = bz - (0.197 + 0.21 * slam) * follow;
  return {
    f,
    follow,
    strike,
    bx,
    bz,
    y,
    side,
    slam,
    low,
    lunge,
    takeoff,
    tx,
    ty,
    tz,
  };
}
