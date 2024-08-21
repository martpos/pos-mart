import clsx from 'clsx';

interface Props extends React.HTMLAttributes<HTMLElement> {}

export function TypographySmall({ children, className }: Props) {
  return <small className={clsx('text-sm font-medium leading-none', className)}>{children}</small>;
}
