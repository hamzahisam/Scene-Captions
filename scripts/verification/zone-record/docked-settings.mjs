// Docked caption settings (desktop): visible by default, Hide/Show control OUTSIDE the panel, collapse/expand remembered,
// keyboard C, grouped research tools, 7 speeds; below 1100px the mobile layout is unchanged (settings bar, no docked panel).
import assert from 'node:assert/strict';
const {chromium}=await import(process.env.PLAYWRIGHT_PATH||'/Users/zuhairmerchant/TexPilot/yarn-erp/node_modules/playwright/index.mjs');
const base=process.argv[2]||'http://127.0.0.1:3000';
const browser=await chromium.launch({channel:'chrome',headless:true});
const context=await browser.newContext({viewport:{width:1440,height:900}}),page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.goto(base+'/');await page.evaluate(()=>localStorage.removeItem('scenecaptions.settingsDock'));await page.reload();
await page.getByRole('region',{name:'Video player',exact:true}).waitFor();
const panel=page.getByRole('region',{name:'Caption settings',exact:true});await panel.waitFor();
assert.equal(await page.getByRole('button',{name:'Caption settings',exact:true}).isVisible(),false,'CC button is redundant while docked');

// The Hide control is outside the panel and never overlaps its heading.
const hide=page.getByRole('button',{name:'Hide caption settings',exact:true});await hide.waitFor();
assert.equal(await hide.getAttribute('aria-expanded'),'true');
assert.equal(await hide.evaluate(el=>!el.closest('#caption-settings')),true,'Hide control must be outside the panel');
const geo=await page.evaluate(()=>{const b=document.querySelector('.dock-toggle').getBoundingClientRect(),p=document.querySelector('#caption-settings').getBoundingClientRect(),h=document.querySelector('#caption-settings h2').getBoundingClientRect();return {btnBottom:b.bottom,panelTop:p.top,overlapsHeading:!(b.right<h.left||b.left>h.right||b.bottom<h.top||b.top>h.bottom),btnRight:Math.round(b.right),panelRight:Math.round(p.right)}});
assert.equal(geo.overlapsHeading,false,'Hide control overlaps the panel heading');
assert.ok(geo.btnBottom<=geo.panelTop+1,`Hide control should sit above the panel (${JSON.stringify(geo)})`);
assert.ok(Math.abs(geo.btnRight-geo.panelRight)<=2,`Hide control aligns with the panel edge (${JSON.stringify(geo)})`);

// Spacing: groups are separated by dividers and breathing room.
const sp=await page.evaluate(()=>{const p=document.querySelector('#caption-settings'),cs=getComputedStyle(p);return {pad:parseFloat(cs.paddingLeft),w:p.getBoundingClientRect().width}});
assert.ok(sp.pad>=28&&sp.w>=420,`panel is prominent and padded (${JSON.stringify(sp)})`);

// Collapse, remember, expand.
await hide.click();await panel.waitFor({state:'hidden'});
const show=page.getByRole('button',{name:'Open caption settings',exact:true});assert.equal(await show.getAttribute('aria-expanded'),'false');
const geo2=await show.evaluate(el=>{const r=el.getBoundingClientRect();return {top:Math.round(r.top),right:Math.round(r.right)}});
assert.equal(geo2.right,geo.btnRight,'the control keeps one position in both states');
await page.reload();await page.getByRole('button',{name:'Open caption settings',exact:true}).waitFor();
assert.equal(await panel.isVisible(),false,'collapsed state is remembered');

// Keyboard C expands and moves focus into the panel.
await page.getByRole('region',{name:'Video player',exact:true}).focus();await page.keyboard.press('c');await panel.waitFor();await page.waitForTimeout(250);
assert.equal(await page.evaluate(()=>!!document.activeElement?.closest('#caption-settings')),true);
await page.getByRole('button',{name:'Hide caption settings',exact:true}).click();await page.getByRole('button',{name:'Open caption settings',exact:true}).click();await panel.waitFor();

// Playback speeds.
const speeds=await page.locator('#speed option').allInnerTexts();assert.equal(speeds.length,7);assert.ok(speeds[0].startsWith('0.5')&&speeds.at(-1).startsWith('2'));
// Research tools are grouped.
await page.locator('.research-tools>summary').click();
for(const h of ['Recording','Caption condition','Sound timeline','Saved rehearsals'])assert.equal(await page.getByRole('heading',{name:h,exact:true,level:3}).count(),1,h);

// Phones/tablets: no docked panel, no toggle; the settings bar is the entry (mobile layout unchanged).
await page.setViewportSize({width:390,height:844});
assert.equal(await panel.isVisible(),false);assert.equal(await page.locator('.dock-toggle').count(),0,'no dock toggle on phones');
await page.locator('.settings-bar').waitFor();
assert.deepEqual(errors,[]);
console.log('docked settings: Hide control outside the panel and aligned, spacious panel, collapse/expand remembered, keyboard C, 7 speeds, grouped research tools, mobile unchanged passed.');
await browser.close();
