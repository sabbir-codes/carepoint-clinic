"use client";

import { useState } from "react";
import { SendIcon } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { DemoResult } from "@/components/forms/demo-result";
import { controlA11y, errorId } from "@/components/forms/field-a11y";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  CONTACT_TOPICS,
  contactSchema,
  type ContactFormInput,
  type ContactFormValues,
} from "@/lib/validations/contact";

const defaultValues: ContactFormInput = {
  name: "",
  email: "",
  phone: "",
  topic: "",
  message: "",
};

export function ContactForm() {
  const [sent, setSent] = useState(false);

  const form = useForm<ContactFormInput, unknown, ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues,
    mode: "onTouched",
  });

  function onSubmit() {
    // Demo only: the message is discarded, never sent or stored.
    form.reset(defaultValues);
    setSent(true);
  }

  if (sent) {
    return (
      <DemoResult
        title="Demo message. Not sent"
        description={
          <p>
            Your message passed validation, but this is a demonstration form:
            nothing was sent to CarePoint and nothing you typed was saved.
          </p>
        }
        resetLabel="Write another demo message"
        onReset={() => setSent(false)}
      />
    );
  }

  return (
    <form
      noValidate
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-6 rounded-2xl border bg-card p-5 shadow-sm sm:p-8"
    >
      <div className="space-y-1">
        <h2 className="text-xl sm:text-2xl">Send us a message</h2>
        <p className="text-sm text-muted-foreground">
          Fields marked <span aria-hidden="true">*</span>
          <span className="sr-only">with an asterisk</span> are required.
        </p>
      </div>

      <FieldGroup className="grid gap-5 sm:grid-cols-2">
        <Controller
          name="name"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="contact-name">
                Name <span aria-hidden="true">*</span>
              </FieldLabel>
              <Input
                {...field}
                {...controlA11y("contact-name", fieldState.invalid)}
                autoComplete="name"
                aria-required="true"
                className="h-10"
              />
              <FieldError id={errorId("contact-name")} errors={[fieldState.error]} />
            </Field>
          )}
        />
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="contact-email">
                Email <span aria-hidden="true">*</span>
              </FieldLabel>
              <Input
                {...field}
                {...controlA11y("contact-email", fieldState.invalid)}
                type="email"
                autoComplete="email"
                aria-required="true"
                placeholder="name@example.com"
                className="h-10"
              />
              <FieldError id={errorId("contact-email")} errors={[fieldState.error]} />
            </Field>
          )}
        />
        <Controller
          name="phone"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="contact-phone">
                Phone <span className="font-normal text-muted-foreground">(optional)</span>
              </FieldLabel>
              <Input
                {...field}
                {...controlA11y("contact-phone", fieldState.invalid)}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                className="h-10"
              />
              <FieldError id={errorId("contact-phone")} errors={[fieldState.error]} />
            </Field>
          )}
        />
        <Controller
          name="topic"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="contact-topic">
                Topic <span aria-hidden="true">*</span>
              </FieldLabel>
              <Select
                items={CONTACT_TOPICS}
                value={field.value || null}
                onValueChange={(value) => field.onChange(value ?? "")}
              >
                <SelectTrigger
                  ref={field.ref}
                  onBlur={field.onBlur}
                  {...controlA11y("contact-topic", fieldState.invalid)}
                  aria-required="true"
                  size="lg"
                  className="w-full"
                >
                  <SelectValue placeholder="Choose a topic" />
                </SelectTrigger>
                <SelectContent>
                  {CONTACT_TOPICS.map((topic) => (
                    <SelectItem key={topic.value} value={topic.value}>
                      {topic.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FieldError id={errorId("contact-topic")} errors={[fieldState.error]} />
            </Field>
          )}
        />
        <Controller
          name="message"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid} className="sm:col-span-2">
              <FieldLabel htmlFor="contact-message">
                Message <span aria-hidden="true">*</span>
              </FieldLabel>
              <Textarea
                {...field}
                {...controlA11y("contact-message", fieldState.invalid, "contact-message-hint")}
                aria-required="true"
                rows={5}
                className="min-h-32"
              />
              <FieldDescription id="contact-message-hint">
                Please don&apos;t include personal medical information.
              </FieldDescription>
              <FieldError id={errorId("contact-message")} errors={[fieldState.error]} />
            </Field>
          )}
        />
      </FieldGroup>

      <div className="flex flex-col gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground sm:max-w-xs">
          Demo form. Messages are not sent or stored.
        </p>
        <Button type="submit" size="lg" className="h-11 px-6 shadow-sm">
          <SendIcon aria-hidden="true" />
          Send demo message
        </Button>
      </div>
    </form>
  );
}
