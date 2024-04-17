"use client";

import Link from "next/link";
import { ScrollArea, ScrollBar } from "@/components";
import { useParams, usePathname } from "next/navigation";

interface Props {
  buttons: { name: string; href?: string }[];
  className?: string;
}

export function SideBar({ buttons, className }: Props) {
  const { lang } = useParams();
  const path = usePathname();

  return (
    <ScrollArea className="w-full flex items-start">
      <nav className={`flex items-start w-full ${className}`}>
        {buttons.map(({ name, href }) => {
          const router = `/${lang}/${href ?? ""}`;
          return (
            <Link
              key={name}
              href={router}
              className={`whitespace-nowrap px-3 text-start focus:outline-none active:border-none hover:text-current cursor-pointer text-muted-foreground text-sm transition-colors ${router === path ? "text-current" : ""}`}
            >
              {name}
            </Link>
          );
        })}
      </nav>
      <ScrollBar className="opacity-0" orientation="horizontal" />
    </ScrollArea>
  );
}
