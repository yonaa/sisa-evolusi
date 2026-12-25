// Smoke check: node check.mjs [shotDir]  (needs playwright + local Google Chrome)
import { chromium } from 'playwright';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';
import http from 'node:http';
import { readFile } from 'node:fs/promises';
// globe.html fetches json, which file:// blocks: serve the folder over http
const srv = http.createServer(async (q, r) => { try { const f = decodeURI(q.url.split(/[?#]/)[0]); r.setHeader('content-type', f.endsWith('.html') ? 'text/html' : f.endsWith('.json') ? 'application/json' : 'text/javascript'); r.end(await readFile(new URL('.' + f, import.meta.url))); } catch { r.statusCode = 404; r.end(); } }).listen(0);
const served = f => `http://localhost:${srv.address().port}/${f}`;
const url = f => pathToFileURL(new URL(f, import.meta.url).pathname).href;
const shots = process.argv[2];
let b; // relaunched per width: this machine kills Chrome after ~30 s
const errs = [];
const page = async (w, f) => { const p = await b.newPage({ viewport: { width: w, height: 800 } }); p.on('pageerror', e => errs.push(f + ': ' + e.message)); await p.goto(url(f)); return p; };
const noOverflow = async (p, f) => assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), f + ' overflows horizontally');

for (const w of [1280, 360]) {
  b = await chromium.launch({ channel: 'chrome' });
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

  await p.close();

  // index: placenta card present
  const ix = await page(w, 'index.html');
  await ix.click('#langs [data-k=en]');
  const card = ix.locator('.card', { hasText: 'A placenta built from a virus gene' });
  assert.equal(await card.count(), 1);
  assert.ok(await ix.locator('#storiesLink[href="stories.html"]').count());
  await noOverflow(ix, 'index@' + w);
  if (shots) await card.screenshot({ path: `${shots}/placenta-${w}.png` });
  // ossicles card links the jaw-to-ear page
  assert.ok(await ix.locator('#earLink[href="ear.html"]').count());
  assert.equal(await ix.locator('.card', { hasText: 'Ear bones' }).locator('a.more[href="ear.html"]').count(), 1);

  await ix.close();

  // ear: every step x language has caption + source + globe link; slider draws in-between states
  const ea = await page(w, 'ear.html');
  assert.equal(await ea.locator('#steps button').count(), 5);
  for (const lang of ['id', 'en', 'zh', 'ja', 'es', 'fr', 'ar']) {
    await ea.click(`#langs [data-k=${lang}]`);
    for (let i = 0; i < 5; i++) {
      await ea.click(`#steps [data-i="${i}"]`);
      const [n, t, s, g, leg] = await ea.evaluate(() => [cn.textContent, ct.textContent, cs.href, cm.querySelector('a').getAttribute('href'), legend.children.length]);
      assert.ok(n && t.length > 20 && s.startsWith('https://doi.org/10.') && /^globe\.html#t\d+$/.test(g) && leg === 9, `ear ${lang} step ${i}`);
    }
    await noOverflow(ea, `ear@${w} ${lang}`);
  }
  for (const v of ['0', '1.5', '2.7', '4']) {
    await ea.locator('#slider').fill(v);
    assert.ok(await ea.evaluate(() => pic.querySelectorAll('path').length > 8 && !pic.innerHTML.includes('NaN')), `ear slider ${v}`);
  }
  if (shots) { await ea.click('#langs [data-k=en]'); for (const i of [0, 2, 3, 4]) { await ea.click(`#steps [data-i="${i}"]`); await ea.waitForTimeout(1200); await ea.screenshot({ path: `${shots}/ear-${i}-${w}.png`, fullPage: true }); } }
  await ea.close();

  // embryo: continuous morph (path coords shift slightly between t and t+0.01, no crossfade), all-stages grid, deep links
  const em = await page(w, 'embryo.html');
  const shape = () => em.evaluate(() => [...cells.querySelectorAll('svg')].map(s => s.querySelector('path').getAttribute('d')));
  const nums = d => d.match(/-?\d+\.?\d*/g).map(Number);
  for (const v of [0.3, 0.99, 1.5, 2.5, 3.2, 3.9]) {
    await em.locator('#t').fill(String(v)); const a = await shape();
    await em.locator('#t').fill(String(+(v + 0.01).toFixed(2))); const c = await shape();
    assert.equal(a.length, 4);
    a.forEach((d, i) => {
      const x = nums(d), y = nums(c[i]); assert.equal(x.length, y.length, `embryo ${v} sp${i} path topology`);
      const m = Math.max(...x.map((n, j) => Math.abs(n - y[j])));
      assert.ok(m > 0 && m < 6, `embryo ${v} sp${i} morph step ${m}`);
    });
    assert.ok(await em.evaluate(() => !cells.querySelector('g[opacity]') && !cells.innerHTML.includes('NaN')), `embryo ${v} no crossfade`);
  }
  for (const lang of ['id', 'en', 'zh', 'ja', 'es', 'fr', 'ar']) {
    await em.click(`#langs [data-k=${lang}]`);
    assert.ok(await em.evaluate(() => note.textContent.length > 20 && leg.children.length === 5 && cells.querySelectorAll('small')[0].textContent.startsWith('~')), `embryo ${lang}`);
    await noOverflow(em, `embryo@${w} ${lang}`);
  }
  await em.click('#langs [data-k=en]'); await em.click('#mAll');
  assert.equal(await em.evaluate(() => [...cells.querySelectorAll('.cell svg')].filter(s => s.querySelectorAll('path,circle').length > 0).length), 20);
  await noOverflow(em, 'embryo all@' + w);
  if (shots) await em.locator('section').first().screenshot({ path: `${shots}/embryo-all-${w}.png` });
  for (const h of ['0', '4']) { await em.goto(url('embryo.html') + '#' + h); await em.reload(); assert.equal(await em.evaluate(() => st.t), +h, `embryo #${h}`); }
  if (shots) for (const v of ['0', '1', '1.5', '2', '3', '4']) { await em.goto(url('embryo.html') + '#' + v); await em.reload(); await em.waitForTimeout(400); await em.locator('section').first().screenshot({ path: `${shots}/embryo-${v}-${w}.png` }); }
  await em.close();
  await Promise.race([b.close(), new Promise(r => setTimeout(r, 3000))]); b = await chromium.launch({ channel: 'chrome' }); // stay under the ~30 s Chrome kill

  // bones: 16 species in 5 groups x pose x scale draw both limbs; every species caption + source in 7 langs
  const bo = await page(w, 'bones.html');
  const GR = await bo.evaluate(() => GR);
  assert.equal(GR.flat().length, 16);
  for (const [gi, g] of GR.entries()) {
    await bo.click(`#grps [data-g="${gi}"]`);
    for (const sp of g) for (const pose of ['natural', 'straight']) for (const sc of ['fit', 'real']) {
      await bo.click(`#sps [data-k=${sp}]`); await bo.click(`#poses [data-k=${pose}]`); await bo.click(`#scales [data-k=${sc}]`);
      assert.ok(await bo.locator('#arm path').count() > 3 && await bo.locator('#legsvg path, #legsvg text.lbl').count() > 0, `bones ${sp} ${pose} ${sc}`);
      assert.ok(await bo.evaluate(() => location.hash.startsWith('#' + st.sp)), `bones hash ${sp}`);
    }
  }
  for (const lang of ['id', 'en', 'zh', 'ja', 'es', 'fr', 'ar']) {
    await bo.click(`#langs [data-k=${lang}]`);
    const bad = await bo.evaluate(() => GR.flat().filter(k => !(T[st.lang].sp[k] && T[st.lang].note[k]?.length > 5 && T[st.lang].lnote[k]?.length > 5 && SRC[k]?.every(x => /^10\./.test(DSR[x][1])))));
    assert.deepEqual(bad, [], `bones captions ${lang}`);
    assert.equal(await bo.locator('#grps button').count(), 5);
    await noOverflow(bo, `bones@${w} ${lang}`);
  }
  await bo.click('#langs [data-k=en]'); await bo.click('#grps [data-g="0"]');
  assert.equal(await bo.locator('#seq a[href^="globe.html#t"]').count(), 5);
  for (const old of ['fish', 'human', 'bat', 'whale', 'horse', 'bird', 'mole']) {
    await bo.goto(url('bones.html') + `#${old},real`); await bo.reload();
    assert.ok(await bo.evaluate(k => st.sp === k && st.scale === 'real' && document.querySelector(`#sps [data-k=${k}]`).getAttribute('aria-pressed') === 'true', old), `deep link ${old}`);
  }
  await noOverflow(bo, 'bones@' + w);
  if (shots) for (const sp of ['horse', 'eusthenopteron', 'acanthostega', 'ichthyostega', 'mole', 'ichthyosaur', 'penguin', 'frog', 'dolphin']) {
    await bo.goto(url('bones.html') + '#' + sp); await bo.reload(); await bo.waitForTimeout(900);
    await bo.locator('section').first().screenshot({ path: `${shots}/bones-${sp}-${w}.png` });
  }
  await Promise.race([b.close(), new Promise(r => setTimeout(r, 3000))]); b = await chromium.launch({ channel: 'chrome' });

  // homunculus: 14 bars per map, figure morphs without NaN, 7 langs filled, deep links, linked from index + grasp card
  const hm = await page(w, 'homunculus.html');
  for (const lang of ['id', 'en', 'zh', 'ja', 'es', 'fr', 'ar']) {
    await hm.click(`#langs [data-k=${lang}]`);
    for (const m of ['sensory', 'motor']) {
      await hm.click(`#modes [data-m=${m}]`);
      assert.equal(await hm.locator('#rows .r').count(), 14);
      assert.ok(await hm.evaluate(() => [...document.querySelectorAll('#rows .r span')].every(e => e.textContent.length > 0) && ['sub', 'mapP', 'scanP', 'molP', 'rowsN'].every(id => document.getElementById(id).textContent.length > 20) && cav.children.length === 3), `homunculus ${lang} ${m}`);
    }
    await noOverflow(hm, `homunculus@${w} ${lang}`);
  }
  for (const v of ['0', '0.5', '1']) { await hm.locator('#morph').fill(v); assert.ok(await hm.evaluate(() => fig.querySelectorAll('ellipse,circle,path,rect').length > 20 && !fig.innerHTML.includes('NaN')), `homunculus morph ${v}`); }
  assert.equal(await hm.locator('#new .scan').count(), 2);
  for (const v of ['0', '0.5', '1']) { await hm.locator('#mm').fill(v); assert.ok(await hm.evaluate(() => mfig.querySelectorAll('path').length === 36 && !mfig.innerHTML.includes('NaN') && rays.children.length === 3), `mole morph ${v}`); }
  await hm.goto(url('homunculus.html') + '#motor,0'); await hm.reload();
  assert.ok(await hm.evaluate(() => st.m === 'motor' && st.t === 0 && document.querySelector('#modes [data-m=motor]').getAttribute('aria-pressed') === 'true'), 'homunculus deep link');
  if (shots) { await hm.click('#langs [data-k=en]'); for (const h of ['sensory,1', 'motor,0']) { await hm.goto(url('homunculus.html') + '#' + h); await hm.reload(); await hm.screenshot({ path: `${shots}/homunculus-${h.replace(',', '-')}-${w}.png`, fullPage: true }); } }
  await hm.close();
  const ix2 = await page(w, 'index.html'); await ix2.click('#langs [data-k=en]');
  assert.equal(await ix2.locator('#homLink[href="homunculus.html"]').count(), 1);
  assert.equal(await ix2.locator('.card', { hasText: 'Infant grasp reflex' }).locator('a.more[href="homunculus.html"]').count(), 1);
  await ix2.close();

  // brownian: speck moves under kicks (diffusive, not stuck), sliders + toggles + deep link, bars and times in 7 langs
  const br = await page(w, 'brownian.html'); await br.goto(url('brownian.html') + '#temp=2&size=10'); await br.reload();
  assert.ok(await br.evaluate(() => st.temp === 2 && st.size === 10 && +temp.value === 2), 'brownian deep link');
  const p0 = await br.evaluate(() => [B.x, B.y]); await br.waitForTimeout(1500);
  assert.ok(await br.evaluate(([x, y]) => Math.hypot(B.x - x, B.y - y) > 1 && TR.length > 20 && Number.isFinite(B.x), p0), 'brownian speck moves');
  await br.click('#mols'); assert.ok(await br.evaluate(() => !st.mols && location.hash.includes('mols=0')), 'brownian mols toggle');
  await br.locator('#size').fill('30'); assert.ok(await br.evaluate(() => st.size === 30 && location.hash.includes('size=30')), 'brownian size');
  await br.click('#play'); const q = await br.evaluate(() => [B.x, B.y]); await br.waitForTimeout(300);
  assert.deepEqual(await br.evaluate(() => [B.x, B.y]), q, 'brownian pause');
  for (const lang of ['id', 'en', 'zh', 'ja', 'es', 'fr', 'ar']) {
    await br.click(`#langs [data-k=${lang}]`);
    assert.ok(await br.evaluate(() => dRows.children.length === 3 && tRows.children.length === 4 && [...tRows.querySelectorAll('b')].every(b => /\d/.test(b.textContent)) && ['simP', 'hint', 'crowd', 'whyN'].every(id => document.getElementById(id).textContent.length > 20)), `brownian ${lang}`);
    await noOverflow(br, `brownian@${w} ${lang}`);
  }
  // crowded cell: molecules move, stay apart, spread more slowly when crowded, and every control works
  await br.locator('#gcv').scrollIntoViewIfNeeded(); const g0 = await br.evaluate(() => [L[2].P[0].x, L[2].pool[0].x]); await br.waitForTimeout(500);
  assert.ok(await br.evaluate(([a, c]) => L[2].P[0].x !== a && L[2].pool[0].x !== c && gT.length > 4, g0), 'cell moves');
  await br.click('#gPlay'); assert.ok(await br.evaluate(() => !G.run && !gRaf), 'cell pause');
  const cd = await br.evaluate(() => [5, 40, 50].map(d => {
    gDens.value = d; gDens.oninput(); for (let i = 0; i < 1200; i++) gStep(.003);
    const P = L[2].P; let o = 0; for (let i = 0; i < P.length; i++) for (let j = 0; j < i; j++) if (P[i].k !== 'dna' || P[j].k !== 'dna') o = Math.max(o, P[i].r + P[j].r - Math.hypot(wrap(P[i].x - P[j].x, gW), wrap(P[i].y - P[j].y, gH)));
    return { D: MS.sum / MS.n, o, n: P.length, shown: /\d/.test(gMeas.textContent) }; }));
  assert.ok(cd[1].D < cd[0].D * .4 && cd[1].D > 3 && cd[1].D < 14 && cd[2].n > cd[0].n && cd.every(c => c.o < 1.5 && c.shown), 'cell crowding slows proteins ' + JSON.stringify(cd));
  await br.click('#gLeg [data-k=ribo]'); assert.equal(await br.evaluate(() => G.hl), 'ribo'); await br.click('#gLeg [data-k=ribo]');
  await br.click('#gFol'); assert.ok(await br.evaluate(() => !G.fol && location.hash.includes('crowd=50') && location.hash.includes('follow=0')), 'cell deep link');
  await br.reload(); assert.ok(await br.evaluate(() => G.dens === 50 && !G.fol && +gDens.value === 50), 'cell link restores');
  for (const lang of ['id', 'en', 'zh', 'ja', 'es', 'fr', 'ar']) { await br.click(`#langs [data-k=${lang}]`); assert.ok(await br.evaluate(() => [gP, gNote, gMeas, gDensL, gSpdL, gFol, gPlay].every(e => e.textContent && !/undefined/.test(e.textContent)) && gLeg.children.length === 6), 'cell ' + lang); await noOverflow(br, `cell@${w} ${lang}`); }
  if (shots) { await br.click('#langs [data-k=en]'); await br.screenshot({ path: `${shots}/brownian-${w}.png`, fullPage: true }); }
  await br.close();
  const rm = await b.newPage({ viewport: { width: w, height: 800 }, reducedMotion: 'reduce' }); await rm.goto(url('brownian.html'));
  assert.ok(await rm.evaluate(() => !st.run && play.getAttribute('aria-pressed') === 'false'), 'brownian reduced motion starts paused'); assert.ok(await rm.evaluate(() => !G.run && !gRaf && gPlay.getAttribute('aria-pressed') === 'false'), 'cell reduced motion'); await rm.close();
  const ix3 = await page(w, 'index.html');
  assert.equal(await ix3.locator('#brownLink[href="brownian.html"]').count(), 1);
  for (const lang of ['id', 'en', 'zh', 'ja', 'es', 'fr', 'ar']) { await ix3.click(`#langs [data-k=${lang}]`); assert.ok(await ix3.evaluate(() => treeLink.href === 'https://yonaa.github.io/silsilah/' && treeLink.children[1].textContent.length > 3 && treeLink.children[2].textContent.length > 15), 'tree link ' + lang); }
  // videos: every item except darwin-tubercle (no reputable video found) has >= 1 YouTube id, and the filled gaps render on cards
  assert.deepEqual(await ix3.evaluate(() => D.items.map(i => i.id).filter(k => !(MEDIA[k]?.v.length && MEDIA[k].v.every(([v]) => /^[\w-]{11}$/.test(v))))), ['darwin-tubercle']);
  await ix3.click('#langs [data-k=en]');
  for (const k of ['phrenic', 'back-pain', 'vit-c', 'lanugo', 'yolk']) {
    const id = await ix3.evaluate(k => MEDIA[k].v[0][0], k);
    assert.equal(await ix3.locator(`a.vid[href$="v=${id}"]`).count(), 1, `video ${k}`);
  }
  await ix3.close();
  await Promise.race([b.close(), new Promise(r => setTimeout(r, 3000))]); b = await chromium.launch({ channel: 'chrome' });

  // globe: every #t<Ma> deep link used by index, stories, ear and bones lands on that age with dots, plates and env loaded
  const gl = await b.newPage({ viewport: { width: w, height: 800 } }); gl.on('pageerror', e => errs.push('globe: ' + e.message));
  const MAS = new Set(JSON.parse(await readFile(new URL('remnants.json', import.meta.url), 'utf8')).eras.map(e => e.ma));
  for (const f of ['stories.html', 'ear.html']) { await gl.goto(url(f)); for (const m of await gl.evaluate(() => STEPS.map(s => s.ma))) MAS.add(m); }
  await gl.goto(url('bones.html')); for (const m of Object.values(await gl.evaluate(() => MA))) MAS.add(m);
  for (const m of [...MAS].slice(0, w === 360 ? 3 : 99)) {
    await gl.goto(served('globe.html#t' + m)); await gl.reload();
    await gl.waitForFunction(() => !document.getElementById('load'), null, { timeout: 15000 });
    assert.equal(await gl.evaluate(() => 500 - +document.getElementById('t').value), m, `globe #t${m}`);
    assert.ok(await gl.evaluate(t => document.getElementById('age').textContent.includes(t ? String(t) : 'Today'), m), `globe #t${m} label`);
  }
  await gl.waitForFunction(() => !document.getElementById('env').hidden && !document.getElementById('strips').hidden, null, { timeout: 15000 });
  assert.equal(await gl.locator('#evo[href="index.html"]').count(), 1);
  await gl.evaluate(() => { location.hash = '#t250'; }); await gl.waitForFunction(() => document.getElementById('t').value === '250');
  await noOverflow(gl, 'globe@' + w);
  if (shots) await gl.screenshot({ path: `${shots}/globe-${w}.png`, fullPage: true });
  await gl.close();
  await Promise.race([b.close(), new Promise(r => setTimeout(r, 3000))]); // close can hang after screenshots
}
srv.close();
assert.deepEqual(errs, []);
console.log('ok');
process.exit(0);
