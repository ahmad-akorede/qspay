"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AlertCircle, CheckCircle2, Info, Send } from "lucide-react";
import { SERVICE_OPTIONS } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Full name must be under 100 characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(20, "Phone number appears too long.")
    .regex(/^[0-9+\-\s()]+$/, "Phone number may only contain digits, spaces, +, -, or parentheses."),
  service: z.enum(SERVICE_OPTIONS, {
    message: "Please select the financial service you are enquiring about.",
  }),
  message: z
    .string()
    .trim()
    .min(12, "Please include a brief message (at least 12 characters).")
    .max(1500, "Message must be under 1,500 characters."),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export function ContactForm() {
  const searchParams = useSearchParams();
  const queryService = searchParams.get("service");
  const matchedService = SERVICE_OPTIONS.find(
    (option) => option.toLowerCase() === queryService?.toLowerCase()
  );

  const [submitState, setSubmitState] = React.useState<
    "idle" | "validated-preview" | "error"
  >("idle");
  const [submittedPayload, setSubmittedPayload] =
    React.useState<ContactFormValues | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      service: matchedService ?? "Savings Account",
      message: "",
    },
  });

  /**
   * Integration-ready submission handler.
   * Currently runs client-side validation only because no backend/email transport is configured yet.
   * To connect a backend endpoint or form service later, replace the body below with a fetch() call.
   */
  const onSubmit = async (data: ContactFormValues) => {
    try {
      setSubmittedPayload(data);
      setSubmitState("validated-preview");
    } catch {
      setSubmitState("error");
    }
  };

  const handleResetForm = () => {
    reset();
    setSubmittedPayload(null);
    setSubmitState("idle");
  };

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-white p-6 sm:p-8 lg:p-10 shadow-[var(--shadow-card)]">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-[var(--brand-navy)]">
          Send Us an Enquiry
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
          Complete the form below to indicate the service you are interested in.
        </p>
      </div>

      {/* Transparent Frontend-Only Notice */}
      <div className="mb-6 flex items-start gap-3 rounded-xl border border-[var(--brand-blue-border)] bg-[var(--brand-blue-soft)] px-4 py-3 text-xs leading-relaxed text-[var(--brand-navy)]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-blue)]" />
        <p>
          <span className="font-bold">Frontend-Only Form Preview:</span> This
          enquiry form validates your details on the client side and is
          structured for backend or email API integration. No message is
          transmitted electronically until an official mail endpoint is
          connected.
        </p>
      </div>

      {submitState === "validated-preview" && submittedPayload ? (
        <div
          role="status"
          aria-live="polite"
          className="rounded-xl border border-[var(--brand-emerald-border)] bg-[var(--brand-emerald-soft)] p-6"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-emerald)]" />
            <div>
              <h3 className="text-base font-bold text-[var(--brand-navy)]">
                Enquiry Details Validated (Not Yet Sent)
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted-foreground)]">
                Thank you, <span className="font-semibold text-[var(--brand-navy)]">{submittedPayload.fullName}</span>. Your form input passed validation for{" "}
                <span className="font-semibold text-[var(--brand-navy)]">{submittedPayload.service}</span>. Because this website currently runs in frontend-only mode without a connected email server, this submission was not transmitted. Once the official email/CRM endpoint is connected, this form will deliver enquiries directly to QS PayAsYouGo&apos;s team.
              </p>

              <div className="mt-4 rounded-lg border border-[var(--brand-emerald-border)] bg-white p-4 text-xs text-[var(--muted-foreground)] space-y-1.5">
                <p>
                  <span className="font-semibold text-[var(--brand-navy)]">Email:</span>{" "}
                  {submittedPayload.email}
                </p>
                <p>
                  <span className="font-semibold text-[var(--brand-navy)]">Phone:</span>{" "}
                  {submittedPayload.phone}
                </p>
                <p>
                  <span className="font-semibold text-[var(--brand-navy)]">Service:</span>{" "}
                  {submittedPayload.service}
                </p>
              </div>

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleResetForm}
                className="mt-5"
              >
                Prepare Another Enquiry
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
          {submitState === "error" && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
              <p>
                Something went wrong while validating your enquiry. Please check
                your details and try again.
              </p>
            </div>
          )}

          {/* Full Name */}
          <div>
            <label
              htmlFor="fullName"
              className="block text-sm font-semibold text-[var(--brand-navy)]"
            >
              Full Name <span className="text-red-600">*</span>
            </label>
            <input
              id="fullName"
              type="text"
              autoComplete="name"
              placeholder="e.g. Adebayo Ogunleye"
              aria-invalid={!!errors.fullName}
              aria-describedby={errors.fullName ? "fullName-error" : undefined}
              {...register("fullName")}
              className={cn(
                "mt-1.5 block w-full rounded-lg border bg-white px-4 py-3 text-sm text-[var(--brand-navy)] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]/25",
                errors.fullName
                  ? "border-red-500 focus:border-red-500"
                  : "border-[var(--border-strong)] focus:border-[var(--brand-blue)]"
              )}
            />
            {errors.fullName && (
              <p id="fullName-error" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.fullName.message}
              </p>
            )}
          </div>

          {/* Email & Phone */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-[var(--brand-navy)]"
              >
                Email Address <span className="text-red-600">*</span>
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
                {...register("email")}
                className={cn(
                  "mt-1.5 block w-full rounded-lg border bg-white px-4 py-3 text-sm text-[var(--brand-navy)] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]/25",
                  errors.email
                    ? "border-red-500 focus:border-red-500"
                    : "border-[var(--border-strong)] focus:border-[var(--brand-blue)]"
                )}
              />
              {errors.email && (
                <p id="email-error" className="mt-1.5 text-xs font-medium text-red-600">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-semibold text-[var(--brand-navy)]"
              >
                Phone Number <span className="text-red-600">*</span>
              </label>
              <input
                id="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+234 800 000 0000"
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? "phone-error" : undefined}
                {...register("phone")}
                className={cn(
                  "mt-1.5 block w-full rounded-lg border bg-white px-4 py-3 text-sm text-[var(--brand-navy)] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]/25",
                  errors.phone
                    ? "border-red-500 focus:border-red-500"
                    : "border-[var(--border-strong)] focus:border-[var(--brand-blue)]"
                )}
              />
              {errors.phone && (
                <p id="phone-error" className="mt-1.5 text-xs font-medium text-red-600">
                  {errors.phone.message}
                </p>
              )}
            </div>
          </div>

          {/* Service of Interest */}
          <div>
            <label
              htmlFor="service"
              className="block text-sm font-semibold text-[var(--brand-navy)]"
            >
              Service of Interest <span className="text-red-600">*</span>
            </label>
            <select
              id="service"
              aria-invalid={!!errors.service}
              aria-describedby={errors.service ? "service-error" : undefined}
              {...register("service")}
              className={cn(
                "mt-1.5 block w-full rounded-lg border bg-white px-4 py-3 text-sm text-[var(--brand-navy)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]/25",
                errors.service
                  ? "border-red-500 focus:border-red-500"
                  : "border-[var(--border-strong)] focus:border-[var(--brand-blue)]"
              )}
            >
              {SERVICE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.service && (
              <p id="service-error" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.service.message}
              </p>
            )}
          </div>

          {/* Message */}
          <div>
            <label
              htmlFor="message"
              className="block text-sm font-semibold text-[var(--brand-navy)]"
            >
              Message <span className="text-red-600">*</span>
            </label>
            <textarea
              id="message"
              rows={5}
              placeholder="Tell us how we can support your personal or business financial goals..."
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "message-error" : undefined}
              {...register("message")}
              className={cn(
                "mt-1.5 block w-full rounded-lg border bg-white px-4 py-3 text-sm text-[var(--brand-navy)] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]/25",
                errors.message
                  ? "border-red-500 focus:border-red-500"
                  : "border-[var(--border-strong)] focus:border-[var(--brand-blue)]"
              )}
            />
            {errors.message && (
              <p id="message-error" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.message.message}
              </p>
            )}
          </div>

          <Button
            type="submit"
            size="lg"
            variant="primary"
            disabled={isSubmitting}
            className="w-full sm:w-auto"
          >
            <Send className="h-4 w-4" />
            {isSubmitting ? "Validating..." : "Validate & Preview Enquiry"}
          </Button>
        </form>
      )}
    </div>
  );
}
