import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "@/features/auth/components/login-form";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight">Welcome back</h1>
      <p className="mt-3 text-base text-muted">Pick up where you left off.</p>

      <div className="mt-8">
        {/* the form reads the web address (for ?next=), which needs Suspense */}
        <Suspense>
          <LoginForm />
        </Suspense>
      </div>
    </>
  );
}