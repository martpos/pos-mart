/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { children } from "@/types";
import { createContext, useContext, useEffect, useState } from "react";
import { getACashRegisters } from "@/endpoint/cash_registers";
import { useSession } from "next-auth/react";
import { useParams } from "next/navigation";
import { ACashRegisters } from "@/hooks/use-cashRegisters";
import { getProductsFromInventories } from "@/endpoint/pos/product";
import { TypeProduct } from "@/types/product";

interface Values {
  cashRegister: ACashRegisters;
  updateCashRegister: () => void;
  assignedProducts: TypeProduct[];
}

const CashRegisterContext = createContext({});

const CashRegisterProvider = ({ children }: children) => {
  const [cashRegister, setCashRegister] = useState<ACashRegisters>();
  const [refresh, setRefresh] = useState(false);
  const { data: session }: any = useSession();
  const { cash_registers_id }: any = useParams();
  const [assignedProducts, setAssignedProducts] = useState<TypeProduct[]>();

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

  const ids = cashRegister?.box?.assigned_inventories
    ?.map((item) => item?.inventory_id)
    .filter((id) => id);

  useEffect(() => {
    async function getIp() {
      if (ids && ids.length > 0) {
        const data = await getProductsFromInventories({
          data: ids.map((id) => ({ inventory_id: id })),
        });
        setAssignedProducts(data.docs);
      }
    }
    getIp();
  }, [ids]);

  useEffect(() => {
    if (session === undefined) return;
    Getting();
  }, [session, refresh, cash_registers_id]);

  return (
    <CashRegisterContext.Provider
      value={{
        cashRegister,
        updateCashRegister,
        assignedProducts,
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
