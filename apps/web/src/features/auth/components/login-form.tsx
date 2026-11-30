"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { safeRedirectPath } from "@/lib/safe-redirect";
import { signInSchema, type SignInValues } from "../schema";
import { FormAlert } from "./form-alert";
import { PasswordField } from "./password-field";
import { SubmitButton } from "./submit-button";
import { TextField } from "./text-field";

export function LoginForm() {
  const router = useRouter();
  const next = useSearchParams().get("next"); // where to go after signing in (set when a page sent you here)
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: "", password: "" },
  });

  async function onSubmit(values: SignInValues) {
    setFormError(null);
    try {
      // BACKEND LATER: sign in with Supabase here, using `values`. A wrong password should end up in the red box above the button.
      void values;
      router.push(safeRedirectPath(next));
    } catch {
      setFormError("We couldn't sign you in. Check your details and try again.");
    }
  }

  // keep the "where to go next" with us when moving between sign in and sign up
  const keepNext = next ? `?next=${encodeURIComponent(next)}` : "";

  return (
    <>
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

        <div>
          <PasswordField
            label="Password"
            autoComplete="current-password"
            placeholder="Your password"
            error={errors.password?.message}
            {...register("password")}
          />
          <div className="mt-2.5 text-right">
            <Link href="/forgot-password" className="text-sm font-medium text-accent underline-offset-4 hover:underline">
              Forgot password?
            </Link>
          </div>
        </div>

        <FormAlert message={formError} />
        <SubmitButton loading={isSubmitting}>Sign in</SubmitButton>
      </form>

      <p className="mt-8 text-center text-sm text-muted">
        New to Streetwise?{" "}
        <Link href={`/signup${keepNext}`} className="font-semibold text-accent underline-offset-4 hover:underline">
          Create an account
        </Link>
      </p>
    </>
  );
}