import type { Locale } from "@/i18n/config";
import { regions } from "@/lib/regions";
import { servicePath } from "@/lib/service-details";
import { threeDVisualizationSubServicePath } from "@/lib/three-d-visualization-sub-services";

/**
 * Section copy for /3d-visualization-services-uae/ and its /ar twin: the headings, process, project captions and
 * closing blocks that the shared RegionLanding does not carry. Content plan v2 (14 Dec 2026, approved by the
 * owner for a local build). The page follows the design of the five core service pages; the other four country
 * pages keep the shared template. The H1, hero line, market paragraph, six reasons, FAQs, key facts and the
 * submission-format line stay in src/lib/regions.ts (and src/lib/ar/regions.ar.ts) because the JSON-LD and
 * llms.txt read them from there.
 *
 * Words come from the consultant's Deliverables 5, 9, 10 and 11 and from the searches Search Console shows for this
 * page ("3D visualization / rendering company in Dubai"). No prices, and no timings beyond the ones the page
 * already gave. The lighting section describes what the renders show; it claims no sun-path or material study.
 * The Arabic has not had a native review yet (see ARABIC.md).
 */

type Heading = readonly [string, string];

export type UaeCopy = {
  /** The line over the hero headline. Left out, the page shows "<city>, <country>". */
  hero?: { eyebrow: string };
  /** The four cells of the proof bar under the hero. Left out, the page shows the region's office, phone, currency and project count. */
  proof?: { label: string; value: string; tel?: boolean }[];
  /** The picture behind the dark key-facts band. */
  facts: { image: string; alt: string };
  /** The US page only: the label over the city rows and the button under them. */
  cities?: { eyebrow: string; heading: Heading; button: string };
  market: { eyebrow: string; heading: Heading; image: string; imageAlt: string; /** The image is a drawing on white: shown whole, not cropped. */ drawing?: boolean };
  light: { eyebrow: string; heading: Heading; body: string; items: { title: string; text: string; image: string; alt: string }[] };
  process: { eyebrow: string; heading: Heading; steps: [string, string][]; image: string; imageAlt: string; moreLinkText: string; moreLinkHref: string };
  oneStudio: { eyebrow: string; heading: Heading; body: string; steps: { label: string; href?: string }[] };
  projects: {
    eyebrow: string;
    heading: Heading;
    body: string;
    /** Per project slug: what the render set contains, and the alt text of its cover. */
    cards: Record<string, { caption: string; alt?: string }>;
    /** Link lines under the cards (a film, or other regions' work). */
    links: { text: string; href: string }[];
    /** A page with one project shows it as a row of its pictures, each card opening that project. */
    views?: { title: string; caption: string; image: string; alt: string }[];
    /** Further pictures after the project cards, each opening its project (the Middle East shows a second Amerat Park picture so the last row is full). */
    extra?: { slug: string; title: string; caption: string; image: string; alt: string }[];
  };
  sectors: { eyebrow: string; heading: Heading; items: [string, string][] };
  why: { eyebrow: string; heading: Heading };
  articles: { eyebrow: string; heading: readonly [string, string]; paths: string[] };
  testimonials: { eyebrow: string; heading: Heading };
  /** The Saudi page only, which has no client quotes yet: what a developer sends to get a price. */
  checklist?: { eyebrow: string; heading: Heading; items: [string, string][] };
  cta: { heading: Heading; body: string };
};

const render = servicePath("3d-visualization");
const films = threeDVisualizationSubServicePath("cinematics");
const design = servicePath("architectural-design");
const explorer = servicePath("property-explorer");
const branding = servicePath("branding");

/** The pages the "One studio" strip links to, shared by the four country pages. */
export const studioPaths = { render, films, design, explorer, branding };

const articlePaths = [
  "/blog/dubai-off-plan-real-estate-rendering-drives-pre-construction-sales",
  "/blog/what-real-estate-sales-collateral-do-developers-need-dubai-broker",
  "/blog/luxury-3d-rendering-uae-villa-waterfront-trends-abu-dhabi",
];
const processImage = "/projects/catalog/karma-trinity/image-7.webp";
const marketImage = "/projects/catalog/aark-residences/image-3.webp";
const lightImages = ["/projects/catalog/karma-trinity/image-6.webp", "/projects/catalog/aark-residences/image-2.webp", "/projects/catalog/divine-golf/image-3.webp"];

const en: UaeCopy = {
  facts: { image: "/projects/catalog/karma-trinity/image-5.webp", alt: "Karma Trinity, Dubai: aerial 3D render of the terraced tower and its pools, by Mimar Studios" },
  market: { eyebrow: "UAE market", heading: ["Off-Plan Real Estate Marketing", "& Glass-Facade Sunlight Studies"], image: marketImage, imageAlt: "Aark Residences, Dubai: 3D render of the glass facade and balconies, by Mimar Studios" },
  light: {
    eyebrow: "Light and material",
    heading: ["Rendered for Dubai light.", "Glass, shade and evening."],
    body: "Facades are rendered at the times of day buyers will see them, so glazing, reflections and shade read as they will on site. Stone, metal, timber and planting follow your material direction, so finishes can be compared before anything is ordered.",
    items: [
      { title: "Sunset", text: "Karma Trinity’s terraces, looking towards the Burj Khalifa.", image: lightImages[0], alt: "Karma Trinity, Dubai: 3D render of the terraces at sunset with the Burj Khalifa, by Mimar Studios" },
      { title: "Dusk", text: "Aark Residences from the street, with the terraces lit.", image: lightImages[1], alt: "Aark Residences, Dubai: 3D render of the building at dusk from the street, by Mimar Studios" },
      { title: "Through the day", text: "Divine Golf beside the fairway, the park and the lake, from afternoon to night.", image: lightImages[2], alt: "Divine Golf, Dubai: 3D render of the apartment blocks across the lake in the evening, by Mimar Studios" },
    ],
  },
  process: {
    eyebrow: "Our process",
    heading: ["How we work.", "From drawings to delivery."],
    steps: [
      ["Brief and drawings", "Send plans, elevations, a material direction and any references. If drawings are incomplete, we work from sketches."],
      ["Quote and NDA", "We return an itemised quote in AED. NDAs for unreleased developments are signed as standard."],
      ["Greyscale model and review", "We build the 3D model and share greyscale views, so camera angles and massing are agreed before materials and light."],
      ["Renders and final files", "We add materials, light and landscape, revise with you and deliver the final files for brochures, sales galleries and listings."],
    ],
    image: processImage,
    imageAlt: "Karma Trinity, Dubai: 3D render of the terraced facade at dusk, by Mimar Studios",
    moreLinkText: "How Dubai off-plan rendering drives pre-construction sales.",
    moreLinkHref: articlePaths[0],
  },
  oneStudio: {
    eyebrow: "One studio",
    heading: ["One studio, drawing to launch.", "Design, 3D and marketing together."],
    body: "Architectural visualization is one part of an off-plan launch. The same studio can design the building, render it, build the sales tools and plan the brand and campaign around them.",
    steps: [
      { label: "Architectural design", href: design },
      { label: "3D renders", href: render },
      { label: "Films", href: films },
      { label: "Sales tools", href: explorer },
      { label: "Branding and marketing", href: branding },
    ],
  },
  projects: {
    eyebrow: "Featured architectural developments in UAE",
    heading: ["Six Dubai developments.", "Open any to see the full render set."],
    body: "Our architectural visualization work, as a 3D visualizer in the UAE, includes these six developments in Dubai.",
    cards: {
      "aark-residences": { caption: "Street at dusk, balconies up close and the rooftop pool terrace with the Dubai skyline.", alt: "Aark Residences, Dubai: 3D render of the rooftop pool terrace and skyline, by Mimar Studios" },
      "amer-al-ghurair": { caption: "Towers around a landscaped pool, the indoor pool and gym, and aerial views.", alt: "Amer Al Ghurair, Dubai: 3D render of apartment towers behind a landscaped pool, by Mimar Studios" },
      "divine-golf": { caption: "Exteriors through a full day beside a golf course.", alt: "Divine Golf, Dubai: 3D exterior render of apartment blocks beside a golf course, by Mimar Studios" },
      "divine-residencia": { caption: "The street view, the pool deck from above and the balconies up close.", alt: "Divine Residencia, Dubai: 3D exterior render of the apartment building from the street, by Mimar Studios" },
      "h-and-s": { caption: "A curved façade from four viewpoints, by day and by night.", alt: "H&S, Dubai: 3D night render of the curved façade from the street, by Mimar Studios" },
      "karma-trinity": { caption: "Exteriors, lobby, apartments, pool, gym and splash pad.", alt: "Karma Trinity, Dubai: aerial 3D render of the terraced tower and its pools, by Mimar Studios" },
    },
    links: [
      { text: "Watch the Amer Al Ghurair walkthrough", href: films },
      { text: "More Gulf work: NANA 222 in Riyadh on the Saudi Arabia page", href: regions.saudiArabia.path },
    ],
  },
  sectors: {
    eyebrow: "Who we work with",
    heading: ["Who we visualize for.", "Developers, architects and sales teams."],
    items: [
      ["Real estate developers", "Real estate 3D rendering for off-plan launches in Dubai and Abu Dhabi: stills, a walkthrough and sales tools before construction."],
      ["Architects and interior designers", "3D interior and exterior visualization of a design, for client sign-off and investor presentations."],
      ["Brokers and sales teams", "Brochure images, web tours and sales-gallery screens that show a unit not yet built."],
    ],
  },
  why: { eyebrow: "Why UAE developers choose Mimar Studios", heading: ["Why developers choose us.", "Things you can check."] },
  articles: { eyebrow: "From the blog", heading: ["UAE reading.", "Guides for developers."], paths: articlePaths },
  testimonials: { eyebrow: "Testimonials", heading: ["What UAE", "clients say."] },
  cta: {
    heading: ["Launching in Dubai or Abu Dhabi?", "Let’s plan the visuals."],
    body: "Send the drawings and your launch date. We will return an itemised quote in AED for our 3D visualization services.",
  },
};

const ar: UaeCopy = {
  facts: { image: "/projects/catalog/karma-trinity/image-5.webp", alt: "كارما ترينيتي، دبي: رندر جوي للبرج المدرّج ومسابحه، من استوديوهات معمار" },
  market: { eyebrow: "سوق الإمارات", heading: ["تسويق العقارات على الخارطة", "ورندر الواجهات الزجاجية بضوء الشمس الطبيعي"], image: marketImage, imageAlt: "آرك ريزيدنسز، دبي: رندر للواجهة الزجاجية والشرفات، من استوديوهات معمار" },
  light: {
    eyebrow: "الضوء والخامة",
    heading: ["رندر يناسب ضوء دبي.", "الزجاج والظل والمساء."],
    body: "نُظهر الواجهات في أوقات النهار التي سيراها فيها المشترون، فتبدو الواجهات الزجاجية والانعكاسات والظلال كما ستكون في الموقع. ويتبع الحجر والمعدن والخشب والزراعة توجّه الخامات الذي تحدده، فتقارن التشطيبات قبل طلب أي شيء.",
    items: [
      { title: "الغروب", text: "تراسات كارما ترينيتي باتجاه برج خليفة.", image: lightImages[0], alt: "كارما ترينيتي، دبي: رندر للتراسات وقت الغروب مع برج خليفة، من استوديوهات معمار" },
      { title: "الغسق", text: "آرك ريزيدنسز من الشارع والتراسات مضاءة.", image: lightImages[1], alt: "آرك ريزيدنسز، دبي: رندر للمبنى وقت الغسق من الشارع، من استوديوهات معمار" },
      { title: "على مدار اليوم", text: "ديفاين جولف بجوار ملعب الغولف والحديقة والبحيرة، من العصر حتى الليل.", image: lightImages[2], alt: "ديفاين جولف، دبي: رندر للمباني السكنية عبر البحيرة مساءً، من استوديوهات معمار" },
    ],
  },
  process: {
    eyebrow: "مراحل العمل",
    heading: ["كيف نعمل.", "من المخططات إلى التسليم."],
    steps: [
      ["الإحاطة والمخططات", "أرسل المخططات والواجهات وتوجّه الخامات وأي مراجع. وإذا كانت المخططات غير مكتملة نعمل من الرسومات الأولية."],
      ["عرض السعر واتفاقية السرية", "نرسل عرض سعر مفصلاً بالدرهم الإماراتي. ونوقّع اتفاقيات عدم الإفصاح للمشاريع غير المعلنة."],
      ["النموذج الأولي والمراجعة", "نبني النموذج ثلاثي الأبعاد ونشارك مشاهد رمادية، فتُعتمد زوايا الكاميرا والكتل قبل الخامات والإضاءة."],
      ["الرندرات والملفات النهائية", "نضيف الخامات والإضاءة وتنسيق الموقع، ونعدّل معك، ثم نسلّم الملفات النهائية للكتيبات وصالات البيع والإعلانات."],
    ],
    image: processImage,
    imageAlt: "كارما ترينيتي، دبي: رندر ثلاثي الأبعاد للواجهة المدرّجة وقت الغسق، من استوديوهات معمار",
    moreLinkText: "كيف يدفع رندر المشاريع على الخارطة في دبي المبيعات المبكرة.",
    moreLinkHref: articlePaths[0],
  },
  oneStudio: {
    eyebrow: "استوديو واحد",
    heading: ["استوديو واحد من المخطط إلى الإطلاق.", "التصميم والتصور والتسويق معاً."],
    body: "التصور المعماري جزء من إطلاق مشروع على الخارطة. ويمكن للاستوديو نفسه تصميم المبنى وإنتاج رندراته وبناء أدوات البيع والتخطيط للهوية والحملة حولها.",
    steps: [
      { label: "التصميم المعماري", href: design },
      { label: "الرندرات", href: render },
      { label: "الأفلام", href: films },
      { label: "أدوات البيع", href: explorer },
      { label: "الهوية والتسويق", href: branding },
    ],
  },
  projects: {
    eyebrow: "مشاريع معمارية مميزة في الإمارات",
    heading: ["ستة مشاريع في دبي.", "افتح أي مشروع لمشاهدة رندراته كاملة."],
    body: "من أعمالنا في التصور المعماري ثلاثي الأبعاد في الإمارات هذه المشاريع الستة في دبي.",
    cards: {
      "aark-residences": { caption: "الشارع وقت الغسق، والشرفات عن قرب، وتراس المسبح على السطح مع أفق دبي.", alt: "آرك ريزيدنسز، دبي: رندر لتراس المسبح على السطح مع أفق المدينة، من استوديوهات معمار" },
      "amer-al-ghurair": { caption: "أبراج حول مسبح محاط بالزراعة، والمسبح الداخلي والنادي الرياضي، ولقطات جوية.", alt: "عامر الغرير، دبي: رندر لأبراج سكنية خلف مسبح محاط بالزراعة، من استوديوهات معمار" },
      "divine-golf": { caption: "واجهات خارجية على مدار اليوم بجوار ملعب غولف.", alt: "ديفاين جولف، دبي: رندر خارجي لمبانٍ سكنية بجوار ملعب غولف، من استوديوهات معمار" },
      "divine-residencia": { caption: "المشهد من الشارع، وسطح المسبح من الأعلى، والشرفات عن قرب.", alt: "ديفاين ريزيدنسيا، دبي: رندر خارجي للمبنى السكني من الشارع، من استوديوهات معمار" },
      "h-and-s": { caption: "واجهة منحنية من أربع زوايا، نهاراً وليلاً.", alt: "إتش أند إس، دبي: رندر ليلي للواجهة المنحنية من الشارع، من استوديوهات معمار" },
      "karma-trinity": { caption: "الواجهات والردهة والشقق والمسبح والنادي ومنطقة ألعاب الماء.", alt: "كارما ترينيتي، دبي: رندر جوي للبرج المدرّج ومسابحه، من استوديوهات معمار" },
    },
    links: [
      { text: "شاهد جولة عامر الغرير السينمائية", href: films },
      { text: "مزيد من أعمالنا في الخليج: نانا 222 في الرياض على صفحة السعودية", href: regions.saudiArabia.path },
    ],
  },
  sectors: {
    eyebrow: "عملاؤنا",
    heading: ["لمن نقدّم التصور.", "المطورون والمعماريون وفرق المبيعات."],
    items: [
      ["المطورون العقاريون", "رندر عقاري ثلاثي الأبعاد لإطلاق مشاريع على الخارطة في دبي وأبوظبي: صور وجولة سينمائية وأدوات بيع قبل البناء."],
      ["المعماريون ومصممو الديكور", "تصور داخلي وخارجي للتصميم لاعتماد العميل وعروض المستثمرين."],
      ["الوسطاء وفرق المبيعات", "صور للكتيبات وجولات إلكترونية وشاشات لصالات البيع تعرض وحدة لم تُبنَ بعد."],
    ],
  },
  why: { eyebrow: "لماذا يختار مطورو الإمارات استوديوهات معمار", heading: ["لماذا يختارنا المطورون.", "نقاط يمكنك التحقق منها."] },
  articles: { eyebrow: "من المدونة", heading: ["مقالات عن الإمارات.", "أدلة للمطورين."], paths: articlePaths },
  testimonials: { eyebrow: "آراء العملاء", heading: ["ماذا يقول", "عملاؤنا في الإمارات."] },
  cta: {
    heading: ["تطلق مشروعاً في دبي أو أبوظبي؟", "لنخطط للمرئيات معاً."],
    body: "أرسل المخططات وموعد الإطلاق، ونرسل لك عرض سعر مفصلاً بالدرهم الإماراتي لخدمات التصور ثلاثي الأبعاد.",
  },
};

export const uaeCopy: Record<Locale, UaeCopy> = { en, ar };
