import type { Locale } from "@/i18n/config";

type ProjectsCopy = {
  title: string;
  description: string;
  keywords: string[];
  home: string;
  breadcrumbName: string;
  itemListName: string;
  eyebrow: string;
  heading1: string;
  heading2: string;
  /** Text under the project grid; [label](/path) becomes a link. */
  about: { heading: string; paragraphs: string[] };
};

export const projectsContent: Record<Locale, ProjectsCopy> = {
  en: {
    title: "Architecture & 3D Visualization Projects | Mimar Studios",
    description:
      "Explore Mimar Studios' portfolio of residential, hospitality, corporate, and public projects delivered for clients in 14+ countries.",
    keywords: ["architecture projects", "3D visualization portfolio", "architectural rendering portfolio", "interior visualization"],
    home: "Home",
    breadcrumbName: "Projects",
    itemListName: "Mimar Studios projects",
    eyebrow: "/ Index",
    heading1: "All",
    heading2: "Projects",
    about: {
      heading: "About these projects",
      paragraphs: [
        "The projects on this page cover residential towers and communities, mixed-use and retail developments, a public leisure destination, home interiors and a café. They are in the UAE, Saudi Arabia, Oman, Pakistan, Nigeria and the United States.",
        "Some began with [architectural design](/services/architectural-design), others with [3D visualization](/services/3d-visualization) of a design our client already had. Each project page shows the renders at full size and explains what they were made to show, from the building in its surroundings to the materials inside a single room.",
        "If you are planning something similar, open the project closest to yours and [tell us what you have in mind](/contact). It gives us a shared starting point for the style, the views and the level of detail you need.",
      ],
    },
  },
  ar: {
    title: "مشاريع العمارة والتصور ثلاثي الأبعاد | استوديوهات معمار",
    description:
      "استكشف أعمال استوديوهات معمار من المشاريع السكنية والضيافية والتجارية والعامة المُنجزة لعملاء في أكثر من 14 دولة.",
    keywords: ["مشاريع العمارة", "معرض أعمال التصور ثلاثي الأبعاد", "معرض أعمال التصيير المعماري", "التصور الداخلي"],
    home: "الرئيسية",
    breadcrumbName: "المشاريع",
    itemListName: "مشاريع استوديوهات معمار",
    eyebrow: "/ الفهرس",
    heading1: "كل",
    heading2: "المشاريع",
    about: {
      heading: "عن هذه المشاريع",
      paragraphs: [
        "تشمل المشاريع في هذه الصفحة الأبراج والمجتمعات السكنية، والمشاريع متعددة الاستخدامات والتجارية، ووجهة ترفيهية عامة، والتصميم الداخلي للمنازل، ومقهى. وتقع في الإمارات والسعودية وعُمان وباكستان ونيجيريا والولايات المتحدة.",
        "بدأ بعضها من [التصميم المعماري](/services/architectural-design)، وبعضها من [التصور ثلاثي الأبعاد](/services/3d-visualization) لتصميم جاهز لدى العميل. وتعرض صفحة كل مشروع الصور بالحجم الكامل وتشرح ما صُمّمت لإظهاره، من المبنى في محيطه إلى الخامات داخل غرفة واحدة.",
        "إذا كنت تخطط لمشروع مشابه، فافتح المشروع الأقرب إلى فكرتك و[أخبرنا بما تفكر فيه](/contact). يمنحنا ذلك نقطة بداية مشتركة للأسلوب والمشاهد ومستوى التفاصيل الذي تحتاجه.",
      ],
    },
  },
};

type ProjectDetailCopy = {
  titleSuffix: string;
  narrative: (location: string) => string;
};

export const projectDetailContent: Record<Locale, ProjectDetailCopy> = {
  en: {
    titleSuffix: " | Mimar Studios",
    narrative: (location) =>
      `The project was developed as a focused design study, balancing the character of ${location} with a clear material and spatial direction. Every view was composed to communicate the design before delivery.`,
  },
  ar: {
    titleSuffix: " | استوديوهات معمار",
    narrative: (location) =>
      `طُوِّر المشروع كدراسة تصميمية مركّزة، توازن بين طابع ${location} وتوجه واضح للخامات والمساحات. صُمِّم كل مشهد لنقل فكرة التصميم قبل التسليم.`,
  },
};
