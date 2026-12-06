import type { MDXComponents } from "mdx/types";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: (props) => <h1 className="text-4xl font-black tracking-tight sm:text-5xl" {...props} />,
    h2: (props) => <h2 className="mt-12 text-2xl font-bold tracking-tight sm:text-3xl" {...props} />,
    h3: (props) => <h3 className="mt-8 text-xl font-bold tracking-tight" {...props} />,
    p: (props) => <p className="mt-5 text-base leading-8 text-muted-foreground" {...props} />,
    ul: (props) => <ul className="mt-5 list-disc space-y-2 pl-6 text-muted-foreground" {...props} />,
    ol: (props) => <ol className="mt-5 list-decimal space-y-2 pl-6 text-muted-foreground" {...props} />,
    li: (props) => <li className="pl-1 leading-7" {...props} />,
    blockquote: (props) => <blockquote className="mt-6 border-l-2 border-accent pl-5 text-muted-foreground" {...props} />,
    ...components,
  };
}
