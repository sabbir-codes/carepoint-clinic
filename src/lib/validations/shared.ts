import { z } from "zod";

const PHONE_PATTERN = /^\+?[\d\s().-]+$/;

/** Loose international phone check: allowed characters and 7–15 digits. */
export const phoneSchema = z
  .string()
  .trim()
  .min(1, { error: "Please enter a phone number", abort: true })
  .regex(PHONE_PATTERN, {
    error: "Use digits, spaces, +, ( ) or - only",
    abort: true,
  })
  .refine((value) => {
    const digits = value.replace(/\D/g, "").length;
    return digits >= 7 && digits <= 15;
  }, "Enter a valid phone number, e.g. (555) 010-2400");

export const optionalPhoneSchema = z.union([z.literal(""), phoneSchema]);

export const optionalEmailSchema = z.union([
  z.literal(""),
  z.email("Enter a valid email address, e.g. name@example.com"),
]);
