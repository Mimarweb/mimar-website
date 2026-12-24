// `npm run page-dates`: works out when each sitemap page's own content last changed and writes
// src/content/page-dates.json, which src/app/sitemap.ts reads for <lastmod> (SEO_MIGRATION.md point 77).
//
// A page's date is the latest git commit that touched the files listed for it below, or today when one of
// those files has changes that are not committed yet. The lists hold each page's own text, data and view only:
// the header, footer and other shared parts are left out on purpose, so a footer change does not make every
// page look new. Google trusts <lastmod> only while it matches real changes to the page.
//
//   node scripts/page-dates.mjs          write the file
//   node scripts/page-dates.mjs --check  exit 1 if the file is out of date (used by tests/page-dates.test.cjs)
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const OUT = "src/content/page-dates.json";

const service = (...extra) => [
  "src/app/(site)/services/[slug]/page.tsx",
  "src/components/services/ServiceDetailView.tsx",
  "src/lib/service-details.ts",
  "src/lib/ar/service-details.ar.ts",
  "src/lib/service-metadata.ts",
  "src/lib/ar/service-metadata.ar.ts",
  ...extra,
];
const region = (content) => [
  "src/components/regions/RegionLanding.tsx",
  "src/lib/regions.ts",
  "src/lib/ar/regions.ar.ts",
  `src/content/pages/${content}.ts`,
];

/** Each key is what src/app/sitemap.ts asks for. */
export const PAGE_FILES = {
  home: ["src/app/(site)/page.tsx", "src/components/hero/Hero.tsx", "src/components/sections", "src/i18n/dictionaries"],
  about: ["src/app/(site)/about-us/page.tsx", "src/components/pages/AboutView.tsx", "src/content/pages/about-us.ts"],
  studio: ["src/app/(site)/about-us/studio/page.tsx", "src/components/pages/StudioView.tsx", "src/content/pages/studio.ts", "src/content/pages/studio-extras.ts"],
  meta: ["src/app/(site)/meta/page.tsx", "src/components/pages/MetaViews.tsx", "src/content/pages/meta.ts"],
  edtech: ["src/app/(site)/meta/app/edtech/page.tsx", "src/components/pages/MetaViews.tsx", "src/content/pages/meta.ts"],
  projects: ["src/app/(site)/projects/page.tsx", "src/components/pages/ProjectsView.tsx", "src/components/ProjectsFilter.tsx", "src/content/pages/projects.ts"],
  project: ["src/app/(site)/projects/[slug]/page.tsx", "src/components/pages/ProjectDetailView.tsx", "src/lib/site-config.ts", "src/content/pages/project-stories.ts", "src/content/pages/project-stories-en.ts", "src/content/pages/project-stories-ar.ts", "src/lib/project-alt.ts"],
  services: ["src/app/(site)/services/page.tsx", "src/components/pages/ServicesView.tsx", "src/content/pages/services.ts"],
  contact: ["src/app/(site)/contact/page.tsx", "src/components/pages/ContactView.tsx", "src/content/pages/contact.ts"],
  booking: ["src/app/(site)/booking/page.tsx", "src/components/pages/BookingViews.tsx", "src/content/pages/booking.ts"],
  "visualization-proposal": ["src/app/(site)/visualization-proposal/page.tsx", "src/components/pages/BookingViews.tsx", "src/content/pages/booking.ts"],
  "my-bookings": ["src/app/(site)/my-bookings/page.tsx", "src/components/pages/BookingViews.tsx", "src/content/pages/booking.ts"],
  careers: ["src/app/(site)/careers/page.tsx", "src/components/pages/CareersView.tsx", "src/content/pages/expos-careers-privacy.ts"],
  expos: ["src/app/(site)/expos/page.tsx", "src/components/pages/ExposView.tsx", "src/content/pages/expos-careers-privacy.ts"],
  privacy: ["src/app/(site)/privacy-policy/page.tsx", "src/components/pages/PrivacyPolicyView.tsx", "src/content/pages/expos-careers-privacy.ts"],
  terms: ["src/app/(site)/terms-of-use/page.tsx", "src/components/pages/TermsView.tsx", "src/content/pages/terms.ts"],
  pandamart: ["src/app/(site)/tours/pandamart/page.tsx", "src/components/pages/FoodpandaTourView.tsx", "src/content/pages/foodpanda-tour.ts"],
  // The blog index and category pages also take the date of their newest article (sitemap.ts).
  "blog-index": ["src/app/(site)/blog/page.tsx", "src/components/blog/BlogArchiveView.tsx", "src/content/pages/blog-topics.ts"],
  "blog-category": ["src/app/(site)/blog/[category]/page.tsx", "src/components/blog/BlogCategoryView.tsx", "src/lib/legacy-seo.ts", "src/lib/ar/blog-ui.ts", "src/content/pages/blog-topics.ts"],
  "legacy-category": ["src/app/(site)/category/[slug]/page.tsx", "src/components/blog/BlogCategoryView.tsx", "src/lib/legacy-categories.ts", "src/lib/ar/blog-ui.ts", "src/content/pages/blog-topics.ts"],
  author: ["src/app/(site)/authors/[slug]/page.tsx", "src/components/pages/AuthorView.tsx", "src/lib/authors.ts"],
  "service:architectural-design": service("src/content/pages/architectural-design.ts"),
  "service:3d-visualization": service("src/content/pages/3d-visualization.ts"),
  "service:interactive-services": [...service("src/content/pages/interactive-services.ts"), "src/app/(site)/services/interactive-services/page.tsx"],
  "service:branding": service("src/content/pages/branding.ts"),
  "service:marketing": service("src/content/pages/marketing.ts"),
  "service:other": [...service(), "src/app/(site)/services/interactive-services/[slug]/page.tsx"],
  "architectural-sub": ["src/app/(site)/services/architectural-design/[slug]/page.tsx", "src/components/services/ArchitecturalSubServiceView.tsx", "src/lib/architectural-sub-services.ts", "src/lib/ar/architectural-sub-services.ar.ts"],
  "3d-sub": ["src/app/(site)/services/3d-visualization/[slug]/page.tsx", "src/components/services/ThreeDVisualizationSubServiceView.tsx", "src/lib/three-d-visualization-sub-services.ts", "src/lib/ar/three-d-visualization-sub-services.ar.ts"],
  "branding-marketing-sub": ["src/app/(site)/services/branding/[slug]/page.tsx", "src/app/(site)/services/marketing/[slug]/page.tsx", "src/components/services/BrandingMarketingSubServiceView.tsx", "src/lib/branding-marketing-sub-services.ts", "src/lib/ar/branding-marketing-sub-services.ar.ts"],
  "legacy-service": ["src/components/services/LegacyServicePage.tsx", "src/lib/legacy-service-pages.ts", "src/lib/ar/legacy-service-pages.ar.ts"],
  "region:/3d-visualization-services-uae": region("uae"),
  "region:/3d-visualization-usa": region("usa"),
  "region:/3d-visualization-services-saudi-arabia": region("saudi-arabia"),
  "region:/3d-visualization-services-pakistan": region("pakistan"),
  "region:/3d-visualization-middle-east": region("middle-east"),
  "tour:hmr": ["public/tours/hmr"],
  "tour:aurumone": ["public/tours/aurumone"],
  "tour:the360residences": ["public/tours/the360residences"],
  "tour:ud-courtyard": ["public/tours/ud-courtyard"],
  "tour:gardenialivings": ["public/tours/gardenialivings"],
};

const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
const today = () => new Date().toISOString().slice(0, 10);

export function computeDates() {
  const dates = {};
  for (const [key, files] of Object.entries(PAGE_FILES)) {
    const missing = files.filter((file) => !existsSync(file));
    if (missing.length) throw new Error(`${key}: no such file ${missing.join(", ")}. Update PAGE_FILES in scripts/page-dates.mjs.`);
    const dirty = git("status", "--porcelain", "--", ...files) !== "";
    dates[key] = dirty ? today() : git("log", "-1", "--format=%cs", "--", ...files);
    if (!dates[key]) throw new Error(`${key}: no commit found for ${files.join(", ")}`);
  }
  return dates;
}

if (/page-dates\.mjs$/.test(process.argv[1] ?? "")) {
  const dates = computeDates();
  const text = JSON.stringify(dates, null, 2) + "\n";
  if (process.argv.includes("--check")) {
    const current = existsSync(OUT) ? readFileSync(OUT, "utf8").replace(/\r\n/g, "\n") : "";
    if (current !== text) {
      const old = current ? JSON.parse(current) : {};
      const changed = Object.keys(dates).filter((key) => old[key] !== dates[key]).map((key) => `${key}: ${old[key] ?? "none"} -> ${dates[key]}`);
      console.error(`${OUT} is out of date. Run npm run page-dates and commit it.\n  ${changed.join("\n  ")}`);
      process.exit(1);
    }
    console.log(`${OUT} is up to date (${Object.keys(dates).length} entries).`);
  } else {
    writeFileSync(OUT, text);
    console.log(`Wrote ${OUT} (${Object.keys(dates).length} entries).`);
  }
}
