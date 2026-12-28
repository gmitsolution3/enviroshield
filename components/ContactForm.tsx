"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Loader2 } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { usePost } from "@/hooks/swr/usePost";
import { getConversionContext } from "@/lib/analytics/conversion-context";
import { trackConversion } from "@/lib/analytics/events";
import { EASE, viewportOnce } from "./animations/variants";

const projectTypeOptions = [
  { value: "residential", label: "Residential" },
  { value: "commercial", label: "Commercial" },
  { value: "industrial", label: "Industrial" },
  { value: "warehouse", label: "Warehouse" },
  { value: "factory", label: "Factory" },
  { value: "hospital", label: "Hospital" },
  { value: "school", label: "School" },
  { value: "hotel", label: "Hotel" },
  { value: "office", label: "Office" },
  { value: "shopping-mall", label: "Shopping Mall" },
  { value: "sports-facility", label: "Sports Facility" },
  { value: "other", label: "Other" },
] as const;

const projectTimelineOptions = [
  { value: "immediate", label: "Immediate" },
  { value: "within-1-month", label: "Within 1 Month" },
  { value: "1-3-months", label: "1–3 Months" },
  { value: "3-6-months", label: "3–6 Months" },
  { value: "6-plus-months", label: "6+ Months" },
  { value: "not-decided", label: "Not Decided" },
] as const;

const areaUnitOptions = [
  { value: "sqft", label: "SFT (Square Feet)" },
  { value: "rft", label: "RFT (Running Feet)" },
  { value: "nos", label: "Nos / Point" },
  { value: "cft", label: "CFT (Cubic Feet)" },
  { value: "ls", label: "Lump Sum (LS)" },
  { value: "sqm", label: "SQM (Square Meter)" },
  { value: "rmt", label: "RMT (Running Meter)" },
] as const;

const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Full name is required.")
    .max(100, "Full name is too long."),

  phoneNumber: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(30, "Phone number is too long."),

  email: z.string().trim().email("Please enter a valid email address."),

  companyName: z
    .string()
    .trim()
    .max(150, "Company name is too long.")
    .optional()
    .or(z.literal("")),

  jobTitle: z
    .string()
    .trim()
    .max(100, "Job title is too long.")
    .optional()
    .or(z.literal("")),

  projectName: z
    .string()
    .trim()
    .max(150, "Project name is too long.")
    .optional()
    .or(z.literal("")),

  projectType: z.enum([
    "residential",
    "commercial",
    "industrial",
    "warehouse",
    "factory",
    "hospital",
    "school",
    "hotel",
    "office",
    "shopping-mall",
    "sports-facility",
    "other",
  ]),

  city: z
    .string()
    .trim()
    .min(1, "City is required.")
    .max(100, "City name is too long."),

  projectAddress: z
    .string()
    .trim()
    .min(2, "Project address is required.")
    .max(250, "Project address is too long."),

  projectAreaSize: z
    .number({
      message: "Project area is required.",
    })
    .positive("Project area must be greater than 0.")
    .finite("Please enter a valid project area."),

  projectAreaUnit: z.enum([
    "sqft",
    "rft",
    "nos",
    "cft",
    "ls",
    "sqm",
    "rmt",
  ]),

  siteVisitRequired: z.boolean(),

  projectTimeline: z.enum([
    "immediate",
    "within-1-month",
    "1-3-months",
    "3-6-months",
    "6-plus-months",
    "not-decided",
  ]),

  message: z
    .string()
    .trim()
    .min(10, "Please tell us a little about your project.")
    .max(2000, "Message is too long."),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const STEP_1_FIELDS: (keyof ContactFormValues)[] = [
  "fullName",
  "phoneNumber",
  "email",
  "companyName",
  "jobTitle",
];

const inputClassName =
  "h-[48px] w-full rounded-[9px] border-[#e0e5ea] bg-[#fafbfd] px-[14px] text-[13px] font-normal text-ink outline-none transition-[border,box-shadow] duration-200 placeholder:text-[#9ca9b1] focus:border-blue focus:shadow-[0_0_0_3px_rgba(1,110,220,0.1)]";

const selectTriggerClassName =
  "h-[48px] w-full rounded-[9px] border-[#e0e5ea] bg-[#fafbfd] px-[14px] text-[13px] font-normal text-ink outline-none transition-[border,box-shadow] duration-200 focus:border-blue focus:shadow-[0_0_0_3px_rgba(1,110,220,0.1)]";

export function ContactForm() {
  const reduce = useReducedMotion();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    trigger,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      phoneNumber: "",
      email: "",
      companyName: "",
      jobTitle: "",
      projectName: "",
      projectType: "commercial",
      city: "",
      projectAddress: "",
      projectAreaSize: undefined,
      projectAreaUnit: "sqft",
      siteVisitRequired: false,
      projectTimeline: "not-decided",
      message: "",
    },
  });

  const { mutate: postContact, isLoading } = usePost("/contact");

  const [step, setStep] = useState<1 | 2>(1);
  const [sent, setSent] = useState(false);

  const projectType = watch("projectType");
  const projectAreaUnit = watch("projectAreaUnit");
  const projectTimeline = watch("projectTimeline");
  const siteVisitRequired = watch("siteVisitRequired");

  async function handleNextStep() {
    const valid = await trigger(STEP_1_FIELDS);
    if (valid) {
      setStep(2);
    }
  }

  async function onSubmit(values: ContactFormValues) {
    try {
      const conversionContext = getConversionContext("lead");

      const payload = {
        fullName: values.fullName,
        phoneNumber: values.phoneNumber,
        email: values.email,
        companyName: values.companyName || "",
        jobTitle: values.jobTitle || "",
        projectName: values.projectName || "",
        projectType: values.projectType,
        projectLocation: {
          address: values.projectAddress,
          city: values.city,
        },
        projectAreaSize: values.projectAreaSize,
        projectAreaUnit: values.projectAreaUnit,
        siteVisitRequired: values.siteVisitRequired,
        projectTimeline: values.projectTimeline,
        message: values.message,
        conversionContext,
      };

      const response = await postContact(payload);

      if (response?.success) {
        toast.success(
          response.message || "Your message has been sent successfully.",
        );

        trackConversion(
          "contact_form_submitted",
          {
            projectType: values.projectType,
          },
          { eventId: conversionContext.eventId },
        );

        setSent(true);
        setStep(1);
        reset();
      }
    } catch (error: unknown) {
      const err = error as {
        response?: { data?: { message?: string } };
        message?: string;
      };

      toast.error(
        err?.response?.data?.message ||
          err?.message ||
          "Failed to send message. Please try again.",
      );
    }
  }

  if (sent) {
    return (
      <motion.div
        className="rounded-[12px] border border-line bg-mist/60 px-6 py-[38px] text-center"
        initial={reduce ? false : { opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: EASE }}
      >
        <div className="mx-auto mb-4 grid size-[54px] place-items-center rounded-full bg-blue text-white">
          <Check size={24} aria-hidden="true" />
        </div>

        <h3 className="mb-2 text-[22px] font-extrabold tracking-[-0.03em] text-navy">
          Thank you for reaching out.
        </h3>

        <p className="mx-auto mb-[22px] max-w-[330px] text-[14px] leading-[1.6] text-ink">
          Your message is with our team. We will be in touch shortly to talk
          through your space.
        </p>

        <button
          type="button"
          className="inline-flex items-center gap-[7px] text-[13px] font-extrabold text-navy transition-[gap,color] duration-200 hover:gap-[11px] hover:text-blue"
          onClick={() => {
            setSent(false);
            setStep(1);
          }}
          aria-label="Send another message"
        >
          Send another message
          <ArrowUpRight size={16} aria-hidden="true" />
        </button>
      </motion.div>
    );
  }

  return (
    <motion.form
      className="grid gap-[17px]"
      onSubmit={handleSubmit(onSubmit)}
      initial={reduce ? false : { opacity: 0, scale: 0.97 }}
      whileInView={{
        opacity: 1,
        scale: 1,
      }}
      viewport={viewportOnce}
      transition={{
        duration: 0.5,
        ease: EASE,
      }}
      aria-label="Contact Enviroshield"
      aria-busy={isLoading}
      noValidate
    >
      {/* 2-Step Progress Indicator */}
      <div className="mb-1">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setStep(1)}
            className="flex items-center gap-2.5 text-left transition-opacity hover:opacity-90"
          >
            <span
              className={`grid size-7 shrink-0 place-items-center rounded-full text-[11px] font-extrabold transition-colors ${
                step === 1
                  ? "bg-blue text-white shadow-sm"
                  : "bg-blue/15 text-blue"
              }`}
            >
              {step > 1 ? <Check size={14} aria-hidden="true" /> : "1"}
            </span>
            <div>
              <span className="block text-[11px] font-extrabold uppercase tracking-[0.08em] text-navy">
                Personal Info
              </span>
              <span className="hidden text-[11px] text-ink/55 sm:block">
                Your contact details
              </span>
            </div>
          </button>

          <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-[#e6ebf0]">
            <div
              className={`h-full bg-blue transition-all duration-300 ${
                step === 2 ? "w-full" : "w-1/2"
              }`}
            />
          </div>

          <button
            type="button"
            onClick={handleNextStep}
            className="flex items-center gap-2.5 text-left transition-opacity hover:opacity-90"
          >
            <span
              className={`grid size-7 shrink-0 place-items-center rounded-full text-[11px] font-extrabold transition-colors ${
                step === 2
                  ? "bg-blue text-white shadow-sm"
                  : "bg-[#eef2f6] text-ink/50"
              }`}
            >
              2
            </span>
            <div>
              <span
                className={`block text-[11px] font-extrabold uppercase tracking-[0.08em] ${
                  step === 2 ? "text-navy" : "text-ink/50"
                }`}
              >
                Project Info
              </span>
              <span className="hidden text-[11px] text-ink/55 sm:block">
                Scope &amp; location
              </span>
            </div>
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === 1 ? (
          <motion.div
            key="contact-step-1"
            initial={reduce ? false : { opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? undefined : { opacity: 0, x: -16 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="grid gap-[17px]"
          >
            {/* Step 1: Person Information */}
            <div className="grid grid-cols-2 gap-[15px] max-[600px]:grid-cols-1">
              <div className="grid gap-2">
                <Label
                  htmlFor="contact-full-name"
                  className="text-[12px] font-bold text-navy"
                >
                  Full name *
                </Label>

                <Input
                  id="contact-full-name"
                  autoComplete="name"
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={
                    errors.fullName ? "contact-full-name-error" : undefined
                  }
                  {...register("fullName")}
                  className={inputClassName}
                />

                {errors.fullName && (
                  <p
                    id="contact-full-name-error"
                    role="alert"
                    className="text-[12px] text-destructive"
                  >
                    {errors.fullName.message}
                  </p>
                )}
              </div>

              <div className="grid gap-2">
                <Label
                  htmlFor="contact-phone"
                  className="text-[12px] font-bold text-navy"
                >
                  Phone number *
                </Label>

                <Input
                  id="contact-phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+880 1700 000000"
                  aria-invalid={Boolean(errors.phoneNumber)}
                  aria-describedby={
                    errors.phoneNumber ? "contact-phone-error" : undefined
                  }
                  {...register("phoneNumber")}
                  className={inputClassName}
                />

                {errors.phoneNumber && (
                  <p
                    id="contact-phone-error"
                    role="alert"
                    className="text-[12px] text-destructive"
                  >
                    {errors.phoneNumber.message}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-[15px] max-[600px]:grid-cols-1">
              <div className="grid gap-2">
                <Label
                  htmlFor="contact-email"
                  className="text-[12px] font-bold text-navy"
                >
                  Email address *
                </Label>

                <Input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@email.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? "contact-email-error" : undefined
                  }
                  {...register("email")}
                  className={inputClassName}
                />

                {errors.email && (
                  <p
                    id="contact-email-error"
                    role="alert"
                    className="text-[12px] text-destructive"
                  >
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div className="grid gap-2">
                <Label
                  htmlFor="contact-company"
                  className="text-[12px] font-bold text-navy"
                >
                  Company name
                </Label>

                <Input
                  id="contact-company"
                  autoComplete="organization"
                  placeholder="Your company"
                  aria-invalid={Boolean(errors.companyName)}
                  aria-describedby={
                    errors.companyName ? "contact-company-error" : undefined
                  }
                  {...register("companyName")}
                  className={inputClassName}
                />

                {errors.companyName && (
                  <p
                    id="contact-company-error"
                    role="alert"
                    className="text-[12px] text-destructive"
                  >
                    {errors.companyName.message}
                  </p>
                )}
              </div>
            </div>

            <div className="grid gap-2">
              <Label
                htmlFor="contact-job-title"
                className="text-[12px] font-bold text-navy"
              >
                Job title
              </Label>

              <Input
                id="contact-job-title"
                autoComplete="organization-title"
                placeholder="Your job title"
                aria-invalid={Boolean(errors.jobTitle)}
                aria-describedby={
                  errors.jobTitle ? "contact-job-title-error" : undefined
                }
                {...register("jobTitle")}
                className={inputClassName}
              />

              {errors.jobTitle && (
                <p
                  id="contact-job-title-error"
                  role="alert"
                  className="text-[12px] text-destructive"
                >
                  {errors.jobTitle.message}
                </p>
              )}
            </div>

            <motion.button
              type="button"
              onClick={handleNextStep}
              whileHover={reduce ? undefined : { y: -2 }}
              whileTap={reduce ? undefined : { scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="mt-1 flex min-h-[48px] items-center justify-center gap-2 rounded-4xl bg-paint-sky text-[13px] font-extrabold text-white transition-colors duration-200 hover:bg-[#1d76a6]"
            >
              Next: Project Information
              <ArrowRight size={17} aria-hidden="true" />
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="contact-step-2"
            initial={reduce ? false : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? undefined : { opacity: 0, x: 16 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="grid gap-[17px]"
          >
            {/* Step 2: Project Information */}
            <div className="grid grid-cols-2 gap-[15px] max-[600px]:grid-cols-1">
              <div className="grid gap-2">
                <Label
                  htmlFor="contact-project-name"
                  className="text-[12px] font-bold text-navy"
                >
                  Project name
                </Label>

                <Input
                  id="contact-project-name"
                  placeholder="Your project name"
                  aria-invalid={Boolean(errors.projectName)}
                  aria-describedby={
                    errors.projectName ? "contact-project-name-error" : undefined
                  }
                  {...register("projectName")}
                  className={inputClassName}
                />

                {errors.projectName && (
                  <p
                    id="contact-project-name-error"
                    role="alert"
                    className="text-[12px] text-destructive"
                  >
                    {errors.projectName.message}
                  </p>
                )}
              </div>

              <div className="grid gap-2">
                <Label
                  htmlFor="contact-project-type"
                  className="text-[12px] font-bold text-navy"
                >
                  Project type *
                </Label>

                <Select
                  value={projectType}
                  onValueChange={(value) =>
                    setValue(
                      "projectType",
                      value as ContactFormValues["projectType"],
                      {
                        shouldDirty: true,
                        shouldValidate: true,
                      },
                    )
                  }
                >
                  <SelectTrigger
                    id="contact-project-type"
                    aria-invalid={Boolean(errors.projectType)}
                    className={selectTriggerClassName}
                  >
                    <SelectValue placeholder="Select project type" />
                  </SelectTrigger>

                  <SelectContent>
                    {projectTypeOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {errors.projectType && (
                  <p role="alert" className="text-[12px] text-destructive">
                    {errors.projectType.message}
                  </p>
                )}
              </div>
            </div>

            {/* Location */}
            <div className="grid grid-cols-2 gap-[15px] max-[600px]:grid-cols-1">
              <div className="grid gap-2">
                <Label
                  htmlFor="contact-city"
                  className="text-[12px] font-bold text-navy"
                >
                  City *
                </Label>

                <Input
                  id="contact-city"
                  autoComplete="address-level2"
                  placeholder="Dhaka"
                  aria-invalid={Boolean(errors.city)}
                  aria-describedby={
                    errors.city ? "contact-city-error" : undefined
                  }
                  {...register("city")}
                  className={inputClassName}
                />

                {errors.city && (
                  <p
                    id="contact-city-error"
                    role="alert"
                    className="text-[12px] text-destructive"
                  >
                    {errors.city.message}
                  </p>
                )}
              </div>

              <div className="grid gap-2">
                <Label
                  htmlFor="contact-project-address"
                  className="text-[12px] font-bold text-navy"
                >
                  Project address *
                </Label>

                <Input
                  id="contact-project-address"
                  autoComplete="street-address"
                  placeholder="House, road, area..."
                  aria-invalid={Boolean(errors.projectAddress)}
                  aria-describedby={
                    errors.projectAddress
                      ? "contact-project-address-error"
                      : undefined
                  }
                  {...register("projectAddress")}
                  className={inputClassName}
                />

                {errors.projectAddress && (
                  <p
                    id="contact-project-address-error"
                    role="alert"
                    className="text-[12px] text-destructive"
                  >
                    {errors.projectAddress.message}
                  </p>
                )}
              </div>
            </div>

            {/* Project area */}
            <div className="grid grid-cols-2 gap-[15px] max-[600px]:grid-cols-1">
              <div className="grid gap-2">
                <Label
                  htmlFor="contact-area"
                  className="text-[12px] font-bold text-navy"
                >
                  Project area size *
                </Label>

                <Input
                  id="contact-area"
                  type="number"
                  min="0"
                  step="any"
                  placeholder="5000"
                  aria-invalid={Boolean(errors.projectAreaSize)}
                  aria-describedby={
                    errors.projectAreaSize ? "contact-area-error" : undefined
                  }
                  {...register("projectAreaSize", {
                    valueAsNumber: true,
                  })}
                  className={inputClassName}
                />

                {errors.projectAreaSize && (
                  <p
                    id="contact-area-error"
                    role="alert"
                    className="text-[12px] text-destructive"
                  >
                    {errors.projectAreaSize.message}
                  </p>
                )}
              </div>

              <div className="grid gap-2">
                <Label
                  htmlFor="contact-area-unit"
                  className="text-[12px] font-bold text-navy"
                >
                  Area unit *
                </Label>

                <Select
                  value={projectAreaUnit}
                  onValueChange={(value) =>
                    setValue(
                      "projectAreaUnit",
                      value as ContactFormValues["projectAreaUnit"],
                      {
                        shouldDirty: true,
                        shouldValidate: true,
                      },
                    )
                  }
                >
                  <SelectTrigger
                    id="contact-area-unit"
                    aria-invalid={Boolean(errors.projectAreaUnit)}
                    className={selectTriggerClassName}
                  >
                    <SelectValue />
                  </SelectTrigger>

                  <SelectContent>
                    {areaUnitOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {errors.projectAreaUnit && (
                  <p role="alert" className="text-[12px] text-destructive">
                    {errors.projectAreaUnit.message}
                  </p>
                )}
              </div>
            </div>

            {/* Timeline */}
            <div className="grid gap-2">
              <Label
                htmlFor="contact-timeline"
                className="text-[12px] font-bold text-navy"
              >
                Project timeline *
              </Label>

              <Select
                value={projectTimeline}
                onValueChange={(value) =>
                  setValue(
                    "projectTimeline",
                    value as ContactFormValues["projectTimeline"],
                    {
                      shouldDirty: true,
                      shouldValidate: true,
                    },
                  )
                }
              >
                <SelectTrigger
                  id="contact-timeline"
                  aria-invalid={Boolean(errors.projectTimeline)}
                  className={selectTriggerClassName}
                >
                  <SelectValue placeholder="Select project timeline" />
                </SelectTrigger>

                <SelectContent>
                  {projectTimelineOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {errors.projectTimeline && (
                <p role="alert" className="text-[12px] text-destructive">
                  {errors.projectTimeline.message}
                </p>
              )}
            </div>

            {/* Site visit */}
            <div className="flex items-center gap-3 rounded-[9px] border border-[#e0e5ea] bg-[#fafbfd] px-[14px] py-3">
              <Checkbox
                id="contact-site-visit"
                checked={siteVisitRequired}
                onCheckedChange={(checked) =>
                  setValue("siteVisitRequired", checked === true, {
                    shouldDirty: true,
                    shouldValidate: true,
                  })
                }
              />

              <Label
                htmlFor="contact-site-visit"
                className="cursor-pointer text-[12px] font-bold text-navy"
              >
                I would like to request a site visit
              </Label>
            </div>

            {/* Message */}
            <div className="grid gap-2">
              <Label
                htmlFor="contact-message"
                className="text-[12px] font-bold text-navy"
              >
                Tell us about your project *
              </Label>

              <Textarea
                id="contact-message"
                rows={4}
                placeholder="A little about your project..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message ? "contact-message-error" : undefined
                }
                {...register("message")}
                className="min-h-[110px] resize-y rounded-[9px] border-[#e0e5ea] bg-[#fafbfd] px-[14px] py-[13px] text-[13px] font-normal text-ink outline-none transition-[border,box-shadow] duration-200 placeholder:text-[#9ca9b1] focus:border-blue focus:shadow-[0_0_0_3px_rgba(1,110,220,0.1)]"
              />

              {errors.message && (
                <p
                  id="contact-message-error"
                  role="alert"
                  className="text-[12px] text-destructive"
                >
                  {errors.message.message}
                </p>
              )}
            </div>

            <div className="flex items-center gap-3 max-[420px]:flex-col">
              <button
                type="button"
                onClick={() => setStep(1)}
                disabled={isLoading}
                className="flex min-h-[48px] shrink-0 items-center justify-center gap-1.5 rounded-4xl border border-[#dfe5e9] bg-white px-5 text-[13px] font-bold text-navy transition-colors duration-200 hover:bg-mist disabled:cursor-not-allowed disabled:opacity-60 max-[420px]:w-full"
              >
                <ArrowLeft size={16} aria-hidden="true" />
                Back
              </button>

              <motion.button
                className="flex min-h-[48px] flex-1 items-center justify-center gap-2 !rounded-4xl !bg-paint-orange text-[13px] font-extrabold text-white transition-colors duration-200 hover:!bg-[#d9770f] disabled:cursor-not-allowed disabled:opacity-70 max-[420px]:w-full"
                type="submit"
                disabled={isLoading}
                whileHover={reduce ? undefined : { y: -2 }}
                whileTap={reduce ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.2 }}
                aria-label={isLoading ? "Sending message" : "Send message"}
              >
                {isLoading ? (
                  <>
                    <Loader2
                      size={17}
                      className="animate-spin"
                      aria-hidden="true"
                    />
                    Sending…
                  </>
                ) : (
                  <>
                    Send message
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </>
                )}
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.form>
  );
}
