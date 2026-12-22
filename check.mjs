// Smoke check: node check.mjs [shotDir]  (needs playwright + local Google Chrome)
import { chromium } from 'playwright';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';
const url = f => pathToFileURL(new URL(f, import.meta.url).pathname).href;
const shots = process.argv[2];
const b = await chromium.launch({ channel: 'chrome' });
const errs = [];
const page = async (w, f) => { const p = await b.newPage({ viewport: { width: w, height: 800 } }); p.on('pageerror', e => errs.push(f + ': ' + e.message)); await p.goto(url(f)); return p; };
const noOverflow = async (p, f) => assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), f + ' overflows horizontally');

for (const w of [1280, 360]) {
  // stories: every step and language renders a caption + source
  const p = await page(w, 'stories.html');
  assert.equal(await p.locator('#steps button').count(), 6);
  for (const lang of ['id', 'en', 'zh', 'ja', 'es', 'fr', 'ar']) {
    await p.click(`#langs [data-k=${lang}]`);
    for (let i = 0; i < 6; i++) {
      await p.click(`#steps [data-i="${i}"]`);
      const [n, t, s, g] = await p.evaluate(() => [cn.textContent, ct.textContent, cs.href, cm.querySelector('a').getAttribute('href')]);
      assert.ok(n && t.length > 20 && s.startsWith('https://doi.org/10.') && /^globe\.html#t\d+$/.test(g), `stories ${lang} step ${i}`);
    }
  }
  await noOverflow(p, 'stories@' + w);
  if (shots) { await p.click('#langs [data-k=en]'); await p.click('#steps [data-i="2"]'); await p.waitForTimeout(1500); await p.screenshot({ path: `${shots}/stories-${w}.png`, fullPage: true }); }

  // index: placenta card present
  const ix = await page(w, 'index.html');
  await ix.click('#langs [data-k=en]');
  const card = ix.locator('.card', { hasText: 'A placenta built from a virus gene' });
  assert.equal(await card.count(), 1);
  assert.ok(await ix.locator('#storiesLink[href="stories.html"]').count());
  await noOverflow(ix, 'index@' + w);
  if (shots) await card.screenshot({ path: `${shots}/placenta-${w}.png` });

  // bones: every species x pose x scale draws both limbs
  const bo = await page(w, 'bones.html');
  for (const sp of ['fish', 'human', 'bat', 'whale', 'horse', 'bird'])
    for (const pose of ['natural', 'straight']) for (const sc of ['fit', 'real']) {
      await bo.click(`#sps [data-k=${sp}]`); await bo.click(`#poses [data-k=${pose}]`); await bo.click(`#scales [data-k=${sc}]`);
      assert.ok(await bo.locator('#arm path').count() > 3 && await bo.locator('#legsvg path').count() > 0, `bones ${sp} ${pose} ${sc}`);
    }
  await noOverflow(bo, 'bones@' + w);
  if (shots) { await bo.goto(url('bones.html') + '#horse'); await bo.reload(); await bo.waitForTimeout(800); await bo.locator('.limbs').screenshot({ path: `${shots}/bones-horse-${w}.png` }); }
}
assert.deepEqual(errs, []);
console.log('ok');
await Promise.race([b.close(), new Promise(r => setTimeout(r, 3000))]); // close can hang after screenshots
process.exit(0);
