import { z } from "zod";

/**
 * The rules each form checks BEFORE anything is sent anywhere.
 * (When the backend arrives it will check these again on the server too: never trust the browser alone.)
 */

const email = z.string().trim().min(1, "Enter your email address").email("That doesn't look like an email address");

export const signInSchema = z.object({
  email,
});

export type SignInValues = z.infer<typeof signInSchema>;