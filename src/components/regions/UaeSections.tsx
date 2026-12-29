import Image from "next/image";
import Link from "@/components/ui/Link";
import Reveal from "@/components/ui/Reveal";
import { OneStudio, SectionHeading, Sectors, sectionPad } from "@/components/services/ArchitecturalDesignSections";
import { linkedText } from "@/components/ui/LinkedText";
import type { UaeCopy } from "@/content/pages/uae";
import { projectCoverAlt } from "@/lib/project-alt";
import { isRtl, localeHref, localizeDigits, type Locale } from "@/i18n/config";
import Num from "@/i18n/Num";
import type { Region } from "@/lib/regions";
import type { Project } from "@/lib/site-config";

/**
 * Sections of the four core-design country pages (UAE, and since 15 Dec 2026 Saudi Arabia, Pakistan and the USA)
 * that the older shared country template does not have (owner review, 14 Dec 2026). Each takes its page's copy
 * (src/content/pages/<country>.ts) as `copy`. The space between sections is set for the whole page by `.even-space` in globals.css. The
 * services block is the shared ServicesPreview showcase and "who we work with" is the ruled rows of the
 * architectural design page. Copy: src/content/pages/uae.ts and, for the parts the JSON-LD also reads,
 * src/lib/regions.ts. RegionLanding mounts them for that one page.
 */

const linkClass = "underline decoration-accent/50 underline-offset-4 transition-colors hover:text-accent";

/** Heading on one side, its lead paragraph on the other, level with the last heading line. */
function SplitHeading({ id, eyebrow, heading, body }: { id: string; eyebrow: string; heading: readonly [string, string]; body: string }) {
  return (
    <div className="mb-10 grid gap-5 md:grid-cols-2 md:items-end md:gap-16">
      <SectionHeading id={id} eyebrow={eyebrow} heading={heading} className="" />
      <Reveal delay={0.1}><p className="section-body max-w-md md:ms-auto">{body}</p></Reveal>
    </div>
  );
}

/** The two consultant headings (Deliverable 5), the market text and, beside them, a Dubai glass facade. */
export function UaeMarket({ lang, copy, region, related }: { lang: Locale; copy: UaeCopy; region: Region; related: Region[] }) {
  const { market } = copy;
  return (
    <section data-market className={`container-page ${sectionPad}`} aria-labelledby="uae-market-heading">
      <div className="grid gap-10 md:grid-cols-2 md:gap-14">
        <div>
          <Reveal><p className="eyebrow text-muted">/ {market.eyebrow}</p></Reveal>
          <Reveal delay={0.05}>
            <h2 id="uae-market-heading" className="mt-5 text-[clamp(1.6rem,2.4vw,2.25rem)] font-medium leading-tight tracking-[-.02em] rtl:leading-snug rtl:tracking-normal">
              <span className="block text-balance">{market.heading[0]}</span>{" "}
              <span className="block text-balance text-accent">{market.heading[1]}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}><p className="section-body mt-6">{linkedText(region.marketCopy, lang)}</p></Reveal>
          {region.localHeading && (
            <Reveal delay={0.1}>
              <div className="mt-8 border-t border-line pt-6">
                <h3 className="text-lg leading-snug">{region.localHeading.heading}</h3>
                <p className="section-body mt-3">{linkedText(region.localHeading.body, lang)}</p>
                <p className="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-sm">
                  {related.map((other) => (
                    <Link key={other.path} href={localeHref(lang, other.path)} className={linkClass}>{other.label}</Link>
                  ))}
                </p>
              </div>
            </Reveal>
          )}
        </div>
        <Reveal delay={0.1} className="md:h-full">
          <div className={`relative aspect-[4/3] overflow-hidden md:aspect-auto md:h-full md:min-h-[24rem] ${market.drawing ? "bg-white" : "bg-ink/5"}`}>
            <Image src={market.image} alt={market.imageAlt} fill unoptimized sizes="(max-width: 768px) 100vw, 50vw" className={market.drawing ? "object-contain p-4" : "object-cover"} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Light and material, shown: three times of day from three of the Dubai render sets. */
export function UaeLight({ lang, copy }: { lang: Locale; copy: UaeCopy }) {
  const { light } = copy;
  return (
    <section className={`container-page ${sectionPad}`} aria-labelledby="uae-light-heading">
      <SplitHeading id="uae-light-heading" eyebrow={light.eyebrow} heading={light.heading} body={localizeDigits(light.body, lang)} />
      <div className="grid gap-8 md:grid-cols-3">
        {light.items.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.06}>
            <div className="relative aspect-[4/3] overflow-hidden bg-ink/5">
              <Image src={item.image} alt={item.alt} fill quality={85} sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
            </div>
            <h3 className="mt-4 text-lg">{item.title}</h3>
            <p className="section-body mt-1 text-sm">{localizeDigits(item.text, lang)}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/** Picture on one side, four numbered steps on the other, as on the core pages; then the studio strip. */
export function UaeProcess({ lang, copy }: { lang: Locale; copy: UaeCopy }) {
  const { process, oneStudio } = copy;
  const number = (index: number) => String(index + 1).padStart(2, "0");
  return (
    <>
      <section className={`container-page ${sectionPad}`} aria-labelledby="uae-process-heading">
        <div className="grid gap-10 md:grid-cols-2 md:gap-14">
          <Reveal className="md:h-full">
            <div className="relative aspect-[1.1] overflow-hidden bg-ink/5 md:aspect-auto md:h-full md:min-h-[22rem]">
              <Image src={process.image} alt={process.imageAlt} fill unoptimized sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </div>
          </Reveal>
          <div>
            <SectionHeading id="uae-process-heading" eyebrow={process.eyebrow} heading={process.heading} className="mb-8" />
            {process.steps.map(([step, text], index) => (
              <Reveal key={step} delay={index * 0.05}>
                <div className="grid grid-cols-[4rem_1fr] gap-3 border-t border-line py-7">
                  <p className="text-4xl font-light text-accent/40">{isRtl(lang) ? <Num value={number(index)} locale={lang} /> : number(index)}</p>
                  <div><h3 className="text-lg">{step}</h3><p className="section-body mt-2 text-sm">{localizeDigits(text, lang)}</p></div>
                </div>
              </Reveal>
            ))}
            <Reveal>
              <p className="border-t border-line pt-7 text-sm">
                <Link href={localeHref(lang, process.moreLinkHref)} className={linkClass}>{process.moreLinkText}</Link>
              </p>
            </Reveal>
          </div>
        </div>
      </section>
      <OneStudio lang={lang} eyebrow={oneStudio.eyebrow} heading={oneStudio.heading} body={[oneStudio.body]} steps={oneStudio.steps} />
    </>
  );
}

/**
 * The market's developments as picture cards, then who the work is for. The grid follows the count so a row is never
 * left half empty: one project is a wide card, two fill a row, four and eight sit four to a row, anything else three.
 */
export function UaeProjects({ lang, copy: page, projects }: { lang: Locale; copy: UaeCopy; projects: Project[] }) {
  const { projects: copy, sectors } = page;
  // One project: its pictures make the row, so the section fills the width like the other pages'.
  const cards = copy.views && projects[0]
    ? copy.views.map((view) => ({ key: view.image, slug: projects[0].slug, image: view.image, alt: view.alt, title: localizeDigits(view.title, lang), caption: localizeDigits(view.caption, lang) }))
    : [
        ...projects.map((project) => ({ key: project.slug, slug: project.slug, image: project.cover, alt: copy.cards[project.slug]?.alt ?? projectCoverAlt(project, lang), title: project.title, caption: copy.cards[project.slug]?.caption })),
        ...(copy.extra ?? []).map((card) => ({ key: card.image, slug: card.slug, image: card.image, alt: card.alt, title: card.title, caption: card.caption })),
      ];
  // Three columns, as on the other core pages; a short last row is fine. Two cards fill two columns.
  const grid = cards.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 md:grid-cols-3";
  const sizes = cards.length === 2 ? "(max-width: 640px) 100vw, 50vw" : "(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw";
  return (
    <>
      <section data-wide-gap className={`container-page ${sectionPad}`} aria-labelledby="region-projects-heading">
        <SectionHeading id="region-projects-heading" eyebrow={copy.eyebrow} heading={copy.heading}><p>{copy.body}</p></SectionHeading>
        <div className={`grid gap-8 ${grid}`}>
          {cards.map((card, index) => (
            <Reveal key={card.key} delay={(index % 4) * 0.06}>
              <Link href={localeHref(lang, `/projects/${card.slug}`)} className="group block">
                <div className="relative aspect-video overflow-hidden bg-ink/5">
                  <Image src={card.image} alt={card.alt} fill quality={85} sizes={sizes} className="object-cover transition-transform duration-700 group-hover:scale-[1.025]" />
                </div>
                <div className="mt-4">
                  <h3 className="text-base">{card.title}</h3>
                  <p className="section-body mt-1 text-sm">{card.caption}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-sm">
            {copy.links.map((link) => (
              <Link key={link.href} href={localeHref(lang, link.href)} className={linkClass}>{link.text}</Link>
            ))}
          </p>
        </Reveal>
      </section>

      <Sectors lang={lang} eyebrow={sectors.eyebrow} heading={sectors.heading} items={sectors.items} />
    </>
  );
}

/**
 * The USA page's city section, as ruled rows: the consultant's heading over each city's own sentence, then (when a
 * city has a project article) one link to it. The H3 wording is the consultant's and is not changed (Deliverable 4).
 */
export function UsCities({ lang, copy, region }: { lang: Locale; copy: UaeCopy; region: Region }) {
  const hub = region.cityHub;
  if (!hub || !copy.cities) return null;
  return (
    <section className={`container-page ${sectionPad}`} aria-labelledby="region-city-hub-heading">
      <div className="mb-10 grid gap-6 md:grid-cols-2 md:items-end md:gap-16">
        <div>
          <Reveal><p className="eyebrow text-muted">/ {copy.cities.eyebrow}</p></Reveal>
          <Reveal delay={0.05}>
            <h2 id="region-city-hub-heading" className="mt-6 text-[clamp(1.9rem,3.4vw,3.4rem)] font-medium leading-[1.05] tracking-[-.04em]">
              <span className="block text-balance">{copy.cities.heading[0]}</span>
              <span className="block text-balance text-accent">{copy.cities.heading[1]}</span>
            </h2>
          </Reveal>
        </div>
        {hub.body && <Reveal delay={0.1}><p className="section-body max-w-md md:ms-auto">{hub.body}</p></Reveal>}
      </div>
      <div className="border-b border-line">
        {hub.cities.map((city, index) => (
          <Reveal key={city.city} delay={(index % 3) * 0.05}>
            <div className="grid gap-2 border-t border-line py-7 md:grid-cols-[1fr_2fr] md:gap-10">
              <h3 className="text-xl leading-tight tracking-[-.02em] md:text-2xl">{city.heading}</h3>
              <p className="section-body max-w-xl">
                {city.body}
                {city.read && (
                  <>
                    {" "}
                    <Link href={localeHref(lang, city.read.href)} className={linkClass}>{city.read.text}</Link>
                  </>
                )}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <Link href={localeHref(lang, "/contact")} data-quote="region-closing" className="button-pill mt-10 text-ink">{copy.cities.button}</Link>
      </Reveal>
    </section>
  );
}

/** Six points a developer can check, beside their heading. */
export function UaeWhy({ lang, copy, reasons }: { lang: Locale; copy: UaeCopy; reasons: Region["reasons"] }) {
  const { why } = copy;
  return (
    <section className={`container-page ${sectionPad}`} aria-labelledby="region-why-heading">
      <div className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-14">
        <SectionHeading id="region-why-heading" eyebrow={why.eyebrow} heading={why.heading} className="" />
        <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {reasons.map((reason, index) => (
            <Reveal key={reason.title} delay={(index % 2) * 0.05}>
              <div className="border-t border-line pt-5">
                <h3 className="text-lg">{reason.title}</h3>
                <p className="section-body mt-2 text-sm">{reason.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** What to send for a price, in the three ruled columns the testimonials use. Only on a page whose copy has it. */
export function QuoteChecklist({ lang, copy }: { lang: Locale; copy: UaeCopy }) {
  const { checklist } = copy;
  if (!checklist) return null;
  return (
    <section className={`container-page ${sectionPad}`} aria-labelledby="region-checklist-heading">
      <SectionHeading id="region-checklist-heading" eyebrow={checklist.eyebrow} heading={checklist.heading} />
      <div className="grid gap-x-10 gap-y-9 md:grid-cols-3">
        {checklist.items.map(([title, text], index) => (
          <Reveal key={title} delay={index * 0.05}>
            <div className="border-t border-line pt-9">
              <h3 className="text-xl leading-tight tracking-[-.02em] md:text-2xl">{title}</h3>
              <p className="section-body mt-4">{localizeDigits(text, lang)}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/** One dark band: the submission-format line beside the key facts. */
export function UaeFacts({ copy, region, working, keyFacts }: { copy: UaeCopy; region: Region; working: string; keyFacts: string }) {
  const { facts } = copy;
  return (
    <section data-band="dark" className={`relative overflow-hidden bg-ink text-paper ${sectionPad}`}>
      <Image src={facts.image} alt={facts.alt} fill unoptimized sizes="100vw" className="object-cover opacity-25" />
      <div className="container-page relative grid gap-10 md:grid-cols-[1fr_2fr] md:gap-14">
        {region.compliance && region.compliance.length > 0 && (
          <div>
            <p className="eyebrow mb-6 text-paper/55">{working}</p>
            {region.compliance.map((item) => <p key={item} className="border-t border-paper/25 pt-5 text-sm">{item}</p>)}
          </div>
        )}
        <div>
          <p className="eyebrow mb-6 text-paper/55">{keyFacts}</p>
          <div className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
            {region.keyFacts.map((fact) => (
              <p key={fact} className="border-t border-paper/25 pt-5 text-sm text-paper/85">{fact}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
