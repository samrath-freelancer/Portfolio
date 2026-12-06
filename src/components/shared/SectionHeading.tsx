import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  gradientTitle?: boolean;
  headingLevel?: 1 | 2;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
  gradientTitle = true,
  headingLevel = 2,
}: SectionHeadingProps) {
  const alignCls = align === "center" ? "text-center mx-auto" : "text-left";
  const Heading = headingLevel === 1 ? "h1" : "h2";
  return (
    <div className={`max-w-2xl ${alignCls} ${className}`}>
      {eyebrow && (
        <p className="mb-4 inline-flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">
          <span className="h-px w-7 bg-accent/70" />
          {eyebrow}
        </p>
      )}
      <Heading className={`text-4xl font-bold leading-[1.05] tracking-tighter sm:text-5xl lg:text-6xl ${gradientTitle ? "gradient-animated text-shadow" : "text-foreground"}`}>
        {title}
      </Heading>
      {description && (
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground sm:text-xl max-w-[45rem] mx-auto">{description}</p>
      )}
    </div>
  );
}
