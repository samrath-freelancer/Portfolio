"use client";

import { useLanguage } from "./LanguageProvider";
import type { Language } from "@/data/translations";
import type { ReactNode } from "react";

export function LanguageBlock({
  language,
  children,
}: {
  language: Language;
  children: ReactNode;
}) {
  const { language: currentLanguage } = useLanguage();
  return currentLanguage === language ? <div lang={language}>{children}</div> : null;
}
