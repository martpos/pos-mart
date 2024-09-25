import clsx from 'clsx';

interface Props extends React.HTMLAttributes<HTMLHeadingElement> {}

export function TypographyH2({ children, className }: Props) {
  return <h2 className={clsx('pb-2 text-3xl font-bold tracking-tighter', className)}>{children}</h2>;
}
