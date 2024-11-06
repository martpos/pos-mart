'use client';

import { Button } from '@/components';
import { useCashRegistersStore, useDeleteCashRegisterStore } from '@/store/cash-registers';
import { Loader } from 'lucide-react';
import { useParams, useRouter } from 'next/navigation';

export function ButtonDeleteCashRegister() {
  const { deleteCashRegister, isDeletingCashRegister } = useDeleteCashRegisterStore();
  const { push } = useRouter();
  const { refreshCashRegisters } = useCashRegistersStore();
  const { cash_register_id, lang }: { cash_register_id: string; lang: string } = useParams();

  return (
    <Button
      disabled={isDeletingCashRegister}
      onClick={() => {
        deleteCashRegister(cash_register_id);
        refreshCashRegisters();
        push(`/${lang}/cash-registers`);
      }}
      variant="destructive"
    >
      {isDeletingCashRegister && <Loader className="w-4 h-4 animate-spin" />}
      Delete
    </Button>
  );
}
