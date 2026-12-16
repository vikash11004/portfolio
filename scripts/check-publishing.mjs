// Exercise both pages in one isolated context. No external requests or production writes.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = new URL('../', import.meta.url);
const origin = 'http://portfolio.test';
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'msedge' });
try {
  const context = await browser.newContext();
  context.setDefaultTimeout(6000);
  const errors = [];
  context.on('page', page => page.on('pageerror', err => errors.push(err.message)));
  const cover = 'https://res.cloudinary.com/test/image/upload/';
  const pixel = await readFile(new URL('assets/images/cursor-pointer.png', root));
  const media = ['portrait.png', 'logo1.png', 'resume.pdf', 'cover.png', 'f_auto,q_auto/gallery.png'];
  let releaseCover;
  const pendingCover = new Promise(resolve => { releaseCover = resolve; });
  let projects = [];
  const writes = [];
  const field = value => Array.isArray(value) ? { arrayValue: { values: value.map(field) } }
    : typeof value === 'boolean' ? { booleanValue: value } : { stringValue: String(value ?? '') };
  await context.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (url.hostname === 'api.cloudinary.com') {
      const file = media.shift();
      if (file === 'cover.png') await pendingCover;
      return route.fulfill({ json: { secure_url: cover + file } });
    }
    if (url.hostname === 'res.cloudinary.com') return route.fulfill({ body: pixel, contentType: 'image/png' });
    if (url.hostname === 'firestore.googleapis.com' && url.pathname.endsWith('/projects')) {
      return route.fulfill({ json: { documents: projects.map(row => ({
        name: 'projects/' + row.slug,
        fields: Object.fromEntries(Object.entries(row).map(([k, v]) => [k, field(v)]))
      })) } });
    }
    if (url.origin !== origin) return route.abort();
    const file = url.pathname.slice(1);
    if (file === 'config.js') return route.fulfill({ contentType: 'text/javascript',
      body: "window.PORTFOLIO_CONFIG = {OWNER_EMAIL:'owner@example.test', CLOUDINARY:{cloudName:'test',uploadPreset:'test'}};" });
    if (file === 'admin.js' || file === 'projects-data.js') return route.fulfill({ body: '', contentType: 'text/javascript' });
    if (!/^[\w.-]+\.(js|css|html)$/.test(file)) return route.abort();
    return route.fulfill({ path: fileURLToPath(new URL(file, root)) });
  });

  const site = await context.newPage();
  await site.goto(origin + '/index.html');
  const admin = await context.newPage();
  await admin.goto(origin + '/admin.html');
  await admin.exposeFunction('recordSave', (name, data, options) => {
    assert.equal(options.merge, true);
    if (name === 'projects') projects = [data];
    else writes.push(data.content);
  });
  const source = await readFile(new URL('admin.js', root), 'utf8');
  await admin.addScriptTag({ content: source.slice(0, source.indexOf('async function initAdmin()')) });
  await admin.evaluate(() => {
    firebaseReady = true;
    currentUser = { email: OWNER_EMAIL };
    firebaseDb = { collection: name => ({
      doc: () => ({ set: (data, options) => window.recordSave(name, data, options) }),
      get: async () => ({ docs: [] })
    }) };
    setupEvents();
    document.querySelector('#adminPanel').hidden = false;
  });
  const upload = (selector, name) => admin.setInputFiles(selector, {
    name, mimeType: name.endsWith('pdf') ? 'application/pdf' : 'image/png', buffer: pixel
  });
  await admin.click('[data-tab="assetsTab"]');
  await upload('#heroAssetFileInput', 'portrait.png');
  await upload('#logoAssetFileInput', 'logo1.png');
  await upload('#resumeAssetFileInput', 'resume.pdf');
  await site.waitForSelector('#heroImage[src$="/portrait.png"]');
  await site.waitForSelector('#siteLogoImage[src$="/logo1.png"]');
  await site.waitForSelector('#heroSecondaryBtn[href$="/resume.pdf"]');
  assert.equal(await site.getAttribute('#skillsResumeBtn', 'href'), cover + 'resume.pdf');
  assert.notEqual(await admin.getAttribute('#siteAssetsForm', 'data-dirty'), 'true');
  assert.equal(writes.length, 3);
  assert.deepEqual(writes[0], { hero: { imageUrl: cover + 'portrait.png' } });
  assert.deepEqual(writes[1], { brand: { logoUrl: cover + 'logo1.png' } });

  await admin.click('[data-tab="projectsTab"]');
  await admin.fill('#projectTitle', 'Example');
  await admin.fill('#projectYear', '2026');
  await admin.fill('#projectRole', 'Developer');
  await admin.fill('#projectTech', 'CSS');
  await admin.fill('#projectDescription', 'Description');
  await admin.check('#projectCategories input[value="web"]');
  await admin.selectOption('#projectFeatured', 'true');
  await upload('#thumbnailFileInput', 'cover.png');
  await admin.click('#topSaveProjectBtn');
  assert.equal(projects.length, 0, 'No stale thumbnail saved during an upload');
  assert.match(await admin.innerText('#projectFormMessage'), /finish uploading/);
  releaseCover();
  await admin.waitForSelector('#thumbnailDropzone.is-success');
  await upload('#screenshotsFileInput', 'gallery.png');
  await admin.waitForSelector('#screenshotsDropzone.is-success');
  await admin.click('#saveProjectBtn');
  await site.waitForSelector('#featuredGrid img[src$="/cover.png"]');
  assert.equal(await site.getAttribute('#projectsGrid img', 'src'), cover + 'cover.png');
  await site.click('#featuredGrid .project-card');
  await site.waitForSelector('#page-detail.active');
  assert.equal(await site.getAttribute('#detailGallery img', 'src'), cover + 'f_auto,q_auto/gallery.png');
  projects = [];
  await admin.evaluate(() => refreshProjects(true));
  await site.waitForSelector('#page-projects.active');
  assert.equal(await site.locator('.project-card').count(), 0);
  assert.deepEqual(errors, []);
  console.log('Passed: admin uploads, both resume links, project save guard, cross-tab cards, gallery, and last-project removal.');
} finally {
  await browser.close();
}
