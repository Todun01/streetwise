import type { ReactNode } from "react";

/** The frame for the Terms and Privacy pages. */
export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-accent">Legal</p>
      <h1 className="text-4xl font-bold tracking-tight">{title}</h1>
      <p className="mt-3 text-sm text-muted">Last updated: {updated}</p>
      {/* REMOVE this note once a lawyer has reviewed and approved the text below. */}
      <div role="note" className="mt-8 rounded-xl border border-primary/50 bg-primary/10 px-5 py-4 text-sm leading-relaxed">
        <strong className="font-semibold">Draft.</strong> This is a starting point written for planning. It must be reviewed and rewritten by a qualified lawyer
        in Nigeria before Streetwise launches. Items in [square brackets] are placeholders.
      </div>
      <div className="mt-10 space-y-10">{children}</div>
    </article>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <div className="mt-3 space-y-3 text-base leading-7 text-foreground/85">{children}</div>
    </section>
  );
}