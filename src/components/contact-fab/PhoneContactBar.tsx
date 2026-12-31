import type { ReactNode } from "react";
import Link from "@/components/ui/Link";
import { localeHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

/** Pages that are a form or a job advert: nobody there is looking for a quote button. */
const HIDDEN_ON = ["/booking", "/my-bookings", "/visualization-proposal", "/careers"];

export function hasPhoneBar(pathname: string) {
  const path = pathname.replace(/^\/ar(?=\/|$)/, "");
  return !HIDDEN_ON.some((page) => path === page || path.startsWith(`${page}/`));
}

/**
 * Phones only (below `md`): WhatsApp and "Get a quote" along the bottom of the screen once the visitor is past
 * the first screen, which has its own quote button (SEO_MIGRATION.md point 82). The two round corner
 * buttons sit at the ends of the same row, so the bar leaves room for them. FloatingContact decides when it shows.
 */
export default function PhoneContactBar({
  lang,
  dict,
  shown,
  whatsappHref,
  whatsappIcon,
  onWhatsApp,
}: {
  lang: Locale;
  dict: Dictionary["contactFab"];
  shown: boolean;
  whatsappHref: string;
  whatsappIcon: ReactNode;
  onWhatsApp: () => void;
}) {
  const button = "flex h-12 min-w-0 flex-auto items-center justify-center gap-2 rounded-full px-2 text-[15px] font-medium whitespace-nowrap max-[429px]:gap-1.5 max-[429px]:px-1 max-[429px]:text-[13px]";
  return (
    <>
      {/* Room under the footer, so the bar never covers its last lines. */}
      <div aria-hidden="true" className="h-[calc(4.25rem+env(safe-area-inset-bottom))] bg-ink md:hidden" />
      {/* data-nosnippet: like the header, these words are on every page and are not its description. */}
      <div
        data-nosnippet
        role="group"
        aria-label={dict.barLabel}
        inert={!shown}
        className={`fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-line bg-paper pt-2.5 pb-[calc(.625rem+env(safe-area-inset-bottom))] px-[4.75rem] transition-transform duration-300 md:hidden ${
          shown ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" onClick={onWhatsApp} className={`${button} border border-ink/25 text-ink`}>
          <span className="shrink-0 text-[#128c4a] max-[359px]:hidden">{whatsappIcon}</span>
          {dict.barWhatsapp}
        </a>
        <Link href={localeHref(lang, "/contact")} data-quote="phone-bar" className={`${button} bg-accent text-paper`}>
          {dict.barQuote}
        </Link>
      </div>
    </>
  );
}
