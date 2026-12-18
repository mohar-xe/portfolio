import type { Metadata } from "next";
import AtomizerViewer from "@/components/AtomizerViewer";
import NavBar from "@/components/NavBar";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "paragraphs to atomic facts | mohar@portfolio",
  description:
    "Turning LiveLaw legal-news paragraphs into atomic legal propositions — a three-stage pipeline, a merged check/split/fill loop, and a stage-1-only version that does the whole job in one call, each with a manual check of every fact the model produced",
};

export default function LegalAtomizerPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="mx-auto w-full max-w-[1200px] flex-1 px-5 pt-10 sm:px-8 sm:pt-14 md:px-10">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="kicker">
            <i />
            Paragraphs → atomic facts
          </span>
          <span className="font-mono text-[0.62rem] tracking-tight text-foreground/55">
            {">_ "}mohar@portfolio:~/experiments/legal-atomizer$
          </span>
        </div>

        <p className="mt-10 mb-6 font-mono text-[0.64rem] uppercase tracking-[0.1em] text-foreground/60">
          <a href="/experiments" className="ink-link">
            ← all experiments
          </a>
        </p>

        <h1 className="font-display text-[clamp(2.1rem,7.6vw,4.1rem)] uppercase leading-[0.95]">
          paragraphs to atomic facts<span>.</span>
        </h1>
        <p className="mt-5 max-w-[68ch] text-[1.05rem] leading-[1.68] text-foreground/85 sm:text-[1.12rem]">
          Splitting LiveLaw legal-news paragraphs into atomic, standalone legal propositions.
          Three configurations, toggled below: a three-stage pipeline; a merged stage that
          answers atomicity, support and coverage in one call and repeats until it stops making
          new facts; and a stage-1-only version that moves the split into the extraction prompt
          and does the whole job in one call per paragraph. The first two with mechanical guards
          no model can bypass. Built to find out where a decomposition pipeline actually breaks.
        </p>

        <AtomizerViewer />
      </main>

      <SiteFooter width="max-w-[1200px]" />
      <NavBar />
    </div>
  );
}
