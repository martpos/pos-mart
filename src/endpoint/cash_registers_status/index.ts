import { pos } from "../config";

export const getCashRegistersStatus = async (data: {
  cash_register_id: string;
  auth: {
    id: string;
  };
}) => {
  const res = await pos.post(
    "/cash_registers/status/cashRegistersStatus",
    data
  );
  return res.data;
};

export const getACashRegisterStatus = async (data: {
  cash_register_id: string;
  auth: {
    id: string;
  };
}) => {
  const res = await pos.post(
    "/cash_registers/status/aCashRegisterStatus",
    data
  );
  return res.data;
};

export const openCashRegister = async (data: {
  auth: {
    id: string;
  };
  cash_register_id: string;
}) => {
  const res = await pos.post("/cash_registers/status/open", data);
  return res.data;
};

export const closeCashRegister = async (data: {
  auth: {
    id: string;
  };
  cash_register_id: string;
}) => {
  const res = await pos.post("/cash_registers/status/close", data);
  return res.data;
};
