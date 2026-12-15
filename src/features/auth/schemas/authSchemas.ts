import { z } from "zod";
import { defaultPasswordRequirements } from "@/shared/ui";
import { OTP_LENGTH } from "@/features/auth/constants/auth.constants";

export const signInSchema = z.object({
  usernameOrEmail: z
    .string()
    .min(1, "Username or email is required")
    .refine((val) => !val.startsWith(" "), "Username or email cannot start with a space"),
  password: z
    .string()
    .min(1, "Password is required")
    .refine((val) => !val.startsWith(" "), "Password cannot start with a space"),
  rememberMe: z.boolean().optional(),
});

export type SignInFormData = z.infer<typeof signInSchema>;

export const signUpSchema = z
  .object({
    firstName: z
      .string()
      .min(1, "First name is required")
      .refine((val) => !val.startsWith(" "), "First name cannot start with a space")
      .refine((val) => val.length >= 2, "First name must be at least 2 characters"),
    lastName: z
      .string()
      .min(1, "Last name is required")
      .refine((val) => !val.startsWith(" "), "Last name cannot start with a space")
      .refine((val) => val.length >= 2, "Last name must be at least 2 characters"),
    username: z
      .string()
      .min(1, "Username is required")
      .refine((val) => !val.startsWith(" "), "Username cannot start with a space")
      .refine((val) => val.length >= 3, "Username must be at least 3 characters")
      .refine(
        (val) => /^[a-zA-Z0-9_]+$/.test(val),
        "Username can only contain letters, numbers, and underscores",
      ),
    email: z
      .string()
      .min(1, "Email is required")
      .refine((val) => !val.startsWith(" "), "Email cannot start with a space")
      .refine(
        (val) => z.string().email().safeParse(val).success,
        "Please enter a valid email address",
      ),
    password: z
      .string()
      .min(1, "Please enter your password")
      .refine((val) => defaultPasswordRequirements.every((req) => req.test(val)), {
        message: "Please satisfy all password requirements",
      }),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type SignUpFormData = z.infer<typeof signUpSchema>;

export const verifyAccountSchema = z.object({
  email: z
    .string()
    .regex(/^[^\s]/, "Email cannot start with a space")
    .email("Please enter a valid email address"),
  otp: z
    .string()
    .length(OTP_LENGTH, `OTP must be exactly ${OTP_LENGTH} digits`)
    .regex(/^\d+$/, "OTP must contain only numbers"),
});

export type VerifyAccountFormData = z.infer<typeof verifyAccountSchema>;

export const emailStepSchema = z.object({
  email: z
    .string()
    .regex(/^[^\s]/, "Email cannot start with a space")
    .email("Please enter a valid email address"),
});

export type EmailStepFormData = z.infer<typeof emailStepSchema>;

export const resetStepSchema = z
  .object({
    otp: z
      .string()
      .length(OTP_LENGTH, `OTP must be exactly ${OTP_LENGTH} digits`)
      .regex(/^\d+$/, "OTP must contain only numbers"),
    newPassword: z
      .string()
      .min(1, "Please enter a new password")
      .refine((val) => defaultPasswordRequirements.every((req) => req.test(val)), {
        message: "Please satisfy all password requirements",
      }),
    confirmPassword: z.string().min(1, "Please confirm your new password"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type ResetStepFormData = z.infer<typeof resetStepSchema>;
