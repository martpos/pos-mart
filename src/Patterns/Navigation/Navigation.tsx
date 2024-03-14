"use client";
import { ButtonNav } from "@/components/ButtonNav";
import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { Circle } from "lucide-react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

export interface Buttons {
  href?: string;
  text?: string;
  queryKey?: { [key: string]: string | number } | null | undefined;
}

export interface NavigationProps {
  buttons?: Buttons[];
  point?: {
    show?: boolean;
    animation?: boolean;
  };
}

export function Navigation(props: NavigationProps) {
  const pn = usePathname();
  const {
    buttons = [
      { text: "Button 1", href: pn, queryKey: {} },
      { text: "Button 2", href: "", queryKey: {} },
    ],
    point = { show: true, animation: true },
  } = props;
  return (
    <ScrollArea>
      <nav className="mx-3 border-b flex items-center transition-colors">
        {point.show && (
          <Button className="mb-1" size="xs" variant="ghost">
            <div className="w-4  h-4 flex items-center justify-center">
              <span className="relative flex h-3 w-3">
                <span
                  className={`${
                    point.animation && "animate-ping"
                  } absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75`}
                ></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
              </span>
            </div>
          </Button>
        )}
        <div className="flex items-center gap-3">
          {buttons.map(({ text, href, queryKey }, i) => {
            return (
              <>
                <ButtonNav
                  queryKey={queryKey}
                  active={href === pn}
                  href={href}
                  key={i}
                >
                  {text}
                </ButtonNav>
              </>
            );
          })}
        </div>
      </nav>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  );
}
export function NavigationSkeleton() {
  return (
    <ScrollArea>
      <nav className="mx-3 pt-1 border-b flex items-center transition-colors">
        <Button className="mb-1" size="xs" variant="ghost">
          <div className="w-4  h-4 flex items-center justify-center">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neutral-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-neutral-500"></span>
            </span>
          </div>
        </Button>
        <div className="flex items-center gap-3">
          <Skeleton className="w-[100px] h-6" />
          <Skeleton className="w-[60px] h-6" />
          <Skeleton className="w-[100px] h-6" />
          <Skeleton className="w-[50px] h-6" />
        </div>
      </nav>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  );
}
