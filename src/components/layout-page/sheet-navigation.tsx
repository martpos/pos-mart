"use client";

import { Menu } from "lucide-react";
import {
  Button,
  Link,
  LogoMart,
  Separator,
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from "..";
import { Dictionary, Links } from "@/models";
import { useState } from "react";

export function SheetNavigation({ dict }: { dict: Dictionary }) {
  const { buttonsSection1, buttonsSection2 } = Links(dict);
  const [sheet, setSheet] = useState(false);

  return (
    <Sheet defaultOpen={sheet}>
      <SheetTrigger asChild>
        <Button
          onClick={() => {
            setSheet(true);
          }}
          variant="outline"
          size="icon"
          className="shrink-0 md:hidden"
        >
          <Menu className="h-5 w-5" />
          <span className="sr-only">Toggle navigation menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent
        className="rounded-tr-lg rounded-br-lg flex flex-col justify-between gap-3"
        side="left"
      >
        <div className="flex max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center px-2">
            <div className="flex items-center gap-2 font-semibold">
              <LogoMart height={24} width={24} />
              <span
                translate="no"
                className="w-[100px] md:w-[150px] text-2xl font-black whitespace-nowrap overflow-hidden text-ellipsis"
              >
                POS
              </span>
            </div>
          </div>
          <div className="flex-1">
            <nav className="grid items-start text-sm font-medium">
              <>
                {buttonsSection1.map(({ text, path, icon }) => {
                  return (
                    <Link
                      onClick={() => {
                        setTimeout(() => {
                          setSheet(!sheet);
                        }, 300);
                      }}
                      key={path}
                      icon={icon}
                      path={path}
                    >
                      {text}
                    </Link>
                  );
                })}
                <div className="py-3 px-2">
                  <Separator />
                </div>
                {buttonsSection2.map(({ text, path, icon }) => {
                  return (
                    <Link key={text} icon={icon} path={path}>
                      {text}
                    </Link>
                  );
                })}
              </>
            </nav>
          </div>
        </div>
        <Button className="w-full">Upgrade to Pro</Button>
      </SheetContent>
    </Sheet>
  );
}
