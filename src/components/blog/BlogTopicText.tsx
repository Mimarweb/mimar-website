import Reveal from "@/components/ui/Reveal";
import { linkedText } from "@/components/ui/LinkedText";
import { blogTopics } from "@/content/pages/blog-topics";
import type { Locale } from "@/i18n/config";

/** Text under the article list of the blog index and the category pages. `path` is the English page path. */
export default function BlogTopicText({ path, lang = "en" }: { path: string; lang?: Locale }) {
  const copy = blogTopics[path]?.[lang];
  if (!copy) return null;
  return (
    <section className="container-page mt-20 md:mt-28">
      <Reveal><h2 className="section-heading max-w-3xl">{copy.heading}</h2></Reveal>
      {copy.paragraphs.map((text) => (
        <Reveal key={text} delay={0.05}><p className="section-body mt-6 max-w-3xl">{linkedText(text, lang)}</p></Reveal>
      ))}
    </section>
  );
}
