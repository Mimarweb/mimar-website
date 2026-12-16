import type { Locale } from "@/i18n/config";
import { studioPaths, type UaeCopy } from "@/content/pages/uae";

/**
 * Section copy for /3d-visualization-usa/ and its /ar twin, on the design of the UAE page (content plan of
 * 15 Dec 2026, approved by the owner for a local build). The H1, hero line, market paragraph, city section, reasons,
 * FAQs, testimonial and key facts stay in src/lib/regions.ts and src/lib/ar/regions.ar.ts.
 *
 * The H1 is the one the owner shortened on 26 Nov 2026 (SEO_MIGRATION.md point 40) and is kept. The captions of the
 * three "made for each review" pictures say what each view is for; they do not claim Nomi Downtown was used for any
 * of those reviews. No New York project is claimed. The Arabic has not had a native review yet (see ARABIC.md).
 */

const { render, films, design, explorer, branding } = studioPaths;
const catalog = "/projects/catalog";
const articlePaths = [
  "/blog/high-rise-real-estate-rendering-new-york-board-approvals-investor",
  "/blog/build-pre-construction-condo-marketing-strategy-miami",
  "/blog/commercial-architectural-rendering-dallas-san-francisco-developments",
];

const en: UaeCopy = {
  proof: [
    { label: "/ Locations", value: "Six US cities" },
    { label: "/ Direct line", value: "+1 786 761 9866", tel: true },
    { label: "/ Quoted in", value: "USD" },
    { label: "/ Projects here", value: "2 delivered" },
  ],
  facts: { image: `${catalog}/nomi-downtown/image-2.webp`, alt: "Nomi Downtown, Miami: 3D render of the pool deck from above, by Mimar Studios" },
  market: {
    eyebrow: "US market",
    heading: ["Accelerating US Pre-Sales, Lender Decks", "& Municipal Zoning Approvals"],
    image: `${catalog}/the-garden-residences/image-4.webp`,
    imageAlt: "The Garden Residences: 3D render of an open-plan living space and kitchen in soft daylight, by Mimar Studios",
  },
  light: {
    eyebrow: "Made for each review",
    heading: ["One set of images,", "for each review."],
    body: "A US project is shown to a buyer, a lender and a planning board, each of whom needs a different view. These three views from Nomi Downtown in Miami show the range.",
    items: [
      { title: "For the sales brochure", text: "The pool deck from above: loungers and umbrellas framed by planting beside a palm-lined street.", image: `${catalog}/nomi-downtown/image-2.webp`, alt: "Nomi Downtown, Miami: 3D render of the pool deck from above with loungers and umbrellas, by Mimar Studios" },
      { title: "For the lender deck", text: "The entrance plaza at sunset: fountains, planting and a feature wall in front of the curved residential tower.", image: `${catalog}/nomi-downtown/image-3.webp`, alt: "Nomi Downtown, Miami: 3D render of the entrance plaza at sunset in front of the curved tower, by Mimar Studios" },
      { title: "For the planning board", text: "Street level: outdoor tables and umbrellas on a paved street between the towers.", image: `${catalog}/nomi-downtown/image-4.webp`, alt: "Nomi Downtown, Miami: 3D render of the street-level café with outdoor tables between the towers, by Mimar Studios" },
    ],
  },
  process: {
    eyebrow: "Our process",
    heading: ["How we work.", "From drawings to delivery."],
    steps: [
      ["Brief and drawings", "Send AutoCAD or Revit files, plans and elevations in feet and inches, a material direction and any references. If drawings are incomplete, we work from sketches."],
      ["Quote and NDA", "We return an itemised quote in USD and sign an NDA before work starts."],
      ["Greyscale model and review", "We build the 3D model and share greyscale views, so camera angles and massing are agreed before materials and light. Feedback left at the end of your day is usually answered before the next."],
      ["Renders and final files", "We add materials, light and landscape, revise with you and deliver final files sized for listing sites, brochures, lender decks and planning boards."],
    ],
    image: `${catalog}/the-garden-residences/image-3.webp`,
    imageAlt: "The Garden Residences: 3D render of a living room in soft daylight, by Mimar Studios",
    moreLinkText: "High-rise real estate rendering in New York: board approvals and investor pitches.",
    moreLinkHref: articlePaths[0],
  },
  oneStudio: {
    eyebrow: "One studio",
    heading: ["One studio, drawing to launch.", "Design, 3D and marketing together."],
    body: "Architectural visualization is one part of a pre-construction launch. The same studio can design the building, render it, build the sales tools and plan the brand and campaign around them.",
    steps: [
      { label: "Architectural design", href: design },
      { label: "3D renders", href: render },
      { label: "Films", href: films },
      { label: "Sales tools", href: explorer },
      { label: "Branding and marketing", href: branding },
    ],
  },
  cities: { eyebrow: "US cities", heading: ["Outsource 3D Architectural Rendering", "for US Developers & Architects"], button: "Request a quote" },
  projects: {
    eyebrow: "Featured US architectural developments",
    heading: ["Two US projects,", "open to see the full set."],
    body: "Our architectural visualization work in the United States includes these two projects.",
    cards: {
      "nomi-downtown": { caption: "An urban mixed-use development shown from aerial, pool, street and commercial perspectives." },
      "the-garden-residences": { caption: "Residential interiors: a bedroom, a living room and an open-plan living space and kitchen in soft daylight." },
    },
    links: [{ text: "Watch the films", href: films }],
  },
  sectors: {
    eyebrow: "Who we work with",
    heading: ["Who we visualize for.", "Developers, architects and sales teams."],
    items: [
      ["Real estate developers", "3D architectural rendering for pre-construction launches: stills, a walkthrough and sales tools before framing starts."],
      ["Architects and design firms", "Outsourced 3D architectural rendering from your AutoCAD or Revit drawings in feet and inches, for client sign-off, planning boards and investor presentations."],
      ["Brokers and marketing teams", "Brochure images, listing-site visuals, web tours and sales-centre screens that show a unit that is not yet built."],
    ],
  },
  why: { eyebrow: "Why US developers choose Mimar Studios", heading: ["Why developers choose us.", "Things you can check."] },
  articles: { eyebrow: "From the blog", heading: ["US reading.", "Guides for developers."], paths: articlePaths },
  testimonials: { eyebrow: "Testimonials", heading: ["What US", "clients say."] },
  cta: {
    heading: ["Launching in New York, Miami or Dallas?", "Let’s plan the visuals."],
    body: "Send the drawings and your launch date. We will return an itemised quote in USD for our 3D rendering services.",
  },
};

const ar: UaeCopy = {
  proof: [
    { label: "/ المواقع", value: "ست مدن أمريكية" },
    { label: "/ الخط المباشر", value: "+1 786 761 9866", tel: true },
    { label: "/ التسعير بعملة", value: "الدولار الأمريكي (USD)" },
    { label: "/ مشاريعنا هنا", value: "مشروعان منجزان" },
  ],
  facts: { image: `${catalog}/nomi-downtown/image-2.webp`, alt: "نومي داونتاون، ميامي: رندر لسطح المسبح من الأعلى، من استوديوهات معمار" },
  market: {
    eyebrow: "السوق الأمريكي",
    heading: ["تسريع مبيعات ما قبل الإنشاء وعروض المموّلين", "وموافقات تقسيم المناطق البلدية"],
    image: `${catalog}/the-garden-residences/image-4.webp`,
    imageAlt: "ذا غاردن ريزيدنسز: رندر لمساحة معيشة مفتوحة مع مطبخ بضوء نهار هادئ، من استوديوهات معمار",
  },
  light: {
    eyebrow: "لكل مراجعة ما يناسبها",
    heading: ["مجموعة صور واحدة،", "لكل جهة مراجعة."],
    body: "يُعرض المشروع الأمريكي على مشترٍ وعلى مموّل وعلى مجلس تخطيط، ولكلٍّ لقطة تناسبه. تُظهر هذه اللقطات الثلاث من نومي داونتاون في ميامي هذا النطاق.",
    items: [
      { title: "لكتيّب المبيعات", text: "سطح المسبح من الأعلى: مقاعد ومظلات تحيط بها النباتات بجوار شارع تصطف فيه النخيل.", image: `${catalog}/nomi-downtown/image-2.webp`, alt: "نومي داونتاون، ميامي: رندر لسطح المسبح من الأعلى بمقاعد ومظلات، من استوديوهات معمار" },
      { title: "لعرض المموّل", text: "ساحة المدخل عند الغروب: نوافير ونباتات وجدار مميز أمام البرج السكني المنحني.", image: `${catalog}/nomi-downtown/image-3.webp`, alt: "نومي داونتاون، ميامي: رندر لساحة المدخل عند الغروب أمام البرج المنحني، من استوديوهات معمار" },
      { title: "لمجلس التخطيط", text: "مستوى الشارع: طاولات ومظلات في الهواء الطلق على شارع مرصوف بين الأبراج.", image: `${catalog}/nomi-downtown/image-4.webp`, alt: "نومي داونتاون، ميامي: رندر لمقهى على مستوى الشارع بطاولات خارجية بين الأبراج، من استوديوهات معمار" },
    ],
  },
  process: {
    eyebrow: "طريقة عملنا",
    heading: ["كيف نعمل.", "من المخططات إلى التسليم."],
    steps: [
      ["الموجز والمخططات", "أرسل ملفات أوتوكاد أو ريفيت والمخططات والواجهات بالقدم والبوصة واتجاه الخامات وأي مراجع. وإن كانت المخططات ناقصة نعمل من الرسومات التخطيطية."],
      ["عرض السعر واتفاقية السرية", "نرسل عرضاً مفصلاً بالدولار الأمريكي، ونوقّع اتفاقية سرية قبل بدء العمل."],
      ["النموذج الرمادي والمراجعة", "نبني النموذج ثلاثي الأبعاد ونشارك لقطات رمادية، فتُعتمد زوايا الكاميرا والكتل قبل الخامات والإضاءة. وعادةً يُردّ على الملاحظات التي تصل في نهاية يومكم قبل بدء اليوم التالي."],
      ["الرندر والملفات النهائية", "نضيف الخامات والإضاءة والمناظر الطبيعية، ونراجع معك، ونسلّم الملفات النهائية بمقاسات تناسب مواقع الإعلان والكتيبات وعروض المموّلين ومجالس التخطيط."],
    ],
    image: `${catalog}/the-garden-residences/image-3.webp`,
    imageAlt: "ذا غاردن ريزيدنسز: رندر لغرفة معيشة بضوء نهار هادئ، من استوديوهات معمار",
    moreLinkText: "رندر الأبراج السكنية في نيويورك: موافقات المجالس وعروض المستثمرين.",
    moreLinkHref: articlePaths[0],
  },
  oneStudio: {
    eyebrow: "استوديو واحد",
    heading: ["استوديو واحد، من المخطط إلى الإطلاق.", "التصميم والتصور والتسويق معاً."],
    body: "التصور المعماري جزء واحد من إطلاق مشروع قبل الإنشاء. ويستطيع الاستوديو نفسه تصميم المبنى ورندره وبناء أدوات البيع وتخطيط الهوية والحملة حوله.",
    steps: [
      { label: "التصميم المعماري", href: design },
      { label: "الرندر ثلاثي الأبعاد", href: render },
      { label: "الأفلام", href: films },
      { label: "أدوات البيع", href: explorer },
      { label: "الهوية والتسويق", href: branding },
    ],
  },
  cities: { eyebrow: "المدن الأمريكية", heading: ["أسند الرندرة المعمارية ثلاثية الأبعاد إلينا", "للمطورين والمعماريين في الولايات المتحدة"], button: "اطلب عرض سعر" },
  projects: {
    eyebrow: "أبرز المشاريع المعمارية في الولايات المتحدة",
    heading: ["مشروعان أمريكيان،", "افتحهما لترى المجموعة كاملة."],
    body: "تشمل أعمالنا في التصور المعماري داخل الولايات المتحدة هذين المشروعين.",
    cards: {
      "nomi-downtown": { caption: "مشروع حضري متعدد الاستخدامات بلقطات جوية ولقطات للمسبح والشارع والمرافق التجارية." },
      "the-garden-residences": { caption: "مساحات سكنية داخلية: غرفة نوم وغرفة معيشة ومساحة معيشة مفتوحة مع مطبخ بضوء نهار هادئ." },
    },
    links: [{ text: "شاهد الأفلام", href: films }],
  },
  sectors: {
    eyebrow: "لمن نعمل",
    heading: ["لمن نصوّر.", "المطورون والمعماريون وفرق المبيعات."],
    items: [
      ["المطورون العقاريون", "رندر معماري ثلاثي الأبعاد لإطلاق مشاريع ما قبل الإنشاء: صور ثابتة وفيلم جولة وأدوات بيع قبل بدء الهيكل."],
      ["المعماريون وشركات التصميم", "رندر معماري ثلاثي الأبعاد مُسنَد إلينا انطلاقاً من مخططات أوتوكاد أو ريفيت بالقدم والبوصة، لاعتماد العميل ومجالس التخطيط وعروض المستثمرين."],
      ["الوسطاء وفرق التسويق", "صور للكتيبات ومواقع الإعلان وجولات ويب وشاشات لمراكز المبيعات تُظهر وحدة لم تُبنَ بعد."],
    ],
  },
  why: { eyebrow: "لماذا يختار المطورون في أمريكا استوديوهات معمار", heading: ["لماذا يختارنا المطورون.", "أمور يمكنك التحقق منها."] },
  articles: { eyebrow: "من المدونة", heading: ["قراءات عن أمريكا.", "أدلة للمطورين."], paths: articlePaths },
  testimonials: { eyebrow: "آراء العملاء", heading: ["ماذا يقول", "عملاؤنا في أمريكا."] },
  cta: {
    heading: ["هل تطلقون مشروعاً في نيويورك أو ميامي أو دالاس؟", "لنخطط للصور معاً."],
    body: "أرسل المخططات وموعد الإطلاق، ونرسل لك عرضاً مفصلاً بالدولار لخدمات الرندر ثلاثي الأبعاد.",
  },
};

export const usaCopy: Record<Locale, UaeCopy> = { en, ar };
