/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { useCashRegisterStore } from '@/store';
import { useParams } from 'next/navigation';
import { useEffect } from 'react';
import { SkeletonPOS } from './skeleton-pos';
import { Button, TypographyH1, TypographyP } from '@/components';
import { Loader } from 'lucide-react';
import Link from 'next/link';

export function ProviderCashRegister({ children }: { children: React.ReactNode }) {
  const { cash_register_id, lang }: { cash_register_id: string; lang: string } = useParams();
  const {
    getCashRegister,
    dataCashRegister,
    isLoadingCashRegister,
    isOpenCashRegister,
    openCashRegister,
    cashRegister,
    isLoadingOpenCashRegister,
  } = useCashRegisterStore();

  useEffect(() => {
    getCashRegister(cash_register_id);
  }, []);

  if (isLoadingCashRegister || isOpenCashRegister === undefined) {
    return <SkeletonPOS />;
  }

  if (dataCashRegister && dataCashRegister.code === 404) {
    return (
      <div className="h-[calc(100dvh-64px)] flex items-center justify-center w-full">
        Ups! Cash Register Not Found
      </div>
    );
  }

  if (cashRegister && !isOpenCashRegister) {
    return (
      <div className="h-[calc(100dvh-64px)] px-4 flex items-center justify-center w-full">
        <div className="flex w-full h-full gap-5 flex-col items-center justify-center text-center">
          <div className="flex flex-col items-center gap-2">
            <TypographyH1>Cash register is closed</TypographyH1>
            <TypographyP className="max-w-[400px]">
              In order to invoice products, the cash register must be open. You can open it by
              clicking on {'"Open cash register"'}.
            </TypographyP>
          </div>
          <div className="flex items-center gap-5">
            <Button disabled={isLoadingOpenCashRegister} asChild variant="outline">
              <Link href={`/${lang}/pos`}>Exit</Link>
            </Button>
            <Button
              disabled={isLoadingOpenCashRegister}
              onClick={async () => {
                await openCashRegister(cashRegister.mid);
              }}
              className="flex items-center gap-1"
            >
              {isLoadingOpenCashRegister && <Loader className="w-4 h-4 animate-spin" />} Open cash
              register
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
