import { siteUrl } from "@/lib/site-url";
import { siteConfig, contact, contactPhones, offices, faqs, services } from "@/lib/site-config";
import { getProjects } from "@/lib/cms";
import { stripInlineLinks } from "@/lib/content-blocks";
import { getBlogEntries } from "@/lib/blog-store";
import { servicePath } from "@/lib/service-details";
import { getOpenJobs } from "@/lib/jobs";
import { localizeServices, localizeProjects, localizedFaqs } from "@/lib/localized-site";
import { localeHref } from "@/i18n/config";
import { regionList } from "@/lib/regions";
import { profileLocations } from "@/lib/profile-locations";
import { localizeRegion } from "@/lib/ar/regions.ar";

/** How many of the newest articles the short llms.txt lists; every article is in llms-full.txt. */
const SHORT_ARTICLE_COUNT = 12;

/**
 * llms.txt - an emerging convention (llmstxt.org) that gives AI assistants
 * and answer engines a concise, structured summary of a site, similar in
 * spirit to robots.txt/sitemap.xml but aimed at LLMs rather than crawlers.
 * Generated dynamically so it stays in sync with CMS content.
 *
 * `full: false` is /llms.txt: the studio, contact, services, regional pages,
 * projects, the newest articles, the FAQs and the Arabic entry points, kept
 * short (about 15 KB) so the useful part is not buried under the 45 migrated
 * articles. `full: true` is /llms-full.txt: the same plus every article, the
 * Arabic projects and articles, and the Arabic FAQs.
 */
export async function buildLlmsTxt(full: boolean): Promise<string> {
  const [projects, openJobs, entries] = await Promise.all([getProjects(), getOpenJobs(), getBlogEntries()]);
  // Articles written in /admin first (newest first), then the migrated ones in their original order.
  const articles = [...entries].sort((a, b) => Number(a.legacy) - Number(b.legacy) || (a.legacy ? a.order - b.order : b.published.localeCompare(a.published)));
  // The short file lists only the newest portal articles; the migrated 2022-2024 ones are in the full file.
  const listedArticles = full ? articles : articles.filter((page) => !page.legacy).slice(0, SHORT_ARTICLE_COUNT);

  const lines = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    "Mimar Studios is also known as mimAR.",
    `Founded ${siteConfig.foundingDate} at ${siteConfig.foundingLocation}.`,
    "Mimar Studios is led by founder Naqi Ejaz and works with architecture, real estate and design teams worldwide.",
    ...(full ? [] : ["", `A longer version with every article and the Arabic project and article lists is at ${siteUrl("/llms-full.txt")}.`]),
    "",
    "## Contact",
    `- Email: ${contact.email}`,
    ...contactPhones.map((phone) => `- Phone (${phone.country}): ${phone.number}`),
    ...offices.map((office) => `- ${office.city} office: ${office.lines.join(", ")}`),
    `- Website: ${siteUrl("/")}`,
    "",
    "## Business Profile locations",
    "Verified Google Business Profiles besides the two offices:",
    ...profileLocations().map((l) => `- ${l.city}: ${l.address}${l.phone ? ` (${l.phone})` : ""}${l.gbpUrl ? ` - ${l.gbpUrl}` : ""}`),
    "",
    "## Services",
    ...services.map((s) => `- [${s.title}](${siteUrl(servicePath(s.slug))}): ${s.short}`),
    "",
    "## Regional pages",
    "Market pages with local projects, office or Business Profile details, and FAQs:",
    ...regionList.map((r) => `- [${r.h1}](${siteUrl(r.path)}): ${r.description}`),
    "",
    "## Selected projects",
    ...projects.map((p) => `- [${p.title}](${siteUrl(`/projects/${p.slug}`)}): ${p.summary}`),
    "",
    "## Insights and guides",
    ...(full ? [] : [`The newest ${listedArticles.length} articles; the full list is at ${siteUrl("/llms-full.txt")}.`]),
    ...listedArticles.map((page) => `- [${page.title}](${siteUrl(page.path)}): ${page.description}`),
    "",
    ...(openJobs.length
      ? [
          "## Open roles",
          ...openJobs.map((job) => `- [${job.title}](${siteUrl(`/careers/${job.slug}`)}): ${job.summary}`),
          "",
        ]
      : []),
    "## Frequently asked questions",
    ...faqs.map((f) => `Q: ${f.question}\nA: ${stripInlineLinks(f.answer)}\n`),
    "",
    "## Arabic version (العربية)",
    `The whole site is also available in Arabic under ${siteUrl("/ar")} (same paths, right-to-left).`,
    `- [الصفحة الرئيسية](${siteUrl(localeHref("ar", "/"))}): الصفحة الرئيسية لاستوديوهات معمار`,
    ...localizeServices([...services], "ar").map(
      (s) => `- [${s.title}](${siteUrl(localeHref("ar", servicePath(s.slug)))}): ${s.short}`,
    ),
    ...regionList.map((r) => {
      const ar = localizeRegion(r, "ar");
      return `- [${ar.h1}](${siteUrl(localeHref("ar", r.path))}): ${ar.description}`;
    }),
    ...(full
      ? [
          ...localizeProjects(projects, "ar").map(
            (p) => `- [${p.title}](${siteUrl(localeHref("ar", `/projects/${p.slug}`))}): ${p.summary}`,
          ),
          "",
          "## المقالات",
          ...articles.flatMap((page) =>
            page.titleAr ? [`- [${page.titleAr}](${siteUrl(localeHref("ar", page.path))}): ${page.descriptionAr ?? ""}`] : [],
          ),
          "",
          ...localizedFaqs("ar").map((f) => `س: ${f.question}\nج: ${stripInlineLinks(f.answer)}\n`),
        ]
      : [`- [المشاريع والمقالات والأسئلة الشائعة بالعربية](${siteUrl("/llms-full.txt")})`]),
  ];

  return lines.join("\n");
}
