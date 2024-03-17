/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useSession } from "next-auth/react";
import { closeCashRegister } from "@/endpoint/cash_registers_status";
import { useParams } from "next/navigation";

const useCloseCashRegister = () => {
  const { data: session }: any = useSession();
  const { cash_registers_id }: any = useParams();

  const CloseCashRegister = async () => {
    await closeCashRegister({
      auth: {
        id: session?.user?.id,
      },
      cash_register_id: String(cash_registers_id),
    });
  };
  return { CloseCashRegister };
};

export { useCloseCashRegister };
