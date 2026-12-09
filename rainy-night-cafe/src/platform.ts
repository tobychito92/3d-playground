import { readCafeSetting, writeCafeSetting } from './playgama';
const memStorage = new Map<string, string>();

export function updateTouchControls(isPlaying: boolean, interactLabel = '互動'): void {
  try {
    if (isPlaying) {
      window.pillowfort?.gamepad?.setControls({
        dpad: 'wasd',
        a: { label: interactLabel, key: 'E' },
      });
    } else {
      window.pillowfort?.gamepad?.setControls(null);
    }
  } catch {
    // Ignore when running outside platform iframe
  }
}

export async function loadSetting(key: string): Promise<string | null> {
  try {
    if (window.pillowfort?.storage?.get) {
      return await Promise.race([
        window.pillowfort.storage.get(key),
        new Promise<null>((res) => setTimeout(() => res(null), 300)),
      ]);
    }
  } catch {
    // Fall through
  }
  try {
    return readCafeSetting(key) ?? memStorage.get(key) ?? null;
  } catch {
    return memStorage.get(key) ?? null;
  }
}

export async function saveSetting(key: string, value: string): Promise<void> {
  try {
    if (window.pillowfort?.storage?.set) {
      await Promise.race([
        window.pillowfort.storage.set(key, value),
        new Promise<void>((res) => setTimeout(res, 300)),
      ]);
      return;
    }
  } catch {
    // Fall through
  }
  try {
    writeCafeSetting(key, value);
    memStorage.set(key, value);
  } catch {
    memStorage.set(key, value);
  }
}
