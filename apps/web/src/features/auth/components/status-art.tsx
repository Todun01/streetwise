/**
 * The illustrations used on the "status" screens. They use the theme colours, so they
 * look right in light and dark. The movement is defined in globals.css ("Auth screens").
 */

/** An envelope with a little gold pin on it: "check your inbox". */
export function EnvelopeArt() {
    return (
      <svg viewBox="0 0 200 150" className="art-float h-36 w-auto" aria-hidden="true">
        <ellipse cx="100" cy="140" rx="58" ry="6" className="fill-foreground/10" />
        <rect x="26" y="40" width="148" height="94" rx="14" className="fill-surface stroke-border" strokeWidth="2" />
        <path d="M26 56c0-9 6-16 15-16h118c9 0 15 7 15 16L100 104 26 56Z" className="fill-primary/20" />
        <path d="M30 54l70 50 70-50" fill="none" className="stroke-muted" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <g transform="translate(150 28)">
          <circle r="20" className="fill-primary" />
          <path d="M0-10c-4.2 0-7.5 3.3-7.5 7.4 0 5.4 7.5 12.6 7.5 12.6s7.5-7.2 7.5-12.6C7.5-6.7 4.2-10 0-10Zm0 10a2.6 2.6 0 1 1 0-5.2A2.6 2.6 0 0 1 0 0Z" className="fill-on-primary" />
        </g>
      </svg>
    );
  }
  
  /** A gold pin that drops in with ripples under it: "it worked". */
  export function PinCheckArt() {
    return (
      <div className="relative grid size-40 place-items-center" aria-hidden="true">
        <span className="art-ripple absolute bottom-6 h-9 w-24 rounded-[50%] border-2 border-primary/60" />
        <span className="art-ripple absolute bottom-6 h-9 w-24 rounded-[50%] border-2 border-primary/60 [animation-delay:1.2s]" />
        <svg viewBox="0 0 24 24" className="art-drop relative mb-5 size-28 text-primary drop-shadow-lg">
          <path fill="currentColor" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7Z" />
          <path d="M8.5 9.2l2.4 2.4 4.3-4.5" fill="none" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="stroke-on-primary" />
        </svg>
      </div>
    );
  }

  /** A yellow road sign with an exclamation mark: "this link has a problem". */
export function RoadSignArt() {
  return (
    <svg viewBox="0 0 160 180" className="art-float h-36 w-auto" aria-hidden="true">
      <ellipse cx="80" cy="170" rx="34" ry="5" className="fill-foreground/10" />
      <rect x="75" y="104" width="10" height="64" rx="3" className="fill-muted/60" />
      <g transform="translate(80 62) rotate(45)">
        <rect x="-44" y="-44" width="88" height="88" rx="12" className="fill-primary" />
        <rect x="-37" y="-37" width="74" height="74" rx="8" fill="none" className="stroke-on-primary" strokeWidth="3" />
      </g>
      <rect x="75" y="38" width="10" height="34" rx="5" className="fill-on-primary" />
      <circle cx="80" cy="86" r="6" className="fill-on-primary" />
    </svg>
  );
}