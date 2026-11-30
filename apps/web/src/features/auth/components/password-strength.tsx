import { passwordChecks, passwordStrength } from "../password";
import { CheckIcon } from "./icons";

const BAR_COLOR = ["", "bg-danger", "bg-gold-600", "bg-primary", "bg-success"] as const;

/** A four-part bar plus a short checklist, so people can see what a good password needs as they type. */
export function PasswordStrength({ password }: { password: string }) {
  const { score, label } = passwordStrength(password);
  const checks = passwordChecks(password);

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="flex items-center gap-3">
        <div className="grid flex-1 grid-cols-4 gap-1.5" aria-hidden="true">
          {[1, 2, 3, 4].map((n) => (
            <span key={n} className={`h-1.5 rounded-full transition-colors duration-300 ${n <= score ? BAR_COLOR[score] : "bg-border"}`} />
          ))}
        </div>
        <span className="min-w-12 text-right text-sm font-medium text-muted">{label || "\u00a0"}</span>
      </div>
      <ul className="space-y-1.5 text-sm">
        {checks.map((c) => (
          <li key={c.id} className={`flex items-center gap-2 transition-colors ${c.ok ? "text-success" : "text-muted"}`}>
            <span className={`grid size-4 place-items-center rounded-full border transition-colors ${c.ok ? "border-success bg-success text-background" : "border-border"}`}>
              {c.ok && <CheckIcon className="size-3" />}
            </span>
            {c.label}
          </li>
        ))}
      </ul>
    </div>
  );
}