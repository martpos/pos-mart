import { ReactNode } from "react";
import { H1 } from "../texts";

interface Props {
  title: string;
  description?: ReactNode;
  buttons?: ReactNode;
}

export function Header({ title, description, buttons }: Props) {
  return (
    <div className="flex flex-col items-center">
      <header className="w-full py-10 flex justify-between gap-4 max-md:flex-col">
        <div className="flex flex-col justify-start gap-2">
          <H1>{title}</H1>
          <p className="text-muted-foreground max-w-[660px]">{description}</p>
        </div>
        <nav className="flex gap-3 max-sm:flex-col">{buttons}</nav>
      </header>
    </div>
  );
}
