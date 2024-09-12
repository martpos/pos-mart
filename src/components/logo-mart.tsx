import Image from 'next/image';
import logo_light from '../../public/logo-mart-ligth.svg';
import martposligth from '../../public/mart-pos-logotipo-ligth.svg';

interface Props {
  size?: number;
  className?: string;
  inverse?: boolean;
}

export function LogoMart({ size = 10 }: Props) {
  return (
    <Image src={logo_light} width={size} height={size} className="invert dark:invert-0" priority alt="Logo Mart" />
  );
}
export function MARTPOS({ size = 25 }: Props) {
  return (
    <Image className={`h-[${size}px] invert dark:invert-0`} src={martposligth} priority height={size} alt="Logo Mart" />
  );
}
