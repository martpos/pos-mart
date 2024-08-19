import Image from 'next/image';
import logo_dark from '../../public/logo-mart-dark.svg';
import logo_light from '../../public/logo-mart-ligth.svg';
import { Avatar } from './ui';
import { getCookie } from 'cookies-next';

interface Props {
  height?: number;
  width?: number;
  className?: string;
  inverse?: boolean;
  theme?: string; // Nueva prop para el tema
}

export function LogoMart({ height = 40, width = 40, inverse = false, className }: Props) {
  const theme = getCookie('theme');
  const isInverse = inverse ? 'light' : 'dark';
  const logo = theme === isInverse ? logo_light : logo_dark;

  return (
    <Avatar className={`w-[${width}px] h-[${height}px]`}>
      <Image
        className={`rounded-md aspect-auto w-[${width}px] h-[${height}px] overflow-hidden ${className}`}
        src={logo}
        priority
        height={height}
        width={width}
        alt="Logo Mart"
      />
    </Avatar>
  );
}
