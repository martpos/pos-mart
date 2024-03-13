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
import { Home, Moon, Sun } from "lucide-react";
import { Separator } from "../ui/separator";
import { useLanguage } from "@/hooks/use-language";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { useTranslation } from "react-i18next";
import { Navigation } from "@/Patterns";

export function HeaderPage() {
  const { push } = useRouter();
  const { theme, systemTheme, setTheme } = useTheme();
  const [logo, setLogo] = useState("/mart-light.png");
  const { changeLanguage, tl } = useLanguage();
  const {
    i18n: { language },
  } = useTranslation();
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
    <header className="sticky top-0 pt-3 pb-1 bg-inherit z-10">
      <div className="flex flex-col gap-1 px-3">
        <div className="flex justify-between">
          <div
            onClick={() => push("/")}
            className="cursor-pointer flex items-center"
          >
            <Image
              className="h-[30px] w-[30px]"
              src={logo}
              alt="photo"
              width={35}
              height={35}
            />
          </div>
          <div className="flex items-center gap-1">
            <UserNav />
          </div>
        </div>
      </div>
      <Navigation
        buttons={[
          { text: "Check in", href: "/" },
          { text: "Cash Registers", href: "/cash_registers" },
          { text: "Inventories", href: "/inventories" },
          { text: "Account", href: "/account" },
          { text: "Settings", href: "/settings" },
        ]}
        point={{ show: false }}
      />
    </header>
  );
}
