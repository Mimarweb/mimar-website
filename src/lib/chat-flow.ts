import { localizeDigits, type Locale } from "@/i18n/config";

/**
 * The guided part of the website chat (src/components/contact-fab/AssistantChat.tsx): the service
 * groups, all 21 services and the follow-up questions with their tappable answers, in English and
 * Arabic. Edit questions here; the chat, the AI agent's instructions
 * (src/lib/ai/assistant-prompt.ts) and the quote pop-up all follow.
 *
 * Buttons are only a shortcut: a visitor can type at any point and the AI agent takes over.
 * `quote` is the English title the quote form and /admin/leads know (`services` in site-config.ts);
 * that list is shorter than this one, so the exact service is named in the description as well.
 * No prices, delivery times or contact details are asked for or given here.
 */

/** [English, Arabic] */
type Text = readonly [en: string, ar: string];

export type ChatQuestion = {
  ask: Text;
  /** Names the answer in the summary: "Site: Plot only". */
  label: Text;
  options: readonly Text[];
  /** Asks what drawings or material the visitor has; skipped when "Not sure" already asked. */
  material?: true;
};

export const chatGroupIds = ["architecture", "visualization", "interactive", "branding", "marketing"] as const;
export type ChatGroupId = (typeof chatGroupIds)[number];

export type ChatService = {
  id: string;
  group: ChatGroupId;
  name: Text;
  quote: string;
  questions: readonly ChatQuestion[];
  /** Replaces the group's "what to have ready" line. */
  ready?: Text;
};

export const chatGroups: Record<ChatGroupId, { name: Text; ready: Text }> = {
  architecture: {
    name: ["Architectural Design", "التصميم المعماري"],
    ready: [
      "To start, it helps to have the site location, any plot or survey details, the spaces you need and your budget range.",
      "للبدء، يفيدنا معرفة موقع الأرض وأي تفاصيل أو مسح لها، والمساحات التي تحتاجها، ونطاق ميزانيتك.",
    ],
  },
  visualization: {
    name: ["3D Visualization", "التصور ثلاثي الأبعاد"],
    ready: [
      "To start, it helps to have floor plans and elevations or CAD files, your materials and any reference images.",
      "للبدء، يفيدنا وجود المخططات والواجهات أو ملفات CAD، والمواد المطلوبة، وأي صور مرجعية.",
    ],
  },
  interactive: {
    name: ["Interactive Services", "الخدمات التفاعلية"],
    ready: [
      "To start, it helps to have floor plans and elevations or CAD files, the finishes and any renders you already have.",
      "للبدء، يفيدنا وجود المخططات والواجهات أو ملفات CAD، والتشطيبات، وأي صور رندر متوفرة لديك.",
    ],
  },
  branding: {
    name: ["Branding", "الهوية التجارية"],
    ready: [
      "To start, it helps to have any logo or brand material you already use and a few lines about the project.",
      "للبدء، يفيدنا وجود أي شعار أو مواد هوية تستخدمها حالياً، ونبذة قصيرة عن المشروع.",
    ],
  },
  marketing: {
    name: ["Marketing", "التسويق"],
    ready: [
      "To start, it helps to have links to your website or social pages, if you have them, and a few lines about the project.",
      "للبدء، يفيدنا وجود روابط موقعك أو صفحاتك على وسائل التواصل، إن وُجدت، ونبذة قصيرة عن المشروع.",
    ],
  },
};

const NOT_SURE: Text = ["Not sure", "لست متأكداً"];
const OTHER: Text = ["Something else", "شيء آخر"];
const YES: Text = ["Yes", "نعم"];
const NOT_YET: Text = ["Not yet", "ليس بعد"];

const DRAWINGS: ChatQuestion = {
  ask: ["Do you have drawings or CAD files?", "هل لديك مخططات أو ملفات CAD؟"],
  label: ["Drawings or CAD files", "المخططات أو ملفات CAD"],
  options: [["Yes, ready", "نعم، جاهزة"], ["Partly", "جزئياً"], NOT_YET],
  material: true,
};
const DRAWINGS_OR_RENDERS: ChatQuestion = {
  ask: ["Do you have drawings or renders ready?", "هل لديك مخططات أو صور رندر جاهزة؟"],
  label: ["Drawings or renders", "المخططات أو صور الرندر"],
  options: [["Drawings", "مخططات"], ["Renders", "صور رندر"], ["Both", "كلاهما"], NOT_YET],
  material: true,
};
const UNITS: ChatQuestion = {
  ask: ["How many units does the project have?", "كم عدد الوحدات في المشروع؟"],
  label: ["Units", "عدد الوحدات"],
  options: [["Up to 20", "حتى 20"], ["21 to 100", "من 21 إلى 100"], ["More than 100", "أكثر من 100"], NOT_SURE],
};
const PRINTING: ChatQuestion = {
  ask: ["Design only, or printing too?", "التصميم فقط أم الطباعة أيضاً؟"],
  label: ["Printing", "الطباعة"],
  options: [["Design only", "التصميم فقط"], ["Design and printing", "التصميم والطباعة"], NOT_SURE],
};

export const chatServices: readonly ChatService[] = [
  // Architectural Design
  {
    id: "building-design",
    group: "architecture",
    name: ["Residential & commercial design", "تصميم المباني السكنية والتجارية"],
    quote: "Architectural Design",
    questions: [
      {
        ask: ["What would you like designed?", "ما الذي تريد تصميمه؟"],
        label: ["Building", "نوع المبنى"],
        options: [["A house", "منزل"], ["Apartments", "شقق سكنية"], ["Commercial building", "مبنى تجاري"], OTHER],
      },
      {
        ask: ["What do you have so far?", "ما المتوفر لديك حتى الآن؟"],
        label: ["Available now", "المتوفر حالياً"],
        options: [["Plot only", "الأرض فقط"], ["Rough ideas or sketches", "أفكار أو رسوم أولية"], ["Drawings ready", "مخططات جاهزة"]],
        material: true,
      },
    ],
  },
  {
    id: "interior-design",
    group: "architecture",
    name: ["Interior design", "التصميم الداخلي"],
    quote: "Architectural Design",
    questions: [
      {
        ask: ["What kind of space is it?", "ما نوع المساحة؟"],
        label: ["Space", "نوع المساحة"],
        options: [["Home", "منزل"], ["Office", "مكتب"], ["Shop", "متجر"], ["Hotel or restaurant", "فندق أو مطعم"], OTHER],
      },
      {
        ask: ["Is it a new space or an existing one?", "هل المساحة جديدة أم قائمة؟"],
        label: ["Condition", "حالة المساحة"],
        options: [["New space", "مساحة جديدة"], ["Existing space", "مساحة قائمة"]],
      },
    ],
  },
  {
    id: "urban-planning",
    group: "architecture",
    name: ["Urban planning", "التخطيط العمراني"],
    quote: "Architectural Design",
    questions: [
      {
        ask: ["What are you planning?", "ما الذي تخطط له؟"],
        label: ["Development", "نوع التطوير"],
        options: [["Housing scheme", "مجمع سكني"], ["Mixed use", "متعدد الاستخدامات"], OTHER],
      },
      {
        ask: ["Do you have a site survey?", "هل لديك مسح للموقع؟"],
        label: ["Site survey", "مسح الموقع"],
        options: [["Yes, ready", "نعم، جاهز"], NOT_YET, NOT_SURE],
      },
    ],
  },
  {
    id: "topography-survey",
    group: "architecture",
    name: ["Smart topography survey", "المسح الطبوغرافي الذكي"],
    quote: "Architectural Design",
    ready: [
      "To start, it helps to have the site location and any plot or boundary details.",
      "للبدء، يفيدنا معرفة موقع الأرض وأي تفاصيل عنها أو عن حدودها.",
    ],
    questions: [
      {
        ask: ["Roughly how large is the site?", "ما المساحة التقريبية للموقع؟"],
        label: ["Site size", "مساحة الموقع"],
        options: [["A single plot", "قطعة أرض واحدة"], ["Several plots", "عدة قطع"], ["A large development site", "موقع تطوير كبير"], NOT_SURE],
      },
      {
        ask: ["Where is the site?", "أين يقع الموقع؟"],
        label: ["Location", "الموقع"],
        options: [["Pakistan", "باكستان"], ["Saudi Arabia", "السعودية"], ["UAE", "الإمارات"], ["Somewhere else", "مكان آخر"]],
      },
    ],
  },
  // 3D Visualization
  {
    id: "3d-views",
    group: "visualization",
    name: ["Interior & exterior renders", "رندر داخلي وخارجي"],
    quote: "3D Visualization",
    questions: [
      {
        ask: ["Which views do you need?", "ما المناظر التي تحتاجها؟"],
        label: ["Views", "المناظر"],
        options: [["Interior", "داخلية"], ["Exterior", "خارجية"], ["Both", "كلاهما"]],
      },
      {
        ask: ["Roughly how many images?", "كم عدد الصور تقريباً؟"],
        label: ["Number of images", "عدد الصور"],
        options: [["1 to 3", "من 1 إلى 3"], ["4 to 10", "من 4 إلى 10"], ["More than 10", "أكثر من 10"], NOT_SURE],
      },
    ],
  },
  {
    id: "aerials",
    group: "visualization",
    name: ["Aerials & context", "المناظير الجوية والسياق المحيط"],
    quote: "3D Visualization",
    questions: [
      {
        ask: ["What should the aerial views show?", "ما الذي ستعرضه المناظير الجوية؟"],
        label: ["Scope", "النطاق"],
        options: [["One building", "مبنى واحد"], ["A whole development", "مشروع كامل"], NOT_SURE],
      },
      DRAWINGS,
    ],
  },
  {
    id: "cinematics",
    group: "visualization",
    name: ["Cinematics & animation", "الأفلام السينمائية والتحريك"],
    quote: "Cinematics",
    questions: [
      {
        ask: ["What kind of film do you have in mind?", "ما نوع الفيلم الذي تفكر فيه؟"],
        label: ["Film", "نوع الفيلم"],
        options: [["Walkthrough", "جولة داخل المشروع"], ["Fly-through", "تحليق فوق المشروع"], ["Both", "كلاهما"], NOT_SURE],
      },
      {
        ask: ["Do you have a 3D model or drawings?", "هل لديك نموذج ثلاثي الأبعاد أو مخططات؟"],
        label: ["3D model or drawings", "النموذج أو المخططات"],
        options: [["3D model", "نموذج ثلاثي الأبعاد"], ["Drawings", "مخططات"], ["Both", "كلاهما"], NOT_YET],
        material: true,
      },
    ],
  },
  // Interactive Services
  {
    id: "vr-360-tours",
    group: "interactive",
    name: ["VR 360 tours", "جولات الواقع الافتراضي 360°"],
    quote: "VR 360 Tours",
    questions: [
      {
        ask: ["Where will you use the VR tour?", "أين ستستخدم جولة الواقع الافتراضي؟"],
        label: ["Used for", "الاستخدام"],
        options: [["Sales gallery", "صالة المبيعات"], ["Events", "الفعاليات"], ["Design review", "مراجعة التصميم"], NOT_SURE],
      },
      DRAWINGS_OR_RENDERS,
    ],
  },
  {
    id: "web-tours",
    group: "interactive",
    name: ["Web tours", "الجولات الإلكترونية"],
    quote: "Web Tours",
    questions: [
      {
        ask: ["What should the tour cover?", "ما الذي ستغطيه الجولة؟"],
        label: ["Tour covers", "نطاق الجولة"],
        options: [["One unit or home", "وحدة أو منزل واحد"], ["Several unit types", "عدة أنواع من الوحدات"], ["The whole project", "المشروع كاملاً"], NOT_SURE],
      },
      DRAWINGS_OR_RENDERS,
    ],
  },
  {
    id: "dual-screen-navigator",
    group: "interactive",
    name: ["Dual screen navigator", "شاشة العرض المزدوجة التفاعلية"],
    quote: "Dual Screen Navigator",
    questions: [
      {
        ask: ["Where will the screens be used?", "أين ستُستخدم الشاشات؟"],
        label: ["Used in", "مكان الاستخدام"],
        options: [["Sales office", "مكتب المبيعات"], ["Showroom", "صالة العرض"], ["Events", "الفعاليات"], NOT_SURE],
      },
      UNITS,
    ],
  },
  {
    id: "interactive-prints",
    group: "interactive",
    name: ["Interactive prints (AR)", "المطبوعات التفاعلية (واقع معزز)"],
    quote: "Interactive Prints",
    questions: [
      {
        ask: ["What will be printed?", "ما الذي سيُطبع؟"],
        label: ["Print", "المطبوعات"],
        options: [["Brochure", "كتيّب"], ["Hoarding or board", "لوحة إعلانية"], OTHER],
      },
      {
        ask: ["Is the print design ready?", "هل تصميم المطبوعات جاهز؟"],
        label: ["Print design", "تصميم المطبوعات"],
        options: [YES, NOT_YET, ["In progress", "قيد العمل"]],
      },
    ],
  },
  {
    id: "property-explorer",
    group: "interactive",
    name: ["Property explorer", "مستكشف العقارات"],
    quote: "Property Explorer",
    questions: [
      UNITS,
      {
        ask: ["Is it one building or several?", "هل هو مبنى واحد أم عدة مبانٍ؟"],
        label: ["Buildings", "المباني"],
        options: [["One building", "مبنى واحد"], ["Several buildings", "عدة مبانٍ"], ["Villas or houses", "فلل أو منازل"]],
      },
    ],
  },
  {
    id: "smart-home",
    group: "interactive",
    name: ["Virtual smart home", "المنزل الذكي الافتراضي"],
    quote: "Virtual Smart Home",
    questions: [
      {
        ask: ["Where will buyers see it?", "أين سيشاهده المشترون؟"],
        label: ["Shown in", "مكان العرض"],
        options: [["Showroom", "صالة العرض"], ["Online", "عبر الإنترنت"], ["Both", "كلاهما"], NOT_SURE],
      },
      {
        ask: ["Which features matter most?", "ما الميزات الأهم لك؟"],
        label: ["Features", "الميزات"],
        options: [["Lighting", "الإضاءة"], ["Blinds and curtains", "الستائر"], ["The full smart home", "المنزل الذكي كاملاً"], OTHER],
      },
    ],
  },
  // Branding
  {
    id: "branding-collateral",
    group: "branding",
    name: ["Brand identity & collateral", "الهوية التجارية وموادها"],
    quote: "Branding",
    questions: [
      {
        ask: ["Is it a new brand or a refresh?", "هل هي هوية جديدة أم تحديث لهوية قائمة؟"],
        label: ["Brand", "الهوية"],
        options: [["New brand", "هوية جديدة"], ["Refresh", "تحديث هوية قائمة"], NOT_SURE],
      },
      {
        ask: ["Is it for a company or a single project?", "هل هي لشركة أم لمشروع واحد؟"],
        label: ["For", "الجهة"],
        options: [["Company", "شركة"], ["Single project", "مشروع واحد"], ["Both", "كلاهما"]],
      },
    ],
  },
  {
    id: "stationery",
    group: "branding",
    name: ["Stationery", "القرطاسية"],
    quote: "Branding",
    questions: [
      {
        ask: ["Do you already have a logo?", "هل لديك شعار جاهز؟"],
        label: ["Logo", "الشعار"],
        options: [YES, NOT_YET, ["It needs a refresh", "يحتاج إلى تحديث"]],
      },
      PRINTING,
    ],
  },
  {
    id: "marketing-collateral",
    group: "branding",
    name: ["Marketing collateral", "المواد التسويقية"],
    quote: "Branding",
    questions: [
      {
        ask: ["What do you need?", "ما الذي تحتاجه؟"],
        label: ["Material", "المواد"],
        options: [["Brochure", "كتيّب"], ["Billboard", "لوحة طرق"], ["Hoarding", "سياج إعلاني للموقع"], ["Several of these", "أكثر من نوع"], OTHER],
      },
      PRINTING,
    ],
  },
  // Marketing
  {
    id: "digital-marketing",
    group: "marketing",
    name: ["Digital marketing", "التسويق الرقمي"],
    quote: "Marketing",
    questions: [
      {
        ask: ["Has the project launched?", "هل أُطلق المشروع؟"],
        label: ["Launched", "إطلاق المشروع"],
        options: [YES, NOT_YET, ["Launching soon", "سيُطلق قريباً"]],
      },
      {
        ask: ["What is the main goal?", "ما الهدف الرئيسي؟"],
        label: ["Goal", "الهدف"],
        options: [["Awareness", "التعريف بالمشروع"], ["More enquiries", "زيادة الاستفسارات"], ["Both", "كلاهما"]],
      },
    ],
  },
  {
    id: "social-media-marketing",
    group: "marketing",
    name: ["Social media marketing", "التسويق عبر وسائل التواصل"],
    quote: "Marketing",
    questions: [
      {
        ask: ["What do you need help with?", "بماذا تحتاج المساعدة؟"],
        label: ["Help with", "المطلوب"],
        options: [["Content", "المحتوى"], ["Paid ads", "الإعلانات المدفوعة"], ["Both", "كلاهما"]],
      },
      {
        ask: ["Are your pages already active?", "هل صفحاتك نشطة حالياً؟"],
        label: ["Pages active", "نشاط الصفحات"],
        options: [YES, NOT_YET, ["Some of them", "بعضها"]],
      },
    ],
  },
  {
    id: "web-development",
    group: "marketing",
    name: ["Web development", "تطوير المواقع الإلكترونية"],
    quote: "Marketing",
    questions: [
      {
        ask: ["Is it a new site or a redesign?", "هل هو موقع جديد أم إعادة تصميم؟"],
        label: ["Website", "الموقع الإلكتروني"],
        options: [["New site", "موقع جديد"], ["Redesign", "إعادة تصميم"]],
      },
      {
        ask: ["What is the site for?", "ما الغرض من الموقع؟"],
        label: ["Type", "النوع"],
        options: [["Company site", "موقع شركة"], ["Project page", "صفحة مشروع"], OTHER],
      },
    ],
  },
  {
    id: "seo",
    group: "marketing",
    name: ["SEO", "تحسين محركات البحث (SEO)"],
    quote: "Marketing",
    questions: [
      {
        ask: ["Is your website live?", "هل موقعك منشور؟"],
        label: ["Website live", "الموقع منشور"],
        options: [YES, NOT_YET],
      },
      {
        ask: ["Which country do you want to reach?", "ما الدولة التي تستهدفها؟"],
        label: ["Target country", "الدولة المستهدفة"],
        options: [["Pakistan", "باكستان"], ["Saudi Arabia", "السعودية"], ["UAE", "الإمارات"], ["USA", "الولايات المتحدة"], ["Several countries", "عدة دول"]],
      },
    ],
  },
  {
    id: "tv-commercials",
    group: "marketing",
    name: ["TV commercials", "الإعلانات التلفزيونية"],
    quote: "Marketing",
    questions: [
      {
        ask: ["Do you have a concept ready?", "هل لديك فكرة جاهزة للإعلان؟"],
        label: ["Concept", "فكرة الإعلان"],
        options: [YES, NOT_YET, ["Rough idea", "فكرة أولية"]],
      },
      {
        ask: ["Filmed, 3D, or both?", "تصوير فعلي أم ثلاثي الأبعاد أم كلاهما؟"],
        label: ["Format", "الأسلوب"],
        options: [["Filmed", "تصوير فعلي"], ["3D", "ثلاثي الأبعاد"], ["Both", "كلاهما"], NOT_SURE],
      },
    ],
  },
];

/** "Not sure, help me choose": what they have, then what they want, which leads to a group. */
export const helpHave: ChatQuestion = {
  ask: ["No problem. What do you have right now?", "لا مشكلة. ما المتوفر لديك الآن؟"],
  label: ["Available now", "المتوفر حالياً"],
  options: [["Only a plot or an idea", "أرض أو فكرة فقط"], ["Drawings or CAD files", "مخططات أو ملفات CAD"], ["A finished building", "مبنى مكتمل"], ["A project on sale", "مشروع معروض للبيع"]],
};
export const helpWant: { ask: Text; options: readonly { text: Text; group: ChatGroupId }[] } = {
  ask: ["And what would you like to do?", "وما الذي تريد تحقيقه؟"],
  options: [
    { text: ["Get it designed", "تصميم المشروع"], group: "architecture" },
    { text: ["Show it in images or film", "عرضه بالصور أو الأفلام"], group: "visualization" },
    { text: ["Let buyers explore it", "تمكين المشترين من استكشافه"], group: "interactive" },
    { text: ["Give it a name and look", "بناء اسم وهوية له"], group: "branding" },
    { text: ["Reach more buyers", "الوصول إلى مشترين أكثر"], group: "marketing" },
  ],
};

export const chatUi = {
  helpMeChoose: ["Not sure, help me choose", "لست متأكداً، ساعدني في الاختيار"],
  talk: ["Talk to the team", "تحدّث مع الفريق"],
  whichService: ["Which of these fits best?", "أي من هذه الخدمات يناسبك أكثر؟"],
  fits: ["{group} sounds right. Which of these fits best?", "يبدو أن {group} هو الأنسب. أي من هذه الخدمات يناسبك أكثر؟"],
  skip: ["Skip", "تخطٍّ"],
  startOver: ["Start over", "ابدأ من جديد"],
  askMore: ["Ask something else", "سؤال آخر"],
  askMoreReply: ["Of course. Type your question, or pick another service.", "بالتأكيد. اكتب سؤالك أو اختر خدمة أخرى."],
  service: ["Service", "الخدمة"],
  result: ["Thanks, here is what I have:", "شكراً، هذا ملخص طلبك:"],
  resultNext: ["Send it to the team as a quote request, or talk to them directly.", "أرسله إلى الفريق كطلب عرض سعر، أو تحدّث معهم مباشرة."],
  talkReply: ["Of course. How would you like to reach the team?", "بالتأكيد. كيف تفضّل التواصل مع الفريق؟"],
  call: ["Or call", "أو اتصل بنا"],
  whatsapp: ["WhatsApp", "واتساب"],
  book: ["Book a meeting", "احجز موعداً"],
  email: ["Email", "البريد الإلكتروني"],
  back: ["Back", "رجوع"],
} as const satisfies Record<string, Text>;

export const chatCountries: Record<string, Text> = {
  Pakistan: ["Pakistan", "باكستان"],
  "Saudi Arabia": ["Saudi Arabia", "السعودية"],
  UAE: ["UAE", "الإمارات"],
  USA: ["USA", "الولايات المتحدة"],
};

/** The text in the page's language, with Arabic digits where the site uses them. */
export function say(text: Text, lang: Locale): string {
  return localizeDigits(text[lang === "ar" ? 1 : 0], lang);
}

export function findChatService(id: string): ChatService | undefined {
  return chatServices.find((service) => service.id === id);
}

export function servicesInGroup(group: ChatGroupId): ChatService[] {
  return chatServices.filter((service) => service.group === group);
}

export type ChatAnswer = { label: string; value: string };

/**
 * What the visitor has told the chat so far. It fills in the quote form and the WhatsApp message.
 * `ai` is the AI agent's own summary of a typed conversation; it covers everything before it.
 */
export type ChatBrief = {
  ai?: { services: string[]; summary: string };
  notes: ChatAnswer[];
  picks: { service: string; answers: ChatAnswer[] }[];
};

export const emptyBrief: ChatBrief = { notes: [], picks: [] };

/** Choosing a service again starts its answers afresh. */
export function pickService(brief: ChatBrief, service: string): ChatBrief {
  return { ...brief, picks: [...brief.picks.filter((pick) => pick.service !== service), { service, answers: [] }] };
}

export function addAnswer(brief: ChatBrief, service: string, answer: ChatAnswer): ChatBrief {
  return { ...brief, picks: brief.picks.map((pick) => (pick.service === service ? { ...pick, answers: [...pick.answers, answer] } : pick)) };
}

/** The next question to ask, or null when the service has none left. */
export function nextQuestion(service: ChatService, from: number, brief: ChatBrief): number | null {
  for (let index = from; index < service.questions.length; index += 1) {
    if (!(service.questions[index].material && brief.notes.length > 0)) return index;
  }
  return null;
}

/** The brief as plain lines, in the page's language. Empty when nothing is known yet. */
export function briefText(brief: ChatBrief, lang: Locale): string {
  const line = (answer: ChatAnswer) => `${answer.label}: ${answer.value}`;
  const serviceLine = (ids: string[]) => {
    const names = ids.flatMap((id) => findChatService(id) ?? []).map((service) => say(service.name, lang));
    return names.length ? [`${say(chatUi.service, lang)}: ${names.join(lang === "ar" ? "، " : ", ")}`] : [];
  };
  return [
    ...(brief.ai ? [...serviceLine(brief.ai.services), ...(brief.ai.summary ? [brief.ai.summary] : [])] : []),
    ...brief.notes.map(line),
    ...brief.picks.flatMap((pick) => [...serviceLine([pick.service]), ...pick.answers.map(line)]),
  ].join("\n");
}

/** The English titles to tick in the quote form. */
export function briefQuoteServices(brief: ChatBrief): string[] {
  const ids = [...(brief.ai?.services ?? []), ...brief.picks.map((pick) => pick.service)];
  return [...new Set(ids.flatMap((id) => findChatService(id)?.quote ?? []))];
}
