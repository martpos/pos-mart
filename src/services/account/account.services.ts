import { accountInstance as account } from "./account.instance";
import { accountInterceptor } from "@/interceptors";
import { EditAccountService } from "@/models";

account.interceptors.request.use(accountInterceptor);

export const getAccountService = async () => {
  const res = await account.post("/getAccount");
  return res.data;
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
