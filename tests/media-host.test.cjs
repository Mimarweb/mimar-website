// Videos and 360 tour tiles live on media.mim.archi, not in git (SEO_MIGRATION.md point 51).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
  const full = path.join(dir, entry.name);
  return entry.isDirectory() ? [full, ...walk(full)] : [full];
});
const publicFiles = walk(path.join(root, 'public')).map(file => path.relative(root, file).split(path.sep).join('/'));

const originIn = (file, pattern) => {
  const match = read(file).match(pattern);
  assert.ok(match, `MEDIA_ORIGIN not found in ${file}`);
  return match[1];
};

test('no video is committed to public/ (upload it to the media host and use mediaUrl)', () => {
  assert.deepEqual(publicFiles.filter(file => /\.(mp4|webm|mov|m4v)$/i.test(file)), []);
});

test('no Pano2VR tiles folder is committed to public/tours (tiles live on the media host)', () => {
  assert.deepEqual(publicFiles.filter(file => /^public\/tours\/[^/]+\/[^/]+\/tiles(\/|$)/.test(file)), []);
});

test('next.config.mjs and src/lib/media.ts use the same media host', () => {
  const config = originIn('next.config.mjs', /const MEDIA_ORIGIN = "([^"]+)"/);
  const lib = originIn('src/lib/media.ts', /export const MEDIA_ORIGIN = "([^"]+)"/);
  assert.equal(config, lib);
  assert.match(lib, /^https:\/\/[^/]+$/);
});

test('old video and tile URLs redirect to the media host, and the CSP allows it', () => {
  const config = read('next.config.mjs');
  assert.ok(config.includes('{ source: "/tours/:tilePath(.+/tiles/.+)", destination: `${MEDIA_ORIGIN}/tours/:tilePath`'));
  for (const directive of ['img-src', 'media-src', 'connect-src']) {
    assert.match(config, new RegExp('`' + directive + " 'self'[^`]*\\$\\{MEDIA_ORIGIN\\}"), directive);
  }
});

test("old video URLs redirect to the media host, except the proxied portal app's own videos", async () => {
  const { pathToFileURL } = require('node:url');
  const { getPathMatch } = require('next/dist/shared/lib/router/utils/path-match');
  const { default: config } = await import(pathToFileURL(path.join(root, 'next.config.mjs')));
  const rules = (await config.redirects()).filter(rule => rule.destination === 'https://media.mim.archi/:path');
  assert.equal(rules.length, 1);
  const match = getPathMatch(rules[0].source, { strict: true, removeUnnamedParams: true });
  for (const file of ['hero/hero-section.mp4', 'blog/x/video-2.mp4', 'services/a/b.webm', 'portal-tour.mp4']) {
    assert.equal(match(`/${file}`).path, file);
  }
  for (const url of ['/portal/assets/facades/view_southwest_day_8a01f502bd61.mp4', '/portal/a.webm', '/api/v1/a.mp4', '/__/auth/a.mp4', '/hero/poster.webp']) {
    assert.equal(match(url), false, url);
  }
});

test('code references videos through mediaUrl, not a bare public path', () => {
  const offenders = walk(path.join(root, 'src'))
    .filter(file => /\.(ts|tsx)$/.test(file))
    .flatMap(file => read(path.relative(root, file)).split('\n')
      .map((line, i) => ({ line, at: `${path.relative(root, file)}:${i + 1}` }))
      .filter(({ line }) => /["`]\/[^"`\s]+\.(mp4|webm)["`]/.test(line) && !line.includes('mediaUrl(') && !line.trim().startsWith('*') && !line.trim().startsWith('//')))
    .map(({ at }) => at);
  assert.deepEqual(offenders, []);
});

test('mediaSrc sends site-relative videos to the media host and leaves everything else alone', () => {
  const { load } = require('./load.cjs');
  const { mediaSrc, MEDIA_ORIGIN } = load('src/lib/media.ts');
  assert.equal(mediaSrc('/blog/blog-3d-animation-services/video-2.mp4'), `${MEDIA_ORIGIN}/blog/blog-3d-animation-services/video-2.mp4`);
  assert.equal(mediaSrc('/blog/x/clip.WEBM?v=2'), `${MEDIA_ORIGIN}/blog/x/clip.WEBM?v=2`);
  for (const same of ['https://firebasestorage.googleapis.com/v0/b/x/o/a.mp4?alt=media', '//cdn.example.com/a.mp4', '/blog/x/poster.jpg', `${MEDIA_ORIGIN}/a.mp4`]) {
    assert.equal(mediaSrc(same), same);
  }
});

test('the root layouts preconnect to the media host and article videos use mediaSrc', () => {
  for (const file of ['src/app/(site)/layout.tsx', 'src/app/ar/layout.tsx']) {
    assert.ok(read(file).includes('<link rel="preconnect" href={MEDIA_ORIGIN} />'), file);
  }
  // VideoSources runs mediaSrc on the address (next test).
  assert.ok(read('src/components/legacy/LegacyArticle.tsx').includes('<VideoSources src={block.src} />'));
});

test('a listed video offers its WebM first, then its own file; an unlisted one only its own file', () => {
  const { load } = require('./load.cjs');
  const { videoSources, videoPoster, mediaUrl, MEDIA_ORIGIN } = load('src/lib/media.ts');
  const plain = value => JSON.parse(JSON.stringify(value));
  const both = [{ src: `${MEDIA_ORIGIN}/services/animations.webm`, type: 'video/webm' }, { src: `${MEDIA_ORIGIN}/services/animations.mp4`, type: 'video/mp4' }];
  assert.deepEqual(plain(videoSources(mediaUrl('/services/animations.mp4'))), both);
  assert.deepEqual(plain(videoSources('/services/animations.mp4')), both);
  assert.deepEqual(plain(videoSources('https://firebasestorage.googleapis.com/v0/b/x/o/a.mp4?alt=media')), [{ src: 'https://firebasestorage.googleapis.com/v0/b/x/o/a.mp4?alt=media', type: 'video/mp4' }]);
  assert.equal(videoPoster('/not/listed.mp4', '/own.webp'), '/own.webp');
  assert.equal(videoPoster('constructor'), undefined);
});

test('every video on the site has a WebM file and a WebP starting picture', () => {
  const files = JSON.parse(read('src/content/video-files.json'));
  const named = walk(path.join(root, 'src'))
    .filter(file => /\.(ts|tsx)$/.test(file) && !file.endsWith('media.ts') && !file.endsWith('content-blocks.ts'))
    .flatMap(file => [...read(path.relative(root, file)).matchAll(/mediaUrl\("([^"]+)"\)/g)].map(match => match[1]));
  const articles = ['src/content/legacy-seo.json', 'src/content/legacy-seo.ar.json'].flatMap(file => [...read(file).matchAll(/"(\/blog\/[^"]+\.(?:mp4|webm))"/g)].map(match => match[1]));
  assert.ok(named.length > 15 && articles.length >= 6);
  for (const video of [...named, ...articles]) assert.ok(video in files, `${video} is not in src/content/video-files.json`);
  for (const [video, { webm, poster }] of Object.entries(files)) {
    assert.ok(video.endsWith('.webm') || webm?.endsWith('.webm'), `${video} has no WebM`);
    assert.match(poster ?? '', /\.webp$/, `${video} has no WebP starting picture`);
    assert.ok(fs.existsSync(path.join(root, 'public', poster)), `${poster} is missing`);
  }
});

test('no component plays a video without a poster or with a hand-written source', () => {
  for (const file of walk(path.join(root, 'src/components')).filter(name => name.endsWith('.tsx') && !name.endsWith('VideoSources.tsx') && !name.endsWith('PhoneCrop.tsx'))) {
    const text = read(path.relative(root, file));
    for (const [tag] of text.matchAll(/<video\b[\s\S]*?<\/video>/g)) {
      assert.match(tag, /poster=/, `${path.relative(root, file)}: <video> without a poster`);
      assert.match(tag, /<VideoSources /, `${path.relative(root, file)}: use <VideoSources>`);
    }
  }
});
