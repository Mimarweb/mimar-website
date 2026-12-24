import { siteUrl } from "@/lib/site-url";
import type { MetadataRoute } from "next";
import { siteConfig, services } from "@/lib/site-config";
import { getProjects } from "@/lib/cms";
import { blogCategories } from "@/lib/legacy-seo";
import { getBlogEntries } from "@/lib/blog-store";
import { interactiveServicesSlug, servicePath } from "@/lib/service-details";
import { architecturalSubServicePath, architecturalSubServiceSlugs } from "@/lib/architectural-sub-services";
import { threeDVisualizationSubServicePath, threeDVisualizationSubServiceSlugs } from "@/lib/three-d-visualization-sub-services";
import { brandingMarketingSubServicePaths } from "@/lib/branding-marketing-sub-services";
import { legacyServicePages } from "@/lib/legacy-service-pages";
import { legacyCategories, legacyCategoryPath } from "@/lib/legacy-categories";
import { regionList } from "@/lib/regions";
import { getOpenJobs } from "@/lib/jobs";
import { localeHref } from "@/i18n/config";
import { AUTHOR_SLUGS, authorPath } from "@/lib/authors";
import { hmrTourUnits, legacyTourPaths } from "@/lib/tour-paths";
import pageDates from "@/content/page-dates.json";

// <lastmod> for pages that are not articles or jobs: the day their own content last changed, worked out by
// `npm run page-dates` (scripts/page-dates.mjs, SEO_MIGRATION.md point 77). Never the build time: Google ignores
// <lastmod> on sites where it changes without the page changing.
const dated = (key: keyof typeof pageDates) => ({ lastModified: pageDates[key] });
/** The later of a page's own date and its newest article (articles' `modified` is "YYYY-MM-DD HH:MM:SS", UTC). */
const datedWithArticles = (key: keyof typeof pageDates, modified: string[]) => {
  const newest = modified.map((value) => value.slice(0, 10)).sort().at(-1);
  return { lastModified: newest && newest > pageDates[key] ? newest : pageDates[key] };
};
const tourKey = (path: string): keyof typeof pageDates => {
  if (path.startsWith("/tours/aurumone/")) return "tour:aurumone";
  if (path.startsWith("/tours/the360residences/")) return "tour:the360residences";
  if (path.startsWith("/ud-courtyard-")) return "tour:ud-courtyard";
  if (path.startsWith("/gardenialivings-")) return "tour:gardenialivings";
  throw new Error(`No page date for the tour ${path}: add it to scripts/page-dates.mjs and tourKey in sitemap.ts.`);
};
const coreServices = new Set(["architectural-design", "3d-visualization", "interactive-services", "branding", "marketing"]);

// Open careers pages and blog articles come from Firestore; admin edits refresh this immediately, hourly is the safety net.
export const revalidate = 3600;


export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, openJobs, articles] = await Promise.all([getProjects(), getOpenJobs(), getBlogEntries()]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteUrl("/"), ...dated("home"), changeFrequency: "weekly", priority: 1 },
    { url: siteUrl("/about-us"), ...dated("about"), changeFrequency: "monthly", priority: 0.8 },
    { url: siteUrl("/about-us/studio"), ...dated("studio"), changeFrequency: "monthly", priority: 0.7 },
    { url: siteUrl("/meta"), ...dated("meta"), changeFrequency: "monthly", priority: 0.7 },
    { url: siteUrl("/projects"), ...dated("projects"), changeFrequency: "weekly", priority: 0.9 },
    { url: siteUrl("/services"), ...dated("services"), changeFrequency: "monthly", priority: 0.9 },
    { url: siteUrl("/contact"), ...dated("contact"), changeFrequency: "yearly", priority: 0.6 },
    { url: siteUrl("/booking"), ...dated("booking"), changeFrequency: "monthly", priority: 0.6 },
    { url: siteUrl("/blog"), ...datedWithArticles("blog-index", articles.map((article) => article.modified)), changeFrequency: "weekly", priority: 0.7 },
    { url: siteUrl("/careers"), ...dated("careers"), changeFrequency: "monthly", priority: 0.5 },
    { url: siteUrl("/expos"), ...dated("expos"), changeFrequency: "monthly", priority: 0.5 },
    { url: siteUrl("/privacy-policy"), ...dated("privacy"), changeFrequency: "yearly", priority: 0.3 },
    { url: siteUrl("/terms-of-use"), ...dated("terms"), changeFrequency: "yearly", priority: 0.3 },
    { url: siteUrl("/meta/app/edtech"), ...dated("edtech"), changeFrequency: "yearly", priority: 0.4 },
    // Next.js page with an Arabic twin (not a static Pano2VR tour): the old Pandamart / Foodpanda tour URL.
    { url: siteUrl("/tours/pandamart"), ...dated("pandamart"), changeFrequency: "monthly", priority: 0.6 },
    { url: siteUrl("/visualization-proposal"), ...dated("visualization-proposal"), changeFrequency: "yearly", priority: 0.4 },
    { url: siteUrl("/my-bookings"), ...dated("my-bookings"), changeFrequency: "yearly", priority: 0.3 },
    // HMR 360 tours served from public/tours/hmr (see rewrites in next.config.mjs).
    ...hmrTourUnits.map((unit) => ({
      url: siteUrl(`/tours/hmr/${unit}`),
      ...dated("tour:hmr"),
      changeFrequency: "yearly" as const,
      priority: 0.4,
    })),
    ...legacyTourPaths.map((path) => ({ url: siteUrl(path), ...dated(tourKey(path)), changeFrequency: "yearly" as const, priority: 0.4 })),
    ...legacyCategories.map((category) => ({
      url: siteUrl(legacyCategoryPath(category.slug)),
      ...datedWithArticles("legacy-category", articles.filter((article) => category.articlePaths.includes(article.path)).map((article) => article.modified)),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];

  // Only genuinely open roles: closed or expired job pages are noindex and stay out of the sitemap.
  const jobRoutes: MetadataRoute.Sitemap = openJobs.map((job) => ({
    url: siteUrl(`/careers/${job.slug}`),
    lastModified: new Date(job.updatedAt),
    changeFrequency: "weekly",
    priority: 0.5,
  }));

  // Every published article, migrated or written in /admin (drafts, unpublished and deleted ones never appear).
  // The migrated ones keep their original yearly cadence; new posts are refreshed monthly.
  const articleRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
    url: siteUrl(article.path),
    lastModified: new Date(`${article.modified.replace(" ", "T")}Z`),
    changeFrequency: article.legacy ? "yearly" : "monthly",
    priority: 0.6,
  }));

  const blogCategoryRoutes: MetadataRoute.Sitemap = blogCategories.map((c) => ({
    url: siteUrl(`/blog/${c.slug}`),
    ...datedWithArticles("blog-category", articles.filter((article) => article.categories.includes(c.slug)).map((article) => article.modified)),
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  const projectRoutes: MetadataRoute.Sitemap = projects.map((p) => ({
    url: siteUrl(`/projects/${p.slug}`),
    ...dated("project"),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const serviceRoutes: MetadataRoute.Sitemap = [...services.map((s) => s.slug), interactiveServicesSlug].map((slug) => ({
    url: siteUrl(servicePath(slug)),
    ...dated(coreServices.has(slug) ? (`service:${slug}` as keyof typeof pageDates) : (threeDVisualizationSubServiceSlugs as readonly string[]).includes(slug) ? "3d-sub" : "service:other"),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const architecturalSubServiceRoutes: MetadataRoute.Sitemap = architecturalSubServiceSlugs.map((slug) => ({
    url: siteUrl(architecturalSubServicePath(slug)),
    ...dated("architectural-sub"),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const threeDVisualizationSubServiceRoutes: MetadataRoute.Sitemap = threeDVisualizationSubServiceSlugs.map((slug) => ({
    url: siteUrl(threeDVisualizationSubServicePath(slug)),
    ...dated("3d-sub"),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const brandingMarketingSubServiceRoutes: MetadataRoute.Sitemap = brandingMarketingSubServicePaths.map((path) => ({
    url: siteUrl(path),
    ...dated("branding-marketing-sub"),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const legacyServiceRoutes: MetadataRoute.Sitemap = Object.values(legacyServicePages).map((page) => ({
    url: siteUrl(page.path),
    ...dated("legacy-service"),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  // Country landing pages. These keep their original WordPress paths but are
  // no longer in legacySeoPages, so they are listed explicitly here.
  const regionRoutes: MetadataRoute.Sitemap = regionList.map((region) => ({
    url: siteUrl(region.path),
    ...dated(`region:${region.path}` as keyof typeof pageDates),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // Blog author pages (src/lib/authors.ts), linked from every article's byline.
  const authorRoutes: MetadataRoute.Sitemap = AUTHOR_SLUGS.map((slug) => ({
    url: siteUrl(authorPath(slug)),
    ...dated("author"),
    changeFrequency: "monthly",
    priority: 0.4,
  }));

  const allRoutes = [...staticRoutes, ...jobRoutes, ...articleRoutes, ...blogCategoryRoutes, ...authorRoutes, ...projectRoutes, ...serviceRoutes, ...architecturalSubServiceRoutes, ...threeDVisualizationSubServiceRoutes, ...brandingMarketingSubServiceRoutes, ...legacyServiceRoutes, ...regionRoutes];

  // Some sub-service slugs (e.g. cinematics) exist both in the flat `services`
  // list, for servicePath()-driven surfaces like the contact form and llms.txt,
  // and in their own sub-service route list above - de-dupe by final URL so
  // neither produces a duplicate sitemap entry.
  const seen = new Set<string>();
  const englishRoutes = allRoutes.filter((route) => {
    if (seen.has(route.url)) return false;
    seen.add(route.url);
    return true;
  });

  // Arabic mirror (ARABIC.md): every English page below has an /ar twin, so each
  // pair is listed. The hreflang set is in each page's <head> only (buildMetadata), so it is declared once. Not mirrored: roles from Firestore
  // (English only), articles that have no Arabic version yet, and the static Pano2VR tours.
  const englishOnly = new Set<string>([
    ...jobRoutes.map((route) => route.url),
    ...articles.filter((article) => article.titleAr === undefined).map((article) => siteUrl(article.path)),
    ...legacyTourPaths.map((path) => siteUrl(path)),
    ...staticRoutes.filter((route) => route.url.includes("/tours/") && !route.url.includes("/tours/pandamart")).map((route) => route.url),
  ]);
  const arabicUrl = (url: string) => siteUrl(localeHref("ar", url.slice(siteConfig.url.length) || "/"));

  return englishRoutes.flatMap((route) => {
    if (englishOnly.has(route.url)) return [route];
    return [route, { ...route, url: arabicUrl(route.url) }];
  });
}
