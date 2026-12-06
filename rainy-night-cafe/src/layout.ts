import { KitchenStationId, ObstacleBox, Vec2, WalkableAreaMetrics } from './types';

/**
 * Single source of truth for the enlarged Hong Kong café geometry,
 * 9 kitchen stations, exit cash register, takeaway counters, furniture footprints,
 * lighting, and camera framing.
 * Shared across GameSimulation, WebGL CafeScene, and Canvas 2D SoftwareCafeScene.
 */

// Original café baseline (measured before expansion)
export const ORIGINAL_FLOOR = {
  width: 10.0,
  depth: 8.0,
  walkMinX: -4.55,
  walkMaxX: 4.15,
  walkMinZ: -3.45,
  walkMaxZ: 3.45,
  initialRawObstacleArea: 7.9616,
  initialExpandedObstacleArea: 17.2016,
};

// Enlarged café dimensions: 19.2m x 15.2m
export const ROOM = {
  minX: -9.6,
  maxX: 9.6,
  minZ: -7.6,
  maxZ: 7.6,
  width: 19.2,
  depth: 15.2,
  centerX: 0.0,
  centerZ: 0.0,
  wallHeight: 3.8,
};

// Player walkable clamp bounds (inset from walls)
export const WALK_BOUNDS = {
  minX: -8.85,
  maxX: 8.85,
  minZ: -6.90,
  maxZ: 6.90,
};

export const PLAYER_RADIUS = 0.32;
export const PLAYER_SPAWN: Vec2 = { x: 1.5, z: -0.6 };
export const ENTRANCE_POS: Vec2 = { x: -8.1, z: 6.3 };

// Dining tables: 4 initial + 1 upgradeable (T5)
export interface TableBlueprint {
  id: number;
  label: string;
  requiresUpgrade: boolean;
  pos: Vec2;
  halfSize: Vec2;
  seatPos: Vec2;
  seatYaw: number;
}

export const TABLE_BLUEPRINTS: TableBlueprint[] = [
  {
    id: 1,
    label: '1號枱',
    requiresUpgrade: false,
    pos: { x: -6.4, z: -4.4 },
    halfSize: { x: 0.68, z: 0.88 },
    seatPos: { x: -6.4, z: -4.98 },
    seatYaw: 0,
  },
  {
    id: 2,
    label: '2號枱',
    requiresUpgrade: false,
    pos: { x: -6.4, z: -0.4 },
    halfSize: { x: 0.68, z: 0.88 },
    seatPos: { x: -6.4, z: -0.98 },
    seatYaw: 0,
  },
  {
    id: 3,
    label: '3號枱',
    requiresUpgrade: false,
    pos: { x: -2.2, z: -4.4 },
    halfSize: { x: 0.68, z: 0.88 },
    seatPos: { x: -2.2, z: -4.98 },
    seatYaw: 0,
  },
  {
    id: 4,
    label: '4號枱',
    requiresUpgrade: false,
    pos: { x: -2.2, z: -0.4 },
    halfSize: { x: 0.68, z: 0.88 },
    seatPos: { x: -2.2, z: -0.98 },
    seatYaw: 0,
  },
  {
    id: 5,
    label: '5號枱',
    requiresUpgrade: true,
    pos: { x: -6.4, z: 3.1 },
    halfSize: { x: 0.68, z: 0.88 },
    seatPos: { x: -6.4, z: 2.52 },
    seatYaw: 0,
  },
];

// Group dining table (多人枱)
export const GROUP_TABLE_BLUEPRINT = {
  id: 'group' as const,
  label: '多人枱',
  pos: { x: -1.5, z: 3.3 } as Vec2,
  halfSize: { x: 1.15, z: 0.92 } as Vec2,
  seatPos: { x: -1.5, z: 2.70 } as Vec2,
  seatYaw: 0,
};

export interface StationBlueprint {
  id: KitchenStationId;
  label: string;
  pos: Vec2;
  halfSize: Vec2;
  facingYaw: number;
}

// 9 Kitchen Stations arranged ergonomically along back wall, right wall, and center prep island
export const STATION_BLUEPRINTS: Record<KitchenStationId, StationBlueprint> = {
  stove: {
    id: 'stove',
    label: '煮麵爐',
    pos: { x: 1.4, z: -6.2 },
    halfSize: { x: 0.60, z: 0.48 },
    facingYaw: 0,
  },
  griddle: {
    id: 'griddle',
    label: '煎板',
    pos: { x: 3.4, z: -6.2 },
    halfSize: { x: 0.66, z: 0.48 },
    facingYaw: 0,
  },
  curry: {
    id: 'curry',
    label: '咖喱鍋',
    pos: { x: 5.4, z: -6.2 },
    halfSize: { x: 0.60, z: 0.48 },
    facingYaw: 0,
  },
  bakery: {
    id: 'bakery',
    label: '麵包櫃',
    pos: { x: 7.7, z: -5.9 },
    halfSize: { x: 0.62, z: 0.56 },
    facingYaw: -Math.PI / 2,
  },
  kettle: {
    id: 'kettle',
    label: '茶壺',
    pos: { x: 8.1, z: -3.5 },
    halfSize: { x: 0.52, z: 0.60 },
    facingYaw: -Math.PI / 2,
  },
  espresso: {
    id: 'espresso',
    label: '咖啡機',
    pos: { x: 8.1, z: -1.4 },
    halfSize: { x: 0.52, z: 0.60 },
    facingYaw: -Math.PI / 2,
  },
  cup: {
    id: 'cup',
    label: '杯架',
    pos: { x: 8.1, z: 0.7 },
    halfSize: { x: 0.52, z: 0.60 },
    facingYaw: -Math.PI / 2,
  },
  ice: {
    id: 'ice',
    label: '冰櫃',
    pos: { x: 8.1, z: 2.7 },
    halfSize: { x: 0.52, z: 0.54 },
    facingYaw: -Math.PI / 2,
  },
  prep: {
    id: 'prep',
    label: '備餐板',
    pos: { x: 4.5, z: -2.2 },
    halfSize: { x: 0.74, z: 0.58 },
    facingYaw: 0,
  },
};

export const STATION_IDS: KitchenStationId[] = [
  'bakery',
  'kettle',
  'espresso',
  'cup',
  'ice',
  'stove',
  'griddle',
  'curry',
  'prep',
];

// Service counters, exit cash register, & discard bin
export const COUNTER_BLUEPRINTS = {
  exit_register: {
    id: 'exit_register' as const,
    label: '出口收銀',
    pos: { x: -3.9, z: 5.55 } as Vec2,
    halfSize: { x: 0.74, z: 0.42 } as Vec2,
    queueSlots: [
      { x: -3.9, z: 6.45 },
      { x: -4.85, z: 6.45 },
      { x: -5.8, z: 6.45 },
      { x: -6.75, z: 6.45 },
    ] as Vec2[],
  },
  packing: {
    id: 'packing' as const,
    label: '打包枱',
    pos: { x: 4.5, z: 1.3 } as Vec2,
    halfSize: { x: 0.66, z: 0.56 } as Vec2,
  },
  cashier: {
    id: 'cashier' as const,
    label: '外賣落單',
    pos: { x: 2.2, z: 4.9 } as Vec2,
    halfSize: { x: 0.92, z: 0.46 } as Vec2,
    customerSpot: { x: 2.2, z: 6.18 } as Vec2,
  },
  pickup: {
    id: 'pickup' as const,
    label: '外賣取餐',
    pos: { x: 5.6, z: 4.9 } as Vec2,
    halfSize: { x: 0.92, z: 0.46 } as Vec2,
    customerSlots: [
      { x: 5.15, z: 6.18 },
      { x: 6.05, z: 6.18 },
    ] as Vec2[],
  },
  discard: {
    id: 'discard' as const,
    label: '棄置區',
    pos: { x: -0.4, z: -6.2 } as Vec2,
    halfSize: { x: 0.42, z: 0.42 } as Vec2,
  },
};

// Fixed isometric camera framing for the enlarged 19.2m x 15.2m café
export const CAMERA_CONFIG = {
  fov: 33,
  near: 0.5,
  far: 140,
  pos: { x: 10.6, y: 18.8, z: 20.6 },
  lookAt: { x: 0.0, y: 0.5, z: 0.2 },
};

// Pendant lamp positions over each zone
export const LAMP_SPOTS: Array<{ x: number; y: number; z: number; intensity: number }> = [
  { x: -6.4, y: 4.5, z: -4.4, intensity: 4.4 },
  { x: -6.4, y: 4.5, z: -0.4, intensity: 4.4 },
  { x: -2.2, y: 4.5, z: -4.4, intensity: 4.2 },
  { x: -2.2, y: 4.5, z: -0.4, intensity: 4.2 },
  { x: -1.5, y: 4.5, z: 3.3, intensity: 4.6 },
  { x: -3.9, y: 4.5, z: 5.55, intensity: 4.4 },
  { x: 3.9, y: 4.5, z: 4.9, intensity: 4.4 },
  { x: 4.5, y: 4.5, z: -2.2, intensity: 4.4 },
  { x: 7.5, y: 4.5, z: -1.4, intensity: 4.2 },
];

export function collectStaticObstacles(extraTableUnlocked: boolean): ObstacleBox[] {
  const list: ObstacleBox[] = [];
  for (const t of TABLE_BLUEPRINTS) {
    if (!t.requiresUpgrade || extraTableUnlocked) {
      list.push({ id: `table_${t.id}`, pos: t.pos, halfSize: t.halfSize });
    }
  }
  list.push({
    id: 'group_table',
    pos: GROUP_TABLE_BLUEPRINT.pos,
    halfSize: GROUP_TABLE_BLUEPRINT.halfSize,
  });
  for (const sid of STATION_IDS) {
    const bp = STATION_BLUEPRINTS[sid];
    list.push({
      id: `station_${sid}`,
      pos: bp.pos,
      halfSize: bp.halfSize,
    });
  }
  list.push({
    id: 'counter_exit_register',
    pos: COUNTER_BLUEPRINTS.exit_register.pos,
    halfSize: COUNTER_BLUEPRINTS.exit_register.halfSize,
  });
  list.push({
    id: 'counter_packing',
    pos: COUNTER_BLUEPRINTS.packing.pos,
    halfSize: COUNTER_BLUEPRINTS.packing.halfSize,
  });
  list.push({
    id: 'counter_cashier',
    pos: COUNTER_BLUEPRINTS.cashier.pos,
    halfSize: COUNTER_BLUEPRINTS.cashier.halfSize,
  });
  list.push({
    id: 'counter_pickup',
    pos: COUNTER_BLUEPRINTS.pickup.pos,
    halfSize: COUNTER_BLUEPRINTS.pickup.halfSize,
  });
  list.push({
    id: 'discard',
    pos: COUNTER_BLUEPRINTS.discard.pos,
    halfSize: COUNTER_BLUEPRINTS.discard.halfSize,
  });
  return list;
}

export function computeWalkableMetrics(extraTableUnlocked: boolean): WalkableAreaMetrics {
  const origWalkW = ORIGINAL_FLOOR.walkMaxX - ORIGINAL_FLOOR.walkMinX;
  const origWalkD = ORIGINAL_FLOOR.walkMaxZ - ORIGINAL_FLOOR.walkMinZ;
  const origNetArea = origWalkW * origWalkD - ORIGINAL_FLOOR.initialExpandedObstacleArea;

  const newWalkW = WALK_BOUNDS.maxX - WALK_BOUNDS.minX;
  const newWalkD = WALK_BOUNDS.maxZ - WALK_BOUNDS.minZ;
  const obstacles = collectStaticObstacles(extraTableUnlocked);
  let expandedObsArea = 0;
  for (const obs of obstacles) {
    const w = (obs.halfSize.x + PLAYER_RADIUS) * 2;
    const d = (obs.halfSize.z + PLAYER_RADIUS) * 2;
    expandedObsArea += w * d;
  }
  const newNetArea = newWalkW * newWalkD - expandedObsArea;

  return {
    originalFloorWidth: ORIGINAL_FLOOR.width,
    originalFloorDepth: ORIGINAL_FLOOR.depth,
    originalFloorArea: Number((ORIGINAL_FLOOR.width * ORIGINAL_FLOOR.depth).toFixed(2)),
    originalWalkableWidth: Number(origWalkW.toFixed(2)),
    originalWalkableDepth: Number(origWalkD.toFixed(2)),
    originalWalkableNetArea: Number(origNetArea.toFixed(2)),
    newFloorWidth: ROOM.width,
    newFloorDepth: ROOM.depth,
    newFloorArea: Number((ROOM.width * ROOM.depth).toFixed(2)),
    newWalkableWidth: Number(newWalkW.toFixed(2)),
    newWalkableDepth: Number(newWalkD.toFixed(2)),
    newWalkableNetArea: Number(newNetArea.toFixed(2)),
    dimRatioX: Number((ROOM.width / ORIGINAL_FLOOR.width).toFixed(2)),
    dimRatioZ: Number((ROOM.depth / ORIGINAL_FLOOR.depth).toFixed(2)),
    walkableAreaRatio: Number((newNetArea / origNetArea).toFixed(2)),
  };
}
