"use client";
import React from "react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { MainNav } from "./main-nav";
import { UserNav } from "./user-nav";
import Image from "next/image";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Moon, Sun } from "lucide-react";
import { Separator } from "../ui/separator";
import { useLanguage } from "@/hooks/use-language";

export function HeaderPage() {
  const { push } = useRouter();
  const { theme, systemTheme, setTheme } = useTheme();
  const [logo, setLogo] = useState("/mart-light.png");
  const { changeLanguage, tl, lang } = useLanguage();
  const { t } = tl({ path: "header.navbar_top" });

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
            <DropdownMenu>
              <DropdownMenuTrigger
                autoFocus={false}
                className="outline-none focus:outline-none focus-visible:right-0 focus-visible:ring-offset-0 focus-visible:ring-transparent"
                asChild
              >
                <Button variant="secondary" size="xs">
                  {t("lenguage.title")}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="center">
                <DropdownMenuItem
                  onClick={async () => {
                    changeLanguage("es");
                    console.log(lang);
                  }}
                >
                  {t("lenguage.spanish")}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={async () => {
                    changeLanguage("en");
                    console.log(lang);
                  }}
                >
                  {t("lenguage.english")}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger
                autoFocus={false}
                className="outline-none focus:outline-none focus-visible:right-0 focus-visible:ring-offset-0 focus-visible:ring-transparent"
                asChild
              >
                <Button variant="secondary" size="xs">
                  <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                  <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>{t("theme.title")}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => {
                    setTheme("dark");
                  }}
                >
                  {t("theme.dark")}
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => {
                    setTheme("light");
                  }}
                >
                  {t("theme.light")}
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => {
                    setTheme("system");
                  }}
                >
                  {t("theme.system")}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Separator orientation="vertical" className="h-[20px]" />
            <UserNav />
          </div>
        </div>
        <MainNav className="" />
      </div>
    </header>
  );
}
