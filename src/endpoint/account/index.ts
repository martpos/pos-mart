import { DataCredsProfile } from "@/types";
import { account } from "../config";
import { UpdateDataProfile } from "./types";

const header = {
  headers: {
    "Content-Type": "multipart/form-data",
  },
};

interface getAccount {
  name: string;
  auth: {
    id: string;
    account: string;
  };
}

export interface updateAccountType {
  name?: string;
  last_name?: string;
  username?: string;
  person?: string;
  country?: string;
  email?: string;
  auth?: {
    id?: string;
    account?: string;
  };
}

export const getAccount = async (data: getAccount) => {
  const res = await account.post("/getAccount", data);
  return res.data;
};

export const updateAccount = async (data: updateAccountType) => {
  const res = await account.put("/updateAccount", data);
  return res.data;
};

export const updateImageAccount = async (data: any, id: string) => {
  const form = new FormData();
  for (let key in data) {
    form.append(key, data[key]);
  }
  return await account.put(`/updateImageAccount/${id}`, form, header);
};

export const updateImageAccountUrl = async (data: {
  url: string;
  auth: {
    id: string;
  };
}) => {
  return await account.put(`/updateImageAccountUrl`, data);
};
