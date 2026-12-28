import { ArrowLeft, ArrowRight } from "lucide-react";

// Shared building blocks for the pages under /work.

export const ProjectHeader = ({ context, title, children }: { context: string; title: string; children: React.ReactNode }) => (
  <>
    <a href="/#work" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground">
      <ArrowLeft className="h-4 w-4 text-brand" /> All work
    </a>
    <header className="mt-6 sm:mt-8">
      <p className="text-sm font-medium text-brand">{context}</p>
      <h1 className="mt-3 max-w-3xl text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.08] tracking-tight text-foreground">{title}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{children}</p>
    </header>
  </>
);

export const Panel = ({ children }: { children: React.ReactNode }) => (
  <section className="mt-10 sm:mt-14 bg-brand px-5 py-8 text-white sm:px-10 sm:py-10">{children}</section>
);

export const Section = ({ title, intro, children }: { title: string; intro?: string; children: React.ReactNode }) => (
  <section className="mt-14 sm:mt-20">
    <h2 className="font-display text-2xl sm:text-3xl font-semibold leading-tight tracking-tight text-foreground">{title}</h2>
    {intro && <p className="mt-3 max-w-2xl text-[0.9375rem] leading-relaxed text-muted-foreground">{intro}</p>}
    {children}
  </section>
);

type Item = { title: string; text: string };

export const Steps = ({ items }: { items: readonly Item[] }) => (
  <ol className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
    {items.map((s) => (
      <li key={s.title} className="relative border-t-2 border-brand/40 pt-5">
        <span aria-hidden className="absolute -top-[7px] left-0 h-3 w-3 rounded-full border-2 border-brand bg-background" />
        <p className="font-display text-xl font-semibold text-foreground">{s.title}</p>
        <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted-foreground">{s.text}</p>
      </li>
    ))}
  </ol>
);

export const Points = ({ items }: { items: readonly Item[] }) => (
  <ul className="mt-7 grid gap-8 md:grid-cols-3">
    {items.map((a) => (
      <li key={a.title} className="border-t-2 border-border pt-5">
        <p className="font-display text-xl font-semibold leading-snug text-foreground">{a.title}</p>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{a.text}</p>
      </li>
    ))}
  </ul>
);

export const Note = ({ children }: { children: React.ReactNode }) => (
  <p className="mt-7 max-w-3xl text-sm leading-relaxed text-muted-foreground">{children}</p>
);

export const RoleAndTools = ({ role, tools, children }: { role: string; tools: string; children?: React.ReactNode }) => (
  <section className="mt-14 sm:mt-20 border-t-2 border-border pt-8 sm:pt-10">
    <div className="grid gap-8 md:grid-cols-2 md:gap-12">
      <div>
        <h2 className="font-display text-xl font-semibold text-foreground">My role</h2>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{role}</p>
      </div>
      <div>
        <h2 className="font-display text-xl font-semibold text-foreground">Tools and methods</h2>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{tools}</p>
      </div>
    </div>
    <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
      {children}
      <a href="/#contact" className="inline-flex min-h-12 items-center border border-border px-5 text-sm font-medium text-foreground hover:bg-secondary">
        Ask me about this project <ArrowRight className="ml-2 h-4 w-4" />
      </a>
    </div>
  </section>
);

const PITCH = 10;

// One dot per item, filled column by column; the first `highlighted` dots are gold.
export const DotGrid = ({ cols, rows, highlighted, label }: { cols: number; rows: number; highlighted: number; label: string }) => {
  const full = Math.floor(highlighted / rows);
  const extra = highlighted % rows;
  return (
    <svg viewBox={`0 0 ${cols * PITCH} ${rows * PITCH}`} className="block w-full" role="img" aria-label={label}>
      <defs>
        <pattern id="dot-all" width={PITCH} height={PITCH} patternUnits="userSpaceOnUse">
          <circle cx={PITCH / 2} cy={PITCH / 2} r="3" className="fill-white/40" />
        </pattern>
        <pattern id="dot-highlight" width={PITCH} height={PITCH} patternUnits="userSpaceOnUse">
          <circle cx={PITCH / 2} cy={PITCH / 2} r="4" fill="#F2C485" />
        </pattern>
      </defs>
      <rect x={full * PITCH} y={extra * PITCH} width={PITCH} height={(rows - extra) * PITCH} fill="url(#dot-all)" />
      <rect x={(full + 1) * PITCH} width={(cols - full - 1) * PITCH} height={rows * PITCH} fill="url(#dot-all)" />
      <rect width={full * PITCH} height={rows * PITCH} fill="url(#dot-highlight)" />
      <rect x={full * PITCH} width={PITCH} height={extra * PITCH} fill="url(#dot-highlight)" />
    </svg>
  );
};
