"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type Dispatch, type FormEvent, type ReactNode, type SetStateAction } from "react";
import { openQuote } from "@/components/quote/open-quote";
import Link from "@/components/ui/Link";
import {
  addAnswer,
  briefQuoteServices,
  briefText,
  chatCountries,
  chatGroupIds,
  chatGroups,
  chatUi,
  emptyBrief,
  findChatService,
  helpHave,
  helpWant,
  nextQuestion,
  pickService,
  say,
  servicesInGroup,
  type ChatBrief,
  type ChatGroupId,
  type ChatService,
} from "@/lib/chat-flow";
import { contact, contactPhones } from "@/lib/site-config";
import { trackEvent } from "@/lib/track-event";
import { isRtl, localeHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export type ChatTurn = { role: "user" | "assistant"; text: string };

/** Which buttons sit under the last message. Typing works at every step. */
type Step =
  | { kind: "start" }
  | { kind: "group"; group: ChatGroupId }
  | { kind: "question"; service: string; index: number }
  | { kind: "have" }
  | { kind: "want" }
  | { kind: "result" }
  | { kind: "ai"; options: string[] }
  | { kind: "team"; back: Step };

export type ChatState = {
  turns: ChatTurn[];
  step: Step;
  brief: ChatBrief;
  /** Messages sent to the AI agent. Buttons with fixed answers don't use it and don't count. */
  sent: number;
  busy: boolean;
  error: string | null;
};

export const newChat: ChatState = { turns: [], step: { kind: "start" }, brief: emptyBrief, sent: 0, busy: false, error: null };

type AgentAnswer = { reply?: string; options?: string[]; services?: string[]; summary?: string; done?: boolean; contact?: boolean };

const MAX_SENT = 10;
/** Must match the API's caps (src/app/api/assistant/route.ts). */
const MAX_TURNS = 40;
const MAX_CHARS = 1000;

/** The latest turns the API accepts, starting with the visitor's own. */
function historyFor(turns: ChatTurn[]): ChatTurn[] {
  const recent = turns.slice(-MAX_TURNS);
  return recent.slice(recent.findIndex((turn) => turn.role === "user")).map((turn) => ({ ...turn, text: turn.text.slice(0, MAX_CHARS) }));
}

/** The AI agent's answer decides the next buttons and, once it knows the need, the summary. */
function withAnswer(chat: ChatState, answer: AgentAnswer & { reply: string }): ChatState {
  const services = answer.services ?? [];
  const summary = answer.summary ?? "";
  const options = answer.options ?? [];
  const onTeam = chat.step.kind === "team";
  const before = chat.step.kind === "team" ? chat.step.back : chat.step;
  let step: Step = { kind: "ai", options };
  if (answer.done) step = { kind: "result" };
  // A general question at the start: leave the opening options in place.
  else if (before.kind === "start" && !options.length && !services.length) step = before;
  if (answer.contact || onTeam) step = { kind: "team", back: step };
  return {
    ...chat,
    turns: [...chat.turns, { role: "assistant", text: answer.reply }],
    step,
    brief: services.length || summary ? { ai: { services, summary }, notes: [], picks: [] } : chat.brief,
  };
}

/**
 * The chat panel above its corner button (full width at the bottom of the screen on a phone). Two ways through it, which mix freely:
 * - Buttons: service group, service, two follow-up questions, summary. All fixed text from
 *   src/lib/chat-flow.ts, so they are instant and never reach the AI.
 * - Typing: /api/assistant (Gemini, the same key as the blog) answers, works out which service fits
 *   and asks for what is missing.
 * Either way the quote form and WhatsApp open with what the visitor said already filled in, and the
 * team can be reached from every step. The opening options sit above the text field; later ones sit
 * under the message they answer.
 *
 * The conversation lives in FloatingContact, so closing the panel or opening the quote form keeps it;
 * leaving or reloading the site ends it. Nothing is stored. Replies are plain text, never HTML.
 */
export default function AssistantChat({
  lang,
  dict,
  chat,
  setChat,
  whatsappHref,
  onClose,
}: {
  lang: Locale;
  dict: Dictionary["contactFab"];
  chat: ChatState;
  setChat: Dispatch<SetStateAction<ChatState>>;
  /** The WhatsApp link with the summary added to its message. */
  whatsappHref: (summary: string) => string;
  onClose: () => void;
}) {
  const rtl = isRtl(lang);
  const reduceMotion = useReducedMotion();
  const [draft, setDraft] = useState("");
  const list = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const { turns, step, brief, busy, error } = chat;

  // On a touch screen the keyboard would cover the options, so only the panel takes the focus there.
  function focusChat() {
    const target = window.matchMedia("(pointer: fine)").matches && !field.current?.disabled ? field.current : panel.current;
    target?.focus({ preventScroll: true });
  }

  useEffect(() => {
    focusChat();
    trackEvent("assistant_open", { lang });
  }, [lang]);

  useEffect(() => {
    // Bring the visitor's latest message to the top, so the reply and its buttons are read from their
    // start (the browser stops at the end of the list when they are short). No animation: it is
    // instant after every tap, and when the panel is opened again.
    const box = list.current;
    const mine = box?.querySelectorAll<HTMLElement>("[data-mine]");
    if (!box || !mine?.length) return;
    // The summary ends in the quote and contact buttons, so those must be in view.
    if (step.kind === "result") box.scrollTop = box.scrollHeight;
    else box.scrollTop += mine[mine.length - 1].getBoundingClientRect().top - box.getBoundingClientRect().top - 12;
  }, [turns, step, busy, error]);

  const full = chat.sent >= MAX_SENT;
  const summary = briefText(brief, lang);
  const t = (text: readonly [string, string]) => say(text, lang);

  async function send(raw: string) {
    const text = raw.trim().slice(0, MAX_CHARS);
    if (!text || busy || full) return;
    const next: ChatTurn[] = [...turns, { role: "user", text }];
    setChat((now) => ({ ...now, turns: next, sent: now.sent + 1, busy: true, error: null }));
    trackEvent("assistant_message", { lang, turn: chat.sent + 1 });
    let failed: string = dict.assistantError;
    let answer: AgentAnswer | null = null;
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lang, messages: historyFor(next) }),
      });
      if (res.status === 429) failed = dict.assistantLimit;
      if (res.ok) answer = (await res.json()) as AgentAnswer;
    } catch {
      answer = null;
    }
    const reply = answer?.reply;
    setChat((now) => ({ ...(answer && reply ? withAnswer(now, { ...answer, reply }) : { ...now, error: failed }), busy: false }));
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (busy || full || !draft.trim()) return;
    void send(draft);
    setDraft("");
  }

  /** A tapped button: the visitor's words, the fixed reply and the next buttons. */
  function tap(said: string, reply: string, nextStep: Step, nextBrief: ChatBrief = brief) {
    setChat((now) => ({
      ...now,
      turns: [...now.turns, { role: "user", text: said }, { role: "assistant", text: reply }],
      step: nextStep,
      brief: nextBrief,
      error: null,
    }));
    focusChat();
  }

  /** The service's next question, or the summary when there is none left. */
  function ask(said: string, service: ChatService, from: number, nextBrief: ChatBrief) {
    const index = nextQuestion(service, from, nextBrief);
    if (index !== null) {
      tap(said, t(service.questions[index].ask), { kind: "question", service: service.id, index }, nextBrief);
      return;
    }
    trackEvent("assistant_result", { lang, service: service.id });
    const reply = [t(chatUi.result), briefText(nextBrief, lang), "", t(service.ready ?? chatGroups[service.group].ready)].join("\n");
    tap(said, reply, { kind: "result" }, nextBrief);
  }

  function chooseGroup(said: string, group: ChatGroupId, guided = false) {
    trackEvent("assistant_group", { lang, group });
    tap(said, guided ? t(chatUi.fits).replace("{group}", t(chatGroups[group].name)) : t(chatUi.whichService), { kind: "group", group });
  }

  function talkToTeam() {
    if (step.kind === "team") return;
    trackEvent("assistant_team", { lang, step: step.kind });
    tap(t(chatUi.talk), t(chatUi.talkReply), { kind: "team", back: step });
  }

  function getQuote() {
    openQuote("assistant", summary ? { services: briefQuoteServices(brief), message: summary } : undefined);
  }

  function startOver() {
    setChat((now) => ({ ...newChat, sent: now.sent }));
    list.current?.scrollTo({ top: 0 });
    focusChat();
  }

  const whatsapp = (
    <OptionLink href={whatsappHref(summary)} external onClick={() => trackEvent("contact_fab_whatsapp", { lang, source: "assistant" })}>
      {t(chatUi.whatsapp)}
    </OptionLink>
  );
  const book = (
    <OptionLink page={localeHref(lang, "/booking")} onClick={() => trackEvent("contact_fab_book", { lang, source: "assistant" })}>
      {t(chatUi.book)}
    </OptionLink>
  );

  function options(): ReactNode {
    switch (step.kind) {
      case "start":
        return (
          <>
            {chatGroupIds.map((group) => (
              <Option key={group} onClick={() => chooseGroup(t(chatGroups[group].name), group)}>
                {t(chatGroups[group].name)}
              </Option>
            ))}
            <Option
              onClick={() => {
                trackEvent("assistant_group", { lang, group: "not-sure" });
                tap(t(chatUi.helpMeChoose), t(helpHave.ask), { kind: "have" });
              }}
            >
              {t(chatUi.helpMeChoose)}
            </Option>
          </>
        );
      case "group":
        return servicesInGroup(step.group).map((service) => (
          <Option
            key={service.id}
            onClick={() => {
              trackEvent("assistant_service", { lang, service: service.id });
              ask(t(service.name), service, 0, pickService(brief, service.id));
            }}
          >
            {t(service.name)}
          </Option>
        ));
      case "have":
        return (
          <>
            {helpHave.options.map((option) => (
              <Option key={option[0]} onClick={() => tap(t(option), t(helpWant.ask), { kind: "want" }, { ...brief, notes: [{ label: t(helpHave.label), value: t(option) }] })}>
                {t(option)}
              </Option>
            ))}
            <Option quiet onClick={() => tap(t(chatUi.skip), t(helpWant.ask), { kind: "want" })}>
              {t(chatUi.skip)}
            </Option>
          </>
        );
      case "want":
        return helpWant.options.map((option) => (
          <Option key={option.group} onClick={() => chooseGroup(t(option.text), option.group, true)}>
            {t(option.text)}
          </Option>
        ));
      case "question": {
        const service = findChatService(step.service);
        if (!service) return null;
        const question = service.questions[step.index];
        return (
          <>
            {question.options.map((option, choice) => (
              <Option
                key={option[0]}
                onClick={() => {
                  trackEvent("assistant_answer", { lang, service: service.id, question: step.index + 1, choice: choice + 1 });
                  ask(t(option), service, step.index + 1, addAnswer(brief, service.id, { label: t(question.label), value: t(option) }));
                }}
              >
                {t(option)}
              </Option>
            ))}
            <Option quiet onClick={() => ask(t(chatUi.skip), service, step.index + 1, brief)}>
              {t(chatUi.skip)}
            </Option>
          </>
        );
      }
      case "result":
        return (
          <>
            <Option strong onClick={getQuote}>
              {dict.assistantQuote}
            </Option>
            {whatsapp}
            {book}
            <Option onClick={() => tap(t(chatUi.askMore), t(chatUi.askMoreReply), { kind: "start" })}>{t(chatUi.askMore)}</Option>
          </>
        );
      case "ai":
        if (full) return null;
        return step.options.map((option) => (
          <Option key={option} onClick={() => void send(option)}>
            {option}
          </Option>
        ));
      case "team": {
        const back = step.back;
        return (
          <>
            {whatsapp}
            {book}
            <OptionLink href={`mailto:${contact.email}`} onClick={() => trackEvent("contact_fab_email", { lang, source: "assistant" })}>
              <span dir="ltr">{contact.email}</span>
            </OptionLink>
            <p className="w-full pt-1 text-xs text-muted">{t(chatUi.call)}</p>
            <ul className="w-full space-y-1 text-sm">
              {contactPhones.map((phone) => (
                <li key={phone.country}>
                  <a
                    href={`tel:${phone.number.replace(/[^+\d]/g, "")}`}
                    onClick={() => trackEvent("assistant_call", { lang, country: phone.country })}
                    className="flex min-h-9 items-center justify-between gap-3 border-b border-line transition-colors hover:text-accent"
                  >
                    <span>{t(chatCountries[phone.country])}</span>
                    <span dir="ltr">{phone.number}</span>
                  </a>
                </li>
              ))}
            </ul>
            <Option quiet onClick={() => goBack(back)}>
              {t(chatUi.back)}
            </Option>
          </>
        );
      }
    }
  }

  /** Leaving the team options repeats the question that was open, so its buttons make sense again. */
  function goBack(back: Step) {
    const service = back.kind === "question" ? findChatService(back.service) : undefined;
    let reply = t(chatUi.askMoreReply);
    if (back.kind === "question" && service) reply = t(service.questions[back.index].ask);
    if (back.kind === "group") reply = t(chatUi.whichService);
    if (back.kind === "have") reply = t(helpHave.ask);
    if (back.kind === "want") reply = t(helpWant.ask);
    if (back.kind === "result") reply = t(chatUi.resultNext);
    tap(t(chatUi.back), reply, back.kind === "ai" ? { kind: "start" } : back);
  }

  return (
    <motion.section
      ref={panel}
      tabIndex={-1}
      role="dialog"
      aria-label={dict.assistantTitle}
      initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
      transition={{ duration: 0.2 }}
      onKeyDown={(event) => {
        if (event.key === "Escape") onClose();
      }}
      className="fixed inset-x-3 bottom-3 z-40 flex h-[min(38rem,calc(100svh-6rem))] screen-short:h-[calc(100svh-4.5rem)] flex-col overflow-hidden rounded-3xl bg-paper text-ink outline-none shadow-[0_16px_48px_rgba(14,15,18,.24)] chat-float:inset-x-auto chat-float:bottom-24 chat-float:end-7 chat-float:h-[min(38rem,calc(100svh-11.25rem))] chat-float:w-[25rem]"
    >
      <header className="flex shrink-0 items-center justify-between gap-3 bg-accent py-3 screen-short:py-1 pe-3 ps-5 text-paper">
        <div>
          <p className="text-base font-medium">{dict.assistantTitle}</p>
          <p className="text-xs">{dict.assistantNote}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={dict.assistantClose}
          className="flex size-11 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-paper/15 focus-visible:outline-2 focus-visible:outline-paper"
        >
          <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
            <path d="M2 2 14 14M14 2 2 14" />
          </svg>
        </button>
      </header>

      <div ref={list} className="flex min-h-20 screen-short:min-h-14 flex-1 flex-col gap-3 overflow-y-auto overscroll-contain bg-ink/[.05] px-4 py-4" aria-live="polite">
        <Bubble role="assistant" text={dict.assistantIntro} />
        {turns.map((turn, index) => (
          <Bubble key={index} role={turn.role} text={turn.text} />
        ))}
        {!busy && step.kind !== "start" && <div className="flex flex-wrap gap-2">{options()}</div>}
        {busy && <p className="text-xs text-muted">{dict.assistantThinking}</p>}
        {error && (
          <p role="alert" className="text-xs text-red-600">
            {error}
          </p>
        )}
      </div>

      {step.kind === "start" && (
        // Kept in place while an answer is on its way, so the text field doesn't jump.
        <div inert={busy} className={`flex min-h-12 flex-wrap gap-2 overflow-y-auto px-4 pt-3 transition-opacity ${busy ? "opacity-40" : ""}`}>
          {options()}
        </div>
      )}

      <div className="shrink-0 px-4 pb-4 pt-2 screen-short:pb-2 screen-short:pt-0">
        <div className="mb-2 screen-short:mb-0 flex flex-wrap items-center gap-x-4">
          <FooterButton onClick={getQuote}>
            {dict.assistantQuote} {rtl ? "←" : "→"}
          </FooterButton>
          <FooterButton onClick={talkToTeam}>{t(chatUi.talk)}</FooterButton>
          {turns.length > 0 && !busy && (
            <FooterButton quiet onClick={startOver}>
              {t(chatUi.startOver)}
            </FooterButton>
          )}
        </div>
        <form onSubmit={onSubmit} className="flex items-center gap-2">
          {/* 16px text on phones: iOS zooms the page in on any smaller field. */}
          <textarea
            ref={field}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
                onSubmit(event);
              }
            }}
            rows={1}
            maxLength={MAX_CHARS}
            disabled={full}
            placeholder={full ? dict.assistantLimit : dict.assistantPlaceholder}
            aria-label={dict.assistantPlaceholder}
            className="h-12 min-w-0 flex-1 resize-none rounded-3xl border border-line bg-transparent px-5 py-[.7rem] text-base leading-normal outline-none transition-colors scrollbar-none placeholder:text-muted md:text-sm md:leading-[1.6]"
          />
          <button
            type="submit"
            disabled={busy || full || !draft.trim()}
            aria-label={dict.assistantSend}
            className="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent text-paper transition-[opacity,background-color] hover:bg-ink disabled:opacity-40 disabled:hover:bg-accent"
          >
            <svg viewBox="0 0 24 24" className="size-5 rtl:-scale-x-100" fill="currentColor" aria-hidden>
              <path d="M3.6 4.3 21 12 3.6 19.7l2.6-6.4L14 12l-7.8-1.3z" />
            </svg>
          </button>
        </form>
      </div>
    </motion.section>
  );
}

function Bubble({ role, text }: ChatTurn) {
  const mine = role === "user";
  return (
    <p
      dir="auto"
      data-mine={mine || undefined}
      className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
        mine ? "self-end rounded-ee-sm bg-ink text-paper" : "self-start rounded-es-sm bg-paper text-ink"
      }`}
    >
      {text}
    </p>
  );
}

const optionClass = "inline-flex min-h-10 items-center rounded-full border px-3.5 py-1.5 text-start text-sm leading-snug transition-colors";
const plainOption = "border-line bg-paper text-ink hover:border-accent hover:text-accent";

function Option({ strong, quiet, onClick, children }: { strong?: boolean; quiet?: boolean; onClick: () => void; children: ReactNode }) {
  const look = strong ? "border-accent bg-accent text-paper hover:border-ink hover:bg-ink" : quiet ? "border-transparent text-muted hover:text-accent" : plainOption;
  return (
    <button type="button" onClick={onClick} className={`${optionClass} ${look}`}>
      {children}
    </button>
  );
}

function OptionLink({ href, page, external, onClick, children }: { href?: string; page?: string; external?: boolean; onClick: () => void; children: ReactNode }) {
  const className = `${optionClass} ${plainOption}`;
  // A page of this site opens without reloading, so the conversation is kept.
  if (page) {
    return (
      <Link href={page} onClick={onClick} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} onClick={onClick} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={className}>
      {children}
    </a>
  );
}

function FooterButton({ quiet, onClick, children }: { quiet?: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`min-h-8 text-xs font-medium underline-offset-2 hover:underline ${quiet ? "ms-auto text-muted" : "text-accent"}`}
    >
      {children}
    </button>
  );
}
