import type { CSSProperties, ReactNode } from "react";
import type { Chapter as ChapterData } from "@/content/site";
import { chapterLength } from "@/lib/chapterLayout";
import { MoreButton } from "./MoreButton";

/**
 * One screen of the story: a real <section> with its headline as real text.
 * The content is sticky inside a taller section so the 3D layer behind it
 * has scroll distance to animate through.
 */
export function Chapter({
  chapter,
  children,
  align = "left",
  after,
}: {
  chapter: ChapterData;
  children?: ReactNode;
  align?: "left" | "center";
  /** Rendered after the More control (e.g. the closing line, so the page ends on it). */
  after?: ReactNode;
}) {
  const style = {
    "--length": chapterLength[chapter.id],
    "--still": `url(${chapter.still})`,
  } as CSSProperties;

  return (
    <section
      id={chapter.id}
      className={`chapter chapter--${chapter.id} chapter--${align}`}
      aria-labelledby={`${chapter.id}-title`}
      style={style}
    >
      <div className="chapter__still" aria-hidden="true" />
      <div className="chapter__sticky">
        <div className="chapter__inner">
          <p className="label reveal">
            {chapter.number} <span aria-hidden="true">·</span> {chapter.name}
          </p>
          <h2 id={`${chapter.id}-title`} className="chapter__headline reveal">
            {chapter.headline}
          </h2>
          <p className="chapter__lede reveal">{chapter.lede}</p>
          {children}
          <div className="reveal">
            <MoreButton chapter={chapter.id} label={chapter.headline} />
          </div>
          {after}
        </div>
      </div>
    </section>
  );
}
