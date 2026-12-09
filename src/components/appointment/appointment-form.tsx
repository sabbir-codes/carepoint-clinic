"use client";

import { useState } from "react";
import Link from "next/link";
import { format } from "date-fns";
import { CalendarIcon, SendIcon } from "lucide-react";
import { Controller, useForm, useWatch, type DefaultValues } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { AppointmentCalendar } from "@/components/appointment/appointment-calendar";
import { DemoResult } from "@/components/forms/demo-result";
import { controlA11y, errorId } from "@/components/forms/field-a11y";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
  ANY_DOCTOR,
  TIME_SLOTS,
  appointmentSchema,
  type AppointmentFormInput,
  type AppointmentFormValues,
} from "@/lib/validations/appointment";

export type DepartmentOption = { value: string; label: string };
export type DoctorOption = { value: string; label: string; department: string };

type AppointmentFormProps = {
  departments: DepartmentOption[];
  doctors: DoctorOption[];
  /** Pre-selected doctor slug, e.g. from `?doctor=` */
  defaultDoctor?: string;
};

type DemoSummary = {
  department: string;
  doctor: string;
  date: string;
  time: string;
};

export function AppointmentForm({
  departments,
  doctors,
  defaultDoctor,
}: AppointmentFormProps) {
  const [summary, setSummary] = useState<DemoSummary | null>(null);
  const [dateOpen, setDateOpen] = useState(false);

  const preselected = doctors.find((d) => d.value === defaultDoctor);
  const defaultValues: DefaultValues<AppointmentFormInput> = {
    fullName: "",
    phone: "",
    email: "",
    department: preselected?.department ?? "",
    doctor: preselected?.value ?? "",
    date: undefined,
    time: "",
    message: "",
  };

  const form = useForm<AppointmentFormInput, unknown, AppointmentFormValues>({
    resolver: zodResolver(appointmentSchema),
    defaultValues,
    mode: "onTouched",
  });

  const selectedDepartment = useWatch({ control: form.control, name: "department" });
  const doctorOptions = [
    { value: ANY_DOCTOR, label: "Any available doctor", department: "" },
    ...doctors.filter(
      (d) => !selectedDepartment || d.department === selectedDepartment
    ),
  ];
  const departmentName = (slug: string) =>
    departments.find((d) => d.value === slug)?.label ?? slug;

  function onSubmit(values: AppointmentFormValues) {
    // Demo only: nothing is sent or stored. Keep a non-identifying summary in memory.
    setSummary({
      department: departmentName(values.department),
      doctor:
        doctors.find((d) => d.value === values.doctor)?.label ??
        "Any available doctor",
      date: format(values.date, "EEEE, d MMMM yyyy"),
      time: TIME_SLOTS.find((t) => t.value === values.time)?.label ?? values.time,
    });
    form.reset({ ...defaultValues, department: "", doctor: "" });
  }

  if (summary) {
    return (
      <DemoResult
        title="Demo request received. No appointment booked"
        description={
          <p>
            This is a demonstration booking flow. Your request was{" "}
            <strong className="font-semibold text-foreground">not</strong> sent
            to anyone, no appointment has been scheduled, and none of the
            details you entered were saved.
          </p>
        }
        resetLabel="Start a new demo request"
        onReset={() => setSummary(null)}
      >
        <dl className="grid gap-4 rounded-xl bg-muted/70 p-5 text-sm sm:grid-cols-2">
          {(
            [
              ["Department", summary.department],
              ["Doctor", summary.doctor],
              ["Requested date", summary.date],
              ["Preferred time", summary.time],
            ] as const
          ).map(([label, value]) => (
            <div key={label} className="space-y-0.5">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="text-sm text-muted-foreground">
          Need care now? Call the clinic or browse our{" "}
          <Link href="/doctors" className="font-medium text-brand-teal-strong underline-offset-4 hover:underline">
            doctors
          </Link>
          .
        </p>
      </DemoResult>
    );
  }

  return (
    <form
      noValidate
      onSubmit={form.handleSubmit(onSubmit)}
      aria-describedby="appointment-form-note"
      className="space-y-8 rounded-2xl border bg-card p-5 shadow-sm sm:p-8"
    >
      <p id="appointment-form-note" className="text-sm text-muted-foreground">
        Fields marked <span aria-hidden="true">*</span>
        <span className="sr-only">with an asterisk</span> are required.
      </p>

      <FieldSet>
        <FieldLegend className="text-base font-semibold">Patient details</FieldLegend>
        <FieldGroup className="grid gap-5 sm:grid-cols-2">
          <Controller
            name="fullName"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="sm:col-span-2">
                <FieldLabel htmlFor="apt-name">
                  Full name <span aria-hidden="true">*</span>
                </FieldLabel>
                <Input
                  {...field}
                  {...controlA11y("apt-name", fieldState.invalid)}
                  autoComplete="name"
                  aria-required="true"
                  className="h-10"
                />
                <FieldError id={errorId("apt-name")} errors={[fieldState.error]} />
              </Field>
            )}
          />
          <Controller
            name="phone"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="apt-phone">
                  Phone number <span aria-hidden="true">*</span>
                </FieldLabel>
                <Input
                  {...field}
                  {...controlA11y("apt-phone", fieldState.invalid)}
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  aria-required="true"
                  placeholder="(555) 010-0000"
                  className="h-10"
                />
                <FieldError id={errorId("apt-phone")} errors={[fieldState.error]} />
              </Field>
            )}
          />
          <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="apt-email">
                  Email <span className="font-normal text-muted-foreground">(optional)</span>
                </FieldLabel>
                <Input
                  {...field}
                  {...controlA11y("apt-email", fieldState.invalid)}
                  type="email"
                  autoComplete="email"
                  placeholder="name@example.com"
                  className="h-10"
                />
                <FieldError id={errorId("apt-email")} errors={[fieldState.error]} />
              </Field>
            )}
          />
        </FieldGroup>
      </FieldSet>

      <FieldSet>
        <FieldLegend className="text-base font-semibold">Appointment</FieldLegend>
        <FieldGroup className="grid gap-5 sm:grid-cols-2">
          <Controller
            name="department"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="apt-department">
                  Department <span aria-hidden="true">*</span>
                </FieldLabel>
                <Select
                  items={departments}
                  value={field.value || null}
                  onValueChange={(value) => {
                    const next = value ?? "";
                    field.onChange(next);
                    const currentDoctor = form.getValues("doctor");
                    const doctor = doctors.find((d) => d.value === currentDoctor);
                    if (doctor && doctor.department !== next) {
                      form.setValue("doctor", ANY_DOCTOR, { shouldValidate: true });
                    }
                  }}
                >
                  <SelectTrigger
                    ref={field.ref}
                    onBlur={field.onBlur}
                    {...controlA11y("apt-department", fieldState.invalid)}
                    aria-required="true"
                    size="lg"
                    className="w-full"
                  >
                    <SelectValue placeholder="Choose a department" />
                  </SelectTrigger>
                  <SelectContent>
                    {departments.map((d) => (
                      <SelectItem key={d.value} value={d.value}>
                        {d.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FieldError id={errorId("apt-department")} errors={[fieldState.error]} />
              </Field>
            )}
          />
          <Controller
            name="doctor"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="apt-doctor">
                  Doctor <span aria-hidden="true">*</span>
                </FieldLabel>
                <Select
                  items={doctorOptions}
                  value={field.value || null}
                  onValueChange={(value) => {
                    const next = value ?? "";
                    field.onChange(next);
                    const doctor = doctors.find((d) => d.value === next);
                    if (doctor) {
                      form.setValue("department", doctor.department, {
                        shouldValidate: true,
                      });
                    }
                  }}
                >
                  <SelectTrigger
                    ref={field.ref}
                    onBlur={field.onBlur}
                    {...controlA11y("apt-doctor", fieldState.invalid, "apt-doctor-hint")}
                    aria-required="true"
                    size="lg"
                    className="w-full"
                  >
                    <SelectValue placeholder="Choose a doctor" />
                  </SelectTrigger>
                  <SelectContent>
                    {doctorOptions.map((d) => (
                      <SelectItem key={d.value} value={d.value}>
                        {d.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FieldDescription id="apt-doctor-hint">
                  {selectedDepartment
                    ? `Showing ${departmentName(selectedDepartment)} doctors.`
                    : "Choose a department to narrow the list."}
                </FieldDescription>
                <FieldError id={errorId("apt-doctor")} errors={[fieldState.error]} />
              </Field>
            )}
          />
          <Controller
            name="date"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="apt-date">
                  Appointment date <span aria-hidden="true">*</span>
                </FieldLabel>
                <Popover
                  open={dateOpen}
                  onOpenChange={(open) => {
                    setDateOpen(open);
                    if (!open) field.onBlur();
                  }}
                >
                  <PopoverTrigger
                    ref={field.ref}
                    {...controlA11y("apt-date", fieldState.invalid, "apt-date-hint")}
                    aria-required="true"
                    className={cn(
                      buttonVariants({ variant: "outline" }),
                      "h-10 w-full justify-start border-input px-3 font-normal",
                      !field.value && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon aria-hidden="true" />
                    {field.value
                      ? format(field.value, "EEE, d MMM yyyy")
                      : "Pick a date"}
                  </PopoverTrigger>
                  <PopoverContent align="start" className="w-auto p-0">
                    <AppointmentCalendar
                      selected={field.value}
                      onSelect={(date) => {
                        field.onChange(date);
                        setDateOpen(false);
                      }}
                    />
                  </PopoverContent>
                </Popover>
                <FieldDescription id="apt-date-hint">
                  From tomorrow, up to 3 months ahead. Closed Sundays.
                </FieldDescription>
                <FieldError id={errorId("apt-date")} errors={[fieldState.error]} />
              </Field>
            )}
          />
          <Controller
            name="time"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="apt-time">
                  Preferred time <span aria-hidden="true">*</span>
                </FieldLabel>
                <Select
                  items={TIME_SLOTS}
                  value={field.value || null}
                  onValueChange={(value) => field.onChange(value ?? "")}
                >
                  <SelectTrigger
                    ref={field.ref}
                    onBlur={field.onBlur}
                    {...controlA11y("apt-time", fieldState.invalid)}
                    aria-required="true"
                    size="lg"
                    className="w-full"
                  >
                    <SelectValue placeholder="Choose a time" />
                  </SelectTrigger>
                  <SelectContent>
                    {TIME_SLOTS.map((slot) => (
                      <SelectItem key={slot.value} value={slot.value}>
                        {slot.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FieldError id={errorId("apt-time")} errors={[fieldState.error]} />
              </Field>
            )}
          />
          <Controller
            name="message"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="sm:col-span-2">
                <FieldLabel htmlFor="apt-message">
                  Message <span className="font-normal text-muted-foreground">(optional)</span>
                </FieldLabel>
                <Textarea
                  {...field}
                  {...controlA11y("apt-message", fieldState.invalid, "apt-message-hint")}
                  rows={4}
                  className="min-h-28"
                />
                <FieldDescription id="apt-message-hint">
                  Briefly describe the reason for your visit. Please don&apos;t
                  include sensitive medical details.
                </FieldDescription>
                <FieldError id={errorId("apt-message")} errors={[fieldState.error]} />
              </Field>
            )}
          />
        </FieldGroup>
      </FieldSet>

      <div className="flex flex-col gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground sm:max-w-sm">
          Demo only. Submitting will not book an appointment or send your
          details anywhere.
        </p>
        <Button
          type="submit"
          size="lg"
          disabled={form.formState.isSubmitting}
          className="h-11 px-6 shadow-sm"
        >
          <SendIcon aria-hidden="true" />
          Submit demo request
        </Button>
      </div>
    </form>
  );
}
