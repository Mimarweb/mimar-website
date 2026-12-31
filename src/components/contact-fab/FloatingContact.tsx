"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import AssistantChat, { newChat, type ChatState } from "@/components/contact-fab/AssistantChat";
import PhoneContactBar, { hasPhoneBar } from "@/components/contact-fab/PhoneContactBar";
import Link from "@/components/ui/Link";
import { OPEN_QUOTE_EVENT } from "@/components/quote/open-quote";
import { trackEvent } from "@/lib/track-event";
import { contact, telHref } from "@/lib/site-config";
import { localeHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

/** WhatsApp goes to the Pakistan mobile (owner decision, 26 Nov 2026). wa.me wants digits only. */
const WHATSAPP_NUMBER = contact.phones.pakistanMobile.replace(/\D/g, "");

const cornerButton =
  "flex items-center justify-center rounded-full bg-accent text-paper transition-[width,height,transform] hover:scale-105 md:size-14 md:shadow-[0_8px_24px_rgba(198,78,49,.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink lg:size-13";

/**
 * Two round buttons in the bottom corners (owner request, 31 Dec 2026; mirrored in Arabic):
 * - start side: the contact options, WhatsApp, Call, Book an appointment (/booking/) and Email us;
 * - end side: the AI agent chat. On a phone the open chat takes the full width and covers both buttons.
 *
 * They show from the first screen on every page, the home page hero included (owner decision,
 * 31 Dec 2026). On phones, once the first screen has passed, the WhatsApp and quote bar
 * (PhoneContactBar) slides in between them. They are not shown on /admin (mounted inside SiteChrome).
 * Each option sends an analytics event (src/lib/track-event.ts).
 */
export default function FloatingContact({ lang, dict }: { lang: Locale; dict: Dictionary["contactFab"] }) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [typing, setTyping] = useState(false);
  // Kept here, not in the panel, so closing it or opening the quote form doesn't lose the conversation.
  const [chat, setChat] = useState<ChatState>(newChat);
  const root = useRef<HTMLDivElement>(null);
  const assistantButton = useRef<HTMLButtonElement>(null);
  // What the "Email us" pill says after a click (null: its normal label).
  const [emailNote, setEmailNote] = useState<string | null>(null);

  // A mail link does nothing on a computer with no mail app set up, so the click also copies the
  // address and shows it on the pill. If copying is refused, the address itself is shown.
  function copyEmail() {
    const show = (note: string) => setEmailNote(note);
    if (!navigator.clipboard) return show(contact.email);
    navigator.clipboard.writeText(contact.email).then(
      () => show(dict.emailCopied.replace("{email}", contact.email)),
      () => show(contact.email),
    );
  }
  useEffect(() => {
    if (!emailNote) return;
    const timer = window.setTimeout(() => setEmailNote(null), 5000);
    return () => window.clearTimeout(timer);
  }, [emailNote]);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  // The phone keyboard leaves little room, so the bar steps aside while someone fills in a form.
  useEffect(() => {
    const update = () => setTyping(!!document.activeElement?.matches("input:not([type=checkbox]):not([type=radio]), textarea, select"));
    const onFocusOut = () => window.setTimeout(update, 0);
    document.addEventListener("focusin", update);
    document.addEventListener("focusout", onFocusOut);
    return () => {
      document.removeEventListener("focusin", update);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  // Escape or a click elsewhere closes the options; the quote pop-up opening closes everything.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setMenuOpen(false);
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [menuOpen]);

  useEffect(() => {
    const closeAll = () => {
      setMenuOpen(false);
      setChatOpen(false);
    };
    window.addEventListener(OPEN_QUOTE_EVENT, closeAll);
    return () => window.removeEventListener(OPEN_QUOTE_EVENT, closeAll);
  }, []);

  const barOnPage = hasPhoneBar(pathname);
  const barShown = barOnPage && pastHero && !chatOpen && !typing;
  const pageUrl = `mim.archi${pathname}`;
  const whatsappHref = (summary = "") => {
    const message = [dict.whatsappMessage.replace("{page}", pageUrl), summary].filter(Boolean).join("\n\n");
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  function toggleMenu() {
    if (!menuOpen) trackEvent("contact_fab_open", { lang });
    setMenuOpen(!menuOpen);
  }

  function openChat() {
    trackEvent("contact_fab_assistant", { lang });
    setMenuOpen(false);
    setChatOpen(true);
  }

  function closeChat() {
    setChatOpen(false);
    // The button is hidden on phones until the panel has closed, so wait for the next frame.
    requestAnimationFrame(() => assistantButton.current?.focus({ preventScroll: true }));
  }

  const [callBefore, callAfter] = dict.call.split("{phone}");
  const options: { key: string; label: ReactNode; icon: ReactNode; page?: string; href?: string; external?: boolean; onClick?: () => void }[] = [
    { key: "whatsapp", label: dict.whatsapp, icon: <WhatsAppIcon />, href: whatsappHref(), external: true },
    {
      key: "call",
      label: (
        <>
          {callBefore}
          <span dir="ltr">{contact.phones.pakistanMobile}</span>
          {callAfter}
        </>
      ),
      icon: <PhoneIcon />,
      href: telHref(contact.phones.pakistanMobile),
    },
    { key: "book", label: dict.book, icon: <CalendarIcon />, page: localeHref(lang, "/booking") },
    {
      key: "email",
      label: <span aria-live="polite">{emailNote ?? dict.email}</span>,
      icon: <MailIcon />,
      href: `mailto:${contact.email}`,
      onClick: copyEmail,
    },
  ];

  // In the bar's row the buttons are as tall as its own two.
  const buttonClass = `${cornerButton} ${barShown ? "size-12" : "size-14 shadow-[0_8px_24px_rgba(198,78,49,.35)]"}`;
  const corner = `fixed z-40 transition-[bottom] duration-300 md:bottom-7 ${barShown ? "bottom-[calc(.625rem+env(safe-area-inset-bottom))]" : "bottom-5"} ${chatOpen ? "hidden chat-float:flex" : "flex"}`;

  return (
    <>
      {barOnPage ? (
        <PhoneContactBar
          lang={lang}
          dict={dict}
          shown={barShown}
          whatsappHref={whatsappHref()}
          whatsappIcon={<WhatsAppIcon />}
          // The same event as the menu's WhatsApp option, so Analytics counts both together.
          onWhatsApp={() => trackEvent("contact_fab_whatsapp", { lang, place: "phone-bar" })}
        />
      ) : (
        // Room under the footer on phones, so the buttons never cover its legal links.
        <div aria-hidden="true" className="-mt-px h-16 bg-ink md:hidden" />
      )}

      <div ref={root} className={`${corner} ${barShown ? "start-4" : "start-5"} flex-col items-start gap-3 md:start-7`}>
        <AnimatePresence>
          {menuOpen && (
            <motion.ul
              id="contact-fab-options"
              className="flex flex-col items-start gap-3 md:ps-0.5 lg:gap-2.5 lg:ps-1 screen-short:gap-1.5"
              initial="hidden"
              animate="shown"
              exit="hidden"
              variants={{ shown: { transition: { staggerChildren: 0.04, staggerDirection: -1 } }, hidden: {} }}
            >
              {options.map((option) => {
                const inner = (
                  <>
                    <span
                      className="flex size-13 shrink-0 items-center justify-center rounded-full bg-paper text-accent shadow-[0_4px_18px_rgba(14,15,18,.14)] transition-colors group-hover:bg-accent group-hover:text-paper lg:size-11 screen-short:size-10"
                    >
                      {option.icon}
                    </span>
                    <span className="rounded-full bg-paper px-5 py-2.5 lg:px-4 lg:py-2 text-sm font-medium text-ink shadow-[0_4px_18px_rgba(14,15,18,.14)] transition-colors group-hover:text-accent">
                      {option.label}
                    </span>
                  </>
                );
                const track = () => trackEvent(`contact_fab_${option.key}`, { lang });
                return (
                  <motion.li
                    key={option.key}
                    variants={{ hidden: { opacity: 0, y: reduceMotion ? 0 : 8 }, shown: { opacity: 1, y: 0 } }}
                    transition={{ duration: 0.18 }}
                  >
                    {option.page ? (
                      // A page of this site: move there without reloading, so the button stays in place.
                      <Link
                        href={option.page}
                        onClick={() => {
                          track();
                          setMenuOpen(false);
                        }}
                        className="group flex items-center gap-3"
                      >
                        {inner}
                      </Link>
                    ) : (
                      <a
                        href={option.href}
                        onClick={() => {
                          track();
                          // "Email us" keeps the menu open so the copied address can be read.
                          if (option.onClick) option.onClick();
                          else setMenuOpen(false);
                        }}
                        {...(option.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="group flex items-center gap-3"
                      >
                        {inner}
                      </a>
                    )}
                  </motion.li>
                );
              })}
            </motion.ul>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={toggleMenu}
          aria-label={menuOpen ? dict.close : dict.open}
          aria-expanded={menuOpen}
          aria-controls={menuOpen ? "contact-fab-options" : undefined}
          className={buttonClass}
        >
          {menuOpen ? (
            <svg viewBox="0 0 16 16" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <path d="M3 3 13 13M13 3 3 13" />
            </svg>
          ) : (
            <ChatIcon />
          )}
        </button>
      </div>

      <div className={`${corner} ${barShown ? "end-4" : "end-5"} md:end-7`}>
        <button
          ref={assistantButton}
          type="button"
          onClick={chatOpen ? closeChat : openChat}
          aria-label={chatOpen ? dict.assistantClose : dict.assistant}
          title={chatOpen ? undefined : dict.assistant}
          aria-expanded={chatOpen}
          className={buttonClass}
        >
          <SparkIcon />
        </button>
      </div>

      <AnimatePresence>
        {chatOpen && <AssistantChat lang={lang} dict={dict} chat={chat} setChat={setChat} whatsappHref={whatsappHref} onClose={closeChat} />}
      </AnimatePresence>
    </>
  );
}

function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4h0A1.5 1.5 0 0 1 4 14.5z" />
      <path d="M8.5 9.5h.01M12 9.5h.01M15.5 9.5h.01" strokeLinecap="round" strokeWidth="2.4" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.17-1.5A9.93 9.93 0 1 0 12.04 2Zm0 18.13a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.07.9.92-2.99-.2-.31a8.22 8.22 0 1 1 6.83 3.72Zm4.5-6.15c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.55.12-.16.25-.63.8-.78.96-.14.17-.29.19-.53.06a6.74 6.74 0 0 1-3.37-2.94c-.25-.44.25-.41.72-1.36.08-.16.04-.3-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.74 2.74 0 0 0-.86 2.04 4.77 4.77 0 0 0 1 2.53 10.9 10.9 0 0 0 4.18 3.69c1.55.67 2.16.73 2.94.61.47-.07 1.46-.6 1.66-1.18.21-.58.21-1.07.15-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5.5 3.5h3l1.8 4.6-2.2 1.6a12 12 0 0 0 6.2 6.2l1.6-2.2 4.6 1.8v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 3.5 5.7a2 2 0 0 1 2-2.2Z" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M8 3v4M16 3v4M3.5 10h17M9 15l2 2 4-4" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden>
      <path d="M12 3.5 13.9 9a2 2 0 0 0 1.2 1.2l5.4 1.8-5.4 1.9a2 2 0 0 0-1.2 1.2L12 20.5l-1.9-5.4a2 2 0 0 0-1.2-1.2L3.5 12l5.4-1.8A2 2 0 0 0 10.1 9z" />
      <path d="M19 3v3M17.5 4.5h3" strokeLinecap="round" />
    </svg>
  );
}
