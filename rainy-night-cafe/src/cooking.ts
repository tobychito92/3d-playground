import type { AudioManager } from './audio';
import { getLanguage } from './i18n';
import { isGameBlocked, readCafeSetting, writeCafeSetting } from './playgama';
import type { HeldItem, KitchenStationId, StationState } from './types';

type Rated = HeldItem & { chefGrade?: number };
type Trial = {
  station: StationState;
  item: Rated;
  game: 'pour'|'flip'|'chop';
  target: number;
  audio: AudioManager;
  pressedAt?: number;
  firstHit?: number;
};

const rewards = [0, 2, 4, 7];
const names = ['普通', '好味', '招牌出品', '金牌茶記'];
const enNames = ['Standard', 'Tasty', 'Signature', 'Gold'];
const isEn = () => getLanguage() === 'en';
const gradeOf = (item: Rated | null) => item?.chefGrade ?? 0;

// A non-blocking challenge shares the cooking timer. A player can always
// ignore the challenge and collect the normal recipe on schedule.
class Cooking {
  private active?: Trial;
  private panel?: HTMLButtonElement;
  private text?: HTMLElement;
  private track?: HTMLElement;
  private resultTime = 0;
  private on = readCafeSetting('hk_cafe_skill') !== 'off';

  get enabled() { return this.on; }
  set enabled(value: boolean) {
    this.on = value;
    writeCafeSetting('hk_cafe_skill', value ? 'on' : 'off');
    if (!value) this.clear();
  }

  tip(item: Rated | null): number {
    return rewards[gradeOf(item)] ?? 0;
  }

  private clear() {
    this.active = undefined;
    this.resultTime = 0;
    if (this.panel) this.panel.hidden = true;
  }

  private mount() {
    const button = document.createElement('button');
    button.id = 'chef-skill';
    button.type = 'button';
    button.innerHTML = '<span aria-live="polite"></span><i aria-hidden="true"><b></b><u></u><em></em></i>';
    this.panel = button;
    this.text = button.querySelector('span')!;
    this.track = button.querySelector('i')!;
    button.onpointerdown = (event) => {
      if (!event.isPrimary || event.button !== 0) return;
      event.preventDefault();
      button.setPointerCapture(event.pointerId);
      this.hit(false);
    };
    button.onpointerup = (e) => { if (e.isPrimary) this.hit(true); };
    button.onpointercancel = () => { if (this.active) this.active.pressedAt = undefined; };
    window.addEventListener('keydown', e => {
      if (e.code === 'Space' && this.active && !button.hidden && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        if (!e.repeat) this.hit(false);
      }
    });
    window.addEventListener('keyup', e => { if (e.code === 'Space') this.hit(true); });
    document.body.appendChild(button);
  }

  start(station: StationState, ingredient: HeldItem | null, audio: AudioManager) {
    if (!station.outputItem) return;
    // Recipes may share a template object. Grade only this serving.
    const item: Rated = { ...station.outputItem };
    const inherited = gradeOf(ingredient);
    if (inherited) item.chefGrade = inherited;
    station.outputItem = item;
    audio.kitchen?.(station.id, station.duration);
    if (!this.enabled || typeof document === 'undefined' || !document.body) return;
    if (!this.panel) this.mount();
    const game = ['kettle','espresso','cup'].includes(station.id) ? 'pour'
      : ['ice','prep'].includes(station.id) && station.duration >= 1.15 ? 'chop' : 'flip';
    const target = game === 'pour' ? .48 + Math.random() * .22 : .56 + Math.random() * .20;
    this.active = { item, station, audio, game, target };
    const en = isEn();
    const verb = game === 'pour' ? (en ? 'Hold & release in gold' : '長按至金格放手')
      : game === 'chop' ? (en ? 'Tap both marks' : '兩格各撳一次')
      : (en ? 'Tap in gold' : '到金格撳一下');
    this.text!.textContent = station.activeLabel + ' · ' + verb + (en ? '  Space' : '  空白鍵');
    this.panel!.hidden = false;
    this.panel!.dataset.game = game;
    this.track!.style.setProperty('--aim', target * 100 + '%');
    this.track!.style.setProperty('--mark', '0%');
  }

  private value(a: Trial) {
    if (a.game !== 'pour') return a.station.progress;
    return a.pressedAt === undefined ? 0 : Math.min(1, (a.station.progress - a.pressedAt) * 2.2);
  }

  private hit(release: boolean) {
    const a = this.active;
    if (!a || this.panel?.hidden || isGameBlocked() || a.station.status !== 'cooking' || a.station.outputItem !== a.item) return;
    if (a.game === 'pour') {
      if (!release) {
        a.pressedAt = a.station.progress;
        return;
      }
      if (a.pressedAt === undefined) return;
    } else if (release) return;
    const value = this.value(a);
    if (a.game === 'chop' && a.firstHit === undefined) {
      a.firstHit = Math.abs(value - .31);
      this.panel!.dataset.game = 'second';
      a.audio.playSfx('ui_click');
      return;
    }
    const distance = Math.max(a.firstHit ?? 0, Math.abs(value - a.target));
    const grade = distance <= .075 ? 3 : distance <= .14 ? 2 : distance <= .22 ? 1 : 0;
    const best = Math.max(gradeOf(a.item), grade);
    a.item.chefGrade = best;
    this.text!.textContent = '★'.repeat(best + 1) + '  ' + (isEn() ? enNames : names)[best] +
      (best ? '  +$' + rewards[best] : '');
    this.panel!.dataset.game = 'result';
    a.audio.playSfx(grade === 3 ? 'serve_tip' : 'ui_click');
    this.active = undefined;
    this.resultTime = .82;
  }

  tick(playing: boolean, stations: Record<KitchenStationId, StationState>, dt: number) {
    if (!this.panel) return;
    if (!playing) { this.panel.hidden = true; return; }
    const a = this.active;
    if (!a) {
      if (this.resultTime > 0 && (this.resultTime -= dt) <= 0) this.clear();
      return;
    }
    if (stations[a.station.id] !== a.station || a.station.outputItem !== a.item || a.station.status !== 'cooking') {
      this.clear();
      return;
    }
    this.panel.hidden = false;
    this.track!.style.setProperty('--mark', this.value(a) * 100 + '%');
  }
}

export const cooking = new Cooking();
