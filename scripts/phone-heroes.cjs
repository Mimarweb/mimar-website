/* eslint-disable @typescript-eslint/no-require-imports -- a plain Node script, run outside Next.js */
/**
 * Cuts the phone version of every full-screen picture at the top of a page (SEO_MIGRATION.md point 81).
 *
 * The pictures are wide and the phone screen is tall, so `object-cover` shows a phone only the middle strip.
 * This keeps that strip at the picture's full height, so nothing looks different or softer, and saves it as AVIF.
 * src/components/ui/PhoneCrop.tsx serves it to portrait phones; every other screen gets the original file.
 *
 *   node scripts/phone-heroes.cjs          write public/phone-heroes and src/content/phone-heroes.json
 *   node scripts/phone-heroes.cjs --check  exit 1 if a picture is missing or out of date (tests/page-tops.test.cjs)
 *
 * Run it again after changing the top picture of a service, country or project page.
 */
const fs = require("node:fs");
const path = require("node:path");
const { createHash } = require("node:crypto");
const { load } = require("../tests/load.cjs");

const DIR = "public/phone-heroes";
const MAP = "src/content/phone-heroes.json";
/** Width / height of the strip: the widest portrait phone shape PhoneCrop's media query lets through. */
const RATIO = 0.7;
const QUALITY = 55;

/** Every still picture at the top of a page, as the pages themselves name it. */
function heroSources() {
  const found = new Set();
  const add = (src) => { if (typeof src === "string" && /\.(webp|jpe?g|png|avif)$/i.test(src)) found.add(src); };
  const files = ["three-d-visualization-sub-services", "architectural-sub-services", "branding-marketing-sub-services", "service-details", "legacy-service-pages"];
  // Some files hold the pages one level deeper (branding and marketing), so look for `hero` at any depth.
  const walk = (value) => {
    if (!value || typeof value !== "object") return;
    if (value.hero) add(typeof value.hero === "object" ? value.hero.src : value.hero);
    Object.values(value).forEach(walk);
  };
  for (const file of files) walk({ ...load(`src/lib/${file}.ts`) });
  // Project pages; a country page opens with the cover of its first project.
  for (const project of load("src/lib/site-config.ts").projects) add(project.cover);
  return [...found].sort();
}

const target = (src) => {
  const hash = createHash("sha256").update(fs.readFileSync(`public${src}`)).update(`${RATIO}/${QUALITY}`).digest("hex").slice(0, 8);
  const name = src.replace(/^\//, "").replace(/\.[a-z0-9]+$/i, "").replace(/[^a-z0-9]+/gi, "-").toLowerCase();
  return `/phone-heroes/${name}-${hash}.avif`;
};

async function main() {
  const map = Object.fromEntries(heroSources().map((src) => [src, target(src)]));
  const text = JSON.stringify(map, null, 2) + "\n";
  const missing = Object.values(map).filter((file) => !fs.existsSync(`public${file}`));

  if (process.argv.includes("--check")) {
    const current = fs.existsSync(MAP) ? fs.readFileSync(MAP, "utf8").replace(/\r\n/g, "\n") : "";
    if (current === text && !missing.length) return console.log(`${Object.keys(map).length} phone pictures are up to date.`);
    console.error("The phone pictures are out of date. Run node scripts/phone-heroes.cjs and commit the result.");
    process.exit(1);
  }

  const sharp = require("sharp");
  fs.mkdirSync(DIR, { recursive: true });
  let before = 0;
  let after = 0;
  for (const [src, file] of Object.entries(map)) {
    if (missing.includes(file)) {
      const { width, height } = await sharp(`public${src}`).metadata();
      const strip = Math.min(width, Math.round(height * RATIO));
      await sharp(`public${src}`).extract({ left: Math.round((width - strip) / 2), top: 0, width: strip, height }).avif({ quality: QUALITY, effort: 5 }).toFile(`public${file}`);
    }
    before += fs.statSync(`public${src}`).size;
    after += fs.statSync(`public${file}`).size;
  }
  const wanted = new Set(Object.values(map).map((file) => path.basename(file)));
  for (const file of fs.readdirSync(DIR)) if (!wanted.has(file)) fs.unlinkSync(path.join(DIR, file));
  fs.writeFileSync(MAP, text);
  console.log(`${wanted.size} phone pictures: ${Math.round(before / 1024)} KB -> ${Math.round(after / 1024)} KB.`);
}

main();
