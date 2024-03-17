/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { children } from "@/types";
import { createContext, useContext, useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { getACashRegisterStatus } from "@/endpoint/cash_registers_status";
import { useParams } from "next/navigation";

interface Values {
  cashRegisterStatus: TypeCashRegisterStatus | null;
  updateStatus: () => void;
}

const ACashRegisterStatusContext = createContext({});

const ACashRegisterStatusProvider = ({ children }: children) => {
  const [cashRegisterStatus, setCashRegisterStatus] = useState<
    TypeCashRegisterStatus | undefined
  >();
  const [refresh, setRefresh] = useState(false);
  const { data: session }: any = useSession();
  const { cash_registers_id }: any = useParams();

  const updateStatus = () => {
    setCashRegisterStatus(undefined);
    setRefresh(!refresh);
  };

  const Getting = async () => {
    const data = await getACashRegisterStatus({
      auth: {
        id: session?.user?.id,
      },
      cash_register_id: String(cash_registers_id),
    });
    setCashRegisterStatus(data);
  };

  useEffect(() => {
    if (session === undefined) return;
    Getting();
  }, [session, refresh]);

  return (
    <ACashRegisterStatusContext.Provider
      value={{
        cashRegisterStatus,
        updateStatus,
      }}
    >
      {children}
    </ACashRegisterStatusContext.Provider>
  );
};

const useACashRegisterStatus = () => {
  const context = useContext(ACashRegisterStatusContext) as Values;
  return context;
};

export {
  ACashRegisterStatusProvider,
  ACashRegisterStatusContext,
  useACashRegisterStatus,
};
