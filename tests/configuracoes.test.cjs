const assert = require('assert');
const { teste } = require('./apoio.cjs');
const { normalizeSettings, loadSettings, saveSettings } = require('../src/ui/settings.ts');
teste('preferências inválidas retornam valores seguros e volumes respeitam 0 a 100', () => {
  assert.deepStrictEqual(normalizeSettings({ music: 200, master: -3, details: 'anything' }), { music: 100, master: 0, details: 'full' });
  assert.deepStrictEqual(normalizeSettings({ music: NaN, master: 'alto' }), { music: 30, master: 70, details: 'full' });
});
teste('configurações persistidas são carregadas novamente', () => {
  let data = ''; global.localStorage = { getItem: () => data, setItem: (_, value) => { data = value; } };
  assert.strictEqual(saveSettings({ music: 0, master: 45, details: 'reduced' }), true);
  assert.deepStrictEqual(loadSettings(), { music: 0, master: 45, details: 'reduced' });
});
teste('armazenamento bloqueado ou JSON corrompido não impede iniciar o jogo', () => {
  global.localStorage = { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); } };
  assert.deepStrictEqual(loadSettings(), { music: 30, master: 70, details: 'full' });
  assert.strictEqual(saveSettings({ music: 20, master: 40, details: 'full' }), false);
  global.localStorage = { getItem: () => '{broken' };
  assert.strictEqual(loadSettings().music, 30);
});
