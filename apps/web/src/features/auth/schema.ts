import { z } from "zod";

/**
 * The rules each form checks BEFORE anything is sent anywhere.
 * (When the backend arrives it will check these again on the server too: never trust the browser alone.)
 */

const email = z.string().trim().min(1, "Enter your email address").email("That doesn't look like an email address");

/** The rules for a NEW password. Sign-in only asks for "something", because old passwords may predate new rules. */
const newPassword = z
  .string()
  .min(8, "Use at least 8 characters")
  .regex(/[A-Za-z]/, "Include at least one letter")
  .regex(/\d/, "Include at least one number");

export const signInSchema = z.object({
  email,
  // Sign-in only checks that SOMETHING was typed. The server decides if it is right.
  password: z.string().min(1, "Enter your password"),
});

export const signUpSchema = z.object({
  firstName: z.string().trim().min(1, "Enter your first name").max(50, "That's a bit long"),
  lastName: z.string().trim().min(1, "Enter your last name").max(50, "That's a bit long"),
  email,
  password: newPassword,
  acceptTerms: z.boolean().refine((v) => v, "Please accept the Terms and Privacy Policy to continue"),
});
export const forgotPasswordSchema = z.object({ email });

export const resetPasswordSchema = z
  .object({
    password: newPassword,
    confirmPassword: z.string().min(1, "Type your new password again"),
  })
  .refine((v) => v.password === v.confirmPassword, {
    message: "The two passwords don't match",
    path: ["confirmPassword"],
  });

export type SignInValues = z.infer<typeof signInSchema>;
export type SignUpValues = z.infer<typeof signUpSchema>;
export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;