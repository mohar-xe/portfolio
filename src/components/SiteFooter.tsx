export default function SiteFooter({
  width = "max-w-[680px]",
}: {
  width?: string;
}) {
  return (
    <footer className="mt-auto border-t-[3px] border-foreground bg-foreground text-background">
      <div
        className={`${width} mx-auto flex w-full flex-col gap-6 px-5 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-8 sm:py-12 md:px-10`}
      >
        <div>
          <p className="font-mono text-[0.6rem] font-semibold uppercase tracking-[0.22em] opacity-60">
            End of page
          </p>
          <p className="mt-2 font-display text-[clamp(2.1rem,7vw,3.4rem)] uppercase leading-[0.95]">
            Mohar Das<span className="text-outline-paper">.</span>
          </p>
        </div>
        <div className="flex flex-col gap-1 font-mono text-[0.62rem] uppercase tracking-[0.16em] opacity-60 sm:items-end">
          <span>© 2026 mohar das</span>
          <span>Kolkata, India</span>
          <span>AI engineer &amp; researcher</span>
        </div>
      </div>
    </footer>
  );
}
