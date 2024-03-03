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

// getAccount,
// updateAccount,
// updateImageAccount,
// updateImageAccountUrl,

export const getAccount = async (data: getAccount) => {
  const res = await account.post("/getAccount", data);
  return res.data;
};

export const updateAccount = async (data: updateAccountType) => {
  const res = await account.put("/updateAccount", data);
  return res.data;
};

export const apiChangeProfilePicture = async (data: any, id: string) => {
  const form = new FormData();
  for (let key in data) {
    form.append(key, data[key]);
  }
  return await account.put(`/picture/${id}`, form, header);
};

export const apiChangeProfilePictureURL = async (data: {
  url: string;
  id: string;
}) => {
  return await account.put(`/picture_url/${data.id}`, data);
};

export const apiDeleteProfilePicture = async (id: string) => {
  const data = await account.delete(`/picture/${id}`);
  return data;
};
