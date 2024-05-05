"use client";

import * as Icon from "lucide-react";
import LinkNext from "next/link";
import React from "react";
import { useParams, usePathname } from "next/navigation";
import { motion } from "framer-motion";

interface Props {
  path?: string;
  children?: React.ReactNode;
  icon?: keyof typeof Icon;
  onClick?: () => void;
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
  const { icon = "Home", path = "/#", children = "Home", onClick } = props;
  const href = `/${lang}${path}`;
  const IconComponent = Icon[icon] as React.ElementType;

  return (
    <LinkNext
      onClick={onClick}
      href={href}
      className={pathName === href ? variants.active : variants.default}
    >
      {pathName === href ? (
        <motion.span
          animate={{ x: 0, opacity: 1, scale: 1 }}
          initial={{ x: -10, opacity: 0, scale: 0 }}
        >
          <Icon.ArrowRight className="stroke-[1.5px] w-4 h-4 ml-3" />
        </motion.span>
      ) : (
        <IconComponent className="w-4 h-4 ml-3 stroke-[1.5px]" />
      )}
      {children}
    </LinkNext>
  );
}
