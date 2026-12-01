import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const cases = JSON.parse(await readFile(new URL('../src/content/reading-cases.json',import.meta.url),'utf8'));
export async function verifyReadingCases(browser, base, output) {
  assert.equal(cases.length,20);
  assert.equal(new Set(cases.map(item=>item.path)).size,20);
  for (const width of [1440,390,320]) {
    const context = await browser.newContext({viewport:{width,height:1000},javaScriptEnabled:false,reducedMotion:'reduce'});
    try {
      const page = await context.newPage();
      for (const item of cases) {
        await page.goto('about:blank');
        const response = await page.goto(base+item.path+'#reading-case-heading',{waitUntil:'networkidle'});
        assert.equal(response.status(),200,item.path);
        const section = page.locator('.reading-case');
        assert.equal(await section.count(),1);
        assert.equal(await page.locator('#reading-case-heading').innerText(),item.title);
        const bounds = await page.locator('#reading-case-heading').boundingBox();
        assert.ok(bounds.y>=90 && bounds.y<1000,`${item.path}: heading visible below header`);
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`${item.path}: no page overflow`);
        assert.ok(await section.locator('p').first().evaluate(el=>parseFloat(getComputedStyle(el).fontSize)>=16));
        const link = section.locator('.case-next');
        assert.ok((await link.boundingBox()).height>=44);
        await link.focus();
        assert.equal(await link.evaluate(el=>el===document.activeElement),true);
        if (['/forecast/','/learn/how-enso-is-observed/','/impacts/'].includes(item.path)) {
          await page.locator('#reading-case-heading').evaluate(el=>el.scrollIntoView());
          await page.screenshot({path:fileURLToPath(new URL(`case-${item.path.split('/').filter(Boolean).join('-')}-${width}.png`,output))});
        }
        await Promise.all([page.waitForURL(url=>url.pathname===new URL(item.next.href,base).pathname && url.hash===new URL(item.next.href,base).hash), page.keyboard.press('Enter')]);
        await page.waitForLoadState('networkidle');
        assert.equal(new URL(page.url()).pathname,new URL(item.next.href,base).pathname);
        const hash = new URL(item.next.href,base).hash;
        if(hash) assert.equal(await page.locator(hash).count(),1,`${item.path}: destination anchor exists`);
        assert.equal(await page.locator('h1').count(),1);
      }
      console.log(`PASS 20 reading cases ${width}x1000: SSR/no-JS, readable text, keyboard destinations, anchors, touch size, header clearance and no overflow`);
    } finally { await context.close(); }
  }
}
