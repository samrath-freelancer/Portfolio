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
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { toast } from "sonner";
import { LinkButton } from "@/components/shared/LinkButton";

const ContactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Invalid email address"),
  company: z.string().optional(),
  budget: z.string().optional(),
  projectType: z.string().optional(),
  timeline: z.string().optional(),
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
    defaultValues: { company: "", budget: "", projectType: "", timeline: "", message: "", website: "" },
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
        if (!res.ok) throw new Error(await res.text().then((t) => t || "Request failed"));
        setStatus("success");
        toast.success("Message sent", { description: "I’ll get back to you within 12 hours." });
        reset({ company: "", budget: "", projectType: "", timeline: "", message: "", website: "" });
      } catch (err) {
        setStatus("error");
        setErrorMessage(err instanceof Error ? err.message : "Something went wrong");
        toast.error("Message failed to send", { description: `Email me directly at ${siteConfig.email}` });
      }
    },
    [reset]
  );

  return (
    <section id="contact" className="scroll-mt-24 py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-[800px] h-[800px] rounded-full bg-primary/10 blur-[200px] -translate-x-1/2 -translate-y-1/3" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] rounded-full bg-accent/10 blur-[160px] translate-y-1/3" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-20 lg:grid-cols-12 lg:gap-24">
          {/* Info column */}
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeading
                eyebrow="Contact"
                title={<>Ready to <span className="gradient-animated">start a project</span>?</>}
                description="Let’s talk about what you’re building. I respond within 12 hours."
              />
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-16 space-y-10">
                <ContactInfo icon={<Mail className="size-5" />} title="Email" value={`mailto:${siteConfig.email}`} text={siteConfig.email} />
                {siteConfig.whatsapp && <ContactInfo icon={<Phone className="size-5" />} title="Phone / WhatsApp" value={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`} text={siteConfig.whatsapp} />}
                <ContactInfo icon={<MapPin className="size-5" />} title="Location" value={siteConfig.location} text={siteConfig.location} />
                <ContactInfo icon={<Clock className="size-5" />} title="Response time" value="#" text="Within 12 hours" />
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-16 flex flex-wrap gap-3">
                {siteConfig.social.github && (
                  <LinkButton href={siteConfig.social.github} variant="ghost" size="icon" className="rounded-full" target="_blank">
                    <span className="size-5">🐙</span>
                  </LinkButton>
                )}
                {siteConfig.social.linkedin && (
                  <LinkButton href={siteConfig.social.linkedin} variant="ghost" size="icon" className="rounded-full" target="_blank">
                    <span className="size-5">💼</span>
                  </LinkButton>
                )}
                {siteConfig.whatsapp && (
                  <LinkButton href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`} variant="ghost" size="icon" className="rounded-full" target="_blank">
                    <span className="size-5">💬</span>
                  </LinkButton>
                )}
              </div>
            </Reveal>
          </div>

          {/* Form column */}
          <div className="lg:col-span-7">
            <Reveal delay={0.3}>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                <div className="grid gap-8 sm:grid-cols-2">
                  <Field label="Full name" id="name" {...register("name")} error={errors.name?.message} />
                  <Field label="Email" id="email" type="email" {...register("email")} error={errors.email?.message} />
                </div>
                <div className="grid gap-8 sm:grid-cols-2">
                  <Field label="Company (optional)" id="company" {...register("company")} />
                  <FieldSelect label="Budget range (optional)" id="budget" {...register("budget")} options={["Under $5k", "$5k–$15k", "$15k–$50k", "$50k+"]} />
                </div>
                <FieldSelect label="Project type (optional)" id="projectType" {...register("projectType")} options={["New build", "Redesign", "AI integration", "Performance audit", "Other"]} />
                <Field label="Tell me about your project" id="message" as="textarea" rows={5} {...register("message")} error={errors.message?.message} />
                <div className="absolute -top-9999 -left-9999" aria-hidden="true">
                  <label htmlFor="website">Leave this field empty</label>
                  <Input id="website" {...register("website")} />
                </div>
                <div className="flex justify-end">
                  <Button type="submit" disabled={isSubmitting || status === "success"} className="rounded-full py-4 px-8 iron-glow relative overflow-hidden group">
                    <span className="relative z-10">{status === "success" ? "Sent ✓" : isSubmitting ? "Sending…" : "Send message"}</span>
                    <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </Button>
                </div>
                {status === "success" && (
                  <p className="text-sm text-emerald-600 dark:text-emerald-400 text-center font-medium">Thanks! I’ll be in touch shortly.</p>
                )}
                {status === "error" && errorMessage && <p className="text-sm text-destructive text-center">{errorMessage}</p>}
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, id, type = "text", as, rows, error, ...props }: { label: string; id: string; type?: string; as?: "textarea"; rows?: number; error?: string; [key: string]: unknown }) {
  const Component = as === "textarea" ? Textarea : Input;
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-sm font-medium text-foreground">{label}</Label>
      <Component id={id} type={type} rows={rows} suppressHydrationWarning className="rounded-xl border border-[var(--border)] focus-visible:ring-1 focus-visible:ring-ring transition-all hover:border-accent/50" {...props} />
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}

function FieldSelect({ label, id, options, error, ...props }: { label: string; id: string; options: string[]; error?: string; [key: string]: unknown }) {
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

function ContactInfo({ icon, title, value, text }: { icon: React.ReactNode; title: string; value: string; text: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary shrink-0">{icon}</div>
      <div>
        <p className="text-sm font-medium text-foreground">{title}</p>
        <a href={value} className="text-sm text-muted-foreground hover:text-foreground transition-colors">{text}</a>
      </div>
    </div>
  );
}
