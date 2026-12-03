"use client";

import { useCallback, useEffect, useState } from "react";

/** A countdown for "Resend" buttons, so nobody can spam the button. */
export function useCooldown(seconds = 60, startImmediately = false) {
  const [left, setLeft] = useState(startImmediately ? seconds : 0);

  useEffect(() => {
    if (left <= 0) return;
    const id = window.setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [left]);

  const start = useCallback(() => setLeft(seconds), [seconds]);
  return { left, start, active: left > 0 };
}