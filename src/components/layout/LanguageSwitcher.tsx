"use client";

import Link from "@/components/ui/Link";
import { usePathname } from "next/navigation";
import { LANG_COOKIE, localeFromPathname, localeHref, stripLocale, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

/**
 * ع as a drawn shape (Tajawal Medium), not text. The English pages load no Arabic font, so the letter
 * used to come from each device's own font and looked bigger and heavier than the E. At .75em it has the
 * line thickness of the E in DM Sans Medium and is a hair taller, as round letters need to be to look the
 * same height (designer's note, 1 Jan 2027). Keep the E at font-medium: DM Sans 600 is not loaded, so
 * font-semibold shows as full Bold and no longer matches.
 */
function AinIcon() {
  return (
    <svg aria-hidden="true" viewBox="70 -447 442 822" fill="currentColor" className="h-[.75em] w-auto">
      <path
        transform="scale(1 -1)"
        d="M512 -322Q428 -375 324 -375Q204 -375 131 -300Q70 -236 70 -144Q70 -84 99.5 -34Q129 16 180 43Q86 104 86 236Q86 338 157 398Q213 446 289 447Q393 447 454 362L454 281Q389 367 300 367Q243 367 208 330.5Q173 294 173 233Q173 164 214.5 122.5Q256 81 325 81L502 81L502 0L327 0Q234 0 188 -50Q153 -87 153 -143Q153 -211 201.5 -252.5Q250 -294 329 -294Q440 -293 512 -241Z"
      />
    </svg>
  );
}

/**
 * Swaps the current page into the other language, keeping the path: /services/branding <-> /ar/services/branding. English lives at the
 * root and Arabic under /ar, so the target is always derived from the live
 * pathname rather than a fixed route table.
 *
 * It is a plain link (no cookie, no redirect): language is chosen by the
 * visitor, never inferred from IP or Accept-Language, so crawlers and the
 * legacy redirect map never see a locale hop.
 */
export default function LanguageSwitcher({ lang, dict, dark }: { lang: Locale; dict: Dictionary; dark: boolean }) {
  const pathname = usePathname();
  const current = localeFromPathname(pathname) ?? lang;
  const other: Locale = current === "ar" ? "en" : "ar";
  const href = localeHref(other, stripLocale(pathname));

  return (
    <Link
      href={href}
      onClick={() => {
        // Remember the visitor's explicit choice: src/proxy.ts only picks a language for first-time visitors.
        document.cookie = `${LANG_COOKIE}=${other}; path=/; max-age=31536000; samesite=lax`;
      }}
      hrefLang={other}
      lang={other}
      aria-label={dict.languageSwitcher[other]}
      title={dict.languageSwitcher[other]}
      // Always "E / ع" in that order, on Arabic pages too (dir="ltr"). Both letters share the faded
      // colour of the E (owner request, 31 Dec 2026; before that only the current language was faded).
      // The E is in DM Sans in both languages: Tajawal is smaller and would not match the ع.
      dir="ltr"
      className={`flex min-h-11 items-center px-1 py-1 text-sm font-medium transition-colors ${
        dark ? "text-ink hover:text-accent" : "text-paper hover:text-paper/70"
      }`}
    >
      <span className="flex items-center gap-1 opacity-50">
        <span className="font-['DM_Sans']">E</span>
        <span aria-hidden="true" className="font-['DM_Sans']">/</span>
        <AinIcon />
      </span>
    </Link>
  );
}
