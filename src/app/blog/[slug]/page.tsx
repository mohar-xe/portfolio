import type { Metadata } from "next";
import { isValidElement } from "react";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getPost, posts } from "@/lib/blog-data";
import Mermaid from "@/components/Mermaid";
import NavBar from "@/components/NavBar";
import SiteFooter from "@/components/SiteFooter";

export function generateStaticParams() {
  return posts.length > 0
    ? posts.map((post) => ({ slug: post.slug }))
    : [{ slug: "__none__" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return { title: `${post.title} | mohar@portfolio` };
}

const ink = "ink-link";

const prose = {
  p: "mt-5 text-[1.05rem] sm:text-[1.12rem] leading-[1.7] text-foreground/90 first:mt-0",
  h2: "font-display text-[clamp(1.5rem,4vw,2rem)] uppercase leading-[1.05] mt-12 mb-2",
  h3: "font-mono text-[0.72rem] font-bold uppercase tracking-[0.2em] border-b-2 border-foreground pb-2 mt-10 mb-4",
  ul: "list-disc pl-6 mt-5 space-y-2 text-[1.05rem] sm:text-[1.12rem] leading-[1.7] text-foreground/90 marker:text-foreground/40",
  ol: "list-decimal pl-6 mt-5 space-y-2 text-[1.05rem] sm:text-[1.12rem] leading-[1.7] text-foreground/90 marker:text-foreground/40",
  li: "",
  blockquote:
    "mt-6 border-2 border-foreground border-l-[10px] bg-foreground px-5 py-4 font-mono text-[0.92rem] font-bold leading-relaxed text-background shadow-[6px_6px_0_var(--hard-shadow)]",
  pre: "hard-card mt-6 overflow-x-auto p-4 font-mono text-[0.82rem] sm:text-sm leading-relaxed [&_code]:border-0 [&_code]:bg-transparent [&_code]:p-0 [&_code]:whitespace-pre",
  code: "border border-foreground/30 bg-foreground/[0.07] px-1.5 py-0.5 font-mono text-[0.82em] whitespace-nowrap",
  img: "mt-5 max-w-full border-2 border-foreground",
  hr: "mt-10 border-0 border-t-2 border-foreground",
} as const;

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  if (post.embed) {
    return (
      <iframe
        src={post.embed}
        title={post.title}
        className="fixed inset-0 h-dvh w-screen border-0"
      />
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <main className="mx-auto w-full max-w-[680px] flex-1 px-5 pt-10 sm:px-8 sm:pt-14 md:px-10">
        <p className="mb-10 font-mono text-[0.64rem] uppercase tracking-[0.1em] text-foreground/60">
          <a href="/blog" className={ink}>
            ← all posts
          </a>
        </p>

        <p className="font-mono text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-foreground/60">
          {post.date} <span className="opacity-50">⏵</span> {post.readTime}
        </p>
        <h1 className="mt-3 font-display text-[clamp(1.9rem,5.5vw,3rem)] uppercase leading-[1.02]">
          {post.title}
        </h1>
        <div className="mt-6 h-[3px] w-full bg-foreground" />

        <div className="mt-9">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              p: ({ children }) => <p className={prose.p}>{children}</p>,
              h2: ({ children }) => <h2 className={prose.h2}>{children}</h2>,
              h3: ({ children }) => <h3 className={prose.h3}>{children}</h3>,
              ul: ({ children }) => <ul className={prose.ul}>{children}</ul>,
              ol: ({ children }) => <ol className={prose.ol}>{children}</ol>,
              li: ({ children }) => <li className={prose.li}>{children}</li>,
              blockquote: ({ children }) => (
                <blockquote className={prose.blockquote}>{children}</blockquote>
              ),
              pre: ({ children }) => {
                const child = Array.isArray(children) ? children[0] : children;
                if (
                  isValidElement<{ className?: string }>(child) &&
                  child.props.className === "language-mermaid"
                ) {
                  return <>{children}</>;
                }
                return <pre className={prose.pre}>{children}</pre>;
              },
              code: ({ className, children }) =>
                className === "language-mermaid" ? (
                  <Mermaid chart={String(children).replace(/\n$/, "")} />
                ) : (
                  <code className={prose.code}>{children}</code>
                ),
              img: (props) => <img {...props} alt={props.alt ?? ""} className={prose.img} />,
              hr: () => <hr className={prose.hr} />,
              a: ({ children, href }) => (
                <a href={href} target="_blank" rel="noreferrer" className={ink}>
                  {children}
                </a>
              ),
              table: ({ children }) => (
                <div className="hard-card mt-6 overflow-x-auto">
                  <table className="w-full border-collapse text-left font-mono text-[0.78rem] sm:text-sm">
                    {children}
                  </table>
                </div>
              ),
              th: ({ children }) => (
                <th className="border-b-2 border-foreground bg-foreground px-3 py-2 font-bold uppercase tracking-[0.1em] text-background">
                  {children}
                </th>
              ),
              td: ({ children }) => (
                <td className="border-b border-foreground/20 px-3 py-2 align-top">
                  {children}
                </td>
              ),
            }}
          >
            {post.content}
          </ReactMarkdown>
        </div>
      </main>

      <SiteFooter />
      <NavBar />
    </div>
  );
}
