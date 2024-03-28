"use client";

import Image from "next/image";
import default_logo from "../../public/logo-mart-square.svg";

interface Props {
  height?: number;
  width?: number;
}

export function LogoMart(props: Props) {
  const { height = 50, width = 50 } = props;

  return (
    <Image
      className="rounded-md overflow-hidden"
      src={default_logo}
      priority
      height={height}
      width={width}
      alt="Logo Mart"
    />
  );
}
