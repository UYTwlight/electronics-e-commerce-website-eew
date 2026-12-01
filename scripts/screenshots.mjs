import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const base = process.env.EEW_DEMO_URL || 'http://localhost:5173';
await mkdir('docs/images', { recursive: true });
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  for (const [path, filename] of [['/', 'home'], ['/shop/listing', 'products'], ['/user/login', 'login']]) {
    await page.goto(`${base}${path}`, { waitUntil: 'networkidle' });
    if (path === '/') {
      await page.getByRole('link', { name: 'Shop Now', exact: true }).waitFor();
      await page.waitForFunction(() => !document.querySelector('.animate-pulse'));
    }
    if (path === '/shop/listing') await page.getByText('EEW Cinema TV 65', { exact: true }).waitFor();
    await page.evaluate(() => document.fonts.ready);
    await page.locator('img').evaluateAll(images => Promise.all(images.map(image => image.decode().catch(() => {}))));
    await page.screenshot({ path: `docs/images/${filename}.png`, fullPage: true });
  }
  await page.getByPlaceholder('Enter your username').fill('admin');
  await page.getByPlaceholder('Enter your password').fill('EewDemo123!');
  await page.getByRole('button', { name: 'Sign In', exact: true }).click();
  await page.waitForURL('**/admin/**');
  await page.goto(`${base}/admin/products/view`, { waitUntil: 'networkidle' });
  await page.getByText('EEW Active Watch', { exact: true }).first().waitFor();
  await page.screenshot({ path: 'docs/images/admin-products.png', fullPage: true });
  if (errors.length) throw new Error(`Browser errors: ${errors.join('; ')}`);
  console.log('Saved actual EEW browser screenshots in docs/images/.');
} finally {
  await browser.close();
}
