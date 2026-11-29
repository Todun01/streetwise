import { z } from "zod";

/**
 * The rules each form checks BEFORE anything is sent anywhere.
 * (When the backend arrives it will check these again on the server too: never trust the browser alone.)
 */

const email = z.string().trim().min(1, "Enter your email address").email("That doesn't look like an email address");

export const signInSchema = z.object({
  email,
  // Sign-in only checks that SOMETHING was typed. The server decides if it is right,
  // and old passwords may have been made under different rules.
  password: z.string().min(1, "Enter your password"),
});

export type SignInValues = z.infer<typeof signInSchema>;