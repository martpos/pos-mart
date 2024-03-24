import { ReactNode } from "react";

interface Props {
  title: string;
  description?: ReactNode;
  buttons?: ReactNode;
}

export function HeaderRefa({ title, description, buttons }: Props) {
  return (
    <div className="flex flex-col items-center">
      <header className="px-5 py-10 w-full max-w-[1200px] flex justify-between gap-4 max-md:flex-col">
        <div className="flex flex-col justify-start gap-2">
          <h1 className="text-3xl tracking-tighter font-bold">{title}</h1>
          <p className="opacity-70 font-light text-[14px] flex gap-1 max-w-[640px] pr-5">
            {description}
          </p>
        </div>
        <nav className="flex gap-3 max-sm:flex-col">{buttons}</nav>
      </header>
      <div className="border-b w-full" />
    </div>
  );
}
