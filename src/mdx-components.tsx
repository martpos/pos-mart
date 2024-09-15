import type { MDXComponents } from 'mdx/types';
import Image from 'next/image';
import { ReactNode } from 'react';
import { Link } from 'lucide-react';

// Function to create a slug from the heading text
const slugify = (text: string) => text.toLowerCase().replace(/[^\w]+/g, '-'); // Replace spaces and special chars with hyphens

// Anchor link for the headings
const HeadingLink = ({ id, children }: { id: string; children: ReactNode }) => (
  <a href={`#${id}`} id={id} className="group hover:text-blue-500 flex items-center gap-1">
    {children}
    <Link className="w-5 h-5 opacity-0 group-hover:opacity-100 text-blue-500" />
  </a>
);

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children }) => {
      const id = slugify(String(children));
      return (
        <h1 id={id} className="text-4xl font-semibold mx-auto text-center relative z-20 scroll-mt-[80px]">
          <HeadingLink id={id}>{children}</HeadingLink>
        </h1>
      );
    },
    h2: ({ children }) => {
      const id = slugify(String(children));
      return (
        <h2
          id={id}
          className="text-2xl mt-[48px] mb-[20px] font-semibold leading-tight tracking-tight my-4 scroll-mt-[80px]"
        >
          <HeadingLink id={id}>{children}</HeadingLink>
        </h2>
      );
    },
    h3: ({ children }) => {
      const id = slugify(String(children));
      return (
        <h3
          id={id}
          className="text-xl mt-[32px] mb-[12px] font-medium leading-tight tracking-tight my-4 scroll-mt-[80px]"
        >
          <HeadingLink id={id}>{children}</HeadingLink>
        </h3>
      );
    },
    p: ({ children }) => <p className="font-normal text-primary/90 text-base mx-auto my-4">{children}</p>,
    ul: ({ children }) => (
      <ul className="list-disc list-inside my-4 space-y-2 pl-4 md:pl-6 text-muted-foreground dark:text-neutral-400">
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="list-decimal list-inside my-4 space-y-2 pl-4 md:pl-6 text-muted-foreground dark:text-neutral-400">
        {children}
      </ol>
    ),
    li: ({ children }) => (
      <li className="ml-6 hover:text-neutral-800 dark:hover:text-neutral-300 transition-colors">{children}</li>
    ),
    a: ({ children, href }) => (
      <a
        href={href}
        className="text-blue-600 hover:text-blue-500 underline dark:text-blue-400 dark:hover:text-blue-300"
      >
        {children}
      </a>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-gray-300 dark:border-neutral-700 pl-4 italic my-6 text-lg md:text-xl text-neutral-600 dark:text-neutral-400">
        {children}
      </blockquote>
    ),
    code: ({ children }) => (
      <code className="bg-gray-100 dark:bg-neutral-800 text-sm font-mono px-2 py-1 rounded-md">{children}</code>
    ),
    pre: ({ children }) => (
      <pre className="bg-gray-900 text-white dark:bg-neutral-800 dark:text-neutral-200 p-4 rounded-md overflow-x-auto my-6">
        {children}
      </pre>
    ),
    img: ({ src, alt }) => <Image src={src!} alt={alt!} className="rounded-lg shadow-lg max-w-full my-6" />,
    ...components,
  };
}
