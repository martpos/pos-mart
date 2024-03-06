import Link from "next/link";
import { Button } from "../ui/button";
import { usePathname } from "next/navigation";
import React from "react";

interface Props {
  href: string;
  children?: React.ReactNode;
}

export function ButtonLink({ children, href }: Props) {
  const pn = usePathname();

  return (
    <Button variant={pn === href ? "default" : "ghost"} size="xs" asChild>
      <Link
        href={href}
        className={`break-normal whitespace-nowrap text-sm font-medium transition-colors`}
      >
        {children}
      </Link>
    </Button>
  );
}
