import type { ReactNode } from "react";
import phoneRenders from "@/content/phone-renders.json";

/**
 * Gives phones the 1080 px copy of a project render instead of the full 2000 px file (scripts/phone-renders.cjs
 * makes the copies). It is the same whole picture, so nothing looks different. Every other screen, a browser without
 * AVIF, and a picture that has no copy get the original from the `<Image fill>` inside. Server components only: in a
 * client component the list of copies would be sent to the browser.
 */
export default function PhoneRender({ src, children }: { src: string; children: ReactNode }) {
  const phone = (phoneRenders as Record<string, string>)[src];
  if (!phone) return children;
  return (
    <picture className="absolute inset-0">
      <source media="(max-width: 640px)" type="image/avif" srcSet={phone} />
      {children}
    </picture>
  );
}
