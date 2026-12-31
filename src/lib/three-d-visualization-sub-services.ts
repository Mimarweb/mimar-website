// Sub-service pages under /services/3d-visualization/{slug}, matching the old
// WordPress URLs. Copy is carried over from the old pages word for word (see
// SEO_MIGRATION.md §0.2); only the layout follows the new design.

import type { MediaSlide } from "@/components/ui/MediaSlider";
import { mediaUrl } from "@/lib/media";

export const threeDVisualizationSlug = "3d-visualization";

export type ThreeDVisualizationSection = {
  heading: string;
  body: string[];
  /** Project slugs from site-config shown as a small linked gallery under this section. */
  projects: string[];
  /**
   * Optional slide gallery shown beside this section's copy, in place of a
   * linked project grid. A slide plays a real video on click only when one
   * is given - most of the old site's per-slide videos were hosted on a
   * third-party bucket that no longer exists (see SEO_MIGRATION.md).
   */
  slides?: MediaSlide[];
};

export type ThreeDVisualizationSubService = {
  slug: string;
  /** Old WordPress <title>, kept for SEO continuity. */
  seoTitle: string;
  seoDescription: string;
  title: string;
  tagline: string;
  hero: string;
  sections: ThreeDVisualizationSection[];
  /** Real showreel embeds shown once, after the sections, in place of the old page's own video wall. */
  media?: { type: "drive"; src: string; title: string; poster?: string }[];
  benefits: [string, string][];
  benefitsImage: string;
  ctaEyebrow?: string;
  cta: {
    heading: [string, string];
    body: string;
    primaryLabel?: string;
    primaryHref?: string;
  };
};

export const threeDVisualizationSubServices: Record<string, ThreeDVisualizationSubService> = {
  "3d-views": {
    slug: "3d-views",
    // New title and description, 10 Dec 2026 (owner request): the old WordPress ones spoke of virtual walkthroughs, but the page is
    // the interior and exterior renders page, and the core page's tile now has that name (SEO_MIGRATION.md point 59).
    seoTitle: "3D Interior & Exterior Rendering Services | Mimar Studios",
    seoDescription: "Photorealistic 3D interior and exterior renders by Mimar Studios, by day, at dusk and at night, for brochures, websites, listings and design reviews.",
    // H1, tagline, section headings and closing block, 30 Dec 2026 (SEO_MIGRATION.md point 79): the old ones ("3D Views", virtual
    // walkthroughs, Web Tours) described another service, and the page had no searches in three months. The old paragraphs are kept
    // after the new ones. The facts are the approved ones of the core page: no timings, sizes or prices.
    title: "3D Interior & Exterior Rendering",
    tagline: "Photorealistic interior and exterior renders for developers, architects and interior designers, made from your drawings.",
    hero: "/services/3d-rendering/exterior.webp",
    sections: [
      {
        heading: "Exterior 3D rendering",
        body: [
          "Exterior renders show the finished building in its setting, by day, at dusk or at night, before construction is complete.",
          "Developers use them for off-plan sales: brochures, sales centres, listings and launch campaigns. Architects use them in client presentations and design reviews, to show the massing, the materials and the light.",
          "Step into the future with our exceptional 3D exterior views and renders. We harness advanced techniques to bring your architectural visions to life, providing stunning depictions of exteriors that captivate and inspire.",
          "From intricate details to breathtaking landscapes, our renders offer a realistic portrayal of your project’s exterior, allowing you to visualize every aspect with precision and clarity.",
        ],
        projects: ["lake-city", "amer-al-ghurair", "karma-trinity"],
      },
      {
        heading: "Interior 3D rendering",
        body: [
          "Interior renders show the finishes, furniture and lighting in the room before anything is ordered.",
          "We make them for homes, cafés and shopping malls, so the design can be agreed on an image instead of a floor plan.",
          "Utilizing state-of-the-art techniques, we create immersive representations that showcase the finest details of your architectural designs.",
          "From ambient lighting to meticulous furnishings, our renders offer a true-to-life portrayal of interior spaces, allowing you to envision the atmosphere and functionality with unparalleled clarity and realism.",
        ],
        projects: ["cafe-interior", "the-garden-residences", "abuja"],
      },
      {
        heading: "How a render is made",
        body: [
          "You send floor plans, elevations or CAD files, the materials you have in mind and any reference images.",
          "We build the 3D model and set up the cameras in grey, so you approve the angles and the light before detail is added. Then materials, furniture, landscape and lighting go in, and you mark up a draft image with any changes.",
          "After post-production you receive high-resolution files for print and screen.",
          "Not sure whether still images are enough for your launch? Read [360 virtual tours vs static renders](/blog/360-virtual-tours-vs-static-renders-which-engages-real-estate-buyers).",
        ],
        projects: [],
      },
      {
        heading: "What a render costs",
        body: [
          "The price depends on the number of views, how detailed each scene is and the deadline.",
          "Revisions within the agreed scope are included, and the scope is set with you in the quote. We agree the timeline at the same time, and urgent deadlines can be discussed.",
        ],
        projects: [],
      },
    ],
    benefits: [
      ["Realistic Material and Lighting", "Our team expertly selects material and lighting to craft realistic and immersive renders for true-to-life visualisations."],
      ["Top Quality Renders", "Our 3D artists excel in producing high quality detailed renders, using the latest softwares that bring architectural designs to life."],
      ["Attention to Detail", "We are dedicated to precision and excellence, ensuring every project, big or small is perfect to the tiniest detail."],
      ["Bring Designs to Life", "Detailed representation of spaces and concepts that allow stakeholders to visualize the final outcome before the actual construction."],
    ],
    benefitsImage: "/services/3d-rendering/process.webp",
    cta: {
      heading: ["Have drawings ready?", "Get a quote for your renders."],
      body: "Send the plans and the views you need, and we will reply with a price and a timeline.",
    },
  },
  // The old site listed Aerials only as a tile on the 3D Visualization page,
  // with no page or URL of its own, so this page is new and its copy is short.
  aerials: {
    slug: "aerials",
    // Title, H1, tagline, the sections after the first and the closing block, 30 Dec 2026 (SEO_MIGRATION.md point 80): nobody searched for
    // "Aerials & Context" in three months, and the closing block sold Web Tours. Facts as on the core page: no timings or prices.
    seoTitle: "3D Aerial Rendering & Masterplan Views | Mimar Studios",
    seoDescription: "Aerial 3D views from Mimar Studios that show your project in its real setting, from masterplans and communities to towers in their city context.",
    title: "3D Aerial Rendering",
    tagline: "Aerial renders that show your project in its real setting, from a single tower to a full masterplan.",
    hero: "/services/3d-rendering/aerial.webp",
    sections: [
      {
        heading: "Aerial 3D rendering",
        body: [
          "Aerial views show a project from above, in its real surroundings: roads, landscape, neighbouring buildings and the city around it.",
          "They suit masterplans, communities and towers, where buyers and stakeholders need to understand the scale, layout and location of a development at a glance.",
        ],
        projects: ["faisal-hills", "faisal-town-ii", "hmr"],
      },
      {
        heading: "What an aerial can show",
        body: [
          "One aerial view can explain what a floor plan cannot: how large the project is, how it is laid out and what is around it.",
          "The Faisal Hills aerials in Islamabad show the golf course, the lakes and the tree-lined streets of the community. The Nomi Downtown aerial in Miami shows a city block with its courtyards and green space.",
        ],
        projects: ["nomi-downtown", "karma-trinity", "amerat-park"],
      },
      {
        heading: "How an aerial is made",
        body: [
          "You send the site plan, elevations or CAD files, the materials you have in mind and any reference images.",
          "We build the 3D model and set up the cameras in grey, so you approve the angles and the light before detail is added. Then materials, landscape and lighting go in, and you mark up a draft image with any changes.",
          "After post-production you receive high-resolution files for print and screen.",
        ],
        projects: [],
      },
      {
        heading: "What an aerial costs",
        body: [
          "Aerials are priced separately from other renders. The price depends on the number of views, how detailed each scene is and the deadline.",
          "Revisions within the agreed scope are included, and the scope is set with you in the quote.",
        ],
        projects: [],
      },
    ],
    benefits: [
      ["Realistic Material and Lighting", "Our team expertly selects material and lighting to craft realistic and immersive renders for true-to-life visualisations."],
      ["Top Quality Renders", "Our 3D artists excel in producing high quality detailed renders, using the latest softwares that bring architectural designs to life."],
      ["Attention to Detail", "We are dedicated to precision and excellence, ensuring every project, big or small is perfect to the tiniest detail."],
      ["Bring Designs to Life", "Detailed representation of spaces and concepts that allow stakeholders to visualize the final outcome before the actual construction."],
    ],
    benefitsImage: "/services/3d-rendering/process.webp",
    cta: {
      heading: ["Have a site plan ready?", "Get a quote for your aerials."],
      body: "Send the plans and the views you need, and we will reply with a price and a timeline.",
    },
  },
  cinematics: {
    slug: "cinematics",
    // New title, 10 Dec 2026 (owner request); the old one was "Cinematics - mimAR" (SEO_MIGRATION.md point 59).
    seoTitle: "Cinematic 3D Walkthroughs & Animation | Mimar Studios",
    seoDescription: "Enhance listings with cinematic videos: realistic 3D exterior and interior cinematics, plus VFX and CGI, for your architectural projects.",
    // H1, tagline, the first paragraphs, the last two sections and the closing block, 30 Dec 2026 (SEO_MIGRATION.md point 80): people
    // search for "3d walkthrough services", which the page did not say. The old paragraphs are kept after the new ones.
    title: "3D Walkthrough Films & Animation",
    tagline: "Walkthrough and fly-through films of your project, for launches, sales centres, websites and social campaigns.",
    hero: "/services/3d-visualization/cinematics/hero.webp",
    sections: [
      {
        heading: "Exterior Cinematics",
        body: [
          "Exterior films show the project in motion and in its setting: a fly-through over the buildings, or a 3D walkthrough at street level.",
          "Step into the future with cinematic 3D exterior views and renders. Visualize your architectural visions with realistic details that captivate, inspire, and bring your projects to life.",
        ],
        // Only 2 of the old site's 3 exterior slide videos still exist - the
        // third was hosted on a bucket that's been deleted (S3 NoSuchBucket).
        slides: [
          { image: "/services/3d-visualization/cinematics/exterior/1.webp", video: mediaUrl("/services/3d-visualization/cinematics/videos/exterior-1.webm") },
          { image: "/services/3d-visualization/cinematics/exterior/2.webp", video: mediaUrl("/services/3d-visualization/cinematics/videos/exterior-2.webm") },
          { image: "/services/3d-visualization/cinematics/exterior/3.webp" },
        ],
        projects: [],
      },
      {
        heading: "Interior Cinematics",
        body: [
          "Interior walkthroughs take the viewer from room to room, with the finishes, furniture and lighting in place, before the building is finished.",
          "Experience immersive cinematic representations of your architectural designs.",
          "Our services showcase fine details, from ambient lighting to meticulous furnishings, providing true-to-life portrayals of interior spaces with unparalleled clarity and realism.",
        ],
        // Only 1 of the old site's 5 interior slide videos still exists -
        // the other 4 were on the same now-deleted bucket.
        slides: [
          { image: "/services/3d-visualization/cinematics/interior/1.webp" },
          { image: "/services/3d-visualization/cinematics/interior/2.webp" },
          { image: "/services/3d-visualization/cinematics/interior/3.webp", video: mediaUrl("/services/3d-visualization/cinematics/videos/interior-3.mp4") },
          { image: "/services/3d-visualization/cinematics/interior/4.webp" },
          { image: "/services/3d-visualization/cinematics/interior/5.webp" },
        ],
        projects: [],
      },
      {
        heading: "VFX or CGI",
        body: [
          "Elevate your architectural projects with our cinematic VFX and CGI services. From stunning visual effects to lifelike renderings, we bring your designs to life with unparalleled realism and sophistication.",
        ],
        // None of the old site's 5 VFX slide videos still exist (same dead
        // bucket). The owner supplied 6 real VFX compilation clips instead
        // (T:\01_Arch + 3D\0.Content\13. VFX compilation\{02..07}.mp4, ~19MB
        // each); each was compressed to a web-friendly 720p MP4 (~1MB) and
        // its poster extracted as a frame 2s in.
        slides: [
          { image: "/services/3d-visualization/cinematics/vfx/thumb-1.webp", video: mediaUrl("/services/3d-visualization/cinematics/videos/vfx-1.mp4") },
          { image: "/services/3d-visualization/cinematics/vfx/thumb-2.webp", video: mediaUrl("/services/3d-visualization/cinematics/videos/vfx-2.mp4") },
          { image: "/services/3d-visualization/cinematics/vfx/thumb-3.webp", video: mediaUrl("/services/3d-visualization/cinematics/videos/vfx-3.mp4") },
          { image: "/services/3d-visualization/cinematics/vfx/thumb-4.webp", video: mediaUrl("/services/3d-visualization/cinematics/videos/vfx-4.mp4") },
          { image: "/services/3d-visualization/cinematics/vfx/thumb-5.webp", video: mediaUrl("/services/3d-visualization/cinematics/videos/vfx-5.mp4") },
          { image: "/services/3d-visualization/cinematics/vfx/thumb-6.webp", video: mediaUrl("/services/3d-visualization/cinematics/videos/vfx-6.mp4") },
        ],
        projects: [],
      },
      {
        heading: "How a walkthrough film is made",
        body: [
          "Our 3D walkthrough animation is made from the same 3D model as the still renders, so the film and the images of a project match.",
          "To start, send floor plans, elevations or CAD files, the materials you have in mind and any reference images. Tell us where the film will be shown: a sales centre screen, a website or a social campaign.",
        ],
        projects: [],
      },
      {
        heading: "What a film costs",
        body: [
          "Films are priced separately from still renders. The price depends on how much of the project the film shows, how detailed the scenes are and the deadline.",
          "We agree the scope and the timeline with you in the quote, and urgent deadlines can be discussed.",
        ],
        projects: [],
      },
    ],
    // Real client showreels, carried over from the previous flat /services/cinematics page.
    // Posters: real project cover photos where the showreel matches an
    // existing project (Amer Al Ghurair, Faisal Town II); the Cinematics
    // hero otherwise, since Zvërnec and Barari Hills aren't in the project
    // catalog. Google's own Drive thumbnail is not used - see the note on
    // DriveVideo's `poster` prop.
    media: [
      { type: "drive", src: "https://drive.google.com/file/d/1D-9jWxV8BQjlg_J0-NOIy38OFhBsnAb-/preview", title: "01 - Amer Al Ghurair", poster: "/projects/catalog/amer-al-ghurair/image-1.webp" },
      { type: "drive", src: "https://drive.google.com/file/d/1wfkXqTLNs-kI-BpG4uP5GQLIbEpN7YUA/preview", title: "02 - Zvërnec", poster: "/services/3d-visualization/cinematics/hero.webp" },
      { type: "drive", src: "https://drive.google.com/file/d/1wiPGLLVUSZcwSJIkU78Wr5QibLL-iYDn/preview", title: "03 - Faisal Town", poster: "/projects/catalog/faisal-town-ii/image-1.webp" },
      { type: "drive", src: "https://drive.google.com/file/d/1TeozVJJjuAibo6Yg4cKhhZ3v2jPCD44P/preview", title: "04 - Barari Hills", poster: "/services/3d-visualization/cinematics/hero.webp" },
    ],
    benefits: [
      ["Realistic Material and Lighting", "Our team expertly selects material and lighting to craft realistic and immersive renders for true-to-life visualisations."],
      ["Top Quality Renders", "Our 3D artists excel in producing high quality detailed renders, using the latest softwares that bring architectural designs to life."],
      ["Attention to Detail", "We are dedicated to precision and excellence, ensuring every project, big or small is perfect to the tiniest detail."],
      ["Bring Designs to Life", "Detailed representation of spaces and concepts that allow stakeholders to visualize the final outcome before the actual construction."],
    ],
    benefitsImage: "/services/3d-visualization/cinematics/hero.webp",
    cta: {
      heading: ["Have a project to show?", "Get a quote for your film."],
      body: "Send the plans and tell us where the film will be shown, and we will reply with a price and a timeline.",
    },
  },
};

export const threeDVisualizationSubServiceSlugs = Object.keys(threeDVisualizationSubServices);

export function threeDVisualizationSubServicePath(slug: string) {
  return `/services/${threeDVisualizationSlug}/${slug}`;
}
