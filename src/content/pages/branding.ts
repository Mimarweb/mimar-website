import type { Locale } from "@/i18n/config";
import type { CoreServiceCopy } from "@/content/pages/architectural-design";
import { servicePath } from "@/lib/service-details";
import { brandingMarketingSubServicePath } from "@/lib/branding-marketing-sub-services";
import { threeDVisualizationSubServicePath } from "@/lib/three-d-visualization-sub-services";

/**
 * Extra copy for /services/branding/ and its /ar twin: the section headings, the "Who it is for" rows, the
 * project cards and the closing call to action that the shared ServiceDetailView does not carry. Content plan
 * v5 (11 Dec 2026, approved by the owner for a local build). The page has the same sections, order and design
 * as the other core pages. The hero line, process steps, included list and FAQs live in the service record
 * (src/lib/service-details.ts and src/lib/ar/service-details.ar.ts) because the Service and FAQ JSON-LD read
 * them from there.
 *
 * No deliverable covers this page, so the words come from the page's Search Console queries ("branding
 * services", "branding solutions", "corporate branding solutions", "branding services in islamabad"), Google's
 * suggestions ("real estate branding", "real estate brand guidelines") and People also ask ("What is real
 * estate branding?"). Every term of the old page is kept.
 *
 * The projects are the studio's nine brand books and brochures, three to a row, each card opening its flipbook
 * (fliphtml5, a new tab, all nine checked 11 Dec). No line of text under the cards (owner, 14 Dec). Five cards
 * use pictures from the sub-pages' galleries (public/service-media/branding/); Aark, Trinity, Oak Square and
 * PIPE ’22 have no picture there, so they use their flipbook's own cover (480px wide, in flipbook-covers/,
 * downloaded 14 Dec with the owner's OK). Bahria Town has no flipbook, so it is not on this page; its work
 * stays on the Branding Collateral page. The file "aark-developers-brand-identity" shows the DECA Properties
 * stationery, so it is Deca's card picture.
 *
 * No timings or prices, as on the other core pages. The Arabic is new and has not had a native review yet
 * (see ARABIC.md); the project names are written as they are spoken.
 */

const brandTrustArticle = "/blog/real-estate-developer-brand-identity-building-buyer-trust-for-off-plan-launches";
const brandVsCompanyArticle = "/blog/brand-vs-company";
const collateral = brandingMarketingSubServicePath("branding", "branding-collateral");
const stationery = brandingMarketingSubServicePath("branding", "stationery");
const marketingCollateral = brandingMarketingSubServicePath("branding", "marketing-collateral");
const prints = servicePath("interactive-prints");
const flipbook = (code: string) => `https://online.fliphtml5.com/lutjp/${code}/`;
const media = (folder: string, name: string) => `/service-media/branding/${folder}/${name}.webp`;
const cover = (name: string) => `/service-media/branding/flipbook-covers/${name}.webp`;

/** Project cards: the picture and the flipbook it opens. */
const work = {
  olivia: { href: flipbook("rcen"), image: media("branding-collateral", "olivia-residences-brand-book") },
  // The file is named "aark-developers" but the picture is the DECA Properties stationery.
  deca: { href: flipbook("dbnp"), image: media("branding-collateral", "aark-developers-brand-identity") },
  aark: { href: flipbook("zphp"), image: cover("aark-residences-brand-manual"), position: "50% 75%" },
  serene: { href: flipbook("nkfm"), image: media("marketing-collateral", "serene-tower-marketing-collateral") },
  aurum: { href: flipbook("biyq"), image: media("marketing-collateral", "aurum-one-marketing-collateral") },
  beverly: { href: flipbook("knih"), image: media("marketing-collateral", "beverly-hills-marketing-collateral") },
  trinity: { href: flipbook("ucky"), image: cover("trinity-residences-brochure") },
  oak: { href: flipbook("seox"), image: cover("oak-square-brochure") },
  pipe: { href: flipbook("amay"), image: cover("pipe-22-brochure") },
};

const en: CoreServiceCopy = {
  tiles: {
    eyebrow: "Services",
    heading: ["What we make.", "Identity, stationery and collateral."],
    body: "Each of our corporate branding solutions has its own page below: a brand identity system for the company or the project, corporate stationery, and the marketing and launch collateral for a project. We offer brand identity services and brand design services for branding in Pakistan, the UAE and the wider Gulf.",
  },
  process: {
    eyebrow: "Our process",
    heading: ["How we build a brand.", "From research to launch material."],
    moreLinkText: "How developers build buyer trust with brand identity.",
    moreLinkHref: brandTrustArticle,
  },
  oneStudio: {
    eyebrow: "One studio",
    heading: ["One studio, logo to launch.", "Brand, renders and campaign together."],
    body: [
      "Mimar Studios also designs buildings and makes ",
      { text: "renders", href: servicePath("3d-visualization") },
      " and ",
      { text: "cinematic films", href: threeDVisualizationSubServicePath("cinematics") },
      ", so the brochure, hoardings and website can use images made for your project, in your brand’s colours and type. The same brand carries into ",
      { text: "interactive prints", href: prints },
      " that open a 3D model on a phone, and into the ",
      { text: "marketing", href: servicePath("marketing") },
      " campaign. Each of our branding services is quoted according to what the project needs.",
    ],
    steps: [
      { label: "Branding collateral", href: collateral },
      { label: "Renders", href: servicePath("3d-visualization") },
      { label: "Brochures and hoardings", href: marketingCollateral },
      { label: "Interactive prints", href: prints },
      { label: "Marketing", href: servicePath("marketing") },
    ],
  },
  sectors: {
    eyebrow: "Who it is for",
    heading: ["Who we brand for.", "Developers, hospitality and design firms."],
    items: [
      ["Real estate developers", "Corporate branding for the company and a brand for each project: name, logo, brand manual, and the brochures, hoardings and sales collateral for the launch."],
      ["Hotels and resorts", "A visual identity, signage and printed material for hospitality projects."],
      ["Architects and interior designers", "A studio identity, stationery and presentation templates for design practices."],
    ],
  },
  projects: {
    eyebrow: "Our work",
    heading: ["Branding projects.", "Real estate branding examples."],
    captions: [],
    tours: [
      { ...work.olivia, name: "Olivia Residences", caption: "Brand identity and brand book", alt: "Olivia Residences brand book by Mimar Studios" },
      { ...work.deca, name: "Deca Properties", caption: "Brand manual", alt: "Deca Properties stationery and brand identity by Mimar Studios" },
      { ...work.aark, name: "Aark Residences", caption: "Brand manual", alt: "Aark Residences brand manual by Mimar Studios" },
      { ...work.serene, name: "Serene Towers", caption: "Identity, stationery and real estate project brochure", alt: "Serene Towers billboard and brand identity by Mimar Studios" },
      { ...work.aurum, name: "Aurum One", caption: "Marketing collateral and real estate project brochure", alt: "Aurum One real estate project brochure by Mimar Studios" },
      { ...work.beverly, name: "Beverly Hills Resorts", caption: "Real estate project brochure and collateral", alt: "Beverly Hills Resorts standees and marketing collateral by Mimar Studios" },
      { ...work.trinity, name: "Trinity Residences", caption: "Real estate project brochure", alt: "Trinity Residences real estate project brochure by Mimar Studios" },
      { ...work.oak, name: "Oak Square", caption: "Real estate project brochure", alt: "Oak Square real estate project brochure by Mimar Studios" },
      { ...work.pipe, name: "PIPE ’22", caption: "Real estate project brochure", alt: "PIPE ’22 property expo brochure by Mimar Studios" },
    ],
    more: [],
  },
  regions: { heading: "Where we work" },
  cta: {
    heading: ["Launching a project?", "Let’s build its brand."],
    body: "Tell us about the project and what you need, from a full brand identity to a launch brochure. From our studio we offer branding services in Islamabad and across Pakistan and the Gulf, and we will reply with a quote.",
  },
  faqLinks: {
    0: [
      { text: "corporate stationery", href: stationery },
      { text: "marketing collateral", href: marketingCollateral },
    ],
    1: [
      { text: "Aark Residences", href: "/projects/aark-residences" },
      { text: "brand vs company", href: brandVsCompanyArticle },
    ],
  },
};

const ar: CoreServiceCopy = {
  tiles: {
    eyebrow: "الخدمات",
    heading: ["ما الذي نصممه.", "الهوية والقرطاسية والمواد التسويقية."],
    body: "لكل جزء من حلول الهوية التجارية صفحته الخاصة أدناه: نظام هوية بصرية للشركة أو للمشروع، والقرطاسية المؤسسية، والمواد التسويقية ومواد الإطلاق للمشروع. ونقدّم خدمات تصميم الهوية التجارية في باكستان والإمارات ودول الخليج.",
  },
  process: {
    eyebrow: "مراحل العمل",
    heading: ["كيف نبني الهوية.", "من البحث إلى مواد الإطلاق."],
    moreLinkText: "كيف يبني المطورون ثقة المشترين بالهوية التجارية.",
    moreLinkHref: brandTrustArticle,
  },
  oneStudio: {
    eyebrow: "استوديو واحد",
    heading: ["استوديو واحد من الشعار إلى الإطلاق.", "الهوية والرندر والحملة معاً."],
    body: [
      "تصمم استوديوهات معمار المباني وتنتج ",
      { text: "الرندر", href: servicePath("3d-visualization") },
      " و",
      { text: "الأفلام السينمائية", href: threeDVisualizationSubServicePath("cinematics") },
      " أيضاً، لذلك يمكن أن تستخدم الكتيبات واللوحات الإعلانية والموقع صوراً مُعدّة لمشروعك بألوان هويتك وخطوطها. وتمتد الهوية نفسها إلى ",
      { text: "المطبوعات التفاعلية", href: prints },
      " التي تفتح نموذجاً ثلاثي الأبعاد على الهاتف، وإلى حملة ",
      { text: "التسويق", href: servicePath("marketing") },
      ". ويُحدَّد سعر كل خدمة من خدمات الهوية التجارية حسب احتياج المشروع.",
    ],
    steps: [
      { label: "المواد المطبوعة للهوية التجارية", href: collateral },
      { label: "الرندر", href: servicePath("3d-visualization") },
      { label: "الكتيبات واللوحات الإعلانية", href: marketingCollateral },
      { label: "المطبوعات التفاعلية", href: prints },
      { label: "التسويق", href: servicePath("marketing") },
    ],
  },
  sectors: {
    eyebrow: "لمن نعمل",
    heading: ["لمن نصمم الهوية.", "المطورون والضيافة ومكاتب التصميم."],
    items: [
      ["المطورون العقاريون", "هوية بصرية للشركة العقارية وهوية لكل مشروع عقاري: الاسم والشعار ودليل الهوية، والكتيبات واللوحات الإعلانية ومواد المبيعات للإطلاق."],
      ["الفنادق والمنتجعات", "هوية بصرية ولافتات ومواد مطبوعة لمشاريع الضيافة."],
      ["المعماريون ومصممو الديكور", "هوية للمكتب وقرطاسية وقوالب العروض التقديمية."],
    ],
  },
  projects: {
    eyebrow: "أعمالنا",
    heading: ["مشاريع الهوية التجارية.", "نماذج من الهوية التجارية العقارية."],
    captions: [],
    tours: [
      { ...work.olivia, name: "أوليفيا ريزيدنسز", caption: "هوية تجارية ودليل للهوية", alt: "دليل هوية أوليفيا ريزيدنسز من استوديوهات معمار" },
      { ...work.deca, name: "ديكا بروبرتيز", caption: "دليل الهوية التجارية", alt: "قرطاسية وهوية ديكا بروبرتيز من استوديوهات معمار" },
      { ...work.aark, name: "آرك ريزيدنسز", caption: "دليل الهوية التجارية", alt: "دليل الهوية التجارية لآرك ريزيدنسز من استوديوهات معمار" },
      { ...work.serene, name: "سيرين تاورز", caption: "هوية وقرطاسية وكتيب مشروع عقاري", alt: "لوحة إعلانية وهوية سيرين تاورز من استوديوهات معمار" },
      { ...work.aurum, name: "أوروم ون", caption: "مواد تسويقية وكتيب مشروع عقاري", alt: "كتيب مشروع أوروم ون العقاري من استوديوهات معمار" },
      { ...work.beverly, name: "بيفرلي هيلز ريزورتس", caption: "كتيب مشروع عقاري ومواد تسويقية", alt: "لوحات واقفة ومواد تسويقية لبيفرلي هيلز ريزورتس من استوديوهات معمار" },
      { ...work.trinity, name: "ترينيتي ريزيدنسز", caption: "كتيب مشروع عقاري", alt: "كتيب مشروع ترينيتي ريزيدنسز العقاري من استوديوهات معمار" },
      { ...work.oak, name: "أوك سكوير", caption: "كتيب مشروع عقاري", alt: "كتيب مشروع أوك سكوير العقاري من استوديوهات معمار" },
      { ...work.pipe, name: "PIPE ’22", caption: "كتيب مشروع عقاري", alt: "كتيب معرض PIPE ’22 العقاري من استوديوهات معمار" },
    ],
    more: [],
  },
  regions: { heading: "أين نعمل" },
  cta: {
    heading: ["تطلق مشروعاً جديداً؟", "لنبنِ هويته معاً."],
    body: "أخبرنا عن المشروع وما تحتاجه، من هوية تجارية كاملة إلى كتيب للإطلاق. نقدّم خدمات الهوية التجارية من استوديونا في إسلام آباد وفي باكستان والخليج، وسنرد عليك بعرض سعر.",
  },
  faqLinks: {
    0: [
      { text: "القرطاسية المؤسسية", href: stationery },
      { text: "المواد التسويقية", href: marketingCollateral },
    ],
    1: [
      { text: "آرك ريزيدنسز", href: "/projects/aark-residences" },
      { text: "العلامة التجارية مقابل الشركة", href: brandVsCompanyArticle },
    ],
  },
};

export const brandingCopy: Record<Locale, CoreServiceCopy> = { en, ar };
