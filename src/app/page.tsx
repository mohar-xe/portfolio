import {
  projects,
  experiences,
  education,
  openSource,
  programs,
  contactItems,
} from "@/lib/portfolio-data";
import NavBar from "@/components/NavBar";
import ContactLinks from "@/components/ContactLinks";
import ProjectSlider from "@/components/ProjectSlider";
import SiteFooter from "@/components/SiteFooter";
import { posts } from "@/lib/blog-data";

const marqueeItems = [
  "LLM reasoning",
  "Retrieval",
  "Knowledge representation",
  "Reliable AI",
  "Agent infrastructure",
  "From-scratch reimplementations",
];

function SectionHeading({
  id,
  num,
  title,
}: {
  id: string;
  num: string;
  title: string;
}) {
  return (
    <h2 id={id} className="mt-20 sm:mt-28">
      <span className="block font-mono text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-foreground/60">
        Section {num}
      </span>
      <span className="mt-2 block font-display text-[clamp(2rem,5vw,2.75rem)] uppercase leading-[0.95]">
        {title}
      </span>
      <span className="mt-4 block h-[3px] w-full bg-foreground" />
    </h2>
  );
}

function SubHeading({ title }: { title: string }) {
  return (
    <h3 className="mt-10 flex items-center gap-2.5 font-mono text-[0.65rem] font-bold uppercase tracking-[0.2em]">
      <span className="inline-block h-2 w-2 bg-foreground" aria-hidden />
      {title}
    </h3>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1 w-full">
        <div className="mx-auto w-full max-w-[680px] px-5 pt-10 sm:px-8 sm:pt-14 md:px-10">
          {/* Hero */}
          <section id="top">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="kicker">
                <i />
                AI engineer &amp; researcher
              </span>
              <span className="font-mono text-[0.62rem] tracking-tight text-foreground/55">
                {">_ "}mohar@portfolio:~$
              </span>
            </div>

            <h1 className="mt-6 font-display text-[clamp(3.1rem,12vw,5.6rem)] uppercase leading-[0.92] tracking-[-0.005em]">
              Mohar <span className="text-outline-ink">Das</span>
              <span>.</span>
            </h1>

            <p className="mt-6 max-w-[62ch] text-[1.05rem] leading-[1.68] text-foreground/90 sm:text-[1.15rem]">
              I build and investigate AI systems at the intersection of
              engineering and research, with a focus on LLM reasoning,
              retrieval, knowledge representation, and reliable AI. I enjoy
              taking ideas from research papers, implementing them from
              scratch, stress-testing their assumptions, and turning what I
              learn into practical systems and experiments.
            </p>

            <div className="mt-7 inline-flex max-w-full flex-wrap border-2 border-foreground bg-card">
              <div className="min-w-[9rem] flex-1 border-b-2 border-foreground px-4 py-3 sm:border-b-0 sm:border-r-2">
                <b className="block text-[0.95rem] font-bold leading-tight">
                  LLM reasoning &amp; retrieval
                </b>
                <span className="mt-0.5 block font-mono text-[0.57rem] uppercase tracking-[0.18em] text-foreground/60">
                  Research focus
                </span>
              </div>
              <div className="min-w-[9rem] flex-1 px-4 py-3">
                <b className="block text-[0.95rem] font-bold leading-tight">
                  Kolkata, India
                </b>
                <span className="mt-0.5 block font-mono text-[0.57rem] uppercase tracking-[0.18em] text-foreground/60">
                  Based in
                </span>
              </div>
            </div>

            {/* Contact — first thing visitors see */}
            <ContactLinks items={contactItems} />
          </section>
        </div>

        {/* Marquee band */}
        <div className="marquee mt-14" aria-hidden>
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex">
                {marqueeItems.map((item) => (
                  <span key={`${copy}-${item}`} className="px-5">
                    {item} <span className="opacity-50">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto w-full max-w-[680px] px-5 pt-14 sm:px-8 md:px-10">
          {/* Blog preview */}
          <section>
            <div className="flex flex-wrap items-end justify-between gap-3 border-b-[3px] border-foreground pb-3">
              <div>
                <p className="font-mono text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-foreground/60">
                  Selected writing
                </p>
                <h2 className="mt-1 font-display text-[clamp(1.8rem,5vw,2.3rem)] uppercase leading-none">
                  blog<span>.</span>
                </h2>
              </div>
              <a
                href="/blog"
                className="ink-link pb-1 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.12em]"
              >
                all posts ↗
              </a>
            </div>
            <ul>
              {posts.slice(0, 3).map((post, i) => (
                <li key={post.slug} className="border-b-2 border-foreground">
                  <a
                    href={`/blog/${post.slug}`}
                    className="group grid grid-cols-[2rem_1fr] gap-x-3 gap-y-1 px-1 py-4 transition-colors duration-150 hover:bg-foreground hover:text-background sm:grid-cols-[2.5rem_1fr_auto] sm:items-baseline"
                  >
                    <span className="font-display text-[0.95rem] text-foreground/35 transition-colors group-hover:text-background/50">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[1.02rem] font-bold leading-snug sm:text-[1.12rem]">
                      {post.title}
                    </span>
                    <span className="col-start-2 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-foreground/55 transition-colors group-hover:text-background/65 sm:col-start-3">
                      {post.date}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          {/* 01. Projects */}
          <SectionHeading id="projects" num="01" title="projects" />
        </div>

        {/* Full-bleed: the slider spans the viewport, everything else stays in the column */}
        <ProjectSlider projects={projects} />

        <div className="mx-auto w-full max-w-[680px] px-5 sm:px-8 md:px-10">
          {/* 02. Experience */}
          <SectionHeading id="experience" num="02" title="experience" />
          <div className="mt-8 space-y-5">
            {experiences.map((exp) => (
              <article key={exp.company} className="hard-card p-5">
                <h3 className="text-[1.08rem] font-bold leading-snug sm:text-[1.15rem]">
                  {exp.title}
                </h3>
                <p className="mt-1.5 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-foreground/60">
                  {exp.company} <span className="opacity-50">·</span>{" "}
                  {exp.period} <span className="opacity-50">⏵</span>{" "}
                  {exp.location}
                </p>
                <p className="mt-3 text-[0.92rem] leading-[1.6] text-foreground/75">
                  {exp.description}
                </p>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[0.92rem] leading-[1.6] text-foreground/75 marker:text-foreground/40">
                  {exp.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* 03. Education */}
          <SectionHeading id="education" num="03" title="education" />
          {education.map((edu) => (
            <article className="hard-card mt-8 p-5" key={edu.school}>
              <h3 className="text-[1.12rem] font-bold leading-snug sm:text-[1.2rem]">
                {edu.title}
              </h3>
              <p className="mt-1.5 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-foreground/60">
                {edu.period} <span className="opacity-50">⏵</span> {edu.school}
              </p>
              <p className="mt-3 font-mono text-[0.68rem] uppercase tracking-[0.06em] text-foreground/60">
                {edu.coursework.join(" · ")}
              </p>
            </article>
          ))}

          {/* 04. Open Source */}
          <SectionHeading id="opensource" num="04" title="open source" />

          <div className="mt-8 inline-flex max-w-full flex-wrap border-2 border-foreground bg-card">
            {openSource.metrics.map((metric, i) => (
              <div
                key={metric.label}
                className={`min-w-[6.5rem] flex-1 px-4 py-3 ${
                  i > 0 ? "border-l-2 border-foreground" : ""
                }`}
              >
                <b className="block font-display text-[1.25rem] leading-none">
                  {metric.value}
                </b>
                <span className="mt-1.5 block font-mono text-[0.56rem] uppercase tracking-[0.16em] text-foreground/60">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>

          <SubHeading title="Pull requests" />
          <ul className="mt-4">
            {openSource.prs.map((pr) => (
              <li key={pr.url} className="border-b-2 border-foreground first:border-t-2">
                <a
                  href={pr.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col gap-0.5 px-1 py-3.5 transition-colors duration-150 hover:bg-foreground hover:text-background"
                >
                  <span className="text-[0.98rem] font-bold leading-snug sm:text-[1.05rem]">
                    {pr.title}
                  </span>
                  <span className="font-mono text-[0.62rem] uppercase tracking-[0.1em] text-foreground/55 transition-colors group-hover:text-background/65">
                    ↳ {pr.repo}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <SubHeading title="Issues" />
          <ul className="mt-4">
            {openSource.issues.map((issue) => (
              <li key={issue.url} className="border-b-2 border-foreground first:border-t-2">
                <a
                  href={issue.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col gap-0.5 px-1 py-3.5 transition-colors duration-150 hover:bg-foreground hover:text-background"
                >
                  <span className="text-[0.98rem] font-bold leading-snug sm:text-[1.05rem]">
                    {issue.title}
                  </span>
                  <span className="font-mono text-[0.62rem] uppercase tracking-[0.1em] text-foreground/55 transition-colors group-hover:text-background/65">
                    ↳ {issue.repo}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          {programs.map((program) => (
            <article key={program.name} className="hard-card mt-10 p-5">
              <h3 className="text-[1.05rem] font-bold leading-snug sm:text-[1.12rem]">
                {program.name}
              </h3>
              <a
                href={program.url}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-block font-mono text-[0.65rem] uppercase tracking-[0.1em] text-foreground/55 transition-colors duration-150 hover:text-foreground"
              >
                ↗ github.com/the-boring-education
              </a>
              <p className="mt-3 text-[0.92rem] leading-[1.62] text-foreground/75">
                {program.description}
              </p>
              <ul className="mt-4">
                {program.items.map((item) => (
                  <li key={item.url} className="border-t border-foreground/25">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex flex-col gap-0.5 py-2.5"
                    >
                      <span className="ink-link w-fit text-[0.92rem] font-semibold leading-snug">
                        {item.title}
                      </span>
                      <span className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-foreground/55">
                        ↳ {item.repo}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </main>

      <SiteFooter />
      <NavBar />
    </div>
  );
}
