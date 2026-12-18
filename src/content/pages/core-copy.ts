import type { Locale } from "@/i18n/config";
import { regions } from "@/lib/regions";
import { middleEastCopy } from "@/content/pages/middle-east";
import { pakistanCopy } from "@/content/pages/pakistan";
import { saudiCopy } from "@/content/pages/saudi-arabia";
import { uaeCopy, type UaeCopy } from "@/content/pages/uae";
import { usaCopy } from "@/content/pages/usa";

/**
 * The country pages that follow the core service pages' design (UAE 14 Dec 2026; Saudi Arabia, Pakistan and the
 * USA 15 Dec 2026; the Middle East hub 18 Dec 2026), keyed by their path.
 */
const copies: Record<string, Record<Locale, UaeCopy>> = {
  [regions.uae.path]: uaeCopy,
  [regions.saudiArabia.path]: saudiCopy,
  [regions.pakistan.path]: pakistanCopy,
  [regions.usa.path]: usaCopy,
  [regions.middleEast.path]: middleEastCopy,
};

export function corePageCopy(path: string, lang: Locale): UaeCopy | undefined {
  return copies[path]?.[lang];
}
