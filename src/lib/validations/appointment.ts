import { addDays, addMonths, isAfter, isBefore, isSaturday, isSunday, startOfDay } from "date-fns";
import { z } from "zod";

import { optionalEmailSchema, phoneSchema } from "@/lib/validations/shared";

export const ANY_DOCTOR = "any";
export const BOOKING_WINDOW_MONTHS = 3;

export const TIME_SLOTS = [
  { value: "morning", label: "Morning · 8:00 AM – 12:00 PM" },
  { value: "afternoon", label: "Afternoon · 12:00 PM – 4:00 PM" },
  { value: "evening", label: "Evening · 4:00 PM – 8:00 PM" },
] as const;

/** Earliest bookable day: tomorrow (local time). */
export function getEarliestDate(now = new Date()) {
  return startOfDay(addDays(now, 1));
}

export function getLatestDate(now = new Date()) {
  return startOfDay(addMonths(now, BOOKING_WINDOW_MONTHS));
}

export const appointmentSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, "Please enter the patient's full name")
      .max(80, "Name must be 80 characters or fewer"),
    phone: phoneSchema,
    email: optionalEmailSchema,
    department: z.string().min(1, "Please choose a department"),
    doctor: z.string().min(1, "Please choose a doctor or “Any available doctor”"),
    date: z
      .date({ error: "Please choose an appointment date" })
      .refine(
        (date) => !isBefore(startOfDay(date), getEarliestDate()),
        "Please choose a future date (from tomorrow onwards)"
      )
      .refine(
        (date) => !isAfter(startOfDay(date), getLatestDate()),
        `Appointments can be requested up to ${BOOKING_WINDOW_MONTHS} months ahead`
      )
      .refine((date) => !isSunday(date), "The clinic is closed on Sundays"),
    time: z
      .string()
      .refine(
        (value) => TIME_SLOTS.some((slot) => slot.value === value),
        "Please choose a preferred time"
      ),
    message: z
      .string()
      .trim()
      .max(500, "Please keep your message under 500 characters"),
  })
  .refine(
    (data) => !(data.date && isSaturday(data.date) && data.time === "evening"),
    {
      path: ["time"],
      message: "Saturday hours end at 4:00 PM. Please choose morning or afternoon",
    }
  );

export type AppointmentFormInput = z.input<typeof appointmentSchema>;
export type AppointmentFormValues = z.output<typeof appointmentSchema>;
