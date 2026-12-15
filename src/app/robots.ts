import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

// Crawlers obey only the most specific user-agent group that matches them, so a
// bot-specific group does not inherit the "*" disallow list. Repeat it on every
// group (the staff portal must stay out of reach of AI crawlers too).
// /ar (the Arabic site) is deliberately crawlable: nothing under it is blocked.
const blocked = ["/studio", "/admin", "/api/"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: blocked },
      // Explicitly welcome AI/answer-engine crawlers (GEO) - same access as
      // regular search bots, since llms.txt + JSON-LD is written for them.
      // Same blocked list as "*" (the comment above): these groups used to block only /admin.
      { userAgent: "GPTBot", allow: "/", disallow: blocked },
      { userAgent: "OAI-SearchBot", allow: "/", disallow: blocked },
      { userAgent: "ChatGPT-User", allow: "/", disallow: blocked },
      { userAgent: "PerplexityBot", allow: "/", disallow: blocked },
      { userAgent: "ClaudeBot", allow: "/", disallow: blocked },
      { userAgent: "Google-Extended", allow: "/", disallow: blocked },
      { userAgent: "CCBot", allow: "/", disallow: blocked },
      // Named added 15 Dec 2026 (GEO audit): they were already allowed through "*", but a bot that
      // looks for its own group now finds one. Claude-SearchBot and Claude-User are Anthropic's
      // search and user-request fetchers; Applebot-Extended and Meta-ExternalAgent govern use of
      // the content for Apple and Meta AI; Amazonbot is Amazon's crawler.
      { userAgent: "Claude-SearchBot", allow: "/", disallow: blocked },
      { userAgent: "Claude-User", allow: "/", disallow: blocked },
      { userAgent: "Applebot-Extended", allow: "/", disallow: blocked },
      { userAgent: "Meta-ExternalAgent", allow: "/", disallow: blocked },
      { userAgent: "Amazonbot", allow: "/", disallow: blocked },
    ],
    // The CRM portal (a separate app proxied under /portal, see next.config.mjs)
    // publishes its own sitemap; list it here so crawlers can find it.
    // No `host` line: it is a Yandex-only directive that Google and Bing ignore.
    sitemap: [`${siteConfig.url}/sitemap.xml`, `${siteConfig.url}/feed.xml`, `${siteConfig.url}/ar/feed.xml`, `${siteConfig.url}/portal/sitemap.xml`],
  };
}
