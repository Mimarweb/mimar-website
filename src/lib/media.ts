import videoFiles from "@/content/video-files.json";

/**
 * Heavy media (every video, and the 360 tours' image tiles) lives on a static Hostinger subdomain instead
 * of in git, because the repo got too big for Hostinger's deploy clone (SEO_MIGRATION.md point 51).
 * The files keep the path they had under public/, so "/hero/hero-section.mp4" is served at
 * https://media.mim.archi/hero/hero-section.mp4.
 *
 * Keep MEDIA_ORIGIN in sync with the constant of the same name in next.config.mjs (redirects and CSP);
 * tests/media-host.test.cjs checks both.
 */
export const MEDIA_ORIGIN = "https://media.mim.archi";

/** Absolute URL on the media host for a path that used to live under public/ (must start with "/"). */
export const mediaUrl = (path: string) => `${MEDIA_ORIGIN}${path}`;

/**
 * A video src as stored in content (migrated articles in legacy-seo.json and Firestore still say
 * "/blog/.../video-1.mp4"): a site-relative video path goes straight to the media host, saving the
 * redirect hop in next.config.mjs. Anything else (full URLs, Firebase Storage, posters) is unchanged.
 */
export const mediaSrc = (src: string) =>
  src.startsWith("/") && !src.startsWith("//") && /\.(?:mp4|webm)(?:[?#].*)?$/i.test(src) ? mediaUrl(src) : src;

/**
 * What src/content/video-files.json knows about a video, by its path on the media host: `webm` is a smaller WebM
 * copy, `poster` the picture shown until it plays. The poster is the video's own first frame, so nothing jumps when
 * it starts (the first visible frame where the film opens on black or white).
 */
type VideoFile = { webm?: string; poster?: string };

function videoFile(src: string): VideoFile | undefined {
  const path = src.startsWith(`${MEDIA_ORIGIN}/`) ? src.slice(MEDIA_ORIGIN.length) : src;
  const files: Record<string, VideoFile> = videoFiles;
  return Object.hasOwn(files, path) ? files[path] : undefined;
}

/** The video's starting picture, or `fallback` for a video that is not in the list. */
export const videoPoster = (src: string, fallback?: string) => videoFile(src)?.poster ?? fallback;

const videoType = (src: string) => (/\.webm(?:[?#].*)?$/i.test(src) ? "video/webm" : "video/mp4");

/** The files to offer the browser, best first. It plays the first one it can load. */
export function videoSources(src: string) {
  const own = mediaSrc(src);
  const webm = videoFile(src)?.webm;
  return [...(webm ? [mediaUrl(webm)] : []), own].map((url) => ({ src: url, type: videoType(url) }));
}
