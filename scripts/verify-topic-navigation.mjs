import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

const paths = ['/forecast/', '/winter-outlook/', '/impacts/california-snow-vs-rain/', '/impacts/pacific-northwest-winter/'];
export async function verifyTopicNavigation(browser, base, output) {
  // Native anchors must remain usable with scripting disabled as well.
  for (const width of [1440, 390, 320]) {
    const context = await browser.newContext({ viewport: { width, height: 1000 }, javaScriptEnabled: false, reducedMotion: 'reduce' });
    try {
      const page = await context.newPage();
      for (const path of paths) {
        await page.goto(base + path, { waitUntil: 'networkidle' });
        const links = page.locator('.topic-nav a');
        assert.ok(await links.count() >= 5);
        for (const link of await links.all()) {
          const href = await link.getAttribute('href');
          assert.equal(await page.locator(href).count(), 1, `${path}: unique target ${href}`);
          await link.focus();
          assert.equal(await link.evaluate(el => el === document.activeElement), true);
          await page.keyboard.press('Enter');
          const target = page.locator(href);
          const bounds = await target.boundingBox();
          assert.ok(bounds.y >= 90 && bounds.y < 1000, `${width} ${path} ${href}: clear of sticky header`);
          assert.ok((await link.boundingBox()).height >= 44, 'Minimum touch height');
        }
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${path}: no page overflow`);
      }
      await page.goto(base + '/forecast/#forecast-reliability-heading', { waitUntil: 'networkidle' });
      assert.match(await page.locator('[aria-labelledby="forecast-reliability-heading"]').innerText(), /Hypothetical example, not a CPC forecast or performance result/);
      await page.screenshot({ path: fileURLToPath(new URL(`reliability-${width}.png`, output)) });
      await page.goto(base + '/impacts/', { waitUntil: 'networkidle' });
      const destinations = await page.locator('.question-paths li a').evaluateAll(links => links.map(a => a.getAttribute('href')));
      assert.equal(destinations.length, 4);
      await page.locator('#question-paths-heading').evaluate(el => el.scrollIntoView());
      await page.screenshot({ path: fileURLToPath(new URL(`question-paths-${width}.png`, output)) });
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      for (const destination of destinations) {
        await page.goto(base + destination, { waitUntil: 'networkidle' });
        const hash = new URL(base + destination).hash;
        if (hash) assert.equal(await page.locator(hash).count(), 1);
      }
      console.log(`PASS topic navigation ${width}x1000: no-JS keyboard anchors, header clearance, touch size, regional destinations and no overflow`);
    } finally { await context.close(); }
  }
}
