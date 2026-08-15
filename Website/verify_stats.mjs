import { chromium } from 'playwright';
const shotDir = '/tmp/claude-1000/-home-munni-khan-Documents-QueueUp/b1d20f9d-d86f-4d1e-b057-790047081b03/scratchpad';
const browser = await chromium.launch({ args: ['--no-sandbox'] });
const page = await (await browser.newContext({ viewport: { width: 1400, height: 900 } })).newPage();
const errors = [];
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });

await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
await page.waitForTimeout(1200);
const values = await page.locator('.stats__value').allTextContents();
const labels = await page.locator('.stats__label').allTextContents();
console.log('values:', values);
console.log('labels:', labels);
console.log('errors:', errors);
await page.screenshot({ path: `${shotDir}/stats-01-landing.png`, clip: { x: 0, y: 0, width: 1400, height: 500 } });
await browser.close();
