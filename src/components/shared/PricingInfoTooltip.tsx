"use client";

import { Info } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useLanguage } from "@/components/layout/LanguageProvider";

export function PricingInfoTooltip() {
  const { t } = useLanguage();

  return (
    <TooltipProvider delay={150}>
      <Tooltip>
        <TooltipTrigger
          aria-label={t("What does fixed price include?")}
          className="inline-flex size-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Info className="size-4" />
        </TooltipTrigger>
        <TooltipContent>
          {t("Fixed price covers the listed design, build, launch, and revisions. Domain and hosting are separate.")}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
