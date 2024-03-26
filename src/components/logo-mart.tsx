"use client";

import Image from "next/image";
import mart_dark from "../../public/logo-mart-dark.svg";
import default_logo from "../../public/favicon.svg";
import mart_ligth from "../../public/logo-mart-ligth.svg";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

interface Props {
  height?: number;
  width?: number;
}

export function LogoMart(props: Props) {
  const [logo, setLogo] = useState(mart_ligth);
  const { theme, systemTheme } = useTheme();
  const { height = 50, width = 50 } = props;

  useEffect(() => {
    function setLogoBasedOnTheme() {
      switch (true) {
        case theme === "dark":
          setLogo(mart_ligth);
          break;
        case theme === "light":
          setLogo(mart_dark);
          break;
        case systemTheme === "light":
          setLogo(mart_dark);
          break;
        case systemTheme === "dark":
          setLogo(mart_ligth);
          break;
        default:
          setLogo(default_logo);
          break;
      }
    }

    setLogoBasedOnTheme();
  }, [theme, systemTheme]);

  return (
    <Image src={logo} priority height={height} width={width} alt="Logo Mart" />
  );
}
