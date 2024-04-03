import { GetAccountService, EditAccountService } from "@/models";
import { account } from ".";

export const getAccountService = async (data: GetAccountService) => {
  const res = await account.post("/getAccount", data);
  return res.data;
};

export const editAccountService = async (data: EditAccountService) => {
  const res = await account.put("/updateAccount", data);
  return res.data;
};

export const uploadImageAccountService = async (data: any, id: string) => {
  const form = new FormData();
  for (let key in data) {
    form.append(key, data[key]);
  }
  return await account.put(`/updateImageAccount/${id}`, form, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};
