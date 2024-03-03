/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import {
  getAccount,
  updateAccount,
  updateAccountType,
  updateImageAccount,
  updateImageAccountUrl,
} from "@/endpoint/account";
import { children } from "@/types";
import { useSession } from "next-auth/react";
import { createContext, createRef, useEffect, useState } from "react";
import { toast as sonner } from "sonner";
import { AccountType } from "./types";

export const AccountContext = createContext({});

export const AccountProvider = ({ children }: children) => {
  const { data: session }: any = useSession();
  const [account, setAccount] = useState<AccountType>();
  const [newPhoto, setNewPhoto] = useState<{ photo: File | null }>({
    photo: null,
  });
  const inputFileRef = createRef<HTMLInputElement>();

  const GetAccount = async () => {
    if (session === undefined) return;
    const data = await getAccount({
      name: session?.user?.name,
      auth: {
        id: session?.user?.id,
        account: session?.user?.account ?? "google",
      },
    });
    setAccount(data.account);
    return data;
  };

  const UpdateAccount = async (data: updateAccountType) => {
    const res = await updateAccount({
      ...data,
      auth: {
        id: session?.user?.id,
        account: session?.user?.account ?? "google",
      },
    });
    if (res.status === 200) {
      GetAccount();
      return {
        status: 200,
        message: res.message,
      };
    }
    if (res.status === 409) {
      return {
        status: 409,
        message: res.message,
      };
    }
    return res;
  };

  const UpdateImageAccount = async () => {
    sonner.promise(updateImageAccount(newPhoto, session?.user?.id), {
      loading: "Loading image",
      async success(res) {
        await GetAccount();
        setNewPhoto({ photo: null });
        return res?.data?.message;
      },
      error: "Error loading image",
    });
  };

  const UpdateImageAccountUrl = async (url: string) => {
    sonner.promise(
      updateImageAccountUrl({ auth: { id: session?.user?.id }, url }),
      {
        loading: "Loading Avatar",
        async success(res) {
          await GetAccount();
          return res.data.message;
        },
        error: "Error loading image",
      }
    );
  };

  const selectImage = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files && event.target.files[0];
    setNewPhoto({ photo: selectedFile });
  };

  const imageClick = () => {
    if (inputFileRef.current) {
      inputFileRef.current.click();
    }
  };

  useEffect(() => {
    GetAccount();
  }, [session]);

  useEffect(() => {
    if (newPhoto.photo !== null) {
      UpdateImageAccount();
    }
  }, [newPhoto]);

  return (
    <AccountContext.Provider
      value={{
        GetAccount,
        UpdateAccount,
        UpdateImageAccountUrl,
        selectImage,
        imageClick,
        inputFileRef,
        account,
      }}
    >
      {children}
    </AccountContext.Provider>
  );
};
