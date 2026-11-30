/** The checklist shown under a new-password box. */
export interface PasswordCheck {
    id: string;
    label: string;
    ok: boolean;
  }
  
  export function passwordChecks(password: string): PasswordCheck[] {
    return [
      { id: "length", label: "At least 8 characters", ok: password.length >= 8 },
      { id: "letter", label: "A letter", ok: /[A-Za-z]/.test(password) },
      { id: "number", label: "A number", ok: /\d/.test(password) },
    ];
  }
  
  export interface PasswordStrength {
    /** 0 = nothing typed yet, 1 = weak ... 4 = strong */
    score: 0 | 1 | 2 | 3 | 4;
    label: string;
  }
  
  const LABELS = ["", "Weak", "Okay", "Good", "Strong"] as const;
  
  /** A quick, honest guide: longer and more varied is stronger. It is a nudge, not a guarantee. */
  export function passwordStrength(password: string): PasswordStrength {
    if (!password) return { score: 0, label: "" };
    let points = 0;
    if (password.length >= 8) points++;
    if (password.length >= 12) points++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) points++;
    if (/\d/.test(password)) points++;
    if (/[^A-Za-z0-9]/.test(password)) points++;
    const score = Math.min(4, Math.max(1, points)) as 1 | 2 | 3 | 4;
    return { score, label: LABELS[score] };
  }