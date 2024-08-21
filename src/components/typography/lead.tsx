import { childstring } from './types';

export function TypographyLead({ children }: childstring) {
  return <p className="text-xl text-muted-foreground">{children}</p>;
}
