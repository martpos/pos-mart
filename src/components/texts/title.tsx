import { HTMLProps } from "react";

interface Props extends HTMLProps<HTMLHeadingElement> {}

export function TypographyH1({ className, children, ...props }: Props) {
  return (
    <h1
      {...props}
      className={`text-4xl font-extrabold tracking-tight lg:text-5xl ${className}`}
    >
      {children}
    </h1>
  );
}

export function TypographyH3({ className, children, ...props }: Props) {
  return (
    <h3
      {...props}
      className={`text-2xl font-semibold tracking-tight ${className}`}
    >
      {children}
    </h3>
  );
}
