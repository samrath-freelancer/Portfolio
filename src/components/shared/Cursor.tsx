"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const hasMoved = useRef(false);
  const isHovering = useRef(false);
  const pointerX = useMotionValue(-100);
  const pointerY = useMotionValue(-100);
  const x = useSpring(pointerX, { stiffness: 700, damping: 48, mass: 0.25 });
  const y = useSpring(pointerY, { stiffness: 700, damping: 48, mass: 0.25 });

  useEffect(() => {
    const isInteractive = (target: EventTarget | null) =>
      target instanceof Element &&
      !!target.closest("a, button, [role='button'], input, select, textarea, label");

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
      if (!hasMoved.current) {
        hasMoved.current = true;
        setVisible(true);
      }
    };

    const handlePointerOver = (event: PointerEvent) => {
      const next = isInteractive(event.target);
      if (next !== isHovering.current) {
        isHovering.current = next;
        setHovered(next);
      }
    };

    const handlePointerOut = (event: PointerEvent) => {
      if (!isInteractive(event.target) || isInteractive(event.relatedTarget)) return;
      isHovering.current = false;
      setHovered(false);
    };

    const handlePointerLeave = () => {
      hasMoved.current = false;
      isHovering.current = false;
      setVisible(false);
      setHovered(false);
    };

    document.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerover", handlePointerOver);
    document.addEventListener("pointerout", handlePointerOut);
    document.documentElement.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerover", handlePointerOver);
      document.removeEventListener("pointerout", handlePointerOut);
      document.documentElement.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [pointerX, pointerY]);

  return (
    <motion.div
      aria-hidden="true"
      className={`custom-cursor${visible ? " is-visible" : ""}${hovered ? " is-hovered" : ""}`}
      style={{ left: x, top: y }}
    >
      <span className="custom-cursor__ring" />
      <span className="custom-cursor__dot" />
    </motion.div>
  );
}
