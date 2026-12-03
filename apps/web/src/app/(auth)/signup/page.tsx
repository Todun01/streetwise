import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthHeading } from "@/features/auth/components/auth-heading";
import { SignupForm } from "@/features/auth/components/signup-form";

export const metadata: Metadata = { title: "Create account" };

export default function SignupPage() {
  return (
    <>
      <AuthHeading eyebrow="Create account" title="Join Streetwise">
        Find hidden street food spots, and earn money for the ones you discover.
      </AuthHeading>

      <Suspense>
        <SignupForm />
      </Suspense>
    </>
  );
}