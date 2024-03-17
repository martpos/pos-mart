/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useSession } from "next-auth/react";
import { openCashRegister } from "@/endpoint/cash_registers_status";
import { useParams } from "next/navigation";

const useOpenCashRegister = () => {
  const { data: session }: any = useSession();
  const { cash_registers_id }: any = useParams();

  const OpenCashRegister = async () => {
    await openCashRegister({
      auth: {
        id: session?.user?.id,
      },
      cash_register_id: String(cash_registers_id),
    });
  };
  return { OpenCashRegister };
};

export { useOpenCashRegister };
