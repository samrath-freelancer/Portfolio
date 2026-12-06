"use client";

import { useEffect } from "react";

export function CustomCursor() {
  useEffect(() => {
    if (typeof document === "undefined" || typeof window === "undefined") return;

    const pointerQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    );
    if (!pointerQuery.matches) return;

    const cursor = document.createElement("div");
    const ring = document.createElement("div");
    const dot = document.createElement("div");
    cursor.className = "custom-cursor";
    ring.className = "custom-cursor__ring";
    dot.className = "custom-cursor__dot";
    cursor.append(ring, dot);
    document.body.appendChild(cursor);
    let previousCursor = document.body.style.cursor;
    if (previousCursor === "none") {
      document.body.style.cursor = "";
      previousCursor = "";
    }

    let mouseX = 0;
    let mouseY = 0;
    let outlineX = 0;
    let outlineY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.classList.add("is-visible");
      document.body.style.cursor = "none";
    };

    const animate = () => {
      cursor.style.left = `${mouseX}px`;
      cursor.style.top = `${mouseY}px`;

      outlineX += (mouseX - outlineX) * 0.15;
      outlineY += (mouseY - outlineY) * 0.15;
      ring.style.transform = `translate(${outlineX - mouseX}px, ${outlineY - mouseY}px)`;

      animationFrame = requestAnimationFrame(animate);
    };

    let animationFrame = requestAnimationFrame(animate);
    document.addEventListener("mousemove", handleMouseMove);

    const handleMouseOver = (e: Event) => {
      const target = e.target as HTMLElement;
      if (target.closest("a, button, [role='button'], input, select, textarea, label")) {
        cursor.classList.add("is-hovered");
      }
    };

    const handleMouseOut = () => {
      cursor.classList.remove("is-hovered");
    };

    const handleMouseLeave = () => {
      cursor.classList.remove("is-visible");
      document.body.style.cursor = previousCursor;
    };

    document.addEventListener("mouseover", handleMouseOver, true);
    document.addEventListener("mouseout", handleMouseOut, true);
    document.addEventListener("mouseleave", handleMouseLeave);

    const handleMouseDown = () => {
      dot.style.transform = "scale(1.5)";
    };

    const handleMouseUp = () => {
      dot.style.transform = "scale(1)";
    };

    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver, true);
      document.removeEventListener("mouseout", handleMouseOut, true);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mouseup", handleMouseUp);
      cancelAnimationFrame(animationFrame);
      document.body.style.cursor = previousCursor;
      cursor.remove();
    };
  }, []);

  return null;
}
