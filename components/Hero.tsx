import type { CSSProperties } from "react";
import { chapterById, cta, heroMedia } from "@/content/site";
import { chapterLength } from "@/lib/chapterLayout";
import { HeroVideo } from "./HeroVideo";
import { MoreButton } from "./MoreButton";

/**
 * 00 FILM. Plain server-rendered HTML: the still, headline and button paint
 * immediately with no loading screen. The video (when added) layers on top.
 */
export function Hero() {
  const c = chapterById.film;
  return (
    <section
      id="film"
      className="chapter chapter--film hero"
      aria-labelledby="film-title"
      style={{ "--length": chapterLength.film } as CSSProperties}
    >
      <div className="chapter__sticky hero__sticky">
        <picture className="hero__media" aria-hidden="true">
          <source media="(orientation: portrait)" srcSet={heroMedia.still.tall} />
          <img src={heroMedia.still.wide} alt="" fetchPriority="high" decoding="async" />
        </picture>
        <HeroVideo />
        <div className="hero__shade" aria-hidden="true" />
        <div className="hero__content">
          <p className="label">
            {c.number} <span aria-hidden="true">·</span> {c.name}
          </p>
          <h1 id="film-title" className="hero__headline">
            {c.headline}
          </h1>
          <p className="hero__lede">{c.lede}</p>
          <div className="hero__actions">
            <a className="btn" href={cta.href}>
              {cta.heroLabel}
            </a>
            <MoreButton chapter="film" label={c.headline} />
          </div>
        </div>
      </div>
    </section>
  );
}
