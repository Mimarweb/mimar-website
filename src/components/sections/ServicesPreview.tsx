"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "@/components/ui/Link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import Reveal from "@/components/ui/Reveal";
import { isRtl, localeHref, localizeDigits, type Locale } from "@/i18n/config";
import Num from "@/i18n/Num";
import type { Dictionary } from "@/i18n/dictionaries";
import { siteConfigAr } from "@/lib/ar/site-config.ar";
import { serviceImageAlt } from "@/lib/service-alt";
import VideoSources from "@/components/ui/VideoSources";
import { mediaUrl, videoPoster } from "@/lib/media";

// Arabic copy for each tile, keyed by the last segment of the tile's href
// (which is the service slug); English keeps the copy written in `items`.
const arServices = siteConfigAr.services as Record<string, { title: string; description: string }>;

// Exported for tests: every service tile, in order (11 links).
export const items = [
  { label: "Architectural Design", href: "/services/architectural-design", media: "/services/architectural-design/hero.webp", type: "image" as const, desc: "Architectural design services for interior and exterior spaces, from concept and master planning through construction documentation." },
  { label: "3D Visualization", href: "/services/3d-visualization", media: "/services/3D_rendering.webp", type: "image" as const, desc: "Photorealistic 3D exterior and interior visualization for towers, villas and custom homes, ready for real estate launches." },
  { label: "Cinematics", href: "/services/3d-visualization/cinematics", media: mediaUrl("/services/animations.mp4"), type: "video" as const, desc: "Cinematic architectural walkthroughs, fly-throughs and 3D animations that show a project as if it were already built." },
  { label: "VR 360 Tours", href: "/services/interactive-services/vr-360-tours", media: "/services/approved/vr-experiences.webp", type: "image" as const, desc: "Immersive VR tours that let buyers walk through a unit and its amenities before it is built." },
  { label: "Web Tours", href: "/services/interactive-services/web-tours", media: "/services/approved/web-360-updated.webp", type: "image" as const, desc: "Browser-based 360° virtual tours, accessible on any device with no installation." },
  { label: "Dual Screen Navigator", href: "/services/interactive-services/dual-screen-navigator", media: "/services/approved/dual-screen.webp", type: "image" as const, desc: "Synchronized interactive displays for sales offices, showrooms, events, and on-the-go presentations." },
  { label: "Interactive Prints", href: "/services/interactive-services/interactive-prints", media: "/services/approved/interactive-prints.webp", type: "image" as const, desc: "AR-powered marketing collateral that brings brochures and print campaigns to life." },
  { label: "Property Explorer", href: "/services/interactive-services/property-explorer", media: "/services/approved/property-explorer.webp", type: "image" as const, desc: "Interactive tools to browse units, floor plans, amenities, views and live availability." },
  { label: "Virtual Smart Home", href: "/services/interactive-services/smart-home", media: "/services/approved/virtual-smart-home.webp", type: "image" as const, desc: "Interactive experiences for showcasing smart-home and connected-living features." },
  { label: "Branding", href: "/services/branding", media: "/services/branding/hero.webp", type: "image" as const, desc: "Strategic brand identities and visual systems that make projects recognizable across every touchpoint." },
  { label: "Marketing", href: "/services/marketing", media: "/service-media/marketing-hero.webp", type: "image" as const, desc: "Integrated digital marketing and web development to amplify a project's reach." },
];

const GROUP_SIZE = 4;
/** Phones (below `md`) show this many services on one screen, then a button to /services. */
const MOBILE_COUNT = 5;
const groups = Array.from({ length: Math.ceil(items.length / GROUP_SIZE) }, (_, i) =>
  items.slice(i * GROUP_SIZE, i * GROUP_SIZE + GROUP_SIZE),
);

/**
 * Scroll-driven services showcase: shows one group of 4 at a time (not all
 * 8 cramped in), and the backdrop crossfades to the next group of 4 as you
 * scroll past. Uses plain CSS `position: sticky` + IntersectionObserver
 * rather than a scrubbed GSAP pin - sticky releases naturally once you
 * scroll past it, so there's no "stuck"/glitchy feeling. Hovering a row
 * still jumps straight to it.
 *
 * Phones have no scroll steps: one screen with the first MOBILE_COUNT services
 * and a button to /services. The rest stay in the HTML, hidden by CSS.
 */
export default function ServicesPreview({
  lang = "en",
  dict,
  heading = dict.servicesPreview.heading,
}: {
  lang?: Locale;
  dict: Dictionary;
  /** Section H2; region pages pass Deliverable 4's "End-to-End Architectural Visualization Solutions". */
  heading?: string;
}) {
  const [activeGroup, setActiveGroup] = useState(0);
  const [activeItem, setActiveItem] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const sensorRefs = useRef<(HTMLDivElement | null)[]>([]);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.groupIndex);
            setActiveGroup(idx);
            setActiveItem(idx * GROUP_SIZE);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    sensorRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!isMobile) return;
    const timer = window.setInterval(() => {
      setActiveItem((current) => (current + 1 >= MOBILE_COUNT ? 0 : current + 1));
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isMobile]);

  const activeMedia = items[activeItem] ?? items[0];
  const rtl = isRtl(lang);
  const copyFor = (item: (typeof items)[number]) => {
    const ar = lang === "ar" ? arServices[item.href.split("/").pop() ?? ""] : undefined;
    return { label: ar?.title ?? item.label, desc: ar?.description ?? item.desc };
  };

  const goToGroup = (groupIndex: number) => {
    const next = Math.max(0, Math.min(groups.length - 1, groupIndex));
    const target = sensorRefs.current[next];
    if (!target) return;
    setActiveGroup(next);
    setActiveItem(next * GROUP_SIZE);
    window.scrollTo({
      top: window.scrollY + target.getBoundingClientRect().top + 1,
      behavior: "smooth",
    });
  };

  return (
    <section ref={sectionRef} className="relative md:h-[var(--showcase-height)]" style={{ "--showcase-height": `${groups.length * 100}svh` } as CSSProperties}>
      {groups.map((_, i) => (
        <div
          key={i}
          ref={(el) => {
            sensorRefs.current[i] = el;
          }}
          data-group-index={i}
          className="absolute inset-x-0 hidden h-[100svh] md:block"
          style={{ top: `${i * 100}svh` }}
        />
      ))}

      <div className="relative w-full overflow-hidden md:sticky md:top-0 md:h-screen md:min-h-[32rem]">
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={activeMedia.media}
            initial={{ opacity: 0, scale: activeMedia.type === "video" ? 1 : 1.025 }}
            animate={{ opacity: 1, scale: activeMedia.type === "video" ? 1 : 1.08 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 0.7, ease: "easeOut" },
              scale: { duration: 8, ease: "linear" },
            }}
            className="absolute inset-0"
          >
            {activeMedia.type === "video" ? (
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                poster={videoPoster(activeMedia.media)}
                className="h-full w-full object-cover"
                aria-hidden="true"
              >
                <VideoSources src={activeMedia.media} />
              </video>
            ) : (
              <Image
                src={activeMedia.media}
                alt={serviceImageAlt(activeMedia.href.split("/").pop() ?? "", copyFor(activeMedia).label, lang)}
                fill
                unoptimized
                sizes="100vw"
                className="object-cover"
              />
            )}
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-ink/42" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,12,16,0.58)_0%,rgba(10,12,16,0.32)_48%,rgba(10,12,16,0.18)_100%)] rtl:bg-[linear-gradient(270deg,rgba(10,12,16,0.58)_0%,rgba(10,12,16,0.32)_48%,rgba(10,12,16,0.18)_100%)]" />

        <div className="relative z-10 flex min-h-[100svh] flex-col justify-center py-16 md:h-full md:min-h-0 md:py-0">
          <div className="container-page">
            <Reveal>
              <h2 className="eyebrow mb-2 text-paper/85">{heading}</h2>
            </Reveal>
            <Reveal>
              <p className="eyebrow mb-5 text-paper/60 sm:mb-8">
                {dict.servicesPreview.eyebrowPrefix}
                <span className="max-md:hidden"> · <Num value={activeGroup + 1} locale={lang} /> {dict.servicesPreview.ofSeparator} <Num value={groups.length} locale={lang} /></span>
              </p>
            </Reveal>
            {groups.map((group, groupIndex) => (
            <ul
              key={groupIndex}
              className={`border-line-inverse md:border-t ${groupIndex === 0 ? "max-md:border-t" : ""} ${groupIndex * GROUP_SIZE < MOBILE_COUNT ? "" : "max-md:hidden"} ${groupIndex === activeGroup ? "" : "md:hidden"}`}
            >
              {group.map((item, i) => {
                const globalIndex = groupIndex * GROUP_SIZE + i;
                return (
                  <li
                    key={item.href}
                    className={`border-b border-line-inverse transition-all duration-500 ${globalIndex < MOBILE_COUNT ? "" : "max-md:hidden"} ${
                      globalIndex === activeItem ? "bg-paper/[0.035]" : "opacity-70 hover:opacity-100"
                    }`}
                  >
                    <Link
                      href={localeHref(lang, item.href)}
                      onMouseEnter={() => setActiveItem(globalIndex)}
                      onFocus={() => setActiveItem(globalIndex)}
                      className="group flex min-h-16 flex-col items-center justify-center gap-1 py-3 text-paper sm:min-h-0 sm:py-5 md:flex-row md:justify-start md:gap-10 md:py-6"
                    >
                      <span className="eyebrow shrink-0 text-paper/50 md:w-16"><Num value={String(globalIndex + 1).padStart(2, "0")} locale={lang} /></span>
                      <span className="text-xl tracking-tight md:flex-1 transition-opacity group-hover:opacity-70 sm:text-2xl md:text-3xl">
                        {copyFor(item).label}
                      </span>
                      <span className="hidden max-w-md text-base leading-[1.7] text-paper/60 sm:block">{localizeDigits(copyFor(item).desc, lang)}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            ))}
            <div className="mt-8 flex justify-center md:hidden">
              <Link href={localeHref(lang, "/services")} className="button-pill text-paper">
                {dict.servicesPreview.cta}
              </Link>
            </div>
            <div className="mt-5 hidden justify-end gap-2 md:flex">
              <button type="button" onClick={() => goToGroup(activeGroup - 1)} disabled={activeGroup === 0} aria-label={dict.servicesPreview.previous} className="button-pill flex h-12 w-12 items-center justify-center px-0 text-paper disabled:cursor-not-allowed disabled:opacity-35">{rtl ? "→" : "←"}</button>
              <button type="button" onClick={() => goToGroup(activeGroup + 1)} disabled={activeGroup === groups.length - 1} aria-label={dict.servicesPreview.next} className="button-pill flex h-12 w-12 items-center justify-center px-0 text-paper disabled:cursor-not-allowed disabled:opacity-35">{rtl ? "←" : "→"}</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
