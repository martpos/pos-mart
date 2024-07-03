'use client';

import { useDictionary } from '@/contexts';
import { useSession } from '@/contexts/session';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import { setCookie } from 'cookies-next';
import { H1 } from 'mart-next';
import { Loader } from 'lucide-react';

export default function AuthenticatePage() {
  const searchParams = useSearchParams();
  const { lang } = useDictionary();
  const { push } = useRouter();
  const { isAuth } = useSession();
  const token = searchParams.get('token');
  const tokenParse = JSON.parse(JSON.stringify(token));
  const app_key = process.env.APP_KEY;

  useEffect(() => {
    function VerifyToken() {
      if (!isAuth) {
        if (!token) {
          window.location.href = `http://localhost:3000/${lang}/auth/internal-authorize?authorize=internal&app_key=${app_key}`;
        } else {
          setCookie('mart-auth.session-token', tokenParse, {
            sameSite: true,
          });
          push(`/${lang}`);
        }
        return;
      }
      push(`/${lang}`);
    }
    VerifyToken();
  }, [token, lang, app_key, push, tokenParse, isAuth]);

  return (
    <div className="flex w-full items-center justify-center h-screen">
      {!token ? (
        <div className="flex flex-col items-center gap-4">
          <div className="text-center">
            <H1>Welcome</H1>
            <p className="text-muted-foreground">Please log in to continue.</p>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4">
          <div className="text-center">
            <H1>Loading</H1>
            <p className="text-muted-foreground">This may take a few seconds, please wait.</p>
          </div>
          <Loader className="animate-spin stroke-1" />
        </div>
      )}
    </div>
  );
}
