'use client';

import { Button } from '@/components';
import { openCashRegister, closeCashClosing } from '@/services/cash-closings';
import { useRouter } from 'next/navigation';

export function CashClosingButtons({ isOpen, mid }: { isOpen: boolean; mid: string }) {
  const { refresh } = useRouter();
  return isOpen ? (
    <Button
      onClick={async () => {
        const data = await closeCashClosing(mid);
        console.log(data);
        refresh();
      }}
      className="bg-red-500 text-white hover:bg-red-600"
    >
      Close
    </Button>
  ) : (
    <Button
      onClick={async () => {
        const data = await openCashRegister(mid);
        console.log(data);
        refresh();
      }}
      className="bg-green-500 text-white hover:bg-green-600"
    >
      Open
    </Button>
  );
}
