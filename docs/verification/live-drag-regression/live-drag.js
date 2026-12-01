import { chromium } from '/Users/hamza/runtimes/playwright/node_modules/playwright/index.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const app = process.env.SCENE_CAPTIONS_URL || 'http://127.0.0.1:3002';
const media = process.env.SCENE_CAPTIONS_MEDIA_URL || app;
const output = process.env.SCENE_CAPTIONS_OUTPUT || '/Users/hamza/runtimes/skill-setup/scenecaptions-viewer-browser/live-drag-baseline';
const executablePath = '/Users/hamza/Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell';
const mediaBytes = fs.readFileSync('/Users/hamza/Scene-Captions/public/media/hair-love.mp4');
const runLanguage = process.env.SCENE_CAPTIONS_LANGUAGE || 'en';
const savedPosition = process.env.SCENE_CAPTIONS_SAVED_POSITION === '1';
const touchEmulation = process.env.SCENE_CAPTIONS_TOUCH === '1';
const savedX = Number(process.env.SCENE_CAPTIONS_POSITION_X || '0.42');
const savedY = Number(process.env.SCENE_CAPTIONS_POSITION_Y || '0.53');
const profileFile = process.env.SCENE_CAPTIONS_PROFILE_FILE;
const savedProfileSeed = profileFile ? JSON.parse(fs.readFileSync(profileFile, 'utf8')).savedProfile : null;
fs.mkdirSync(output, { recursive: true });
const report = { app, media, browser: 'Playwright Chromium headless shell (existing binary)', physicalDevice: false, language: runLanguage, savedPosition, touchEmulation, scenarios: [] };

async function createScenario(browser) {
  const language = runLanguage;
  const context = await browser.newContext({ viewport: touchEmulation ? { width: 390, height: 844 } : { width: 1280, height: 800 }, hasTouch: touchEmulation, isMobile: touchEmulation });
  const page = await context.newPage();
  page.setDefaultTimeout(15000);
  await page.route(/public\.blob\.vercel-storage\.com\/films\/hair-love\.mp4/, route => {
    const range = route.request().headers().range?.match(/^bytes=(\d+)-(\d+)?$/);
    if (!range) return route.fulfill({ status: 200, headers: { 'content-type': 'video/mp4', 'accept-ranges': 'bytes', 'content-length': String(mediaBytes.length) }, body: mediaBytes });
    const start = Number(range[1]), end = Math.min(Number(range[2] || mediaBytes.length - 1), mediaBytes.length - 1);
    return route.fulfill({ status: 206, headers: { 'content-type': 'video/mp4', 'accept-ranges': 'bytes', 'content-length': String(end - start + 1), 'content-range': `bytes ${start}-${end}/${mediaBytes.length}` }, body: mediaBytes.subarray(start, end + 1) });
  });
  await page.goto(app, { waitUntil: 'domcontentloaded' });
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: 'domcontentloaded' });
  const selectFilm = async () => {
    await page.locator('.film-card').filter({ has: page.locator('input[value="hair-love"]') }).click();
    await page.waitForFunction(() => document.querySelector('video')?.readyState >= 2);
  };
  await selectFilm();
  const profile = await page.evaluate(() => JSON.parse(localStorage.getItem('scenecaptions.profile.v1') || '{}'));
  const topDialogue = process.env.SCENE_CAPTIONS_DIALOGUE_TOP === '1';
  await page.evaluate(({ value, seed, language, savedPosition, topDialogue, x, y }) => localStorage.setItem('scenecaptions.profile.v1', JSON.stringify({ ...(seed || value), captionLanguage: language, ...(topDialogue ? { position: 'bottom', dialoguePosition: 'top' } : {}), ...(savedPosition ? topDialogue ? { dialoguePositionX: x, dialoguePositionY: y } : { positionX: x, positionY: y } : {}) })), { value: profile, seed: savedProfileSeed, language, savedPosition, topDialogue, x: savedX, y: savedY });
  await page.reload({ waitUntil: 'domcontentloaded' });
  await selectFilm();
  const video = page.locator('video');
  await video.evaluate(el => { el.playbackRate = 1; });
  await page.evaluate(() => {
    const root = document.querySelector('.viewer-picture');
    const video = root?.querySelector('video');
    const diag = window.__liveDragDiag = { events: [], samples: [], nextId: 1, ids: new WeakMap(), started: performance.now() };
    const idFor = el => { if (!el) return null; if (!diag.ids.has(el)) diag.ids.set(el, diag.nextId++); return diag.ids.get(el); };
    const recordEvent = event => {
      const target = event.target?.closest?.('.caption-overlay');
      const current = document.querySelector('.caption-overlay');
      diag.events.push({ type: event.type, t: video?.currentTime, pointerId: event.pointerId, targetId: idFor(target), currentId: idFor(current), capture: current?.hasPointerCapture?.(event.pointerId) || false, x: event.clientX, y: event.clientY });
    };
    for (const type of ['pointerdown', 'pointermove', 'pointerup', 'pointercancel', 'gotpointercapture', 'lostpointercapture']) document.addEventListener(type, recordEvent, true);
    const observer = new MutationObserver(records => {
      for (const event of records) {
        if (event.type === 'childList' && [...event.addedNodes, ...event.removedNodes].some(node => node.nodeType === 1 && (node.matches?.('.caption-overlay') || node.querySelector?.('.caption-overlay')))) {
          diag.events.push({ type: 'overlay-tree-change', t: video?.currentTime, currentId: idFor(document.querySelector('.caption-overlay')), present: Boolean(document.querySelector('.caption-overlay')) });
        }
      }
    });
    observer.observe(root, { childList: true, subtree: true });
    const sample = () => {
      const el = document.querySelector('.caption-overlay');
      const box = el?.getBoundingClientRect();
      diag.samples.push({ t: video?.currentTime, now: performance.now() - diag.started, paused: video?.paused, rate: video?.playbackRate,
        id: idFor(el), text: el?.innerText?.replace(/\s+/g, ' ').slice(0, 100), x: box?.x, y: box?.y, w: box?.width, h: box?.height,
        left: el?.style.left, top: el?.style.top, capture: el ? [...diag.events].reverse().find(e => e.pointerId !== undefined && e.type === 'pointerdown')?.pointerId && el.hasPointerCapture([...diag.events].reverse().find(e => e.pointerId !== undefined && e.type === 'pointerdown').pointerId) : false });
      if (!video?.ended) requestAnimationFrame(sample);
    };
    requestAnimationFrame(sample);
  });
  const result = { language, startPosition: savedPosition ? `saved (${savedX}, ${savedY})` : 'default', startTime: 0, drags: [], endTime: null, initialOverlay: null, releasePosition: null, resetChecked: false, keyboardChecked: false };
  const play = page.getByRole('button', { name: /play/i }).first();
  await play.click();
  await page.waitForFunction(() => !document.querySelector('video').paused && document.querySelector('video').currentTime >= 88.2, null, { timeout: 120000 });
  const overlay = topDialogue ? page.locator('.caption-overlay').filter({ has: page.locator('.dialogue-lines') }).first() : page.locator('.caption-overlay').first();
  await overlay.waitFor();
  await page.waitForTimeout(250);
  const initialBox = await overlay.boundingBox();
  const pictureBox = await page.locator('.viewer-picture').boundingBox();
  const loadedProfile = await page.evaluate(() => JSON.parse(localStorage.getItem('scenecaptions.profile.v1') || '{}'));
  const componentProps = await overlay.evaluate(el => {
    const key = Object.keys(el).find(name => name.startsWith('__reactFiber$'));
    let fiber = key ? el[key] : null;
    while (fiber && fiber.type?.name !== 'CaptionOverlay') fiber = fiber.return;
    return fiber ? { positionX: fiber.memoizedProps.profile.positionX, positionY: fiber.memoizedProps.profile.positionY, profilePosition: fiber.memoizedProps.profile.position, language: fiber.memoizedProps.language } : null;
  });
  result.initialOverlay = { overlay: initialBox, picture: pictureBox, inline: await overlay.evaluate(el => ({ left: el.style.left, top: el.style.top })), profilePosition: { x: loadedProfile.positionX, y: loadedProfile.positionY }, componentProps, normalizedCenter: { x: (initialBox.x + initialBox.width / 2 - pictureBox.x) / pictureBox.width, y: (initialBox.y + initialBox.height / 2 - pictureBox.y) / pictureBox.height } };
  console.log(`${language} initial overlay: ${JSON.stringify(result.initialOverlay)}`);
  if (savedPosition) {
    assert.ok(Math.abs(result.initialOverlay.normalizedCenter.x - savedX) < 0.04, 'saved horizontal position must apply when the first cue appears');
    assert.ok(Math.abs(result.initialOverlay.normalizedCenter.y - savedY) < 0.04, 'saved vertical position must apply when the first cue appears');
    result.savedPositionRestored = true;
  }
  await video.evaluate(el => { window.__keyTiming = { time: el.currentTime, wall: performance.now(), seeks: 0 }; el.addEventListener('seeking', () => window.__keyTiming.seeks++); el.addEventListener('seeked', () => window.__keyTiming.seeks++); });
  await overlay.focus();
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(250);
  result.keyboardTiming = await video.evaluate(el => { const k = window.__keyTiming; return { seeks: k.seeks, elapsed: performance.now() - k.wall, mediaDelta: el.currentTime - k.time, paused: el.paused, ended: el.ended }; });
  result.keyboardChecked = result.keyboardTiming.seeks === 0 && !result.keyboardTiming.paused && !result.keyboardTiming.ended;
  console.log(`${language} keyboard timing: ${JSON.stringify(result.keyboardTiming)}`);
  assert.equal(result.keyboardChecked, true, 'keyboard position movement during active playback must not seek or pause video');

  async function dragWhilePlaying(startTime, untilTime, drift) {
    await page.waitForFunction(target => document.querySelector('video').currentTime >= target, startTime);
    const box = await overlay.boundingBox();
    if (!box) throw new Error(`overlay unavailable before drag near ${untilTime}`);
    let x = box.x + box.width * 0.52, y = box.y + box.height * 0.52;
    const cdp = touchEmulation ? await context.newCDPSession(page) : null;
    if (cdp) await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y, id: 1 }] });
    else { await page.mouse.move(x, y); await page.mouse.down(); }
    await page.waitForTimeout(100);
    const pointerStart = { x, y };
    const started = await video.evaluate(el => el.currentTime);
    const startWall = Date.now();
    while ((await video.evaluate(el => el.currentTime)) < untilTime && Date.now() - startWall < 14000) {
      x += drift;
      y += drift / 2;
      if (cdp) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y, id: 1 }] });
      else await page.mouse.move(x, y, { steps: 2 });
      await page.waitForTimeout(110);
    }
    const beforeRelease = await video.evaluate(el => ({ time: el.currentTime, paused: el.paused, rate: el.playbackRate }));
    if (cdp) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await cdp.detach(); }
    else await page.mouse.up();
    await page.waitForTimeout(150);
    const afterBox = await overlay.boundingBox();
    const record = { startedAt: started, endedAt: beforeRelease.time, beforeRelease, pointerStart, pointerEnd: { x, y }, before: box, after: afterBox };
    result.drags.push(record);
    assert.equal(beforeRelease.paused, false, 'video must continue playing during drag');
    assert.equal(beforeRelease.rate, 1, 'playback must remain at 1x');
    return record;
  }

  await dragWhilePlaying(88.2, 95.35, touchEmulation ? 2 : 6);
  await page.waitForFunction(() => document.querySelector('video').currentTime >= 95.35, null, { timeout: 5000 });
  await dragWhilePlaying(95.35, 99.4, touchEmulation ? -2 : -5);
  const evidence = await page.evaluate(() => {
    const d = window.__liveDragDiag;
    const active = d.samples.filter(s => s.t >= 88.2 && s.t <= 99.5);
    const events = d.events.filter(e => e.t >= 88.2 && e.t <= 99.5);
    const jumps = [];
    for (let i = 1; i < active.length; i++) {
      const a = active[i - 1], b = active[i];
      if (a.id === b.id && a.x != null && b.x != null && Math.abs(b.x - a.x) > 18 && (b.now - a.now) < 100) jumps.push({ from: a, to: b, dx: b.x - a.x, dy: b.y - a.y });
    }
    return { samples: active, events, jumps, presentIds: [...new Set(active.map(s => s.id).filter(Boolean))], overlayDrops: events.filter(e => e.type === 'overlay-tree-change' && !e.present).length };
  });
  result.evidence = evidence;
  result.evidence.dragCapture = evidence.events.some(event => event.type === 'gotpointercapture') && evidence.events.some(event => event.type === 'pointermove' && event.capture) && evidence.events.some(event => event.type === 'pointerup');
  const downIds = evidence.events.filter(event => event.type === 'pointerdown').map(event => event.targetId).filter(Boolean);
  result.evidence.overlayStable = downIds.length >= result.drags.length && evidence.events.filter(event => event.type === 'pointermove' && event.capture).every(event => downIds.includes(event.targetId)) && evidence.events.filter(event => event.type === 'pointerdown').every(down => { const up = evidence.events.find(event => event.type === 'pointerup' && event.pointerId === down.pointerId && event.t >= down.t); return up && !evidence.events.some(event => event.type === 'lostpointercapture' && event.pointerId === down.pointerId && event.t >= down.t && event.t < up.t); });
  result.evidence.positionMoved = result.drags.every(drag => drag.after && (Math.abs(drag.after.x - drag.before.x) > 1 || Math.abs(drag.after.y - drag.before.y) > 1));
  assert.equal(result.evidence.dragCapture, true, 'pointer capture must persist through active dragging and release');
  assert.equal(result.evidence.overlayStable, true, `the same overlay node must survive cue changes and gaps: ${JSON.stringify(evidence.events.filter(event => ['pointerdown','pointerup','pointercancel','lostpointercapture','gotpointercapture'].includes(event.type)))}`);
  assert.equal(result.evidence.positionMoved, true, 'each drag must result in a final position change');
  result.endTime = await video.evaluate(el => el.currentTime);
  result.releasePosition = await overlay.boundingBox();
  result.savedProfile = await page.evaluate(() => JSON.parse(localStorage.getItem('scenecaptions.profile.v1') || '{}'));
  const releaseX = result.savedProfile[topDialogue ? 'dialoguePositionX' : 'positionX'];
  const releaseY = result.savedProfile[topDialogue ? 'dialoguePositionY' : 'positionY'];
  result.positionMatchesSaved = Boolean(result.releasePosition && Math.abs((result.releasePosition.x + result.releasePosition.width / 2 - pictureBox.x) / pictureBox.width - releaseX) < 0.04 && Math.abs((result.releasePosition.y + result.releasePosition.height / 2 - pictureBox.y) / pictureBox.height - releaseY) < 0.04);
  assert.equal(result.positionMatchesSaved, true, 'released overlay position must match saved relative position');
  await overlay.locator('.caption-reset').click();
  result.resetChecked = true;
  const resetPosition = await page.evaluate(() => JSON.parse(localStorage.getItem('scenecaptions.profile.v1') || '{}'));
  result.resetChecked = result.resetChecked && (topDialogue ? resetPosition.dialoguePositionX === 0.5 && resetPosition.dialoguePositionY === 0.1 : resetPosition.positionX === 0.5 && resetPosition.positionY === 0.9);
  assert.equal(result.resetChecked, true, 'reset must save the preset default position');
  await context.close();
  return result;
}

async function main() {
  const browser = await chromium.launch({ headless: true, executablePath });
  try {
    const result = await createScenario(browser);
    report.scenarios.push(result);
    fs.writeFileSync(`${output}/${runLanguage}-${savedPosition ? 'saved' : 'default'}${touchEmulation ? '-touch' : ''}.json`, JSON.stringify(result, null, 2));
    console.log(`${runLanguage}/${savedPosition ? 'saved' : 'default'}${touchEmulation ? '/touch-emulation' : ''}: start ${result.drags[0]?.startedAt}; finish ${result.endTime}; overlay IDs ${result.evidence.presentIds.join(',')}; overlay drops ${result.evidence.overlayDrops}; jumps ${result.evidence.jumps.length}`);
  } finally { await browser.close(); }
  fs.writeFileSync(`${output}/summary.json`, JSON.stringify(report, null, 2));
}

main().catch(error => { console.error(error); process.exitCode = 1; });
