"use client";

import { useEffect } from "react";

export function CustomCursor() {
  useEffect(() => {
    if (typeof document === "undefined" || typeof window === "undefined") return;

    const dot = document.createElement("div");
    const outline = document.createElement("div");

    dot.className = "cursor-dot";
    outline.className = "cursor-outline";

    document.body.appendChild(dot);
    document.body.appendChild(outline);
    document.body.style.cursor = "none";

    let mouseX = 0;
    let mouseY = 0;
    let outlineX = 0;
    let outlineY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const animate = () => {
      if (dot) {
        dot.style.left = `${mouseX}px`;
        dot.style.top = `${mouseY}px`;
      }

      outlineX += (mouseX - outlineX) * 0.15;
      outlineY += (mouseY - outlineY) * 0.15;

      if (outline) {
        outline.style.left = `${outlineX}px`;
        outline.style.top = `${outlineY}px`;
      }

      requestAnimationFrame(animate);
    };

    document.addEventListener("mousemove", handleMouseMove);
    animate();

    const handleMouseOver = (e: Event) => {
      const target = e.target as HTMLElement;
      if (target.closest("a, button, [role='button'], input, select, textarea, label")) {
        outline.classList.add("hovered");
        dot.style.transform = "scale(2)";
        dot.style.backgroundColor = "oklch(var(--accent-foreground))";
      }
    };

    const handleMouseOut = () => {
      outline.classList.remove("hovered");
      dot.style.transform = "scale(1)";
      dot.style.backgroundColor = "oklch(var(--accent))";
    };

    document.addEventListener("mouseover", handleMouseOver, true);
    document.addEventListener("mouseout", handleMouseOut, true);

    const handleMouseDown = () => {
      dot.style.transform = "scale(1.5)";
      dot.style.backgroundColor = "oklch(var(--primary))";
    };

    const handleMouseUp = () => {
      dot.style.transform = "scale(1)";
      dot.style.backgroundColor = "oklch(var(--accent))";
    };

    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver, true);
      document.removeEventListener("mouseout", handleMouseOut, true);
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mouseup", handleMouseUp);
      document.body.style.cursor = "";
      if (dot.parentNode) dot.parentNode.removeChild(dot);
      if (outline.parentNode) outline.parentNode.removeChild(outline);
    };
  }, []);

  return null;
}
