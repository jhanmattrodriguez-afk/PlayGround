import { createRequire } from 'node:module';
import { mkdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';

const startedAt = Date.now();
const elapsed = (label) => console.log(`${label}: ${((Date.now() - startedAt) / 1000).toFixed(2)}s`);
const captureUrl = process.env.CAPTURE_URL;
const captureDir = process.env.CAPTURE_DIR;
if (!captureUrl || !captureDir) {
  console.error('Set CAPTURE_URL and CAPTURE_DIR.');
  process.exit(1);
}
try {
  new URL(captureUrl);
} catch {
  console.error(`Invalid CAPTURE_URL: ${captureUrl}`);
  process.exit(1);
}

let browser;
let exitCode = 0;
try {
  const runtime = join(process.env.HOME || '', '.local/share/omgithub-playwright');
  const require = createRequire(join(runtime, 'package.json'));
  const { chromium } = require('playwright');
  const configPath = join(runtime, process.platform === 'darwin' ? 'metal.json' : 'linux.json');
  const { readFile } = await import('node:fs/promises');
  const config = JSON.parse(await readFile(configPath, 'utf8'));
  if (process.platform === 'linux') {
    const { readFile } = await import('node:fs/promises');
    process.env.DISPLAY ||= `:${(await readFile(join(runtime, 'display'), 'utf8')).trim()}`;
  }

  await mkdir(resolve(captureDir), { recursive: true });
  browser = await chromium.launch({ ...config.browser.launchOptions, timeout: 30000 });
  elapsed('Browser launch');
  for (const [name, width, height] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
    page.setDefaultTimeout(30000);
    const pageErrors = [];
    page.on('pageerror', (error) => pageErrors.push(error.message));
    const response = await page.goto(captureUrl, { waitUntil: 'domcontentloaded', timeout: 45000 });
    if (!response || !response.ok()) {
      const status = response?.status();
      const retryable = !response || status === 408 || status === 429 || status >= 500;
      throw Object.assign(new Error(`Preview navigation returned HTTP ${status ?? 'no response'}`), { exitCode: retryable ? 75 : 1 });
    }
    await page.locator('#world-canvas').waitFor({ state: 'visible', timeout: 30000 });
    await page.waitForFunction(() => {
      const canvas = document.querySelector('#world-canvas');
      const islands = document.querySelector('#island-list');
      return document.readyState !== 'loading' && canvas?.getBoundingClientRect().width > 0 && islands?.children.length > 0;
    }, { timeout: 30000 });
    await page.waitForTimeout(1200);
    if (pageErrors.length) throw new Error(`App rendering failed: ${pageErrors.join('; ')}`);
    const screenshot = join(resolve(captureDir), `final-${name}.png`);
    await page.screenshot({ path: screenshot, fullPage: true, timeout: 30000 });
    console.log(`Captured ${name}: ${screenshot}`);
    elapsed(`${name} render and capture`);
    await page.close();
  }
} catch (error) {
  console.error(error);
  exitCode = error.exitCode || (error.name === 'TimeoutError' || /browser|playwright|navigation|net::|target closed|disconnected/i.test(error.message) ? 75 : 1);
} finally {
  if (browser) {
    try {
      await browser.close();
      elapsed('Browser close');
    } catch (error) {
      console.error(`Could not close capture browser: ${error.message}`);
      exitCode ||= 75;
    }
  }
}
process.exitCode = exitCode;
