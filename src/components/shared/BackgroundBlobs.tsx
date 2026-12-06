"use client";

import { useEffect, useState } from "react";

export function BackgroundBlobs() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleMove = (e: MouseEvent) => {
      setMouse({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div
        className="absolute top-0 left-0 w-full h-full"
        style={{
          background: `
            radial-gradient(circle at ${mouse.x}px ${mouse.y}px, oklch(var(--primary) / 0.15) 0%, transparent 50%),
            radial-gradient(circle at 20% 80%, oklch(var(--accent) / 0.1) 0%, transparent 40%),
            radial-gradient(circle at 80% 20%, oklch(var(--primary) / 0.08) 0%, transparent 40%)
          `
        }}
      />

      <div
        className="absolute top-1/4 left-1/10 w-[600px] h-[600px] rounded-full bg-primary/20 blur-[140px] -translate-x-1/2 -translate-y-1/2 animate-pulse"
      />
      <div
        className="absolute top-1/5 right-1/8 w-[500px] h-[500px] rounded-full bg-accent/15 blur-[120px] translate-y-1/2 animate-pulse"
        style={{ animationDelay: "2s" }}
      />
      <div
        className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-primary/10 blur-[100px] translate-x-1/2 animate-pulse"
        style={{ animationDelay: "1s" }}
      />

      <div className="absolute inset-0 opacity-20 pointer-events-none" style={{
        backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
      }} />
    </div>
  );
}
