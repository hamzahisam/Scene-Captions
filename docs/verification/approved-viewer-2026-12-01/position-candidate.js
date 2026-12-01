import { chromium } from '/Users/hamza/runtimes/playwright/node_modules/playwright/index.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const app = 'http://127.0.0.1:3000';
const executablePath = '/Users/hamza/Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell';
const output = '/Users/hamza/runtimes/skill-setup/scenecaptions-viewer-browser';
const report = { browser: 'Playwright Chromium headless shell (existing binary)', physicalDevice: false, checks: {} };

async function check(name, run) {
  try { report.checks[name] = { result: 'pass', evidence: await run() }; }
  catch (error) { const message = String(error.message || error).split('\n')[0]; report.checks[name] = { result: message.startsWith('BLOCKED:') ? 'blocked' : 'fail', evidence: message.replace(/^BLOCKED: ?/, '') }; }
}

async function start(browser, { touch = false, width = 1280, height = 800 } = {}) {
  const context = await browser.newContext({ viewport: { width, height }, hasTouch: touch, isMobile: touch });
  const page = await context.newPage(); page.setDefaultTimeout(8000);
  await page.route(/public\.blob\.vercel-storage\.com\/films\/hair-love\.mp4/, route => route.fulfill({ status: 302, headers: { location: app + '/media/hair-love.mp4' } }));
  await page.goto(app, { waitUntil: 'domcontentloaded' });
  await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); });
  await page.locator('.film-card').filter({ has: page.locator('input[value="hair-love"]') }).click();
  await page.waitForFunction(() => document.querySelector('video')?.readyState >= 2);
  const video = page.locator('video');
  const seek = async time => {
    await video.evaluate((el, t) => { el.pause(); el.currentTime = t; }, time);
    await page.waitForFunction(t => !document.querySelector('video').seeking && Math.abs(document.querySelector('video').currentTime - t) < .15, time);
  };
  const overlay = page.locator('.caption-overlay').first();
  await seek(88.5); await overlay.waitFor();
  return { context, page, video, seek, overlay, picture: page.locator('.viewer-picture') };
}

async function run() {
 const browser = await chromium.launch({ headless: true, executablePath });
 try {
  const desktop = await start(browser);
  const { page, video, seek, overlay, picture } = desktop;
  report.media = await video.evaluate(v => ({ duration: v.duration, source: v.currentSrc }));
  const bounds = async (caption = overlay) => ({ caption: await caption.boundingBox(), picture: await picture.boundingBox() });
  const inside = async caption => {
    const { caption: a, picture: b } = await bounds(caption);
    assert.ok(a && b && a.x >= b.x - 2 && a.y >= b.y - 2 && a.x + a.width <= b.x + b.width + 2 && a.y + a.height <= b.y + b.height + 2, JSON.stringify({ a, b }));
    return { caption: a, picture: b };
  };
  const profile = () => page.evaluate(() => JSON.parse(localStorage.getItem('scenecaptions.profile.v1') || '{}'));

  await check('english dialogue at 88.5s', async () => { const text = await overlay.innerText(); assert.match(text, /work/i); return { time: await video.evaluate(v => v.currentTime), text }; });
  await check('desktop mouse drag from default preset', async () => {
    const before = await overlay.boundingBox(); const x = before.x + before.width / 2, y = before.y + before.height / 2;
    await page.mouse.move(x, y); await page.mouse.down(); await page.mouse.move(x - 36, y - 54, { steps: 6 }); await page.mouse.up();
    const after = await overlay.boundingBox(); assert.ok(Math.abs(after.x - before.x) > 15 && Math.abs(after.y - before.y) > 15, JSON.stringify({ before, after })); await inside(overlay); return { before, after };
  });
  await check('keyboard movement preserves playback time', async () => {
    const before = await overlay.boundingBox(); await overlay.focus(); await page.keyboard.press('ArrowRight');
    const after = await overlay.boundingBox(); assert.ok(after.x > before.x + 2); assert.ok(Math.abs(await video.evaluate(v => v.currentTime) - 88.5) < .2); return { before, after, time: await video.evaluate(v => v.currentTime) };
  });
  await check('position persists after reload with film reselected', async () => {
    const saved = (await profile()).positionX; assert.notEqual(saved, .5, JSON.stringify(await profile())); const prior = await overlay.boundingBox();
    await page.reload({ waitUntil: 'domcontentloaded' }); await page.locator('.film-card').filter({ has: page.locator('input[value="hair-love"]') }).click();
    await page.waitForFunction(() => document.querySelector('video')?.readyState >= 2); await seek(88.5); await overlay.waitFor();
    const after = await overlay.boundingBox(); assert.ok(Math.abs(after.x - prior.x) < 6, JSON.stringify({ prior, after, saved })); return { savedX: saved, before: prior, after };
  });
  await check('reset click hit target and default position', async () => {
    const reset = overlay.locator('.caption-reset'); await reset.click(); await page.waitForFunction(() => Math.abs(JSON.parse(localStorage.getItem('scenecaptions.profile.v1') || '{}').positionX - .5) < .001 && Math.abs(JSON.parse(localStorage.getItem('scenecaptions.profile.v1') || '{}').positionY - .9) < .001);
    const after = await overlay.boundingBox(); assert.ok(after.y > 0); return { button: await reset.boundingBox(), after };
  });
  await check('post-move native video controls', async () => {
    const before = await video.evaluate(v => v.currentTime); await page.getByRole('button', { name: /play/i }).first().click();
    await page.waitForFunction(t => document.querySelector('video').currentTime > t + .3, before); await page.getByRole('button', { name: /pause/i }).first().click();
    return { before, after: await video.evaluate(v => v.currentTime) };
  });
  await check('exact dialogue cue transition', async () => {
    await seek(89.95); const atEnd = await overlay.innerText(); await seek(90.15); const next = await overlay.innerText();
    assert.notEqual(atEnd, next, JSON.stringify({ atEnd, next })); return { at89_95: atEnd, at90_15: next };
  });
  await check('Urdu dialogue and long wrapped Urdu after movement', async () => {
    await page.locator('#settings-caption-language').selectOption('ur'); await seek(88.5);
    assert.match(await overlay.innerText(), /[\u0600-\u06ff]/); const short = await overlay.boundingBox();
    await page.keyboard.press('ArrowUp'); await seek(261.5); const longText = await overlay.innerText(); const longBox = await overlay.boundingBox();
    assert.match(longText, /[\u0600-\u06ff]/); assert.ok(longBox.height >= short.height); await inside(overlay);
    return { shortHeight: short.height, longHeight: longBox.height, longText, afterMove: longBox };
  });
  await check('fullscreen interaction remains within picture', async () => {
    const frame = page.locator('.video-frame'); await frame.evaluate(el => el.requestFullscreen()); await page.waitForFunction(() => Boolean(document.fullscreenElement));
    await page.keyboard.press('ArrowLeft'); const box = await inside(overlay); await frame.evaluate(el => el.ownerDocument.exitFullscreen()); await page.waitForFunction(() => !document.fullscreenElement); return box;
  });
  await check('split overlays have independently draggable/resettable positions', async () => {
    const selected = ['big-buck-bunny', 'soar', 'hair-love'].map(id => JSON.parse(fs.readFileSync(new URL('../../../data/source-assisted-captions/' + id + '.json', import.meta.url), 'utf8')));
    const mixed = selected.flatMap(film => (film.dialogue || []).flatMap(line => film.cues.filter(sound => sound.start_s < line.end_s && line.start_s < sound.end_s).map(sound => ({ film: film.video_id, dialogue: line.cue_id, sound: sound.cue_id }))));
    const research = JSON.parse(fs.readFileSync(new URL('../../../public/research/tears-of-steel-captions.json', import.meta.url), 'utf8'));
    assert.equal(mixed.length, 0); assert.equal(research.cues.length, 0);
    throw new Error(`BLOCKED: no real split-cue fixture is available: selected production films have ${mixed.length} overlapping sound/dialogue intervals; Tears of Steel research track has ${research.dialogue.length} dialogue cues and ${research.cues.length} sound cues.`);
  });
  await page.screenshot({ path: output + '/position-candidate-desktop.png' });
  await desktop.context.close();

  const touch = await start(browser, { touch: true, width: 390, height: 844 });
  await check('separate touch-emulated context: drag/reset/mobile bounds', async () => {
    const { page, context, overlay, video } = touch; const a = await overlay.boundingBox(); const x = a.x + a.width / 2, y = a.y + a.height / 2;
    const cdp = await context.newCDPSession(page); await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
    for (const dy of [15, 38, 62]) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y: y - dy }] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); const b = await overlay.boundingBox();
    assert.ok(a.y - b.y > 12, JSON.stringify({ a, b })); const p = await page.locator('.viewer-picture').boundingBox(); assert.ok(b.x >= p.x - 2 && b.x + b.width <= p.x + p.width + 2);
    await overlay.locator('.caption-reset').click(); assert.ok(Math.abs(await video.evaluate(v => v.currentTime) - 88.5) < .2); await page.screenshot({ path: output + '/position-candidate-touch.png' }); return { before: a, after: b, viewport: { width: 390, height: 844 }, physicalDevice: false };
  });
  await touch.context.close();
  report.summary = Object.fromEntries(Object.entries(report.checks).map(([name, value]) => [name, value.result]));
  fs.writeFileSync(output + '/position-candidate-results.json', JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify(report, null, 2));
  if (Object.values(report.checks).some(value => value.result === 'fail')) process.exitCode = 1;
 } finally { await browser.close(); }
}
run().catch(error => { console.error(error); process.exitCode = 1; });
