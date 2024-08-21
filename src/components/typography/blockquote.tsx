import { childstring } from './types';

export function TypographyBlockquote({ children }: childstring) {
  return <blockquote className="mt-6 border-l-2 pl-6 italic">{children}</blockquote>;
}
