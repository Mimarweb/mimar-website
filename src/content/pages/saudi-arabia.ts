import type { Locale } from "@/i18n/config";
import { regions } from "@/lib/regions";
import { studioPaths, type UaeCopy } from "@/content/pages/uae";

/**
 * Section copy for /3d-visualization-services-saudi-arabia/ and its /ar twin, on the design of the UAE page
 * (content plan of 15 Dec 2026, approved by the owner for a local build). The H1, hero line, market paragraph,
 * reasons, FAQs, testimonials and key facts stay in src/lib/regions.ts and src/lib/ar/regions.ar.ts.
 *
 * Saudi Arabia has one project (NANA 222), so the projects block is one wide card and the picture blocks show
 * what that one render set contains. No prices, no timings beyond the ones the page already gave. There
 * are no Saudi testimonials yet, so that section is left out and a quote checklist takes its place (29 Dec 2026);
 * it repeats only what the site already says. The Arabic has not had a native review yet (see ARABIC.md).
 */

const { render, films, design, explorer, branding } = studioPaths;
const nana = "/projects/catalog/nana-222";
const articlePaths = [
  "/blog/vision-2030-architectural-visualization-riyadh-real-estate-launches",
  "/blog/how-to-choose-an-interactive-property-selector-for-off-plan-sales-in-riyadh",
  "/blog/coastal-resort-architectural-visualization-jeddah-red-sea",
];

const en: UaeCopy = {
  proof: [
    { label: "/ Office", value: "Jeddah" },
    { label: "/ Direct line", value: "+966 59 743 9044", tel: true },
    { label: "/ Quoted in", value: "SAR" },
    { label: "/ Working week", value: "Sunday to Thursday" },
  ],
  facts: { image: `${nana}/image-1.webp`, alt: "NANA 222, Riyadh: 3D render of the residential tower from the street, by Mimar Studios" },
  market: {
    eyebrow: "Saudi market",
    heading: ["Visual Assets for Wafi Off-Plan Sales", "& Vision 2030 Developments"],
    image: `${nana}/image-4.webp`,
    imageAlt: "NANA 222, Riyadh: 3D floor plan of a typical floor in its landscape, by Mimar Studios",
    drawing: true,
  },
  light: {
    eyebrow: "From first light to floor plan",
    heading: ["From first light", "to floor plan."],
    body: "A launch needs more than one picture of the façade. The NANA 222 set shows the balcony at sunrise, a board of the materials and a cutaway of a typical floor, so a buyer and a design team can each read what they need.",
    items: [
      { title: "Sunrise on the balcony", text: "A lit timber soffit and glass balustrade above the city at first light.", image: `${nana}/image-3.webp`, alt: "NANA 222, Riyadh: 3D render of a balcony with a timber soffit at sunrise, by Mimar Studios" },
      { title: "Materials side by side", text: "Curved timber louvres, the balcony profile and the façade finishes together.", image: `${nana}/image-5.webp`, alt: "NANA 222, Riyadh: material board with the timber louvres, balcony profile and façade finishes, by Mimar Studios" },
      { title: "A typical floor, cut away", text: "Apartments, furniture and the curved terraces around the edge.", image: `${nana}/image-8.webp`, alt: "NANA 222, Riyadh: 3D floor plan cutaway of a typical floor with furnished apartments, by Mimar Studios" },
    ],
  },
  process: {
    eyebrow: "Our process",
    heading: ["How we work.", "From drawings to delivery."],
    steps: [
      ["Brief and drawings", "Send plans, elevations, a material direction and any references. If drawings are incomplete, we work from sketches."],
      ["Quote and NDA", "We return an itemised quote in SAR. NDAs for unreleased developments are signed as standard."],
      ["Greyscale model and review", "We build the 3D model and share greyscale views, so camera angles and massing are agreed before materials and light."],
      ["Renders and final files", "We add materials, light and landscape, revise with you and deliver the final files for brochures, sales centres, listings and Wafi or REGA submissions."],
    ],
    image: `${nana}/image-1.webp`,
    imageAlt: "NANA 222, Riyadh: 3D render of the residential tower from the street, by Mimar Studios",
    moreLinkText: "Vision 2030 architectural visualization for Riyadh real estate launches.",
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
    eyebrow: "Featured architectural developments in Saudi Arabia",
    heading: ["One Riyadh tower,", "shown in full."],
    body: "Our architectural visualization work in Saudi Arabia includes NANA 222, a residential tower in Riyadh.",
    views: [
      { title: "NANA 222, Riyadh", caption: "The residential tower and its curved balconies from the street.", image: `${nana}/image-1.webp`, alt: "NANA 222, Riyadh: 3D render of the residential tower with curved balconies, by Mimar Studios" },
      { title: "NANA 222, Flowing Balconies", caption: "Glass balustrades, planting and timber soffits against the sky.", image: `${nana}/image-2.webp`, alt: "NANA 222, Riyadh: 3D render of the tower's flowing balconies against the sky" },
      { title: "NANA 222, Balcony Close-Up", caption: "First light on a balcony. The set also has a material board and a 3D floor plan cutaway.", image: `${nana}/image-3.webp`, alt: "NANA 222, Riyadh: close-up 3D render of a balcony at sunrise" },
    ],
    cards: {
      "nana-222": { caption: "The tower and its curved balconies against the sky, a balcony close-up, a material board and a 3D floor plan cutaway.", alt: "NANA 222, Riyadh: 3D render of the residential tower with curved balconies, by Mimar Studios" },
    },
    links: [
      { text: "More Gulf work: six Dubai developments on the UAE page", href: regions.uae.path },
      { text: "3D visualization across the Middle East", href: regions.middleEast.path },
    ],
  },
  sectors: {
    eyebrow: "Who we work with",
    heading: ["Who we visualize for.", "Developers, architects and sales teams."],
    items: [
      ["Real estate developers", "Real estate 3D rendering for off-plan launches in Riyadh and Jeddah: stills, a walkthrough and sales tools before construction."],
      ["Architects and interior designers", "3D interior and exterior visualization of a design, for client sign-off and for municipality and master-developer submissions."],
      ["Brokers and sales teams", "Brochure images, web tours and sales-centre screens that show a unit that is not yet built."],
    ],
  },
  why: { eyebrow: "Why Saudi developers choose Mimar Studios", heading: ["Why developers choose us.", "Things you can check."] },
  articles: { eyebrow: "From the blog", heading: ["Saudi reading.", "Guides for developers."], paths: articlePaths },
  testimonials: { eyebrow: "Testimonials", heading: ["What Saudi", "clients say."] },
  checklist: {
    eyebrow: "Quote checklist",
    heading: ["What to send us", "for a quote."],
    items: [
      ["Drawings and materials", "Plans and elevations, as AutoCAD or Revit files if you have them, with a material direction and any reference images. Sketches are enough to start if the drawings are not finished."],
      ["Views and where they go", "How many interior and exterior 3D renders you need, and whether you want a film or a 360 tour. Tell us if they are for a brochure, a sales centre, a listing page or a Wafi submission."],
      ["Scale and launch date", "Where the project is, in Riyadh, Jeddah or elsewhere in the Kingdom, how large it is and when it launches. If the date is close, say so: rush work can often be delivered in two to three working days once the greyscale stage is signed off."],
    ],
  },
  cta: {
    heading: ["Launching in Riyadh or Jeddah?", "Let’s plan the visuals."],
    body: "Send the drawings and your launch date. We will return an itemised quote in SAR for our 3D visualization services.",
  },
};

const ar: UaeCopy = {
  proof: [
    { label: "/ المكتب", value: "جدة" },
    { label: "/ الخط المباشر", value: "+966 59 743 9044", tel: true },
    { label: "/ التسعير بعملة", value: "الريال السعودي (SAR)" },
    { label: "/ أسبوع العمل", value: "من الأحد إلى الخميس" },
  ],
  facts: { image: `${nana}/image-1.webp`, alt: "نانا 222، الرياض: رندر للبرج السكني من الشارع، من استوديوهات معمار" },
  market: {
    eyebrow: "السوق السعودي",
    heading: ["أصول بصرية لمبيعات وافي على الخارطة", "ومشاريع رؤية المملكة ٢٠٣٠"],
    image: `${nana}/image-4.webp`,
    imageAlt: "نانا 222، الرياض: مسقط ثلاثي الأبعاد لطابق نموذجي ضمن محيطه، من استوديوهات معمار",
    drawing: true,
  },
  light: {
    eyebrow: "من أول ضوء إلى المسقط",
    heading: ["من أول ضوء", "إلى المسقط ثلاثي الأبعاد."],
    body: "يحتاج الإطلاق إلى أكثر من صورة واحدة للواجهة. تعرض مجموعة نانا 222 الشرفة عند الشروق، ولوحة بالخامات، ومقطعاً لطابق نموذجي، فيجد المشتري وفريق التصميم كلٌّ ما يحتاجه.",
    items: [
      { title: "الشرفة عند الشروق", text: "سقف خشبي مضاء وحاجز زجاجي فوق المدينة عند أول ضوء.", image: `${nana}/image-3.webp`, alt: "نانا 222، الرياض: رندر لشرفة بسقف خشبي عند الشروق، من استوديوهات معمار" },
      { title: "الخامات جنباً إلى جنب", text: "شرائح الخشب المنحنية وقطاع الشرفة وتشطيبات الواجهة معاً.", image: `${nana}/image-5.webp`, alt: "نانا 222، الرياض: لوحة خامات تجمع شرائح الخشب وقطاع الشرفة وتشطيبات الواجهة، من استوديوهات معمار" },
      { title: "طابق نموذجي بمقطع مفتوح", text: "شقق مؤثثة وتراسات منحنية حول الحواف.", image: `${nana}/image-8.webp`, alt: "نانا 222، الرياض: مسقط ثلاثي الأبعاد بمقطع مفتوح لطابق نموذجي بشقق مؤثثة، من استوديوهات معمار" },
    ],
  },
  process: {
    eyebrow: "طريقة عملنا",
    heading: ["كيف نعمل.", "من المخططات إلى التسليم."],
    steps: [
      ["الموجز والمخططات", "أرسل المخططات والواجهات واتجاه الخامات وأي مراجع. وإن كانت المخططات ناقصة نعمل من الرسومات التخطيطية."],
      ["عرض السعر واتفاقية السرية", "نرسل عرضاً مفصلاً بالريال السعودي، ونوقّع اتفاقيات السرية للمشاريع غير المعلنة كإجراء معتاد."],
      ["النموذج الرمادي والمراجعة", "نبني النموذج ثلاثي الأبعاد ونشارك لقطات رمادية، فتُعتمد زوايا الكاميرا والكتل قبل الخامات والإضاءة."],
      ["الرندر والملفات النهائية", "نضيف الخامات والإضاءة والمناظر الطبيعية، ونراجع معك، ونسلّم الملفات النهائية للكتيبات ومراكز المبيعات والإعلانات وملفات وافي أو الهيئة العامة للعقار."],
    ],
    image: `${nana}/image-1.webp`,
    imageAlt: "نانا 222، الرياض: رندر للبرج السكني من الشارع، من استوديوهات معمار",
    moreLinkText: "التصور المعماري ورؤية ٢٠٣٠ لمشاريع الرياض العقارية.",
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
  projects: {
    eyebrow: "أبرز المشاريع المعمارية في السعودية",
    heading: ["برج واحد في الرياض،", "بمجموعته الكاملة."],
    body: "تشمل أعمالنا في التصور المعماري داخل السعودية مشروع نانا 222، برجاً سكنياً في الرياض.",
    views: [
      { title: "نانا 222، الرياض", caption: "البرج السكني وشرفاته المنحنية كما يُرى من الشارع.", image: `${nana}/image-1.webp`, alt: "نانا 222، الرياض: رندر للبرج السكني بشرفاته المنحنية، من استوديوهات معمار" },
      { title: "نانا 222، شرفات منسابة", caption: "حواجز زجاجية ونباتات وأسقف خشبية في مواجهة السماء.", image: `${nana}/image-2.webp`, alt: "نانا 222، الرياض: رندر لشرفات البرج المنسابة في مواجهة السماء" },
      { title: "نانا 222، الشرفة عن قرب", caption: "أول ضوء على الشرفة. وتضم المجموعة أيضاً لوحة خامات ومسقطاً ثلاثي الأبعاد بمقطع مفتوح.", image: `${nana}/image-3.webp`, alt: "نانا 222، الرياض: رندر قريب لشرفة عند الشروق" },
    ],
    cards: {
      "nana-222": { caption: "البرج وشرفاته المنحنية في مواجهة السماء، وشرفة عن قرب، ولوحة خامات، ومسقط ثلاثي الأبعاد بمقطع مفتوح.", alt: "نانا 222، الرياض: رندر للبرج السكني بشرفاته المنحنية، من استوديوهات معمار" },
    },
    links: [
      { text: "مزيد من أعمالنا في الخليج: ستة مشاريع في دبي على صفحة الإمارات", href: regions.uae.path },
      { text: "التصور ثلاثي الأبعاد في الشرق الأوسط", href: regions.middleEast.path },
    ],
  },
  sectors: {
    eyebrow: "لمن نعمل",
    heading: ["لمن نصوّر.", "المطورون والمعماريون وفرق المبيعات."],
    items: [
      ["المطورون العقاريون", "رندر عقاري ثلاثي الأبعاد لإطلاق المشاريع على الخارطة في الرياض وجدة: صور ثابتة وفيلم جولة وأدوات بيع قبل البناء."],
      ["المعماريون والمصممون الداخليون", "تصور ثلاثي الأبعاد داخلي وخارجي للتصميم، لاعتماد العميل ولملفات البلدية والمطوّر الرئيسي."],
      ["الوسطاء وفرق المبيعات", "صور للكتيبات وجولات ويب وشاشات لمراكز المبيعات تُظهر وحدة لم تُبنَ بعد."],
    ],
  },
  why: { eyebrow: "لماذا يختار المطورون في السعودية استوديوهات معمار", heading: ["لماذا يختارنا المطورون.", "أمور يمكنك التحقق منها."] },
  articles: { eyebrow: "من المدونة", heading: ["قراءات عن السعودية.", "أدلة للمطورين."], paths: articlePaths },
  testimonials: { eyebrow: "آراء العملاء", heading: ["ماذا يقول", "عملاؤنا في السعودية."] },
  checklist: {
    eyebrow: "قائمة طلب عرض السعر",
    heading: ["ماذا ترسل إلينا", "للحصول على عرض سعر."],
    items: [
      ["المخططات والخامات", "المخططات والواجهات، بملفات أوتوكاد أو ريفيت إن توفرت، مع اتجاه الخامات وأي صور مرجعية. وإن لم تكتمل المخططات فالرسومات التخطيطية تكفي للبدء."],
      ["اللقطات وأين ستُستخدم", "عدد الرندرات الداخلية والخارجية التي تحتاجها، وهل تريد فيلماً أو جولة 360. وأخبرنا إن كانت لكتيب أو مركز مبيعات أو صفحة إعلان أو ملف وافي."],
      ["حجم المشروع وموعد الإطلاق", "موقع المشروع، في الرياض أو جدة أو أي مدينة أخرى في المملكة، وحجمه وموعد إطلاقه. وإن كان الموعد قريباً فأخبرنا: قد يُسلَّم العمل العاجل خلال يومين إلى ثلاثة أيام عمل بعد اعتماد المرحلة الرمادية."],
    ],
  },
  cta: {
    heading: ["هل تطلقون مشروعاً في الرياض أو جدة؟", "لنخطط للصور معاً."],
    body: "أرسل المخططات وموعد الإطلاق، ونرسل لك عرضاً مفصلاً بالريال السعودي لخدمات التصور ثلاثي الأبعاد.",
  },
};

export const saudiCopy: Record<Locale, UaeCopy> = { en, ar };
