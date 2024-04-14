"use client";

import Image from "next/image";
import logo_dark from "../../public/logo-mart-dark.svg";
import logo_light from "../../public/logo-mart-ligth.svg";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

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
    <Image
      className={`rounded-md overflow-hidden ${props.className}`}
      src={logo}
      priority
      height={height}
      width={width}
      alt="Logo Mart"
    />
  );
}
