"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";

const links = [
  { id: "top", num: "00", name: "me" },
  { id: "projects", num: "01", name: "projects" },
  { id: "experience", num: "02", name: "experience" },
  { id: "education", num: "03", name: "education" },
  { id: "opensource", num: "04", name: "open source" },
  { id: "blog", num: "05", name: "blog", page: true },
  { id: "experiments", num: "06", name: "experiments", page: true },
];

export default function NavBar() {
  const pathname = usePathname();
  const [active, setActive] = useState(
    pathname.startsWith("/blog")
      ? "blog"
      : pathname.startsWith("/experiments")
        ? "experiments"
        : links[0].id
  );
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);

      if (pathname !== "/") return;
      const line = window.innerHeight * 0.4;
      let current = links[0].id;
      for (const { id } of links) {
        if (id === "blog" || id === "experiments") continue;
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return (
    <nav
      aria-label="Section navigation"
      className="fixed inset-x-0 top-0 z-50 flex h-[var(--nav-h)] items-center gap-3 border-b-2 border-foreground bg-foreground px-3 text-background sm:gap-5 sm:px-6"
    >
      <a
        href="/"
        aria-label="Mohar Das — home"
        className="flex flex-none items-center gap-2.5 no-underline"
      >
        <b className="bg-background px-2 py-0.5 font-mono text-[0.82rem] font-bold tracking-wide text-foreground">
          MD
        </b>
        <span className="hidden font-mono text-[0.6rem] font-semibold uppercase tracking-[0.18em] sm:inline">
          Mohar Das
        </span>
      </a>

      <ul className="ml-auto flex items-center gap-0.5">
        {links.map((link) => {
          const isActive = active === link.id;
          return (
            <li key={link.id}>
              <a
                href={link.page ? `/${link.id}` : `${pathname === "/" ? "" : "/"}#${link.id}`}
                aria-label={link.name}
                aria-current={isActive ? "true" : undefined}
                className={`block border-[1.5px] px-1.5 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.08em] transition-colors duration-150 sm:px-2.5 sm:text-[0.64rem] ${
                  isActive
                    ? "border-background bg-background font-bold text-foreground"
                    : "border-transparent text-background/60 hover:border-background/40 hover:text-background"
                }`}
              >
                {link.num}
                <span className="hidden md:inline"> {link.name}</span>
              </a>
            </li>
          );
        })}
      </ul>

      <div className="ml-0.5 flex items-center sm:ml-1">
        <ThemeToggle />
      </div>

      <div
        aria-hidden
        className="absolute inset-x-0 -bottom-[2px] h-[3px] bg-background"
        style={{ width: `${progress}%` }}
      />
    </nav>
  );
}
