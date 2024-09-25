import { HTMLProps } from 'react';

interface Props extends HTMLProps<HTMLHeadingElement> {}

export function H3({ className, children, ...props }: Props) {
  return (
    <h3 {...props} className={`text-2xl font-semibold tracking-tight ${className}`}>
      {children}
    </h3>
  );
}
