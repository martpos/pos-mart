"use client";

import Image from "next/image";
import logo_dark from "../../public/logo-mart-dark.svg";
import logo_light from "../../public/logo-mart-ligth.svg";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui";

interface Props {
  height?: number;
  width?: number;
  className?: string;
}

export function LogoMart(props: Props) {
  const { height = 40, width = 40 } = props;
  const { theme } = useTheme();
  const [logo, setLogo] = useState(logo_light);

  useEffect(() => {
    const condition_logo = theme === "dark";
    setLogo(condition_logo ? logo_light : logo_dark);
  }, [theme]);

  return (
    <>
      <Avatar className={`w-[${width}px] h-[${height}px]`}>
        <Image
          className={`rounded-md aspect-auto w-[${props.width}px] h-[${props.height}px] overflow-hidden ${props.className}`}
          src={logo}
          priority
          height={height}
          width={width}
          alt="Logo Mart"
        />
      </Avatar>
    </>
  );
}
