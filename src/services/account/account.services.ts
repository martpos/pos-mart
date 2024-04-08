import { accountInstance as account } from "./account.instance";
import { account as ReturnAccount, EditAccountService } from "@/models";
import { setTokenInterceptor } from "@/interceptors";

account.interceptors.request.use(setTokenInterceptor);

export const getAccountService = async (): Promise<ReturnAccount> => {
  const res = await account.post("/getAccount");
  return res.data.account;
};

export const editAccountService = async (data: EditAccountService) => {
  const res = await account.put("/updateAccount", data);
  return res.data;
};

export const uploadImageAccountService = async (photo: FileList | null) => {
  const form = new FormData();

  form.append("photo", photo![0]);

  const res = await account.put(`/updateImageAccount`, form, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return res.data;
};
