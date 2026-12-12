import type * as THREE from 'three';
import type { ExtraRecipeId, ExtraIntermediateId, ExtraOptionId } from './extraMenu';

export type RecipeId = BaseRecipeId | ExtraRecipeId;

export type BaseRecipeId =
  | 'pineapple_bun'
  | 'pineapple_butter'
  | 'hot_milk_tea'
  | 'iced_milk_tea'
  | 'iced_lemon_tea'
  | 'yuenyeung'
  | 'luncheon_noodles'
  | 'french_toast'
  | 'club_sandwich'
  | 'curry_fishballs';

export type IntermediateId = BaseIntermediateId | ExtraIntermediateId;

export type BaseIntermediateId =
  | 'brewed_tea'
  | 'cold_milk_tea_base'
  | 'lemon_tea_base'
  | 'tea_with_coffee'
  | 'boiled_noodles'
  | 'noodle_bowl'
  | 'egg_bread'
  | 'fried_toast'
  | 'toasted_bread'
  | 'assembled_sandwich'
  | 'simmered_fishballs';

export type KitchenStationId =
  | 'bakery'
  | 'kettle'
  | 'espresso'
  | 'cup'
  | 'ice'
  | 'stove'
  | 'griddle'
  | 'curry'
  | 'prep';

export type Language = 'zh-HK' | 'en';

export type CounterSpotId = 'cashier' | 'packing' | 'pickup' | 'discard' | 'exit_register';

export type StationOptionId = BaseStationOptionId | ExtraOptionId;

export type BaseStationOptionId =
  | 'take_bun'
  | 'brew_tea'
  | 'pull_coffee'
  | 'pour_hot_tea'
  | 'pour_cold_tea'
  | 'mix_yuenyeung'
  | 'ice_milk_tea'
  | 'ice_lemon_tea'
  | 'boil_noodles'
  | 'simmer_fishballs'
  | 'toast_bread'
  | 'fry_luncheon_egg'
  | 'fry_french_toast'
  | 'dip_egg_bread'
  | 'butter_bun'
  | 'muddle_lemon'
  | 'scoop_noodles'
  | 'plate_syrup'
  | 'assemble_club'
  | 'slice_club'
  | 'skewer_fishballs';

export type LocalizedParamValue =
  | string
  | number
  | { recipe: RecipeId }
  | { intermediate: IntermediateId }
  | { intermediateHint: IntermediateId }
  | { held: HeldItem }
  | { tableId: number };

export type LocalizedText =
  | { kind: 'key'; key: string; params?: Record<string, LocalizedParamValue> }
  | { kind: 'group_order_pair'; items: [RecipeId, RecipeId] }
  | { kind: 'group_partial'; recipe: RecipeId }
  | { kind: 'takeaway_ticket'; code: string; recipe: RecipeId }
  | { kind: 'intermediate_hint'; item: IntermediateId };

export type OrderKind = 'dine_in' | 'takeaway' | 'group';

export type GameScreen = 'title' | 'playing' | 'paused' | 'night_summary' | 'gameover';

export type DrinkOption = 'lightIced' | 'eggLarge' | 'toastTrim' | 'lean' | 'noIce' | 'lessSweet' | 'teaSilk' | 'plain' | 'extra' | 'swap' | 'noCrust' | 'toast' | 'noGreen' | 'lightOil' | 'addEgg' | 'separate' | 'later';

export type HeldItem =
  | { kind: 'dish'; recipe: RecipeId; option?: DrinkOption }
  | { kind: 'prep'; item: IntermediateId }
  | { kind: 'bag'; recipe: RecipeId; orderNumber: number; option?: DrinkOption };

export type CustomerStatus =
  | 'entering'
  | 'waiting_order'
  | 'ordered'
  | 'eating'
  | 'leaving_happy'
  | 'leaving_angry';

export type TakeawayStatus =
  | 'entering_cashier'
  | 'waiting_order'
  | 'walking_pickup'
  | 'waiting_pickup'
  | 'leaving_happy'
  | 'leaving_angry';

export type CheckoutStatus =
  | 'walking_checkout'
  | 'waiting_checkout'
  | 'leaving_happy'
  | 'leaving_angry';

export interface Vec2 {
  x: number;
  z: number;
}

export interface ObstacleBox {
  id: string;
  pos: Vec2;
  halfSize: Vec2;
}

export interface PendingBill {
  basePrice: number;
  tip: number;
  totalPay: number;
}

export interface CustomerState {
  id: number;
  tableId: number;
  status: CustomerStatus;
  recipe: RecipeId;
  patience: number;
  maxPatience: number;
  isTutorial: boolean;
  option?: DrinkOption;
  eatingTimer: number;
  pendingBill: PendingBill | null;
  pos: Vec2;
  targetPos: Vec2;
  yaw: number;
  shirtColor: number;
  hairColor: number;
  walkPhase: number;
}

export interface TableState {
  id: number;
  label: string;
  unlocked: boolean;
  dirty: boolean;
  pos: Vec2;
  halfSize: Vec2;
  seatPos: Vec2;
  seatYaw: number;
  customer: CustomerState | null;
}

export interface GroupMemberVisual {
  shirtColor: number;
  hairColor: number;
  offsetX: number;
}

export interface GroupOrderState {
  id: number;
  status: CustomerStatus;
  items: [RecipeId, RecipeId];
  delivered: [boolean, boolean];
  options?: [DrinkOption | undefined, DrinkOption | undefined];
  customTips?: number;
  patience: number;
  maxPatience: number;
  isTutorial: boolean;
  option?: DrinkOption;
  eatingTimer: number;
  pendingBill: PendingBill | null;
  pos: Vec2;
  targetPos: Vec2;
  yaw: number;
  walkPhase: number;
  members: [GroupMemberVisual, GroupMemberVisual];
}

export interface GroupTableState {
  id: 'group';
  label: string;
  pos: Vec2;
  halfSize: Vec2;
  seatPos: Vec2;
  seatYaw: number;
  group: GroupOrderState | null;
}

export interface CheckoutBillState {
  id: number;
  sourceKind: 'dine_in' | 'group';
  sourceLabel: string;
  status: CheckoutStatus;
  basePrice: number;
  tip: number;
  totalPay: number;
  paid: boolean;
  patience: number;
  maxPatience: number;
  queueSlot: number;
  pos: Vec2;
  targetPos: Vec2;
  yaw: number;
  walkPhase: number;
  members: Array<{ shirtColor: number; hairColor: number; offsetX: number }>;
}

export interface TakeawayCustomerState {
  id: number;
  orderNumber: number | null;
  status: TakeawayStatus;
  recipe: RecipeId;
  patience: number;
  maxPatience: number;
  isTutorial: boolean;
  option?: DrinkOption;
  pickupSlot: number;
  pos: Vec2;
  targetPos: Vec2;
  yaw: number;
  shirtColor: number;
  hairColor: number;
  walkPhase: number;
}

export interface CounterSpotState {
  id: 'cashier' | 'packing' | 'pickup' | 'discard' | 'exit_register';
  label: string;
  pos: Vec2;
  halfSize: Vec2;
}

export type StationStatus = 'idle' | 'cooking' | 'ready';

export interface StationState {
  id: KitchenStationId;
  label: string;
  status: StationStatus;
  progress: number;
  duration: number;
  readyAge?: number;
  outputItem: HeldItem | null;
  activeLabel: string;
  activeIconKey: string;
  pos: Vec2;
  halfSize: Vec2;
}

export interface UpgradesState {
  fastPrep: boolean;
  extraTable: boolean;
  doubleTray?: boolean;
  cashierHelp?: boolean;
}

export interface NightStats {
  served: number;
  lost: number;
  revenue: number;
  tips: number;
}

export interface NightArrivalEntry {
  time: number;
  kind: OrderKind;
  recipe?: RecipeId;
  groupItems?: [RecipeId, RecipeId];
}

export interface NightConfig {
  night: number;
  duration: number;
  arrivals: NightArrivalEntry[];
  preOrderPatience: number;
  orderPatience: number;
  takeawayPatience: number;
  groupPatience: number;
  checkoutPatience: number;
}

export interface FloatingPopup {
  id: number;
  text: string;
  textSpec?: LocalizedText;
  color: string;
  worldX: number;
  worldY: number;
  worldZ: number;
  age: number;
  duration: number;
}

export interface InteractableTarget {
  kind: 'table' | 'group' | 'station' | 'cashier' | 'packing' | 'pickup' | 'discard' | 'exit_register';
  id: string;
  tableId?: number;
  stationId?: KitchenStationId;
  actionChip: string;
  hasKeycap: boolean;
  actionText: string;
  worldX: number;
  worldY: number;
  worldZ: number;
  ringRadius: number;
}

export type RendererMode = 'webgl' | 'software2d';

export interface CafeRenderer {
  readonly mode: RendererMode;
  readonly camera: THREE.PerspectiveCamera;
  loadAssets(): Promise<void>;
  resize(): void;
  render(dt: number): void;
  getCameraBasisXZ(): { right: THREE.Vector2; forward: THREE.Vector2 };
  refreshLocalizedSigns(): void;
}

export interface WalkableAreaMetrics {
  originalFloorWidth: number;
  originalFloorDepth: number;
  originalFloorArea: number;
  originalWalkableWidth: number;
  originalWalkableDepth: number;
  originalWalkableNetArea: number;
  newFloorWidth: number;
  newFloorDepth: number;
  newFloorArea: number;
  newWalkableWidth: number;
  newWalkableDepth: number;
  newWalkableNetArea: number;
  dimRatioX: number;
  dimRatioZ: number;
  walkableAreaRatio: number;
}

export interface GameHandle {
  state: {
    screen: GameScreen;
    language: Language;
    score: number;
    lives: number;
    endless: boolean;
    marketTier: number;
    night: number;
    timer: number;
    clearing: boolean;
    cash: number;
    heldDish: string | null;
    heldItem: HeldItem | null;
    totalOrders: number;
    nightOrders: number;
    nightLost: number;
    upgrades: UpgradesState;
    activeCustomers: number;
    queuedArrivals: number;
    dirtyTables: number;
    checkoutQueue: Array<{
      id: number;
      sourceKind: 'dine_in' | 'group';
      sourceLabel: string;
      status: CheckoutStatus;
      basePrice: number;
      tip: number;
      totalPay: number;
      paid: boolean;
      queueSlot: number;
    }>;
    takeawayOrders: Array<{
      id: number;
      orderNumber: number | null;
      status: TakeawayStatus;
      recipe: RecipeId;
    }>;
    groupOrder: {
      status: CustomerStatus;
      items: [RecipeId, RecipeId];
      delivered: [boolean, boolean];
  options?: [DrinkOption | undefined, DrinkOption | undefined];
  customTips?: number;
    } | null;
    dineInOrders: Array<{
      tableId: number;
      status: CustomerStatus;
      recipe: RecipeId;
    }>;
    stations: Record<
      KitchenStationId,
      { status: StationStatus; progress: number; activeLabel: string }
    >;
    player: { x: number; z: number; yaw: number };
    nearestTarget: string | null;
    nearestAction: string | null;
    rendererMode?: RendererMode;
    walkableMetrics: WalkableAreaMetrics;
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  moveTo(x: number, z: number): void;
  interact(optionIndex?: number): void;
  toggleMenu(): void;
  setLanguage(lang: Language): void;
}

declare global {
  interface Window {
    game?: GameHandle;
    pillowfort?: {
      storage?: {
        get(key: string): Promise<string | null>;
        set(key: string, value: string): Promise<void>;
      };
      gamepad?: {
        setControls(controls: {
          dpad?: true | 'arrows' | 'wasd';
          a?: true | string | { label: string; key: string };
          b?: true | string | { label: string; key: string };
          x?: true | string | { label: string; key: string };
          y?: true | string | { label: string; key: string };
          look?: (dx: number, dy: number) => void;
          zoom?: true;
        } | null): void;
      };
      multiplayer?: unknown;
    };
  }
}
