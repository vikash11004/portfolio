import { chromium } from 'playwright';
import { readFile, mkdir } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const root = fileURLToPath(new URL('../', import.meta.url));
const seed = { window: {} };
vm.runInNewContext(await readFile(path.join(root, 'projects-data.js'), 'utf8'), seed);
const thumbnails = { xpenso: 'assets/projects/xpenso/thumbnail.png', finpath: 'assets/projects/finpath/1.png', 'resume-analyzer': 'assets/projects/resume/1.png' };
const projects = seed.window.PORTFOLIO_PROJECT_SEED.filter(p => thumbnails[p.slug]).map((p, index) => ({ ...p, featured: true, working: index === 1, thumbnail_url: thumbnails[p.slug], screenshot_urls: [], description_html: '<h2>Project overview</h2><p>Local visual test content.</p>' }));
assert.ok(projects.length >= 2);
const field = value => typeof value === 'boolean' ? { booleanValue: value } : typeof value === 'number' ? { integerValue: String(value) } : Array.isArray(value) ? { arrayValue: { values: value.map(field) } } : { stringValue: String(value ?? '') };
const server = createServer(async (req, res) => {
  const filename = decodeURIComponent(new URL(req.url, 'http://local').pathname).slice(1) || 'index.html';
  const file = path.resolve(root, filename);
  if (!file.startsWith(root) || filename.startsWith('.')) { res.writeHead(404).end(); return; }
  try {
    let content = await readFile(file);
    if (filename === 'login.html') content = content.toString().replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
    const mime = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.ttf': 'font/ttf', '.woff2': 'font/woff2', '.png': 'image/png', '.jpeg': 'image/jpeg', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };
    res.setHeader('Content-Type', mime[path.extname(file)] || 'application/octet-stream');
    res.end(content);
  } catch { res.writeHead(404).end(); }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
let browser;
try {
  browser = await chromium.launch({ channel: 'msedge', headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const origin = `http://127.0.0.1:${server.address().port}`;
  await page.route('**/*', async route => {
    const url = route.request().url();
    if (url.startsWith(origin)) return route.continue();
    if (url.includes('cloudinary.com')) {
      const file = path.resolve(root, 'assets/images/profile.png');
      const content = await readFile(file);
      return route.fulfill({ contentType: 'image/png', body: content });
    }
    if (url.includes('firestore.googleapis.com') && url.endsWith('/projects')) return route.fulfill({ json: { documents: projects.map(p => ({ name: `projects/local/documents/projects/${p.slug}`, fields: Object.fromEntries(Object.entries(p).map(([k, v]) => [k, field(v)])) })) } });
    if (url.includes('/site_content/')) return route.fulfill({ json: { fields: {} } });
    return route.abort();
  });
  await page.goto(origin);
  await page.waitForFunction(() => document.querySelectorAll('#featuredGrid .project-card').length >= 2);
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.evaluate(() => document.fonts.check('16px "Riso DM Sans"') && document.fonts.check('16px "Riso Fraunces"')), true, 'Requested fonts load locally');
  assert.deepEqual(await page.evaluate(() => {
    const css = getComputedStyle(document.documentElement);
    return ['--ink', '--muted', '--highlight', '--paper'].map(name => css.getPropertyValue(name).trim());
  }), ['#1a1a1a', '#6b6560', '#eee1c8', '#faf7f2']);
  const resumeBtnStyle = await page.locator('#skillsResumeBtn').evaluate(el => {
    const cs = getComputedStyle(el);
    return { bg: cs.backgroundColor, color: cs.color };
  });
  assert.notEqual(resumeBtnStyle.bg, resumeBtnStyle.color, 'Download resume button text must contrast with its background');
  assert.equal(resumeBtnStyle.color, 'rgb(26, 26, 26)', 'Download resume button uses dark ink on paper');
  await page.mouse.move(320, 240);
  await page.waitForTimeout(100);
  const cursorCheck = await page.evaluate(() => {
    const img = document.querySelector('.custom-cursor img');
    const box = document.querySelector('.custom-cursor')?.getBoundingClientRect();
    return {
      naturalWidth: img?.naturalWidth || 0,
      src: img?.getAttribute('src'),
      active: document.body.classList.contains('cursor-active'),
      width: box?.width || 0,
      height: box?.height || 0
    };
  });
  assert.ok(cursorCheck.naturalWidth > 0, 'Custom cursor image loads');
  assert.equal(cursorCheck.src, 'assets/images/cursor-pointer.png');
  assert.equal(cursorCheck.active, true, 'Custom cursor activates on pointer move');
  assert.ok(cursorCheck.width > 0 && cursorCheck.height > 0, 'Custom cursor renders visibly');
  await page.waitForTimeout(1700);
  const out = process.env.SCREENSHOT_DIR || path.join(tmpdir(), 'portfolio-design');
  await mkdir(out, { recursive: true });
  const checkProjectDividers = async selector => {
    const rows = await page.locator(selector).evaluate(grid => {
      const groups = new Map();
      for (const card of grid.querySelectorAll(':scope > .project-card')) {
        const top = Math.round(card.getBoundingClientRect().top);
        const bottoms = groups.get(top) || [];
        bottoms.push(card.querySelector('.project-card__content').getBoundingClientRect().bottom);
        groups.set(top, bottoms);
      }
      return [...groups.values()];
    });
    for (const bottoms of rows) assert.ok(Math.max(...bottoms) - Math.min(...bottoms) < 1, `${selector} dividers align with mixed badges and description lengths: ${bottoms}`);
  };
  const viewports = process.env.DESIGN_VIEWPORTS ? JSON.parse(process.env.DESIGN_VIEWPORTS) : [[1440, 900], [1440, 700], [1280, 720], [1920, 1080], [2560, 1440], [1024, 768], [820, 1180], [768, 1024], [430, 932], [390, 844], [360, 640], [320, 568]];
  for (const [width, height] of viewports) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(out, `home-${width}-${height}.png`) });
    const overflow = await page.evaluate(() => [...document.querySelectorAll('#page-home h1, #page-home h2, #page-home h3, #page-home h4, #page-home p, .navbar, .hero__cta-row')].filter(el => {
      const r = el.getBoundingClientRect();
      return r.width && (r.left < -.5 || r.right > innerWidth + .5);
    }).map(el => ({ class: el.className, text: el.textContent.slice(0, 50), width: el.getBoundingClientRect().width })));
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `Home overflow at ${width}: ${JSON.stringify(overflow)}`);
    const cta = await page.locator('#heroPrimaryBtn').boundingBox();
    assert.ok(cta.y + cta.height < height, `Hero action fits at ${width}`);
    assert.equal(await page.locator('#heroImage').evaluate(img => img.naturalWidth > 0), true);
    const portraitGeometry = () => page.locator('#heroImage').evaluate(img => {
      const rect = img.getBoundingClientRect();
      const css = getComputedStyle(img);
      return { x: rect.x, y: rect.y, width: rect.width, height: rect.height, position: css.objectPosition, fit: css.objectFit, src: img.src };
    });
    const themedPortrait = await portraitGeometry();
    await page.evaluate(() => { document.querySelector('link[href^="risograph.css"]').disabled = true; });
    await page.waitForTimeout(1700);
    assert.deepEqual(await portraitGeometry(), themedPortrait, 'Portrait placement, sizing and source are unchanged');
    await page.evaluate(() => { document.querySelector('link[href^="risograph.css"]').disabled = false; });
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(out, `home-${width}-${height}.png`) });
    for (const id of ['about', 'experience', 'projects-preview', 'skills', 'contact']) {
      await page.locator(`#${id}`).scrollIntoViewIfNeeded();
      await page.waitForTimeout(900);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `${id} overflow at ${width}`);
      const clipped = await page.locator(`#${id}`).evaluate(section => [...section.querySelectorAll('h2, h3, h4, p, .education-item__detail')].filter(el => el.scrollWidth > el.clientWidth + 1).map(el => el.textContent.slice(0, 60)));
      assert.deepEqual(clipped, [], `Text fits its container in ${id} at ${width}`);
      if (id === 'projects-preview') await checkProjectDividers('#featuredGrid');
      if ([1440, 390, 320].includes(width)) await page.locator(`#${id}`).screenshot({ path: path.join(out, `${id}-${width}.png`), style: '.navbar, .reading-progress, .skip-link, .ai-chat-toggle-btn { visibility: hidden !important; }' });
    }
  }
  const checkRoute = async name => {
    for (const [width, height] of [[1440, 900], [820, 1180], [390, 844], [320, 568]]) {
      await page.setViewportSize({ width, height });
      await page.waitForTimeout(500);
      if (name === 'projects') await checkProjectDividers('#projectsGrid');
      await page.screenshot({ path: path.join(out, `${name}-${width}.png`), fullPage: true });
      const overflow = await page.locator('.page.active').evaluate(section => [...section.querySelectorAll('*')].filter(el => {
        const r = el.getBoundingClientRect();
        return r.width && (r.left < -.5 || r.right > innerWidth + .5);
      }).slice(0, 12).map(el => el.className));
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `${name} overflow at ${width}: ${JSON.stringify(overflow)}`);
      const clipped = await page.locator('.page.active').evaluate(section => [...section.querySelectorAll('h1, h2, h3, h4, p')].filter(el => el.scrollWidth > el.clientWidth + 1).map(el => el.textContent.slice(0, 60)));
      assert.deepEqual(clipped, [], `${name} text fits at ${width}`);
      await page.screenshot({ path: path.join(out, `${name}-${width}.png`) });
    }
  };
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.locator('#featuredCtaText').click();
  await page.waitForTimeout(1200);
  assert.equal(await page.locator('#page-projects').evaluate(el => el.classList.contains('active')), true);
  await checkRoute('projects');
  await page.locator('#projectsGrid .project-card').first().click();
  await page.waitForTimeout(1200);
  assert.equal(await page.locator('#page-detail').evaluate(el => el.classList.contains('active')), true);
  await checkRoute('detail');
  await page.evaluate(() => { location.hash = '#milestones/certification'; });
  await page.waitForTimeout(1000);
  assert.equal(await page.locator('#page-milestones').evaluate(el => el.classList.contains('active')), true);
  await checkRoute('certifications');
  await page.goto(origin);
  await page.waitForFunction(() => document.querySelectorAll('#featuredGrid .project-card').length >= 2);
  await page.evaluate(() => {
    siteContentState.about.educationItems = ['education', 'experience', 'certification', 'achievement'].flatMap(kind => [
      { kind, title: `Featured ${kind}`, detail: 'Featured test entry', featured: true, certificateUrl: 'https://example.com/verification' },
      { kind, title: `Additional ${kind}`, detail: 'Archive test entry', featured: false }
    ]);
    renderAboutEducationItems(siteContentState.about.educationItems);
  });
  for (const [kind, list] of Object.entries({ education: 'aboutEducationList', experience: 'experienceList', certification: 'certificationList', achievement: 'achievementList' })) {
    assert.equal(await page.locator(`#${list} .education-item`).count(), 1);
    await page.locator(`#more-${kind}`).click();
    await page.waitForTimeout(700);
    assert.equal(await page.locator('#milestoneArchiveList .education-item').count(), 2);
    assert.equal(await page.locator('#milestoneArchiveList .education-item__title a').getAttribute('href'), 'https://example.com/verification');
    await page.evaluate(() => { location.hash = '#home'; });
    await page.waitForTimeout(700);
  }
  await page.evaluate(() => {
    siteContentState.about.educationItems = siteContentState.about.educationItems.filter(item => item.featured);
    renderAboutEducationItems(siteContentState.about.educationItems);
  });
  assert.equal(await page.locator('.milestone-more:visible').count(), 0, 'Show More disappears when no additional items exist');
  for (const [width, height] of [[390, 844], [667, 375]]) {
    await page.setViewportSize({ width, height });
    await page.locator('#navToggle').click();
    await page.waitForTimeout(500);
    assert.equal(await page.locator('#navLinks').evaluate(el => el.classList.contains('open')), true);
    const contact = await page.locator('#navContactLabel').boundingBox();
    assert.ok(contact.y + contact.height <= height, 'Mobile navigation fits short screens');
    await page.locator('#navHomeLabel').click();
    assert.equal(await page.locator('#navLinks').evaluate(el => el.classList.contains('open')), false);
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.locator('#featuredCtaText').focus();
  await page.keyboard.press('Enter');
  await page.waitForTimeout(700);
  assert.equal(await page.locator('#page-projects').evaluate(el => el.classList.contains('active')), true, 'See All works with keyboard');
  // Verify cached admin media updates hydrate pre-paint without flashing old assets
  await page.evaluate(() => {
    localStorage.setItem('portfolio-site-content-sync', JSON.stringify({
      updatedAt: new Date().toISOString(),
      content: {
        hero: { imageUrl: 'https://res.cloudinary.com/ucebpoei/image/upload/v999999/portfolio/custom-hero.png', imageAlt: 'Updated Portrait' },
        brand: { logoUrl: 'https://res.cloudinary.com/ucebpoei/image/upload/v999999/portfolio/custom-logo.png', name: 'Vikash Custom' }
      }
    }));
  });
  await page.goto(origin, { waitUntil: 'domcontentloaded' });
  const earlyMediaState = await page.evaluate(() => ({
    heroSrc: document.getElementById('heroImage')?.getAttribute('src'),
    logoSrc: document.getElementById('siteLogoImage')?.getAttribute('src'),
    heroPending: document.documentElement.classList.contains('early-hero-pending'),
    logoPending: document.documentElement.classList.contains('early-logo-pending'),
    heroPreload: document.getElementById('heroImagePreload')?.getAttribute('href'),
    logoPreload: document.getElementById('siteLogoPreload')?.getAttribute('href')
  }));
  assert.equal(earlyMediaState.heroSrc, 'https://res.cloudinary.com/ucebpoei/image/upload/f_auto,q_auto,w_1200/v999999/portfolio/custom-hero.png');
  assert.equal(earlyMediaState.logoSrc, 'https://res.cloudinary.com/ucebpoei/image/upload/v999999/portfolio/custom-logo.png');
  assert.equal(earlyMediaState.heroPreload, earlyMediaState.heroSrc);
  assert.equal(earlyMediaState.logoPreload, earlyMediaState.logoSrc);
  assert.equal(earlyMediaState.heroPending, false);
  assert.equal(earlyMediaState.logoPending, false);
  await page.evaluate(() => localStorage.removeItem('portfolio-site-content-sync'));
  await page.goto(`${origin}/login.html`);
  assert.equal(await page.locator('link[href^="risograph.css"]').count(), 0, 'Public theme does not reach sign-in');
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(700);
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await page.screenshot({ path: path.join(out, `login-${width}.png`), fullPage: true });
  }
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(origin);
  assert.equal(await page.locator('.hero__image').evaluate(el => getComputedStyle(el).animationName), 'none');
  assert.deepEqual(errors, []);
  console.log(`Passed: ${viewports.length} home viewport sizes, unchanged portrait geometry, section text fit, four route widths, all Show More categories, mobile menus, keyboard navigation, login isolation and reduced motion. Screenshots: ${out}`);
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
