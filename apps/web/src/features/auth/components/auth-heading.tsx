import type { ReactNode } from "react";

/** The two short gold bars: the centre-line of the road, used as a small brand mark. */
export function RoadMark() {
  return (
    <span aria-hidden="true" className="inline-flex gap-[3px]">
      <i className="h-3.5 w-[3px] rounded-full bg-primary" />
      <i className="h-3.5 w-[3px] rounded-full bg-primary" />
    </span>
  );
}

/** The title block at the top of an auth screen: a small label, the big title, and a line of explanation. */
export function AuthHeading({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <div className="mb-8">
      <p className="mb-3 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
        <RoadMark />
        {eyebrow}
      </p>
      <h1 className="text-3xl font-bold tracking-tight sm:text-[2rem] sm:leading-tight">{title}</h1>
      {children && <p className="mt-3 text-base leading-relaxed text-muted">{children}</p>}
    </div>
  );
}