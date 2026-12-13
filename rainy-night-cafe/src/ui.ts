import { offerBreakAd } from './playgama';
import * as THREE from 'three';
import { AudioManager } from './audio';
import {
  formatLocalized,
  getCounterLabel,
  getLanguage,
  getOptionName,
  getRecipeName,
  getRecipeShort,
  getRecipeStepSummary,
  getStationLabel,
  getTableLabel,
  t,
  toggleLanguage,
} from './i18n';
import { STATION_IDS } from './layout';
import { SHIFT_LABELS } from './shifts';
import { foodIcon } from './foodArt';
import { getHeldLabel, getMenuSection, getStationOptions, RECIPE_LIST, RECIPES } from './recipes';
import { GameSimulation, ORDER_GOAL, UPGRADE_COST } from './simulation';
import { DrinkOption, KitchenStationId, RecipeId } from './types';

const URGENT_ORDER_SECONDS = 12;

function optionLabel(option?: DrinkOption): string {
  return option ? getOptionName(option) : '';
}
function optionTag(option?: DrinkOption): string {
  return option ? `<small class="cafe-custom">${optionLabel(option)}</small>` : '';
}

// Consistent thick-ink cartoon SVG pictograms (visibly distinct Takeaway Bag vs Exit Cash Register)
const SVG: Record<string, string> = {
  clock: `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="#fff7e6" stroke="#1e1b18" stroke-width="2.4"/><path d="M12 7v5l3.5 2" fill="none" stroke="#1e1b18" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  coin: `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="#ffd24c" stroke="#1e1b18" stroke-width="2.4"/><text x="12" y="16" text-anchor="middle" font-size="12" font-weight="900" fill="#1e1b18">$</text></svg>`,
  receipt: `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-2.5-2-2.5 2-2.5-2L8 21l-2-2V3z" fill="#fff7e6" stroke="#1e1b18" stroke-width="2.3" stroke-linejoin="round"/><path d="M9 8h6M9 12h6M9 15.5h4" stroke="#1e1b18" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  menu: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3" fill="#ffd24c" stroke="#1e1b18" stroke-width="2.2"/><path d="M8 9h8M8 12.5h8M8 16h5" stroke="#1e1b18" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  tray: `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 16h18l-1.5 3.5h-15L3 16z" fill="#d4dae2" stroke="#1e1b18" stroke-width="2.2" stroke-linejoin="round"/><path d="M6 16a6 6 0 0 1 12 0" fill="#ffd24c" stroke="#1e1b18" stroke-width="2.2"/></svg>`,
  soundOn: `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h4l5-4v13l-5-4H4v-5z" fill="#ffd24c" stroke="#1e1b18" stroke-width="2.3" stroke-linejoin="round"/><path d="M16.5 8.5a4.5 4.5 0 0 1 0 7M19 6a8 8 0 0 1 0 12" fill="none" stroke="#1e1b18" stroke-width="2.3" stroke-linecap="round"/></svg>`,
  soundOff: `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h4l5-4v13l-5-4H4v-5z" fill="#d6d0c4" stroke="#1e1b18" stroke-width="2.3" stroke-linejoin="round"/><path d="M16.5 9l4.5 6M21 9l-4.5 6" stroke="#e03e36" stroke-width="2.5" stroke-linecap="round"/></svg>`,
  pause: `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4.5" height="14" rx="1.5" fill="#1e1b18"/><rect x="13.5" y="5" width="4.5" height="14" rx="1.5" fill="#1e1b18"/></svg>`,
  play: `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5l12 7-12 7V5z" fill="#1e1b18" stroke="#1e1b18" stroke-width="1.5" stroke-linejoin="round"/></svg>`,

  // Distinct Takeaway Bag vs Exit Cash Register pictograms
  bag: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="7" width="14" height="13.5" rx="2.5" fill="#d49d5e" stroke="#1e1b18" stroke-width="2.2"/><rect x="5" y="12" width="14" height="3.5" fill="#e03e36" stroke="#1e1b18" stroke-width="1.6"/><path d="M9 7a3 3 0 0 1 6 0" fill="none" stroke="#1e1b18" stroke-width="2.2"/></svg>`,
  register: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="10" width="17" height="10" rx="2.2" fill="#3da87e" stroke="#1e1b18" stroke-width="2.2"/><rect x="6" y="4.5" width="10" height="5.5" rx="1.2" fill="#ffd24c" stroke="#1e1b18" stroke-width="2"/><path d="M3.5 15.5h17" stroke="#1e1b18" stroke-width="2"/><circle cx="12" cy="17.8" r="1.2" fill="#fff7e6"/><text x="11" y="9" text-anchor="middle" font-size="5.8" font-weight="900" fill="#1e1b18">$</text></svg>`,

  dine: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="#fff7e6" stroke="#1e1b18" stroke-width="2.2"/><circle cx="12" cy="12" r="4.5" fill="#ffd24c" stroke="#1e1b18" stroke-width="1.8"/></svg>`,
  group: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><circle cx="8.5" cy="8.5" r="3.2" fill="#ff9ed2" stroke="#1e1b18" stroke-width="2"/><circle cx="15.5" cy="8.5" r="3.2" fill="#8ad8ff" stroke="#1e1b18" stroke-width="2"/><path d="M3.5 19a5 5 0 0 1 10 0M10.5 19a5 5 0 0 1 10 0" fill="#fff7e6" stroke="#1e1b18" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  broom: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M16 4l-6 9" stroke="#1e1b18" stroke-width="2.5" stroke-linecap="round"/><path d="M6 13l8 4-3 4-7-3.5L6 13z" fill="#ffd24c" stroke="#1e1b18" stroke-width="2.2" stroke-linejoin="round"/></svg>`,
  trash: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 7h12l-1 13H7L6 7z" fill="#e03e36" stroke="#1e1b18" stroke-width="2.2" stroke-linejoin="round"/><path d="M4.5 7h15M9.5 4h5" stroke="#1e1b18" stroke-width="2.3" stroke-linecap="round"/></svg>`,
  person: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5" fill="#fff7e6" stroke="#1e1b18" stroke-width="2.2"/><path d="M5.5 19.5a6.5 6.5 0 0 1 13 0" fill="#fff7e6" stroke="#1e1b18" stroke-width="2.2" stroke-linecap="round"/></svg>`,

  // 10 Distinct Recipe Icons
  pineapple_bun: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="14" rx="9" ry="6.2" fill="#e8a138" stroke="#1e1b18" stroke-width="2.2"/><path d="M6.5 11.5l3.5 2 4-2 3.5 2M8 9.5l4 2 4-2" fill="none" stroke="#8a4b10" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  pineapple_butter: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="14" rx="9" ry="6" fill="#e8a138" stroke="#1e1b18" stroke-width="2.2"/><rect x="4.5" y="12.5" width="15" height="3.6" rx="1" fill="#ffe44d" stroke="#1e1b18" stroke-width="1.8"/><path d="M7 10l3 1.5 3-1.5 3 1.5" fill="none" stroke="#8a4b10" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  hot_milk_tea: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 8h10l-1.1 10.5a2 2 0 0 1-2 1.8H8.6a2 2 0 0 1-2-1.8L5.5 8z" fill="#c97936" stroke="#1e1b18" stroke-width="2.2"/><path d="M15.5 10.5h2.4a2 2 0 0 1 0 4H15" fill="none" stroke="#1e1b18" stroke-width="2.1"/><path d="M8.5 5.2c0-1.2 1.2-1.2 1.2-2.4M12 5.2c0-1.2 1.2-1.2 1.2-2.4" fill="none" stroke="#e03e36" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  iced_milk_tea: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6h11l-1.3 14.5H7.8L6.5 6z" fill="#d99552" stroke="#1e1b18" stroke-width="2.2" stroke-linejoin="round"/><rect x="8.5" y="8" width="3.5" height="3.5" rx="0.6" fill="#d8f4ff" stroke="#1e1b18" stroke-width="1.4"/><rect x="12.5" y="10.5" width="3.2" height="3.2" rx="0.6" fill="#d8f4ff" stroke="#1e1b18" stroke-width="1.4"/><path d="M14.5 2.5L12.5 8" stroke="#2d8cd6" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  iced_lemon_tea: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6h11l-1.3 14.5H7.8L6.5 6z" fill="#b84b18" stroke="#1e1b18" stroke-width="2.2" stroke-linejoin="round"/><circle cx="12" cy="13" r="3.8" fill="#ffe44d" stroke="#1e1b18" stroke-width="1.6"/><rect x="8.5" y="7.5" width="3.2" height="3.2" rx="0.5" fill="#d8f4ff" stroke="#1e1b18" stroke-width="1.3"/><path d="M14.5 2.5L13 7.5" stroke="#3da87e" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  yuenyeung: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 7.5h10l-1.1 11a2 2 0 0 1-2 1.8H8.6a2 2 0 0 1-2-1.8L5.5 7.5z" fill="#6b3e26" stroke="#1e1b18" stroke-width="2.2"/><path d="M10.5 7.5h5l-1 11a2 2 0 0 1-2 1.8h-2V7.5z" fill="#c97936"/><path d="M15.5 10.5h2.4a2 2 0 0 1 0 4H15" fill="none" stroke="#1e1b18" stroke-width="2.1"/><ellipse cx="10.5" cy="7.5" rx="5" ry="1.8" fill="#fff0d4" stroke="#1e1b18" stroke-width="1.6"/></svg>`,
  luncheon_noodles: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 12h17a8.5 8.5 0 0 1-17 0z" fill="#e03e36" stroke="#1e1b18" stroke-width="2.2"/><ellipse cx="12" cy="12" rx="8.5" ry="3.2" fill="#ffe180" stroke="#1e1b18" stroke-width="2"/><rect x="6.5" y="9.2" width="5" height="3.2" rx="0.8" fill="#ff7d7d" stroke="#1e1b18" stroke-width="1.4"/><circle cx="15" cy="11" r="2.6" fill="#ffffff" stroke="#1e1b18" stroke-width="1.3"/><circle cx="15" cy="11" r="1.2" fill="#ffb703"/></svg>`,
  french_toast: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="7" width="16" height="12" rx="2.5" fill="#e69b2e" stroke="#1e1b18" stroke-width="2.2"/><path d="M6 12c2 2 4-1 6 1s4-1 6 1" fill="none" stroke="#994b00" stroke-width="2" stroke-linecap="round"/><rect x="9.5" y="9" width="5" height="4" rx="0.8" fill="#ffe44d" stroke="#1e1b18" stroke-width="1.6"/></svg>`,
  club_sandwich: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><polygon points="4,18 12,5 20,18" fill="#f3c677" stroke="#1e1b18" stroke-width="2.2" stroke-linejoin="round"/><path d="M6.5 14.5h11" stroke="#4caf50" stroke-width="2.2"/><path d="M7.5 12.2h9" stroke="#ff7d7d" stroke-width="2"/><circle cx="12" cy="4.5" r="1.4" fill="#e03e36" stroke="#1e1b18" stroke-width="1.2"/></svg>`,
  curry_fishballs: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20L20 4" stroke="#7a4b20" stroke-width="2.4" stroke-linecap="round"/><circle cx="9.5" cy="14.5" r="3" fill="#f2a900" stroke="#1e1b18" stroke-width="1.8"/><circle cx="13.2" cy="10.8" r="3" fill="#e68a00" stroke="#1e1b18" stroke-width="1.8"/><circle cx="16.8" cy="7.2" r="2.8" fill="#f2a900" stroke="#1e1b18" stroke-width="1.8"/></svg>`,

  // Intermediates & Station Icons
  brewed_tea: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9h10v8a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4V9z" fill="#b86b2e" stroke="#1e1b18" stroke-width="2.1"/><path d="M16 11h3l-1.5 3.5H16" fill="none" stroke="#1e1b18" stroke-width="2"/><path d="M8 6h6v3H8z" fill="#d4dae2" stroke="#1e1b18" stroke-width="1.8"/></svg>`,
  cold_milk_tea_base: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6h11l-1.3 14.5H7.8L6.5 6z" fill="#d99552" stroke="#1e1b18" stroke-width="2.2"/></svg>`,
  lemon_tea_base: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6h11l-1.3 14.5H7.8L6.5 6z" fill="#b84b18" stroke="#1e1b18" stroke-width="2.2"/><circle cx="12" cy="14" r="3.4" fill="#ffe44d" stroke="#1e1b18" stroke-width="1.5"/></svg>`,
  tea_with_coffee: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="6.5" fill="#59321c" stroke="#1e1b18" stroke-width="2.1"/><path d="M12 6.5a6.5 6.5 0 0 1 0 13" fill="#c97936"/></svg>`,
  boiled_noodles: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 10c2-3 5 3 7 0s5 3 7 0M5 14c2-3 5 3 7 0s5 3 7 0M5 18c2-3 5 3 7 0s5 3 7 0" fill="none" stroke="#f5c84c" stroke-width="2.5" stroke-linecap="round"/></svg>`,
  noodle_bowl: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 12h17a8.5 8.5 0 0 1-17 0z" fill="#fff7e6" stroke="#1e1b18" stroke-width="2.2"/><ellipse cx="12" cy="12" rx="8.5" ry="3" fill="#ffe180" stroke="#1e1b18" stroke-width="1.8"/></svg>`,
  egg_bread: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="4.5" y="7" width="15" height="11" rx="2.5" fill="#ffe46b" stroke="#1e1b18" stroke-width="2.1"/></svg>`,
  fried_toast: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="4.5" y="7" width="15" height="11" rx="2.5" fill="#d98a26" stroke="#1e1b18" stroke-width="2.1"/></svg>`,
  toasted_bread: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9a4 4 0 0 1 14 0v10H5V9z" fill="#d4964a" stroke="#1e1b18" stroke-width="2.1"/></svg>`,
  assembled_sandwich: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="7" width="16" height="11" rx="2" fill="#f3c677" stroke="#1e1b18" stroke-width="2.1"/><path d="M4 11h16" stroke="#4caf50" stroke-width="2.2"/><path d="M4 14h16" stroke="#ff7d7d" stroke-width="2"/></svg>`,
  simmered_fishballs: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="14" r="3.2" fill="#f2a900" stroke="#1e1b18" stroke-width="1.8"/><circle cx="15" cy="14" r="3.2" fill="#e68a00" stroke="#1e1b18" stroke-width="1.8"/><circle cx="12" cy="9.5" r="3.2" fill="#f2a900" stroke="#1e1b18" stroke-width="1.8"/></svg>`,

  // Station icons
  st_bakery: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="14" rx="8.5" ry="5.5" fill="#e8a138" stroke="#1e1b18" stroke-width="2.1"/></svg>`,
  st_kettle: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9h10v8a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4V9z" fill="#c97936" stroke="#1e1b18" stroke-width="2.1"/><path d="M16 11h3l-1.5 3.5H16" fill="none" stroke="#1e1b18" stroke-width="2"/></svg>`,
  st_espresso: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="2.5" fill="#4a4e58" stroke="#1e1b18" stroke-width="2.1"/><rect x="7" y="13" width="6" height="5" fill="#6b3e26" stroke="#1e1b18" stroke-width="1.5"/></svg>`,
  st_cup: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 7h10l-1.2 12H7.2L6 7z" fill="#fff7e6" stroke="#1e1b18" stroke-width="2.1"/><path d="M16 10h2.5a2 2 0 0 1 0 4H15.5" fill="none" stroke="#1e1b18" stroke-width="2"/></svg>`,
  st_ice: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="4.5" y="5" width="15" height="14" rx="2.5" fill="#9be2ff" stroke="#1e1b18" stroke-width="2.1"/><path d="M12 7.5v9M7.5 12h9" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/></svg>`,
  st_stove: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 10h15v6a4 4 0 0 1-4 4h-7a4 4 0 0 1-4-4v-6z" fill="#d4dae2" stroke="#1e1b18" stroke-width="2.1"/><path d="M8 6.5c0-1.5 1.5-1.5 1.5-3M14 6.5c0-1.5 1.5-1.5 1.5-3" fill="none" stroke="#ff6b57" stroke-width="2" stroke-linecap="round"/></svg>`,
  st_griddle: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="9" width="17" height="9" rx="2" fill="#525866" stroke="#1e1b18" stroke-width="2.1"/><circle cx="10" cy="13.5" r="2.2" fill="#ffffff"/><circle cx="10" cy="13.5" r="1" fill="#ffb703"/></svg>`,
  st_curry: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 10h15v6a4 4 0 0 1-4 4h-7a4 4 0 0 1-4-4v-6z" fill="#e68a00" stroke="#1e1b18" stroke-width="2.1"/><circle cx="10" cy="10" r="2" fill="#ffd24c"/><circle cx="14.5" cy="10" r="2" fill="#ffd24c"/></svg>`,
  st_prep: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="7" width="17" height="11" rx="2.5" fill="#d49d5e" stroke="#1e1b18" stroke-width="2.1"/><path d="M7 15l8-6" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/></svg>`,
};

function iconFor(key: string): string {
  return SVG[key] ?? foodIcon(key) ?? SVG.dine;
}

export class GameUI {
  private sim: GameSimulation;
  private audio: AudioManager;
  private hudLayer: HTMLElement;
  private overlayLayer: HTMLElement;
  private worldLayer: HTMLElement;
  private badgeMarkup = '';
  private badgeLayer = document.createElement('div');
  private choicePanel = document.createElement('div');
  private ledger = document.createElement('aside');
  private ledgerKey = '';
  private ledgerNext = document.createElement('button');
  private ledgerNextKey = '';
  private ledgerChoices = document.createElement('div');
  private sort: 'time' | 'table' | 'station' = 'time';
  private folded = matchMedia('(any-pointer: coarse)').matches;
  private guidance = true;
  private destination = '';
  private shiftStats?: GameSimulation['nightStats'];
  private seen = new WeakSet<object>();
  private demand = new Map<RecipeId, number>();
  private losses = [0,0,0];
  private longest = 0;
  private choiceKey = '';

  private helpOpen = false;
  private menuOpen = false;
  private lastOverlayKey = '';
  private lastMuted = false;

  private hudNightPill!: HTMLElement;
  private hudNightEl!: HTMLElement;
  private hudTimerPill!: HTMLElement;
  private hudTimerEl!: HTMLElement;
  private hudCashPill!: HTMLElement;
  private hudCashEl!: HTMLElement;
  private hudOrdersPill!: HTMLElement;
  private hudOrdersEl!: HTMLElement;
  private hudCheckoutEl!: HTMLElement;
  private hudCheckoutValEl!: HTMLElement;
  private hudQueueEl!: HTMLElement;
  private hudQueueValEl!: HTMLElement;
  private hudHeldPill!: HTMLElement;
  private hudHeldEl!: HTMLElement;
  private hudNextStepEl!: HTMLElement;
  private hudLangBtn!: HTMLButtonElement;
  private hudMuteBtn!: HTMLButtonElement;
  private hudPauseBtn!: HTMLButtonElement;
  private hudHelpBtn!: HTMLButtonElement;
  private hudMenuBtn!: HTMLButtonElement;
  private hudMenuLabelEl!: HTMLElement;
  private hudCueEl!: HTMLElement;

  private projVec = new THREE.Vector3();

  constructor(sim: GameSimulation, audio: AudioManager) {
    this.sim = sim;
    this.audio = audio;
    this.hudLayer = document.getElementById('hud-layer')!;
    this.overlayLayer = document.getElementById('overlay-layer')!;
    this.worldLayer = document.getElementById('world-layer')!;
    this.choicePanel.className = 'station-choices';
    this.choicePanel.hidden = true;
    this.worldLayer.replaceChildren(this.badgeLayer,this.choicePanel);
    this.buildHudDom();
    this.ledger.className = 'order-ledger';
    this.ledgerNext.type = 'button';
    this.ledgerNext.hidden = true;
    this.ledgerNext.className = 'ledger-next';
    this.ledger.append(this.ledgerNext, this.ledgerChoices);
    this.hudLayer.append(this.ledger);
    this.ledger.addEventListener('click', e => {
      const btn = (e.target as HTMLElement).closest('button');
      if (!btn) return;
      this.audio.playSfx('ui_click');
      if (btn.dataset.order) this.sim.selectOrder(btn.dataset.order);
      if (btn.dataset.action === 'sort') this.sort = this.sort === 'table' ? 'station' : this.sort === 'station' ? 'time' : 'table';
      if (btn.dataset.action === 'fold') this.folded = !this.folded;
      if (btn.dataset.action === 'guide') this.guidance = !this.guidance;
      this.ledgerKey = '';
    });
    this.syncHudStaticLabels();
    this.bindWorldDelegation();
  }

  public onLanguageChanged(): void {
    this.syncHudStaticLabels();
    this.lastOverlayKey = '';
    this.renderOverlayIfChanged();
  }

  public toggleMenu(): void {
    this.audio.unlock();
    this.audio.playSfx('ui_click');
    this.helpOpen = false;
    this.menuOpen = !this.menuOpen;
    if (this.menuOpen && this.sim.screen === 'playing') {
      this.sim.pause();
    } else if (!this.menuOpen && this.sim.screen === 'paused') {
      this.sim.resume();
    }
    this.renderOverlayIfChanged();
  }

  private renderLangToggleInner(): string {
    const lang = getLanguage();
    const zhCls = lang === 'zh-HK' ? 'lang-pill-active' : 'lang-pill-inactive';
    const enCls = lang === 'en' ? 'lang-pill-active' : 'lang-pill-inactive';
    return `<span class="${zhCls}">繁</span><span class="${enCls}">EN</span>`;
  }

  private renderLangToggleBtn(id: string): string {
    return `<button class="icon-btn lang-btn" id="${id}" type="button" aria-label="${t('lang.switchAria')}" title="${t('lang.switchTitle')}">${this.renderLangToggleInner()}</button>`;
  }

  private bindLangToggle(id: string): void {
    document.getElementById(id)?.addEventListener('click', () => {
      this.audio.unlock();
      this.audio.playSfx('ui_click');
      toggleLanguage();
    });
  }

  private bindWorldDelegation(): void {
    this.worldLayer.addEventListener('click', (e) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const choiceBtn = target.closest('[data-station-choice]') as HTMLElement | null;
      if (choiceBtn) {
        const station = choiceBtn.dataset.stationId as KitchenStationId;
        const idx = Number(choiceBtn.dataset.stationChoice);
        this.audio.unlock();
        this.audio.playSfx('ui_click');
        this.sim.chooseStationOption(station, idx);
        return;
      }

      const ticketEl = target.closest('[data-select-order]') as HTMLElement | null;
      if (ticketEl && ticketEl.dataset.selectOrder) {
        this.audio.unlock();
        this.audio.playSfx('ui_click');
        this.sim.selectOrder(ticketEl.dataset.selectOrder);
      }
    });
  }

  private buildHudDom(): void {
    this.hudLayer.innerHTML = `
      <div class="hud-top-stack">
        <div class="hud-top">
          <div class="hud-group">
            <div class="hud-pill night-pill" id="hud-night-pill">
              <span id="hud-night"></span>
            </div>
            <div class="hud-pill" id="hud-timer-pill">
              ${SVG.clock}<span id="hud-timer">02:25</span>
            </div>
            <div class="hud-pill cash-pill" id="hud-cash-pill">
              ${SVG.coin}<span id="hud-cash">$0</span>
            </div>
            <div class="hud-pill" id="hud-orders-pill">
              ${SVG.receipt}<span id="hud-orders">0/${ORDER_GOAL}</span>
            </div>
            <div class="hud-pill checkout-pill" id="hud-checkout" style="display:none;">
              ${SVG.register}<span id="hud-checkout-val">×0</span>
            </div>
            <div class="hud-pill queue-pill" id="hud-queue" style="display:none;">
              ${SVG.person}<span id="hud-queue-val">×0</span>
            </div>
          </div>
          <div class="hud-group">
            ${this.renderLangToggleBtn('btn-hud-lang')}
            <button class="icon-btn menu-btn" id="btn-hud-menu" type="button">${SVG.menu}<span id="hud-menu-label"></span></button>
            <button class="icon-btn" id="btn-hud-help" type="button">?</button>
            <button class="icon-btn" id="btn-mute" type="button">${SVG.soundOn}</button>
            <button class="icon-btn" id="btn-pause" type="button">${SVG.pause}</button>
          </div>
        </div>
        <div class="hud-center-cues">
          <div class="cue-chip" id="hud-cue" role="status" style="display:none;"></div>
        </div>
      </div>
      <div class="hud-bottom-center">
        <div class="hud-bottom-row">
          <div class="tray-pill" id="hud-held-pill">
            ${SVG.tray}<span id="hud-held"></span>
          </div>
          <button class="tray-mini" id="cafe-customize" type="button" hidden></button>
          <button class="tray-mini" id="cafe-tray-swap" type="button" hidden></button>
          <div class="next-step-pill" id="hud-next-step"  style="display:none;"></div>
        </div>
      </div>
    `;

    this.hudNightPill = document.getElementById('hud-night-pill')!;
    this.hudNightEl = document.getElementById('hud-night')!;
    this.hudTimerPill = document.getElementById('hud-timer-pill')!;
    this.hudTimerEl = document.getElementById('hud-timer')!;
    this.hudCashPill = document.getElementById('hud-cash-pill')!;
    this.hudCashEl = document.getElementById('hud-cash')!;
    this.hudOrdersPill = document.getElementById('hud-orders-pill')!;
    this.hudOrdersEl = document.getElementById('hud-orders')!;
    this.hudCheckoutEl = document.getElementById('hud-checkout')!;
    this.hudCheckoutValEl = document.getElementById('hud-checkout-val')!;
    this.hudQueueEl = document.getElementById('hud-queue')!;
    this.hudQueueValEl = document.getElementById('hud-queue-val')!;
    this.hudHeldPill = document.getElementById('hud-held-pill')!;
    document.getElementById('cafe-customize')!.onclick = () => this.sim.seasonDrink();
    document.getElementById('cafe-tray-swap')!.onclick = () => this.sim.swapTray();
    this.hudHeldEl = document.getElementById('hud-held')!;
    this.hudNextStepEl = document.getElementById('hud-next-step')!;
    this.hudLangBtn = document.getElementById('btn-hud-lang') as HTMLButtonElement;
    this.hudMuteBtn = document.getElementById('btn-mute') as HTMLButtonElement;
    this.hudPauseBtn = document.getElementById('btn-pause') as HTMLButtonElement;
    this.hudHelpBtn = document.getElementById('btn-hud-help') as HTMLButtonElement;
    this.hudMenuBtn = document.getElementById('btn-hud-menu') as HTMLButtonElement;
    this.hudMenuLabelEl = document.getElementById('hud-menu-label')!;
    this.hudCueEl = document.getElementById('hud-cue')!;

    this.hudLangBtn.addEventListener('click', () => {
      this.audio.unlock();
      this.audio.playSfx('ui_click');
      toggleLanguage();
    });

    this.hudMuteBtn.addEventListener('click', () => {
      this.audio.unlock();
      const muted = this.audio.toggleMute();
      this.audio.playSfx('ui_click');
      this.syncMuteIcon(muted);
    });

    this.hudPauseBtn.addEventListener('click', () => {
      this.audio.unlock();
      this.audio.playSfx('ui_click');
      this.helpOpen = false;
      this.menuOpen = false;
      this.sim.togglePause();
    });

    this.hudHelpBtn.addEventListener('click', () => {
      this.audio.unlock();
      this.audio.playSfx('ui_click');
      this.menuOpen = false;
      this.helpOpen = !this.helpOpen;
      if (this.helpOpen && this.sim.screen === 'playing') {
        this.sim.pause();
      } else if (!this.helpOpen && this.sim.screen === 'paused') {
        this.sim.resume();
      }
      this.renderOverlayIfChanged();
    });

    this.hudMenuBtn.addEventListener('click', () => {
      this.toggleMenu();
    });
  }

  private syncHudStaticLabels(): void {
    this.hudNightPill.setAttribute('aria-label', t('hud.nightAria'));
    this.hudTimerPill.setAttribute('aria-label', t('hud.timerAria'));
    this.hudCashPill.setAttribute('aria-label', t('hud.cashAria'));
    this.hudOrdersPill.setAttribute('aria-label', t('hud.ordersAria'));
    this.hudCheckoutEl.setAttribute('aria-label', t('hud.checkoutAria'));
    this.hudQueueEl.setAttribute('aria-label', t('hud.queueAria'));
    this.hudHeldPill.setAttribute('aria-label', t('hud.heldAria'));

    this.hudLangBtn.innerHTML = this.renderLangToggleInner();
    this.hudLangBtn.setAttribute('aria-label', t('lang.switchAria'));
    this.hudLangBtn.setAttribute('title', t('lang.switchTitle'));

    this.hudMenuLabelEl.textContent = t('hud.menu');
    this.hudMenuBtn.setAttribute('aria-label', t('hud.menuAria'));
    this.hudMenuBtn.setAttribute('title', t('hud.menuAria'));

    this.hudHelpBtn.setAttribute('aria-label', t('hud.helpAria'));
    this.hudHelpBtn.setAttribute('title', t('hud.helpAria'));

    this.syncMuteIcon(this.audio.isMuted());
    this.hudPauseBtn.setAttribute(
      'aria-label',
      this.sim.screen === 'paused' ? t('hud.resumeAria') : t('hud.pauseAria')
    );
    this.hudPauseBtn.setAttribute(
      'title',
      this.sim.screen === 'paused' ? t('hud.resumeAria') : t('hud.pauseAria')
    );
  }

  private syncMuteIcon(muted: boolean): void {
    this.hudMuteBtn.innerHTML = muted ? SVG.soundOff : SVG.soundOn;
    const label = muted ? t('hud.soundOffAria') : t('hud.soundOnAria');
    this.hudMuteBtn.setAttribute('aria-label', label);
    this.hudMuteBtn.setAttribute('title', label);
    this.hudMuteBtn.className = muted ? 'icon-btn muted' : 'icon-btn';
  }

  public update(camera: THREE.Camera, width: number, height: number): void {
    const isPlaying = this.sim.screen === 'playing';
    this.hudLayer.style.display = isPlaying ? 'flex' : 'none';
    this.worldLayer.style.display = isPlaying ? 'block' : 'none';
    document.getElementById('app')?.classList.toggle('cafe-rush', isPlaying && this.sim.rushAnnounced && !this.sim.clearing);

    if (isPlaying || this.sim.screen === 'night_summary' || this.sim.screen === 'gameover') this.recordShift();
    if (this.sim.screen !== 'title') {
      const selected = SHIFT_LABELS[this.sim.night - 1];
      this.hudNightEl.textContent = this.sim.careerConfig
        ? (getLanguage()==='en'?'Day '+document.body.dataset.day:'第 '+document.body.dataset.day+' 日')
        : this.sim.endless ? t('market.tier', { n: this.sim.marketTier }) : this.sim.singleShift ? selected.title[getLanguage()==='en'?1:0] : t('hud.night', { n: this.sim.night });
      if (this.sim.endless) {
        this.hudTimerEl.textContent = '♥'.repeat(this.sim.marketLives) + '♡'.repeat(3 - this.sim.marketLives);
        this.hudTimerPill.setAttribute('aria-label', t('market.lives', { n: this.sim.marketLives }));
        this.hudTimerPill.className = this.sim.marketLives === 1 ? 'hud-pill rush-pill' : 'hud-pill';
      } else if (this.sim.clearing) {
        this.hudTimerEl.textContent = t('hud.clearing');
        this.hudTimerPill.className = 'hud-pill rush-pill';
      } else {
        const secs = Math.ceil(this.sim.nightTimer);
        const mm = Math.floor(secs / 60).toString().padStart(2, '0');
        const ss = (secs % 60).toString().padStart(2, '0');
        this.hudTimerEl.textContent = `${mm}:${ss}`;
        this.hudTimerPill.className = secs <= 20 ? 'hud-pill rush-pill' : 'hud-pill';
      }
      this.hudCashEl.textContent = `$${this.sim.cash}`;
      if (!this.sim.endless) this.hudTimerPill.setAttribute('aria-label', t('hud.timerAria'));
      this.hudOrdersEl.textContent = this.sim.endless ? String(this.sim.totalOrders) : `${this.sim.totalOrders}/${this.sim.careerConfig ? document.body.dataset.goal : this.sim.singleShift ? selected.goal : ORDER_GOAL}`;

      const checkoutCount = this.sim.getWaitingCheckoutCount();
      if (checkoutCount > 0 && isPlaying) {
        this.hudCheckoutEl.style.display = 'inline-flex';
        this.hudCheckoutValEl.textContent = `×${checkoutCount}`;
      } else {
        this.hudCheckoutEl.style.display = 'none';
      }

      if (this.sim.queuedArrivals > 0 && isPlaying) {
        this.hudQueueEl.style.display = 'inline-flex';
        this.hudQueueValEl.textContent = `×${this.sim.queuedArrivals}`;
      } else {
        this.hudQueueEl.style.display = 'none';
      }

      const held = this.sim.player.heldItem;
      const custom = document.getElementById('cafe-customize')!;
      const swap = document.getElementById('cafe-tray-swap')!;
      const en = getLanguage() === 'en';
      custom.hidden = !isPlaying || (!this.sim.endless && this.sim.night < 2) ||
        held?.kind !== 'dish' || !GameSimulation.drinkOptions(held.recipe).length;
      custom.textContent = (en ? 'Adjust' : '改單') + (held?.kind === 'dish' && held.option ? ' · ' + optionLabel(held.option) : '');
      swap.hidden = !isPlaying || !this.sim.trayItem;
      swap.textContent = this.sim.trayItem ? '⇄ ' + getHeldLabel(this.sim.trayItem) : '';
      if (held) {
        this.hudHeldPill.className = 'tray-pill holding';
        if (held.kind === 'bag') {
          this.hudHeldEl.innerHTML = `${SVG.bag} ${getHeldLabel(held)}${optionTag(held.option)}`;
        } else if (held.kind === 'dish') {
          this.hudHeldEl.innerHTML = `${iconFor(held.recipe)} ${getRecipeShort(held.recipe)}${optionTag(held.option)}`;
        } else {
          this.hudHeldEl.innerHTML = `${iconFor(held.item)} ${getHeldLabel(held)}`;
        }
      } else {
        this.hudHeldPill.className = 'tray-pill';
        this.hudHeldEl.textContent = t('hud.emptyHands');
      }

      // Compact next-step indicator
      if (!this.guidance) this.destination = '';
      const nextHint = isPlaying && this.guidance ? this.nextDestination() : null;
      custom.classList.toggle('route-target',this.destination==='change');
      if (isPlaying) this.updateLedger();
      if (nextHint && isPlaying) {
        this.hudNextStepEl.style.display = 'inline-flex';
        const verbStr = nextHint.verb ? ` ${nextHint.verb}` : '';
        this.hudNextStepEl.innerHTML = `${iconFor(nextHint.iconKey)}<span>${nextHint.recipeShort} → ${nextHint.stationLabel}${verbStr}</span>`;
      } else {
        this.hudNextStepEl.style.display = 'none';
      }

      const muted = this.audio.isMuted();
      if (muted !== this.lastMuted) {
        this.lastMuted = muted;
        this.syncMuteIcon(muted);
      }
      this.hudPauseBtn.innerHTML = this.sim.screen === 'paused' ? SVG.play : SVG.pause;
      const pauseLabel = this.sim.screen === 'paused' ? t('hud.resumeAria') : t('hud.pauseAria');
      this.hudPauseBtn.setAttribute('aria-label', pauseLabel);
      this.hudPauseBtn.setAttribute('title', pauseLabel);

      const feedback = this.sim.feedbackMessage;
      if (feedback && this.sim.feedbackTimer > 0) {
        this.hudCueEl.style.display = 'inline-flex';
        if (this.hudCueEl.textContent !== feedback) this.hudCueEl.textContent = feedback;
        this.hudCueEl.className = `cue-chip ${this.sim.feedbackKind}`;
      } else {
        this.hudCueEl.style.display = 'none';
      }
    }

    this.renderOverlayIfChanged();

    if (isPlaying) {
      this.renderWorldBadges(camera, width, height);
    } else {
      this.badgeMarkup = '';
      this.badgeLayer.innerHTML = '';
      this.choicePanel.hidden = true;
    }
  }

  private renderOverlayIfChanged(): void {
    const lang = getLanguage();
    const key = `${lang}_${this.sim.screen}_${this.helpOpen}_${this.menuOpen}_${this.sim.night}_${this.sim.upgrades.fastPrep}_${this.sim.upgrades.extraTable}_${this.sim.upgrades.doubleTray}_${this.sim.upgrades.cashierHelp}_${this.sim.cash}_${this.sim.endless}_${this.sim.marketUnlocked}_${this.sim.marketBest}_${this.sim.singleShift}`;
    if (key === this.lastOverlayKey) return;
    this.lastOverlayKey = key;

    if (this.sim.screen === 'playing' && !this.helpOpen && !this.menuOpen) {
      this.overlayLayer.className = '';
      this.overlayLayer.innerHTML = '';
      return;
    }

    this.overlayLayer.className = 'active';

    // Compact visual recipe book
    if (this.menuOpen) {
      const sections = {all:['全部','All'], rice:['飯類','Rice'], noodles:['粉麵','Noodles'], bakery:['麵包','Bakery'], snacks:['小食','Snacks'], drink:['飲品','Drinks']};
      const rows = RECIPE_LIST.map(
        (r) => `
        <div class="menu-row" data-category="${getMenuSection(r.id)}">
          ${iconFor(r.id)}
          <div class="menu-row-body">
            <div class="menu-row-head">
              <span>${r.index}. ${getRecipeName(r.id)}</span>
              <span class="menu-price">$${r.price}</span>
            </div>
            <div class="menu-steps">${getRecipeStepSummary(r.id)}</div>
          </div>
        </div>
      `
      ).join('');

      this.overlayLayer.innerHTML = `
        <div class="sticker-card menu-card">
          <div class="modal-head-row">
            <h2 class="modal-title">${SVG.menu} ${t('menu.title', { count: RECIPE_LIST.length })}</h2>
            ${this.renderLangToggleBtn('btn-menu-lang')}
          </div>
          <div class="menu-filters">${Object.entries(sections).map(([key, label]) =>
            `<button type="button" data-filter="${key}" aria-pressed="${key==='all'}">${label[lang==='en'?1:0]}</button>`).join('')}</div>
          <input id="menu-search" type="search" aria-label="${lang==='en'?'Search recipes':'搜尋食譜'}" placeholder="${lang==='en'?'Search food or station…':'搵餐飲、食材或者工作站…'}">
          <div class="menu-grid" tabindex="0">${rows}<p hidden role="status">${lang==='en'?'No matches':'搵唔到，試吓其他字'}</p></div>
          <button class="btn-cartoon mint" id="btn-close-menu" type="button">${t('menu.close')}</button>
        </div>
      `;
      const grid = this.overlayLayer.querySelector<HTMLElement>('.menu-grid')!;
      const query = this.overlayLayer.querySelector<HTMLInputElement>('#menu-search')!;
      const filters = this.overlayLayer.querySelectorAll<HTMLButtonElement>('[data-filter]');
      let category = 'all';
      const filter = () => {
        const term = query.value.trim().toLowerCase();
        let found = false;
        grid.querySelectorAll<HTMLElement>('[data-category]').forEach(row => {
          row.hidden = (category !== 'all' && category !== row.dataset.category) ||
            !(row.textContent ?? '').toLowerCase().includes(term);
          found ||= !row.hidden;
        });
        grid.querySelector('p')!.hidden = found;
        grid.scrollTop = 0;
      };
      filters.forEach(btn => btn.onclick = () => {
        category = btn.dataset.filter!;
        filters.forEach(b => b.setAttribute('aria-pressed', String(b===btn)));
        filter();
      });
      query.oninput = filter;
      query.onkeydown = e => e.stopPropagation();
      this.bindLangToggle('btn-menu-lang');
      document.getElementById('btn-close-menu')?.addEventListener('click', () => {
        this.audio.playSfx('ui_click');
        this.menuOpen = false;
        if (this.sim.screen === 'paused') {
          this.sim.resume();
        }
        this.renderOverlayIfChanged();
      });
      return;
    }

    // Help modal
    if (this.helpOpen) {
      this.overlayLayer.innerHTML = `
        <div class="sticker-card">
          <div class="modal-head-row">
            <h2 class="modal-title">${t('help.title')}</h2>
            ${this.renderLangToggleBtn('btn-help-lang')}
          </div>
          <div class="help-list">
            <div class="help-item">
              <span class="help-tag ctrl">${SVG.receipt} ${lang==='en'?'Tickets':'落單紙'}</span>
              <span>${lang==='en'?'Tap a ticket or press Tab to track it. Follow the gold arrow. Adjust a dish before packing or serving it.':'撳落單紙或者 Tab 揀單，跟住金色箭嘴去做。客人有特別要求，記得上菜或打包前撳「改單」。'}</span>
            </div>
            <div class="help-item">
              <span class="help-tag ctrl">${t('help.ctrlTag')}</span>
              <span>${t('help.ctrlBody')}</span>
            </div>
            <div class="help-item">
              <span class="help-tag dine">${SVG.dine} ${t('help.dineTag')}</span>
              <span>${t('help.dineBody')}</span>
            </div>
            <div class="help-item">
              <span class="help-tag checkout">${SVG.register} ${t('help.checkoutTag')}</span>
              <span>${t('help.checkoutBody')}</span>
            </div>
            <div class="help-item">
              <span class="help-tag takeaway">${SVG.bag} ${t('help.takeawayTag')}</span>
              <span>${t('help.takeawayBody')}</span>
            </div>
            <div class="help-item">
              <span class="help-tag group">${SVG.group} ${t('help.groupTag')}</span>
              <span>${t('help.groupBody')}</span>
            </div>
          </div>
          <button class="btn-cartoon mint" id="btn-close-help" type="button">${t('help.close')}</button>
        </div>
      `;
      this.bindLangToggle('btn-help-lang');
      document.getElementById('btn-close-help')?.addEventListener('click', () => {
        this.audio.playSfx('ui_click');
        this.helpOpen = false;
        if (this.sim.screen === 'paused') {
          this.sim.resume();
        }
        this.renderOverlayIfChanged();
      });
      return;
    }

    // Shopfront
    if (this.sim.screen === 'title') {
      const langIndex = lang === 'en' ? 1 : 0;
      const shifts = SHIFT_LABELS.map((shift, index) => `
        <button class="shift-ticket" data-shift="${index+1}" type="button">
          <span class="shift-icon" aria-hidden="true">${iconFor(['pineapple_bun','french_toast','hot_milk_tea','bag','st_griddle','iced_lemon_tea','group','yuenyeung'][index])}</span>
          <span><b>${shift.title[langIndex]}</b><small>${shift.note[langIndex]}</small></span>
          <sup>${String(index+1).padStart(2,'0')}</sup>
        </button>`).join('');
      this.overlayLayer.innerHTML = `
        <div class="sticker-card title-card shift-card">
          <header class="cafe-sign">
            <div>
              <h1>${langIndex?'Hong Kong Café':'港式茶記'}</h1>
              <span>${langIndex?'NEIGHBOURHOOD STORIES':'街坊歲月　•　HONG KONG CAFÉ'}</span>
            </div>
            <div class="sign-actions">
              ${this.renderLangToggleBtn('btn-title-lang')}
              <button class="icon-btn" id="btn-settings" type="button">${langIndex?'Settings':'設定'}</button>
            </div>
          </header>
          <div class="cafe-features">
            <button type="button" id="btn-career">${SVG.hot_milk_tea}<span>${langIndex?'Café Life':'茶記人生'}<small>${langIndex?'Run your own shop':'經營自己嘅茶餐廳'}</small></span> ›</button>
            <button type="button" id="btn-coop">${SVG.group}<span>${langIndex?'Play together':'伙計開工'}<small>${langIndex?'2–4 players':'二至四人合作'}</small></span> ›</button>
          </div>
          <div class="shift-head"><h2>${langIndex?'Pick a shift':'繁忙時間'}</h2><span>${langIndex?'8 shifts · Start anywhere':'八更自由揀　•　新手揀街坊開檔'}</span></div>
          <div class="shift-grid">${shifts}</div>
          <div class="cta-row">
            <button class="btn-cartoon mint" id="btn-market" type="button">${t('market.title')}${this.sim.marketBest ? ` · ${this.sim.marketBest}` : ''}</button>
            <button class="btn-cartoon secondary" id="btn-start" type="button">${langIndex?'3-Night Tour':'三晚連玩'}</button>
            <button class="btn-cartoon secondary" id="btn-title-menu" type="button">${t('title.menu')}</button>
            <button class="btn-help-circle" id="btn-title-help" type="button" aria-label="${t('title.helpAria')}" title="${t('title.helpAria')}">?</button>
          </div>
        </div>
      `;
      this.bindLangToggle('btn-title-lang');
      for (const action of ['career','coop','settings']) {
        document.getElementById('btn-'+action)!.onclick = () => {
          this.audio.unlock();
          this.audio.playSfx('ui_click');
          window.dispatchEvent(new Event('cafe-'+action));
        };
      }
      this.overlayLayer.querySelectorAll<HTMLButtonElement>('[data-shift]').forEach(button => {
        button.addEventListener('click', () => {
          this.helpOpen = false;
          this.menuOpen = false;
          this.sim.startShift(Number(button.dataset.shift));
        });
      });
      document.getElementById('btn-start')?.addEventListener('click', () => {
        this.helpOpen = false;
        this.menuOpen = false;
        this.sim.startNewGame();
      });
      document.getElementById('btn-market')?.addEventListener('click', () => this.sim.startNightMarket());
      document.getElementById('btn-title-menu')?.addEventListener('click', () => {
        this.audio.unlock();
        this.audio.playSfx('ui_click');
        this.menuOpen = true;
        this.renderOverlayIfChanged();
      });
      document.getElementById('btn-title-help')?.addEventListener('click', () => {
        this.audio.unlock();
        this.audio.playSfx('ui_click');
        this.helpOpen = true;
        this.renderOverlayIfChanged();
      });
      return;
    }

    if (this.sim.screen === 'paused') {
      this.overlayLayer.innerHTML = `
        <div class="sticker-card title-card">
          <div class="modal-head-row">
            <h2 class="modal-title">${t('pause.title')}</h2>
            ${this.renderLangToggleBtn('btn-pause-lang')}
          </div>
          <div class="cta-row">
            <button class="btn-cartoon" id="btn-resume" type="button">${t('pause.resume')}</button>
            <button class="btn-cartoon secondary" id="btn-restart" type="button" ${document.body.dataset.day?'hidden':''}>${t(this.sim.endless ? 'market.stop' : 'pause.restart')}</button>
            <button type="button" class="btn-cartoon secondary" id="btn-pause-settings">${lang==='en'?'Settings':'設定'}</button>
            ${!this.sim.endless ? `<button class="btn-cartoon secondary" id="btn-pause-shifts" type="button">${t('market.home')}</button>` : ''}
          </div>
        </div>
      `;
      this.bindLangToggle('btn-pause-lang');
      document.getElementById('btn-pause-settings')!.onclick = () => window.dispatchEvent(new Event('cafe-settings'));
      document.getElementById('btn-resume')?.addEventListener('click', () => {
        this.audio.playSfx('ui_click');
        this.sim.resume();
      });
      document.getElementById('btn-restart')?.addEventListener('click', () => {
        if (this.sim.endless) this.sim.stopNightMarket();
        else if (this.sim.singleShift) this.sim.startShift(this.sim.night);
        else this.sim.startNewGame();
      });
      document.getElementById('btn-pause-shifts')?.addEventListener('click', () => this.sim.resetAll());
      return;
    }

    if (this.sim.screen === 'night_summary' && this.sim.singleShift) {
      const shift = SHIFT_LABELS[this.sim.night-1];
      const {served, lost, revenue} = this.sim.nightStats;
      this.overlayLayer.innerHTML = `
        <div class="sticker-card">
          <div class="modal-head-row"><h2 class="modal-title">${shift.title[lang==='en'?1:0]}</h2>${this.renderLangToggleBtn('btn-shift-lang')}</div>
          <div class="stats-grid">
            <div class="stat-sticker"><div class="k">${SVG.receipt} ${t('summary.orders')}</div><div class="v">${served}/${shift.goal}</div></div>
            <div class="stat-sticker"><div class="k">${SVG.person} ${t('summary.lost')}</div><div class="v">${lost}</div></div>
            <div class="stat-sticker"><div class="k">${SVG.coin} ${t('summary.tonight')}</div><div class="v">$${revenue}</div></div>
          </div>
          <div class="cta-row">
            ${this.report()}
            <button id="btn-shift-replay" class="btn-cartoon" type="button">${t('gameover.replay')}</button>
            <button id="btn-shift-home" class="btn-cartoon secondary" type="button">${t('market.home')}</button>
          </div>
        </div>`;
      this.bindLangToggle('btn-shift-lang');
      document.getElementById('btn-shift-replay')?.addEventListener('click', () => {offerBreakAd('night_completed'); this.sim.startShift(this.sim.night);});
      document.getElementById('btn-shift-home')?.addEventListener('click', () => {offerBreakAd('night_completed'); this.sim.resetAll();});
      return;
    }

    if (this.sim.screen === 'night_summary') {
      const fastOwned = this.sim.upgrades.fastPrep;
      const tableOwned = this.sim.upgrades.extraTable;
      const canBuyFast = !fastOwned && this.sim.cash >= UPGRADE_COST.fastPrep;
      const canBuyTable = !tableOwned && this.sim.cash >= UPGRADE_COST.extraTable;
      const nextNight = this.sim.night + 1;

      this.overlayLayer.innerHTML = `
        <div class="sticker-card">
          <div class="modal-head-row">
            <h2 class="modal-title">${t('summary.title', { n: this.sim.night })}</h2>
            ${this.renderLangToggleBtn('btn-summary-lang')}
          </div>
          <div class="stats-grid">
            <div class="stat-sticker">
              <div class="k">${SVG.receipt} ${t('summary.orders')}</div>
              <div class="v">${this.sim.nightStats.served}</div>
            </div>
            <div class="stat-sticker">
              <div class="k">${SVG.person} ${t('summary.lost')}</div>
              <div class="v">${this.sim.nightStats.lost}</div>
            </div>
            <div class="stat-sticker">
              <div class="k">${SVG.coin} ${t('summary.tonight')}</div>
              <div class="v">$${this.sim.nightStats.revenue}</div>
            </div>
            <div class="stat-sticker">
              <div class="k">${SVG.coin} ${t('summary.cash')}</div>
              <div class="v">$${this.sim.cash}</div>
            </div>
          </div>

          ${this.report()}
          <div class="shop-grid">
            <div class="upg-card ${fastOwned ? 'owned' : ''}">
              <div>
                <div class="upg-name">${t('upg.fastPrep.name')}</div>
                <div class="upg-sub">${t('upg.fastPrep.sub')}</div>
              </div>
              <button class="upg-btn" id="btn-upg-fast" type="button" ${canBuyFast ? '' : 'disabled'}>
                ${fastOwned ? t('upg.owned') : `$${UPGRADE_COST.fastPrep}`}
              </button>
            </div>
            <div class="upg-card ${tableOwned ? 'owned' : ''}">
              <div>
                <div class="upg-name">${t('upg.extraTable.name')}</div>
                <div class="upg-sub">${t('upg.extraTable.sub')}</div>
              </div>
              <button class="upg-btn" id="btn-upg-table" type="button" ${canBuyTable ? '' : 'disabled'}>
                ${tableOwned ? t('upg.owned') : `$${UPGRADE_COST.extraTable}`}
              </button>
            </div>
            ${(['doubleTray', 'cashierHelp'] as const).map((kind, i) => {
              const en = getLanguage() === 'en';
              const owned = this.sim.upgrades[kind];
              const label = i === 0 ? (en ? 'Double tray' : '雙手托盤') : (en ? 'Cashier helper' : '收銀夥計');
              const desc = i === 0 ? (en ? 'Carry two dishes' : '一次拎兩份') : (en ? 'Takes and settles orders' : '幫手接單同埋單');
              return `<div class="upg-card ${owned ? 'owned' : ''}"><div><div class="upg-name">${label}</div><div class="upg-sub">${desc}</div></div><button class="upg-btn" id="btn-cafe-${kind}" type="button" ${owned || this.sim.cash < UPGRADE_COST[kind] ? 'disabled' : ''}>${owned ? t('upg.owned') : '$' + UPGRADE_COST[kind]}</button></div>`;
            }).join('')}
          </div>

          <button class="btn-cartoon mint" id="btn-next-night" type="button">
            ${t('summary.nextNight', { n: nextNight })}
          </button>
        </div>
      `;

      this.bindLangToggle('btn-summary-lang');
      document.getElementById('btn-upg-fast')?.addEventListener('click', () => {
        this.sim.buyUpgrade('fastPrep');
      });
      document.getElementById('btn-upg-table')?.addEventListener('click', () => {
        this.sim.buyUpgrade('extraTable');
      });
      (['doubleTray', 'cashierHelp'] as const).forEach(kind => {
        document.getElementById('btn-cafe-' + kind)?.addEventListener('click', () => this.sim.buyUpgrade(kind));
      });
      document.getElementById('btn-next-night')?.addEventListener('click', () => {
        offerBreakAd('night_completed');
        this.sim.startNextNight();
      });
      return;
    }

    if (this.sim.screen === 'gameover' && this.sim.endless) {
      this.overlayLayer.innerHTML = `
        <div class="sticker-card">
          <div class="modal-head-row"><h2 class="modal-title">${t('market.title')}</h2>${this.renderLangToggleBtn('btn-market-lang')}</div>
          <div class="stats-grid">
            <div class="stat-sticker"><div class="k">${SVG.receipt} ${t('summary.orders')}</div><div class="v">${this.sim.totalOrders}</div></div>
            <div class="stat-sticker"><div class="k">${SVG.coin} ${t('gameover.revenue')}</div><div class="v">$${this.sim.totalRevenue}</div></div>
          </div>
          ${this.report()}
          <p class="market-best">${t('market.best', { n: this.sim.marketBest })}</p>
          <div class="cta-row">
            <button class="btn-cartoon mint" id="btn-market-again" type="button">${t('gameover.replay')}</button>
            <button class="btn-cartoon secondary" id="btn-market-home" type="button">${t('market.home')}</button>
          </div>
        </div>
      `;
      this.bindLangToggle('btn-market-lang');
      document.getElementById('btn-market-again')?.addEventListener('click', () => {offerBreakAd('game_over'); this.sim.startNightMarket();});
      document.getElementById('btn-market-home')?.addEventListener('click', () => {offerBreakAd('game_over'); this.sim.resetAll();});
      return;
    }

    if (this.sim.screen === 'gameover') {
      const reachedGoal = this.sim.totalOrders >= ORDER_GOAL;
      this.overlayLayer.innerHTML = `
        <div class="sticker-card">
          <div class="title-top-row">
            ${this.renderLangToggleBtn('btn-gameover-lang')}
          </div>
          <div class="title-badge" style="font-size:28px;margin-bottom:14px;">
            ${reachedGoal ? t('gameover.win') : t('gameover.done')}
          </div>
          <div class="stats-grid">
            <div class="stat-sticker">
              <div class="k">${SVG.receipt} ${t('gameover.goal')}</div>
              <div class="v">${this.sim.totalOrders}/${ORDER_GOAL}</div>
            </div>
            <div class="stat-sticker">
              <div class="k">${SVG.coin} ${t('gameover.revenue')}</div>
              <div class="v">$${this.sim.totalRevenue}</div>
            </div>
            <div class="stat-sticker">
              <div class="k">${SVG.person} ${t('gameover.lost')}</div>
              <div class="v">${this.sim.totalLost}</div>
            </div>
            <div class="stat-sticker">
              <div class="k">${SVG.coin} ${t('gameover.cash')}</div>
              <div class="v">$${this.sim.cash}</div>
            </div>
          </div>
          <div class="cta-row">
            <button class="btn-cartoon mint" id="btn-unlock-market" type="button">${t('market.title')}</button>
            <button class="btn-cartoon secondary" id="btn-tour-home" type="button">${t('market.home')}</button>
            <button class="btn-cartoon secondary" id="btn-replay" type="button">${t('gameover.replay')}</button>
          </div>
        </div>
      `;
      this.bindLangToggle('btn-gameover-lang');
      document.getElementById('btn-tour-home')!.onclick = () => this.sim.resetAll();
      document.getElementById('btn-unlock-market')?.addEventListener('click', () => this.sim.startNightMarket());
      document.getElementById('btn-replay')?.addEventListener('click', () => {
        offerBreakAd('game_over'); this.sim.startNewGame();
      });
    }
  }

  private recordShift(): void {
    if (this.shiftStats !== this.sim.nightStats) {
      this.shiftStats = this.sim.nightStats;
      this.demand.clear();
      this.losses = [0,0,0];
      this.longest = 0;
    }
    this.longest = Math.max(this.longest, this.sim.timelyStreak);
    const count = (key: object, recipes: RecipeId[]) => {
      if (this.seen.has(key)) return;
      this.seen.add(key);
      for (const recipe of recipes) this.demand.set(recipe, (this.demand.get(recipe) ?? 0) + 1);
    };
    for (const table of this.sim.tables) {
      if (table.customer?.status === 'ordered') count(table.customer, [table.customer.recipe]);
    }
    const group = this.sim.groupTable.group;
    if (group?.status === 'ordered') count(group, group.items);
    for (const customer of this.sim.takeawayCustomers) {
      if (customer.orderNumber) count(customer, [customer.recipe]);
    }
    for (const popup of this.sim.popups) {
      if (this.seen.has(popup) || popup.textSpec?.kind !== 'key') continue;
      this.seen.add(popup);
      const k = popup.textSpec.key;
      if (k === 'popup.left' || k === 'popup.groupLeft') this.losses[0]++;
      if (k === 'popup.takeawayLeft' || k === 'popup.takeawayNumLeft') this.losses[1]++;
      if (k === 'popup.walkout') this.losses[2]++;
    }
  }

  private report(): string {
    const en = getLanguage()==='en';
    const top = [...this.demand].sort((a,b)=>b[1]-a[1])[0];
    const parts = [en?'Best streak':'最佳連單', '×'+this.longest, en?'Tips':'小費', '$'+this.sim.nightStats.tips];
    if (top) parts.push(en?'Most ordered':'人氣餐點',getRecipeName(top[0])+' ×'+top[1]);
    if (this.losses.some(Boolean)) {
      parts.push(en?'Walkouts':'流失原因',this.losses.map((n,i)=>n?(en?['Table','Bag','Till']:['等堂食','等外賣','等埋單'])[i]+' ×'+n:'').filter(Boolean).join(' · '));
    }
    return '<div class="shift-report">'+parts.map((p,i)=>i%2?'<strong>'+p+'</strong>':'<span>'+p+'</span>').join('')+'</div>';
  }

  private ticketOption(key:string): DrinkOption | undefined {
    const [type,id] = key.split('_');
    if (type==='group') return this.sim.groupTable.group?.options?.[+id];
    if (type==='tw') return this.sim.takeawayCustomers.find(t=>t.id===+id)?.option;
    return this.sim.tables.find(t=>t.id===+id)?.customer?.option;
  }

  private updateLedger(): void {
    const tickets = this.sim.getActiveOrderedTickets();
    const priority = tickets[0];
    const focusKey = tickets.some(ticket => ticket.key === this.sim.selectedOrderKey)
      ? this.sim.selectedOrderKey : priority?.key;
    const en = getLanguage()==='en';
    this.ledgerNext.hidden = !priority;
    if (priority) {
      const option = this.ticketOption(priority.key);
      const nextKey = [en, priority.key, priority.label, priority.recipe, option].join('|');
      if (nextKey !== this.ledgerNextKey) {
        this.ledgerNextKey = nextKey;
        this.ledgerNext.dataset.order = priority.key;
        const dish = getRecipeName(priority.recipe) + (option ? ` · ${optionLabel(option)}` : '');
        this.ledgerNext.setAttribute('aria-label', t('ledger.trackPriority', { table: priority.label, dish }));
        this.ledgerNext.innerHTML = `<span class="ledger-next-icon">${iconFor(priority.recipe)}</span><span class="ledger-next-copy">
          <strong><span>${t('ledger.priority')} · ${priority.label}</span><b aria-hidden="true">!</b></strong>
          <span>${getRecipeShort(priority.recipe)}${optionTag(option)}</span></span>`;
      }
      const pressed = String(priority.key === focusKey);
      if (this.ledgerNext.getAttribute('aria-pressed') !== pressed) this.ledgerNext.setAttribute('aria-pressed', pressed);
      this.ledgerNext.classList.toggle('urgent', priority.remaining <= URGENT_ORDER_SECONDS);
    }
    const order = this.sort;
    if (order==='table') tickets.sort((a,b)=>a.label.localeCompare(b.label));
    if (order==='station') tickets.sort((a,b)=>RECIPES[a.recipe].steps[0].station.localeCompare(RECIPES[b.recipe].steps[0].station));
    const key = [en, focusKey, order, this.folded, this.guidance, ...tickets.map(t=>[t.key,t.recipe,this.ticketOption(t.key)])].join('|');
    if (key !== this.ledgerKey) {
      this.ledgerKey = key;
      const sortLabel = {time:en?'Urgent':'時間',table:en?'Table':'枱號',station:en?'Prep':'工位'}[order];
      const active = document.activeElement;
      const action = active instanceof HTMLButtonElement && this.ledgerChoices.contains(active) ? active.dataset.action : undefined;
      const scroll = this.ledgerChoices.lastElementChild?.scrollTop ?? 0;
      this.ledgerChoices.innerHTML = `<div class="ledger-tools">
        <button data-action="fold" aria-label="${t(this.folded?'ledger.expand':'ledger.collapse')}" aria-controls="cafe-ledger-list" aria-expanded="${!this.folded}">${SVG.receipt}${tickets.length} ${this.folded?'＋':'−'}</button>
        <button data-action="sort" ${this.folded?'hidden':''}>⇅ ${sortLabel}</button>
        <button data-action="guide" aria-pressed="${this.guidance}" ${this.folded?'hidden':''}>${en?'Guide':'引導'}${this.guidance?'✓':'○'}</button>
      </div>
      <div class="ledger-list" id="cafe-ledger-list" ${this.folded?'hidden':''}>${tickets.map(t=>`
        <button data-order="${t.key}" aria-pressed="${t.key===focusKey}">
          <strong>${t.label}</strong><b>$${RECIPES[t.recipe].price}</b>
          <span>${iconFor(t.recipe)} ${getRecipeName(t.recipe)} ${optionTag(this.ticketOption(t.key))}</span>
          <i></i>
        </button>`).join('')}</div>`;
      this.ledgerChoices.lastElementChild!.scrollTop = scroll;
      if (action) this.ledgerChoices.querySelector<HTMLButtonElement>(`[data-action="${action}"]`)?.focus({preventScroll:true});
      if (!this.folded && focusKey && this.sim.selectedOrderKey === focusKey) {
        this.ledgerChoices.querySelector<HTMLElement>('[data-order][aria-pressed=true]')?.scrollIntoView({block:'nearest'});
      }
    }
    const rows = this.ledgerChoices.lastElementChild!.children;
    tickets.forEach((t,i)=>{
      const bar = rows[i].lastElementChild as HTMLElement;
      bar.style.width = Math.ceil(Math.max(0,t.urgency)*100)+'%';
      bar.style.background = this.patienceColor(t.urgency);
      rows[i].classList.toggle('urgent', t.remaining <= URGENT_ORDER_SECONDS);
    });
  }

  private nextDestination() {
    this.destination = '';
    const en = getLanguage()==='en';
    const sim = this.sim;
    const focus = sim.getFocusedRecipe();
    const item = sim.player.heldItem;
    const guide = (id:string, name:string, action:string, iconKey:string) => {
      this.destination = id;
      return {recipeShort:name, stationLabel:action, verb:'', iconKey};
    };
    if (item?.kind==='bag') return guide('pickup','#'+item.orderNumber, getCounterLabel('pickup'),'bag');
    if (focus) {
      const name = getRecipeShort(focus.recipe);
      if (item?.kind==='dish' && item.recipe===focus.recipe) {
        const want = this.ticketOption(focus.key);
        if (item.option!==want) return guide('change',name, (en?'Adjust · ':'改單 · ')+(optionLabel(want)||(en?'Regular':'原味')),focus.recipe);
        if (focus.key.startsWith('tw_')) return guide('packing',name,getCounterLabel('packing'),'bag');
        return guide(focus.key,name,focus.label,focus.recipe);
      }
      if (!item) {
        for (const {station} of RECIPES[focus.recipe].steps) {
          const st = sim.stations[station];
          if (!st.outputItem || st.status==='idle') continue;
          const product = st.outputItem;
          if (product.kind==='dish' && product.recipe===focus.recipe ||
              getStationOptions(station,null).some(o=>o.iconKey===st.activeIconKey && o.targetRecipes.includes(focus.recipe)) ||
              RECIPES[focus.recipe].steps.some(step=>getStationOptions(step.station,product).some(o=>o.targetRecipes.includes(focus.recipe)))) {
            return guide(station,name,getStationLabel(station)+(st.status==='ready'?(en?' · Collect':' · 攞起'):(en?' · Wait':' · 等候')),focus.recipe);
          }
        }
      }
    }
    const hint = sim.getNextStepBanner();
    if (hint) {
      this.destination = STATION_IDS.find(s=>getStationLabel(s)===hint.stationLabel) ?? '';
      return hint;
    }
    if (sim.checkoutQueue.some(b=>b.status==='waiting_checkout'||b.status==='walking_checkout'))
      return guide('exit_register',en?'Settle bill':'埋單', getCounterLabel('exit_register'),'register');
    const waiting = sim.tables.find(table=>table.customer?.status==='waiting_order');
    if (waiting) return guide('table_'+waiting.id, getTableLabel(waiting.id), en?'Take order':'落單','dine');
    if (sim.groupTable.group?.status==='waiting_order') return guide('group',en?'Group':'多人枱',en?'Take order':'落單','group');
    if (sim.takeawayCustomers.some(c=>c.status==='waiting_order')) return guide('cashier',getCounterLabel('cashier'),en?'Take order':'落單','bag');
    const dirty = sim.tables.find(t=>t.unlocked && t.dirty);
    if (dirty) return guide('table_'+dirty.id,getTableLabel(dirty.id),en?'Clear table':'執枱','broom');
    if (!sim.nightStats.served && sim.night===1 && !sim.endless) {
      return guide('', matchMedia('(any-pointer: coarse)').matches ? (en?'Move':'移動') : 'WASD', en?'Approach a guest and interact':'行近客人，撳互動掣或 E','person');
    }
    return null;
  }

  private projectToScreen(
    wx: number,
    wy: number,
    wz: number,
    camera: THREE.Camera,
    width: number,
    height: number
  ): { x: number; y: number } {
    this.projVec.set(wx, wy, wz).project(camera);
    return {
      x: (this.projVec.x * 0.5 + 0.5) * width,
      y: (-this.projVec.y * 0.5 + 0.5) * height,
    };
  }

  private meterHtml(ratio: number, color: string): string {
    const pct = Math.max(0, Math.min(100, Math.round(ratio * 100)));
    return `<div class="meter-bar"><div class="meter-fill" style="width:${pct}%;background:${color};"></div></div>`;
  }

  private patienceColor(ratio: number): string {
    return ratio > 0.55 ? '#58db82' : ratio > 0.28 ? '#ffd24c' : '#ff5e52';
  }

  private renderWorldBadges(camera: THREE.Camera, width: number, height: number): void {
    const parts: string[] = [];
    // Pair the existing result and tip with the food icon at its actual table.
    // Two separate screen-space labels used to paint over one another here.
    const served = new Set<number>();
    const mealBadge = (pos:{x:number,z:number}, pt:{x:number,y:number}, icons:string) => {
      const pop = this.sim.popups.find(p => p.worldX===pos.x && p.worldZ===pos.z && p.textSpec?.kind==='key'
        && ['popup.serveTip','popup.serveGood','popup.comboDoneTip','popup.comboDone'].includes(p.textSpec.key));
      if (pop) served.add(pop.id);
      const result = pop?.textSpec ? formatLocalized(pop.textSpec) : t('badge.eating');
      parts.push(`<div class="sticker-tag served-ticket" style="left:${pt.x}px;top:${pt.y}px;background:#8ef2a9"><div class="sticker-row">${icons}<span>${result}</span></div></div>`);
    };
    const marker = (key:string) => this.destination===key ? ' route-target' : '';
    const close = (pos:{x:number,z:number}) => Math.hypot(this.sim.player.x-pos.x,this.sim.player.z-pos.z)<3.2;
    const nearest = this.sim.getNearestInteractable();
    const focused = this.sim.getFocusedRecipe();

    // 1. All 9 Kitchen stations
    for (const sid of STATION_IDS) {
      const st = this.sim.stations[sid];
      const pt = this.projectToScreen(st.pos.x, 1.82, st.pos.z, camera, width, height);
      if (st.status === 'idle') {
        parts.push(
          `<div class="sticker-tag station${marker(sid)}" style="left:${pt.x}px;top:${pt.y}px;"><div class="sticker-row">${iconFor(`st_${sid}`)}${close(st.pos)||this.destination===sid?'<span>'+getStationLabel(sid)+'</span>':''}</div></div>`
        );
      } else if (st.status === 'cooking') {
        const activeLabel = this.sim.getStationActiveLabel(st);
        parts.push(
          `<div class="sticker-tag station${marker(sid)}" style="left:${pt.x}px;top:${pt.y}px;"><div class="sticker-row">${iconFor(st.activeIconKey)}<span>${activeLabel}</span><svg class="stove-ring" viewBox="0 0 28 28" aria-label="${Math.round(st.progress * 100)}%"><circle cx="14" cy="14" r="10"></circle><circle cx="14" cy="14" r="10" pathLength="100" stroke-dasharray="${st.progress * 100} 100"></circle></svg></div></div>`
        );
      } else {
        const activeLabel = this.sim.getStationActiveLabel(st);
        const risk = this.sim.burnProgress(st);
        parts.push(
          `<div class="sticker-tag station-ready${marker(sid)}" style="left:${pt.x}px;top:${pt.y}px;"><div class="sticker-row">${iconFor(st.activeIconKey)}<span>${risk !== null && risk > .67 ? '⚠' : '✓'} ${activeLabel}</span></div>${risk !== null ? this.meterHtml(1 - risk, risk > .67 ? '#ff6252' : '#ffd24c') : ''}</div>`
        );
      }
    }

    // 2. Service counters: Exit Cash Register, Takeaway Cashier, Packing, Pickup, Discard
    {
      const hasCheckoutAtSlot0 = this.sim.checkoutQueue.some(
        (b) => (b.status === 'waiting_checkout' || b.status === 'walking_checkout') && b.queueSlot === 0
      );
      if (!hasCheckoutAtSlot0) {
        const reg = this.sim.counters.exit_register;
        const pt = this.projectToScreen(reg.pos.x, 1.72, reg.pos.z, camera, width, height);
        parts.push(
          `<div class="sticker-tag counter-exit${marker('exit_register')}" style="left:${pt.x}px;top:${pt.y}px;"><div class="sticker-row">${SVG.register}<span>${getCounterLabel('exit_register')}</span></div></div>`
        );
      }
    }
    {
      const cashierHasWaiter = this.sim.takeawayCustomers.some((tw) => tw.status === 'waiting_order');
      if (!cashierHasWaiter) {
        const c = this.sim.counters.cashier;
        const pt = this.projectToScreen(c.pos.x, 1.72, c.pos.z, camera, width, height);
        parts.push(
          `<div class="sticker-tag counter-cashier" style="left:${pt.x}px;top:${pt.y}px;"><div class="sticker-row">${SVG.bag}<span>${getCounterLabel('cashier')}</span></div></div>`
        );
      }
    }
    {
      const p = this.sim.counters.packing;
      const pt = this.projectToScreen(p.pos.x, 1.72, p.pos.z, camera, width, height);
      parts.push(
        `<div class="sticker-tag counter-packing${marker('packing')}" style="left:${pt.x}px;top:${pt.y}px;"><div class="sticker-row">${SVG.bag}<span>${getCounterLabel('packing')}</span></div></div>`
      );
    }
    {
      const pickupHasWaiter = this.sim.takeawayCustomers.some(
        (tw) => tw.status === 'waiting_pickup' || tw.status === 'walking_pickup'
      );
      if (!pickupHasWaiter) {
        const pk = this.sim.counters.pickup;
        const pt = this.projectToScreen(pk.pos.x, 1.72, pk.pos.z, camera, width, height);
        parts.push(
          `<div class="sticker-tag counter-pickup${marker('pickup')}" style="left:${pt.x}px;top:${pt.y}px;"><div class="sticker-row">${SVG.bag}<span>${getCounterLabel('pickup')}</span></div></div>`
        );
      }
    }
    {
      const d = this.sim.counters.discard;
      const pt = this.projectToScreen(d.pos.x, 1.35, d.pos.z, camera, width, height);
      parts.push(
        `<div class="sticker-tag discard" style="left:${pt.x}px;top:${pt.y}px;"><div class="sticker-row">${SVG.trash}<span>${t('badge.discard')}</span></div></div>`
      );
    }

    // 3. Dine-in tables
    for (const table of this.sim.tables) {
      if (!table.unlocked) continue;
      const c = table.customer;

      if (table.dirty && (!c || c.status === 'leaving_happy' || c.status === 'leaving_angry')) {
        const pt = this.projectToScreen(table.pos.x, 1.65, table.pos.z, camera, width, height);
        parts.push(
          `<div class="sticker-tag ticket-dirty${marker('table'+ '_'+table.id)}" style="left:${pt.x}px;top:${pt.y}px;"><div class="sticker-row">${SVG.broom}<span>${t('badge.clearTable')}</span></div></div>`
        );
        continue;
      }

      if (!c) continue;
      if (c.status === 'entering' || c.status === 'leaving_happy' || c.status === 'leaving_angry') continue;

      const pt = this.projectToScreen(table.seatPos.x, 1.9, table.seatPos.z, camera, width, height);
      const ratio = Math.max(0, Math.min(1, c.patience / Math.max(0.01, c.maxPatience)));
      const col = this.patienceColor(ratio);
      const tableNumber = `<span class="ticket-num table-number" aria-label="${getTableLabel(table.id)}">${table.id}</span>`;

      if (c.status === 'waiting_order') {
        parts.push(
          `<div class="sticker-tag ticket-dine${marker('table'+ '_'+table.id)}" style="left:${pt.x}px;top:${pt.y}px;"><div class="sticker-row">${tableNumber}<span>${t('badge.order')}</span></div>${this.meterHtml(ratio, col)}</div>`
        );
      } else if (c.status === 'ordered') {
        const tipHtml = ratio >= 0.38 ? `<span class="tip-badge">+$5</span>` : '';
        const focusCls = focused?.key === `table_${table.id}` ? ' ticket-focused' : '';
        parts.push(
          `<div class="sticker-tag ticket-dine clickable-ticket${focusCls}${marker('table_'+table.id)}" data-select-order="table_${table.id}" style="left:${pt.x}px;top:${pt.y}px;"><div class="sticker-row">${tableNumber}${iconFor(c.recipe)}<span>${getRecipeShort(c.recipe)}</span>${optionTag(c.option)}${tipHtml}</div>${this.meterHtml(ratio, col)}</div>`
        );
      } else if (c.status === 'eating') {
        mealBadge(table.pos,pt,tableNumber + iconFor(c.recipe));
      }
    }

    // 4. Group table floating ticket with 2-item separate checkmarks
    {
      const gt = this.sim.groupTable;
      const g = gt.group;
      if (g && g.status !== 'entering' && g.status !== 'leaving_happy' && g.status !== 'leaving_angry') {
        const pt = this.projectToScreen(gt.pos.x, 2.0, gt.seatPos.z, camera, width, height);
        const ratio = Math.max(0, Math.min(1, g.patience / Math.max(0.01, g.maxPatience)));
        const col = this.patienceColor(ratio);

        if (g.status === 'waiting_order') {
          parts.push(
            `<div class="sticker-tag ticket-group${marker('group')}" style="left:${pt.x}px;top:${pt.y}px;"><div class="sticker-row">${SVG.group}<span>${t('badge.groupOrder')}</span></div>${this.meterHtml(ratio, col)}</div>`
          );
        } else if (g.status === 'ordered') {
          const c0 = g.delivered[0] ? 'chk-chip done' : 'chk-chip';
          const c1 = g.delivered[1] ? 'chk-chip done' : 'chk-chip';
          const m0 = g.delivered[0] ? '✓' : '○';
          const m1 = g.delivered[1] ? '✓' : '○';
          const focusCls = focused?.key.startsWith('group_') ? ' ticket-focused' : '';
          parts.push(
            `<div class="sticker-tag ticket-group clickable-ticket${focusCls}${marker(focused?.key??'group')}" data-select-order="${g.delivered[0] ? 'group_1' : 'group_0'}" style="left:${pt.x}px;top:${pt.y}px;"><div class="group-checks"><span class="${c0}">${m0}${iconFor(g.items[0])}${getRecipeShort(g.items[0])}${optionTag(g.options?.[0])}</span><span class="${c1}">${m1}${iconFor(g.items[1])}${getRecipeShort(g.items[1])}${optionTag(g.options?.[1])}</span></div>${this.meterHtml(ratio, col)}</div>`
          );
        } else if (g.status === 'eating') {
          mealBadge(gt.pos,pt,SVG.group + iconFor(g.items[0]) + iconFor(g.items[1]));
        }
      }
    }

    // 5. Ordered Exit Checkout Queue bills
    for (const bill of this.sim.checkoutQueue) {
      if (bill.status !== 'waiting_checkout' && bill.status !== 'walking_checkout') continue;
      const pt = this.projectToScreen(bill.pos.x, 2.05, bill.pos.z, camera, width, height);
      const ratio = Math.max(0, Math.min(1, bill.patience / Math.max(0.01, bill.maxPatience)));
      const col = this.patienceColor(ratio);
      const tipHtml = bill.tip > 0 ? `<span class="tip-badge">★</span>` : '';
      const orderIdx = bill.queueSlot + 1;
      parts.push(
        `<div class="sticker-tag ticket-checkout${marker('exit_register')}" style="left:${pt.x}px;top:${pt.y}px;"><div class="sticker-row">${SVG.register}<span class="ticket-num">${t('badge.queuePos', { n: orderIdx })}</span><span>$${bill.totalPay}</span>${tipHtml}</div>${this.meterHtml(ratio, col)}</div>`
      );
    }

    // 6. Takeaway customers numbered tickets
    for (const tw of this.sim.takeawayCustomers) {
      if (tw.status === 'entering_cashier' || tw.status === 'leaving_happy' || tw.status === 'leaving_angry') continue;
      const pt = this.projectToScreen(tw.pos.x, 2.05, tw.pos.z, camera, width, height);
      const ratio = Math.max(0, Math.min(1, tw.patience / Math.max(0.01, tw.maxPatience)));
      const col = this.patienceColor(ratio);

      if (tw.status === 'waiting_order') {
        parts.push(
          `<div class="sticker-tag ticket-takeaway${marker('cashier')}" style="left:${pt.x}px;top:${pt.y}px;"><div class="sticker-row">${SVG.bag}<span>${t('badge.takeawayOrder')}</span></div>${this.meterHtml(ratio, col)}</div>`
        );
      } else if (tw.status === 'walking_pickup' || tw.status === 'waiting_pickup') {
        const code = `#${String(tw.orderNumber ?? 0).padStart(2, '0')}`;
        const focusCls = focused?.key === `tw_${tw.id}` ? ' ticket-focused' : '';
        parts.push(
          `<div class="sticker-tag ticket-takeaway clickable-ticket${focusCls}${marker('pickup')}" data-select-order="tw_${tw.id}" style="left:${pt.x}px;top:${pt.y}px;"><div class="sticker-row"><span class="ticket-num">${code}</span>${iconFor(tw.recipe)}<span>${getRecipeShort(tw.recipe)}</span>${optionTag(tw.option)}</div>${this.meterHtml(ratio, col)}</div>`
        );
      }
    }

    // 7. Contextual sticker choices when standing at a shared station with 2+ options (e.g. cup: Hot vs Iced Tea)
    let showingChoices = false;
    if (nearest?.kind === 'station' && nearest.stationId) {
      const st = this.sim.stations[nearest.stationId];
      if (st.status === 'idle') {
        const opts = this.sim.stationOptions(nearest.stationId);
        if (opts.length > 1) {
          showingChoices = true;
          const prefIdx = this.sim.getPreferredOptionIndex(nearest.stationId, opts);
          const cpt = this.projectToScreen(st.pos.x, 2.58, st.pos.z, camera, width, height);
          const halfPanel = Math.min(width * .46, 190);
          cpt.x = Math.max(halfPanel + 2, Math.min(width - halfPanel - 2, cpt.x));
          cpt.y = Math.max(opts.length > 4 ? 166 : 136, cpt.y);
          const wanted = this.sim.getActiveOrderedTickets().map(ticket=>ticket.recipe);
          const choices = opts.map((o,idx)=>({o,idx})).sort((a,b)=>{
            const rank = ({o,idx}:typeof a) => idx===prefIdx ? 0 : o.targetRecipes.some(r=>wanted.includes(r)) ? 1 : 2;
            return rank(a)-rank(b);
          });
          const key = [nearest.stationId, getLanguage(), prefIdx, ...choices.map(({o,idx})=>idx+o.id)].join('|');
          if (key !== this.choiceKey) {
            this.choiceKey = key;
            this.choicePanel.scrollTop = 0;
            this.choicePanel.innerHTML = choices.map(({o,idx})=>
              `<button class="choice-pill" data-station-id="${nearest.stationId}" data-station-choice="${idx}" type="button"><span class="keycap">${idx===prefIdx?'E':idx<9?idx+1:'•'}</span>${iconFor(o.iconKey)}<span>${o.label}</span></button>`
            ).join('');
          }
          Array.from(this.choicePanel.children).forEach((btn,idx)=>btn.classList.toggle('selected',idx===0));
          this.choicePanel.style.left = `${cpt.x}px`;
          this.choicePanel.style.top = `${cpt.y}px`;
        }
      }
    }

    this.choicePanel.hidden = !showingChoices;

    // 8. Nearest interactable action chip
    if (nearest && !showingChoices) {
      const ipt = this.projectToScreen(nearest.worldX, nearest.worldY + 0.22, nearest.worldZ, camera, width, height);
      if (nearest.hasKeycap) {
        parts.push(
          `<div class="action-chip" style="left:${ipt.x}px;top:${ipt.y}px;"><span class="keycap">E</span><span>${nearest.actionText}</span></div>`
        );
      } else {
        parts.push(
          `<div class="action-chip" style="left:${ipt.x}px;top:${ipt.y}px;background:#fff7e6;"><span>${nearest.actionText}</span></div>`
        );
      }
    }

    // 9. Floating popups
    for (const pop of this.sim.popups) {
      // The partial group order is already indicated by its exact checkmark.
      if (served.has(pop.id) || (pop.textSpec?.kind==='group_partial' && this.sim.groupTable.group?.delivered.some(Boolean))) continue;
      const alpha = Math.max(0, 1 - pop.age / pop.duration);
      const ppt = this.projectToScreen(pop.worldX, pop.worldY + 0.55, pop.worldZ, camera, width, height);
      const popText = pop.textSpec ? formatLocalized(pop.textSpec) : pop.text;
      parts.push(
        `<div class="float-popup" style="left:${ppt.x}px;top:${ppt.y}px;color:${pop.color};opacity:${alpha.toFixed(2)};">${popText}</div>`
      );
    }

    // Leave stationary badges mounted between frames for mouse/touch press and release.
    const html = parts.join('');
    if (this.badgeMarkup !== html) {
      this.badgeMarkup = html;
      this.badgeLayer.innerHTML = html;
    }
  }
}
