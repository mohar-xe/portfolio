import type { Metadata } from "next";
import { experiments } from "@/lib/experiment-data";
import ExperimentViewer from "@/components/ExperimentViewer";
import NavBar from "@/components/NavBar";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "legal summarization en→hi | mohar@portfolio",
  description:
    "Legal summarization experiments — EN to HI, zero/few/CoT vs reference",
};

export default function LegalSummarizationPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="mx-auto w-full max-w-[1200px] flex-1 px-5 pt-10 sm:px-8 sm:pt-14 md:px-10">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="kicker">
            <i />
            Legal summarization · EN → HI
          </span>
          <span className="font-mono text-[0.62rem] tracking-tight text-foreground/55">
            {">_ "}mohar@portfolio:~/experiments/legal-summarization$
          </span>
        </div>

        <p className="mt-10 mb-6 font-mono text-[0.64rem] uppercase tracking-[0.1em] text-foreground/60">
          <a href="/experiments" className="ink-link">
            ← all experiments
          </a>
        </p>

        <h1 className="font-display text-[clamp(2.2rem,8vw,4.2rem)] uppercase leading-[0.95]">
          legal summarization<span>.</span>
        </h1>
        <p className="mt-5 max-w-[62ch] text-[1.05rem] leading-[1.68] text-foreground/85 sm:text-[1.12rem]">
          English to Hindi. Comparing zero-shot, few-shot, and chain-of-thought
          prompting against the Hindi reference on 10 samples from the MILDSum
          dataset using Qwen3.5-4B (Q4_K_M).
        </p>

        <p className="mt-4">
          <a
            href="https://github.com/mohar-xe/en-2-hi"
            target="_blank"
            rel="noreferrer"
            className="ink-link font-mono text-[0.68rem] uppercase tracking-[0.1em]"
          >
            ↗ github repo
          </a>
        </p>

        <ExperimentViewer data={experiments} />
      </main>

      <SiteFooter width="max-w-[1200px]" />
      <NavBar />
    </div>
  );
}
