import clsx from 'clsx';

interface Props extends React.HTMLAttributes<HTMLParagraphElement> {}

export function TypographyP({ children, className }: Props) {
  return <p className={clsx('leading-7', className)}>{children}</p>;
}
