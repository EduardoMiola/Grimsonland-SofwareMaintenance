export interface Settings { music: number; master: number; details: 'full' | 'reduced'; }
export const DEFAULT_SETTINGS: Settings = { music: 30, master: 70, details: 'full' };
const KEY = 'grimsonland.settings.v1';
export function normalizeSettings(value: unknown): Settings {
  const input = (value && typeof value === 'object' ? value : {}) as Partial<Settings>;
  const volume = (v: unknown, fallback: number) => typeof v === 'number' && Number.isFinite(v) ? Math.round(Math.max(0, Math.min(100, v))) : fallback;
  return { music: volume(input.music, 30), master: volume(input.master, 70), details: input.details === 'reduced' ? 'reduced' : 'full' };
}
export function loadSettings(): Settings {
  try { return normalizeSettings(JSON.parse(localStorage.getItem(KEY) || '{}')); }
  catch (_) { return { ...DEFAULT_SETTINGS }; }
}
export function saveSettings(settings: Settings): boolean {
  try { localStorage.setItem(KEY, JSON.stringify(normalizeSettings(settings))); return true; }
  catch (_) { return false; }
}
