import type { Locale } from "@/i18n/config";
import { studioPaths, type UaeCopy } from "@/content/pages/uae";

/**
 * Section copy for /3d-visualization-services-pakistan/ and its /ar twin, on the design of the UAE page (content
 * plan of 15 Dec 2026, approved by the owner for a local build). The H1, hero line, market paragraph, reasons, FAQs,
 * testimonials and key facts stay in src/lib/regions.ts and src/lib/ar/regions.ar.ts.
 *
 * All eight Pakistani projects are shown as picture cards, four to a row (owner decision, 15 Dec 2026). The
 * "fourteen countries" line of the old copy is gone: every page says 10+ countries. The Arabic has not had a native
 * review yet (see ARABIC.md).
 */

const { render, films, design, explorer, branding } = studioPaths;
const catalog = "/projects/catalog";
const articlePaths = [
  "/blog/3d-walkthrough-animation-pakistan-why-every-home-builder-needs-it",
  "/blog/commercial-plaza-3d-rendering-islamabad-modern-trends-developers",
  "/blog/how-to-deploy-an-interactive-master-plan-for-housing-society-launches-in",
];

const en: UaeCopy = {
  proof: [
    { label: "/ Studio", value: "Islamabad, NSTP, NUST" },
    { label: "/ Direct line", value: "+92 300 511 2990", tel: true },
    { label: "/ Quoted in", value: "PKR" },
    { label: "/ Projects here", value: "8 delivered" },
  ],
  facts: { image: `${catalog}/360-residences/image-3.webp`, alt: "360 Residences, Pakistan: aerial 3D render of the towers at sunset, by Mimar Studios" },
  market: {
    eyebrow: "Pakistan market",
    heading: ["Precision Architectural Rendering", "for Residential & Commercial Developments"],
    image: `${catalog}/faisal-hills/image-2.webp`,
    imageAlt: "Faisal Hills, Islamabad: 3D render of the central district, by Mimar Studios",
  },
  light: {
    eyebrow: "Masterplan to interior",
    heading: ["From masterplan", "to single room."],
    body: "Housing societies sell a plan, then a tower, then an interior. Our Pakistani work covers all three scales, so a project reads as one project, from the masterplan to the room.",
    items: [
      { title: "The plan at night", text: "Faisal Town II: lit ring roads around neighbourhoods that curve towards a central tower.", image: `${catalog}/faisal-town-ii/image-2.webp`, alt: "Faisal Town II, Islamabad: 3D render of the masterplan at night with lit ring roads, by Mimar Studios" },
      { title: "The tower and its balconies", text: "DHA Multan Highrise: a curved balcony with a glass balustrade, timber soffit and planters.", image: `${catalog}/dha-multan-highrise/image-3.webp`, alt: "DHA Multan Highrise: 3D render of a curved balcony with a glass balustrade and planters, by Mimar Studios" },
      { title: "The interior", text: "A café interior in Pakistan: a rust-coloured bench, round tables, bar stools and fluted timber walls.", image: `${catalog}/cafe-interior/image-3.webp`, alt: "Café interior, Pakistan: 3D render of the seating area with round tables and fluted timber walls, by Mimar Studios" },
    ],
  },
  process: {
    eyebrow: "Our process",
    heading: ["How we work.", "From drawings to delivery."],
    steps: [
      ["Brief and drawings", "Send plans, elevations, a material direction and any references, or bring them to the studio in Islamabad. If drawings are incomplete, we work from sketches."],
      ["Quote and NDA", "We return an itemised quote in PKR. NDAs for unreleased developments are signed as standard."],
      ["Greyscale model and review", "We build the 3D model and share greyscale views, so camera angles and massing are agreed before materials and light."],
      ["Renders and final files", "We add materials, light and landscape, revise with you and deliver final files for brochures, hoardings, listings and CDA, LDA or DHA submissions."],
    ],
    image: `${catalog}/hmr/image-2.webp`,
    imageAlt: "HMR, Karachi: 3D render of the waterfront towers and shoreline from above, by Mimar Studios",
    moreLinkText: "3D walkthrough animation in Pakistan: why every home builder needs it.",
    moreLinkHref: articlePaths[0],
  },
  oneStudio: {
    eyebrow: "One studio",
    heading: ["One studio, drawing to launch.", "Design, 3D and marketing together."],
    body: "A housing-society launch needs more than renders. The same studio can design the building, render it, build the sales tools and plan the brand and campaign around them, from hoarding to listing page.",
    steps: [
      { label: "Architectural design", href: design },
      { label: "3D renders", href: render },
      { label: "Films", href: films },
      { label: "Sales tools", href: explorer },
      { label: "Branding and marketing", href: branding },
    ],
  },
  projects: {
    eyebrow: "Featured architectural developments in Pakistan",
    heading: ["Developments across Pakistan.", "Open any to see the full render set."],
    body: "Our architectural visualization work as a 3D visualization company in Pakistan includes these eight projects, from masterplans to a café interior.",
    cards: {
      "faisal-town-ii": { caption: "The plan at night, the lake district, the golf course and the stadium." },
      "faisal-hills": { caption: "The plan in its landscape, the central district and the gateway boulevard." },
      hmr: { caption: "Waterfront towers from above, the promenade at sunset and the skyline at night." },
      "lake-city": { caption: "Towers by the lake and the rooftop terrace." },
      "dha-multan-highrise": { caption: "The podium at street level and a balcony close-up." },
      "aurum-one": { caption: "The atrium and the shopping promenade." },
      "360-residences": { caption: "Towers at dusk, an aerial at sunset, the night panorama and the rooftop pool." },
      "cafe-interior": { caption: "The coffee counter, the seating area and a moodboard." },
    },
    links: [{ text: "Watch the films", href: films }],
  },
  sectors: {
    eyebrow: "Who we work with",
    heading: ["Who we visualize for.", "Developers, architects and sales teams."],
    items: [
      ["Housing-society developers and builders", "3D rendering and walkthrough animation for launches in Islamabad, Lahore, Karachi and Multan: masterplans, towers and plazas before construction."],
      ["Architects and interior designers", "3D interior and exterior visualization of a design, for client sign-off and for CDA, LDA and DHA submissions."],
      ["Sales teams and brokers", "Brochure images, web tours, dual-screen presentations and sales-office screens that show a unit that is not yet built, including to buyers abroad."],
    ],
  },
  why: { eyebrow: "Why Pakistani developers choose Mimar Studios", heading: ["Why developers choose us.", "Things you can check."] },
  articles: { eyebrow: "From the blog", heading: ["Pakistan reading.", "Guides for developers."], paths: articlePaths },
  testimonials: { eyebrow: "Testimonials", heading: ["What Pakistan", "clients say."] },
  cta: {
    heading: ["Launching in Islamabad, Lahore or Karachi?", "Let’s plan the visuals."],
    body: "Send the drawings and your launch date. We will return an itemised quote in PKR for our 3D visualization services.",
  },
};

const ar: UaeCopy = {
  proof: [
    { label: "/ الاستوديو", value: "إسلام آباد، المجمع الوطني للعلوم والتكنولوجيا" },
    { label: "/ الخط المباشر", value: "+92 300 511 2990", tel: true },
    { label: "/ التسعير بعملة", value: "الروبية الباكستانية (PKR)" },
    { label: "/ مشاريعنا هنا", value: "8 مشاريع منجزة" },
  ],
  facts: { image: `${catalog}/360-residences/image-3.webp`, alt: "360 ريزيدنسز، باكستان: رندر جوي للأبراج عند الغروب، من استوديوهات معمار" },
  market: {
    eyebrow: "السوق الباكستاني",
    heading: ["رندر معماري دقيق", "للمشاريع السكنية والتجارية"],
    image: `${catalog}/faisal-hills/image-2.webp`,
    imageAlt: "فيصل هيلز، إسلام آباد: رندر للمنطقة المركزية، من استوديوهات معمار",
  },
  light: {
    eyebrow: "من المخطط العام إلى الداخل",
    heading: ["من المخطط العام", "إلى الغرفة الواحدة."],
    body: "تبيع المجمعات السكنية مخططاً ثم برجاً ثم مساحة داخلية. تغطي أعمالنا في باكستان المقاييس الثلاثة، فيظهر المشروع كياناً واحداً من المخطط العام حتى الغرفة.",
    items: [
      { title: "المخطط ليلاً", text: "فيصل تاون 2: طرق دائرية مضاءة حول أحياء تنحني نحو برج مركزي.", image: `${catalog}/faisal-town-ii/image-2.webp`, alt: "فيصل تاون 2، إسلام آباد: رندر للمخطط العام ليلاً بطرق دائرية مضاءة، من استوديوهات معمار" },
      { title: "البرج وشرفاته", text: "برج دي إتش إيه ملتان: شرفة منحنية بحاجز زجاجي وسقف خشبي وأحواض نباتات.", image: `${catalog}/dha-multan-highrise/image-3.webp`, alt: "برج دي إتش إيه ملتان: رندر لشرفة منحنية بحاجز زجاجي وأحواض نباتات، من استوديوهات معمار" },
      { title: "التصميم الداخلي", text: "مقهى في باكستان: مقعد بلون الصدأ وطاولات مستديرة ومقاعد مرتفعة وجدران خشبية مخددة.", image: `${catalog}/cafe-interior/image-3.webp`, alt: "مقهى في باكستان: رندر لمنطقة الجلوس بطاولات مستديرة وجدران خشبية مخددة، من استوديوهات معمار" },
    ],
  },
  process: {
    eyebrow: "طريقة عملنا",
    heading: ["كيف نعمل.", "من المخططات إلى التسليم."],
    steps: [
      ["الموجز والمخططات", "أرسل المخططات والواجهات واتجاه الخامات وأي مراجع، أو أحضرها إلى الاستوديو في إسلام آباد. وإن كانت المخططات ناقصة نعمل من الرسومات التخطيطية."],
      ["عرض السعر واتفاقية السرية", "نرسل عرضاً مفصلاً بالروبية، ونوقّع اتفاقيات السرية للمشاريع غير المعلنة كإجراء معتاد."],
      ["النموذج الرمادي والمراجعة", "نبني النموذج ثلاثي الأبعاد ونشارك لقطات رمادية، فتُعتمد زوايا الكاميرا والكتل قبل الخامات والإضاءة."],
      ["الرندر والملفات النهائية", "نضيف الخامات والإضاءة والمناظر الطبيعية، ونراجع معك، ونسلّم الملفات النهائية للكتيبات واللوحات الإعلانية وصفحات البيع وملفات هيئة تطوير العاصمة وهيئة تطوير لاهور وهيئة الدفاع للإسكان."],
    ],
    image: `${catalog}/hmr/image-2.webp`,
    imageAlt: "إتش إم آر، كراتشي: رندر لأبراج الواجهة البحرية والشاطئ من الأعلى، من استوديوهات معمار",
    moreLinkText: "أنيميشن الجولات ثلاثية الأبعاد في باكستان: لماذا يحتاجه كل بانٍ.",
    moreLinkHref: articlePaths[0],
  },
  oneStudio: {
    eyebrow: "استوديو واحد",
    heading: ["استوديو واحد، من المخطط إلى الإطلاق.", "التصميم والتصور والتسويق معاً."],
    body: "إطلاق مجمع سكني يحتاج إلى أكثر من الرندرات. ويستطيع الاستوديو نفسه تصميم المبنى ورندره وبناء أدوات البيع وتخطيط الهوية والحملة حوله، من اللوحة الإعلانية إلى صفحة الإعلان.",
    steps: [
      { label: "التصميم المعماري", href: design },
      { label: "الرندر ثلاثي الأبعاد", href: render },
      { label: "الأفلام", href: films },
      { label: "أدوات البيع", href: explorer },
      { label: "الهوية والتسويق", href: branding },
    ],
  },
  projects: {
    eyebrow: "أبرز المشاريع المعمارية في باكستان",
    heading: ["مشاريع في أنحاء باكستان.", "افتح أي مشروع لترى المجموعة كاملة."],
    body: "تشمل أعمالنا في التصور المعماري، بوصفنا شركة تصور ثلاثي الأبعاد في باكستان، هذه المشاريع الثمانية، من المخططات العامة إلى مقهى.",
    cards: {
      "faisal-town-ii": { caption: "المخطط ليلاً وحي البحيرة وملعب الغولف والاستاد." },
      "faisal-hills": { caption: "المخطط في محيطه والمنطقة المركزية وشارع البوابة." },
      hmr: { caption: "أبراج الواجهة البحرية من الأعلى والممشى عند الغروب والأفق ليلاً." },
      "lake-city": { caption: "أبراج بجوار البحيرة وتراس السطح." },
      "dha-multan-highrise": { caption: "المنصة عند مستوى الشارع وشرفة عن قرب." },
      "aurum-one": { caption: "الأتريوم وممشى التسوق." },
      "360-residences": { caption: "أبراج عند الغسق ولقطة جوية عند الغروب وبانوراما ليلية وحمام السباحة على السطح." },
      "cafe-interior": { caption: "منضدة القهوة ومنطقة الجلوس ولوحة الإلهام." },
    },
    links: [{ text: "شاهد الأفلام", href: films }],
  },
  sectors: {
    eyebrow: "لمن نعمل",
    heading: ["لمن نصوّر.", "المطورون والمعماريون وفرق المبيعات."],
    items: [
      ["مطورو المجمعات السكنية والمقاولون", "رندر ثلاثي الأبعاد وأنيميشن جولات لإطلاق المشاريع في إسلام آباد ولاهور وكراتشي وملتان: مخططات عامة وأبراج وساحات قبل البناء."],
      ["المعماريون والمصممون الداخليون", "تصور ثلاثي الأبعاد داخلي وخارجي للتصميم، لاعتماد العميل ولملفات هيئة تطوير العاصمة وهيئة تطوير لاهور وهيئة الدفاع للإسكان."],
      ["فرق المبيعات والوسطاء", "صور للكتيبات وجولات ويب وعروض بشاشتين وشاشات لمكاتب المبيعات تُظهر وحدة لم تُبنَ بعد، حتى للمشترين في الخارج."],
    ],
  },
  why: { eyebrow: "لماذا يختار المطورون في باكستان استوديوهات معمار", heading: ["لماذا يختارنا المطورون.", "أمور يمكنك التحقق منها."] },
  articles: { eyebrow: "من المدونة", heading: ["قراءات عن باكستان.", "أدلة للمطورين."], paths: articlePaths },
  testimonials: { eyebrow: "آراء العملاء", heading: ["ماذا يقول", "عملاؤنا في باكستان."] },
  cta: {
    heading: ["هل تطلقون مشروعاً في إسلام آباد أو لاهور أو كراتشي؟", "لنخطط للصور معاً."],
    body: "أرسل المخططات وموعد الإطلاق، ونرسل لك عرضاً مفصلاً بالروبية لخدمات التصور ثلاثي الأبعاد.",
  },
};

export const pakistanCopy: Record<Locale, UaeCopy> = { en, ar };
