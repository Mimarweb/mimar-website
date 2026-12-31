import { videoSources } from "@/lib/media";

/**
 * The `<source>` list of a video: its WebM copy first, then the MP4 for browsers without WebM (and in case the
 * WebM is missing on the media host). `media` limits both to matching screens. The copies are listed in
 * src/content/video-files.json; a video that is not listed there plays from its own file only.
 */
export default function VideoSources({ src, media }: { src: string; media?: string }) {
  return videoSources(src).map((source) => <source key={source.src} src={source.src} type={source.type} media={media} />);
}
