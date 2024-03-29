"use client";

import * as Icon from "lucide-react";
import LinkNext from "next/link";
import { useParams, usePathname } from "next/navigation";
import React from "react";

interface Props {
  path?: string;
  children?: React.ReactNode;
  icon?: keyof typeof Icon;
}

const variants = {
  active:
    "flex items-center gap-3 rounded-lg bg-muted text-primary py-2 transition-all hover:text-primary",
  default:
    "flex items-center gap-3 rounded-lg py-2 text-muted-foreground transition-all hover:text-primary",
};

export function Link(props: Props) {
  const { lang }: any = useParams();
  const pathName = usePathname();
  const { icon = "Home", path = "/#", children = "Home" } = props;
  const href = `/${lang}${path}`;
  const IconComponent = Icon[icon] as React.ElementType;

  return (
    <LinkNext
      href={href}
      className={pathName === href ? variants.active : variants.default}
    >
      <IconComponent className="w-4 h-4 ml-3 stroke-[1.5px]" />
      {children}
    </LinkNext>
  );
}
