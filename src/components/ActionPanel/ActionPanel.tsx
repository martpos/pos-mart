"use client";

import React from "react";
import * as Icon from "lucide-react";
import { LucideProps, LucideIcon } from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { ScrollArea, ScrollBar } from "../ui/scroll-area";
import { useRouter } from "next/navigation";
import { ComponentValidator } from "../ComponentValidator";
import Link from "next/link";
import { useTheme } from "next-themes";

export interface Preferences {
  buttonPrimary?: {
    render?: boolean;
    icon?: keyof typeof Icon | undefined;
    route?: string;
  };
  buttonSecondary?: {
    render?: boolean;
    text?: string;
    route?: string;
  };
  buttonBack?: {
    render?: boolean;
    route?: string;
    text?: string;
  };
  iconTitle?: {
    render?: boolean;
    icon?: keyof typeof Icon | undefined;
    fill?: boolean;
  };
  viewKeaworks?: boolean;
}

export interface Keawork {
  text?: string;
  variant?: "secondary" | "default" | "destructive" | "outline";
}

export interface Props {
  preferences?: Preferences;
  keaworks?: Keawork[];
  title?: string;
  description?: string;
}

export function ActionPanel({
  title = "Title",
  description = "Description: Lorem ipsum dolor sit...",
  keaworks = [
    { text: "Texto dentro del límite" },
    { text: "Otro texto más largo que excede el límite de caracteres" },
    { text: "Badge" },
  ],
  preferences: {
    buttonBack: {
      render: renderButtonBack = false,
      route: routeButtonBack = "/",
      text: textButtonBack = "Back",
    } = {},
    buttonPrimary: {
      render: renderButtonPrimary = false,
      icon: iconButtonPrimary = undefined,
      route: routeButtonPrimary = "/",
    } = {},
    iconTitle: {
      render: renderIconTitle = false,
      icon: iconTitle = undefined,
      fill: iconTitleFill = false,
    } = {},
    buttonSecondary: {
      render: renderButtonSecondary = false,
      route: routeButtonSecondary = "/",
      text: textButtonSecondary = "Button Secondary",
    } = {},
    viewKeaworks = false,
  } = {},
}: Props) {
  const { push } = useRouter();
  const IconComponent = iconButtonPrimary && (Icon[iconButtonPrimary] as any);
  const IconTitle = iconTitle && (Icon[iconTitle] as any);
  const { theme } = useTheme();

  return (
    <nav
      className={`w-full flex h-[150px] flex-col justify-center body-${theme}-3`}
    >
      <header className="w-full h-[40px] px-3 flex items-center justify-between">
        <ComponentValidator
          condition={renderButtonBack}
          elementCheck={
            <Link
              href={routeButtonBack}
              className="rounded-md pr-3 text-sm flex items-center gap-1 text-neutral-500"
            >
              <Icon.ArrowLeft strokeWidth={1.5} size={15} />
              {textButtonBack}
            </Link>
          }
          elementFaild={<div />}
        />
        <ComponentValidator
          condition={renderButtonPrimary}
          elementCheck={
            <Link
              href={routeButtonPrimary}
              className="w-[40px] h-[40px] rounded-md flex items-center justify-center text-neutral-500"
            >
              {IconComponent && <IconComponent strokeWidth={1.5} size={20} />}
            </Link>
          }
        />
      </header>
      <section className="w-ful h-[60px] px-3 flex flex-col justify-center">
        <div className="flex items-center justify-start gap-1">
          {renderIconTitle && (
            <IconTitle
              size={30}
              className={iconTitleFill ? "fill-black dark:fill-white" : ""}
            />
          )}
          <h1 className="text-4xl capitalize tracking-tight whitespace-nowrap font-black w-full text-ellipsis overflow-hidden">
            {title}
          </h1>
        </div>
        <p className="text-neutral-500 relative bottom-2 whitespace-nowrap w-full text-ellipsis overflow-hidden text-base">
          {description}
        </p>
      </section>
      <section className="flex justify-between px-3 h-[50px] items-center gap-3">
        <ScrollArea>
          <div className="flex gap-1 h-[50px] items-center pr-3">
            {viewKeaworks &&
              keaworks &&
              keaworks.map((k, i) => {
                return (
                  <Badge
                    className="whitespace-nowrap overflow-hidden text-ellipsis rounded-sm"
                    variant={k.variant ?? "secondary"}
                    key={i}
                  >
                    {k?.text}
                  </Badge>
                );
              })}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
        <ComponentValidator
          condition={renderButtonSecondary}
          elementCheck={
            <Button
              size="xs"
              onClick={() => {
                push(routeButtonSecondary);
              }}
            >
              {textButtonSecondary}
            </Button>
          }
        />
      </section>
    </nav>
  );
}
