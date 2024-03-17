/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { children } from "@/types";
import { createContext, useContext, useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { getCashRegistersStatus } from "@/endpoint/cash_registers_status";
import { useParams } from "next/navigation";

interface Values {
  status: TypeCashRegisterStatus[];
  dataStatus: TypeFetchCashRegisterStatus;
  updateStatus: () => void;
}

const CashRegistersStatusContext = createContext({});

const CashRegistersStatusProvider = ({ children }: children) => {
  const [status, setStatus] = useState<TypeCashRegisterStatus[]>();
  const [dataStatus, setDataStatus] = useState<TypeFetchCashRegisterStatus>();
  const [refresh, setRefresh] = useState(false);
  const { data: session }: any = useSession();
  const { cash_registers_id }: any = useParams();

  const updateStatus = () => {
    setRefresh(!refresh);
  };

  const Getting = async () => {
    const data = await getCashRegistersStatus({
      auth: {
        id: session?.user?.id,
      },
      cash_register_id: String(cash_registers_id),
    });
    setStatus(data?.docs);
    setDataStatus(data);
  };

  useEffect(() => {
    if (session === undefined) return;
    Getting();
  }, [session, refresh]);

  return (
    <CashRegistersStatusContext.Provider
      value={{
        status,
        dataStatus,
        updateStatus,
      }}
    >
      {children}
    </CashRegistersStatusContext.Provider>
  );
};

const useCashRegistersStatus = () => {
  const context = useContext(CashRegistersStatusContext) as Values;
  return context;
};

export {
  CashRegistersStatusProvider,
  CashRegistersStatusContext,
  useCashRegistersStatus,
};
