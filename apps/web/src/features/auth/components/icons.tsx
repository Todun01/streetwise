type IconProps = { className?: string };

/** A small round "!" icon, used next to error messages. */
export const AlertIcon = ({ className = "size-4" }: IconProps) => (
  <svg viewBox="0 0 20 20" fill="currentColor" className={className} aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm-1-11.5a1 1 0 0 1 2 0v4a1 1 0 0 1-2 0v-4Zm1 8.25a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2Z"
    />
  </svg>
);

/** An open eye: "the password is hidden, click to show it". */
export const EyeIcon = ({ className = "size-5" }: IconProps) => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M1.8 10S4.7 4.5 10 4.5 18.2 10 18.2 10 15.3 15.5 10 15.5 1.8 10 1.8 10Z" />
    <circle cx="10" cy="10" r="2.4" />
  </svg>
);

/** A crossed-out eye: "the password is showing, click to hide it". */
export const EyeOffIcon = ({ className = "size-5" }: IconProps) => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M8.2 4.7A8 8 0 0 1 10 4.5c5.3 0 8.2 5.5 8.2 5.5a14 14 0 0 1-2.4 3M5.4 6.2A14 14 0 0 0 1.8 10S4.7 15.5 10 15.5c1 0 1.9-.2 2.7-.5" />
    <path d="M8.3 8.3a2.4 2.4 0 0 0 3.4 3.4M3 3l14 14" />
  </svg>
);

/** A tick, used in the password checklist and on the terms checkbox. */
export const CheckIcon = ({ className = "size-4" }: IconProps) => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M4.5 10.5l3.5 3.5 7.5-8" />
  </svg>
);

/** A spinning circle, shown on a button while it is working. */
export const Spinner = ({ className = "size-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" className={`animate-spin ${className}`} aria-hidden="true">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" opacity="0.25" />
    <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

/** An arrow pointing left, for "back" links. */
export const ArrowLeftIcon = ({ className = "size-4" }: IconProps) => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M16 10H4m0 0 5-5m-5 5 5 5" />
  </svg>
);