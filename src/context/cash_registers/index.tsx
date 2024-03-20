/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import {
  getCashRegisters,
  getACashRegisters,
  assignInventories,
  createCashRegisters,
  updateCashRegisters,
  removeInventories,
  deleteCashRegisters,
} from "@/endpoint/cash_registers";
import {
  AssignInventories,
  CashRegisters,
  CashRegistersData,
  updateCashRegistersTI,
} from "@/endpoint/cash_registers/types";
import { children } from "@/types";
import { useSession } from "next-auth/react";
import { createContext, useEffect, useState } from "react";
import { toast } from "sonner";

export const CashRegistersContext = createContext({});

export const CashRegistersProvider = ({ children }: children) => {
  const { data: session }: any = useSession();
  const [cashRegisters, setCashRegisters] = useState<CashRegistersData>();
  const [creatingCashRegister, setCreatingCashRegister] = useState(false);
  const [updatingCashRegister, setUpdatingCashRegister] = useState(false);
  const [deletingCashRegister, setDeletingCashRegister] = useState(false);
  const [refresh, setRefresh] = useState(false);

  const RefreshCashRegisters = () => {
    setRefresh(!refresh);
  };

  const GetCashRegisters = async () => {
    const data = await getCashRegisters({ id: session?.user?.id });
    setCashRegisters(data);
    return data;
  };

  const GetACashRegisters = async (cash_registers_id: string) => {
    const data = await getACashRegisters(
      { id: session?.user?.id },
      cash_registers_id
    );
    return data;
  };

  const AssignInventories = async (
    cash_registers_id: string,
    assign: AssignInventories[]
  ) => {
    toast.promise(assignInventories({ cash_registers_id, assign }), {
      loading: "Assigning",
      success(data) {
        return data.message;
      },
      error(error) {
        return error.message;
      },
    });
  };

  const RemoveInventories = async (
    cash_registers_id: string,
    assign: AssignInventories[]
  ) => {
    toast.promise(removeInventories({ cash_registers_id, assign }), {
      loading: "Removing",
      success(data) {
        return data.message;
      },
    });
  };

  const CreateCashRegisters = async (create: CashRegisters) => {
    setCreatingCashRegister(true);
    const data = await createCashRegisters({
      name: create.name,
      code: create.code,
      assigned_inventories: [],
      authorized_persons: [],
      auth: {
        id: session?.user?.id,
      },
    });
    setCreatingCashRegister(false);
    toast.success(data.message);
    RefreshCashRegisters();
    return data;
  };

  const UpdateCashRegisters = async (update: updateCashRegistersTI) => {
    setUpdatingCashRegister(true);
    const data = await updateCashRegisters(update);
    setUpdatingCashRegister(false);
    toast.success(data.message);
    RefreshCashRegisters();
    return data;
  };

  const DeleteCashRegisters = async (cash_registers_id: string) => {
    setDeletingCashRegister(true);
    const data = await deleteCashRegisters(cash_registers_id);
    setDeletingCashRegister(false);
    toast.success(data.message);
    RefreshCashRegisters();
    return data;
  };

  useEffect(() => {
    if (session === undefined) return;
    GetCashRegisters();
  }, [session, refresh]);

  return (
    <CashRegistersContext.Provider
      value={{
        GetCashRegisters,
        GetACashRegisters,
        AssignInventories,
        CreateCashRegisters,
        UpdateCashRegisters,
        cashRegisters,
        creatingCashRegister,
        updatingCashRegister,
        RefreshCashRegisters,
        RemoveInventories,
        DeleteCashRegisters,
        deletingCashRegister,
      }}
    >
      {children}
    </CashRegistersContext.Provider>
  );
};
