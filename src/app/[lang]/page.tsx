import { Button, LogoMart } from '@/components';
import Link from 'next/link';

export default function Page({ params: { lang } }: { params: { lang: string } }) {
  return (
    <div className="flex w-full h-screen items-center justify-center">
      <Button asChild>
        <Link href={`/${lang}/dashboard`}>
          <LogoMart inverse height={24} width={24} />
          Enter
        </Link>
      </Button>
    </div>
  );
}
