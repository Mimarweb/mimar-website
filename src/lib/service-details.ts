import { architecturalSubServicePath } from "./architectural-sub-services";
import { brandingMarketingSubServicePath } from "./branding-marketing-sub-services";
import { threeDVisualizationSubServicePath } from "./three-d-visualization-sub-services";

export type ServiceDetail = {
  slug: string;
  title: string;
  /** Optional H1 when it should say more than `title` (the Arabic overlay sets it for every service; in English only Architectural Design does). */
  heading?: string;
  eyebrow: string;
  intro: string;
  hero: string;
  includedImage: string;
  heroType?: "image" | "video";
  outputs: string[];
  outputImages: string[];
  /** Optional link per output tile, by index, for outputs that have their own page. */
  outputLinks?: (string | undefined)[];
  processImage?: string;
  featuredMedia?: Array<
    | { type: "video"; src: string; title: string; poster?: string }
    | { type: "youtube" | "drive"; src: string; title: string }
    | { type: "placeholder"; title: string; note: string }
  >;
  demoUrl?: string;
  /** Live 360 tours (static pages under public/tours) linked from the service page. */
  tours?: { project: string; title: string; href: string; image: string; /** A Next.js page with an /ar twin, not a static Pano2VR file: the link is localized. */ page?: boolean }[];
  showFacts?: boolean;
  showProcessImage?: boolean;
  showProjects?: boolean;
  facts?: [string, string][];
  process: [string, string][];
  included: string[];
  includedLabel?: string;
  /** Child services shown as cards in place of the outputs grid (hub pages). */
  subServices?: string[];
  projects: string[];
  faqs: [string, string][];
  next: string;
};

// Same nesting as the old WordPress site: these live under
// /services/interactive-services/{slug}, every other service at /services/{slug}.
export const interactiveServicesSlug = "interactive-services";
export const interactiveSubServiceSlugs = [
  "vr-360-tours",
  "web-tours",
  "dual-screen-navigator",
  "interactive-prints",
  "property-explorer",
  "smart-home",
];

export function servicePath(slug: string) {
  if (interactiveSubServiceSlugs.includes(slug)) return `/services/${interactiveServicesSlug}/${slug}`;
  // Cinematics moved under 3D Visualization to match the old site's nested URL.
  if (slug === "cinematics") return threeDVisualizationSubServicePath(slug);
  return `/services/${slug}`;
}

// HMR Pano2VR tours restored at their old mim.archi URLs (public/tours/hmr/{unit}).
const hmrTours = [
  ["one-bedroom", "One Bedroom Apartment"],
  ["two-bedroom", "Two Bedroom Apartment"],
  ["three-bedroom", "Three Bedroom Apartment"],
  ["four-bedroom", "Four Bedroom Apartment"],
  ["penthouse", "Penthouse"],
  ["townhouse", "Townhouse"],
].map(([unit, title]) => ({
  project: "HMR",
  title,
  href: `/tours/hmr/${unit}`,
  // The penthouse export's preview.jpg is a blank wall; its card uses a lounge view stitched from the tour tiles.
  image: unit === "penthouse" ? "/tours/hmr/penthouse/penthouse-lounge.webp" : `/tours/hmr/${unit}/preview.webp`,
}));

export const serviceDetails: Record<string, ServiceDetail> = {
  "architectural-design": {
    slug: "architectural-design", title: "Architectural Design", heading: "Architectural Design Services", eyebrow: "Service 01 / 05",
    intro: "Mimar Studios provides architectural design services for buildings, interiors and master plans, from the first sketch to construction documents a contractor can build from.",
    hero: "/services/architectural-design/hero.webp",
    includedImage: "/services/architectural-design/architectural-design.webp",
    outputs: ["Residential and commercial design", "Interior design", "Urban planning", "Smart Topography Survey"],
    outputImages: ["/services/architectural-design/architectural-design.webp", "/services/architectural-design/interior-design.webp", "/services/architectural-design/urban-planning.webp", "/services/architectural-design/smart-topography.webp"],
    outputLinks: [
      architecturalSubServicePath("architectural-design-services"),
      architecturalSubServicePath("interior-design-services"),
      architecturalSubServicePath("urban-planning"),
      architecturalSubServicePath("smart-topography-survey"),
    ],
    processImage: "/services/architectural-design/process.webp",
    showFacts: false,
    facts: [["7+ years practising", "Studio"], ["120+ B2B clients", "Track record"], ["Residential to civic scale", "Typologies"], ["Concept to CD set", "Scope"]],
    process: [
      ["Project inception", "We agree the brief, study the site and its constraints, and set the goals for the building."],
      ["Schematic design", "Layout and mood board first, so the plan and the look are agreed early. Conceptual renders can be prepared with this first draft."],
      ["Design development", "Once the layout and mood board are approved, renders settle materials and light, and animation, walkthroughs and VR tours can follow."],
      ["Construction documents", "A drawing set with the details a contractor needs to price and build, with BIM when the project calls for it."],
    ],
    included: ["Interior layouts", "Facade design", "Landscape design", "Material specification", "Coordination drawings"],
    projects: ["nana-222", "dha-multan-highrise", "abuja"],
    faqs: [
      ["What do Mimar Studios’ architectural design services include?", "Architectural design services at Mimar Studios take a project from concept to construction documentation: the brief and site study, schematic design, design development and construction documents, with interior layouts, facade and landscape design, material specification and coordination drawings. BIM is also available."],
      ["What are the stages of architectural design?", "Project inception, schematic design with layout and mood board, design development and construction documents. Full renders and walkthroughs are prepared after the layout and look are agreed, before the construction drawings."],
      ["Do you design both interiors and exteriors?", "Yes. Full architectural design covers interior and exterior spaces as one coordinated package, and interior design is also available on its own."],
      ["Do you work at master plan scale?", "Yes. We design from a single residence to civic-scale master plans, with urban planning and a drone topography survey when the site needs them."],
      ["What do you need to start a design project?", "The site location and any survey or plot details, your brief, the spaces you need and your budget range. If you already have drawings, send them too."],
    ],
    next: "3d-visualization",
  },
  "3d-visualization": {
    slug: "3d-visualization", title: "3D Visualization", heading: "3D Visualization Services", eyebrow: "Service 02 / 05",
    intro: "Mimar Studios provides 3D visualization services: photorealistic interior and exterior renders, aerial views and cinematic walkthrough films, made from your drawings.",
    hero: "/services/3D_rendering.webp",
    includedImage: "/services/section-media/rendering-included.webp",
    // 3D Views (the first tile) covers both interior and exterior still renders.
    outputs: ["Interior and exterior renders", "Aerials and context", "Cinematics and animations"],
    outputImages: ["/services/3d-rendering/exterior.webp", "/services/3d-rendering/aerial.webp", "/services/3d-visualization/cinematics/hero.webp"],
    outputLinks: [threeDVisualizationSubServicePath("3d-views"), threeDVisualizationSubServicePath("aerials"), threeDVisualizationSubServicePath("cinematics")],
    processImage: "/services/3d-rendering/process.webp",
    // Switched off and kept: the general manager said turnaround, size, formats and revisions depend
    // on each client (10 Dec 2026), so no numbers are shown on the page. Do not turn on without asking.
    showFacts: false,
    facts: [["3 to 7 days per view", "Turnaround"], ["Up to 6000 px, 300 dpi", "Output"], ["Unlimited within scope", "Revisions"], ["JPG / TIFF / PNG", "Formats"]],
    process: [
      ["Brief and drawings", "You send floor plans, elevations or CAD files, the materials you have in mind and any reference images. We agree the views and the deadline."],
      ["3D model and greyscale views", "We build the 3D model and set up the cameras in grey, so the angles and the light are approved before detail is added."],
      ["Materials and lighting", "Materials, furniture, landscape and lighting go in, and you mark up a draft image with any changes."],
      ["Post-production and final files", "We finish the image in post-production and deliver high-resolution files for print and screen."],
    ],
    included: ["Interior stills", "Exterior stills", "Aerial views", "Day, dusk and night views"],
    projects: ["aark-residences", "divine-golf", "divine-residencia", "amer-al-ghurair", "nomi-downtown", "hmr", "lake-city", "faisal-hills", "faisal-town-ii"],
    faqs: [
      ["What do Mimar Studios’ 3D visualization services include?", "Our 3D visualization and 3D rendering services cover the full range of architectural visualization: photorealistic interior and exterior renders, aerial and context views, and cinematic walkthrough and fly-through films. VR 360 tours and interactive experiences are part of our interactive services."],
      ["What do you need to start?", "Floor plans and elevations or CAD files, a material direction and any reference images. Tell us which views you need and when."],
      ["How long does a 3D render take?", "It depends on the project: the number of views, how detailed each scene is and how quickly comments come back at each stage. We agree the timeline with you when we send the quote, and urgent deadlines can be discussed."],
      ["Do you charge per revision?", "Revisions within the agreed scope are included, and the scope is set with you in the quote. Comments are collected at the greyscale and draft stages, so most changes are made before the final image."],
      ["How much do 3D architectural rendering services cost?", "The price depends on the number of views, how detailed each scene is and the deadline. Films and aerials are priced separately. Send your drawings and the views you need and we will reply with a quote."],
    ],
    // Cinematics is now a real sub-page at /services/3d-visualization/cinematics
    // (src/lib/three-d-visualization-sub-services.ts), matching the old site's
    // nested URL - not a main-chain "next service" any more.
    next: "interactive-services",
  },
  "interactive-services": {
    // Content plan v2 (10 Dec 2026): same sections and design as Architectural Design and 3D Visualization; the
    // section headings, "Who it is for", the live tour cards and the call to action are in
    // src/content/pages/interactive-services.ts.
    slug: "interactive-services", title: "Interactive Services", heading: "Interactive 3D Services", eyebrow: "Service 03 / 05",
    intro: "Mimar Studios builds interactive 3D services for real estate: 360 virtual tours, VR walkthroughs and property explorers that let buyers move through a home before it is built.",
    hero: "/services/approved/vr-experiences.webp",
    includedImage: "/services/section-media/vr-included.webp",
    outputs: ["VR 360 Tours", "Web Tours", "Dual Screen Navigator", "Interactive Prints", "Property Explorer", "Virtual Smart Home"],
    outputImages: [],
    subServices: interactiveSubServiceSlugs,
    showFacts: false,
    processImage: "/services/approved/dual-screen.webp",
    process: [
      ["Brief and drawings", "You send floor plans, elevations or CAD files, the finishes and any renders you have, and tell us where buyers will see it: online, in the sales gallery, or both. We agree the rooms, views and features."],
      ["3D model and panoramas", "We build the 3D model, or start from the one made for your renders, and produce the 360° panoramas or the real-time scene."],
      ["Interaction and review", "Navigation, hotspots, floor plans, finish changes and unit details are added. You test a working version and mark any changes."],
      ["Launch and handover", "Web tours are hosted and embedded on your website. Headset and screen builds are installed in the sales gallery and your team is shown how to run them. Content can be updated after launch."],
    ],
    included: ["360° panoramas", "Hotspots and info cards", "Interactive floor plans", "Finish and material changes", "Hosting and website embed", "Sales-gallery setup"],
    // The page shows the studio's live tours instead (src/content/pages/interactive-services.ts).
    projects: [],
    faqs: [
      ["What do Mimar Studios’ interactive services include?", "Our interactive 3D services for real estate cover VR 360 tours, web tours that open in a browser, a dual screen navigator for sales galleries, interactive prints with augmented reality, a property explorer for choosing units, and a virtual smart home. Each is built from the project’s 3D model."],
      ["What is the difference between AR and VR?", "Augmented reality (AR) adds 3D content to what you already see: point a phone at one of our interactive prints and the building appears on the page. Virtual reality (VR) replaces what you see: with a headset, virtual reality real estate tours put the buyer inside the apartment at full scale."],
      ["Do your interactive services work on phones?", "Yes. Web tours and the property explorer open in the browser of a phone, tablet or computer with nothing to install, and interactive prints open with a phone. VR tours run on headsets."],
      ["What do you need to start?", "Floor plans and elevations or CAD files, the finishes, any renders you already have, and where the experience will be used: online, in a sales gallery, or both."],
      ["How much do interactive 3D services cost?", "The price depends on the number of units and rooms, the features (hotspots, finish changes, live availability) and whether screens or headsets are needed. Send your drawings and tell us how buyers will use it, and we will reply with a quote."],
    ],
    next: "branding",
  },
  "vr-360-tours": {
    slug: "vr-360-tours", title: "VR 360 Tours", eyebrow: "Interactive Services 01 / 06",
    intro: "One-to-one scale settles arguments a drawing cannot. Standing in the room is the fastest approval you will get.",
    hero: "/services/approved/vr-experiences.webp",
    includedImage: "/services/section-media/vr-included.webp",
    outputs: ["Headset builds", "360° stills", "Design review", "On-site kit"],
    outputImages: ["/projects/catalog/nomi-downtown/image-2.webp", "/projects/catalog/the-garden-residences/image-1.webp", "/projects/catalog/faisal-town-ii/image-1.webp", "/projects/catalog/karma-trinity/image-9.webp"],
    featuredMedia: [{ type: "youtube", src: "https://www.youtube.com/embed/FpS1b3TqV6k", title: "Virtual Model Apartments | VR 360° Walk-through" }],
    tours: hmrTours,
    showFacts: false,
    showProcessImage: false,
    process: [["Scope", "Rooms, routes and required interactions are agreed."], ["Build", "The real-time environment is optimized for immersive use."], ["Interactive review", "Material changes and custom interactions are configured and tested."], ["Handover", "The experience is installed and the team is trained."]],
    included: ["VR walk-throughs", "Interactive material changes", "Headset builds", "Sales-suite setup"],
    projects: ["karma-trinity", "the-garden-residences"],
    showProjects: false,
    faqs: [
      ["What is a VR 360 tour?", "A VR 360 tour lets a buyer look around a property that may not be built yet. We model the rooms in 3D, and the visitor explores them at real scale in a headset or as 360° views on a screen. The HMR tours on this page are live examples you can open now."],
      ["Do we need to buy headsets?", "Headsets can be supplied or configured on demand, and we can also work with existing compatible hardware."], ["Is VR worth it for a small scheme?", "A focused set of key spaces can be more useful than a full building. Our article on [virtual reality in real estate](/vr-real-estate/virtual-reality-in-real-estate) shows what buyers and developers use it for."], ["Can several people join at once?", "Multi-user review sessions are available where the brief needs them."],
      ["What do you need from us to start?", "Floor plans, elevations or a 3D model if you have one, and references for the finishes and furniture. We then agree which rooms to build, the route between them and any interactions, such as changing a material."],
      ["What is the difference between a VR tour and a web tour?", "A VR tour is built for headsets and works best in a sales suite or a design review. A web tour opens from a link in a phone or computer browser. Many projects use both, made from the same 3D model. If you are also considering film, read [how to choose between 360 video and an interactive tour](/blog/choose-between-360-video-interactive-virtual-tour-real-estate-format)."],
    ],
    next: "web-tours",
  },
  "web-tours": {
    slug: "web-tours", title: "Web Tours", eyebrow: "Interactive Services 02 / 06",
    intro: "A link is the lowest-friction sales tool. High-end 3D opens on a phone in three seconds and never needs installing.",
    hero: "/services/approved/web-360-updated.webp",
    includedImage: "/services/section-media/web360-included.webp",
    outputs: ["Linked panoramas", "Hotspots", "Finish switching", "Analytics"],
    outputImages: ["/projects/catalog/the-garden-residences/image-1.webp", "/projects/catalog/karma-trinity/image-7.webp", "/projects/catalog/abuja/image-4.webp", "/projects/catalog/faisal-town-ii/image-1.webp"],
    featuredMedia: [
      { type: "youtube", src: "https://www.youtube.com/embed/Q5_UBsqCKFE?start=2", title: "Web 360 experience" },
      { type: "youtube", src: "https://www.youtube.com/embed/xKdkrUyydYo", title: "Web 360 walkthrough" },
    ],
    demoUrl: "https://la-mirada.netlify.app/",
    showFacts: false,
    showProcessImage: false,
    process: [["Layout & 3D model", "The client provides the layout and references; we create the 3D model as the first step."], ["Render", "Panoramas are produced from the approved model."], ["Assemble", "Navigation, hotspots and interface styling are built into the experience."], ["Publish", "The tour is hosted and embedded with analytics."]],
    included: ["Linked 360 tours", "Hotspots & info cards", "Interactive material changes", "Sound changes"],
    tours: [{ project: "Foodpanda", title: "Pandamart Game & Virtual Tour", href: "/tours/pandamart", image: "/projects/foodpanda-pandamart/pandamart-game-tour-poster.webp", page: true }],
    projects: ["the-garden-residences", "abuja"],
    showProjects: false,
    faqs: [
      ["What is a web tour?", "A web tour is a set of linked 360° views that opens in a browser from a link, with no app to install. Visitors move from room to room, tap hotspots for details and switch finishes where the project needs it. You can send the link by message or email, or place it on the project website. To see when still images are enough, read [360 virtual tours vs static renders](/blog/360-virtual-tours-vs-static-renders-which-engages-real-estate-buyers)."],
      ["Can it be embedded in our CMS?", "Yes. It embeds like a video and works with common CMS platforms."], ["Does it work on older phones?", "It progressively adapts image quality to the device and connection."], ["Can we update it later?", "Yes. The experience can be updated after launch."],
      ["What do you need from us to start?", "The layout, and references for materials and furniture. We build the 3D model first and you approve it. Then we render the panoramas and add the navigation, hotspots and your interface styling."],
      ["Can we see how people use the tour?", "Yes. The tour is published with analytics, so you can follow how visitors use it after launch and decide what to update. Our guide to [360 video and interactive tours](/blog/choose-between-360-video-interactive-virtual-tour-real-estate-format) covers which format suits a sales gallery and which suits a remote campaign."],
    ],
    next: "dual-screen-navigator",
  },
  "dual-screen-navigator": {
    slug: "dual-screen-navigator", title: "Dual Screen Navigator", eyebrow: "Interactive Services 03 / 06",
    intro: "The agent drives, the buyer watches. One interface for control, one for spectacle - never the same screen.",
    hero: "/services/approved/dual-screen.webp",
    includedImage: "/services/section-media/dual-included.webp",
    outputs: ["Agent console", "Client wall", "Live inventory", "Presentation mode"],
    outputImages: ["/projects/catalog/aark-residences/image-2.webp", "/projects/catalog/aark-residences/image-4.webp", "/projects/catalog/nomi-downtown/image-1.webp", "/projects/catalog/faisal-hills/image-1.webp"],
    featuredMedia: [{ type: "youtube", src: "https://www.youtube.com/embed/ZoKw9NMGW5U", title: "Dual Screen Navigator: Revolutionizing Pre-Sales through 3D Tours" }],
    showFacts: false,
    showProcessImage: false,
    process: [["Touch-screen setup", "The experience works on any compatible touch-panel device."], ["Prototype", "A clickable prototype is prepared for testing and approval."], ["Build", "The application, CMS and inventory sync are developed."], ["Install", "Hardware is calibrated and the team is trained."]],
    included: ["Client display app", "Content CMS", "On-site install"],
    projects: ["aark-residences", "faisal-town-ii"],
    showProjects: false,
    faqs: [
      ["What is a Dual Screen Navigator?", "It is a sales gallery setup with two screens. The sales agent controls the 3D presentation from a touch panel, while buyers watch the result on a large display. The agent can move through units, views and availability during the conversation, and the buyers only see the finished presentation."],
      ["Do you supply the hardware?", "Hardware can be supplied directly or specified for a local integrator."], ["Do we need two screens?", "No. The experience can also work with one touch screen."],
      ["Who is it for?", "Developers and sales teams who present projects in a sales gallery, a showroom or at an exhibition. It is most useful when a project has many units and the agent needs to jump quickly to the one a buyer asks about."],
      ["Can we update the content and availability ourselves?", "Yes. The setup includes a content management system, and the unit inventory can be synced so the agent shows current availability."],
      ["What happens before it is installed?", "We prepare a clickable prototype for you to test and approve. After that we develop the application, install and calibrate the hardware on site, and train your sales team to use it."],
    ],
    next: "interactive-prints",
  },
  "interactive-prints": {
    slug: "interactive-prints", title: "Interactive Prints", eyebrow: "Interactive Services 04 / 06",
    intro: "Paper still gets carried home. Make it open a model of the building when the buyer gets there.",
    hero: "/services/approved/interactive-prints.webp",
    includedImage: "/services/section-media/prints-included.webp",
    outputs: ["AR brochures", "Hoardings & boards", "Marker design", "WebAR delivery"],
    outputImages: ["/projects/catalog/abuja/image-4.webp", "/projects/catalog/aurum-one/image-2.webp", "/projects/catalog/amerat-park/image-3.webp", "/projects/catalog/nana-222/image-1.webp"],
    featuredMedia: [{ type: "youtube", src: "https://www.youtube.com/embed/AyBk7gLrLkQ", title: "Interactive Brochure | mimAR" }],
    showFacts: false,
    showProcessImage: false,
    process: [["Custom collateral", "We create custom marketing collateral around the campaign and user journey."], ["Experience design", "Print and interaction flows are designed to match the brand."], ["AR build", "3D content and interactions are optimized to load quickly."], ["Print & test", "The physical piece and digital experience are tested together."]],
    included: ["Brochure design", "Physical prints", "Custom app", "AR content build"],
    projects: ["aurum-one", "nana-222"],
    showProjects: false,
    faqs: [
      ["What are interactive prints?", "They are printed pieces, such as brochures, hoardings and boards, that open a 3D model of the building on a phone through augmented reality. The buyer points the phone at the page and sees the project in three dimensions, at the sales gallery or later at home."],
      ["Do you provide a custom app?", "Yes. We provide custom apps according to the project requirements."], ["Can we add other interactive AR features?", "Yes. Videos and other AR features can be added as required."], ["Can both exterior and interior spaces be included?", "Yes. Both can be included, including interiors across multiple floors."],
      ["Do you handle both the design and the printing?", "Yes. We design the brochure or board, build the 3D content and produce the physical prints, then test the printed piece and the digital experience together before handover."],
    ],
    next: "property-explorer",
  },
  "property-explorer": {
    slug: "property-explorer", title: "Property Explorer", eyebrow: "Interactive Services 05 / 06",
    intro: "Buyers do not shop by unit number. They shop by floor, view and light - so the tool should let them.",
    hero: "/services/approved/property-explorer.webp",
    includedImage: "/services/section-media/property-included.webp",
    outputs: ["Filter by what matters", "View simulator", "Floor-plates", "Shortlist & lead"],
    outputImages: ["/projects/catalog/nomi-downtown/image-1.webp", "/projects/catalog/aark-residences/image-4.webp", "/projects/catalog/hmr/image-3.webp", "/projects/catalog/faisal-town-ii/image-1.webp"],
    featuredMedia: [{ type: "drive", src: "https://drive.google.com/file/d/1FzKVH3FZuCcJ8VsMYOmZlSVJStkBQRTq/preview", title: "Property Explorer | Mimar Studios" }],
    showFacts: false,
    showProcessImage: false,
    process: [["Inventory model", "Both the interior and exterior are modeled from the supplied project information."], ["Filters", "Price, availability, size, amenities, and day or night views are structured for exploration."], ["Build", "A custom executable or cloud deployment is created with CMS hookup."], ["Launch", "The experience is deployed for web and on-site use."]],
    included: ["Unit filter engine", "Floor-plate viewer", "Day & night views", "CRM linkage"],
    projects: ["nomi-downtown", "faisal-hills"],
    showProjects: false,
    faqs: [
      ["What is a property explorer?", "It is an interactive 3D model of your project that buyers use to find a unit. They filter by price, size, availability and amenities, open the floor plate, check the view by day or night, and save a shortlist that becomes an enquiry for your sales team."],
      ["Can it show sold units?", "Yes. Availability can sync from a sheet, CRM or API."], ["Which CRMs do you support?", "We connect to standard property CRMs and documented APIs."], ["Can agents use it in the gallery?", "Yes, when the experience is web-based. It works on compatible touchscreens and tablets."],
      ["What do you need from us to start?", "The architectural drawings or 3D model, the list of units with sizes and prices, and access to the sheet, CRM or API that holds availability."],
    ],
    next: "smart-home",
  },
  "smart-home": {
    slug: "smart-home", title: "Virtual Smart Home", eyebrow: "Interactive Services 06 / 06",
    intro: "Automation is invisible in a brochure. Let the buyer dim the room, close the blinds and watch the house answer.",
    hero: "/services/approved/virtual-smart-home.webp",
    includedImage: "/services/section-media/smart-included.webp",
    outputs: ["Scene control", "Device demos", "Day cycle", "Showroom kiosk"],
    outputImages: ["/projects/catalog/the-garden-residences/image-1.webp", "/projects/catalog/abuja/image-6.webp", "/projects/catalog/faisal-town-ii/image-1.webp", "/projects/catalog/karma-trinity/image-7.webp"],
    featuredMedia: [{ type: "drive", src: "https://drive.google.com/file/d/1D-eNw-eAgOUzw9qPD3uWkqYrenz8FVac/preview", title: "Virtual Smart Home | Mimar Studios" }],
    showFacts: false,
    showProcessImage: false,
    process: [["Real-time build", "The interior and smart-home systems are recreated in an interactive engine."], ["Scene design", "Lighting, climate, blinds and device scenes are configured around realistic use cases."], ["Interactions", "Touch, voice control, panels and other custom smart-home interactions are added as required."], ["Deploy", "The kiosk or tablet build is installed and tested on the target system."]],
    included: ["Scene simulation", "Device demos", "Custom control panels", "Developer showroom setup"],
    projects: ["the-garden-residences", "360-residences"],
    showProjects: false,
    faqs: [
      ["What is a virtual smart home?", "It is an interactive 3D version of the home where buyers can try the automation before the property is built. They dim the lights, close the blinds, change the climate settings and run scenes, and the room responds as they watch."],
      ["What equipment do we need?", "We provide recommendations; normally the setup uses compatible headsets and computer systems."], ["Can it match our automation brand?", "Yes. Controls and terminology can match the specified ecosystem."], ["Can we add custom interactions and panels?", "Yes. Interactions and control panels can be customized according to the requirement."],
      ["Where can buyers use it?", "On a kiosk in your showroom, on a tablet or in a headset. We install the build and test it on the system you plan to use. For more ways to use a headset in property sales, read about [virtual reality in real estate](/vr-real-estate/virtual-reality-in-real-estate)."],
    ],
    next: "branding",
  },
  branding: {
    // Content plan v5 (11 Dec 2026). The H1 is the page's biggest search ("branding services"); the title stays
    // "Branding" for the menu, cards and breadcrumb. The rest of the page is in src/content/pages/branding.ts.
    slug: "branding", title: "Branding", heading: "Branding Services", eyebrow: "Service 04 / 05",
    intro: "Mimar Studios offers real estate branding for developers: brand identity, brand guidelines, stationery, and the brochures and hoardings that launch a project.",
    hero: "/services/branding/hero.webp",
    includedImage: "/services/branding/hero.webp",
    outputs: ["Branding Collateral", "Corporate stationery", "Marketing collateral"],
    outputImages: ["/service-media/branding-identity.webp", "/services/branding/corporate-stationery.webp", "/services/branding/marketing-collateral.webp"],
    outputLinks: [
      brandingMarketingSubServicePath("branding", "branding-collateral"),
      brandingMarketingSubServicePath("branding", "stationery"),
      brandingMarketingSubServicePath("branding", "marketing-collateral"),
    ],
    showFacts: false,
    processImage: "/services/branding/process.webp",
    process: [
      ["Research", "We study the project, the buyers it is for and the competing projects around it."],
      ["Values and name", "We agree what the brand stands for and who it speaks to, and propose a naming direction if the project needs one."],
      ["Visual identity", "We design the logo system, colour palette, typography and visual language, and put them together in a brand manual."],
      ["Collateral and print", "The identity is applied to stationery and business cards, brochures, pamphlets, hoardings, billboards, standees, invitations, packaging and branded merchandise, and we manage the printing if you want."],
    ],
    included: ["Naming direction", "Brand guidelines", "Social media templates", "Signage", "Packaging and merchandise", "Printing and production"],
    projects: [],
    faqs: [
      ["What is real estate branding?", "Real estate branding is the name, logo, visual identity and message that make a developer or a project recognisable to buyers. Our branding services for real estate cover brand strategy and a naming direction, the logo and visual identity, brand guidelines, corporate stationery, and marketing collateral such as brochures, hoardings, billboards, invitations and other promotional materials. We can also manage the printing."],
      ["Can you create a brand identity from scratch?", "Yes. We can develop the strategy, naming direction, visual identity and full brand guidelines for a company or for a single project, as we did for the brand manuals of Olivia Residences and Aark Residences. Our article on brand vs company explains how the two differ."],
      ["Can you refresh an existing property brand?", "Yes. We can keep what people already recognise and improve the identity so it stays cohesive across digital and printed applications."],
      ["Can you arrange printing as well?", "Yes. We manage printing and production for approved stationery, brochures, packaging and other brand collateral."],
      ["How much do real estate branding services cost?", "It depends on the scope: a logo and stationery, a full brand identity with a brand manual, or a launch set with brochures and hoardings. Tell us what the project needs and we will reply with a quote."],
    ],
    next: "marketing",
  },
  marketing: {
    slug: "marketing", title: "Marketing", heading: "Marketing Services", eyebrow: "Service 05 / 05",
    intro: "Mimar Studios offers real estate marketing services for developers: digital marketing, social media campaigns, project websites, SEO and TV commercials.",
    hero: "/service-media/marketing-hero.webp",
    includedImage: "/service-media/marketing-hero.webp",
    outputs: ["Digital Marketing", "Social Media Marketing", "Web Development", "SEO & Online Visibility", "TV Commercials"],
    outputImages: ["/service-media/marketing-digital.webp", "/service-media/marketing-social.webp", "/service-media/marketing-web.webp", "/service-media/marketing-seo.webp", "/services/tv-commercials/tv-commercial-film-set.webp"],
    outputLinks: [
      brandingMarketingSubServicePath("marketing", "digital-marketing"),
      brandingMarketingSubServicePath("marketing", "social-media-marketing"),
      brandingMarketingSubServicePath("marketing", "web-development"),
      brandingMarketingSubServicePath("marketing", "seo"),
      "/services/marketing/tv-commercials-and-advertisements",
    ],
    processImage: "/service-media/marketing-process.webp",
    showFacts: false,
    facts: [["14+ countries served", "Reach"], ["120+ B2B clients", "Track record"], ["Renders to launch", "Scope"], ["SEO, paid & social", "Channels"]],
    process: [["Strategy", "Goals, target audiences and digital channels are defined to establish a focused marketing direction, after we study your project and current online presence."], ["Content", "We develop social media content, ads, articles and videos for your marketing strategy that communicate the brand and engage its audience, using renders and footage of your project."], ["Digital presence", "Websites, landing pages and online platforms are designed and developed to create a strong, accessible digital presence; we publish on social media and run the paid campaigns."], ["Growth", "SEO and digital optimization improve visibility, reach and long-term online performance. We look at website visits, engagement and enquiries, and adjust."]],
    included: ["Social media content", "Targeted social media ads", "Website and landing pages", "SEO and search optimization", "Search ads (SEM and PPC)", "Email and content marketing", "Audience analytics and reports", "Real estate showreels (DVCs) and billboard design"],
    projects: [],
    faqs: [
      ["What is real estate marketing?", "Real estate marketing is the work of putting a property project in front of the buyers it is meant for and turning their interest into enquiries. For a developer it usually means a project website, social media content and ads, search engine optimization and launch videos."],
      ["Do you design the brand as well as run the campaign?", "Yes. Brand identity, collateral and campaign strategy are handled as one integrated service."],
      ["Can you build a project microsite or landing page?", "Yes. Web development is part of the service, often built around the same renders and tours we produce. We offer custom and WordPress real estate websites."],
      ["Do you handle paid and organic together?", "Yes. SEO, content, paid social and search are planned as one channel mix, not separately. SEO is the unpaid side of search; SEM and PPC are the paid ads."],
      ["How much do real estate marketing services cost?", "It depends on the channels, how long the campaign runs and what has to be made. Share your project and we send a quote."],
    ],
next: "architectural-design",
  },
};
