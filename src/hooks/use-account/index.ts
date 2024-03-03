import { AccountContext } from "@/context";
import { AccountType } from "@/context/account/types";
import { updateAccountType } from "@/endpoint";
import React, { RefObject, useContext } from "react";

interface values {
  GetAccount: () => Promise<any>;
  UpdateAccount: (data: updateAccountType) => Promise<any>;
  UpdateImageAccountUrl: (url: string) => Promise<any>;
  selectImage: (e: React.ChangeEvent<HTMLInputElement>) => void;
  imageClick: () => void;
  inputFileRef: RefObject<HTMLInputElement>;
  account: AccountType;
}

export const useAccount = () => {
  const context = useContext(AccountContext) as values;
  if (!context)
    throw new Error("useProfileUser must be used within a ProfileUserContext");
  return context;
};
