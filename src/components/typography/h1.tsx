import clsx from 'clsx';
import { HTMLAttributes } from 'react';

interface Props extends HTMLAttributes<HTMLHeadingElement> {}

export function TypographyH1({ children, className, ...props }: Props) {
  return (
    <h1 {...props} className={clsx('scroll-m-20 text-4xl font-extrabold tracking-tighter lg:text-5xl', className)}>
      {children}
    </h1>
  );
}
