import { childstring } from './types';

export function TypographySmall({ children }: childstring) {
  return <small className="text-sm font-medium leading-none">{children}</small>;
}
