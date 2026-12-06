import { chapterById } from "@/content/site";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Chapter } from "@/components/Chapter";
import { TowerPicker } from "@/components/TowerPicker";
import {
  MapContent,
  BuildContent,
  SeeContent,
  ProofContent,
  OfferContent,
  ClosingLine,
} from "@/components/ChapterContent";
import { ProgressRail } from "@/components/ProgressRail";
import { MoreSheet } from "@/components/MoreSheet";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ChapterObserver } from "@/components/ChapterObserver";
import { ChapterFlash } from "@/components/ChapterFlash";
import { Experience } from "@/components/Experience";

export default function Home() {
  return (
    <>
      {/* Fallback gradient shows instantly; the 3D canvas fades in over it (skipped for reduced motion). */}
      <div className="backdrop" aria-hidden="true" />
      <Experience />

      <Header />
      <ProgressRail />

      <main>
        <Hero />
        <Chapter chapter={chapterById.fly}>
          <TowerPicker />
        </Chapter>
        <Chapter chapter={chapterById.map}>
          <MapContent />
        </Chapter>
        <Chapter chapter={chapterById.build}>
          <BuildContent />
        </Chapter>
        <Chapter chapter={chapterById.see}>
          <SeeContent />
        </Chapter>
        <Chapter chapter={chapterById.proof}>
          <ProofContent />
        </Chapter>
        <Chapter chapter={chapterById.stay} />
        <Chapter chapter={chapterById.offer} align="center" after={<ClosingLine />}>
          <OfferContent />
        </Chapter>
      </main>

      <MoreSheet />
      <ChapterFlash />
      <SmoothScroll />
      <ChapterObserver />
    </>
  );
}
