const { chromium } = require('playwright');
const os = require('os'), path = require('path'), fs = require('fs');
const { spawn } = require('child_process');

const SLUGS = ['haven-smart-home','alder-returns','overlay-kit','ledger-gradebook','kith-waitlist','product-tour-overlay','ridgeline-trail-map','morrow-team-access','halcyon-type-specimen','urban-population-towers'];
const ROOT = process.env.REPO_ROOT || process.cwd();
const OUT = process.env.OUT_DIR || path.join(ROOT, 'demos');
const PORT = Number(process.env.PORT || 8123);
const localExe = path.join(os.homedir(), '.cache/ms-playwright/chromium_headless_shell-1148/chrome-linux/headless_shell');
const exe = process.env.CHROME_PATH || (fs.existsSync(localExe) ? localExe : undefined);

async function main() {
  const srv = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1'], { cwd: ROOT, stdio: 'ignore' });
  let up = false;
  for (let i = 0; i < 50; i++) {
    try { const r = await fetch(`http://127.0.0.1:${PORT}/index.html`); if (r.ok) { up = true; break; } } catch {}
    await new Promise(r => setTimeout(r, 200));
  }
  if (!up) throw new Error('local server did not start');
  const browser = await chromium.launch({ executablePath: exe, args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
  const conv = await browser.newPage();
  await conv.setContent('<html><body></body></html>');
  for (const slug of SLUGS) {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    const errs = [];
    page.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 160)); });
    page.on('pageerror', e => errs.push('PAGEERR ' + String(e.message || e).slice(0, 160)));
    await page.goto(`http://127.0.0.1:${PORT}/demos/${slug}/index.html`, { waitUntil: 'load', timeout: 60000 });
    await page.evaluate(() => document.fonts.ready.then(() => true)).catch(() => {});
    await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
    await page.waitForTimeout(2000);
    const loaderGone = await page.waitForFunction(() => {
      const els = Array.from(document.querySelectorAll('[class*="loader" i], [id*="loader" i], [class*="spinner" i], [class*="skeleton" i], [class*="preloader" i]'));
      const visible = els.filter(el => {
        const cs = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        return cs.display !== 'none' && cs.visibility !== 'hidden' && parseFloat(cs.opacity) > 0.05 && r.width > 0 && r.height > 0;
      });
      return visible.length === 0;
    }, { timeout: 20000 }).then(() => true).catch(() => false);
    if (slug === 'urban-population-towers') {
      await page.waitForFunction(() => { const s = document.getElementById('stage'); return s && s.classList.contains('is-ready'); }, { timeout: 20000 }).catch(() => {});
    }
    await page.waitForTimeout(600);
    const png = await page.screenshot({ type: 'png' });
    const b64 = png.toString('base64');
    let quality = 80, out = null;
    for (const q of [80, 75, 70, 65, 60, 55, 50]) {
      const dataUrl = await conv.evaluate(async ({ b64, q }) => {
        const img = new Image();
        img.src = 'data:image/png;base64,' + b64;
        await img.decode();
        const c = document.createElement('canvas');
        c.width = img.naturalWidth; c.height = img.naturalHeight;
        c.getContext('2d').drawImage(img, 0, 0);
        return c.toDataURL('image/webp', q / 100);
      }, { b64, q });
      if (!dataUrl.startsWith('data:image/webp')) throw new Error('webp encode failed: ' + dataUrl.slice(0, 30));
      const buf = Buffer.from(dataUrl.split(',')[1], 'base64');
      out = buf; quality = q;
      if (buf.length < 200 * 1024) break;
    }
    const dest = path.join(OUT, slug, 'thumb.webp');
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, out);
    console.log(slug, 'bytes=' + out.length, 'quality=' + quality, 'loaderGone=' + loaderGone, 'errs=' + JSON.stringify(errs));
    await ctx.close();
  }
  await browser.close();
  srv.kill();
}
main().catch(e => { console.error(e); process.exit(1); });
