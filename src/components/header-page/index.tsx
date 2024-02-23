"use client";
import React from "react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { MainNav } from "./main-nav";
import { Search } from "./search";
import { UserNav } from "./user-nav";
import Image from "next/image";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LucideLanguages, Moon, Sun } from "lucide-react";
import { Separator } from "../ui/separator";

export function HeaderPage() {
  const { push } = useRouter();
  const { theme, systemTheme, setTheme } = useTheme();
  const [logo, setLogo] = useState("/mart-light.png");

  useEffect(() => {
    function setLogoBasedOnTheme() {
      switch (true) {
        case theme === "dark":
          setLogo("/mart-light.png");
          break;
        case theme === "light":
          setLogo("/mart-dark.png");
          break;
        case systemTheme === "light":
          setLogo("/mart-dark.png");
          break;
        case systemTheme === "dark":
          setLogo("/mart-light.png");
          break;
        default:
          setLogo("/default-logo.png");
          break;
      }
    }

    setLogoBasedOnTheme();
  }, [theme, systemTheme]);

  return (
    <header className="border-b sticky top-0 py-3 bg-inherit z-10">
      <div className="flex flex-col gap-1 px-3">
        <div className="flex justify-between">
          <Image
            className="h-[30px] w-[30px] cursor-pointer"
            onClick={() => push("/")}
            src={logo}
            alt="photo"
            width={35}
            height={35}
          />
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="xs">
              <LucideLanguages className="h-[1.2rem] w-[1.2rem]" />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger
                autoFocus={false}
                className="outline-none focus:outline-none focus-visible:right-0 focus-visible:ring-offset-0 focus-visible:ring-transparent"
                asChild
              >
                <Button variant="ghost" size="xs">
                  <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                  <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                  <span className="sr-only">Toggle theme</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem
                  onClick={() => {
                    setTheme("dark");
                  }}
                >
                  Dark
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => {
                    setTheme("light");
                  }}
                >
                  Light
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => {
                    setTheme("system");
                  }}
                >
                  System
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Separator orientation="vertical" className="h-[20px] mr-1" />
            <UserNav />
          </div>
        </div>
        <MainNav className="" />
      </div>
    </header>
  );
}
