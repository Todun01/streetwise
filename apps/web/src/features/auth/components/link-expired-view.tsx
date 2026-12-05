"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { buttonClasses } from "@/components/ui/button";
import { forgotPasswordSchema, type ForgotPasswordValues } from "../schema";
import { RoadSignArt } from "./status-art";
import { SubmitButton } from "./submit-button";
import { TextField } from "./text-field";

/**
 * Shown when a link from an email no longer works.
 * /link-expired?type=reset  -> a password-reset link
 * /link-expired             -> an email-confirmation link
 */
export function LinkExpiredView() {
  const router = useRouter();
  const isReset = useSearchParams().get("type") === "reset";

  // reuses the "just an email" rule from the forgot-password form
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordValues>({ resolver: zodResolver(forgotPasswordSchema), defaultValues: { email: "" } });

  async function onSubmit(values: ForgotPasswordValues) {
    // BACKEND LATER: ask Supabase to send a fresh confirmation email to values.email.
    router.push(`/verify-email?email=${encodeURIComponent(values.email)}`);
  }

  return (
    <div className="flex flex-col items-center text-center">
      <RoadSignArt />
      <h1 className="mt-6 text-3xl font-bold tracking-tight">This link has expired</h1>
      <p className="mt-3 text-base leading-relaxed text-muted">
        {isReset
          ? "For your security, password reset links only work for a short time, and only once."
          : "Confirmation links only work for a short time. Enter your email and we'll send you a fresh one."}
      </p>

      {isReset ? (
        <Link href="/forgot-password" className={buttonClasses("primary", "mt-8 min-h-12 w-full text-base font-semibold")}>
          Get a new reset link
        </Link>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 w-full space-y-5 text-left">
          <TextField label="Email" type="email" inputMode="email" autoComplete="email" placeholder="you@example.com" error={errors.email?.message} {...register("email")} />
          <SubmitButton loading={isSubmitting}>Send me a new link</SubmitButton>
        </form>
      )}

      <Link href="/login" className="mt-6 text-sm font-medium text-muted transition hover:text-foreground">
        Back to sign in
      </Link>
    </div>
  );
}