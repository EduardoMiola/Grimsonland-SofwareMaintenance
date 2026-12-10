import { loadSettings, saveSettings, Settings } from './settings';
let settings = loadSettings();
let previousFocus: HTMLElement | null = null;
let lastWave = 0;
let waveUntil = 0;
const root = () => typeof document === 'undefined' ? null : document.getElementById('interface');
const el = (id: string) => document.getElementById(id)!;
export function applySettings(game: Phaser.Game) {
  if (!game.sound) return;
  game.sound.volume = settings.master / 100;
  const manager = game.sound as Phaser.SoundManager & { _sounds?: Phaser.Sound[] };
  (manager._sounds || []).forEach((sound: Phaser.Sound) => {
    if (/Theme$/.test(sound.key)) sound.volume = settings.music / 100;
  });
}
export function reducedDetails() { return settings.details === 'reduced'; }
function button(label: string, action: () => void, primary = false) {
  const b = document.createElement('button'); b.type = 'button'; b.textContent = label;
  if (primary) b.className = 'primary'; b.onclick = action; return b;
}
function panel(title: string, subtitle: string) {
  const host = root(); if (!host) return null;
  if (!host.querySelector('.panel')) previousFocus = document.activeElement as HTMLElement;
  host.innerHTML = ''; host.className = 'overlay';
  const card = document.createElement('section'); card.className = 'panel'; card.tabIndex = -1;
  card.setAttribute('aria-label', title);
  const h = document.createElement('h1'); h.textContent = title;
  const p = document.createElement('p'); p.textContent = subtitle; p.className = 'subtitle';
  card.append(h, p); host.append(card); return card;
}
function focusPanel(card: HTMLElement) { card.querySelector<HTMLElement>('button, input, select')?.focus(); }
export function hidePanel() {
  const host = root(); if (host) { host.innerHTML = ''; host.className = ''; }
  if (previousFocus?.isConnected) previousFocus.focus(); previousFocus = null;
}
export function showSettings(game: Phaser.Game, back: () => void) {
  const card = panel('SETTINGS', 'Audio and visual preferences.'); if (!card) return;
  const form = document.createElement('div'); form.className = 'settings';
  const status = document.createElement('p'); status.setAttribute('role', 'status'); status.className = 'status';
  function persist() {
    applySettings(game);
    status.textContent = saveSettings(settings) ? 'Settings saved in this browser.' : 'Settings applied. Browser storage is unavailable.';
  }
  (['music', 'master'] as const).forEach(key => {
    const label = document.createElement('label'); label.textContent = key === 'music' ? 'Music volume' : 'Master volume';
    const output = document.createElement('output'); output.textContent = settings[key] + '%';
    const input = document.createElement('input'); input.type = 'range'; input.min = '0'; input.max = '100'; input.value = String(settings[key]);
    input.id = 'volume-' + key; label.htmlFor = input.id;
    input.oninput = () => { settings[key] = Number(input.value); output.textContent = input.value + '%'; persist(); };
    label.append(output); form.append(label, input);
  });
  const label = document.createElement('label'); label.textContent = 'Visual details'; label.htmlFor = 'details';
  const select = document.createElement('select'); select.id = 'details';
  [['full', 'Full'], ['reduced', 'Reduced (no fog)']].forEach(([value, text]) => { const o = document.createElement('option'); o.value = value; o.textContent = text; select.append(o); });
  select.value = settings.details;
  select.onchange = () => { settings.details = select.value as Settings['details']; persist(); };
  form.append(label, select); card.append(form);
  card.append(button('FULLSCREEN', () => {
    const request = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.();
    if (request) request.catch(() => { status.textContent = 'Fullscreen is unavailable in this browser.'; });
    else status.textContent = 'Fullscreen is unavailable in this browser.';
  }), status, button('BACK', back, true)); focusPanel(card);
}
export function showMainMenu(game: Phaser.Game, start: () => void) {
  const card = panel('GRIMSONLAND', 'Survive the waves. Face the bosses.'); if (!card) return;
  card.classList.add('main-menu');
  const controls = document.createElement('p'); controls.className = 'controls';
  controls.textContent = 'MOVE: WASD · AIM: MOUSE · CAST: CLICK OR SPACE · SPELLS: 1–4 · PAUSE: P / ESC';
  card.append(button('START', start, true), button('SETTINGS', () => showSettings(game, () => showMainMenu(game, start))), controls);
  if (demoEnabled()) {
    const demo = document.createElement('fieldset'); const legend = document.createElement('legend'); legend.textContent = 'DEMO MODE';
    const label = document.createElement('label'); label.textContent = 'Starting wave'; label.htmlFor = 'demo-wave';
    const select = document.createElement('select'); select.id = 'demo-wave';
    [1, 12, 13, 14, 15].forEach(w => { const o = document.createElement('option'); o.value = String(w); o.textContent = 'Wave ' + w; select.append(o); });
    select.value = String(demoWave); select.onchange = () => { demoWave = Number(select.value); };
    demo.append(legend, label, select); card.append(demo);
  }
  focusPanel(card); applySettings(game);
}
export function showPause(battle: any) {
  const card = panel('PAUSED', 'Time and progress are preserved.'); if (!card) return;
  card.append(button('RESUME', () => battle.resumeGame(), true), button('RESTART', () => battle.restartFromPause()),
    button('SETTINGS', () => showSettings(battle.game, () => showPause(battle))),
    button('AUDIO: ' + (battle.sound.mute ? 'OFF' : 'ON'), () => { battle.toggleAudio(); showPause(battle); }),
    button('MAIN MENU', () => battle.returnToMenu())); focusPanel(card);
}
export function showGameOver(battle: any) {
  const card = panel('YOU DIED!', 'SCORE: ' + battle.parameters.monstersKilled); if (!card) return;
  card.append(button('RESTART', () => battle.restart(), true), button('MAIN MENU', () => battle.game.state.start('MainMenu'))); focusPanel(card);
}
export function demoEnabled() { return typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('demo') === '1'; }
let demoWave = 13;
export function startingWave() { return demoEnabled() ? demoWave : 1; }
export function resetHud() { lastWave = 0; waveUntil = 0; if (typeof document !== 'undefined') { const hud = document.getElementById('hud'); if (hud) hud.hidden = true; } }
export function updateHud(wave: number, killed: number, target: number, bossHealth: number | null, bossMax: number) {
  if (typeof document === 'undefined') return;
  const hud = document.getElementById('hud'); if (!hud) return; hud.hidden = false;
  el('wave-title').textContent = 'WAVE ' + wave;
  el('wave-count').textContent = killed.toLocaleString('en-US') + ' / ' + target.toLocaleString('en-US');
  const progress = el('wave-progress') as HTMLProgressElement; progress.max = target; progress.value = killed;
  if (lastWave !== wave) { lastWave = wave; waveUntil = Date.now() + 3000; el('wave-announcement').textContent = 'WAVE ' + wave + (wave % 5 === 0 ? ' · BOSS WAVE' : ''); }
  el('wave-announcement').hidden = Date.now() > waveUntil;
  const boss = el('boss-health'); boss.hidden = bossHealth === null;
  if (bossHealth !== null) { const bar = el('boss-progress') as HTMLProgressElement; bar.max = bossMax; bar.value = Math.max(0, bossHealth); el('boss-count').textContent = Math.max(0, Math.ceil(bossHealth)) + ' / ' + bossMax; }
  el('demo-label').hidden = !demoEnabled();
}
// Keep keyboard navigation inside menus and avoid activating the game with Space.
if (typeof document !== 'undefined') document.addEventListener('keydown', event => {
  const host = root(); if (!host?.querySelector('.panel')) return;
  if (event.key === 'Tab') {
    const nodes = Array.from(host.querySelectorAll<HTMLElement>('button, input, select'));
    const index = nodes.indexOf(document.activeElement as HTMLElement);
    if (event.shiftKey && index <= 0) { event.preventDefault(); nodes[nodes.length - 1]?.focus(); }
    else if (!event.shiftKey && (index === nodes.length - 1 || index < 0)) { event.preventDefault(); nodes[0]?.focus(); }
  }
});
