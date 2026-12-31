import type { ReactNode } from "react";

/**
 * The entrance motion of `Reveal` for the text at the top of a page, in plain CSS (`.hero-reveal` in
 * globals.css). `Reveal` keeps its content hidden until the scripts have loaded, which on a phone held the
 * page heading back for four to five seconds; this one starts with the first paint. Use it for whatever is
 * on screen when the page opens, and `Reveal` for everything further down (SEO_MIGRATION.md point 81).
 */
export default function HeroReveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <div className="hero-reveal" style={delay ? { animationDelay: `${delay}s` } : undefined}>
      {children}
    </div>
  );
}
