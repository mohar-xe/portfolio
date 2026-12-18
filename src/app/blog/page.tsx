import type { Metadata } from "next";
import { posts } from "@/lib/blog-data";
import NavBar from "@/components/NavBar";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "blog | mohar@portfolio",
  description: "Research notes/blogs and reimplementation details",
};

export default function BlogPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="mx-auto w-full max-w-[680px] flex-1 px-5 pt-10 sm:px-8 sm:pt-14 md:px-10">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="kicker">
            <i />
            Research notes &amp; reimplementations
          </span>
          <span className="font-mono text-[0.62rem] tracking-tight text-foreground/55">
            {">_ "}mohar@portfolio:~/blog$
          </span>
        </div>

        <h1 className="mt-6 font-display text-[clamp(3rem,11vw,5rem)] uppercase leading-[0.93]">
          blog<span>.</span>
        </h1>
        <p className="mt-5 max-w-[60ch] text-[1.05rem] leading-[1.68] text-foreground/85 sm:text-[1.12rem]">
          Research notes/blogs and reimplementation details.
        </p>

        {posts.length === 0 ? (
          <p className="mt-14 text-[1.05rem] leading-[1.68] text-foreground/70">
            no posts yet — check back soon.
          </p>
        ) : (
          <div className="mt-12">
            {posts.map((post, i) => (
              <article
                key={post.slug}
                className="group border-b-2 border-foreground first:border-t-2"
              >
                <a
                  href={`/blog/${post.slug}`}
                  className="block px-1 py-5 transition-colors duration-150 hover:bg-foreground hover:text-background"
                >
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-foreground/55 transition-colors group-hover:text-background/65">
                    <span className="font-bold text-foreground transition-colors group-hover:text-background">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{post.date}</span>
                    <span className="opacity-50">⏵</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="mt-2.5 font-display text-[clamp(1.25rem,3.4vw,1.7rem)] uppercase leading-[1.1]">
                    {post.title}
                  </h2>
                  <p className="mt-2.5 text-[0.98rem] leading-[1.65] text-foreground/80 transition-colors group-hover:text-background/85">
                    {post.excerpt}
                  </p>
                </a>
              </article>
            ))}
          </div>
        )}
      </main>

      <SiteFooter />
      <NavBar />
    </div>
  );
}
