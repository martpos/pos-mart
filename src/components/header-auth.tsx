"use client";

import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Button, buttonVariants } from "./ui/button";
import Link from "next/link";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { useLanguage } from "@/hooks";
import { useTranslation } from "react-i18next";
import { Moon, Sun } from "lucide-react";

interface Props {
  buttonText: string;
  urlLink: string;
}

export function HeaderAuth({
  buttonText = "Text",
  urlLink = "/auth/login",
}: Props) {
  const { theme, systemTheme, setTheme } = useTheme();
  const [logo, setLogo] = useState("");
  const {
    i18n: { language },
  } = useTranslation();
  const { changeLanguage, tl } = useLanguage();
  const { t } = tl({ path: "header.navbar_top" });

  useEffect(() => {
    function logoMart() {
      if (theme === "dark" || systemTheme === "dark")
        setLogo("/mart-light.png");

      if (theme === "light" || systemTheme === "light")
        setLogo("/mart-dark.png");
    }
    logoMart();
  }, [theme, systemTheme]);

  return (
    <div className="absolute flex w-full items-center justify-center h-[70px] border-b bg-gradient-to-r from-[#ecececbc] dark:from-[#171717bc] via-transparent dark:via-transparent to-[#ecececbc] dark:to-[#171717bc]">
      <div className="px-5 flex w-full justify-between items-center">
        <div className="flex items-center">
          <Image
            className=""
            src={logo ? logo : "/mart-light.png"}
            alt="@mart"
            width={35}
            height={35}
          />
        </div>
        <div className="flex items-center gap-1">
          <Select
            onValueChange={(e: "es" | "en") => {
              changeLanguage(e);
            }}
            defaultValue={language}
          >
            <SelectTrigger className="h-9 focus:outline-none">
              <SelectValue placeholder="Language" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="es">Español</SelectItem>
              <SelectItem value="en" onClick={() => changeLanguage("en")}>
                English
              </SelectItem>
            </SelectContent>
          </Select>
          <Button size="sm" variant="outline" asChild>
            <Link href={`${urlLink}`}>{buttonText}</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
