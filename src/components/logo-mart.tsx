'use client';

import { useTheme } from 'next-themes';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import logo_dark from '../../public/logo-mart-dark.svg';
import logo_light from '../../public/logo-mart-ligth.svg';
import martposdark from '../../public/mart-pos-logotipo-dark.svg';
import martposligth from '../../public/mart-pos-logotipo-ligth.svg';

interface Props {
  size?: number;
  className?: string;
  inverse?: boolean;
}

export function LogoMart(props: Props) {
  const { size = 10 } = props;
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return <Image src={theme === 'dark' ? logo_light : logo_dark} width={size} height={size} alt="Logo Mart" />;
}
export function MARTPOS(props: Props) {
  const { size = 25 } = props;
  const { theme } = useTheme();
  const [logo, setLogo] = useState(martposligth);

  useEffect(() => {
    let isInverse = props.inverse ? 'light' : 'dark';
    const condition_logo = theme === isInverse;
    setLogo(condition_logo ? martposligth : martposdark);
  }, [props.inverse, theme]);

  return <Image className={`h-[${size}px] ${props.className}`} src={logo} priority height={size} alt="Logo Mart" />;
}
