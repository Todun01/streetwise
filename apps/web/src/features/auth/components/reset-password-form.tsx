"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { buttonClasses } from "@/components/ui/button";
import { resetPasswordSchema, type ResetPasswordValues } from "../schema";
import { AuthHeading } from "./auth-heading";
import { PasswordField } from "./password-field";
import { PasswordStrength } from "./password-strength";
import { PinCheckArt } from "./status-art";
import { SubmitButton } from "./submit-button";

export function ResetPasswordForm() {
  const [done, setDone] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });
  const password = watch("password");

  async function onSubmit(values: ResetPasswordValues) {
    // BACKEND LATER: save the new password with Supabase, using values.password.
    void values;
    setDone(true);
  }

  if (done) {
    return (
      <div className="flex flex-col items-center text-center">
        <PinCheckArt />
        <h1 className="mt-2 text-3xl font-bold tracking-tight">Password updated</h1>
        <p className="mt-3 text-base leading-relaxed text-muted">You can now sign in with your new password.</p>
        <Link href="/login" className={buttonClasses("primary", "mt-8 min-h-12 w-full text-base font-semibold")}>
          Continue to sign in
        </Link>
      </div>
    );
  }

  return (
    <>
      <AuthHeading eyebrow="New password" title="Choose a new password">
        Make it one you haven&apos;t used anywhere else.
      </AuthHeading>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <div className="space-y-3">
          <PasswordField label="New password" autoComplete="new-password" placeholder="Choose a password" error={errors.password?.message} {...register("password")} />
          <PasswordStrength password={password ?? ""} />
        </div>

        <PasswordField
          label="Confirm new password"
          autoComplete="new-password"
          placeholder="Type it again"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />

        <SubmitButton loading={isSubmitting}>Update password</SubmitButton>
      </form>
    </>
  );
}