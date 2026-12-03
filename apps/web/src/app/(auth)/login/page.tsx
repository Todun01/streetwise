import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthHeading } from "@/features/auth/components/auth-heading";
import { LoginForm } from "@/features/auth/components/login-form";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <>
      <AuthHeading eyebrow="Sign in" title="Welcome back">
        Pick up where you left off.
      </AuthHeading>

      {/* the form reads the web address (for ?next=), which needs Suspense */}
      <Suspense>
        <LoginForm />
      </Suspense>
    </>
  );
}