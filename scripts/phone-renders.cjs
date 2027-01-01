/* eslint-disable @typescript-eslint/no-require-imports -- a plain Node script, run outside Next.js */
/**
 * Makes the phone copy of every project render in public/projects/catalog (SEO_MIGRATION.md point 89).
 *
 * The renders are about 2000 px wide and were sent whole to phones, which show them about 360 px wide. The copy is
 * the whole picture, 1080 px wide (sharp on a 3x phone screen), saved as AVIF.
 * src/components/ui/PhoneRender.tsx serves it to phones; every other screen gets the original file.
 *
 *   node scripts/phone-renders.cjs          write public/phone-renders and src/content/phone-renders.json
 *   node scripts/phone-renders.cjs --check  exit 1 if a copy is missing or out of date (tests/page-tops.test.cjs)
 *
 * Run it again after adding or changing a project render.
 */
const fs = require("node:fs");
const path = require("node:path");
const { createHash } = require("node:crypto");

const SOURCE = "/projects/catalog";
const DIR = "public/phone-renders";
const MAP = "src/content/phone-renders.json";
const WIDTH = 1080;
/** 55, as the top pictures use, smoothed grass and road texture. */
const QUALITY = 65;

const renders = () =>
  fs.readdirSync(`public${SOURCE}`).flatMap((slug) => fs.readdirSync(`public${SOURCE}/${slug}`).map((file) => `${SOURCE}/${slug}/${file}`)).sort();

/** The hash follows the render and the settings, so a changed render gets a new file name and no browser keeps the old copy. */
const target = (src) => {
  const hash = createHash("sha256").update(fs.readFileSync(`public${src}`)).update(`${WIDTH}/${QUALITY}`).digest("hex").slice(0, 8);
  return `/phone-renders/${src.slice(SOURCE.length + 1).replace(/\.[a-z0-9]+$/i, "").replace(/[^a-z0-9]+/gi, "-").toLowerCase()}-${hash}.avif`;
};

async function main() {
  const map = Object.fromEntries(renders().map((src) => [src, target(src)]));
  const text = JSON.stringify(map, null, 2) + "\n";
  const missing = Object.entries(map).filter(([, file]) => !fs.existsSync(`public${file}`));

  if (process.argv.includes("--check")) {
    const current = fs.existsSync(MAP) ? fs.readFileSync(MAP, "utf8").replace(/\r\n/g, "\n") : "";
    if (current === text && !missing.length) return console.log(`${Object.keys(map).length} phone renders are up to date.`);
    console.error("The phone renders are out of date. Run node scripts/phone-renders.cjs and commit the result.");
    process.exit(1);
  }

  const sharp = require("sharp");
  fs.mkdirSync(DIR, { recursive: true });
  const queue = [...missing];
  const work = async () => {
    for (let next = queue.pop(); next; next = queue.pop()) {
      const [src, file] = next;
      await sharp(`public${src}`).resize({ width: WIDTH, withoutEnlargement: true }).avif({ quality: QUALITY, effort: 4 }).toFile(`public${file}`);
    }
  };
  await Promise.all([work(), work(), work(), work()]);
  const wanted = new Set(Object.values(map).map((file) => path.basename(file)));
  for (const file of fs.readdirSync(DIR)) if (!wanted.has(file)) fs.unlinkSync(path.join(DIR, file));
  fs.writeFileSync(MAP, text);
  const total = (files) => Math.round(files.reduce((sum, file) => sum + fs.statSync(`public${file}`).size, 0) / 1024);
  console.log(`${wanted.size} phone renders: ${total(Object.keys(map))} KB -> ${total(Object.values(map))} KB.`);
}

main();
