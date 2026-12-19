import { verifyReadingCases } from './verify-reading-cases.mjs';
import { verifyTopicNavigation } from './verify-topic-navigation.mjs';
import { verifyPageImages } from './image-browser-checks.mjs';
import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import { spawn, execFile } from 'node:child_process';
import { createServer } from 'node:net';
import { fileURLToPath } from 'node:url';
import { verifyReadingUpdates } from './verify-reading-updates.mjs';
import { verifyDecemberUpdate } from './verify-december-update.mjs';
import { verifySharedUI } from './verify-shared-ui.mjs';

let base = process.env.ENSOLENS_TEST_URL;
let server;
if (!base) {
  const socket = createServer();
  await new Promise((resolve, reject) => { socket.on('error', reject); socket.listen(0, '127.0.0.1', resolve); });
  const port = socket.address().port;
  await new Promise(resolve => socket.close(resolve));
  base = 'http://127.0.0.1:' + port;
  server = spawn(process.execPath, ['node_modules/wrangler/bin/wrangler.js', 'dev', '--config', 'dist/server/wrangler.json', '--ip', '127.0.0.1', '--local-upstream', 'localhost', '--port', String(port), '--test-scheduled'], { env: { ...process.env, WRANGLER_LOG_PATH: '.wrangler/logs' }, stdio: ['ignore', 'pipe', 'pipe'] });
}
const output = new URL('../.playwright/', import.meta.url);
await mkdir(output, { recursive: true });
let browser;
try {
  // Allow bounded cold startup on a busy local machine; health and refresh assertions remain mandatory.
  const deadline = Date.now() + 120000;
  while (true) {
    try { const response = await fetch(base + '/api/status', { signal: AbortSignal.timeout(1500) }); if (response.status === 200 || response.status === 503) break; } catch {}
    if (Date.now() > deadline) throw new Error('Worker preview did not become ready');
    await new Promise(resolve => setTimeout(resolve, 250));
  }
  if (server) {
    const beforeRefresh = Date.now();
    const response = await fetch(base + '/cdn-cgi/local/scheduled?cron=15%20*%2F6%20*%20*%20*', { signal: AbortSignal.timeout(50000) });
    assert.equal(response.status, 200, 'Scheduled NOAA refresh failed: ' + await response.text());
    const health = await (await fetch(base + '/api/status/')).json();
    assert.equal(health.status, 'ok', JSON.stringify(health));
    assert.ok(Date.parse(health.feeds.weekly.checkedAt) >= beforeRefresh, 'Scheduled refresh must write a new KV snapshot');
    console.log('PASS real Worker scheduled refresh: NOAA validation, KV persistence and healthy status');
  }
  browser = await chromium.launch({ channel: 'chrome', headless: true });
  await verifyPageImages(browser,base,{screenshots:true});
  const rssResponse = await fetch(base + '/rss.xml');
  assert.equal(rssResponse.status, 200);
  assert.equal(rssResponse.headers.get('content-type'), 'application/xml; charset=utf-8');
  assert.equal(rssResponse.headers.get('cache-control'), 'public, max-age=3600');
  const rssPage = await browser.newPage();
  const rssCheck = await rssPage.evaluate(xml => {
    const doc = new DOMParser().parseFromString(xml, 'application/xml');
    return { errors: doc.querySelectorAll('parsererror').length, items: doc.querySelectorAll('item').length, buildDates: doc.querySelectorAll('lastBuildDate').length };
  }, await rssResponse.text());
  assert.deepEqual(rssCheck, { errors: 0, items: 5, buildDates: 0 });
  await rssPage.close();
  console.log('PASS RSS: real XML parsing, response headers and item count');
  await verifySharedUI(browser, base, output);
  await verifyReadingUpdates(browser, base, output);
  await verifyTopicNavigation(browser, base, output);
  await verifyDecemberUpdate(browser, base, output);
  await verifyReadingCases(browser, base, output);
  for (const width of [1440, 390]) {
    const context = await browser.newContext({ viewport: { width, height: 1000 }, deviceScaleFactor: 1, acceptDownloads: true, reducedMotion: 'reduce' });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(base + '/', { waitUntil: 'networkidle' });
    assert.doesNotMatch(await page.content(), /hurricanetracker\.cc|hurricanehub|Hurricane Tracker|same independent builder|same publisher as/i);
    assert.equal(await page.locator('.sister-project-banner').count(), 0);
    assert.equal(await page.locator('nav a[href="/hurricane-connection/"]').count(), 0);
    assert.equal(await page.locator('.scenario-card a[href="/impacts/california-snow-vs-rain/"]').count(), 1);
    const scale = page.locator('.status-scale-wrap');
    const label = await scale.getAttribute('aria-label');
    const scaleValues = label.match(/anomaly: ([+-]?[\d.]+)°C; scale from -([\d.]+)°C to \+([\d.]+)°C/);
    assert.ok(scaleValues, 'Anomaly scale must identify the weekly value and range');
    const [, value, minimum, maximum] = scaleValues.map(Number);
    assert.equal(minimum, maximum);
    assert.ok(maximum >= Math.abs(value) + 0.5);
    const pinPosition = await page.locator('.status-scale-pin').evaluate(element => parseFloat(element.style.left));
    assert.ok(Math.abs(pinPosition - (value + maximum) / (2 * maximum) * 100) < 1e-8);
    const scaleBounds = await scale.boundingBox();
    assert.ok(scaleBounds && scaleBounds.x >= 0 && scaleBounds.x + scaleBounds.width <= width + 1);
    const contrasts = await page.locator('.stat-label, .snapshot-stamp span, .status-scale-labels, .status-scale-caption, .footer-note').evaluateAll(elements => {
      const rgba = color => color.match(/[\d.]+/g).map(Number);
      const over = (top, bottom) => top.slice(0, 3).map((channel, i) => channel * (top[3] ?? 1) + bottom[i] * (1 - (top[3] ?? 1)));
      const luminance = rgb => rgb.reduce((sum, channel, i) => {
        const c = channel / 255;
        return sum + [0.2126, 0.7152, 0.0722][i] * (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
      }, 0);
      return elements.filter(element => element.getClientRects().length).map(element => {
        const ancestors = [];
        for (let parent = element; parent; parent = parent.parentElement) ancestors.push(parent);
        let background = [255, 255, 255];
        for (const parent of ancestors.reverse()) background = over(rgba(getComputedStyle(parent).backgroundColor), background);
        const foreground = over(rgba(getComputedStyle(element).color), background);
        const light = luminance(foreground), dark = luminance(background);
        return { text: element.textContent, ratio: (Math.max(light, dark) + 0.05) / (Math.min(light, dark) + 0.05) };
      });
    });
    for (const sample of contrasts) assert.ok(sample.ratio >= 4.5, `${sample.text}: contrast ${sample.ratio}`);
    await page.waitForFunction(() => [...document.querySelectorAll('canvas')].every(canvas => canvas.width > 0 && canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height).data.some((value, index) => index % 4 === 3 && value > 0)));
    assert.equal(await page.locator('#ocean-image').evaluate(image => image.complete && image.naturalWidth > 100), true);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true, 'Homepage overflow at ' + width);
    const nonExerciseText = await page.locator('main').evaluate(el => { const copy = el.cloneNode(true); copy.querySelectorAll('.reading-case').forEach(section => section.remove()); return copy.textContent; });
    assert.doesNotMatch(nonExerciseText, /illustrative|synthetic|example phase/i);
    await page.getByRole('button', { name: '6M', exact: true }).click();
    assert.equal(await page.getByRole('button', { name: '6M', exact: true }).getAttribute('aria-pressed'), 'true');
    const trendDownload = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Download official trend data as CSV' }).click();
    const trend = await trendDownload;
    assert.match(await readFile(await trend.path(), 'utf8'), /CPC seasonal RONI/);
    await page.getByRole('button', { name: 'Expand ocean map' }).click();
    assert.equal(await page.locator('#map-dialog').evaluate(dialog => dialog.open), true);
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('#map-dialog').evaluate(dialog => dialog.open), false);
    if (width === 390) {
      await page.getByRole('button', { name: 'Open navigation', exact: true }).click();
      assert.equal(await page.locator('#mobile-navigation').isVisible(), true);
      await page.getByRole('button', { name: 'Close navigation', exact: true }).click();
    }
    await page.locator('section[aria-labelledby="status-reading-heading"]').screenshot({ path: fileURLToPath(new URL('status-reading-' + width + '.png', output)) });
    await page.screenshot({ path: fileURLToPath(new URL('dashboard-' + width + '.png', output)), fullPage: true });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({ path: fileURLToPath(new URL('dashboard-' + width + '-viewport.png', output)), fullPage: false });
    await page.goto(base + '/forecast/', { waitUntil: 'networkidle' });
    assert.equal(await page.locator('head link[rel="alternate"][type="application/rss+xml"]').getAttribute('href'), '/rss.xml');
    assert.equal(await page.locator('footer a[href="/rss.xml"]').count(), 1);
    const nextRelease = page.locator('.content-notice').filter({ hasText: 'Next scheduled consensus release:' });
    assert.equal(await nextRelease.count(), 1);
    const noticeBounds = await nextRelease.boundingBox();
    assert.ok(noticeBounds && noticeBounds.x >= 0 && noticeBounds.x + noticeBounds.width <= width + 1);
    assert.ok(await page.locator('#probability-heading').evaluate(el=>el.getBoundingClientRect().top + scrollY < 1250), 'Core chart must follow compact summary');
    assert.ok(await page.locator('#probability-heading').evaluate(el=>!!(el.compareDocumentPosition(document.querySelector('#december-update-heading')) & Node.DOCUMENT_POSITION_FOLLOWING)));
    for(const a of await page.locator('.forecast-contents a').all()) assert.equal(await page.locator(await a.getAttribute('href')).count(),1);
    const forecastData = JSON.parse(await page.locator('#forecast-data').textContent());
    assert.equal(await page.getByRole('complementary', {name:'What changed in this issue?'}).count(),1);
    assert.match(await page.locator('.revision-summary').innerText(), /identical seasonal targets, across all three ENSO phases/);
    await page.locator('.revision-summary').screenshot({path:fileURLToPath(new URL('forecast-revisions-'+width+'.png',output))});
    assert.match(await page.locator('#strength-table caption').innerText(), /December 2026.*dated reference/);
    assert.equal(await page.locator('#strength-table tbody tr').count(), 3);
    assert.equal(await page.locator('#december-update-heading').count(), 1);
    assert.deepEqual(await page.locator('#strength-table tbody td').allTextContents(), ['0%', '0%', '4%', '96%', '100%', '0%', '1%', '22%', '77%', '100%', '1%', '18%', '49%', '32%', '100%']);
    await page.locator('#december-update-heading').evaluate(el => el.scrollIntoView());
    assert.ok((await page.locator('#december-update-heading').boundingBox()).y >= 90);
    await page.screenshot({ path: fileURLToPath(new URL('december-update-' + width + '.png', output)), fullPage: false });
    await page.locator('section[aria-labelledby="strength-heading"]').screenshot({ path: fileURLToPath(new URL('december-strength-' + width + '.png', output)) });
    await page.evaluate(() => window.scrollTo(0, 0));

    if (width === 390) {
      const strengthRegion = page.getByRole('region', { name: 'Dated ENSO strength probabilities', exact: true });
      assert.equal(await strengthRegion.evaluate(element => element.scrollWidth > element.clientWidth), true);
      await strengthRegion.focus();
      await page.keyboard.press('ArrowRight');
      await page.waitForFunction(() => document.querySelector('[aria-label="Dated ENSO strength probabilities"]').scrollLeft > 0);
      await page.keyboard.press('ArrowLeft');
      await page.waitForFunction(() => document.querySelector('[aria-label="Dated ENSO strength probabilities"]').scrollLeft === 0);
    }
    await page.locator('#strength-table').screenshot({ path: fileURLToPath(new URL('strength-' + width + '.png', output)) });
    const comparisonRows = page.locator('section[aria-labelledby="comparison-heading"] table tbody tr');
    assert.equal(await comparisonRows.count(), forecastData.current.rows.length);
    for (const [index, row] of forecastData.current.rows.entries()) {
      const prior = forecastData.previous?.rows.find(item => item.key === row.key);
      const cells = comparisonRows.nth(index).locator('td');
      assert.equal(await cells.nth(0).innerText(), prior ? `${prior.nino}%` : '—');
      const delta = prior ? row.nino - prior.nino : null;
      assert.equal(await cells.nth(2).innerText(), delta === null ? 'Comparison unavailable' : delta === 0 ? '±0 pp' : `${delta > 0 ? '+' : ''}${delta} pp`);
    }
    await page.getByText('Previous issue', { exact: true }).click();
    assert.equal(await page.locator('#compare-forecast').isChecked(), true);
    assert.equal(await page.locator('#forecast-comparison').isVisible(), true);
    const probabilityDownload = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Download official forecast probabilities', exact: true }).click();
    const forecast = await probabilityDownload;
    const csv = await readFile(await forecast.path(), 'utf8');
    assert.match(csv, /target_key/);
    assert.doesNotMatch(csv, /ILLUSTRATIVE/);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true, 'Forecast overflow at ' + width);
    await page.screenshot({ path: fileURLToPath(new URL('forecast-' + width + '.png', output)), fullPage: true });
    await page.locator('section[aria-labelledby="wmo-record-heading"]').screenshot({ path: fileURLToPath(new URL('wmo-update-' + width + '.png', output)) });
    const rangeVisual = page.locator('#range-visual');
    assert.equal(await rangeVisual.locator('img[width="1000"][height="500"]').count(), 1);
    assert.equal(await rangeVisual.locator('.range-values li').count(), 3);
    await rangeVisual.evaluate(element => element.scrollIntoView());
    await page.screenshot({ path: fileURLToPath(new URL('range-visual-' + width + '.png', output)) });
    const ranges = page.locator('section[aria-labelledby="roni-range-heading"]');
    assert.equal(await ranges.locator('.roni-ranges > div').count(), 3);
    assert.match(await ranges.innerText(), /DJF 2026–27 median.*50th percentile/s);
    await ranges.screenshot({ path: fileURLToPath(new URL('roni-ranges-' + width + '.png', output)) });
    await page.locator('section[aria-labelledby="reading-probabilities-heading"]').screenshot({ path: fileURLToPath(new URL('probability-reading-' + width + '.png', output)) });
    for (const path of ['/learn/', '/learn/kelvin-waves-and-enso/', '/learn/soi-vs-ocean-indices/', '/learn/nino-regions-explained/', '/learn/enso-and-climate-change/', '/learn/marine-heatwaves-vs-el-nino/', '/learn/el-nino-and-drought-recovery/', '/learn/enso-jet-stream-teleconnections/', '/learn/enso-model-plumes-and-probabilities/', '/learn/climate-normals-and-anomalies/', '/learn/how-enso-is-observed/', '/forecast/when-will-it-end/', '/forecast/enso-neutral/', '/impacts/', '/impacts/california-snow-vs-rain/', '/impacts/pacific-northwest-winter/', '/historical/', '/faq/', '/winter-outlook/', '/hurricane-connection/', '/methodology/', '/about/', '/privacy/']) {
      const response = await page.goto(base + path, { waitUntil: 'networkidle' });
      assert.equal(response.status(), 200, path);
      assert.doesNotMatch(await page.content(), /hurricanetracker\.cc|hurricanehub|Hurricane Tracker|same independent builder|same publisher as/i, path);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true, path + ' overflow at ' + width);
      if (path === '/impacts/pacific-northwest-winter/') {
        const image = page.locator('main picture img');
        await image.evaluate(el=>el.decode());
        assert.match(await image.evaluate(el=>el.currentSrc), new RegExp(width === 390 ? 'northwest-snow-usfs-700\\.webp' : 'northwest-snow-usfs-1400\\.webp'));
      }
      if (path.startsWith('/learn/')) {
        assert.equal(await page.locator('h1').count(), 1);
        if (path !== '/learn/') {
          assert.equal(await page.locator('.guide-section').count(), ({ '/learn/enso-jet-stream-teleconnections/': 5, '/learn/el-nino-and-drought-recovery/': 8, '/learn/enso-model-plumes-and-probabilities/': 7, '/learn/kelvin-waves-and-enso/': 5, '/learn/nino-regions-explained/': 5, '/learn/climate-normals-and-anomalies/': 5 }[path] ?? 4));
          assert.equal(await page.locator('.teaching-figure, .teaching-transcript').count(),1);
          if(width===390) for(const region of await page.locator('.teaching-figure .diagram-scroll, .teaching-figure .teaching-table').all()) {
            if (await region.evaluate(el=>el.scrollWidth>el.clientWidth+1)) {
              assert.ok((await region.getAttribute('class')).includes('diagram-scroll'), 'Mobile teaching tables must fit without horizontal scrolling');
              assert.equal(await page.locator('.mobile-reading').isVisible(),true);
              await region.focus();
              await page.keyboard.press('ArrowRight');
              await page.waitForFunction(el=>el.scrollLeft>0,await region.elementHandle());
              await region.evaluate(el=>{el.scrollLeft=0;});
            } else {
              for (const cell of await region.locator('td').all()) assert.equal(await cell.locator('.cell-label').isVisible(),true);
            }
          }
          if(await page.locator('.teaching-transcript').count()){
            await page.locator('.teaching-transcript summary').click();
            assert.ok(await page.locator('.teaching-transcript li').first().isVisible(),'Text equivalent opens by native disclosure');
            await page.locator('.teaching-transcript summary').click();
          }
          for(const a of await page.locator('.section-evidence a').all()) assert.equal(await page.locator(await a.getAttribute('href')).count(),1);
          await page.locator('.teaching-figure, .teaching-transcript').screenshot({path:fileURLToPath(new URL(path.slice(1).replaceAll('/','-')+'teaching-'+width+'.png',output))});
          await page.locator('.contents a').first().click();
          const bounds = await page.locator('#section-1').boundingBox();
          assert.ok(bounds && bounds.y >= 90, 'Guide anchor must clear header');
        } else assert.equal(await page.locator('.library-grid article').count(), 10);
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.screenshot({ path: fileURLToPath(new URL(path.slice(1).replaceAll('/', '-') + width + '.png', output)), fullPage: true });
      }
      const editorialSections = {
        '/forecast/when-will-it-end/': ['model-timing-heading'],
        '/learn/enso-model-plumes-and-probabilities/': ['section-2', 'section-5', 'section-6', 'section-7'],
        '/historical/': ['season-visual', 'same-season-heading', 'enso-frequency-heading', 'event-years-heading'],
        '/methodology/': ['ocean-atmosphere-heading', 'index-worked-example-heading'],
        '/winter-outlook/': ['probability-examples-heading', 'seasonal-lead-example', 'november-changes-heading', 'forecast-horizon-heading', 'winter-variability-heading', 'mjo-enso-heading'],
        '/impacts/': ['current-winter-heading'],
        '/learn/el-nino-and-drought-recovery/': ['section-4', 'section-5', 'section-7', 'section-8'],
        '/learn/kelvin-waves-and-enso/': ['section-5'],
        '/learn/nino-regions-explained/': ['section-5'],
        '/learn/climate-normals-and-anomalies/': ['section-5'],
        '/impacts/california-snow-vs-rain/': ['station-basin-heading', 'snow-water-visual', 'california-outlook-heading', 'swe-percent-heading', 'atmospheric-river-heading', 'swe-worked-example-heading'],
        '/impacts/pacific-northwest-winter/': ['early-swe-heading', 'northwest-outlook-heading', 'snow-drought-heading'],
      };
      if (path === '/impacts/california-snow-vs-rain/') {
        const waterWidths = await page.locator('#snow-water-visual .swe-water').evaluateAll(elements => elements.map(el => el.getBoundingClientRect().width));
        assert.equal(waterWidths.length, 2);
        assert.ok(Math.abs(waterWidths[0] - waterWidths[1]) < 1, 'Same SWE must have equal lengths on the shared scale');
      }
      for (const id of editorialSections[path] ?? []) {
        const heading = page.locator('#' + id);
        assert.equal(await heading.count(), 1);
        await heading.evaluate(element => element.scrollIntoView());
        const bounds = await heading.boundingBox();
        assert.ok(bounds && bounds.y >= 90, 'Editorial anchor must clear the sticky header');
        await page.screenshot({ path: fileURLToPath(new URL(id + '-' + width + '.png', output)) });
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      if (['/impacts/', '/impacts/pacific-northwest-winter/', '/forecast/enso-neutral/'].includes(path)) {
        assert.equal(await page.locator('h1').count(), 1);
        for (const img of await page.locator('main img').all()) {
          await img.evaluate(el => el.decode());
          assert.equal(await img.evaluate(el => el.complete && el.naturalWidth > 100 && Math.abs(Number(([...el.parentElement.querySelectorAll('source')].find(s=>s.media&&matchMedia(s.media).matches)||el).getAttribute('width')) / Number(([...el.parentElement.querySelectorAll('source')].find(s=>s.media&&matchMedia(s.media).matches)||el).getAttribute('height')) - el.naturalWidth / el.naturalHeight) < 0.005), true, 'Guide image must decode and reserve its actual aspect ratio');
        }
        const table = page.locator('.probability-table-wrap');
        if (await table.count()) {
          await table.focus();
          const needsScroll = await table.evaluate(el => el.scrollWidth > el.clientWidth);
          if (needsScroll) {
            await page.keyboard.press('ArrowRight');
            await page.waitForFunction(() => document.querySelector('.probability-table-wrap').scrollLeft > 0);
          }
        }
        await page.evaluate(() => window.scrollTo(0, 0));
        const name = path === '/impacts/' ? 'impacts' : path.includes('northwest') ? 'northwest' : 'neutral';
        await page.screenshot({ path: fileURLToPath(new URL(name + '-' + width + '.png', output)), fullPage: true });
      }
      if (path === '/winter-outlook/') {
        const maps = page.locator('.outlook-maps img');
        assert.equal(await maps.count(), 8);
        for (const map of await maps.all()) {
          await map.scrollIntoViewIfNeeded();
          await map.evaluate(image => image.decode());
          assert.equal(await map.evaluate(image => image.complete && image.naturalWidth === 3300 && image.naturalHeight === 2550), true);
        }
        await page.screenshot({ path: fileURLToPath(new URL('winter-' + width + '.png', output)), fullPage: true });
      }
      if (path === '/faq/') {
        await page.locator('#faq-search').fill('super');
        assert.equal(await page.locator('.faq-item:visible').count(), 1);
        assert.equal(await page.locator('#faq-empty').isVisible(), false);
        await page.locator('#super-el-nino summary').click();
        assert.equal(await page.locator('#super-el-nino .faq-answer').isVisible(), true);
        assert.equal(await page.locator('.faq-num').last().textContent(), '11');
        await page.screenshot({ path: fileURLToPath(new URL('faq-strength-' + width + '.png', output)), fullPage: true });
        await page.locator('#faq-search').fill('');
        assert.equal(await page.locator('.faq-item:visible').count(), 11);
        await page.locator('#faq-search').fill('no-matching-question-12345');
        assert.equal(await page.locator('.faq-item:visible').count(), 0);
        assert.equal(await page.locator('#faq-empty').isVisible(), true);
        await page.locator('#faq-search').fill('');
        await page.locator('#alerts-explained summary').click();
        assert.equal(await page.locator('#alerts-explained .faq-answer').isVisible(), true);
        await page.locator('#alerts-explained').screenshot({ path: fileURLToPath(new URL('faq-alerts-' + width + '.png', output)) });
        for (const id of ['enso-basics', 'el-nino-vs-la-nina', 'enso-frequency']) {
          await page.locator('#' + id + ' summary').click();
          assert.equal(await page.locator('#' + id + ' .faq-answer').isVisible(), true);
          await page.locator('#' + id).screenshot({ path: fileURLToPath(new URL('faq-' + id + '-' + width + '.png', output)) });
        }
      }
      if(path === '/about/') {
        assert.equal(await page.locator('form[action="/api/corrections/"]').count(),1);
        if(server && width === 1440) {
          await page.locator('#correction-page').fill('/about/');
          await page.locator('#correction-explanation').fill('Local release gate test of correction report persistence.');
          await page.getByRole('button',{name:'Send correction report',exact:true}).click();
          assert.match(await page.locator('main').innerText(),/Your report has been saved/);
          await page.goto(base+path,{waitUntil:'networkidle'});
        }
      }
      if (path === '/historical/') {
        const canvas = page.locator('#analog-chart');
        await page.waitForFunction(() => {
          const canvas = document.querySelector('#analog-chart');
          if (!canvas || !canvas.width || !canvas.height) return false;
          const pixels = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height).data;
          return pixels.some((value, index) => index % 4 === 3 && value > 0);
        });
        await page.waitForFunction(() => document.querySelectorAll('[data-analog-toggle]').length === 4);
        for (const toggle of await page.locator('[data-analog-toggle]').all()) {
          const beforeToggle = await canvas.evaluate(canvas => canvas.toDataURL());
          await toggle.click();
          assert.equal(await toggle.getAttribute('aria-pressed'), 'false');
          await page.waitForFunction(previous => document.querySelector('#analog-chart').toDataURL() !== previous, beforeToggle);
          await toggle.click();
          assert.equal(await toggle.getAttribute('aria-pressed'), 'true');
        }
        const analogDownload = page.waitForEvent('download');
        await page.getByRole('button', { name: 'Download official historical analog data as CSV', exact: true }).click();
        const analogCsv = await readFile(await (await analogDownload).path(), 'utf8');
        const analogData = JSON.parse(await page.locator('#analog-data').textContent());
        const expectedRows = 1 + analogData.current.length + analogData.benchmarks.reduce((count, item) => count + item.weeks.length, 0);
        assert.equal(analogCsv.split('\r\n').length, expectedRows);
        assert.match(analogCsv, /observation_date/);
        assert.ok(analogCsv.includes(analogData.current.at(-1).date));
        assert.ok(analogCsv.includes('1997-12-31'));
        assert.ok(analogCsv.includes('2020-12-30'));
        assert.equal(await page.locator('#analog-limits-heading').count(), 1);
        const benchmarkTable = page.getByRole('region', { name: 'Weekly benchmark comparison', exact: true });
        if (width === 390) {
          await benchmarkTable.focus();
          await page.keyboard.press('ArrowRight');
          await page.waitForFunction(() => document.querySelector('[aria-label="Weekly benchmark comparison"]').scrollLeft > 0);
        }
        await canvas.screenshot({ path: fileURLToPath(new URL('historical-chart-' + width + '.png', output)) });
        await benchmarkTable.evaluate(element => { element.scrollLeft = 0; });
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.screenshot({ path: fileURLToPath(new URL('historical-' + width + '.png', output)), fullPage: true });
      }
      if (path === '/forecast/when-will-it-end/' || path === '/impacts/california-snow-vs-rain/') {
        assert.equal(await page.locator('h1').count(), 1);
        const faq = await page.locator('script[type="application/ld+json"]').last().textContent();
        assert.equal(JSON.parse(faq)['@type'], 'FAQPage');
        if (path.includes('when-will')) {
          for (const id of ['monitoring-change-heading', 'spring-barrier-heading', 'double-dip-heading']) {
            const section = page.locator('section[aria-labelledby="' + id + '"]');
            assert.equal(await section.count(), 1);
            await page.locator('#' + id).evaluate(element => element.scrollIntoView());
            await page.screenshot({ path: fileURLToPath(new URL(id + '-' + width + '.png', output)) });
          }
          const evidence = page.getByRole('region', { name: 'Evidence for an ENSO transition', exact: true });
          assert.equal(await evidence.locator('tbody tr').count(), 4);
          if (width === 390) {
            await evidence.focus();
            await page.keyboard.press('ArrowRight');
            await page.waitForFunction(() => document.querySelector('[aria-label="Evidence for an ENSO transition"]').scrollLeft > 0);
          }
          await evidence.evaluate(element => { element.scrollLeft = 0; });
        }
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.screenshot({ path: fileURLToPath(new URL(path.includes('when-will') ? 'lifecycle-' + width + '.png' : 'california-' + width + '.png', output)), fullPage: true });
      }
    }
    const missing = await page.goto(base + '/missing-page-check/', { waitUntil: 'networkidle' });
    assert.equal(missing.status(), 404);
    assert.match(await page.locator('meta[name=robots]').getAttribute('content'), /noindex/);
    assert.deepEqual(errors, [], 'Browser JavaScript errors');
    console.log('PASS ' + width + 'px: pages, chart pixels, source image, range, comparison, CSV, map, navigation, overflow, 404');
    await context.close();
  }
  if(server) {
    const cli = args => new Promise((resolve,reject)=>execFile(process.execPath,['node_modules/wrangler/bin/wrangler.js',...args],{env:{...process.env,WRANGLER_LOG_PATH:'.wrangler/logs'}},(err,stdout)=>err?reject(err):resolve(stdout)));
    const common=['--binding','ENSO_CACHE','--local','--config','dist/server/wrangler.json'];
    const original=JSON.parse(await cli(['kv','key','get','snapshot:v1',...common]));
    const fixture=structuredClone(original);fixture.weekly.error='Simulated verification outage; last validated data retained';
    const fixturePath=fileURLToPath(new URL('historical-stale-fixture.json',output));
    const restorePath=fileURLToPath(new URL('historical-restore.json',output));
    await writeFile(fixturePath,JSON.stringify(fixture));await writeFile(restorePath,JSON.stringify(original));
    const page=await browser.newPage({viewport:{width:390,height:900}});
    try {
      await cli(['kv','key','put','snapshot:v1','--path',fixturePath,...common]);
      await page.goto(base+'/historical/',{waitUntil:'networkidle'});
      assert.match(await page.getByRole('status').innerText(),/weekly/);
      assert.match(await page.getByRole('status').innerText(),/last validated/);
      const payload=JSON.parse(await page.locator('#analog-data').textContent());
      assert.equal(payload.current.at(-1).date,original.weekly.data.at(-1).date);
      await page.screenshot({path:fileURLToPath(new URL('historical-stale-390.png',output)),fullPage:false});
      console.log('PASS real Worker historical failure path: visible delayed-feed notice, retained observation date');
    } finally { await cli(['kv','key','put','snapshot:v1','--path',restorePath,...common]);await page.close(); }
  }
} finally {
  await browser?.close();
  if (server) {
    server.kill('SIGTERM');
    await new Promise(resolve => server.once('exit', resolve));
  }
}
