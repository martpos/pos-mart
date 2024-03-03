import { AccountContext } from "@/context";
import { AccountType } from "@/context/account/types";
import { updateAccountType } from "@/endpoint";
import { DataCredsProfile } from "@/types";
import React, { RefObject, useContext } from "react";

interface values {
  updateProfile: (data: object) => Promise<any>;
  changePhoto: () => Promise<any>;
  deletePhoto: () => Promise<any>;
  GetAccount: () => Promise<any>;
  UpdateAccount: (data: updateAccountType) => Promise<any>;
  account: AccountType;
  handleFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleImageClick: () => void;
  inputFileRef: RefObject<HTMLInputElement>;
  profilePhoto: any;
  data: DataCredsProfile;
  onLoadImg: boolean;
  handleImageLoad: () => {};
  changePhotoURL: (url: string) => {};
}

export const useAccount = () => {
  const context = useContext(AccountContext) as values;
  if (!context)
    throw new Error("useProfileUser must be used within a ProfileUserContext");
  return context;
};
