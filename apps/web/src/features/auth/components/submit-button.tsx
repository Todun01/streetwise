import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Spinner } from "./icons";

/** The big gold button at the bottom of a form. Shows a spinner (and can't be clicked again) while the form is being sent. */
export function SubmitButton({ loading = false, children }: { loading?: boolean; children: ReactNode }) {
  return (
    <Button type="submit" disabled={loading} className="min-h-12 w-full gap-2 text-base font-semibold">
      {loading && <Spinner className="size-5" />}
      {children}
    </Button>
  );
}