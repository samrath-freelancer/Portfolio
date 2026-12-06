export function BackgroundBlobs() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,oklch(var(--accent)/0.10),transparent_28%),radial-gradient(circle_at_18%_72%,oklch(var(--primary)/0.08),transparent_32%),linear-gradient(135deg,var(--background),color-mix(in_oklch,var(--background)_92%,var(--accent)))]" />
      <div className="absolute inset-0 opacity-[0.035] bg-[linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
    </div>
  );
}
