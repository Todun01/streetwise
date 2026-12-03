"use client";

import { useState, type ReactNode } from "react";
import { buttonClasses } from "@/components/ui/button";
import { useCooldown } from "../use-cooldown";

/**
 * "Resend email", with a 60 second wait so nobody can spam it.
 * It starts counting straight away when an email has JUST been sent.
 */
export function ResendButton({ startImmediately = false, children = "Resend email" }: { startImmediately?: boolean; children?: ReactNode }) {
  const { left, start, active } = useCooldown(60, startImmediately);
  const [resent, setResent] = useState(false);

  function handleClick() {
    // BACKEND LATER: ask Supabase to send the email again.
    setResent(true);
    start();
  }

  return (
    <div>
      <button type="button" onClick={handleClick} disabled={active} className={buttonClasses("secondary", "min-h-12 w-full")}>
        {active ? `Resend in ${left}s` : children}
      </button>
      <p role="status" className="mt-2 min-h-5 text-center text-sm text-muted">
        {resent ? "Sent again. Check your spam folder too." : ""}
      </p>
    </div>
  );
}