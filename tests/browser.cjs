// Use an isolated browser context so tests never edit the user's quotes.
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const path = require('node:path');
const overview = require('../dist/model-overview.json');
const base = process.env.BASE_URL || 'http://127.0.0.1:8765/';
const offline = pathToFileURL(path.resolve(__dirname, '..') + path.sep).href;
const count = products => products.reduce((sum, product) => sum + product.models.length, 0);

async function catalog(browser, url, width) {
  const page = await browser.newPage({ locale: 'zh-CN', viewport: { width, height: 850 } });
  const errors = [];
  const requests = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('request', r => { if (r.url().endsWith('.json')) requests.push(r.url()); });
  page.setDefaultTimeout(8000);
  const rows = page.locator('.overview-table tbody tr');
  await page.goto(url + 'model-overview.html');
  await rows.first().waitFor();
  assert.deepEqual(requests, url === offline ? [] : [url + 'dist/model-overview.json']);
  assert.equal(await rows.count(), count(overview.products));
  await page.locator('.overview-switch').click();
  assert.equal(await rows.count(), count(overview.products.filter(p => p.status !== 'discontinued')));
  for (const [file, selector] of [
    ['index.html', '.product-card'], ['product.html?slug=gecko-1', '.model-tab'],
    ['faqs.html', '.faq-item'], ['model-rules.html', '.rules-table'],
  ]) {
    await page.goto(url + file);
    await page.locator(selector).first().waitFor();
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, file);
    assert.deepEqual(await page.locator('.lang-switch button').allTextContents(), ['中', 'EN']);
    await page.locator('.lang-switch button').last().click();
    assert.equal(await page.locator('html').getAttribute('lang'), 'en');
    await page.locator('.lang-switch button').first().click();
    if (file.startsWith('product')) {
      const tab = page.locator('.model-tab').last();
      await tab.click();
      assert.equal(await tab.getAttribute('aria-selected'), 'true');
    }
    if (file === 'faqs.html') {
      assert.equal(await page.locator('.faq-item:not([open])').count(), 0);
      await page.click('#faq-toggle-all');
      assert.equal(await page.locator('.faq-item[open]').count(), 0);
    }
  }
  assert.deepEqual(errors, []);
  await page.close();
}

(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    await catalog(browser, base, 1280);
    await catalog(browser, offline, 390);
    console.log('Browser checks passed');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
