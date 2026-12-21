/**
 * Opens the "Get a quote" pop-up from anywhere in the browser (the corner contact menu, the AI
 * agent). Links do it without JavaScript of their own: any `<a data-quote>` opens it on click
 * (see QuoteModalProvider), and still works as a plain link to /contact/ without JavaScript.
 */
export const OPEN_QUOTE_EVENT = "mimar:open-quote";

/** Filled in for the visitor, who can still change it. `services` are English titles from site-config. */
export type QuotePrefill = { services: string[]; message: string };

export type OpenQuoteDetail = { source?: string; prefill?: QuotePrefill };

export function openQuote(source?: string, prefill?: QuotePrefill) {
  window.dispatchEvent(new CustomEvent<OpenQuoteDetail>(OPEN_QUOTE_EVENT, { detail: { source, prefill } }));
}
