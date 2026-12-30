const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");

test("an old .jpg render asked through the image optimizer is handled by the proxy", () => {
  const proxy = fs.readFileSync(path.join(root, "src", "proxy.ts"), "utf8");
  // The proxy only runs on a matched path, so both halves must be there.
  assert.match(proxy, /source: "\/_next\/image", has: \[\{ type: "query", key: "url"/);
  assert.match(proxy, /const moved = oldRenderImage\(url\);/);
});

test("every preview picture a tour page names is a file under public/", () => {
  const tours = path.join(root, "public", "tours");
  const pages = fs.readdirSync(tours, { recursive: true }).filter((f) => path.basename(f) === "index.html");
  const missing = [];
  for (const page of pages) {
    const html = fs.readFileSync(path.join(tours, page), "utf8");
    for (const [, file] of html.matchAll(/content="https:\/\/mim\.archi(\/[^"]+\/preview\.jpg)"/g)) {
      if (!fs.existsSync(path.join(root, "public", file))) missing.push(`${page}: ${file}`);
    }
  }
  assert.ok(pages.length > 10);
  assert.deepEqual(missing, []);
});
