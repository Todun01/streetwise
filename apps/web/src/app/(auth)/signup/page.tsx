import type { Metadata } from "next";
import { Suspense } from "react";
import { SignupForm } from "@/features/auth/components/signup-form";

export const metadata: Metadata = { title: "Create account" };

export default function SignupPage() {
  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight">Join Streetwise</h1>
      <p className="mt-3 text-base text-muted">Find hidden street food spots, and earn money for the ones you discover.</p>

      <div className="mt-8">
        <Suspense>
          <SignupForm />
        </Suspense>
      </div>
    </>
  );
}