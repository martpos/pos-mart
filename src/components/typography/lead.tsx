import clsx from 'clsx';

interface Props extends React.HTMLAttributes<HTMLParagraphElement> {}

export function TypographyLead({ children, className }: Props) {
  return <p className={clsx('text-xl text-muted-foreground', className)}>{children}</p>;
}
