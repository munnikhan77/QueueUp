import { chromium } from 'playwright';

const shotDir = '/tmp/claude-1000/-home-munni-khan-Documents-QueueUp/b1d20f9d-d86f-4d1e-b057-790047081b03/scratchpad';
const results = [];
function log(name, ok, extra = '') {
  results.push(`${ok ? 'PASS' : 'FAIL'} — ${name}${extra ? ' — ' + extra : ''}`);
}

const browser = await chromium.launch({ args: ['--no-sandbox'] });

async function newPage() {
  const ctx = await browser.newContext({ viewport: { width: 1400, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  return { page, ctx, errors };
}

// ── 1. Admin login + dashboard stats ─────────────────────────
{
  const { page, errors } = await newPage();
  await page.goto('http://localhost:3000/login', { waitUntil: 'networkidle' });
  await page.fill('input[type="text"], input[name="login"], input[type="email"]', 'admin@queueup.gg');
  await page.fill('input[type="password"]', 'Admin@123');
  await page.click('button[type="submit"]');
  await page.waitForURL('**/dashboard', { timeout: 15000 }).catch(() => {});

  await page.goto('http://localhost:3000/admin', { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  const url = page.url();
  const hasStats = await page.locator('.admin-stat-tile').count();
  log('Admin login + /admin stats render', url.includes('/admin') && hasStats > 0, `url=${url} tiles=${hasStats}`);
  await page.screenshot({ path: `${shotDir}/admin-01-dashboard.png` });

  // ── 2. Games CRUD ──────────────────────────────────────────
  await page.goto('http://localhost:3000/admin/games', { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  const rowCountBefore = await page.locator('.aet__table tbody tr').count();
  await page.screenshot({ path: `${shotDir}/admin-02-games-list.png` });

  await page.click('.admin-add-btn');
  await page.waitForTimeout(200);
  await page.fill('.afm-modal input.admin-input', 'Rocket League');
  const icons = page.locator('.afm-modal input.admin-input');
  await icons.nth(1).fill('🚗');
  await page.fill('.afm-modal textarea, .afm-modal input[placeholder*="Tactical"]', '').catch(() => {});
  await page.click('.afm-submit-btn');
  await page.waitForTimeout(600);
  const rowCountAfter = await page.locator('.aet__table tbody tr').count();
  log('Games: create adds a row', rowCountAfter === rowCountBefore + 1, `before=${rowCountBefore} after=${rowCountAfter}`);
  await page.screenshot({ path: `${shotDir}/admin-03-games-after-create.png` });

  // Edit it
  const newRow = page.locator('.aet__table tbody tr', { hasText: 'Rocket League' });
  await newRow.locator('.admin-icon-btn').first().click();
  await page.waitForTimeout(200);
  const nameInput = page.locator('.afm-modal input.admin-input').first();
  await nameInput.fill('Rocket League Edited');
  await page.click('.afm-submit-btn');
  await page.waitForTimeout(600);
  const editedVisible = await page.locator('.aet__table', { hasText: 'Rocket League Edited' }).count();
  log('Games: edit updates the row', editedVisible > 0);

  // Delete it
  page.once('dialog', (d) => d.accept());
  const editedRow = page.locator('.aet__table tbody tr', { hasText: 'Rocket League Edited' });
  await editedRow.locator('.admin-icon-btn--danger').click();
  await page.waitForTimeout(600);
  const stillThere = await page.locator('.aet__table', { hasText: 'Rocket League Edited' }).count();
  log('Games: delete removes the row', stillThere === 0);

  // ── 3. Edit a seeded game and check propagation ────────────
  const valorantRow = page.locator('.aet__table tbody tr', { hasText: 'Valorant' });
  await valorantRow.locator('.admin-icon-btn').first().click();
  await page.waitForTimeout(200);
  const iconInputs = page.locator('.afm-modal input.admin-input');
  await iconInputs.nth(1).fill('🔫');
  await page.click('.afm-submit-btn');
  await page.waitForTimeout(500);

  // check dashboard pills + create-post select
  await page.goto('http://localhost:3000/dashboard', { waitUntil: 'networkidle' });
  await page.waitForSelector('.dashboard-page__game-pill', { timeout: 8000 }).catch((e) => {
    console.log('waitForSelector error:', e.message);
  });
  const pillText = await page.locator('.dashboard-page__game-pill').allTextContents();
  log('Dashboard pills reflect catalog (Rocket League gone, seeded games present)',
    !pillText.some(t => t.includes('Rocket League')) && pillText.some(t => t.includes('Valorant')),
    JSON.stringify(pillText));

  // landing page
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  const landingGames = await page.locator('.games__card-name').allTextContents();
  log('Landing page games section reflects catalog', landingGames.includes('Valorant'), JSON.stringify(landingGames));
  await page.screenshot({ path: `${shotDir}/admin-04-landing-games.png` });

  log('No console pageerrors during admin flow', errors.length === 0, errors.join(' | '));
}

// ── 4. Blog admin CRUD + public blog ──────────────────────────
{
  const { page } = await newPage();
  await page.goto('http://localhost:3000/login', { waitUntil: 'networkidle' });
  await page.fill('input[type="text"], input[name="login"], input[type="email"]', 'admin@queueup.gg');
  await page.fill('input[type="password"]', 'Admin@123');
  await page.click('button[type="submit"]');
  await page.waitForURL('**/dashboard', { timeout: 15000 }).catch(() => {});

  await page.goto('http://localhost:3000/admin/blog', { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${shotDir}/admin-05-blog-list.png` });
  const postRows = await page.locator('.aet__table tbody tr').count();
  log('Blog admin list shows seeded posts', postRows >= 3, `rows=${postRows}`);

  await page.goto('http://localhost:3000/blog', { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  const cardCount = await page.locator('.blog-post-card').count();
  log('Public /blog lists seeded posts', cardCount >= 3, `cards=${cardCount}`);
  await page.screenshot({ path: `${shotDir}/admin-06-public-blog.png` });

  if (cardCount > 0) {
    await page.locator('.blog-post-card').first().click();
    await page.waitForTimeout(500);
    const hasTitle = await page.locator('.blog-post__title').count();
    log('Blog post detail page renders', hasTitle > 0, page.url());
    await page.screenshot({ path: `${shotDir}/admin-07-blog-detail.png` });
  }
}

// ── 5. FAQ admin + public ──────────────────────────────────────
{
  const { page } = await newPage();
  await page.goto('http://localhost:3000/login', { waitUntil: 'networkidle' });
  await page.fill('input[type="text"], input[name="login"], input[type="email"]', 'admin@queueup.gg');
  await page.fill('input[type="password"]', 'Admin@123');
  await page.click('button[type="submit"]');
  await page.waitForURL('**/dashboard', { timeout: 15000 }).catch(() => {});

  await page.goto('http://localhost:3000/admin/faq', { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  const faqRows = await page.locator('.aet__table tbody tr').count();
  log('FAQ admin list shows seeded FAQs', faqRows >= 5, `rows=${faqRows}`);

  await page.goto('http://localhost:3000/faq', { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  const faqItems = await page.locator('.faq-item').count();
  log('Public /faq lists seeded FAQs', faqItems >= 5, `items=${faqItems}`);
  await page.screenshot({ path: `${shotDir}/admin-08-public-faq.png` });

  // accordion toggle
  await page.locator('.faq-item__question').first().click();
  await page.waitForTimeout(200);
  const openCount = await page.locator('.faq-item--open').count();
  log('FAQ accordion expands on click', openCount === 1);
}

// ── 6. Users admin page ────────────────────────────────────────
{
  const { page } = await newPage();
  await page.goto('http://localhost:3000/login', { waitUntil: 'networkidle' });
  await page.fill('input[type="text"], input[name="login"], input[type="email"]', 'admin@queueup.gg');
  await page.fill('input[type="password"]', 'Admin@123');
  await page.click('button[type="submit"]');
  await page.waitForURL('**/dashboard', { timeout: 15000 }).catch(() => {});

  await page.goto('http://localhost:3000/admin/users', { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  const userRows = await page.locator('.aet__table tbody tr').count();
  log('Users admin page lists users', userRows > 0, `rows=${userRows}`);
  await page.screenshot({ path: `${shotDir}/admin-09-users.png` });
}

// ── 7. Non-admin blocked from /admin ───────────────────────────
{
  const { page } = await newPage();
  await page.goto('http://localhost:3000/login', { waitUntil: 'networkidle' });
  await page.fill('input[type="text"], input[name="login"], input[type="email"]', 'verifyplayer@queueup.gg');
  await page.fill('input[type="password"]', 'VerifyPass123!');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(1500);
  const loggedIn = page.url().includes('/dashboard');

  if (loggedIn) {
    await page.goto('http://localhost:3000/admin', { waitUntil: 'networkidle' });
    await page.waitForTimeout(800);
    log('Non-admin redirected away from /admin', page.url().includes('/dashboard'), page.url());
  } else {
    log('Non-admin redirect check', false, 'could not log in as test@example.com to verify — skipped');
  }
}

// ── 8. Logged-out access ───────────────────────────────────────
{
  const { page } = await newPage();
  await page.goto('http://localhost:3000/blog', { waitUntil: 'networkidle' });
  const blogOk = await page.locator('.blog-post-card').count();
  log('Logged-out /blog renders without auth', blogOk > 0, `cards=${blogOk}`);

  await page.goto('http://localhost:3000/faq', { waitUntil: 'networkidle' });
  const faqOk = await page.locator('.faq-item').count();
  log('Logged-out /faq renders without auth', faqOk > 0, `items=${faqOk}`);

  await page.goto('http://localhost:3000/admin', { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  log('Logged-out /admin redirects to /login', page.url().includes('/login'), page.url());

  // footer branding
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
  const footerText = await page.locator('.footer__brand-title').textContent();
  log('Footer shows "QueueUp" not "QueueUp.gg"', footerText?.trim() === 'QueueUp', `text="${footerText}"`);
  await page.screenshot({ path: `${shotDir}/admin-10-footer.png` });
}

await browser.close();

console.log('\n=== RESULTS ===');
results.forEach((r) => console.log(r));
