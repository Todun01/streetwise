"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpSchema, type SignUpValues } from "../schema";
import { FormAlert } from "./form-alert";
import { CheckIcon } from "./icons";
import { PasswordField } from "./password-field";
import { PasswordStrength } from "./password-strength";
import { SubmitButton } from "./submit-button";
import { FieldError, TextField } from "./text-field";

export function SignupForm() {
  const router = useRouter();
  const next = useSearchParams().get("next");
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { firstName: "", lastName: "", email: "", password: "", acceptTerms: false },
  });

  // watch() re-draws this form on every keystroke in the password box, so the strength meter can follow along
  const password = watch("password");

  async function onSubmit(values: SignUpValues) {
    setFormError(null);
    try {
      // BACKEND LATER: create the account with Supabase here, using `values`. "Email already in use" should end up in the red box above the button.
      router.push(`/verify-email?email=${encodeURIComponent(values.email)}`);
    } catch {
      setFormError("We couldn't create your account. Please try again.");
    }
  }

  const keepNext = next ? `?next=${encodeURIComponent(next)}` : "";

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField label="First name" autoComplete="given-name" placeholder="Ada" error={errors.firstName?.message} {...register("firstName")} />
          <TextField label="Last name" autoComplete="family-name" placeholder="Obi" error={errors.lastName?.message} {...register("lastName")} />
        </div>

        <TextField
          label="Email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com"
          error={errors.email?.message}
          {...register("email")}
        />

        <div className="space-y-3">
          <PasswordField label="Password" autoComplete="new-password" placeholder="Choose a password" error={errors.password?.message} {...register("password")} />
          <PasswordStrength password={password ?? ""} />
        </div>

        <div>
          <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
            <span className="relative mt-0.5 grid size-5 shrink-0 place-items-center">
              <input
                type="checkbox"
                aria-invalid={errors.acceptTerms ? true : undefined}
                className="peer size-5 cursor-pointer appearance-none rounded-md border border-border bg-surface transition checked:border-primary checked:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                {...register("acceptTerms")}
              />
              <CheckIcon className="pointer-events-none absolute size-3.5 text-on-primary opacity-0 peer-checked:opacity-100" />
            </span>
            <span>
              I agree to the{" "}
              <Link href="/terms" target="_blank" className="font-medium text-accent underline-offset-4 hover:underline">
                Terms
              </Link>{" "}
              and{" "}
              <Link href="/privacy" target="_blank" className="font-medium text-accent underline-offset-4 hover:underline">
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          {errors.acceptTerms && <FieldError>{errors.acceptTerms.message}</FieldError>}
        </div>

        <FormAlert message={formError} />
        <SubmitButton loading={isSubmitting}>Create account</SubmitButton>
      </form>

      <p className="mt-8 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link href={`/login${keepNext}`} className="font-semibold text-accent underline-offset-4 hover:underline">
          Sign in
        </Link>
      </p>
    </>
  );
}