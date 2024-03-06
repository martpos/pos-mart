/* eslint-disable react-hooks/exhaustive-deps */
import { CashRegistersContext } from "@/context/cash_registers";
import {
  AssignInventories,
  CashRegisters,
  CashRegistersData,
  updateCashRegistersTI,
} from "@/endpoint/cash_registers/types";
import { useSession } from "next-auth/react";
import { useParams } from "next/navigation";
import { useContext, useEffect, useState } from "react";

interface values {
  GetCashRegisters: () => Promise<any>;
  RefreshCashRegisters: () => Promise<any>;
  GetACashRegisters: (cash_registers_id: string) => Promise<any>;
  AssignInventories: (
    cash_registers_id: string,
    assign: AssignInventories[]
  ) => Promise<any>;
  RemoveInventories: (
    cash_registers_id: string,
    assign: AssignInventories[]
  ) => Promise<any>;
  CreateCashRegisters: (create: CashRegisters) => Promise<any>;
  UpdateCashRegisters: (update: updateCashRegistersTI) => Promise<any>;
  DeleteCashRegisters: (cash_registers_id: string) => Promise<any>;
  cashRegisters: CashRegistersData;
  creatingCashRegister: boolean;
  updatingCashRegister: boolean;
  deletingCashRegister: boolean;
}

export const useCashRegisters = () => {
  const context = useContext(CashRegistersContext) as values;
  if (!context)
    throw new Error(
      "useCashRegisters must be used within a CashRegistersContext"
    );
  return context;
};

export interface ACashRegisters {
  box: CashRegisters;
  status: number;
  message: string;
}

export const useGetACashRegisters = () => {
  const { GetACashRegisters } = useCashRegisters();
  const [cashRegister, setCashRegister] = useState<ACashRegisters>();
  const { cash_registers_id }: any = useParams();
  const { data: session } = useSession();
  const [refresh, setRefresh] = useState(false);

  const RefreshCashRegister = () => {
    setRefresh(!refresh);
  };

  useEffect(() => {
    const fecth = async () => {
      const data = await GetACashRegisters(cash_registers_id);
      setCashRegister(data);
    };
    if (session !== undefined) {
      fecth();
    }
  }, [cash_registers_id, session, refresh]);

  return { cashRegister, RefreshCashRegister };
};
