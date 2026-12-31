import type { ReactNode } from "react";
import phoneHeroes from "@/content/phone-heroes.json";

/**
 * Gives portrait phones the strip of a full-screen top picture that they show anyway, about a fifth of the
 * download (scripts/phone-heroes.cjs makes the files). Every other screen, and a browser without AVIF, gets the
 * original from the `<Image>` inside. That image must use loading="eager", not `priority`: `priority` preloads the
 * original on phones too.
 */
export default function PhoneCrop({ src, children }: { src: string; children: ReactNode }) {
  const phone = (phoneHeroes as Record<string, string>)[src];
  if (!phone) return children;
  return (
    <picture className="absolute inset-0">
      <source media="(max-width: 640px) and (max-aspect-ratio: 7/10)" type="image/avif" srcSet={phone} />
      {children}
    </picture>
  );
}
