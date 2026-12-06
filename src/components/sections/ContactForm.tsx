"use client";

import { useEffect, useState } from "react";
import { useForm, Controller, type Control, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowRight, LoaderCircle, Send } from "lucide-react";
import { toast } from "sonner";
import { siteConfig } from "@/data/site";
import { useLanguage } from "@/components/layout/LanguageProvider";

const ContactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  company: z.string().optional(),
  role: z.string().optional(),
  clientWebsite: z.string().optional(),
  budget: z.string().optional(),
  projectType: z.string().optional(),
  timeline: z.string().optional(),
  message: z.string().min(10, "Please tell me about your project"),
});

type ContactValues = z.infer<typeof ContactSchema>;

const STEPS = [
  { id: "details", label: "Your details" },
  { id: "project", label: "Your project" },
  { id: "confirm", label: "Confirm & send" },
];

export function ContactForm() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [emailDraftHref, setEmailDraftHref] = useState<string | null>(null);
  const { t } = useLanguage();

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(ContactSchema),
    defaultValues: {
      phone: "",
      company: "",
      role: "",
      clientWebsite: "",
      budget: "",
      projectType: "",
      timeline: "",
      message: "",
    },
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("source") !== "estimator" && params.get("source") !== "package") {
      return;
    }

    const budget = params.get("budget");
    const projectType = params.get("projectType");
    const timeline = params.get("timeline");
    const message = params.get("message");

    if (budget) setValue("budget", budget);
    if (projectType) setValue("projectType", projectType);
    if (timeline) setValue("timeline", timeline);
    if (message) setValue("message", message);
  }, [setValue]);

  const onSubmit = async (data: ContactValues) => {
    setEmailDraftHref(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to send");
      setSubmitted(true);
      toast.success(t("Message sent"), { description: t("I'll reply within 12 hours.") });
    } catch {
      const subject = encodeURIComponent(`Website enquiry from ${data.name}`);
      const body = encodeURIComponent(
        [
          `Name: ${data.name}`,
          `Email: ${data.email}`,
          data.phone && `Phone: ${data.phone}`,
          data.company && `Business: ${data.company}`,
          data.role && `Role: ${data.role}`,
          data.clientWebsite && `Website: ${data.clientWebsite}`,
          data.budget && `Budget: ${data.budget}`,
          data.projectType && `Project type: ${data.projectType}`,
          data.timeline && `Timeline: ${data.timeline}`,
          "",
          data.message,
        ]
          .filter(Boolean)
          .join("\n")
      );
      setEmailDraftHref(`mailto:${siteConfig.email}?subject=${subject}&body=${body}`);
      toast.error(t("Failed to send"), { description: t("Email delivery is unavailable. Use the email draft below.") });
    }
  };

  const progress = ((step + 1) / STEPS.length) * 100;

  if (submitted) {
    return (
      <div className="rounded-3xl border border-[var(--border)]/60 bg-card/30 backdrop-blur p-8 text-center">
        <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-6">
          <Send className="w-8 h-8 text-emerald-500" />
        </div>
        <h3 className="text-xl font-bold text-foreground mb-3">{t("Message sent!")}</h3>
        <p className="text-sm text-muted-foreground mb-8">
          {t("Thanks for reaching out. I'll get back to you within 12 hours.")}
        </p>
        <Button onClick={() => setSubmitted(false)} className="w-full">
          {t("Send another message")}
        </Button>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-[var(--border)]/60 bg-card/30 backdrop-blur p-8 max-w-lg mx-auto">
      <div className="mb-8">
        <div className="flex justify-between text-xs font-medium text-muted-foreground mb-2">
          {STEPS.map((s, i) => (
            <span key={s.id} className={`transition-colors ${step >= i ? "text-accent font-semibold" : "text-muted-foreground"}`}>
              {t(s.label)}
            </span>
          ))}
        </div>
        <div className="h-1 w-full rounded-full bg-[var(--border)]/30 overflow-hidden">
          <div className="h-full bg-accent transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {step === 0 && (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label={t("Full name")}
                id="name"
                {...register("name")}
                error={errors.name?.message}
              />
              <Field
                label={t("Email")}
                id="email"
                type="email"
                {...register("email")}
                error={errors.email?.message}
              />
              <Field
                label={t("Phone number (optional)")}
                id="phone"
                type="tel"
                autoComplete="tel"
                {...register("phone")}
              />
              <Field
                label={t("Company or business (optional)")}
                id="company"
                autoComplete="organization"
                {...register("company")}
              />
              <Field
                label={t("Your role (optional)")}
                id="role"
                autoComplete="organization-title"
                {...register("role")}
              />
              <Field
                label={t("Business website or social profile (optional)")}
                id="clientWebsite"
                {...register("clientWebsite")}
              />
            </div>
            <div className="flex justify-end">
              <Button
                type="button"
                onClick={() => setStep(1)}
                className="rounded-full px-6 py-3 iron-glow"
              >
                {t("Next")} <ArrowRight className="ml-2 size-4" />
              </Button>
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <div className="space-y-4">
              <FieldSelect
                label={t("Budget range")}
                id="budget"
                name="budget"
                control={control}
                options={["Under ₹15k", "₹15k–₹35k", "₹35k–₹60k", "₹60k+"]}
              />
              <FieldSelect
                label={t("Project type")}
                id="projectType"
                name="projectType"
                control={control}
                options={["Business website", "Landing page", "Redesign", "Custom"]}
              />
              <FieldSelect
                label={t("Timeline")}
                id="timeline"
                name="timeline"
                control={control}
                options={["7 days (standard)", "3 days (rush)", "Flexible"]}
              />
            </div>
            <div className="flex justify-between">
              <Button
                type="button"
                onClick={() => setStep(0)}
                variant="outline"
                className="rounded-full px-6 py-3"
              >
                {t("Back")}
              </Button>
              <Button
                type="button"
                onClick={() => setStep(2)}
                className="rounded-full px-6 py-3 iron-glow"
              >
                {t("Next")} <ArrowRight className="ml-2 size-4" />
              </Button>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <Field
              label={t("Tell me about your project")}
              id="message"
              as="textarea"
              rows={5}
              {...register("message")}
              error={errors.message?.message}
            />
            <div className="pt-4">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-full py-4 iron-glow"
              >
                {isSubmitting ? (
                  <>
                    <LoaderCircle className="mr-2 size-4 animate-spin" />
                    {t("Sending…")}
                  </>
                ) : (
                  t("Send message")
                )}
              </Button>
            </div>
            {emailDraftHref && (
              <p role="alert" className="mt-4 text-center text-sm text-destructive">
                {t("Your message was not sent.")}{" "}
                <a className="font-semibold underline underline-offset-4" href={emailDraftHref}>
                  {t("Open a prefilled email")}
                </a>
              </p>
            )}
            <div className="flex justify-center mt-4">
              <Button
                type="button"
                onClick={() => setStep(1)}
                variant="ghost"
                className="rounded-full px-6 py-3"
              >
                {t("Back")}
              </Button>
            </div>
          </>
        )}
      </form>
    </div>
  );
}

function Field({
  label,
  id,
  type = "text",
  as,
  rows,
  error,
  ...props
}: {
  label: string;
  id: string;
  type?: string;
  as?: "textarea";
  rows?: number;
  error?: string;
  [key: string]: unknown;
}) {
  const Component = as === "textarea" ? Textarea : Input;
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-sm font-medium text-foreground">{label}</Label>
      <Component
        id={id}
        type={type}
        rows={rows}
        suppressHydrationWarning
        className="rounded-xl border border-[var(--border)] focus-visible:ring-1 focus-visible:ring-ring transition-all hover:border-accent/50"
        {...props}
      />
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}

function FieldSelect({
  label,
  id,
  options,
  name,
  control,
}: {
  label: string;
  id: string;
  options: string[];
  name: FieldPath<ContactValues>;
  control: Control<ContactValues>;
}) {
  const { t } = useLanguage();

  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-sm font-medium text-foreground">{t(label)}</Label>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <Select
            id={id}
            name={field.name}
            value={field.value || null}
            onValueChange={(value) => field.onChange(value ?? "")}
          >
            <SelectTrigger
              ref={field.ref}
              onBlur={field.onBlur}
              className="rounded-xl border border-[var(--border)] focus-visible:ring-1 focus-visible:ring-ring transition-all hover:border-accent/50"
            >
              <SelectValue placeholder="Select an option" />
            </SelectTrigger>
            <SelectContent>
              {options.map((option) => (
                <SelectItem key={option} value={option}>{t(option)}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />
    </div>
  );
}
