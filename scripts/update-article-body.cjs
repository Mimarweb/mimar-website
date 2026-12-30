#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports -- a plain Node script, run outside Next.js */
/**
 * Adds sections to one article (SEO_MIGRATION.md point 79). Nothing in the article is removed or
 * reworded: each insert goes in front of the n-th H2 of the article as it was, in English and Arabic.
 * The text is in scripts/article-body-2026-12-30.json, in the admin editor's format (## , ### , - ).
 *
 *   node scripts/update-article-body.cjs --built-in                     # the built-in copies in src/content (done)
 *   node --env-file=.env.local scripts/update-article-body.cjs          # live article, dry run
 *   node --env-file=.env.local scripts/update-article-body.cjs --apply  # live article, writes it
 *
 * Run --apply only after the change is approved and the code is deployed. It stops, and writes nothing,
 * when the live English body is not the one the change was written for, when the Arabic has another
 * number of H2s, or when a title was edited since. The document as it was is saved first to
 * mim.archi-audit/ (not in git). Safe to run again: an article that has the new sections is left alone.
 */
const fs = require("node:fs");
const path = require("node:path");
const { load } = require("../tests/load.cjs");
const change = require("./article-body-2026-12-30.json");

const root = path.join(__dirname, "..");
const { parseBlocks, isTextBlock } = load(path.join("src", "lib", "content-blocks.ts"));

const parse = (lines) => parseBlocks(lines.join("\n\n"));
const has = (blocks, lang) => blocks.some((block) => block.text === parse(change.inserts[0][lang])[0].text);
const H2S = 7;

/** The article's blocks with every insert in front of its H2, counted in the article as it was. */
function withInserts(blocks, lang) {
  const count = blocks.filter((block) => block.type === "h2").length;
  if (count !== H2S) throw new Error(`${lang}: expected ${H2S} H2s, found ${count}`);
  let h2 = 0;
  return blocks.flatMap((block) => {
    if (block.type !== "h2") return [block];
    h2 += 1;
    const insert = change.inserts.find((item) => item.beforeH2 === h2);
    return insert ? [...parse(insert[lang]), block] : [block];
  });
}

function builtIn() {
  for (const [file, lang] of [["legacy-seo.json", "en"], ["legacy-seo.ar.json", "ar"]]) {
    const full = path.join(root, "src", "content", file);
    const articles = JSON.parse(fs.readFileSync(full, "utf8"));
    const article = articles.find((item) => item.path === change.path);
    if (has(article.blocks, lang)) {
      console.log(`${file}: already has the new sections`);
      continue;
    }
    article.blocks = withInserts(article.blocks, lang);
    article.seoTitle = change.seoTitle[lang][1];
    article.description = change.description[lang];
    fs.writeFileSync(full, `${JSON.stringify(articles, null, 1)}\n`);
    console.log(`${file}: updated, ${article.blocks.length} blocks`);
  }
}

async function live() {
  const { cert, initializeApp } = require("firebase-admin/app");
  const { getFirestore } = require("firebase-admin/firestore");
  const { translationHashes } = load(path.join("src", "lib", "post-translation.ts"));
  const projectId = process.env.FIREBASE_PROJECT_ID?.trim();
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL?.trim();
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n").trim();
  if (!projectId || !clientEmail || !privateKey) throw new Error("The FIREBASE_ settings are missing (use --env-file=.env.local).");

  const db = getFirestore(initializeApp({ credential: cert({ projectId, clientEmail, privateKey }), projectId }));
  // Same id rule as src/lib/blog-import.ts (docIdFor).
  const ref = db.collection(process.env.BLOG_POSTS_COLLECTION?.trim() || "sitePosts").doc(`legacy-${change.path.slice(1).replace(/\//g, "__")}`);
  const snap = await ref.get();
  if (!snap.exists) throw new Error("The article is not in Firestore.");
  const post = snap.data();
  if (has(post.blocks, "en")) return console.log("The live article already has the new sections.");
  if (post.seoTitle !== change.seoTitle.en[0] || post.ar?.seoTitle !== change.seoTitle.ar[0]) throw new Error("A search title was edited since; check it first.");

  // The live English must be the text the new sections were written around: the built-in copy without them.
  const added = new Set(change.inserts.flatMap((item) => parse(item.en)).map((block) => block.text));
  const texts = (blocks) => blocks.filter(isTextBlock).map((block) => block.text).filter((text) => !added.has(text)).join("\n");
  const copy = JSON.parse(fs.readFileSync(path.join(root, "src", "content", "legacy-seo.json"), "utf8")).find((item) => item.path === change.path);
  if (texts(post.blocks) !== texts(copy.blocks)) throw new Error("The live English text was edited since; check it first.");

  const next = { ...post, seoTitle: change.seoTitle.en[1], description: change.description.en, blocks: withInserts(post.blocks, "en") };
  const arBlocks = withInserts(post.ar.blocks, "ar");
  // The Arabic is written to match, so its fingerprint follows the English and the AI does not translate over it.
  const hashes = translationHashes({
    title: next.title, seoTitle: next.seoTitle, description: next.description, keywords: next.keywords ?? [], geoTerms: next.geoTerms,
    blocks: next.blocks, faq: next.faq ?? [], related: next.related ?? [], coverAlt: next.coverImage?.alt,
  });
  console.log(`English: ${post.blocks.length} -> ${next.blocks.length} blocks\n  title: ${next.seoTitle}\n  description: ${next.description}`);
  console.log(`Arabic: ${post.ar.blocks.length} -> ${arBlocks.length} blocks\n  title: ${change.seoTitle.ar[1]}\n  description: ${change.description.ar}`);
  if (!process.argv.includes("--apply")) return console.log("\nDry run: nothing written. Add --apply to write.");

  const backupDir = path.join(root, "mim.archi-audit");
  fs.mkdirSync(backupDir, { recursive: true });
  const backup = path.join(backupDir, `article-3d-rendering-before-${Date.now()}.json`);
  fs.writeFileSync(backup, JSON.stringify(post, null, 1));
  // Refused if someone saved the article in /admin since it was read.
  await ref.update(
    {
      seoTitle: next.seoTitle,
      description: next.description,
      blocks: next.blocks,
      updatedAt: new Date().toISOString(),
      "ar.seoTitle": change.seoTitle.ar[1],
      "ar.description": change.description.ar,
      "ar.blocks": arBlocks,
      "ar.sourceHash": hashes.all,
      "ar.bodyHash": hashes.body,
    },
    { lastUpdateTime: snap.updateTime },
  );
  console.log(`\nWritten. The article as it was: ${backup}`);
}

(process.argv.includes("--built-in") ? Promise.resolve().then(builtIn) : live()).catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
