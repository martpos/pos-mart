'use client';

import { H1 } from '@/components';
import { useDictionary } from '@/contexts';
import { validateExchangeTokenService } from '@/services';
import { decryptJSON, generateUrlToAuth } from '@/utilities';
import { setCookie } from 'cookies-next';
import { Loader } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useEffect } from 'react';

const mart_client_id = process.env.MART_CLIENT_ID;
const mart_state_secret_key = process.env.MART_STATE_SECRET_KEY;
const mart_expire_secret_key = process.env.MART_EXPIRE_SECRET_KEY;
const mart_secret_key = process.env.MART_SECRET_KEY;
const mart_state_private = process.env.MART_STATE_PRIVATE;

export default function AuthenticatePage() {
  const searchParams = useSearchParams();
  const { replace } = useRouter();
  const { lang } = useDictionary();
  const paramsExpires = searchParams.get('expires');
  const paramsState = searchParams.get('state');
  const paramsCode = searchParams.get('code');
  const paramsMid = searchParams.get('mid');
  const paramsScope = searchParams.get('scope');

  const redirectToSSO = useCallback(() => {
    const url = generateUrlToAuth(lang);
    if (url) {
      window.location.href = url;
    }
  }, [lang]);

  useEffect(() => {
    if (!paramsCode || !paramsMid || !paramsScope || !paramsState || !paramsExpires) {
      redirectToSSO();
    }
  }, [paramsCode, paramsExpires, paramsMid, paramsScope, paramsState, redirectToSSO]);

  useEffect(() => {
    async function verfiedParamsAndToken() {
      if (mart_state_secret_key && mart_secret_key && mart_expire_secret_key && mart_client_id) {
        if (paramsCode && paramsMid && paramsScope && paramsState && paramsExpires) {
          const currentDate = new Date();
          const expire_decrypt = decryptJSON(paramsExpires, mart_expire_secret_key);
          if (expire_decrypt === '') {
            redirectToSSO();
            return;
          }
          const expireDate = new Date(expire_decrypt);
          if (currentDate > expireDate) {
            redirectToSSO();
            return;
          }

          const state_decrypt = decryptJSON(paramsState, mart_state_secret_key);
          if (state_decrypt === '') {
            redirectToSSO();
            return;
          }
          if (state_decrypt !== mart_state_private) {
            redirectToSSO();
            return;
          }

          const code_decrypt = decryptJSON(paramsCode, mart_secret_key);
          if (code_decrypt === '') {
            redirectToSSO();
            return;
          }

          const mid_decrypt = decryptJSON(paramsMid, mart_secret_key);
          if (mid_decrypt === '') {
            redirectToSSO();
            return;
          }

          const resDataVerifyToken = await validateExchangeTokenService(
            code_decrypt,
            mart_client_id,
            mart_secret_key,
            mid_decrypt,
            'jwt',
          );

          if (resDataVerifyToken && resDataVerifyToken.code === 201) {
            setCookie('mart-auth.session-token', resDataVerifyToken.token);
            replace(`/${lang}/`);
          }
        }
      }
    }
    verfiedParamsAndToken();
  }, [lang, paramsCode, paramsExpires, paramsMid, paramsScope, paramsState, redirectToSSO, replace]);

  if (!paramsCode || !paramsMid || !paramsScope || !paramsState || !paramsExpires) {
    return (
      <div className="flex w-full items-center justify-center h-screen">
        <div className="flex flex-col items-center gap-4">
          <div className="text-center">
            <H1>Starting in Mart</H1>
            <p className="text-muted-foreground">This may take a few seconds</p>
          </div>
          <Loader className="animate-spin stroke-1" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex w-full items-center justify-center h-screen">
      <div className="flex flex-col items-center gap-4">
        <div className="text-center">
          <H1>Authorizing</H1>
          <p className="text-muted-foreground">We are authorizing your access to Mart POS</p>
        </div>
        <Loader className="animate-spin stroke-1" />
      </div>
    </div>
  );
}
