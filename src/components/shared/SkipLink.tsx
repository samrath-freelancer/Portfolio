export function SkipLink() {
  return (
    <a
      href="/contact"
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded focus:outline-none transition-all"
    >
      Skip to contact
    </a>
  );
}
