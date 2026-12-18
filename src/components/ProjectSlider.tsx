"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/portfolio-data";

const GAP = 16; // matches gap-4

export default function ProjectSlider({ projects }: { projects: Project[] }) {
  const scroller = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const sync = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 1);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 1);
  }, []);

  useEffect(() => {
    sync();
    const el = scroller.current;
    if (!el) return;
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => ro.disconnect();
  }, [sync]);

  const step = (dir: -1 | 1) => {
    const el = scroller.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const distance = card ? card.offsetWidth + GAP : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * distance, behavior: "smooth" });
  };

  const arrow =
    "hard-btn flex h-8 w-8 items-center justify-center font-mono text-sm disabled:pointer-events-none disabled:opacity-30";

  return (
    <div className="mt-6">
      <div className="mx-auto flex max-w-[680px] items-center justify-between gap-3 px-5 sm:px-8 md:px-10">
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-foreground/60">
          Scroll the shelf →
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => step(-1)}
            disabled={atStart}
            aria-label="Previous projects"
            className={arrow}
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            disabled={atEnd}
            aria-label="Next projects"
            className={arrow}
          >
            →
          </button>
        </div>
      </div>

      <div
        ref={scroller}
        onScroll={sync}
        role="region"
        aria-label="Projects"
        tabIndex={0}
        className="no-scrollbar project-track mt-3 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
      >
        {projects.map((project) => (
          <a
            data-card
            key={project.title}
            href={project.links[0].href}
            target="_blank"
            rel="noreferrer"
            className="hard-card group flex w-[var(--card-w)] shrink-0 snap-center flex-col p-5"
          >
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <h3 className="text-[1.05rem] font-bold leading-snug group-hover:underline decoration-2 underline-offset-4 sm:text-[1.12rem]">
                {project.title}
              </h3>
              {project.badge && (
                <span className="tag-ink tag-ink-inv">{project.badge.toLowerCase()}</span>
              )}
            </div>
            <p className="mt-2.5 text-[0.92rem] leading-[1.62] text-foreground/75">
              {project.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span key={tag} className="tag-ink">
                  {tag}
                </span>
              ))}
            </div>
            {project.ctaPrimary ? (
              <span className="hard-btn mt-auto inline-flex items-center justify-center gap-2 self-stretch bg-foreground px-4 py-2.5 text-center font-mono text-[0.78rem] font-bold uppercase tracking-[0.14em] text-background group-hover:bg-background group-hover:text-foreground">
                ▶ {project.links[0].label.toLowerCase()}
              </span>
            ) : (
              <p className="mt-auto pt-4 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-foreground/60">
                ↗ {project.links[0].label.toLowerCase()}
              </p>
            )}
          </a>
        ))}
      </div>
    </div>
  );
}
