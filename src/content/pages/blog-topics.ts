import type { Locale } from "@/i18n/config";

/**
 * Text under the article list on the blog index and on every category page (21 Dec 2026, SEO_MIGRATION.md
 * point 76), keyed by the English page path. `[words](/english-path)` becomes a link in the page language, so
 * link only to articles that have an Arabic version. The Arabic has not had a native review yet.
 */
export type BlogTopicCopy = { heading: string; paragraphs: string[] };

export const blogTopics: Record<string, Record<Locale, BlogTopicCopy>> = {
  "/blog": {
    en: {
      heading: "What we write about",
      paragraphs: [
        "This blog is for developers, architects and sales teams who need to show a building before it exists. We write about the work we do every day: planning renders, choosing between a tour and an animation, preparing files for a studio and presenting a project to buyers.",
        "If you are planning a launch, start with [what drives 3D rendering cost in Dubai](/blog/what-drives-3d-architectural-rendering-cost-dubai-real-estate-launches) and [the project files to hand over early](/blog/key-project-assets-hand-over-your-rendering-agency-early). If you are new to the subject, [Visualizing Architecture](/blog/visualizing-architecture) explains the basics.",
        "Several articles look at one market, such as Saudi Arabia, the UAE, Pakistan or the United States, because rules and buyers differ from place to place. If your question is not answered here, [ask our team](/contact).",
      ],
    },
    ar: {
      heading: "عمّا نكتب",
      paragraphs: [
        "هذه المدونة للمطورين والمعماريين وفرق المبيعات الذين يحتاجون إلى عرض المبنى قبل وجوده. نكتب عن العمل الذي نقوم به كل يوم: تخطيط الصور المعمارية، والاختيار بين الجولة والرسوم المتحركة، وتجهيز الملفات للاستوديو، وتقديم المشروع للمشترين.",
        "إذا كنت تخطط لإطلاق مشروع، فابدأ بمقال [العوامل المؤثرة في تكلفة الرندر المعماري في دبي](/blog/what-drives-3d-architectural-rendering-cost-dubai-real-estate-launches) ثم [ملفات المشروع التي ينبغي تسليمها مبكراً](/blog/key-project-assets-hand-over-your-rendering-agency-early). وإذا كان الموضوع جديداً عليك، فمقال [التصور المعماري](/blog/visualizing-architecture) يشرح الأساسيات.",
        "تتناول عدة مقالات سوقاً واحدة، مثل السعودية أو الإمارات أو باكستان أو الولايات المتحدة، لأن الأنظمة والمشترين يختلفون من مكان إلى آخر. وإذا لم تجد إجابة سؤالك في هذه المقالات، [فاسأل فريقنا](/contact) مباشرة.",
      ],
    },
  },
  "/blog/3d-visualization": {
    en: {
      heading: "Where to start with 3D visualization",
      paragraphs: [
        "These articles cover still renders, walkthroughs and animation for property projects. Most readers come with one of three questions: what it costs, what to prepare and which format to choose.",
        "For cost, read [what drives rendering cost in Dubai](/blog/what-drives-3d-architectural-rendering-cost-dubai-real-estate-launches) or [how to compare animation quotes in Pakistan](/blog/evaluate-quotes-from-3d-animation-companies-pakistan-real-estate). For preparation, use the list of [files to hand over early](/blog/key-project-assets-hand-over-your-rendering-agency-early). For format, see [3D rendering or photography](/blog/3d-rendering-vs-photography-real-estate-saudi-projects-choose).",
        "To see the finished work, visit our [3D visualization service](/services/3d-visualization) or the [projects page](/projects).",
      ],
    },
    ar: {
      heading: "من أين تبدأ مع التصور ثلاثي الأبعاد",
      paragraphs: [
        "تتناول هذه المقالات الصور الثابتة والجولات المعمارية والرسوم المتحركة للمشاريع العقارية. ويأتي معظم القراء بأحد ثلاثة أسئلة: كم التكلفة، وماذا نجهّز، وأي صيغة نختار.",
        "عن التكلفة، اقرأ [العوامل المؤثرة في تكلفة الرندر في دبي](/blog/what-drives-3d-architectural-rendering-cost-dubai-real-estate-launches) أو [كيف تقارن عروض أسعار الرسوم المتحركة في باكستان](/blog/evaluate-quotes-from-3d-animation-companies-pakistan-real-estate). وعن التجهيز، استخدم قائمة [الملفات التي ينبغي تسليمها مبكراً](/blog/key-project-assets-hand-over-your-rendering-agency-early). وعن الصيغة، اقرأ [الرندر ثلاثي الأبعاد أم التصوير](/blog/3d-rendering-vs-photography-real-estate-saudi-projects-choose).",
        "ولمشاهدة الأعمال المكتملة، زر [خدمة التصور ثلاثي الأبعاد](/services/3d-visualization) أو [صفحة المشاريع](/projects).",
      ],
    },
  },
  "/blog/vr-real-estate": {
    en: {
      heading: "Choosing an interactive format",
      paragraphs: [
        "Tours, headsets and interactive maps do different jobs, and the right one depends on where the buyer will use it. Someone abroad needs a link that opens on a phone. A visitor in a sales gallery can put on a headset or use a large touch screen.",
        "Two articles help with that choice: [360 video or an interactive tour](/blog/choose-between-360-video-interactive-virtual-tour-real-estate-format) and [virtual tours or static renders](/blog/360-virtual-tours-vs-static-renders-which-engages-real-estate-buyers). For large projects with many units, read [how to choose a property selector](/blog/how-to-choose-an-interactive-property-selector-for-off-plan-sales-in-riyadh).",
        "You can try live examples on our [web tours](/services/interactive-services/web-tours) and [VR 360 tours](/services/interactive-services/vr-360-tours) pages.",
      ],
    },
    ar: {
      heading: "اختيار الصيغة التفاعلية المناسبة",
      paragraphs: [
        "تؤدي الجولات والنظارات والخرائط التفاعلية أدواراً مختلفة، ويعتمد الاختيار على المكان الذي سيستخدمها فيه المشتري. فمن يقيم في الخارج يحتاج إلى رابط يُفتح على الهاتف، أما زائر صالة المبيعات فيمكنه ارتداء النظارة أو استخدام شاشة لمسية كبيرة.",
        "يساعدك مقالان على هذا الاختيار: [فيديو 360 أم الجولة التفاعلية](/blog/choose-between-360-video-interactive-virtual-tour-real-estate-format) و[الجولات الافتراضية أم الصور الثابتة](/blog/360-virtual-tours-vs-static-renders-which-engages-real-estate-buyers). وللمشاريع الكبيرة ذات الوحدات الكثيرة، اقرأ [كيف تختار أداة اختيار الوحدات](/blog/how-to-choose-an-interactive-property-selector-for-off-plan-sales-in-riyadh).",
        "ويمكنك تجربة أمثلة حية في صفحتي [الجولات الإلكترونية](/services/interactive-services/web-tours) و[جولات الواقع الافتراضي 360°](/services/interactive-services/vr-360-tours).",
      ],
    },
  },
  "/blog/architecture": {
    en: {
      heading: "What these architecture articles cover",
      paragraphs: [
        "Some of these articles explain how a building project works. [The stages of architectural design](/blog/architecture/stages-of-architectural-design) follows a project from the first idea to construction, and [residential vs commercial architecture](/blog/architecture/residential-vs-commercial-architecture) shows how the type of building changes the brief.",
        "Others deal with the rules and conditions of one place. There are guides to [Al Sa'fat green building compliance in Dubai](/blog/al-sa-fat-green-building-compliance-in-dubai-architectural-design-guide), [coastal flood zones in Miami](/blog/architectural-design-for-coastal-flood-zones-the-miami-guide) and [mixed-use master planning in Saudi Arabia](/blog/approach-mixed-use-master-planning-retail-entertainment-hubs-saudi). Regulations change, so confirm the current requirements with the local authority before you design to them.",
        "If you have a site or a sketch and want to know what comes next, see our [architectural design service](/services/architectural-design). You can also browse the [projects](/projects) for earlier work.",
      ],
    },
    ar: {
      heading: "ما الذي تغطيه مقالات العمارة",
      paragraphs: [
        "يشرح بعض هذه المقالات كيف يسير مشروع البناء. يتتبع مقال [مراحل التصميم المعماري](/blog/architecture/stages-of-architectural-design) المشروع من الفكرة الأولى إلى التنفيذ، ويوضح مقال [العمارة السكنية مقابل التجارية](/blog/architecture/residential-vs-commercial-architecture) كيف يغيّر نوع المبنى متطلبات التصميم.",
        "ويتناول بعضها الآخر أنظمة مكان بعينه وظروفه. فهناك أدلة عن [نظام السعفات للمباني الخضراء في دبي](/blog/al-sa-fat-green-building-compliance-in-dubai-architectural-design-guide)، و[مناطق الفيضانات الساحلية في ميامي](/blog/architectural-design-for-coastal-flood-zones-the-miami-guide)، و[المخططات العامة متعددة الاستخدامات في السعودية](/blog/approach-mixed-use-master-planning-retail-entertainment-hubs-saudi). تتغير الأنظمة، لذا تأكد من المتطلبات الحالية لدى الجهة المحلية المختصة قبل التصميم وفقها.",
        "وإذا كانت لديك أرض أو رسم أولي وتريد معرفة الخطوة التالية، فاطلع على [خدمة التصميم المعماري](/services/architectural-design) لدينا. وتشرح الصفحة ما نقدمه في كل مرحلة، ويمكنك أيضاً تصفح [المشاريع](/projects) لترى أعمالاً سابقة.",
      ],
    },
  },
  "/blog/real-estate-tech": {
    en: {
      heading: "Selling property with the right tools",
      paragraphs: [
        "PropTech is a wide term. For a developer it usually means the tools that help a buyer understand a project and help the sales team follow up: 3D models, tours, a project website and digital campaigns.",
        "For launch planning, read [how to build a condo marketing strategy in Miami](/blog/build-pre-construction-condo-marketing-strategy-miami) and [the sales material needed for Dubai broker roadshows](/blog/what-real-estate-sales-collateral-do-developers-need-dubai-broker). For the brand behind the project, see [developer brand identity and buyer trust](/blog/real-estate-developer-brand-identity-building-buyer-trust-for-off-plan-launches).",
        "The articles with 2022 in the title show how the tools looked at that time, so check newer versions before you choose software. Our own work in this area is on the [marketing](/services/marketing) and [branding](/services/branding) pages.",
      ],
    },
    ar: {
      heading: "بيع العقارات بالأدوات المناسبة",
      paragraphs: [
        "تقنية العقارات مصطلح واسع. وتعني للمطور عادةً الأدوات التي تساعد المشتري على فهم المشروع وتساعد فريق المبيعات على المتابعة: النماذج ثلاثية الأبعاد والجولات وموقع المشروع والحملات الرقمية.",
        "لتخطيط الإطلاق، اقرأ [كيف تبني استراتيجية تسويق للشقق قبل الإنشاء في ميامي](/blog/build-pre-construction-condo-marketing-strategy-miami) و[المواد البيعية اللازمة لجولات الوسطاء في دبي](/blog/what-real-estate-sales-collateral-do-developers-need-dubai-broker). وعن العلامة التجارية خلف المشروع، اقرأ [هوية المطور العقاري وثقة المشترين](/blog/real-estate-developer-brand-identity-building-buyer-trust-for-off-plan-launches).",
        "تعرض المقالات التي يحمل عنوانها عام 2022 الأدوات كما كانت في ذلك الوقت، لذا راجع الإصدارات الأحدث قبل اختيار أي برنامج. وتجد أعمالنا في هذا المجال في صفحتي [التسويق](/services/marketing) و[العلامة التجارية](/services/branding).",
      ],
    },
  },
  "/category/metaverse": {
    en: {
      heading: "How to use these metaverse articles",
      paragraphs: [
        "The metaverse is a general name for shared 3D worlds that people visit through a screen or a headset. These articles explain the idea in plain language, without assuming you know the technical terms.",
        "If you are new to the topic, begin with the [six common questions about the metaverse](/metaverse/top-6-questions-about-the-metaverse). [The technologies behind it](/metaverse/technologies-in-metaverse) then explains what makes these worlds work. If you want to build for them, read [how to become a metaverse developer](/metaverse/how-to-become-a-metaverse-developer).",
        "Two articles deal with ownership: [how to buy an NFT](/metaverse/how-to-buy-nft) and [real estate in the metaverse](/metaverse/top-six-faqs-about-real-estate-in-the-metaverse). Most of these guides date from 2022. Platforms, prices and rules have changed since then, so treat them as background and check current information before you spend money.",
        "For a business view, see our [guide to metaverse development](/metaverse-development-a-complete-guide-for-businesses). If your goal is to show a real building in 3D, the [VR 360 tours](/services/interactive-services/vr-360-tours) page is a better place to start.",
        "Have a project in mind and not sure whether it needs a virtual world, a tour or a simple web page? [Tell us what you want visitors to do](/contact) and we will suggest the format that fits.",
      ],
    },
    ar: {
      heading: "كيف تستفيد من مقالات الميتافيرس",
      paragraphs: [
        "الميتافيرس اسم عام لعوالم ثلاثية الأبعاد مشتركة يزورها الناس عبر الشاشة أو النظارة. تشرح هذه المقالات الفكرة بلغة بسيطة، دون افتراض أنك تعرف المصطلحات التقنية.",
        "إذا كان الموضوع جديداً عليك، فابدأ بمقال [ستة أسئلة شائعة عن الميتافيرس](/metaverse/top-6-questions-about-the-metaverse). ثم يشرح مقال [التقنيات التي تقف خلفه](/metaverse/technologies-in-metaverse) كيف تعمل هذه العوالم. وإذا أردت البناء فيها، فاقرأ [كيف تصبح مطوّر ميتافيرس](/metaverse/how-to-become-a-metaverse-developer).",
        "ويتناول مقالان موضوع الملكية: [كيف تشتري رمز NFT](/metaverse/how-to-buy-nft) و[العقارات في الميتافيرس](/metaverse/top-six-faqs-about-real-estate-in-the-metaverse). يعود معظم هذه الأدلة إلى عام 2022، وقد تغيّرت المنصات والأسعار والأنظمة منذ ذلك الحين، لذا اعتبرها خلفية عامة وراجع المعلومات الحالية قبل إنفاق أي مال.",
        "ومن منظور الأعمال، اطلع على [دليل تطوير الميتافيرس للشركات](/metaverse-development-a-complete-guide-for-businesses). أما إذا كان هدفك عرض مبنى حقيقي بالأبعاد الثلاثية، فصفحة [جولات الواقع الافتراضي 360°](/services/interactive-services/vr-360-tours) بداية أفضل، وفيها جولات حية يمكنك فتحها مباشرة.",
        "هل لديك مشروع ولا تعرف إن كان يحتاج إلى عالم افتراضي أو جولة أو صفحة ويب بسيطة؟ [أخبرنا بما تريد أن يفعله الزوار](/contact) وسنقترح الصيغة المناسبة. ومن المفيد أن تذكر من هم الزوار، والجهاز الذي سيستخدمونه، وما لديك من نماذج أو مخططات.",
      ],
    },
  },
  "/category/vr-real-estate": {
    en: {
      heading: "AR and VR in plain words",
      paragraphs: [
        "Virtual reality replaces what you see: you put on a headset and stand inside a 3D space. Augmented reality adds to what you see: you point a phone at a page or an empty plot, and a 3D model appears on top of it. The article on [telling AR and VR apart](/vr-real-estate/how-can-you-easily-distinguish-augmented-virtual-reality) goes through the difference in detail.",
        "In property, VR suits a sales suite or a design review, where people have time to look around at real scale. AR suits brochures, hoardings and site visits. Start with [the uses of virtual reality in real estate](/vr-real-estate/virtual-reality-in-real-estate) or [five ways VR is changing the industry](/vr-real-estate/5-ways-how-virtual-reality-is-transforming-the-real-estate-industry).",
        "These are some of our older articles, so the devices they name may have newer versions. For recent advice on choosing a format, go to [AR and VR in real estate](/blog/vr-real-estate). To see both at work, look at our [VR 360 tours](/services/interactive-services/vr-360-tours) and [interactive prints](/services/interactive-services/interactive-prints).",
        "Not sure which one your project needs? [Tell us where buyers will see it](/contact), on a phone at home or in your sales gallery, and we will suggest where to begin.",
      ],
    },
    ar: {
      heading: "الواقع المعزز والافتراضي بكلمات بسيطة",
      paragraphs: [
        "يستبدل الواقع الافتراضي ما تراه: ترتدي النظارة فتقف داخل مساحة ثلاثية الأبعاد. أما الواقع المعزز فيضيف إلى ما تراه: توجّه الهاتف إلى صفحة أو أرض خالية فيظهر فوقها نموذج ثلاثي الأبعاد. ويشرح مقال [التمييز بين الواقع المعزز والافتراضي](/vr-real-estate/how-can-you-easily-distinguish-augmented-virtual-reality) الفرق بالتفصيل.",
        "في العقارات، يناسب الواقع الافتراضي صالة المبيعات أو مراجعة التصميم، حيث يتوفر الوقت للتجول بالحجم الحقيقي. ويناسب الواقع المعزز الكتيبات واللوحات الإعلانية وزيارات الموقع. ابدأ بمقال [استخدامات الواقع الافتراضي في العقارات](/vr-real-estate/virtual-reality-in-real-estate) أو [خمس طرق يغيّر بها الواقع الافتراضي القطاع](/vr-real-estate/5-ways-how-virtual-reality-is-transforming-the-real-estate-industry).",
        "هذه من مقالاتنا الأقدم، لذا قد تكون للأجهزة المذكورة فيها إصدارات أحدث. وللحصول على نصائح حديثة حول اختيار الصيغة، انتقل إلى [الواقع المعزز والافتراضي في العقارات](/blog/vr-real-estate). ولمشاهدة التقنيتين عملياً، اطلع على [جولات الواقع الافتراضي 360°](/services/interactive-services/vr-360-tours) و[المطبوعات التفاعلية](/services/interactive-services/interactive-prints) لدينا.",
        "لست متأكداً أيهما يحتاجه مشروعك؟ [أخبرنا أين سيشاهده المشترون](/contact)، على الهاتف في المنزل أو في صالة المبيعات، وسنقترح عليك من أين تبدأ. ويكفي في البداية أن ترسل المخططات ونبذة قصيرة عن المشروع والجمهور الذي تستهدفه.",
      ],
    },
  },
};
