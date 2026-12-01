import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
export async function verifyDecemberUpdate(browser, base, output) {
  const sections = {
    '/winter-outlook/': 'december-update-heading',
    '/impacts/pacific-northwest-winter/': 'northwest-december-heading',
    '/impacts/california-snow-vs-rain/': 'california-december-heading',
  };
  for (const width of [1440, 390, 320]) {
    const context = await browser.newContext({viewport:{width,height:1000},reducedMotion:'reduce'});
    try {
      const page = await context.newPage();
      for (const [path,id] of Object.entries(sections)) {
        await page.goto(base+path+'#'+id,{waitUntil:'networkidle'});
        const section = page.locator(`[aria-labelledby="${id}"]`);
        assert.match(await section.innerText(), /November 30/);
        assert.match(await section.innerText(), /1991–2020/);
        assert.match(await section.innerText(), /November 19/);
        assert.ok((await page.locator('#'+id).boundingBox()).y >= 90,'Heading clears sticky header');
        for (const image of await section.locator('img').all()) {
          await image.scrollIntoViewIfNeeded();
          await image.evaluate(img=>img.decode());
          assert.deepEqual(await image.evaluate(img=>[img.naturalWidth,img.naturalHeight]),[3300,2550]);
          const src = await image.getAttribute('src');
          const response = await context.request.get(base+src,{headers:{'User-Agent':'Googlebot-Image/1.0'}});
          assert.equal(response.status(),200);
          assert.deepEqual(await response.body(),await readFile(new URL('../public'+src,import.meta.url)),'Served map matches reviewed original');
        }
        await page.goto(base+path+'#'+id,{waitUntil:'networkidle'});
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+1));
        await page.screenshot({path:fileURLToPath(new URL(`december-${id}-${width}.png`,output))});
      }
      await page.goto(base+'/impacts/',{waitUntil:'networkidle'});
      await page.locator('main a[href="/winter-outlook/#december-update-heading"]').click();
      assert.equal(await page.locator('#december-update-heading').count(),1);
      console.log(`PASS December update ${width}x1000: dated monthly/seasonal targets, original map bytes, image loading, anchor clearance and no overflow`);
    } finally {await context.close();}
  }
}
