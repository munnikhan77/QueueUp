import { chromium } from 'playwright';
const shotDir = '/tmp/claude-1000/-home-munni-khan-Documents-QueueUp/b1d20f9d-d86f-4d1e-b057-790047081b03/scratchpad';
const browser = await chromium.launch({ args: ['--no-sandbox'] });
const page = await (await browser.newContext({ viewport: { width: 1400, height: 900 } })).newPage();
page.on('pageerror', e => console.log('PAGEERROR:', e.message));
page.on('console', m => { if (m.type() === 'error') console.log('CONSOLE ERR:', m.text()); });

await page.goto('http://localhost:3000/login', { waitUntil: 'networkidle' });
await page.fill('input[type="text"], input[name="login"], input[type="email"]', 'admin@queueup.gg');
await page.fill('input[type="password"]', 'Admin@123');
await page.click('button[type="submit"]');
await page.waitForURL('**/dashboard', { timeout: 15000 }).catch(() => {});

// Replicate: go to games admin, do stuff, then go to dashboard
await page.goto('http://localhost:3000/admin/games', { waitUntil: 'networkidle' });
await page.waitForTimeout(500);

await page.goto('http://localhost:3000/dashboard', { waitUntil: 'networkidle' });
await page.waitForTimeout(2000);
console.log('URL:', page.url());
console.log('pill count:', await page.locator('.dashboard-page__game-pill').count());
console.log('body snippet:', (await page.locator('body').innerText()).slice(0, 500));
await page.screenshot({ path: `${shotDir}/debug-pills2.png`, fullPage: true });
await browser.close();
