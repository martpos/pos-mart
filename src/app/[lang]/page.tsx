import { Button, LogoMart } from '@/components';
import Link from 'next/link';

export default function Page({params} : {params : {lang : string}}) {

  return (
    <div className="flex w-full h-screen items-center justify-center">
      <Button asChild>
        <Link href={`/${params.lang}/authenticate`}>
          <LogoMart inverse height={24} width={24} />
          Log in with Mart
        </Link>
      </Button>
    </div>
  );
}
