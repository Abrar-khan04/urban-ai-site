import type { Metadata } from "next";
import { brand, ui } from "@/content/site";

/**
 * [PLACEHOLDER] The real chat already lives at /walk-through on the live site.
 * This page exists only so the buttons work locally. Delete it when this
 * project is deployed alongside (or merged with) the existing chat.
 */
export const metadata: Metadata = { title: `Walk-through (placeholder) · ${brand.wordmark}` };

export default function WalkThroughPlaceholder() {
  return (
    <main className="placeholder-page">
      <p className="label">/walk-through</p>
      <h1>Free AI Roadmap chat</h1>
      <p>{ui.walkThroughPlaceholder}</p>
      <a className="btn" href="/">
        Back to the site
      </a>
    </main>
  );
}
