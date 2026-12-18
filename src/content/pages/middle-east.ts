import type { Locale } from "@/i18n/config";
import { saudiCopy } from "@/content/pages/saudi-arabia";
import { studioPaths, uaeCopy, type UaeCopy } from "@/content/pages/uae";

/**
 * Section copy for /3d-visualization-middle-east/ and its /ar twin, on the design of the UAE page (content plan of
 * 18 Dec 2026, built locally for the owner's review). The H1, hero line, market paragraph, countries section,
 * reasons, FAQs, testimonials and key facts stay in src/lib/regions.ts and src/lib/ar/regions.ar.ts because the
 * JSON-LD and llms.txt read them from there.
 *
 * The page is the Gulf hub: it shows finished work in the UAE, Saudi Arabia and Oman side by side and links down to
 * the UAE and Saudi pages, so it does not compete with them. The studio takes work from those three countries only
 * (owner decision, 18 Dec 2026), so Qatar, Kuwait and Bahrain are not named. Project counts are the owner's own
 * figures (10-15 in the UAE, 3-4 in Saudi Arabia). The Arabic has not had a native review yet (see ARABIC.md).
 */

const { render, films, design, explorer, branding } = studioPaths;
const catalog = "/projects/catalog";
const articlePaths = [
  "/blog/cross-border-real-estate-marketing-unifying-architectural",
  "/blog/360-virtual-tours-vs-static-renders-which-engages-real-estate-buyers",
  "/blog/key-project-assets-hand-over-your-rendering-agency-early",
];

const en: UaeCopy = {
  hero: { eyebrow: "Dubai and Jeddah" },
  proof: [
    { label: "/ Locations", value: "Dubai and Jeddah" },
    { label: "/ UAE direct line", value: "+971 54 146 5887", tel: true },
    { label: "/ Quoted in", value: "AED or SAR" },
    { label: "/ Work delivered in", value: "3 countries" },
  ],
  facts: { image: `${catalog}/h-and-s/image-1.webp`, alt: "H&S, Dubai: night aerial 3D render of the curved building with the Dubai skyline behind, by Mimar Studios" },
  market: {
    eyebrow: "Middle East market",
    heading: ["Cross-Border GCC Visualization Solutions", "for Regional Developers"],
    image: `${catalog}/amerat-park/image-4.webp`,
    imageAlt: "Amerat Park, Muscat: aerial 3D render of the master plan with retail buildings, a play area and sports courts, by Mimar Studios",
  },
  light: {
    eyebrow: "One look across borders",
    heading: ["One standard,", "three countries."],
    body: "A developer with projects in more than one Gulf market needs them to look like one company’s work. These three come from our Dubai, Riyadh and Muscat projects.",
    items: [
      { title: "Dubai", text: "H&S: the curved façade at dusk, seen from the street.", image: `${catalog}/h-and-s/image-3.webp`, alt: "H&S, Dubai: 3D render of the curved façade at dusk from the street, by Mimar Studios" },
      { title: "Riyadh", text: "NANA 222: planted, curved balconies against the sky.", image: `${catalog}/nana-222/image-2.webp`, alt: "NANA 222, Riyadh: 3D render of the curved, planted balconies against a blue sky, by Mimar Studios" },
      { title: "Muscat", text: "Amerat Park: the plaza at dusk, with its clock tower and palms.", image: `${catalog}/amerat-park/image-2.webp`, alt: "Amerat Park, Muscat: 3D render of the plaza at dusk with the clock tower and palms, by Mimar Studios" },
    ],
  },
  process: {
    eyebrow: "Our process",
    heading: ["How we work.", "From drawings to delivery."],
    steps: [
      ["Brief and drawings", "Send plans, elevations, a material direction and any references. If drawings are incomplete, we work from sketches."],
      ["Quote and NDA", "We return an itemised quote in AED or SAR. NDAs for unreleased developments are signed as standard."],
      ["Greyscale model and review", "We build the 3D model and share greyscale views, so camera angles and massing are agreed before materials and light."],
      ["Renders and final files", "We add materials, light and landscape, revise with you and deliver the final files for brochures, sales centres and listings."],
    ],
    image: `${catalog}/amer-al-ghurair/image-1.webp`,
    imageAlt: "Amer Al Ghurair, Dubai: 3D render of the apartment towers behind a landscaped pool, by Mimar Studios",
    moreLinkText: "Cross-border real estate marketing: unifying architectural visualization in the GCC.",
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
  cities: { eyebrow: "Across the GCC", heading: ["Where we work", "in the Middle East."], button: "Request a quote" },
  projects: {
    eyebrow: "Featured architectural developments in Middle East",
    heading: ["Eight projects,", "three Gulf countries."],
    body: "Our architectural visualization work in the Middle East covers Dubai, Riyadh and Muscat.",
    cards: {
      ...uaeCopy.en.projects.cards,
      "nana-222": saudiCopy.en.projects.cards["nana-222"],
      "amerat-park": {
        caption: "Aerial views of the courts, food terrace and fountain lagoon, the clock-tower plaza at dusk and the master plan.",
        alt: "Amerat Park, Muscat: aerial 3D render of the courts, food terrace and fountain lagoon, by Mimar Studios",
      },
    },
    links: [],
    extra: [
      {
        slug: "amerat-park",
        title: "Amerat Park",
        caption: "The palm-lined promenade with café terraces, shopfronts and a water channel, in daylight.",
        image: `${catalog}/amerat-park/image-1.webp`,
        alt: "Amerat Park, Muscat: 3D render of the palm-lined promenade with café terraces and a water channel in daylight, by Mimar Studios",
      },
    ],
  },
  sectors: {
    eyebrow: "Who we work with",
    heading: ["Who we visualize for.", "Developers, architects and sales teams."],
    items: [
      ["Real estate developers", "Real estate 3D rendering for off-plan launches across the GCC: stills, a walkthrough and sales tools before construction."],
      ["Architects and interior designers", "3D interior and exterior visualization of a design, for client sign-off and investor presentations."],
      ["Brokers and sales teams", "Brochure images, web tours and sales-centre screens that show a unit not yet built."],
    ],
  },
  why: { eyebrow: "Why Middle East developers choose Mimar Studios", heading: ["Why developers choose us.", "Things you can check."] },
  articles: { eyebrow: "From the blog", heading: ["Gulf reading.", "Guides for developers."], paths: articlePaths },
  testimonials: { eyebrow: "Testimonials", heading: ["What Middle East", "clients say."] },
  cta: {
    heading: ["Launching in the Gulf?", "Let’s plan the visuals."],
    body: "Send the drawings and your launch date. We will return an itemised quote for our 3D visualization services.",
  },
};

const ar: UaeCopy = {
  hero: { eyebrow: "دبي وجدة" },
  proof: [
    { label: "/ المواقع", value: "دبي وجدة" },
    { label: "/ الخط المباشر في الإمارات", value: "+971 54 146 5887", tel: true },
    { label: "/ التسعير بعملة", value: "الدرهم الإماراتي أو الريال السعودي" },
    { label: "/ أعمال منجزة في", value: "ثلاث دول" },
  ],
  facts: { image: `${catalog}/h-and-s/image-1.webp`, alt: "إتش أند إس، دبي: رندر جوي ليلي للمبنى المنحني مع أفق دبي خلفه، من استوديوهات معمار" },
  market: {
    eyebrow: "سوق الشرق الأوسط",
    heading: ["حلول تصور معماري عابرة للحدود", "لمطوري المنطقة"],
    image: `${catalog}/amerat-park/image-4.webp`,
    imageAlt: "حديقة العامرات، مسقط: رندر جوي للمخطط العام بمبانٍ تجارية ومنطقة ألعاب وملاعب رياضية، من استوديوهات معمار",
  },
  light: {
    eyebrow: "مظهر واحد عبر الحدود",
    heading: ["مستوى واحد،", "في ثلاث دول."],
    body: "يحتاج المطور الذي لديه مشاريع في أكثر من سوق خليجي إلى أن تبدو جميعها عملاً لشركة واحدة. هذه الصور الثلاث من مشاريعنا في دبي والرياض ومسقط.",
    items: [
      { title: "دبي", text: "إتش أند إس: الواجهة المنحنية وقت الغسق من الشارع.", image: `${catalog}/h-and-s/image-3.webp`, alt: "إتش أند إس، دبي: رندر للواجهة المنحنية وقت الغسق من الشارع، من استوديوهات معمار" },
      { title: "الرياض", text: "نانا 222: شرفات منحنية مزروعة في مواجهة السماء.", image: `${catalog}/nana-222/image-2.webp`, alt: "نانا 222، الرياض: رندر للشرفات المنحنية المزروعة في مواجهة سماء زرقاء، من استوديوهات معمار" },
      { title: "مسقط", text: "حديقة العامرات: الساحة وقت الغسق مع برج الساعة والنخيل.", image: `${catalog}/amerat-park/image-2.webp`, alt: "حديقة العامرات، مسقط: رندر للساحة وقت الغسق مع برج الساعة والنخيل، من استوديوهات معمار" },
    ],
  },
  process: {
    eyebrow: "طريقة عملنا",
    heading: ["كيف نعمل.", "من المخططات إلى التسليم."],
    steps: [
      ["الموجز والمخططات", "أرسل المخططات والواجهات واتجاه الخامات وأي مراجع. وإن كانت المخططات ناقصة نعمل من الرسومات التخطيطية."],
      ["عرض السعر واتفاقية السرية", "نرسل عرضاً مفصلاً بالدرهم الإماراتي أو الريال السعودي، ونوقّع اتفاقيات السرية للمشاريع غير المعلنة كإجراء معتاد."],
      ["النموذج الرمادي والمراجعة", "نبني النموذج ثلاثي الأبعاد ونشارك لقطات رمادية، فتُعتمد زوايا الكاميرا والكتل قبل الخامات والإضاءة."],
      ["الرندر والملفات النهائية", "نضيف الخامات والإضاءة والمناظر الطبيعية، ونراجع معك، ونسلّم الملفات النهائية للكتيبات ومراكز المبيعات والإعلانات."],
    ],
    image: `${catalog}/amer-al-ghurair/image-1.webp`,
    imageAlt: "عامر الغرير، دبي: رندر لأبراج سكنية خلف مسبح محاط بالزراعة، من استوديوهات معمار",
    moreLinkText: "التسويق العقاري العابر للحدود: توحيد التصور المعماري في الخليج.",
    moreLinkHref: articlePaths[0],
  },
  oneStudio: {
    eyebrow: "استوديو واحد",
    heading: ["استوديو واحد، من المخطط إلى الإطلاق.", "التصميم والتصور والتسويق معاً."],
    body: "التصور المعماري جزء واحد من إطلاق مشروع على الخارطة. ويستطيع الاستوديو نفسه تصميم المبنى ورندره وبناء أدوات البيع وتخطيط الهوية والحملة حوله.",
    steps: [
      { label: "التصميم المعماري", href: design },
      { label: "الرندر ثلاثي الأبعاد", href: render },
      { label: "الأفلام", href: films },
      { label: "أدوات البيع", href: explorer },
      { label: "الهوية والتسويق", href: branding },
    ],
  },
  cities: { eyebrow: "في دول الخليج", heading: ["أين نعمل", "في الشرق الأوسط."], button: "اطلب عرض سعر" },
  projects: {
    eyebrow: "أبرز المشاريع المعمارية في الشرق الأوسط",
    heading: ["ثمانية مشاريع،", "في ثلاث دول خليجية."],
    body: "تشمل أعمالنا في التصور المعماري بالشرق الأوسط دبي والرياض ومسقط.",
    cards: {
      ...uaeCopy.ar.projects.cards,
      "nana-222": saudiCopy.ar.projects.cards["nana-222"],
      "amerat-park": {
        caption: "لقطات جوية للملاعب ومنطقة المطاعم وبحيرة النوافير، وساحة برج الساعة وقت الغسق، والمخطط العام.",
        alt: "حديقة العامرات، مسقط: رندر جوي للملاعب ومنطقة المطاعم وبحيرة النوافير، من استوديوهات معمار",
      },
    },
    links: [],
    extra: [
      {
        slug: "amerat-park",
        title: "حديقة العامرات",
        caption: "الممشى المحاط بالنخيل مع مقاهٍ وواجهات محال وقناة مائية، في ضوء النهار.",
        image: `${catalog}/amerat-park/image-1.webp`,
        alt: "حديقة العامرات، مسقط: رندر للممشى المحاط بالنخيل مع مقاهٍ وقناة مائية في ضوء النهار، من استوديوهات معمار",
      },
    ],
  },
  sectors: {
    eyebrow: "لمن نعمل",
    heading: ["لمن نصوّر.", "المطورون والمعماريون وفرق المبيعات."],
    items: [
      ["المطورون العقاريون", "رندر عقاري ثلاثي الأبعاد لإطلاق المشاريع على الخارطة في دول الخليج: صور ثابتة وفيلم جولة وأدوات بيع قبل البناء."],
      ["المعماريون والمصممون الداخليون", "تصور ثلاثي الأبعاد داخلي وخارجي للتصميم، لاعتماد العميل ولعروض المستثمرين."],
      ["الوسطاء وفرق المبيعات", "صور للكتيبات وجولات ويب وشاشات لمراكز المبيعات تُظهر وحدة لم تُبنَ بعد."],
    ],
  },
  why: { eyebrow: "لماذا يختار مطورو الشرق الأوسط استوديوهات معمار", heading: ["لماذا يختارنا المطورون.", "نقاط يمكنك التحقق منها."] },
  articles: { eyebrow: "من المدونة", heading: ["قراءات عن الخليج.", "أدلة للمطورين."], paths: articlePaths },
  testimonials: { eyebrow: "آراء العملاء", heading: ["ماذا يقول", "عملاؤنا في الشرق الأوسط."] },
  cta: {
    heading: ["هل تطلقون مشروعاً في الخليج؟", "لنخطط للصور معاً."],
    body: "أرسل المخططات وموعد الإطلاق، ونرسل لك عرضاً مفصلاً لخدمات التصور ثلاثي الأبعاد.",
  },
};

export const middleEastCopy: Record<Locale, UaeCopy> = { en, ar };
