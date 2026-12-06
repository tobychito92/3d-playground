import { AudioManager } from './audio';
import {
  collectStaticObstacles,
  computeWalkableMetrics,
  COUNTER_BLUEPRINTS,
  ENTRANCE_POS,
  GROUP_TABLE_BLUEPRINT,
  PLAYER_RADIUS,
  PLAYER_SPAWN,
  STATION_BLUEPRINTS,
  STATION_IDS,
  TABLE_BLUEPRINTS,
  WALK_BOUNDS,
} from './layout';
import {
  getHeldLabel,
  getNextStepForRecipe,
  getStationOptions,
  INTERMEDIATES,
  RECIPE_LIST,
  RECIPES,
  StationActionOption,
} from './recipes';
import {
  CheckoutBillState,
  CounterSpotState,
  FloatingPopup,
  GameScreen,
  GroupTableState,
  HeldItem,
  InteractableTarget,
  KitchenStationId,
  NightArrivalEntry,
  NightConfig,
  NightStats,
  OrderKind,
  RecipeId,
  StationState,
  TableState,
  TakeawayCustomerState,
  UpgradesState,
  Vec2,
  WalkableAreaMetrics,
} from './types';

export const NIGHT_CONFIGS: NightConfig[] = [
  {
    night: 1,
    duration: 145,
    // Guaranteed tutorial/testable sequence:
    // 1. Direct 菠蘿包 dine-in (→ checkout at exit register)
    // 2. 熱奶茶 takeaway (#01)
    // 3. 凍奶茶 takeaway (#02)
    // 4. 餐蛋麵 dine-in
    // 5. Group combo (菠蘿油 + 熱奶茶)
    // Plus 咖喱魚蛋, 菠蘿油, 凍檸茶
    arrivals: [
      { time: 1.5, kind: 'dine_in', recipe: 'pineapple_bun' },
      { time: 14, kind: 'takeaway', recipe: 'hot_milk_tea' },
      { time: 28, kind: 'takeaway', recipe: 'iced_milk_tea' },
      { time: 44, kind: 'dine_in', recipe: 'luncheon_noodles' },
      { time: 62, kind: 'group', groupItems: ['pineapple_butter', 'hot_milk_tea'] },
      { time: 86, kind: 'dine_in', recipe: 'curry_fishballs' },
      { time: 108, kind: 'takeaway', recipe: 'pineapple_butter' },
      { time: 126, kind: 'dine_in', recipe: 'iced_lemon_tea' },
    ],
    preOrderPatience: 65,
    orderPatience: 88,
    takeawayPatience: 95,
    groupPatience: 112,
    checkoutPatience: 60,
  },
  {
    night: 2,
    duration: 150,
    // Introduces 西多士, 鴛鴦, 公司三文治 -> all 10 recipes guaranteed by end of Night 2
    arrivals: [
      { time: 2.0, kind: 'dine_in', recipe: 'french_toast' },
      { time: 18, kind: 'takeaway', recipe: 'yuenyeung' },
      { time: 34, kind: 'group', groupItems: ['club_sandwich', 'iced_lemon_tea'] },
      { time: 54, kind: 'dine_in', recipe: 'club_sandwich' },
      { time: 72, kind: 'takeaway', recipe: 'curry_fishballs' },
      { time: 90, kind: 'dine_in', recipe: 'yuenyeung' },
      { time: 108, kind: 'group', groupItems: ['french_toast', 'iced_milk_tea'] },
      { time: 128, kind: 'takeaway', recipe: 'pineapple_bun' },
    ],
    preOrderPatience: 58,
    orderPatience: 78,
    takeawayPatience: 86,
    groupPatience: 102,
    checkoutPatience: 55,
  },
  {
    night: 3,
    duration: 155,
    // Full 10-recipe mix with varied 2-item group combos
    arrivals: [
      { time: 2.0, kind: 'takeaway', recipe: 'iced_lemon_tea' },
      { time: 16, kind: 'dine_in', recipe: 'luncheon_noodles' },
      { time: 32, kind: 'group', groupItems: ['luncheon_noodles', 'yuenyeung'] },
      { time: 52, kind: 'dine_in', recipe: 'pineapple_butter' },
      { time: 68, kind: 'takeaway', recipe: 'club_sandwich' },
      { time: 86, kind: 'dine_in', recipe: 'french_toast' },
      { time: 102, kind: 'group', groupItems: ['curry_fishballs', 'iced_milk_tea'] },
      { time: 122, kind: 'takeaway', recipe: 'hot_milk_tea' },
      { time: 136, kind: 'dine_in', recipe: 'pineapple_bun' },
    ],
    preOrderPatience: 54,
    orderPatience: 74,
    takeawayPatience: 82,
    groupPatience: 96,
    checkoutPatience: 52,
  },
];

export const TAKEAWAY_PACK_BONUS = 4;
export const GROUP_COMBO_BONUS = 6;

export const UPGRADE_COST = {
  fastPrep: 65,
  extraTable: 55,
};

export const ORDER_GOAL = 15;

const CUSTOMER_SHIRTS = [0x3b729c, 0xc78934, 0x4f8a68, 0x8d5b8a, 0x566b82, 0xb8584b, 0x4b7f8c, 0xc46b4b];
const CUSTOMER_HAIR = [0x1b1718, 0x2f211a, 0x45352d, 0x16161a];
const PLAYER_SPEED = 7.0;
const CUSTOMER_WALK_SPEED = 4.8;

export class GameSimulation {
  public screen: GameScreen = 'title';
  public night = 1;
  public nightTimer = NIGHT_CONFIGS[0].duration;
  public nightElapsed = 0;
  public clearing = false;

  public cash = 0;
  public totalRevenue = 0;
  public totalOrders = 0;
  public totalLost = 0;
  public nightStats: NightStats = { served: 0, lost: 0, revenue: 0, tips: 0 };

  public upgrades: UpgradesState = {
    fastPrep: false,
    extraTable: false,
  };

  public player = {
    x: PLAYER_SPAWN.x,
    z: PLAYER_SPAWN.z,
    yaw: 0,
    walkPhase: 0,
    isMoving: false,
    heldItem: null as HeldItem | null,
  };

  public tables: TableState[] = [];
  public groupTable: GroupTableState;
  public takeawayCustomers: TakeawayCustomerState[] = [];
  public checkoutQueue: CheckoutBillState[] = [];
  public stations: Record<KitchenStationId, StationState>;
  public counters: Record<'cashier' | 'packing' | 'pickup' | 'discard' | 'exit_register', CounterSpotState>;

  public popups: FloatingPopup[] = [];
  public feedbackMessage = '';
  public feedbackKind: 'info' | 'warn' | 'cue' = 'info';
  public feedbackTimer = 0;
  public rushAnnounced = false;

  public selectedOrderKey: string | null = null;
  public stationChoiceOverride: Partial<Record<KitchenStationId, number>> = {};

  public seenFlows: Record<OrderKind | 'checkout', boolean> = {
    dine_in: false,
    takeaway: false,
    group: false,
    checkout: false,
  };

  private pendingQueue: NightArrivalEntry[] = [];
  private nextArrivalIdx = 0;
  private nextCustomerId = 1;
  private nextOrderNumber = 1;
  private nextPopupId = 1;
  private recipePatternIdx = 0;

  private audio: AudioManager;
  private onStateChange?: (sim: GameSimulation) => void;

  constructor(audio: AudioManager, onStateChange?: (sim: GameSimulation) => void) {
    this.audio = audio;
    this.onStateChange = onStateChange;

    const stationsObj = {} as Record<KitchenStationId, StationState>;
    for (const sid of STATION_IDS) {
      const bp = STATION_BLUEPRINTS[sid];
      stationsObj[sid] = {
        id: sid,
        label: bp.label,
        status: 'idle',
        progress: 0,
        duration: 1.2,
        outputItem: null,
        activeLabel: '',
        activeIconKey: '',
        pos: { ...bp.pos },
        halfSize: { ...bp.halfSize },
      };
    }
    this.stations = stationsObj;

    this.counters = {
      exit_register: {
        id: 'exit_register',
        label: COUNTER_BLUEPRINTS.exit_register.label,
        pos: { ...COUNTER_BLUEPRINTS.exit_register.pos },
        halfSize: { ...COUNTER_BLUEPRINTS.exit_register.halfSize },
      },
      cashier: {
        id: 'cashier',
        label: COUNTER_BLUEPRINTS.cashier.label,
        pos: { ...COUNTER_BLUEPRINTS.cashier.pos },
        halfSize: { ...COUNTER_BLUEPRINTS.cashier.halfSize },
      },
      packing: {
        id: 'packing',
        label: COUNTER_BLUEPRINTS.packing.label,
        pos: { ...COUNTER_BLUEPRINTS.packing.pos },
        halfSize: { ...COUNTER_BLUEPRINTS.packing.halfSize },
      },
      pickup: {
        id: 'pickup',
        label: COUNTER_BLUEPRINTS.pickup.label,
        pos: { ...COUNTER_BLUEPRINTS.pickup.pos },
        halfSize: { ...COUNTER_BLUEPRINTS.pickup.halfSize },
      },
      discard: {
        id: 'discard',
        label: COUNTER_BLUEPRINTS.discard.label,
        pos: { ...COUNTER_BLUEPRINTS.discard.pos },
        halfSize: { ...COUNTER_BLUEPRINTS.discard.halfSize },
      },
    };

    this.groupTable = {
      id: 'group',
      label: GROUP_TABLE_BLUEPRINT.label,
      pos: { ...GROUP_TABLE_BLUEPRINT.pos },
      halfSize: { ...GROUP_TABLE_BLUEPRINT.halfSize },
      seatPos: { ...GROUP_TABLE_BLUEPRINT.seatPos },
      seatYaw: GROUP_TABLE_BLUEPRINT.seatYaw,
      group: null,
    };

    this.resetAll();
    this.screen = 'title';
  }

  public get queuedArrivals(): number {
    return this.pendingQueue.length;
  }

  public getWalkableMetrics(): WalkableAreaMetrics {
    return computeWalkableMetrics(this.upgrades.extraTable);
  }

  public resetAll(): void {
    this.night = 1;
    this.cash = 0;
    this.totalRevenue = 0;
    this.totalOrders = 0;
    this.totalLost = 0;
    this.upgrades = { fastPrep: false, extraTable: false };
    this.seenFlows = { dine_in: false, takeaway: false, group: false, checkout: false };
    this.nextOrderNumber = 1;
    this.popups = [];
    this.selectedOrderKey = null;
    this.stationChoiceOverride = {};
    this.initTables();
    this.setupNight(1);
    this.screen = 'title';
    this.onStateChange?.(this);
  }

  private initTables(): void {
    this.tables = TABLE_BLUEPRINTS.map((bp) => ({
      id: bp.id,
      label: bp.label,
      unlocked: !bp.requiresUpgrade || this.upgrades.extraTable,
      dirty: false,
      pos: { ...bp.pos },
      halfSize: { ...bp.halfSize },
      seatPos: { ...bp.seatPos },
      seatYaw: bp.seatYaw,
      customer: null,
    }));
  }

  public startNewGame(): void {
    this.resetAll();
    this.screen = 'playing';
    this.audio.unlock();
    this.audio.playSfx('ui_click');
    this.showMessage('開舖！', 'info', 2.0);
    this.onStateChange?.(this);
  }

  public startNextNight(): void {
    if (this.night >= 3) {
      this.startNewGame();
      return;
    }
    const next = this.night + 1;
    this.setupNight(next);
    this.screen = 'playing';
    this.audio.unlock();
    this.audio.playSfx('ui_click');
    this.showMessage(`第 ${next} 晚 開舖！`, 'info', 2.2);
    this.onStateChange?.(this);
  }

  private setupNight(nightNum: number): void {
    const cfg = NIGHT_CONFIGS[nightNum - 1];
    this.night = nightNum;
    this.nightTimer = cfg.duration;
    this.nightElapsed = 0;
    this.clearing = false;
    this.rushAnnounced = false;
    this.pendingQueue = [];
    this.nextArrivalIdx = 0;
    this.nightStats = { served: 0, lost: 0, revenue: 0, tips: 0 };
    this.selectedOrderKey = null;
    this.stationChoiceOverride = {};

    this.player.x = PLAYER_SPAWN.x;
    this.player.z = PLAYER_SPAWN.z;
    this.player.yaw = 0;
    this.player.heldItem = null;
    this.player.isMoving = false;

    for (const t of this.tables) {
      const bp = TABLE_BLUEPRINTS.find((b) => b.id === t.id)!;
      t.unlocked = !bp.requiresUpgrade || this.upgrades.extraTable;
      t.dirty = false;
      t.customer = null;
    }
    this.groupTable.group = null;
    this.takeawayCustomers = [];
    this.checkoutQueue = [];

    for (const sid of STATION_IDS) {
      const st = this.stations[sid];
      st.status = 'idle';
      st.progress = 0;
      st.outputItem = null;
      st.activeLabel = '';
      st.activeIconKey = '';
    }

    this.popups = [];
    this.feedbackTimer = 0;
    this.feedbackMessage = '';
  }

  public buyUpgrade(kind: 'fastPrep' | 'extraTable'): boolean {
    if (this.screen !== 'night_summary') return false;
    if (kind === 'fastPrep') {
      if (this.upgrades.fastPrep || this.cash < UPGRADE_COST.fastPrep) {
        this.audio.playSfx('wrong');
        return false;
      }
      this.cash -= UPGRADE_COST.fastPrep;
      this.upgrades.fastPrep = true;
      this.audio.playSfx('serve_tip');
      this.onStateChange?.(this);
      return true;
    } else {
      if (this.upgrades.extraTable || this.cash < UPGRADE_COST.extraTable) {
        this.audio.playSfx('wrong');
        return false;
      }
      this.cash -= UPGRADE_COST.extraTable;
      this.upgrades.extraTable = true;
      const t5 = this.tables.find((t) => t.id === 5);
      if (t5) t5.unlocked = true;
      this.audio.playSfx('serve_tip');
      this.onStateChange?.(this);
      return true;
    }
  }

  public pause(): void {
    if (this.screen === 'playing') {
      this.screen = 'paused';
      this.audio.setPaused(true);
      this.onStateChange?.(this);
    }
  }

  public resume(): void {
    if (this.screen === 'paused') {
      this.screen = 'playing';
      this.audio.setPaused(false);
      this.onStateChange?.(this);
    }
  }

  public togglePause(): void {
    if (this.screen === 'playing') this.pause();
    else if (this.screen === 'paused') this.resume();
  }

  public getEffectiveDuration(baseDuration: number): number {
    return this.upgrades.fastPrep ? baseDuration * 0.62 : baseDuration;
  }

  public getActiveCustomerCount(): number {
    let count = 0;
    for (const t of this.tables) {
      if (t.customer && t.customer.status !== 'leaving_angry' && t.customer.status !== 'leaving_happy') {
        count++;
      }
    }
    if (
      this.groupTable.group &&
      this.groupTable.group.status !== 'leaving_angry' &&
      this.groupTable.group.status !== 'leaving_happy'
    ) {
      count++;
    }
    for (const tw of this.takeawayCustomers) {
      if (tw.status !== 'leaving_angry' && tw.status !== 'leaving_happy') {
        count++;
      }
    }
    for (const bill of this.checkoutQueue) {
      if (bill.status !== 'leaving_angry' && bill.status !== 'leaving_happy') {
        count++;
      }
    }
    return count;
  }

  public getDirtyTableCount(): number {
    let n = 0;
    for (const t of this.tables) {
      if (t.unlocked && t.dirty) n++;
    }
    return n;
  }

  public getWaitingCheckoutCount(): number {
    let n = 0;
    for (const bill of this.checkoutQueue) {
      if (!bill.paid && (bill.status === 'waiting_checkout' || bill.status === 'walking_checkout')) {
        n++;
      }
    }
    return n;
  }

  /**
   * Returns all currently active ordered tickets so players can focus one or auto-select
   * the most urgent recipe for contextual choices and next-step hints.
   */
  public getActiveOrderedTickets(): Array<{
    key: string;
    label: string;
    recipe: RecipeId;
    urgency: number;
  }> {
    const list: Array<{ key: string; label: string; recipe: RecipeId; urgency: number }> = [];
    for (const t of this.tables) {
      const c = t.customer;
      if (c && c.status === 'ordered') {
        list.push({
          key: `table_${t.id}`,
          label: t.label,
          recipe: c.recipe,
          urgency: c.patience / Math.max(0.01, c.maxPatience),
        });
      }
    }
    const g = this.groupTable.group;
    if (g && g.status === 'ordered') {
      for (let i = 0; i < 2; i++) {
        if (!g.delivered[i]) {
          list.push({
            key: `group_${i}`,
            label: '多人枱',
            recipe: g.items[i],
            urgency: g.patience / Math.max(0.01, g.maxPatience),
          });
        }
      }
    }
    for (const tw of this.takeawayCustomers) {
      if (tw.status === 'walking_pickup' || tw.status === 'waiting_pickup') {
        list.push({
          key: `tw_${tw.id}`,
          label: `#${String(tw.orderNumber ?? 0).padStart(2, '0')}`,
          recipe: tw.recipe,
          urgency: tw.patience / Math.max(0.01, tw.maxPatience),
        });
      }
    }
    list.sort((a, b) => a.urgency - b.urgency);
    return list;
  }

  public selectOrder(key: string): void {
    this.selectedOrderKey = key;
    this.stationChoiceOverride = {};
    this.onStateChange?.(this);
  }

  public cycleSelectedOrder(): void {
    const tickets = this.getActiveOrderedTickets();
    if (tickets.length === 0) {
      this.selectedOrderKey = null;
      return;
    }
    const idx = tickets.findIndex((t) => t.key === this.selectedOrderKey);
    const next = tickets[(idx + 1) % tickets.length];
    this.selectedOrderKey = next.key;
    this.stationChoiceOverride = {};
    this.audio.playSfx('ui_click');
    this.onStateChange?.(this);
  }

  public getFocusedRecipe(): { key: string; label: string; recipe: RecipeId } | null {
    const tickets = this.getActiveOrderedTickets();
    if (tickets.length === 0) return null;
    if (this.selectedOrderKey) {
      const found = tickets.find((t) => t.key === this.selectedOrderKey);
      if (found) return found;
    }
    return tickets[0];
  }

  /**
   * Computes which option index is highlighted by default at a shared station (e.g. cup counter).
   */
  public getPreferredOptionIndex(stationId: KitchenStationId, options: StationActionOption[]): number {
    if (options.length <= 1) return 0;
    const override = this.stationChoiceOverride[stationId];
    if (override !== undefined && override >= 0 && override < options.length) {
      return override;
    }
    const focused = this.getFocusedRecipe();
    if (focused) {
      const matchIdx = options.findIndex((opt) => opt.targetRecipes.includes(focused.recipe));
      if (matchIdx >= 0) return matchIdx;
    }
    // Fall back to any active ticket matching an option
    const tickets = this.getActiveOrderedTickets();
    for (const tk of tickets) {
      const idx = options.findIndex((opt) => opt.targetRecipes.includes(tk.recipe));
      if (idx >= 0) return idx;
    }
    return 0;
  }

  public chooseStationOption(stationId: KitchenStationId, optionIndex: number): void {
    this.stationChoiceOverride[stationId] = optionIndex;
    const nearest = this.getNearestInteractable();
    if (nearest?.kind === 'station' && nearest.stationId === stationId) {
      this.interactStation(stationId, optionIndex);
    } else {
      this.onStateChange?.(this);
    }
  }

  public step(dt: number, moveInput: Vec2): void {
    this.updatePopups(dt);

    if (this.screen !== 'playing') {
      return;
    }

    if (this.feedbackTimer > 0) {
      this.feedbackTimer = Math.max(0, this.feedbackTimer - dt);
      if (this.feedbackTimer === 0) {
        this.feedbackMessage = '';
      }
    }

    this.updatePlayer(dt, moveInput);
    this.updateStations(dt);
    this.updateNightSchedule(dt);
    this.updateDineInCustomers(dt);
    this.updateGroupOrder(dt);
    this.updateCheckoutQueue(dt);
    this.updateTakeawayCustomers(dt);
    this.checkNightCompletion();
  }

  private updatePlayer(dt: number, moveInput: Vec2): void {
    const len = Math.hypot(moveInput.x, moveInput.z);
    if (len > 0.05) {
      const nx = moveInput.x / Math.max(1, len);
      const nz = moveInput.z / Math.max(1, len);
      const speed = PLAYER_SPEED * Math.min(1, len);
      const nextX = this.player.x + nx * speed * dt;
      const nextZ = this.player.z + nz * speed * dt;

      const resolved = this.resolveCollisions(nextX, nextZ);
      this.player.x = resolved.x;
      this.player.z = resolved.z;
      this.player.yaw = Math.atan2(nx, nz);
      this.player.isMoving = true;
      this.player.walkPhase += dt * 13.5;
    } else {
      this.player.isMoving = false;
    }
  }

  public resolveCollisions(px: number, pz: number): Vec2 {
    let x = Math.max(WALK_BOUNDS.minX, Math.min(WALK_BOUNDS.maxX, px));
    let z = Math.max(WALK_BOUNDS.minZ, Math.min(WALK_BOUNDS.maxZ, pz));

    const obstacles = collectStaticObstacles(this.upgrades.extraTable);

    for (let pass = 0; pass < 2; pass++) {
      for (const obs of obstacles) {
        const minX = obs.pos.x - obs.halfSize.x;
        const maxX = obs.pos.x + obs.halfSize.x;
        const minZ = obs.pos.z - obs.halfSize.z;
        const maxZ = obs.pos.z + obs.halfSize.z;

        const closestX = Math.max(minX, Math.min(x, maxX));
        const closestZ = Math.max(minZ, Math.min(z, maxZ));
        const dx = x - closestX;
        const dz = z - closestZ;
        const distSq = dx * dx + dz * dz;

        if (distSq < PLAYER_RADIUS * PLAYER_RADIUS) {
          const dist = Math.sqrt(distSq);
          if (dist > 1e-5) {
            const push = PLAYER_RADIUS - dist;
            x += (dx / dist) * push;
            z += (dz / dist) * push;
          } else {
            const penL = Math.abs(x - minX);
            const penR = Math.abs(maxX - x);
            const penT = Math.abs(z - minZ);
            const penB = Math.abs(maxZ - z);
            const m = Math.min(penL, penR, penT, penB);
            if (m === penL) x = minX - PLAYER_RADIUS;
            else if (m === penR) x = maxX + PLAYER_RADIUS;
            else if (m === penT) z = minZ - PLAYER_RADIUS;
            else z = maxZ + PLAYER_RADIUS;
          }
        }
      }
    }

    return {
      x: Math.max(WALK_BOUNDS.minX, Math.min(WALK_BOUNDS.maxX, x)),
      z: Math.max(WALK_BOUNDS.minZ, Math.min(WALK_BOUNDS.maxZ, z)),
    };
  }

  private updateStations(dt: number): void {
    for (const sid of STATION_IDS) {
      const st = this.stations[sid];
      if (st.status === 'cooking') {
        const dur = Math.max(0.15, this.getEffectiveDuration(st.duration));
        st.progress += dt / dur;
        if (st.progress >= 1) {
          st.progress = 1;
          st.status = 'ready';
          this.audio.playSfx('ready');
          this.addPopup(`${st.activeLabel} 整好！`, '#6ee79c', st.pos.x, 1.9, st.pos.z);
        }
      }
    }
  }

  private updateNightSchedule(dt: number): void {
    const cfg = NIGHT_CONFIGS[this.night - 1];
    this.nightElapsed += dt;

    if (!this.clearing) {
      this.nightTimer = Math.max(0, this.nightTimer - dt);

      if (!this.rushAnnounced && this.nightTimer <= 25) {
        this.rushAnnounced = true;
        this.showMessage('尾市高峰！', 'warn', 2.6);
      }

      if (this.nightTimer <= 0) {
        this.clearing = true;
        this.showMessage('截單清場！收齊尾單', 'info', 3.0);
      }
    }

    while (
      this.nextArrivalIdx < cfg.arrivals.length &&
      this.nightElapsed >= cfg.arrivals[this.nextArrivalIdx].time
    ) {
      this.pendingQueue.push(cfg.arrivals[this.nextArrivalIdx]);
      this.nextArrivalIdx++;
    }

    if (this.pendingQueue.length > 0) {
      for (let i = 0; i < this.pendingQueue.length; ) {
        const entry = this.pendingQueue[i];
        if (this.trySpawnEntry(entry)) {
          this.pendingQueue.splice(i, 1);
        } else {
          i++;
        }
      }
    }
  }

  private trySpawnEntry(entry: NightArrivalEntry): boolean {
    if (entry.kind === 'dine_in') {
      const freeTable = this.tables.find((t) => t.unlocked && !t.dirty && t.customer === null);
      if (!freeTable) return false;
      this.spawnDineInCustomer(freeTable, entry.recipe);
      return true;
    }

    if (entry.kind === 'takeaway') {
      const cashierBusy = this.takeawayCustomers.some(
        (tw) => tw.status === 'entering_cashier' || tw.status === 'waiting_order'
      );
      const activeTakeaway = this.takeawayCustomers.filter(
        (tw) => tw.status !== 'leaving_happy' && tw.status !== 'leaving_angry'
      ).length;
      if (cashierBusy || activeTakeaway >= 2) return false;
      this.spawnTakeawayCustomer(entry.recipe);
      return true;
    }

    if (entry.kind === 'group') {
      if (this.groupTable.group !== null) return false;
      this.spawnGroupOrder(entry.groupItems);
      return true;
    }

    return false;
  }

  private nextRecipe(explicit?: RecipeId): RecipeId {
    if (explicit) return explicit;
    const r = RECIPE_LIST[this.recipePatternIdx % RECIPE_LIST.length].id;
    this.recipePatternIdx++;
    return r;
  }

  private spawnDineInCustomer(table: TableState, explicitRecipe?: RecipeId): void {
    const cfg = NIGHT_CONFIGS[this.night - 1];
    const isTutorial = !this.seenFlows.dine_in;
    this.seenFlows.dine_in = true;

    const recipe = this.nextRecipe(explicitRecipe);
    const maxPatience = isTutorial ? 95 : cfg.preOrderPatience;
    const id = this.nextCustomerId++;

    table.customer = {
      id,
      tableId: table.id,
      status: 'entering',
      recipe,
      patience: maxPatience,
      maxPatience,
      isTutorial,
      eatingTimer: 0,
      pendingBill: null,
      pos: { ...ENTRANCE_POS },
      targetPos: { ...table.seatPos },
      yaw: 0,
      shirtColor: CUSTOMER_SHIRTS[(id - 1) % CUSTOMER_SHIRTS.length],
      hairColor: CUSTOMER_HAIR[(id - 1) % CUSTOMER_HAIR.length],
      walkPhase: 0,
    };

    this.audio.playSfx('bell');
    this.addPopup('堂食！', '#ffe69a', ENTRANCE_POS.x + 0.5, 1.9, ENTRANCE_POS.z - 0.3);
    if (isTutorial) {
      this.showMessage('堂食：落單 → 上菜 → 出口收銀埋單', 'cue', 4.8);
    }
  }

  private spawnTakeawayCustomer(explicitRecipe?: RecipeId): void {
    const cfg = NIGHT_CONFIGS[this.night - 1];
    const isTutorial = !this.seenFlows.takeaway;
    this.seenFlows.takeaway = true;

    const recipe = this.nextRecipe(explicitRecipe);
    const maxPatience = isTutorial ? 95 : cfg.preOrderPatience;
    const id = this.nextCustomerId++;

    this.takeawayCustomers.push({
      id,
      orderNumber: null,
      status: 'entering_cashier',
      recipe,
      patience: maxPatience,
      maxPatience,
      isTutorial,
      pickupSlot: 0,
      pos: { ...ENTRANCE_POS },
      targetPos: { ...COUNTER_BLUEPRINTS.cashier.customerSpot },
      yaw: Math.PI / 2,
      shirtColor: CUSTOMER_SHIRTS[(id - 1) % CUSTOMER_SHIRTS.length],
      hairColor: CUSTOMER_HAIR[(id - 1) % CUSTOMER_HAIR.length],
      walkPhase: 0,
    });

    this.audio.playSfx('bell');
    this.addPopup('外賣！', '#9be2ff', ENTRANCE_POS.x + 0.5, 1.9, ENTRANCE_POS.z - 0.3);
    if (isTutorial) {
      this.showMessage('外賣：落單 → 打包 → 取餐即收錢', 'cue', 4.8);
    }
  }

  private spawnGroupOrder(explicitItems?: [RecipeId, RecipeId]): void {
    const cfg = NIGHT_CONFIGS[this.night - 1];
    const isTutorial = !this.seenFlows.group;
    this.seenFlows.group = true;

    const items: [RecipeId, RecipeId] = explicitItems ?? ['pineapple_butter', 'hot_milk_tea'];
    const maxPatience = isTutorial ? 110 : cfg.preOrderPatience + 10;
    const id = this.nextCustomerId++;

    this.groupTable.group = {
      id,
      status: 'entering',
      items,
      delivered: [false, false],
      patience: maxPatience,
      maxPatience,
      isTutorial,
      eatingTimer: 0,
      pendingBill: null,
      pos: { ...ENTRANCE_POS },
      targetPos: { ...this.groupTable.seatPos },
      yaw: 0,
      walkPhase: 0,
      members: [
        {
          shirtColor: CUSTOMER_SHIRTS[(id - 1) % CUSTOMER_SHIRTS.length],
          hairColor: CUSTOMER_HAIR[(id - 1) % CUSTOMER_HAIR.length],
          offsetX: -0.42,
        },
        {
          shirtColor: CUSTOMER_SHIRTS[(id + 2) % CUSTOMER_SHIRTS.length],
          hairColor: CUSTOMER_HAIR[(id + 1) % CUSTOMER_HAIR.length],
          offsetX: 0.42,
        },
      ],
    };

    this.audio.playSfx('bell');
    this.addPopup('多人套餐！', '#ffb8ec', ENTRANCE_POS.x + 0.5, 1.9, ENTRANCE_POS.z - 0.3);
    if (isTutorial) {
      this.showMessage('多人：兩道上齊 → 出口收銀埋單', 'cue', 4.8);
    }
  }

  private enqueueCheckoutBill(params: {
    sourceKind: 'dine_in' | 'group';
    sourceLabel: string;
    basePrice: number;
    tip: number;
    totalPay: number;
    startPos: Vec2;
    members: Array<{ shirtColor: number; hairColor: number; offsetX: number }>;
  }): void {
    const cfg = NIGHT_CONFIGS[this.night - 1];
    const id = this.nextCustomerId++;
    const bill: CheckoutBillState = {
      id,
      sourceKind: params.sourceKind,
      sourceLabel: params.sourceLabel,
      status: 'walking_checkout',
      basePrice: params.basePrice,
      tip: params.tip,
      totalPay: params.totalPay,
      paid: false,
      patience: cfg.checkoutPatience,
      maxPatience: cfg.checkoutPatience,
      queueSlot: 0,
      pos: { ...params.startPos },
      targetPos: { ...COUNTER_BLUEPRINTS.exit_register.queueSlots[0] },
      yaw: 0,
      walkPhase: 0,
      members: params.members,
    };

    this.checkoutQueue.push(bill);
    this.reassignCheckoutSlots();

    if (!this.seenFlows.checkout) {
      this.seenFlows.checkout = true;
      this.showMessage('客人去出口收銀排隊，按 E 埋單！', 'cue', 4.8);
    }
  }

  private reassignCheckoutSlots(): void {
    const slots = COUNTER_BLUEPRINTS.exit_register.queueSlots;
    let slotIdx = 0;
    for (const bill of this.checkoutQueue) {
      if (bill.status === 'walking_checkout' || bill.status === 'waiting_checkout') {
        bill.queueSlot = slotIdx;
        const clamped = Math.min(slotIdx, slots.length - 1);
        const extraX = slotIdx >= slots.length ? -0.7 * (slotIdx - slots.length + 1) : 0;
        bill.targetPos = {
          x: Math.max(WALK_BOUNDS.minX + 0.2, slots[clamped].x + extraX),
          z: slots[clamped].z,
        };
        if (bill.status === 'waiting_checkout') {
          const dist = Math.hypot(bill.targetPos.x - bill.pos.x, bill.targetPos.z - bill.pos.z);
          if (dist > 0.12) {
            bill.status = 'walking_checkout';
          }
        }
        slotIdx++;
      }
    }
  }

  private updateDineInCustomers(dt: number): void {
    const cfg = NIGHT_CONFIGS[this.night - 1];

    for (const table of this.tables) {
      const cust = table.customer;
      if (!cust) continue;

      if (cust.status === 'entering') {
        const arrived = this.moveEntityToward(cust, cust.targetPos, dt, CUSTOMER_WALK_SPEED);
        if (arrived) {
          cust.status = 'waiting_order';
          cust.yaw = table.seatYaw;
          cust.maxPatience = cust.isTutorial ? 95 : cfg.preOrderPatience;
          cust.patience = cust.maxPatience;
        }
      } else if (cust.status === 'waiting_order' || cust.status === 'ordered') {
        cust.patience -= dt;
        if (cust.patience <= 0) {
          cust.patience = 0;
          cust.status = 'leaving_angry';
          cust.targetPos = { ...ENTRANCE_POS };
          this.nightStats.lost++;
          this.totalLost++;
          this.audio.playSfx('angry_leave');
          this.addPopup('走咗！', '#ff6b6b', table.pos.x, 2.0, table.pos.z);
          this.showMessage(`${table.label} 等唔切！`, 'warn', 2.4);
        }
      } else if (cust.status === 'eating') {
        cust.eatingTimer -= dt;
        if (cust.eatingTimer <= 0) {
          // Vacate table, mark dirty for cleaning, walk to exit cash register queue
          table.dirty = true;
          const bill = cust.pendingBill ?? {
            basePrice: RECIPES[cust.recipe].price,
            tip: 0,
            totalPay: RECIPES[cust.recipe].price,
          };
          this.enqueueCheckoutBill({
            sourceKind: 'dine_in',
            sourceLabel: table.label,
            basePrice: bill.basePrice,
            tip: bill.tip,
            totalPay: bill.totalPay,
            startPos: { ...table.seatPos },
            members: [{ shirtColor: cust.shirtColor, hairColor: cust.hairColor, offsetX: 0 }],
          });
          table.customer = null;
          this.addPopup('執枱＋埋單！', '#ffd166', table.pos.x, 1.85, table.pos.z);
          this.onStateChange?.(this);
        }
      } else if (cust.status === 'leaving_happy' || cust.status === 'leaving_angry') {
        const left = this.moveEntityToward(cust, cust.targetPos, dt, CUSTOMER_WALK_SPEED * 1.05);
        if (left) {
          table.customer = null;
        }
      }
    }
  }

  private updateGroupOrder(dt: number): void {
    const grp = this.groupTable.group;
    if (!grp) return;
    const cfg = NIGHT_CONFIGS[this.night - 1];

    if (grp.status === 'entering') {
      const arrived = this.moveEntityToward(grp, grp.targetPos, dt, CUSTOMER_WALK_SPEED);
      if (arrived) {
        grp.status = 'waiting_order';
        grp.yaw = this.groupTable.seatYaw;
        grp.maxPatience = grp.isTutorial ? 110 : cfg.preOrderPatience + 10;
        grp.patience = grp.maxPatience;
      }
    } else if (grp.status === 'waiting_order' || grp.status === 'ordered') {
      grp.patience -= dt;
      if (grp.patience <= 0) {
        grp.patience = 0;
        grp.status = 'leaving_angry';
        grp.targetPos = { ...ENTRANCE_POS };
        this.nightStats.lost++;
        this.totalLost++;
        this.audio.playSfx('angry_leave');
        this.addPopup('多人枱走咗！', '#ff6b6b', this.groupTable.pos.x, 2.0, this.groupTable.pos.z);
        this.showMessage('多人枱 等唔切！', 'warn', 2.4);
      }
    } else if (grp.status === 'eating') {
      grp.eatingTimer -= dt;
      if (grp.eatingTimer <= 0) {
        const bill = grp.pendingBill ?? {
          basePrice: RECIPES[grp.items[0]].price + RECIPES[grp.items[1]].price + GROUP_COMBO_BONUS,
          tip: 0,
          totalPay: RECIPES[grp.items[0]].price + RECIPES[grp.items[1]].price + GROUP_COMBO_BONUS,
        };
        this.enqueueCheckoutBill({
          sourceKind: 'group',
          sourceLabel: '多人枱',
          basePrice: bill.basePrice,
          tip: bill.tip,
          totalPay: bill.totalPay,
          startPos: { ...this.groupTable.seatPos },
          members: grp.members.map((m) => ({
            shirtColor: m.shirtColor,
            hairColor: m.hairColor,
            offsetX: m.offsetX * 0.65,
          })),
        });
        this.groupTable.group = null;
        this.addPopup('去出口埋單！', '#ffd166', this.groupTable.pos.x, 1.9, this.groupTable.pos.z);
        this.onStateChange?.(this);
      }
    } else if (grp.status === 'leaving_happy' || grp.status === 'leaving_angry') {
      const left = this.moveEntityToward(grp, grp.targetPos, dt, CUSTOMER_WALK_SPEED * 1.05);
      if (left) {
        this.groupTable.group = null;
      }
    }
  }

  private updateCheckoutQueue(dt: number): void {
    for (let i = this.checkoutQueue.length - 1; i >= 0; i--) {
      const bill = this.checkoutQueue[i];

      if (bill.status === 'walking_checkout') {
        const arrived = this.moveEntityToward(bill, bill.targetPos, dt, CUSTOMER_WALK_SPEED);
        if (arrived) {
          bill.status = 'waiting_checkout';
          bill.yaw = Math.PI; // Facing counter (-Z)
        }
      } else if (bill.status === 'waiting_checkout') {
        const drainRate = this.clearing ? 1.25 : 1.0;
        bill.patience -= dt * drainRate;
        if (bill.patience <= 0 && !bill.paid) {
          bill.patience = 0;
          bill.status = 'leaving_angry';
          bill.targetPos = { ...ENTRANCE_POS };
          this.nightStats.lost++;
          this.totalLost++;
          this.audio.playSfx('angry_leave');
          this.addPopup('走單！', '#ff6b6b', bill.pos.x, 2.0, bill.pos.z);
          this.showMessage('收銀排隊等唔切！', 'warn', 2.4);
          this.reassignCheckoutSlots();
        }
      } else if (bill.status === 'leaving_happy' || bill.status === 'leaving_angry') {
        const left = this.moveEntityToward(bill, bill.targetPos, dt, CUSTOMER_WALK_SPEED * 1.1);
        if (left) {
          this.checkoutQueue.splice(i, 1);
        }
      }
    }
  }

  private updateTakeawayCustomers(dt: number): void {
    const cfg = NIGHT_CONFIGS[this.night - 1];

    for (let i = this.takeawayCustomers.length - 1; i >= 0; i--) {
      const tw = this.takeawayCustomers[i];

      if (tw.status === 'entering_cashier') {
        const arrived = this.moveEntityToward(tw, tw.targetPos, dt, CUSTOMER_WALK_SPEED);
        if (arrived) {
          tw.status = 'waiting_order';
          tw.yaw = Math.PI;
          tw.maxPatience = tw.isTutorial ? 95 : cfg.preOrderPatience;
          tw.patience = tw.maxPatience;
        }
      } else if (tw.status === 'walking_pickup') {
        const arrived = this.moveEntityToward(tw, tw.targetPos, dt, CUSTOMER_WALK_SPEED);
        if (arrived) {
          tw.status = 'waiting_pickup';
          tw.yaw = Math.PI;
        }
        tw.patience -= dt * 0.4;
      } else if (tw.status === 'waiting_order' || tw.status === 'waiting_pickup') {
        tw.patience -= dt;
        if (tw.patience <= 0) {
          tw.patience = 0;
          tw.status = 'leaving_angry';
          tw.targetPos = { ...ENTRANCE_POS };
          this.nightStats.lost++;
          this.totalLost++;
          this.audio.playSfx('angry_leave');
          const tag = tw.orderNumber ? `#${String(tw.orderNumber).padStart(2, '0')} 走咗！` : '外賣走咗！';
          this.addPopup(tag, '#ff6b6b', tw.pos.x, 2.0, tw.pos.z);
          this.showMessage('外賣客 等唔切！', 'warn', 2.4);
        }
      } else if (tw.status === 'leaving_happy' || tw.status === 'leaving_angry') {
        const left = this.moveEntityToward(tw, tw.targetPos, dt, CUSTOMER_WALK_SPEED * 1.05);
        if (left) {
          this.takeawayCustomers.splice(i, 1);
        }
      }
    }
  }

  private moveEntityToward(
    entity: { pos: Vec2; yaw: number; walkPhase: number },
    target: Vec2,
    dt: number,
    speed: number
  ): boolean {
    const dx = target.x - entity.pos.x;
    const dz = target.z - entity.pos.z;
    const dist = Math.hypot(dx, dz);
    if (dist <= speed * dt + 0.05) {
      entity.pos.x = target.x;
      entity.pos.z = target.z;
      return true;
    }
    entity.pos.x += (dx / dist) * speed * dt;
    entity.pos.z += (dz / dist) * speed * dt;
    entity.yaw = Math.atan2(dx, dz);
    entity.walkPhase += dt * 11.0;
    return false;
  }

  private checkNightCompletion(): void {
    if (!this.clearing) return;
    const cfg = NIGHT_CONFIGS[this.night - 1];
    if (this.nextArrivalIdx < cfg.arrivals.length || this.pendingQueue.length > 0) return;

    const anyDineIn = this.tables.some((t) => t.customer !== null);
    const anyGroup = this.groupTable.group !== null;
    const anyTakeaway = this.takeawayCustomers.length > 0;
    const anyCheckout = this.checkoutQueue.length > 0;
    if (anyDineIn || anyGroup || anyTakeaway || anyCheckout) return;

    this.audio.playSfx('night_end');
    if (this.night >= 3) {
      this.screen = 'gameover';
    } else {
      this.screen = 'night_summary';
    }
    this.onStateChange?.(this);
  }

  public getNearestInteractable(): InteractableTarget | null {
    if (this.screen !== 'playing') return null;

    let best: { target: InteractableTarget; dist: number } | null = null;
    const maxEdgeDist = 1.48;

    const distToBox = (cx: number, cz: number, hx: number, hz: number) => {
      const dx = Math.max(0, Math.abs(this.player.x - cx) - hx);
      const dz = Math.max(0, Math.abs(this.player.z - cz) - hz);
      return Math.hypot(dx, dz);
    };

    const consider = (dist: number, target: InteractableTarget) => {
      if (dist <= maxEdgeDist && (!best || dist < best.dist)) {
        best = { dist, target };
      }
    };

    // 1. Dining tables
    for (const table of this.tables) {
      if (!table.unlocked) continue;
      const d = distToBox(table.pos.x, table.pos.z, table.halfSize.x, table.halfSize.z);
      let actionChip = '';
      const c = table.customer;
      if (table.dirty && (!c || c.status === 'leaving_happy' || c.status === 'leaving_angry')) {
        actionChip = 'E 執枱';
      } else if (c) {
        if (c.status === 'waiting_order') actionChip = 'E 落單';
        else if (c.status === 'ordered' && this.player.heldItem) {
          actionChip = 'E 上菜';
        }
      }
      if (actionChip) {
        consider(d, {
          kind: 'table',
          id: `table_${table.id}`,
          tableId: table.id,
          actionChip,
          worldX: table.pos.x,
          worldY: 2.35,
          worldZ: table.pos.z,
          ringRadius: 1.38,
        });
      }
    }

    // 2. Group table
    {
      const gt = this.groupTable;
      const d = distToBox(gt.pos.x, gt.pos.z, gt.halfSize.x, gt.halfSize.z);
      const g = gt.group;
      let actionChip = '';
      if (g) {
        if (g.status === 'waiting_order') actionChip = 'E 落單';
        else if (g.status === 'ordered' && this.player.heldItem) actionChip = 'E 上菜';
      }
      if (actionChip) {
        consider(d, {
          kind: 'group',
          id: 'group_table',
          actionChip,
          worldX: gt.pos.x,
          worldY: 2.45,
          worldZ: gt.pos.z,
          ringRadius: 1.72,
        });
      }
    }

    // 3. Exit Cash Register (出口收銀處)
    {
      const reg = this.counters.exit_register;
      const d = distToBox(reg.pos.x, reg.pos.z, reg.halfSize.x, reg.halfSize.z);
      const oldestWaiting = this.checkoutQueue.find((b) => !b.paid && b.status === 'waiting_checkout');
      const anyWalking = this.checkoutQueue.some((b) => !b.paid && b.status === 'walking_checkout');
      if (oldestWaiting) {
        consider(d, {
          kind: 'exit_register',
          id: 'counter_exit_register',
          actionChip: `E 埋單 $${oldestWaiting.totalPay}`,
          worldX: reg.pos.x,
          worldY: 2.25,
          worldZ: reg.pos.z,
          ringRadius: 1.22,
        });
      } else if (anyWalking) {
        consider(d, {
          kind: 'exit_register',
          id: 'counter_exit_register',
          actionChip: '等客埋單',
          worldX: reg.pos.x,
          worldY: 2.25,
          worldZ: reg.pos.z,
          ringRadius: 1.22,
        });
      }
    }

    // 4. All 9 Kitchen stations
    for (const sid of STATION_IDS) {
      const st = this.stations[sid];
      const d = distToBox(st.pos.x, st.pos.z, st.halfSize.x, st.halfSize.z);
      let actionChip = '';
      if (st.status === 'ready') {
        actionChip = this.player.heldItem ? '雙手已滿' : `E 攞${st.activeLabel}`;
      } else if (st.status === 'cooking') {
        actionChip = `${st.activeLabel} ${Math.round(st.progress * 100)}%`;
      } else {
        const opts = getStationOptions(sid, this.player.heldItem);
        if (opts.length === 1) {
          actionChip = `E ${opts[0].verb}`;
        } else if (opts.length > 1) {
          const pref = opts[this.getPreferredOptionIndex(sid, opts)];
          actionChip = `E ${pref.verb}`;
        }
      }

      if (actionChip) {
        consider(d, {
          kind: 'station',
          id: `station_${sid}`,
          stationId: sid,
          actionChip,
          worldX: st.pos.x,
          worldY: 2.28,
          worldZ: st.pos.z,
          ringRadius: 1.0,
        });
      }
    }

    // 5. Takeaway Cashier
    {
      const c = this.counters.cashier;
      const d = distToBox(c.pos.x, c.pos.z, c.halfSize.x, c.halfSize.z);
      const waitingAtCashier = this.takeawayCustomers.some((tw) => tw.status === 'waiting_order');
      if (waitingAtCashier) {
        consider(d, {
          kind: 'cashier',
          id: 'counter_cashier',
          actionChip: 'E 外賣落單',
          worldX: c.pos.x,
          worldY: 2.25,
          worldZ: c.pos.z,
          ringRadius: 1.22,
        });
      }
    }

    // 6. Packing Bench
    {
      const p = this.counters.packing;
      const d = distToBox(p.pos.x, p.pos.z, p.halfSize.x, p.halfSize.z);
      if (this.player.heldItem?.kind === 'dish') {
        consider(d, {
          kind: 'packing',
          id: 'counter_packing',
          actionChip: 'E 打包',
          worldX: p.pos.x,
          worldY: 2.25,
          worldZ: p.pos.z,
          ringRadius: 1.08,
        });
      }
    }

    // 7. Takeaway Pickup Counter
    {
      const pk = this.counters.pickup;
      const d = distToBox(pk.pos.x, pk.pos.z, pk.halfSize.x, pk.halfSize.z);
      const hasWaitingPickup = this.takeawayCustomers.some(
        (tw) => tw.status === 'waiting_pickup' || tw.status === 'walking_pickup'
      );
      if (hasWaitingPickup && this.player.heldItem) {
        consider(d, {
          kind: 'pickup',
          id: 'counter_pickup',
          actionChip: this.player.heldItem.kind === 'bag' ? 'E 交餐' : '要先打包',
          worldX: pk.pos.x,
          worldY: 2.25,
          worldZ: pk.pos.z,
          ringRadius: 1.22,
        });
      }
    }

    // 8. Discard Bin
    {
      const disc = this.counters.discard;
      const d = distToBox(disc.pos.x, disc.pos.z, disc.halfSize.x, disc.halfSize.z);
      if (this.player.heldItem) {
        consider(d, {
          kind: 'discard',
          id: 'discard',
          actionChip: 'E 棄置重整',
          worldX: disc.pos.x,
          worldY: 1.9,
          worldZ: disc.pos.z,
          ringRadius: 0.85,
        });
      }
    }

    return best ? (best as { target: InteractableTarget; dist: number }).target : null;
  }

  public interact(optionIndex?: number): void {
    if (this.screen !== 'playing') return;
    const target = this.getNearestInteractable();
    if (!target) return;

    switch (target.kind) {
      case 'table':
        if (target.tableId !== undefined) this.interactTable(target.tableId);
        break;
      case 'group':
        this.interactGroupTable();
        break;
      case 'exit_register':
        this.interactExitRegister();
        break;
      case 'station':
        if (target.stationId !== undefined) this.interactStation(target.stationId, optionIndex);
        break;
      case 'cashier':
        this.interactCashier();
        break;
      case 'packing':
        this.interactPacking();
        break;
      case 'pickup':
        this.interactPickup();
        break;
      case 'discard':
        this.interactDiscard();
        break;
    }
  }

  private interactTable(tableId: number): void {
    const table = this.tables.find((t) => t.id === tableId);
    if (!table) return;

    const cust = table.customer;

    // Clear dirty table
    if (table.dirty && (!cust || cust.status === 'leaving_happy' || cust.status === 'leaving_angry')) {
      table.dirty = false;
      this.audio.playSfx('pickup');
      this.addPopup('執乾淨！', '#7df09e', table.pos.x, 1.95, table.pos.z);
      this.onStateChange?.(this);
      return;
    }

    if (!cust) return;
    const cfg = NIGHT_CONFIGS[this.night - 1];

    if (cust.status === 'waiting_order') {
      cust.status = 'ordered';
      cust.maxPatience = cust.isTutorial ? 105 : cfg.orderPatience;
      cust.patience = cust.maxPatience;
      this.selectedOrderKey = `table_${table.id}`;
      this.stationChoiceOverride = {};
      this.audio.playSfx('order');
      this.addPopup(`${RECIPES[cust.recipe].short}！`, '#ffe484', table.pos.x, 1.95, table.pos.z);
      this.onStateChange?.(this);
      return;
    }

    if (cust.status === 'ordered') {
      const held = this.player.heldItem;
      if (!held) {
        this.audio.playSfx('wrong');
        this.showMessage('空手！', 'warn', 1.6);
        return;
      }
      if (held.kind === 'bag') {
        this.audio.playSfx('wrong');
        this.showMessage('外賣袋要去取餐！', 'warn', 2.0);
        return;
      }
      if (held.kind === 'prep') {
        this.audio.playSfx('wrong');
        this.showMessage(`${INTERMEDIATES[held.item].short} 未整好！${INTERMEDIATES[held.item].nextHint}`, 'warn', 2.4);
        return;
      }

      if (held.recipe === cust.recipe) {
        const basePrice = RECIPES[cust.recipe].price;
        const quickBonus = cust.patience / cust.maxPatience >= 0.38 ? 5 : 0;
        const totalPay = basePrice + quickBonus;

        // Calculate tip at service, defer payment to Exit Cash Register!
        cust.pendingBill = { basePrice, tip: quickBonus, totalPay };
        this.player.heldItem = null;
        cust.status = 'eating';
        cust.eatingTimer = 1.6;

        if (quickBonus > 0) {
          this.audio.playSfx('serve_tip');
          this.addPopup(`開餐 ★+$${quickBonus}`, '#8effa4', table.pos.x, 2.05, table.pos.z);
        } else {
          this.audio.playSfx('serve_good');
          this.addPopup('開餐！', '#ffe680', table.pos.x, 2.05, table.pos.z);
        }
        this.onStateChange?.(this);
        return;
      }

      this.audio.playSfx('wrong');
      const isHotColdMismatch =
        (held.recipe === 'hot_milk_tea' && cust.recipe === 'iced_milk_tea') ||
        (held.recipe === 'iced_milk_tea' && cust.recipe === 'hot_milk_tea');
      this.showMessage(
        isHotColdMismatch
          ? `錯冷熱！要 ${RECIPES[cust.recipe].short}`
          : `送錯餐！要 ${RECIPES[cust.recipe].short}`,
        'warn',
        2.2
      );
      this.addPopup('錯餐！', '#ff8270', table.pos.x, 1.95, table.pos.z);
    }
  }

  private interactGroupTable(): void {
    const grp = this.groupTable.group;
    if (!grp) return;
    const cfg = NIGHT_CONFIGS[this.night - 1];

    if (grp.status === 'waiting_order') {
      grp.status = 'ordered';
      grp.maxPatience = grp.isTutorial ? 120 : cfg.groupPatience;
      grp.patience = grp.maxPatience;
      this.selectedOrderKey = 'group_0';
      this.stationChoiceOverride = {};
      this.audio.playSfx('order');
      this.addPopup(
        `${RECIPES[grp.items[0]].short}＋${RECIPES[grp.items[1]].short}`,
        '#ffb8ec',
        this.groupTable.pos.x,
        2.05,
        this.groupTable.pos.z
      );
      this.onStateChange?.(this);
      return;
    }

    if (grp.status === 'ordered') {
      const held = this.player.heldItem;
      if (!held) {
        this.audio.playSfx('wrong');
        return;
      }
      if (held.kind === 'bag') {
        this.audio.playSfx('wrong');
        this.showMessage('外賣袋要去取餐！', 'warn', 2.0);
        return;
      }
      if (held.kind === 'prep') {
        this.audio.playSfx('wrong');
        this.showMessage(`${INTERMEDIATES[held.item].short} 未整好！`, 'warn', 2.0);
        return;
      }

      const matchIdx = grp.items.findIndex((item, idx) => item === held.recipe && !grp.delivered[idx]);
      if (matchIdx === -1) {
        const alreadyDelivered = grp.items.some((item, idx) => item === held.recipe && grp.delivered[idx]);
        this.audio.playSfx('wrong');
        this.showMessage(
          alreadyDelivered ? `已有${RECIPES[held.recipe].short}！` : '送錯餐！睇清套餐項目',
          'warn',
          2.0
        );
        return;
      }

      grp.delivered[matchIdx] = true;
      this.player.heldItem = null;

      if (grp.delivered[0] && grp.delivered[1]) {
        const basePrice = RECIPES[grp.items[0]].price + RECIPES[grp.items[1]].price + GROUP_COMBO_BONUS;
        const quickBonus = grp.patience / grp.maxPatience >= 0.36 ? 10 : 0;
        const totalPay = basePrice + quickBonus;

        // Calculate tip at service, defer payment to Exit Cash Register (group pays once)!
        grp.pendingBill = { basePrice, tip: quickBonus, totalPay };
        grp.status = 'eating';
        grp.eatingTimer = 1.8;

        if (quickBonus > 0) {
          this.audio.playSfx('serve_tip');
          this.addPopup(`套餐齊 ★+$${quickBonus}`, '#8effa4', this.groupTable.pos.x, 2.15, this.groupTable.pos.z);
        } else {
          this.audio.playSfx('serve_good');
          this.addPopup('套餐齊！', '#ffe680', this.groupTable.pos.x, 2.15, this.groupTable.pos.z);
        }
      } else {
        grp.patience = Math.min(grp.maxPatience, grp.patience + 12);
        this.audio.playSfx('order');
        this.addPopup(
          `✓ ${RECIPES[held.recipe].short} (1/2)`,
          '#9be2ff',
          this.groupTable.pos.x,
          2.1,
          this.groupTable.pos.z
        );
      }
      this.onStateChange?.(this);
    }
  }

  private interactExitRegister(): void {
    // Pay the oldest waiting unpaid bill in the ordered checkout line, exactly once.
    const oldest = this.checkoutQueue.find((b) => !b.paid && b.status === 'waiting_checkout');
    if (!oldest) {
      return;
    }

    oldest.paid = true;
    oldest.status = 'leaving_happy';
    oldest.targetPos = { ...ENTRANCE_POS };

    this.cash += oldest.totalPay;
    this.totalRevenue += oldest.totalPay;
    this.totalOrders++;
    this.nightStats.served++;
    this.nightStats.revenue += oldest.totalPay;
    this.nightStats.tips += oldest.tip;

    this.reassignCheckoutSlots();

    const reg = this.counters.exit_register;
    if (oldest.tip > 0) {
      this.audio.playSfx('serve_tip');
      this.addPopup(`+$${oldest.totalPay} 埋單★`, '#8effa4', reg.pos.x, 2.15, reg.pos.z);
    } else {
      this.audio.playSfx('serve_good');
      this.addPopup(`+$${oldest.totalPay} 埋單`, '#ffe680', reg.pos.x, 2.15, reg.pos.z);
    }
    this.onStateChange?.(this);
  }

  private interactCashier(): void {
    const waiting = this.takeawayCustomers.find((tw) => tw.status === 'waiting_order');
    if (!waiting) return;

    const cfg = NIGHT_CONFIGS[this.night - 1];
    const orderNum = this.nextOrderNumber++;
    waiting.orderNumber = orderNum;
    waiting.status = 'walking_pickup';
    waiting.maxPatience = waiting.isTutorial ? 105 : cfg.takeawayPatience;
    waiting.patience = waiting.maxPatience;
    this.selectedOrderKey = `tw_${waiting.id}`;
    this.stationChoiceOverride = {};

    const slot0Busy = this.takeawayCustomers.some(
      (tw) =>
        tw.id !== waiting.id &&
        (tw.status === 'walking_pickup' || tw.status === 'waiting_pickup') &&
        tw.pickupSlot === 0
    );
    waiting.pickupSlot = slot0Busy ? 1 : 0;
    waiting.targetPos = { ...COUNTER_BLUEPRINTS.pickup.customerSlots[waiting.pickupSlot] };

    this.audio.playSfx('order');
    const code = `#${String(orderNum).padStart(2, '0')}`;
    this.addPopup(
      `${code} ${RECIPES[waiting.recipe].short}`,
      '#9be2ff',
      this.counters.cashier.pos.x,
      2.0,
      this.counters.cashier.pos.z
    );
    this.onStateChange?.(this);
  }

  private interactPacking(): void {
    const held = this.player.heldItem;
    if (!held || held.kind !== 'dish') return;

    const match = this.takeawayCustomers.find(
      (tw) =>
        (tw.status === 'walking_pickup' || tw.status === 'waiting_pickup') &&
        tw.recipe === held.recipe &&
        tw.orderNumber !== null
    );

    if (!match || match.orderNumber === null) {
      this.audio.playSfx('wrong');
      this.showMessage('無對應外賣單！', 'warn', 2.0);
      return;
    }

    this.player.heldItem = {
      kind: 'bag',
      recipe: held.recipe,
      orderNumber: match.orderNumber,
    };
    this.audio.playSfx('pickup');
    const code = `#${String(match.orderNumber).padStart(2, '0')}`;
    this.addPopup(`${code} 打包好！`, '#7df09e', this.counters.packing.pos.x, 2.0, this.counters.packing.pos.z);
    this.onStateChange?.(this);
  }

  private interactPickup(): void {
    const held = this.player.heldItem;
    if (!held) return;

    if (held.kind !== 'bag') {
      this.audio.playSfx('wrong');
      this.showMessage('去打包枱打包先！', 'warn', 2.2);
      return;
    }

    let target = this.takeawayCustomers.find(
      (tw) =>
        (tw.status === 'waiting_pickup' || tw.status === 'walking_pickup') &&
        tw.orderNumber === held.orderNumber
    );
    if (!target) {
      target = this.takeawayCustomers.find(
        (tw) =>
          (tw.status === 'waiting_pickup' || tw.status === 'walking_pickup') &&
          tw.recipe === held.recipe
      );
    }

    if (!target) {
      this.audio.playSfx('wrong');
      this.showMessage('客人已離開！', 'warn', 2.0);
      return;
    }

    // Takeaway pays immediately on pickup handoff and leaves directly (NO second register visit!)
    const basePrice = RECIPES[target.recipe].price + TAKEAWAY_PACK_BONUS;
    const quickBonus = target.patience / target.maxPatience >= 0.38 ? 5 : 0;
    const totalPay = basePrice + quickBonus;

    this.player.heldItem = null;
    target.status = 'leaving_happy';
    target.targetPos = { ...ENTRANCE_POS };

    this.cash += totalPay;
    this.totalRevenue += totalPay;
    this.totalOrders++;
    this.nightStats.served++;
    this.nightStats.revenue += totalPay;
    this.nightStats.tips += quickBonus;

    if (quickBonus > 0) {
      this.audio.playSfx('serve_tip');
      this.addPopup(`+$${totalPay} 外賣★`, '#8effa4', this.counters.pickup.pos.x, 2.1, this.counters.pickup.pos.z);
    } else {
      this.audio.playSfx('serve_good');
      this.addPopup(`+$${totalPay} 外賣`, '#ffe680', this.counters.pickup.pos.x, 2.1, this.counters.pickup.pos.z);
    }
    this.onStateChange?.(this);
  }

  private interactStation(stationId: KitchenStationId, explicitOptionIndex?: number): void {
    const st = this.stations[stationId];

    if (st.status === 'ready') {
      if (this.player.heldItem !== null) {
        this.audio.playSfx('wrong');
        this.showMessage('雙手已滿！先放低或棄置', 'warn', 1.8);
        return;
      }
      const out = st.outputItem;
      st.status = 'idle';
      st.progress = 0;
      st.outputItem = null;
      st.activeLabel = '';
      st.activeIconKey = '';
      if (out) {
        this.player.heldItem = out;
        this.audio.playSfx('pickup');
        this.addPopup(`攞起 ${getHeldLabel(out)}`, '#ffe794', st.pos.x, 1.9, st.pos.z);
      }
      this.onStateChange?.(this);
      return;
    }

    if (st.status === 'cooking') {
      return;
    }

    // Idle station: check valid recipes/steps for current held item
    const options = getStationOptions(stationId, this.player.heldItem);
    if (options.length === 0) {
      this.audio.playSfx('wrong');
      if (this.player.heldItem?.kind === 'prep') {
        this.showMessage(INTERMEDIATES[this.player.heldItem.item].nextHint, 'warn', 2.2);
      } else {
        this.showMessage('材料唔啱，去棄置區重整', 'warn', 2.0);
      }
      return;
    }

    const optIdx =
      explicitOptionIndex !== undefined && explicitOptionIndex >= 0 && explicitOptionIndex < options.length
        ? explicitOptionIndex
        : this.getPreferredOptionIndex(stationId, options);
    const opt = options[optIdx];
    delete this.stationChoiceOverride[stationId];

    // Consume held ingredient/item if any
    this.player.heldItem = null;

    if (opt.duration <= 0) {
      // Instant pickup (e.g. 菠蘿包 from bakery display)
      this.player.heldItem = opt.output;
      this.audio.playSfx('pickup');
      this.addPopup(`攞起 ${opt.label}`, '#ffe794', st.pos.x, 1.9, st.pos.z);
      this.onStateChange?.(this);
      return;
    }

    st.status = 'cooking';
    st.progress = 0;
    st.duration = opt.duration;
    st.outputItem = opt.output;
    st.activeLabel = opt.label;
    st.activeIconKey = opt.iconKey;
    this.audio.playSfx('cook_start');
    this.onStateChange?.(this);
  }

  private interactDiscard(): void {
    if (!this.player.heldItem) return;
    this.player.heldItem = null;
    this.audio.playSfx('discard');
    this.addPopup('已棄置重整', '#ffaa88', this.counters.discard.pos.x, 1.7, this.counters.discard.pos.z);
    this.onStateChange?.(this);
  }

  public getNextStepBanner(): { recipeShort: string; stationLabel: string; verb: string; iconKey: string } | null {
    const held = this.player.heldItem;
    const focused = this.getFocusedRecipe();
    if (focused) {
      const hint = getNextStepForRecipe(focused.recipe, held);
      return {
        recipeShort: RECIPES[focused.recipe].short,
        stationLabel: hint.stationLabel,
        verb: hint.verb,
        iconKey: hint.iconKey,
      };
    }
    if (held?.kind === 'prep') {
      return {
        recipeShort: INTERMEDIATES[held.item].short,
        stationLabel: INTERMEDIATES[held.item].nextHint,
        verb: '',
        iconKey: held.item,
      };
    }
    return null;
  }

  private showMessage(text: string, kind: 'info' | 'warn' | 'cue', duration: number): void {
    this.feedbackMessage = text;
    this.feedbackKind = kind;
    this.feedbackTimer = duration;
  }

  private addPopup(text: string, color: string, x: number, y: number, z: number): void {
    this.popups.push({
      id: this.nextPopupId++,
      text,
      color,
      worldX: x,
      worldY: y,
      worldZ: z,
      age: 0,
      duration: 1.35,
    });
  }

  private updatePopups(dt: number): void {
    for (let i = this.popups.length - 1; i >= 0; i--) {
      const p = this.popups[i];
      p.age += dt;
      p.worldY += dt * 0.65;
      if (p.age >= p.duration) {
        this.popups.splice(i, 1);
      }
    }
  }
}
