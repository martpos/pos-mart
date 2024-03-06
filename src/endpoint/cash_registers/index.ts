import { pos } from "../config";
import {
  CashRegisters,
  assignInventoriesTI,
  updateCashRegistersTI,
} from "./types";

export const getCashRegisters = async (auth: { id: string }) => {
  const res = await pos.get(`/cash_registers/get/cashRegisters/${auth.id}`);
  return res.data;
};

export const getACashRegisters = async (
  auth: { id: string },
  cash_registers_id: string
) => {
  const res = await pos.get(
    `/cash_registers/get/aCashRegisters/${auth.id}/${cash_registers_id}`
  );
  return res.data;
};

export const assignInventories = async (data: assignInventoriesTI) => {
  const res = await pos.post(`/cash_registers/assignInventories`, data);
  return res.data;
};

export const removeInventories = async (data: assignInventoriesTI) => {
  const res = await pos.post(`/cash_registers/removeInventories`, data);
  return res.data;
};

export const createCashRegisters = async (data: CashRegisters) => {
  const res = await pos.post(`/cash_registers/createCashRegisters`, data);
  return res.data;
};

export const updateCashRegisters = async (data: updateCashRegistersTI) => {
  const res = await pos.put(`/cash_registers/updateCashRegisters`, data);
  return res.data;
};

export const deleteCashRegisters = async (cash_registers_id: string) => {
  const res = await pos.delete(
    `/cash_registers/deleteCashRegisters/${cash_registers_id}`
  );
  return res.data;
};
