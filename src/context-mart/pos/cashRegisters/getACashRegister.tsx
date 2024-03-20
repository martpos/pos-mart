/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { children } from "@/types";
import { createContext, useContext, useEffect, useState } from "react";
import { getACashRegisters } from "@/endpoint/cash_registers";
import { useSession } from "next-auth/react";
import { useParams } from "next/navigation";
import { ACashRegisters } from "@/hooks/use-cashRegisters";

interface Values {
  cashRegister: ACashRegisters;
  updateCashRegister: () => void;
}

const CashRegisterContext = createContext({});

const CashRegisterProvider = ({ children }: children) => {
  const [cashRegister, setCashRegister] = useState<ACashRegisters>();
  const [refresh, setRefresh] = useState(false);
  const { data: session }: any = useSession();
  const { cash_registers_id }: any = useParams();

  const updateCashRegister = () => {
    setTimeout(() => {
      setRefresh(!refresh);
    }, 500);
  };

  const Getting = async () => {
    const data: any = await getACashRegisters(
      { id: session?.user?.id },
      String(cash_registers_id)
    );
    setCashRegister(data);
  };

  useEffect(() => {
    if (session === undefined) return;
    Getting();
  }, [session, refresh, cash_registers_id]);

  return (
    <CashRegisterContext.Provider
      value={{
        cashRegister,
        updateCashRegister,
      }}
    >
      {children}
    </CashRegisterContext.Provider>
  );
};

const useCashRegister = () => {
  const context = useContext(CashRegisterContext) as Values;
  return context;
};

export { CashRegisterProvider, CashRegisterContext, useCashRegister };
