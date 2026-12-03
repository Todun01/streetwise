import Link from "next/link";
import type { ReactNode } from "react";
import { AuthBrandPanel } from "@/features/auth/components/auth-brand-panel";
import { AuthTopBar } from "@/features/auth/components/auth-top-bar";

/** Shared by every auth page: the brand panel on the left (wide screens only), the form on the right. */
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <AuthBrandPanel />

      <div className="flex min-h-dvh flex-col">
        <AuthTopBar />

        <main className="flex flex-1 items-center justify-center px-6 pb-12 pt-4 sm:px-10">
          <div className="w-full max-w-[26rem]">{children}</div>
        </main>

        <footer className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1 px-6 py-6 text-sm text-muted sm:px-10">
          <span>&copy; {new Date().getFullYear()} Streetwise</span>
          <Link href="/terms" className="transition hover:text-foreground">
            Terms
          </Link>
          <Link href="/privacy" className="transition hover:text-foreground">
            Privacy
          </Link>
        </footer>
      </div>
    </div>
  );
}