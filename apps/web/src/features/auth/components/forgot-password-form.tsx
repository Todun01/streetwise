"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { forgotPasswordSchema, type ForgotPasswordValues } from "../schema";
import { AuthHeading } from "./auth-heading";
import { ArrowLeftIcon } from "./icons";
import { ResendButton } from "./resend-button";
import { EnvelopeArt } from "./status-art";
import { SubmitButton } from "./submit-button";
import { TextField } from "./text-field";

export function ForgotPasswordForm() {
  // null = show the form; an email = the link was "sent" to it, so show the confirmation instead
  const [sentTo, setSentTo] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  async function onSubmit(values: ForgotPasswordValues) {
    // BACKEND LATER: ask Supabase to email a reset link to values.email.
    setSentTo(values.email);
  }

  if (sentTo) {
    return (
      <div className="flex flex-col items-center text-center">
        <EnvelopeArt />
        <h1 className="mt-6 text-3xl font-bold tracking-tight">Check your email</h1>
        {/* Deliberately worded "If there's an account": we never confirm whether an email is registered, which would let strangers find out who uses Streetwise. */}
        <p className="mt-3 text-base leading-relaxed text-muted">
          If there&apos;s an account for <strong className="font-semibold text-foreground">{sentTo}</strong>, we&apos;ve sent a link to choose a new password.
        </p>
        <div className="mt-8 w-full">
          <ResendButton startImmediately />
        </div>
        <button type="button" onClick={() => setSentTo(null)} className="mt-3 text-sm font-medium text-accent underline-offset-4 hover:underline">
          Use a different email
        </button>
        <Link href="/login" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-foreground">
          <ArrowLeftIcon /> Back to sign in
        </Link>
      </div>
    );
  }

  return (
    <>
      <AuthHeading eyebrow="Reset password" title="Forgot your password?">
        Enter the email you signed up with and we&apos;ll send you a link to choose a new one.
      </AuthHeading>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <TextField
          label="Email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com"
          error={errors.email?.message}
          {...register("email")}
        />
        <SubmitButton loading={isSubmitting}>Send reset link</SubmitButton>
      </form>

      <p className="mt-8 text-center text-sm">
        <Link href="/login" className="inline-flex items-center gap-2 font-medium text-muted transition hover:text-foreground">
          <ArrowLeftIcon /> Back to sign in
        </Link>
      </p>
    </>
  );
}