const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const { spawn } = require('child_process');

const SLUGS = [
  'sunstead-energy',
  'mara-voss-portfolio',
  'aislop-cli-landing',
  'alder-auth',
  'sona-podcast-player',
  'stratus-weather-icons',
  'aster-support-inbox',
  'page-eink-tablet',
  'atelier-vela-room',
  'offcut-sneakers',
];

const ROOT = process.env.REPO_ROOT || process.cwd();
const DEMOS = path.join(ROOT, 'demos');
const PORT = Number(process.env.PORT || 8124);
const BASE = 'http://127.0.0.1:' + PORT;

// Each check is a JS expression evaluated in the page. It passes only when the real
// page content is on screen, so the shot cannot be a blank page or a loader.
const CHECKS = {
  'sunstead-energy': `(() => { const t = (document.body.innerText || "").replace(/\\s+/g, " "); return t.includes("Solar generation") && t.includes("Battery") && t.includes("Savings this month"); })()`,
  'mara-voss-portfolio': `(() => { const t = (document.body.innerText || "").replace(/\\s+/g, " "); return t.includes("Design that") && document.querySelectorAll(".marquee button").length >= 8 && Array.from(document.images).every(i => i.complete && i.naturalWidth > 0); })()`,
  'aislop-cli-landing': `(() => { const t = (document.body.innerText || "").replace(/\\s+/g, " "); return t.includes("Catch the slop") && t.includes("LIVE DEMO") && t.includes("Install"); })()`,
  'alder-auth': `(() => (document.body.innerText || "").replace(/\\s+/g, " ").includes("Welcome back"))()`,
  'sona-podcast-player': `(() => { const t = (document.body.innerText || "").replace(/\\s+/g, " "); return t.includes("The City at 4 A.M.") && Array.from(document.images).every(i => i.complete && i.naturalWidth > 0); })()`,
  'stratus-weather-icons': `(() => { const t = (document.body.innerText || "").replace(/\\s+/g, " "); return t.includes("One line") && document.querySelectorAll('svg[viewBox="0 0 24 24"]').length >= 24; })()`,
  'aster-support-inbox': `(() => { const t = (document.body.innerText || "").replace(/\\s+/g, " "); return t.includes("Ticket queue") && t.includes("Agent workload") && document.querySelectorAll('button[aria-label*="Open ticket"]').length >= 19; })()`,
  'page-eink-tablet': `(() => { const t = (document.body.innerText || "").replace(/\\s+/g, " "); return t.includes("Turn the page") && t.includes("Pre-order"); })()`,
  'atelier-vela-room': `(() => { const t = (document.body.innerText || "").replace(/\\s+/g, " "); const c = document.querySelector("canvas"); return t.includes("A room that holds the light") && !!c && c.width > 100 && c.height > 100 && !!(c.getContext("webgl2") || c.getContext("webgl")); })()`,
  'offcut-sneakers': `(() => { const t = (document.body.innerText || "").replace(/\\s+/g, " "); return t.includes("Add to bag"); })()`,
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const srv = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1'], {
    cwd: ROOT,
    stdio: 'ignore',
  });
  let up = false;
  for (let i = 0; i < 50; i++) {
    try {
      const r = await fetch(BASE + '/index.html');
      if (r.ok) { up = true; break; }
    } catch (e) {}
    await sleep(200);
  }
  if (!up) throw new Error('local server did not start');

  const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage'] });
  const conv = await browser.newPage();
  await conv.setContent('<html><body></body></html>');
  const report = [];
  try {
    for (const slug of SLUGS) {
      const ctx = await browser.newContext({
        viewport: { width: 1280, height: 800 },
        deviceScaleFactor: 1,
      });
      const page = await ctx.newPage();
      const errs = [];
      page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 160)); });
      page.on('pageerror', (e) => errs.push('PAGEERR ' + String(e.message || e).slice(0, 160)));

      await page.goto(BASE + '/demos/' + slug + '/index.html', { waitUntil: 'load', timeout: 60000 });
      await page.evaluate(() => document.fonts.ready.then(() => true)).catch(() => {});
      await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
      await page.waitForTimeout(2000);

      let checkOk = true;
      try {
        await page.waitForFunction(CHECKS[slug], null, { timeout: 20000 });
      } catch (e) {
        checkOk = false;
      }
      if (!checkOk) {
        await ctx.close();
        throw new Error(slug + ': content check failed; errors=' + JSON.stringify(errs));
      }

      if (slug === 'offcut-sneakers') {
        // Scroll the whole page so the lazy images below the fold load, then go back to the top.
        for (let y = 0; y <= 7000; y += 700) {
          await page.evaluate((yy) => window.scrollTo(0, yy), y);
          await page.waitForTimeout(280);
        }
        await page.waitForFunction(
          () => Array.from(document.images).every((i) => i.complete && i.naturalWidth > 0),
          null,
          { timeout: 15000 }
        );
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(900);
      }
      if (slug === 'atelier-vela-room') await page.waitForTimeout(1500);
      await page.waitForTimeout(400);

      const png = await page.screenshot({ type: 'png' });
      const b64 = png.toString('base64');
      let quality = 80;
      let out = null;
      for (const q of [80, 76, 72, 68, 64, 60, 56, 50]) {
        const dataUrl = await conv.evaluate(async ({ b64, q }) => {
          const img = new Image();
          img.src = 'data:image/png;base64,' + b64;
          await img.decode();
          const c = document.createElement('canvas');
          c.width = img.naturalWidth;
          c.height = img.naturalHeight;
          c.getContext('2d').drawImage(img, 0, 0);
          return c.toDataURL('image/webp', q / 100);
        }, { b64, q });
        if (!dataUrl.startsWith('data:image/webp')) throw new Error('webp encode failed: ' + dataUrl.slice(0, 30));
        out = Buffer.from(dataUrl.split(',')[1], 'base64');
        quality = q;
        if (out.length < 200 * 1024) break;
      }
      if (!out || out.length >= 200 * 1024) throw new Error(slug + ': webp too large: ' + (out && out.length));
      if (out.slice(0, 4).toString('ascii') !== 'RIFF' || out.slice(8, 12).toString('ascii') !== 'WEBP') {
        throw new Error(slug + ': not a webp file');
      }
      fs.writeFileSync(path.join(DEMOS, slug, 'thumb.webp'), out);
      report.push({ slug, bytes: out.length, quality, width: 1280, height: 800, errors: errs });
      console.log(slug, 'bytes=' + out.length, 'quality=' + quality, 'errs=' + JSON.stringify(errs));
      await ctx.close();
    }
  } finally {
    await browser.close();
    srv.kill();
  }

  for (const slug of SLUGS) {
    const mp = path.join(DEMOS, slug, 'meta.json');
    const m = JSON.parse(fs.readFileSync(mp, 'utf8'));
    m.thumb = 'thumb.webp';
    fs.writeFileSync(mp, JSON.stringify(m, null, 2) + '\n');
    console.log('meta updated', slug);
  }
  fs.writeFileSync('/tmp/thumbs-report.json', JSON.stringify(report, null, 2));
  console.log('done', report.length, 'thumbnails');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
