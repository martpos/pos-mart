import { childstring } from './types';

export function TypographyP({ children }: childstring) {
  return <p className="leading-7 [&:not(:first-child)]:mt-6">{children}</p>;
}
