'use client';

import Image from 'next/image';
import logo_dark from '../../public/logo-mart-dark.svg';
import logo_light from '../../public/logo-mart-ligth.svg';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { Avatar } from './ui';

interface Props {
  height?: number;
  width?: number;

  className?: string;
  inverse?: boolean;
}

export function LogoMart(props: Props) {
  const { height = 40, width = 40, inverse = false } = props;
  const { theme } = useTheme();
  const [logo, setLogo] = useState(logo_light);

  useEffect(() => {
    let isInverse = inverse ? 'light' : 'dark';
    const condition_logo = theme === isInverse;
    setLogo(condition_logo ? logo_light : logo_dark);
  }, [inverse, theme]);

  return (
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
  );
}
