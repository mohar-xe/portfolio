import type { Metadata } from "next";
import { experiments } from "@/lib/experiments-registry";
import NavBar from "@/components/NavBar";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "experiments | mohar@portfolio",
  description: "AI/ML experiments and evaluations",
};

export default function ExperimentsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="mx-auto w-full max-w-[1200px] flex-1 px-5 pt-10 sm:px-8 sm:pt-14 md:px-10">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="kicker">
            <i />
            Evaluations, stress tests &amp; reimplementations
          </span>
          <span className="font-mono text-[0.62rem] tracking-tight text-foreground/55">
            {">_ "}mohar@portfolio:~/experiments$
          </span>
        </div>

        <h1 className="mt-6 font-display text-[clamp(2.7rem,10vw,4.8rem)] uppercase leading-[0.93]">
          experiments<span>.</span>
        </h1>
        <p className="mt-5 max-w-[62ch] text-[1.05rem] leading-[1.68] text-foreground/85 sm:text-[1.12rem]">
          Hands-on evaluations, stress tests, and reimplementations of AI
          systems — taking ideas from papers and turning them into something
          I can break.
        </p>

        {experiments.length === 0 ? (
          <p className="mt-14 text-[1.05rem] leading-[1.68] text-foreground/70">
            no experiments yet — check back soon.
          </p>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {experiments.map((exp) => (
              <a key={exp.slug} href={`/experiments/${exp.slug}`} className="hard-card group block p-5">
                <h2 className="text-[1.08rem] font-bold leading-snug group-hover:underline decoration-2 underline-offset-4 sm:text-[1.15rem]">
                  {exp.title}
                </h2>
                <p className="mt-2.5 text-[0.93rem] leading-[1.62] text-foreground/75">
                  {exp.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.tags.map((tag) => (
                    <span key={tag} className="tag-ink">
                      {tag}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        )}
      </main>

      <SiteFooter width="max-w-[1200px]" />
      <NavBar />
    </div>
  );
}
