import { useEffect, useRef } from "react";

type DemoVideoProps = {
  /** Path to the H.264 MP4, e.g. "/videos/create-token.mp4". */
  src: string;
  /** Still frame shown until the video is scrolled into view. */
  poster: string;
  /** Describes what the clip shows, for screen readers. */
  alt: string;
  width?: number | string;
  height?: number | string;
  className?: string;
};

/**
 * A short, silent screen recording that plays like a GIF.
 *
 * Replaces the multi-megabyte animated GIFs on the quick start page: the MP4s
 * are ~25x smaller, are decoded off the main thread, and nothing is downloaded
 * until the clip is near the viewport (`preload="none"` plus an
 * IntersectionObserver). Clips pause when scrolled away, and visitors who ask
 * for reduced motion get the poster and player controls instead of autoplay.
 *
 * The server and the first client render produce identical markup (all
 * browser-dependent behavior lives in the effect), so it cannot cause a
 * hydration mismatch.
 */
export const DemoVideo = ({
  src,
  poster,
  alt,
  width,
  height,
  className,
}: DemoVideoProps) => {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    // React doesn't reliably reflect `muted` as an attribute, and browsers
    // only allow autoplay for muted media, so set the property directly.
    video.muted = true;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.controls = true;
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          video.play().catch(() => {
            // Autoplay can be refused (e.g. data saver); fall back to controls.
            video.controls = true;
          });
        } else {
          video.pause();
        }
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      aria-label={alt}
      width={width}
      height={height}
      className={className}
      style={{ height: "auto" }}
      preload="none"
      muted
      loop
      playsInline
      disablePictureInPicture
    />
  );
};
