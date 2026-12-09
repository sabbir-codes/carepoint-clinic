import { z } from "zod";

import { optionalPhoneSchema } from "@/lib/validations/shared";

export const CONTACT_TOPICS = [
  { value: "general", label: "General enquiry" },
  { value: "appointments", label: "Appointments" },
  { value: "billing", label: "Billing & insurance" },
  { value: "feedback", label: "Feedback" },
] as const;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name")
    .max(80, "Name must be 80 characters or fewer"),
  email: z.email("Enter a valid email address, e.g. name@example.com"),
  phone: optionalPhoneSchema,
  topic: z
    .string()
    .refine(
      (value) => CONTACT_TOPICS.some((topic) => topic.value === value),
      "Please choose a topic"
    ),
  message: z
    .string()
    .trim()
    .min(10, "Please write at least 10 characters")
    .max(1000, "Please keep your message under 1000 characters"),
});

export type ContactFormInput = z.input<typeof contactSchema>;
export type ContactFormValues = z.output<typeof contactSchema>;
