import { childstring } from './types';

export function TypographyMuted({ children }: childstring) {
  return <p className="text-sm text-muted-foreground">{children}</p>;
}
