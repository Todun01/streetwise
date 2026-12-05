import type { Metadata } from "next";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/button";
import { PinCheckArt } from "@/features/auth/components/status-art";

export const metadata: Metadata = { title: "Email confirmed" };

/** Where the link in the confirmation email lands once it has worked. */
export default function EmailConfirmedPage() {
  return (
    <div className="flex flex-col items-center text-center">
      <PinCheckArt />
      <h1 className="mt-2 text-3xl font-bold tracking-tight">You&apos;re all set</h1>
      <p className="mt-3 text-base leading-relaxed text-muted">Your email is confirmed. Welcome to Streetwise. Let&apos;s go and find some hidden spots.</p>
      <Link href="/explore" className={buttonClasses("primary", "mt-8 min-h-12 w-full text-base font-semibold")}>
        Start exploring
      </Link>
      <Link href="/" className="mt-6 text-sm font-medium text-muted transition hover:text-foreground">
        Back to home
      </Link>
    </div>
  );
}