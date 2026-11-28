"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { signInSchema, type SignInValues } from "../schema";
import { TextField } from "./text-field";

export function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
  } = useForm<SignInValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: "" },
  });

  function onSubmit(values: SignInValues) {
    // For now we only prove the check works. Signing in for real comes much later.
    void values;
  }

  return (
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

      <Button type="submit" className="min-h-12 w-full text-base font-semibold">
        Sign in
      </Button>

      {/* TEMPORARY: proves the check passed. We delete this when sign-in works for real. */}
      {isSubmitSuccessful && <p className="text-sm text-success">That looks like a valid email.</p>}
    </form>
  );
}