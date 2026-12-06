"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type RevealVariant = "fadeUp" | "slideLeft" | "scaleIn" | "fade";

function revealState(variant: RevealVariant, reducedMotion: boolean) {
  if (reducedMotion) return { opacity: 1, x: 0, y: 0, scale: 1 };
  if (variant === "slideLeft") return { opacity: 0, x: 24, y: 0, scale: 1 };
  if (variant === "scaleIn") return { opacity: 0, x: 0, y: 0, scale: 0.96 };
  if (variant === "fade") return { opacity: 0, x: 0, y: 0, scale: 1 };
  return { opacity: 0, x: 0, y: 30, scale: 1 };
}

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
  variant?: RevealVariant;
};

export function Reveal({
  children,
  className,
  delay = 0,
  y = 30,
  once = true,
  variant = "fadeUp",
}: RevealProps) {
  const reducedMotion = useReducedMotion();
  const initial = revealState(variant, reducedMotion ?? false);
  if (variant === "fadeUp" && !reducedMotion) initial.y = y;

  return (
    <motion.div
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once, amount: 0.15, margin: "-60px" }}
      transition={
        reducedMotion
          ? { duration: 0 }
          : { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function RevealStagger({
  children,
  className,
  stagger = 0.08,
  variant = "fadeUp",
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  variant?: RevealVariant;
}) {
  const reducedMotion = useReducedMotion();
  const initial = revealState(variant, reducedMotion ?? false);

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      variants={{
        hidden: {},
        show: {
          transition: { staggerChildren: reducedMotion ? 0 : stagger },
        },
      }}
      className={className}
    >
      {Array.isArray(children)
        ? children.map((child, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: initial,
                show: {
                  opacity: 1,
                  x: 0,
                  y: 0,
                  scale: 1,
                  transition: { duration: reducedMotion ? 0 : 0.45 },
                },
              }}
              className="h-full"
            >
              {child}
            </motion.div>
          ))
        : children}
    </motion.div>
  );
}

export const revealItem = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};
