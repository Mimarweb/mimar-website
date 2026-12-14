import type { Locale } from "@/i18n/config";
import type { CoreServiceCopy } from "@/content/pages/architectural-design";
import { servicePath } from "@/lib/service-details";
import { brandingMarketingSubServicePath } from "@/lib/branding-marketing-sub-services";
import { threeDVisualizationSubServicePath } from "@/lib/three-d-visualization-sub-services";

/**
 * Extra copy for /services/marketing/ and its /ar twin: the section headings, the "Who we work with" rows, the
 * project cards and the closing call to action that the shared ServiceDetailView does not carry. Content plan
 * v1 (14 Dec 2026, approved by the owner for a local build). The page has the same sections, order and design as
 * the other core pages. The H1, hero line, tiles, process steps, included list and FAQs live in the service
 * record (src/lib/service-details.ts and src/lib/ar/service-details.ar.ts) because the Service and FAQ JSON-LD
 * read them from there.
 *
 * No deliverable covers this page, so the words come from its Search Console queries, the old WordPress page
 * ("Top Marketing Services in Pakistan"), Google's suggestions ("real estate marketing", "digital marketing for
 * real estate developers") and the five sub-pages. The studio is not called a marketing agency or company, and
 * the Arabic avoids "شركة تسويق عقاري", which reads as a property broker.
 *
 * The projects are the 14 websites and the services presentation the page already listed, three to a row, each
 * card opening the same link as before (a new tab). They keep the page's earlier card design, dark with the name
 * and turning orange on hover, which the owner prefers to pictures (14 Dec), so no card has an `image`.
 *
 * No timings or prices, as on the other core pages. The Arabic is new and has not had a native review yet
 * (see ARABIC.md).
 */

const miamiArticle = "/blog/build-pre-construction-condo-marketing-strategy-miami";
const renders = servicePath("3d-visualization");
const films = threeDVisualizationSubServicePath("cinematics");
const branding = servicePath("branding");
const digital = brandingMarketingSubServicePath("marketing", "digital-marketing");
const web = brandingMarketingSubServicePath("marketing", "web-development");
const tv = "/services/marketing/tv-commercials-and-advertisements";

/** Project cards: the link each one opens. */
const work = {
  faisalTown: { href: "https://faisaltowngroup.com/" },
  faisalHeights: { href: "https://faisalheights.com/" },
  unionTower: { href: "https://uniontower.mimar.live/" },
  alAshraf: { href: "https://al-ashraf.mimar.live/" },
  parkOne: { href: "https://parkone.com.pk/" },
  serene: { href: "https://serenetower.com/" },
  orchardLake: { href: "https://olfislamabad.mimar.live/" },
  sunsetOasis: { href: "https://sunset-oasis-resort.online/" },
  azure: { href: "https://azure-retreat.online/" },
  garden: { href: "https://garden.mimar.live/" },
  aurum: { href: "https://aurumone.com.pk/" },
  deca: { href: "https://deca-properties.online/" },
  faisalJewels: { href: "https://faisaljewel.mimar.live/" },
  residences360: { href: "https://hajvairydevelopers.com/" },
  presentation: { href: "https://docs.google.com/presentation/d/1z758oMhEgGaUf_Z__rUhyeg3OH_wFFDZ5gvfS8tx9tY/edit" },
};

const en: CoreServiceCopy = {
  tiles: {
    eyebrow: "Services",
    heading: ["What we make.", "Campaigns, websites and commercials."],
    body: "Each of our marketing services has its own page below: a digital marketing strategy with email, PPC and content marketing, social media marketing on platforms like Facebook and YouTube, custom and WordPress web development, SEO for search engine ranking, and TV commercials and real estate showreels.",
  },
  process: {
    eyebrow: "Our process",
    heading: ["How we run a campaign.", "From target audience to results."],
    moreLinkText: "How to build a pre-construction condo marketing strategy.",
    moreLinkHref: miamiArticle,
  },
  oneStudio: {
    eyebrow: "One studio",
    heading: ["One studio, render to campaign.", "Visuals, brand and marketing together."],
    body: [
      "Renders and animations only sell a project if the right people see them. We plan the campaign around the same visual assets we produce, from ",
      { text: "3D renders", href: renders },
      " and ",
      { text: "cinematic films", href: films },
      " to your ",
      { text: "brand identity", href: branding },
      ", so the website, ads and TV commercial match.",
    ],
    steps: [
      { label: "Branding", href: branding },
      { label: "3D renders", href: renders },
      { label: "Websites", href: web },
      { label: "Campaigns", href: digital },
      { label: "TV commercials", href: tv },
    ],
  },
  sectors: {
    eyebrow: "Who we work with",
    heading: ["Who we market for.", "Developers, architects and interior designers."],
    items: [
      ["Real estate developers", "Marketing for real estate developers launching off-plan and pre-construction projects: website, social media, search and launch videos."],
      ["Architects", "Digital marketing for architecture practices that want their work to be found by clients."],
      ["Interior designers", "Social media and web content that shows finished and proposed interiors."],
    ],
  },
  projects: {
    eyebrow: "Projects",
    heading: ["Marketing projects.", "Real estate websites we built."],
    captions: [],
    tours: [
      { ...work.faisalTown, name: "Faisal Town", caption: "Website" },
      { ...work.faisalHeights, name: "Faisal Heights", caption: "Website" },
      { ...work.unionTower, name: "Union Tower", caption: "Website" },
      { ...work.alAshraf, name: "Al Ashraf", caption: "Website" },
      { ...work.parkOne, name: "Park One", caption: "Website" },
      { ...work.serene, name: "Serene Towers", caption: "Website" },
      { ...work.orchardLake, name: "Orchard Lake Farmhouses", caption: "Website" },
      { ...work.sunsetOasis, name: "Sunset Oasis", caption: "Website" },
      { ...work.azure, name: "Azure", caption: "Website" },
      { ...work.garden, name: "Garden Residences", caption: "Website" },
      { ...work.aurum, name: "Aurum One", caption: "Website" },
      { ...work.deca, name: "Deca Properties", caption: "Website" },
      { ...work.faisalJewels, name: "Faisal Jewels", caption: "Website" },
      { ...work.residences360, name: "360 Residences", caption: "Website" },
      { ...work.presentation, name: "Digital Marketing Services", caption: "Services presentation" },
    ],
    more: [],
  },
  regions: { heading: "Where we work" },
  cta: {
    heading: ["Launching a project?", "Let’s market it."],
    body: "Tell us about the project and who it is for, and we will plan the channels and the content.",
  },
  faqLinks: {
    1: [{ text: "Brand identity", href: branding }],
    2: [{ text: "Web development", href: web }],
  },
};

const ar: CoreServiceCopy = {
  tiles: {
    eyebrow: "الخدمات",
    heading: ["ما الذي نقدّمه.", "حملات ومواقع وإعلانات."],
    body: "لكل خدمة من خدمات التسويق صفحتها الخاصة أدناه: استراتيجية التسويق الرقمي مع البريد الإلكتروني والإعلانات المدفوعة وتسويق المحتوى، والتسويق عبر وسائل التواصل الاجتماعي، وتصميم موقع عقاري مخصص أو بنظام ووردبريس، وتحسين محركات البحث، والإعلانات التلفزيونية وعروض المشاريع المصورة.",
  },
  process: {
    eyebrow: "مراحل العمل",
    heading: ["كيف ندير الحملة.", "من الجمهور المستهدف إلى النتائج."],
    moreLinkText: "كيف تبني استراتيجية تسويق للشقق قيد الإنشاء.",
    moreLinkHref: miamiArticle,
  },
  oneStudio: {
    eyebrow: "استوديو واحد",
    heading: ["استوديو واحد من الرندر إلى الحملة.", "المرئيات والهوية والتسويق معاً."],
    body: [
      "لا تبيع الرندرات والرسوم المتحركة المشروع إلا إذا شاهدها الأشخاص المناسبون. نخطط للحملة حول العناصر البصرية ذاتها التي ننتجها، من ",
      { text: "الرندرات", href: renders },
      " و",
      { text: "الأفلام السينمائية", href: films },
      " إلى ",
      { text: "هويتك التجارية", href: branding },
      "، لتتطابق المواقع والإعلانات.",
    ],
    steps: [
      { label: "الهوية التجارية", href: branding },
      { label: "الرندرات", href: renders },
      { label: "المواقع", href: web },
      { label: "الحملات", href: digital },
      { label: "الإعلانات التلفزيونية", href: tv },
    ],
  },
  sectors: {
    eyebrow: "عملاؤنا",
    heading: ["لمن نقدّم التسويق.", "المطورون والمعماريون ومصممو الديكور."],
    items: [
      ["المطورون العقاريون", "تسويق المشاريع العقارية للمطورين عند إطلاق مشاريع البيع على الخارطة: الموقع ووسائل التواصل والبحث وفيديو الإطلاق."],
      ["المكاتب المعمارية", "تسويق رقمي للمكاتب المعمارية التي تريد أن يصل العملاء إلى أعمالها."],
      ["مصممو الديكور", "محتوى لوسائل التواصل والموقع يعرض التصاميم الداخلية المنفذة والمقترحة."],
    ],
  },
  projects: {
    eyebrow: "المشاريع",
    heading: ["مشاريع التسويق.", "مواقع عقارية صممناها."],
    captions: [],
    tours: [
      { ...work.faisalTown, name: "فيصل تاون", caption: "موقع إلكتروني" },
      { ...work.faisalHeights, name: "فيصل هايتس", caption: "موقع إلكتروني" },
      { ...work.unionTower, name: "يونيون تاور", caption: "موقع إلكتروني" },
      { ...work.alAshraf, name: "الأشرف", caption: "موقع إلكتروني" },
      { ...work.parkOne, name: "بارك ون", caption: "موقع إلكتروني" },
      { ...work.serene, name: "سيرين تاورز", caption: "موقع إلكتروني" },
      { ...work.orchardLake, name: "أورتشارد ليك فارم هاوسز", caption: "موقع إلكتروني" },
      { ...work.sunsetOasis, name: "صن ست أويسس", caption: "موقع إلكتروني" },
      { ...work.azure, name: "أزور", caption: "موقع إلكتروني" },
      { ...work.garden, name: "ذا جاردن ريزيدنسز", caption: "موقع إلكتروني" },
      { ...work.aurum, name: "أوروم ون", caption: "موقع إلكتروني" },
      { ...work.deca, name: "ديكا بروبرتيز", caption: "موقع إلكتروني" },
      { ...work.faisalJewels, name: "فيصل جويلز", caption: "موقع إلكتروني" },
      { ...work.residences360, name: "360 ريزيدنسز", caption: "موقع إلكتروني" },
      { ...work.presentation, name: "خدمات التسويق الرقمي", caption: "عرض تقديمي للخدمات" },
    ],
    more: [],
  },
  regions: { heading: "أين نعمل" },
  cta: {
    heading: ["تطلق مشروعاً جديداً؟", "لنسوّقه معاً."],
    body: "أخبرنا عن المشروع ومن يستهدف، ونخطط للقنوات والمحتوى.",
  },
  faqLinks: {
    1: [{ text: "الهوية التجارية", href: branding }],
    2: [{ text: "تطوير المواقع الإلكترونية", href: web }],
  },
};

export const marketingCopy: Record<Locale, CoreServiceCopy> = { en, ar };
