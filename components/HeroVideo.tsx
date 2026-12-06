"use client";

import { useEffect, useRef, useState } from "react";
import { heroMedia } from "@/content/site";
import { useReducedMotion } from "@/lib/useReducedMotion";

type Sources = { mp4: string | null; webm: string | null };

/**
 * Video slot for the hero film. Renders nothing until sources are set in
 * content/site.ts, so the still underneath is always what paints first.
 * Picks the tall cut for portrait screens and the wide cut otherwise.
 * Scrolling scrubs the film: it reaches its last frame exactly when the
 * hero stops being pinned. The video is never played, only seeked.
 */
export function HeroVideo() {
  const reduced = useReducedMotion();
  const [portrait, setPortrait] = useState<boolean | null>(null);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(orientation: portrait)");
    const update = () => setPortrait(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const active = !reduced && portrait !== null;
  const hasSource = portrait ? heroMedia.video.tall : heroMedia.video.wide;
  const mounted = active && !!(hasSource.mp4 || hasSource.webm);

  useEffect(() => {
    const video = ref.current;
    if (!mounted || !video) return;
    const section = document.getElementById("film");
    if (!section) return;
    let target = 0; // wanted time, seconds
    let raf = 0;
    const progress = () => {
      const travel = section.offsetHeight - window.innerHeight;
      return travel > 0 ? Math.min(1, Math.max(0, window.scrollY / travel)) : 0;
    };
    const onScroll = () => {
      if (!video.duration) return;
      target = progress() * video.duration;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const apply = () => {
      raf = 0;
      // Skip tiny differences so the decoder is not asked to seek every frame.
      if (Math.abs(video.currentTime - target) > 1 / 30) video.currentTime = target;
    };
    video.addEventListener("loadedmetadata", onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      video.removeEventListener("loadedmetadata", onScroll);
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [mounted, portrait]);

  if (!mounted) return null;
  const src: Sources = hasSource;

  return (
    <video
      key={portrait ? "tall" : "wide"}
      ref={ref}
      className="hero__video"
      data-hero-video
      muted
      playsInline
      preload="auto"
      poster={portrait ? heroMedia.still.tall : heroMedia.still.wide}
      aria-hidden="true"
      tabIndex={-1}
    >
      {src.webm && <source src={src.webm} type="video/webm" />}
      {src.mp4 && <source src={src.mp4} type="video/mp4" />}
    </video>
  );
}
