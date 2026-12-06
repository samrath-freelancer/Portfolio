"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowRight, Send } from "lucide-react";
import { toast } from "sonner";
import { siteConfig } from "@/data/site";

const ContactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Invalid email address"),
  company: z.string().optional(),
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

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(ContactSchema),
    defaultValues: { company: "", budget: "", projectType: "", timeline: "", message: "" },
  });

  const onSubmit = async (data: ContactValues) => {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to send");
      setSubmitted(true);
      toast.success("Message sent", { description: "I'll reply within 12 hours." });
    } catch {
      toast.error("Failed to send", { description: `Email me directly at ${siteConfig.email}` });
    }
  };

  const progress = ((step + 1) / STEPS.length) * 100;

  if (submitted) {
    return (
      <div className="rounded-3xl border border-[var(--border)]/60 bg-card/30 backdrop-blur p-8 text-center">
        <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-6">
          <Send className="w-8 h-8 text-emerald-500" />
        </div>
        <h3 className="text-xl font-bold text-foreground mb-3">Message sent!</h3>
        <p className="text-sm text-muted-foreground mb-8">
          Thanks for reaching out. I&apos;ll get back to you within 12 hours.
        </p>
        <Button onClick={() => setSubmitted(false)} className="w-full">
          Send another message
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
              {s.label}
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
                label="Full name"
                id="name"
                {...register("name")}
                error={errors.name?.message}
              />
              <Field
                label="Email"
                id="email"
                type="email"
                {...register("email")}
                error={errors.email?.message}
              />
            </div>
            <div className="flex justify-end">
              <Button
                type="button"
                onClick={() => setStep(1)}
                className="rounded-full px-6 py-3 iron-glow"
              >
                Next <ArrowRight className="ml-2 size-4" />
              </Button>
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <div className="space-y-4">
              <Field
                label="Company (optional)"
                id="company"
                {...register("company")}
              />
              <FieldSelect
                label="Budget range"
                id="budget"
                {...register("budget")}
                options={["Under ₹15k", "₹15k–₹35k", "₹35k–₹60k", "₹60k+"]}
              />
              <FieldSelect
                label="Project type"
                id="projectType"
                {...register("projectType")}
                options={["Business website", "Landing page", "Redesign", "Custom"]}
              />
              <FieldSelect
                label="Timeline"
                id="timeline"
                {...register("timeline")}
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
                Back
              </Button>
              <Button
                type="button"
                onClick={() => setStep(2)}
                className="rounded-full px-6 py-3 iron-glow"
              >
                Next <ArrowRight className="ml-2 size-4" />
              </Button>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <Field
              label="Tell me about your project"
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
                {isSubmitting ? "Sending…" : "Send message"}
              </Button>
            </div>
            <div className="flex justify-center mt-4">
              <Button
                type="button"
                onClick={() => setStep(1)}
                variant="ghost"
                className="rounded-full px-6 py-3"
              >
                Back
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
  error,
  ...props
}: {
  label: string;
  id: string;
  options: string[];
  error?: string;
  [key: string]: unknown;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-sm font-medium text-foreground">{label}</Label>
      <Select id={id} {...props}>
        <SelectTrigger className="rounded-xl border border-[var(--border)] focus-visible:ring-1 focus-visible:ring-ring transition-all hover:border-accent/50">
          <SelectValue placeholder="Select an option" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="">Select an option</SelectItem>
          {options.map((o) => (
            <SelectItem key={o} value={o}>{o}</SelectItem>
          ))}
        </SelectContent>
      </Select>
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
