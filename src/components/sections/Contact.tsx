"use client";

import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { siteConfig } from "@/data/site";
import { Mail, Calendar, MapPin, GitBranch, ExternalLink, X } from "lucide-react";
import { toast } from "sonner";
import { LinkButton } from "@/components/shared/LinkButton";

const ContactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Invalid email address"),
  company: z.string().optional(),
  budget: z.string().optional(),
  projectType: z.string().optional(),
  message: z.string().min(10, "Please tell me about your project"),
  website: z.string().optional(),
});

type ContactValues = z.infer<typeof ContactSchema>;

type FormStatus = "idle" | "submitting" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(ContactSchema),
    defaultValues: { company: "", budget: "", projectType: "", message: "", website: "" },
  });

  const onSubmit = useCallback(
    async (data: ContactValues) => {
      setStatus("submitting");
      setErrorMessage(null);
      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });

        if (!res.ok) {
          throw new Error(await res.text().then((t) => t || "Request failed"));
        }

        setStatus("success");
        toast.success("Message sent", {
          description: "Thanks! I’ll get back to you within 24 hours.",
        });
        reset({ company: "", budget: "", projectType: "", message: "", website: "" });
      } catch (err) {
        setStatus("error");
        setErrorMessage(err instanceof Error ? err.message : "Something went wrong");
        toast.error("Message failed to send", {
          description: `You can also email me directly at ${siteConfig.email}`,
        });
      }
    },
    [reset]
  );

  return (
    <section id="contact" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-20 lg:grid-cols-12 lg:gap-24">
          {/* Info column */}
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeading
                eyebrow="Contact"
                title={
                  <>
                    Ready to <span className="gradient-animated">start a project</span>?
                  </>
                }
                description="Let’s talk about what you’re building. I respond within one business day."
              />
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-16 space-y-10">
                <ContactInfo
                  icon={<Mail className="size-5" />}
                  title="Email"
                  value={`mailto:${siteConfig.email}`}
                  text={siteConfig.email}
                />
                <ContactInfo
                  icon={<Calendar className="size-5" />}
                  title="Book a call"
                  value={siteConfig.social.calendly}
                  text="30-minute discovery call"
                />
                <ContactInfo
                  icon={<MapPin className="size-5" />}
                  title="Location"
                  value={siteConfig.location}
                  text={siteConfig.location}
                />
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-16 flex flex-wrap gap-4">
                <LinkButton
                  href={siteConfig.social.github}
                  variant="ghost"
                  size="icon"
                  className="rounded-full"
                  target="_blank"
                >
                  <GitBranch className="size-5" />
                </LinkButton>
                <LinkButton
                  href={siteConfig.social.linkedin}
                  variant="ghost"
                  size="icon"
                  className="rounded-full"
                  target="_blank"
                >
                  <ExternalLink className="size-5" />
                </LinkButton>
                <LinkButton
                  href={siteConfig.social.twitter}
                  variant="ghost"
                  size="icon"
                  className="rounded-full"
                  target="_blank"
                >
                  <X className="size-5" />
                </LinkButton>
              </div>
            </Reveal>
          </div>

          {/* Form column */}
          <div className="lg:col-span-7">
            <Reveal delay={0.3}>
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-7 rounded-3xl border border-[var(--border)]/80 bg-card/55 p-6 sm:p-8 lg:p-10"
              >
                <div className="grid gap-8 sm:grid-cols-2">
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
                <div className="grid gap-8 sm:grid-cols-2">
                  <Field
                    label="Company (optional)"
                    id="company"
                    {...register("company")}
                  />
                  <FieldSelect
                    label="Budget range (optional)"
                    id="budget"
                    {...register("budget")}
                    options={["Under $5k", "$5k–$15k", "$15k–$50k", "$50k+"]}
                  />
                </div>
                <FieldSelect
                  label="Project type (optional)"
                  id="projectType"
                  {...register("projectType")}
                  options={["New build", "Redesign", "AI integration", "Performance audit", "Other"]}
                />
                <Field
                  label="Tell me about your project"
                  id="message"
                  as="textarea"
                  rows={5}
                  {...register("message")}
                  error={errors.message?.message}
                />
                {/* Honeypot field */}
                <div className="absolute -top-9999 -left-9999" aria-hidden="true">
                  <label htmlFor="website">Leave this field empty</label>
                  <Input id="website" {...register("website")} />
                </div>
                <div className="flex justify-end">
                  <Button
                    type="submit"
                    disabled={isSubmitting || status === "success"}
                    className="rounded-full py-4 px-8 iron-glow relative overflow-hidden group"
                  >
                    <span className="relative z-10">
                      {status === "success" ? "Sent ✓" : isSubmitting ? "Sending…" : "Send message"}
                    </span>
                    <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </Button>
                </div>
                {status === "success" && (
                  <p className="text-sm text-emerald-600 dark:text-emerald-400 text-center font-medium">
                    Thanks! I’ll be in touch shortly.
                  </p>
                )}
                {status === "error" && errorMessage && (
                  <p className="text-sm text-destructive text-center">{errorMessage}</p>
                )}
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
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
        className="rounded-xl border border-[var(--border)] focus-visible:ring-1 focus-visible:ring-ring transition-all duration-200 hover:border-accent/50"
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
      <Select
        id={id}
        {...props}
      >
        <SelectTrigger className="rounded-xl border border-[var(--border)] focus-visible:ring-1 focus-visible:ring-ring transition-all duration-200 hover:border-accent/50">
          <SelectValue placeholder="Select an option" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="">Select an option</SelectItem>
          {options.map((o) => (
            <SelectItem key={o} value={o}>
              {o}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}

function ContactInfo({
  icon,
  title,
  value,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  text: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl border border-accent/20 bg-accent/10 text-accent">
        {icon}
      </div>
      <div>
        <p className="text-sm font-medium text-foreground">{title}</p>
        <a href={value} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
          {text}
        </a>
      </div>
    </div>
  );
}
