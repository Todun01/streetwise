import type { Metadata } from "next";
import { Suspense } from "react";
import { VerifyEmailView } from "@/features/auth/components/verify-email-view";

export const metadata: Metadata = { title: "Check your inbox" };

export default function VerifyEmailPage() {
  return (
    // the view reads ?email= from the web address, which needs Suspense
    <Suspense>
      <VerifyEmailView />
    </Suspense>
  );
}