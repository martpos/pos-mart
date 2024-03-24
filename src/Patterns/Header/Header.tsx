"use client";
import { not_picture_url } from "@/components/header-page/user-nav";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAccount } from "@/hooks";
import { Box, ChevronLeft, File, Folder, Package2, User } from "lucide-react";
import { useTheme } from "next-themes";
import Image from "next/image";
import { useEffect, useState } from "react";

interface HeaderProps {
  title?: string;
  action?: React.ReactNode;
  back?: string;
  logo?: boolean;
  user?: boolean;
  icon?:
    | "cash_register"
    | "inventory"
    | "folder"
    | "product"
    | "account"
    | "mart"
    | null
    | undefined;
}

export function Header(props: HeaderProps) {
  const {
    title = "Header",
    action = <></>,
    back = "",
    icon,
    logo,
    user,
  } = props;
  const { theme, systemTheme } = useTheme();
  const [mart, setLogo] = useState("/mart-light.png");
  const { account } = useAccount();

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
    <header className="h-12 px-3 gap-2 flex items-center justify-between overflow-hidden">
      <h1 className="text-3xl w-full flex capitalize items-center gap-1 font-extrabold tracking-tighter">
        {icon && (
          <Button
            variant={theme === "dark" ? "default" : "secondary"}
            size="xs"
            className="cursor-default"
          >
            {icon === "cash_register" && (
              <Package2
                strokeWidth={1.5}
                className="w-4 h-4 scale-125 opacity-70"
              />
            )}
            {icon === "folder" && (
              <Folder
                strokeWidth={1.5}
                className="w-4 h-4 scale-125 opacity-70"
              />
            )}
            {icon === "inventory" && (
              <Box strokeWidth={1.5} className="w-4 h-4 scale-125 opacity-70" />
            )}
            {icon === "product" && (
              <File
                strokeWidth={1.5}
                className="w-4 h-4 scale-125 opacity-70"
              />
            )}
            {icon === "account" && (
              <User
                strokeWidth={1.5}
                className="w-4 h-4 scale-125 opacity-70"
              />
            )}
          </Button>
        )}
        {logo && (
          <Image
            src={"/favicon-mart.svg"}
            alt="photo"
            width={35}
            height={35}
            quality={100}
            priority
          />
        )}
        {user && (
          <div>
            <div className="absolute">
              <div className="relative left-7 z-10">
                <Image
                  className="w-3 h-3"
                  src={"/favicon-mart.svg"}
                  alt="photo"
                  width={35}
                  height={35}
                  quality={100}
                  priority
                />
              </div>
            </div>
            <Avatar className="h-10 w-10 drop-shadow-2xl border">
              <AvatarImage
                src={
                  !account?.image?.url ? not_picture_url : account?.image?.url
                }
                alt="@martpos"
              />
              <AvatarFallback></AvatarFallback>
            </Avatar>
          </div>
        )}

        <span className="whitespace-nowrap w-full max-w-[500px] overflow-hidden text-ellipsis">
          {title}
        </span>
      </h1>
      <div className="flex items-center gap-1 sticky right-0">{action}</div>
    </header>
  );
}

export function HeaderSkeleton() {
  return (
    <header className="h-9 pt-2 px-3 gap-2 flex items-center justify-between">
      <div className="h-[30px] flex items-center gap-1">
        <Button variant="secondary" size="xs">
          <ChevronLeft className="w-4 h-4 opacity-0" />
        </Button>
        <Skeleton className="w-[200px] h-[30px]" />
      </div>
      <Button className="w-[120px]" variant="secondary" size="xs"></Button>
    </header>
  );
}
