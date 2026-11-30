"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import {
  BUDGET_RANGES,
  PROJECT_TYPES,
  contactFormSchema,
  type ContactFormValues,
} from "@/lib/validations";
import type { InquiryResult } from "@/lib/email";
import { cn } from "@/lib/utils";

interface SubmissionSuccess {
  message: string;
  result: InquiryResult;
}

export function ContactForm() {
  const [formRenderedAt, setFormRenderedAt] = useState<number>(0);
  const [serverError, setServerError] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<SubmissionSuccess | null>(
    null
  );

  useEffect(() => {
    if (successData === null) {
      const timer = window.setTimeout(() => {
        setFormRenderedAt(Date.now());
      }, 0);
      return () => window.clearTimeout(timer);
    }
  }, [successData]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      companyName: "",
      email: "",
      phone: "",
      projectType: "",
      eventName: "",
      eventDate: "",
      boothSize: "",
      projectLocation: "",
      estimatedBudget: "",
      projectDescription: "",
      website: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setServerError(null);
    setSuccessData(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          formRenderedAt,
        }),
      });

      const payload = await response.json();

      if (!response.ok || !payload.ok) {
        setServerError(
          payload.error ||
            "Unable to submit your project brief. Please verify your entries and try again."
        );
        return;
      }

      setSuccessData({
        message: payload.message,
        result: payload.result,
      });
      reset();
    } catch {
      setServerError(
        "A network error interrupted your submission. Please try again or reach us directly at exvoriqaiw000@gmail.com."
      );
    }
  };

  const fieldBase =
    "w-full bg-[#FFFFFF] border px-4 py-3.5 text-sm text-[#171716] placeholder:text-[#8A8983]/80 transition-colors focus:outline-none focus:border-[#171716]";

  const labelBase =
    "block font-mono text-[10px] uppercase tracking-[0.22em] text-[#252522] mb-2";

  return (
    <div className="bg-[#FFFFFF] border border-[#DCD7CF] p-6 sm:p-10 lg:p-12">
      <div className="mb-8 border-b border-[#DCD7CF] pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#B5A184]">
            Project Brief Intake
          </span>
          <h2 className="mt-2 font-serif text-2xl sm:text-3xl text-[#171716]">
            Tell us about your exhibition space
          </h2>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A8983]">
          * All fields required
        </span>
      </div>

      {successData ? (
        <div
          role="status"
          aria-live="polite"
          className="border border-[#B5A184] bg-[#F3F0E9] p-6 sm:p-8 space-y-4"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="h-5 w-5 shrink-0 text-[#171716] mt-0.5"
              strokeWidth={1.6}
            />
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#8A8983]">
                Brief Reference: {successData.result.referenceId}
              </p>
              <h3 className="mt-1 font-serif text-2xl text-[#171716]">
                Inquiry Captured
              </h3>
              <p className="mt-2 text-sm leading-[1.7] text-[#252522]/85">
                {successData.message}
              </p>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setSuccessData(null)}
              className="border border-[#171716] bg-[#171716] px-5 py-2.5 font-tech text-xs uppercase tracking-[0.18em] text-[#F3F0E9] hover:bg-[#252522] transition-colors cursor-pointer"
            >
              Submit Another Brief
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
          {/* Honeypot field hidden from human users */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input
              id="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              {...register("website")}
            />
          </div>

          {serverError ? (
            <div
              role="alert"
              className="flex items-start gap-3 border border-red-800/30 bg-red-50/70 p-4 text-sm text-red-900"
            >
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{serverError}</span>
            </div>
          ) : null}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Full Name */}
            <div>
              <label htmlFor="fullName" className={labelBase}>
                Full Name *
              </label>
              <input
                id="fullName"
                type="text"
                autoComplete="name"
                placeholder="e.g. Aarav Mehta"
                aria-invalid={Boolean(errors.fullName)}
                className={cn(
                  fieldBase,
                  errors.fullName ? "border-red-700" : "border-[#DCD7CF]"
                )}
                {...register("fullName")}
              />
              {errors.fullName ? (
                <p className="mt-1.5 text-xs text-red-700">
                  {errors.fullName.message}
                </p>
              ) : null}
            </div>

            {/* Company Name */}
            <div>
              <label htmlFor="companyName" className={labelBase}>
                Company Name *
              </label>
              <input
                id="companyName"
                type="text"
                autoComplete="organization"
                placeholder="Organization or brand name"
                aria-invalid={Boolean(errors.companyName)}
                className={cn(
                  fieldBase,
                  errors.companyName ? "border-red-700" : "border-[#DCD7CF]"
                )}
                {...register("companyName")}
              />
              {errors.companyName ? (
                <p className="mt-1.5 text-xs text-red-700">
                  {errors.companyName.message}
                </p>
              ) : null}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className={labelBase}>
                Email *
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="name@company.com"
                aria-invalid={Boolean(errors.email)}
                className={cn(
                  fieldBase,
                  errors.email ? "border-red-700" : "border-[#DCD7CF]"
                )}
                {...register("email")}
              />
              {errors.email ? (
                <p className="mt-1.5 text-xs text-red-700">
                  {errors.email.message}
                </p>
              ) : null}
            </div>

            {/* Phone Number */}
            <div>
              <label htmlFor="phone" className={labelBase}>
                Phone Number *
              </label>
              <input
                id="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+91 98XXXXXXXX"
                aria-invalid={Boolean(errors.phone)}
                className={cn(
                  fieldBase,
                  errors.phone ? "border-red-700" : "border-[#DCD7CF]"
                )}
                {...register("phone")}
              />
              {errors.phone ? (
                <p className="mt-1.5 text-xs text-red-700">
                  {errors.phone.message}
                </p>
              ) : null}
            </div>

            {/* Project Type */}
            <div>
              <label htmlFor="projectType" className={labelBase}>
                Project Type *
              </label>
              <select
                id="projectType"
                aria-invalid={Boolean(errors.projectType)}
                className={cn(
                  fieldBase,
                  errors.projectType ? "border-red-700" : "border-[#DCD7CF]"
                )}
                {...register("projectType")}
              >
                <option value="">Select scope of work</option>
                {PROJECT_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              {errors.projectType ? (
                <p className="mt-1.5 text-xs text-red-700">
                  {errors.projectType.message}
                </p>
              ) : null}
            </div>

            {/* Exhibition / Event Name */}
            <div>
              <label htmlFor="eventName" className={labelBase}>
                Exhibition / Event Name *
              </label>
              <input
                id="eventName"
                type="text"
                placeholder="e.g. Global Industrial Expo"
                aria-invalid={Boolean(errors.eventName)}
                className={cn(
                  fieldBase,
                  errors.eventName ? "border-red-700" : "border-[#DCD7CF]"
                )}
                {...register("eventName")}
              />
              {errors.eventName ? (
                <p className="mt-1.5 text-xs text-red-700">
                  {errors.eventName.message}
                </p>
              ) : null}
            </div>

            {/* Event Date */}
            <div>
              <label htmlFor="eventDate" className={labelBase}>
                Event Date *
              </label>
              <input
                id="eventDate"
                type="text"
                placeholder="e.g. March 14–17, 2027"
                aria-invalid={Boolean(errors.eventDate)}
                className={cn(
                  fieldBase,
                  errors.eventDate ? "border-red-700" : "border-[#DCD7CF]"
                )}
                {...register("eventDate")}
              />
              {errors.eventDate ? (
                <p className="mt-1.5 text-xs text-red-700">
                  {errors.eventDate.message}
                </p>
              ) : null}
            </div>

            {/* Booth Size */}
            <div>
              <label htmlFor="boothSize" className={labelBase}>
                Booth Size *
              </label>
              <input
                id="boothSize"
                type="text"
                placeholder="e.g. 9m × 6m Island / 54 sqm"
                aria-invalid={Boolean(errors.boothSize)}
                className={cn(
                  fieldBase,
                  errors.boothSize ? "border-red-700" : "border-[#DCD7CF]"
                )}
                {...register("boothSize")}
              />
              {errors.boothSize ? (
                <p className="mt-1.5 text-xs text-red-700">
                  {errors.boothSize.message}
                </p>
              ) : null}
            </div>

            {/* Project Location */}
            <div>
              <label htmlFor="projectLocation" className={labelBase}>
                Project Location *
              </label>
              <input
                id="projectLocation"
                type="text"
                placeholder="City, Venue, or Country"
                aria-invalid={Boolean(errors.projectLocation)}
                className={cn(
                  fieldBase,
                  errors.projectLocation ? "border-red-700" : "border-[#DCD7CF]"
                )}
                {...register("projectLocation")}
              />
              {errors.projectLocation ? (
                <p className="mt-1.5 text-xs text-red-700">
                  {errors.projectLocation.message}
                </p>
              ) : null}
            </div>

            {/* Estimated Budget */}
            <div>
              <label htmlFor="estimatedBudget" className={labelBase}>
                Estimated Budget *
              </label>
              <select
                id="estimatedBudget"
                aria-invalid={Boolean(errors.estimatedBudget)}
                className={cn(
                  fieldBase,
                  errors.estimatedBudget ? "border-red-700" : "border-[#DCD7CF]"
                )}
                {...register("estimatedBudget")}
              >
                <option value="">Select budget range</option>
                {BUDGET_RANGES.map((range) => (
                  <option key={range} value={range}>
                    {range}
                  </option>
                ))}
              </select>
              {errors.estimatedBudget ? (
                <p className="mt-1.5 text-xs text-red-700">
                  {errors.estimatedBudget.message}
                </p>
              ) : null}
            </div>
          </div>

          {/* Project Description */}
          <div>
            <label htmlFor="projectDescription" className={labelBase}>
              Project Description *
            </label>
            <textarea
              id="projectDescription"
              rows={5}
              placeholder="Describe your spatial objectives, open sides, meeting rooms, product display requirements, or design references..."
              aria-invalid={Boolean(errors.projectDescription)}
              className={cn(
                fieldBase,
                "resize-y min-h-[130px]",
                errors.projectDescription
                  ? "border-red-700"
                  : "border-[#DCD7CF]"
              )}
              {...register("projectDescription")}
            />
            {errors.projectDescription ? (
              <p className="mt-1.5 text-xs text-red-700">
                {errors.projectDescription.message}
              </p>
            ) : null}
          </div>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#DCD7CF]">
            <p className="text-xs text-[#8A8983]">
              Protected by automated spam screening. Direct inquiries are
              never shared externally.
            </p>
            <button
              type="submit"
              disabled={isSubmitting}
              className="group inline-flex items-center justify-center gap-3 bg-[#171716] px-8 py-4 font-tech text-xs font-medium uppercase tracking-[0.2em] text-[#F3F0E9] transition-colors hover:bg-[#252522] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Submitting Brief...</span>
                </>
              ) : (
                <>
                  <span>Submit Project Brief</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.5}
                  />
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
