import { getAccount } from "@/models";
import { account } from ".";

const getAccountUrl = "/getAccount";

export const getAccountService = async (data: getAccount) => {
  const res = await account.post(getAccountUrl, data);
  return res.data;
};
