import Reveal from "@/components/ui/Reveal";
import { linkedText } from "@/components/ui/LinkedText";
import { faqJsonLd, jsonLdScript } from "@/lib/seo";
import { getDictionary, type Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

/**
 * Visible FAQ block + matching FAQPage JSON-LD.
 *
 * This pairing is the core GEO (Generative Engine Optimization) tactic on
 * the site: AI answer engines lift question/answer pairs almost verbatim
 * when they're marked up this way, so this content is written to stand
 * alone as a citable answer, not just as a webpage fragment.
 */
export default function FaqSection({
  items,
  lang = "en",
  dict = getDictionary(lang),
  eyebrow = dict.faqSection.eyebrow,
  heading = dict.faqSection.heading,
  design = "centred",
}: {
  items: readonly { question: string; answer: string }[];
  lang?: Locale;
  dict?: Dictionary;
  /** Page-specific eyebrow and heading (the About page names the studio); defaults to the shared ones. */
  eyebrow?: string;
  heading?: string;
  /** "core": the core service pages' look, a small label and the rows set to the far side (the UAE page, 15 Dec 2026). */
  design?: "centred" | "core";
}) {
  if (design === "core") {
    return (
      <section className="container-page py-12 md:py-20">
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(faqJsonLd(items))} />
        {/* The heading keeps its words and its H2, drawn as the small label. */}
        <Reveal>
          <h2 className="eyebrow mb-10 text-muted">{`/ ${heading}`}</h2>
        </Reveal>
        <div className="ms-auto max-w-4xl border-t border-line">
          {items.map((item) => (
            <details key={item.question} className="group border-b border-line py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-8 text-lg">
                <h3 className="text-lg font-normal">{item.question}</h3>
                <span className="text-accent transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="section-body max-w-2xl pt-5">{linkedText(item.answer, lang)}</p>
            </details>
          ))}
        </div>
      </section>
    );
  }
  return (
    <section className="section-py">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(faqJsonLd(items))}
      />
      <div className="container-page mx-auto max-w-3xl">
        <div className="text-center">
          <Reveal>
            <p className="eyebrow text-muted">{eyebrow}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="section-heading mx-auto mt-6 mb-12">{heading}</h2>
          </Reveal>
        </div>
        <div className="border-t border-line">
          {items.map((item, i) => (
            <Reveal key={item.question} delay={Math.min(i * 0.05, 0.3)}>
              <details className="motion-row group border-b border-line py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg tracking-tight">
                  {/* H3 like the region pages' FAQs; the summary keeps the look. */}
                  <h3 className="text-lg font-normal tracking-tight">{item.question}</h3>
                  <span className="eyebrow text-muted shrink-0 transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="section-body mt-4">{linkedText(item.answer, lang)}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
