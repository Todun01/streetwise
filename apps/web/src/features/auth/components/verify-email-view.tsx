"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { buttonClasses } from "@/components/ui/button";
import { inboxLink } from "../inbox-link";
import { ResendButton } from "./resend-button";
import { EnvelopeArt } from "./status-art";

/** Shown right after sign-up: "we sent you a link, go and click it". */
export function VerifyEmailView() {
  const email = useSearchParams().get("email");
  const inbox = inboxLink(email);

  return (
    <div className="flex flex-col items-center text-center">
      <EnvelopeArt />
      <h1 className="mt-6 text-3xl font-bold tracking-tight">Check your inbox</h1>
      <p className="mt-3 text-base leading-relaxed text-muted">
        {email ? (
          <>
            We sent a confirmation link to <strong className="font-semibold text-foreground">{email}</strong>. Open it to finish creating your account.
          </>
        ) : (
          "We sent you a confirmation link. Open it to finish creating your account."
        )}
      </p>

      <div className="mt-8 w-full space-y-3">
        {inbox && (
          <a href={inbox.url} target="_blank" rel="noopener noreferrer" className={buttonClasses("primary", "min-h-12 w-full text-base font-semibold")}>
            Open {inbox.name}
          </a>
        )}
        <ResendButton startImmediately />
      </div>

      <p className="mt-2 text-sm text-muted">Can&apos;t find it? Look in your spam or promotions folder.</p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium">
        <Link href="/signup" className="text-accent underline-offset-4 hover:underline">
          Wrong email? Start over
        </Link>
        <Link href="/login" className="text-muted transition hover:text-foreground">
          Back to sign in
        </Link>
      </div>
    </div>
  );
}