/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { account, cn, editAccount } from "@/models";
import {
  getAccountService,
  editAccountService,
  uploadImageAccountService,
} from "@/services";
import { useSession } from "next-auth/react";
import {
  createContext,
  createRef,
  useContext,
  useEffect,
  useState,
} from "react";
import { toast } from "sonner";

interface values {
  account: account;
  editAccount: (data: editAccount) => Promise<void>;
  uploadImageAccount: () => void;
}

const AccountContext = createContext({});

export const AccountProvider = ({ children }: cn) => {
  const { data: session }: any = useSession();
  const [account, setAccount] = useState<account>();
  const [photo, setPhoto] = useState<{ photo: File | null }>({ photo: null });
  const inputFileRef = createRef<HTMLInputElement>();

  const getAccount = async () => {
    const data = await getAccountService({
      name: session?.user?.name,
      auth: {
        id: session?.user?.id,
        account: session?.user?.account ?? "google",
      },
    });
    setAccount(data.account);
  };

  const editAccount = async (data: editAccount) => {
    const res = await editAccountService({
      ...data,
      auth: {
        id: session?.user?.id,
        account: session?.user?.account ?? "google",
      },
    });
    if (res.status === 200) {
      getAccount();
      toast.success(res.message);
    }
    if (res.status === 409) {
      return {
        status: 409,
        message: res.message,
      };
    }
  };

  const uploadImage = async () => {
    toast.promise(uploadImageAccountService(photo, session?.user?.id), {
      loading: "Loading image",
      success(res) {
        setPhoto({ photo: null });
        getAccount();
        return res?.data?.message;
      },
      error: "Error loading image",
    });
  };

  const selectImage = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files && event.target.files[0];
    setPhoto({ photo: selectedFile });
  };

  const uploadImageAccount = () => {
    if (inputFileRef.current) {
      inputFileRef.current.click();
    }
  };

  useEffect(() => {
    if (session !== undefined) {
      getAccount();
    }
  }, [session]);

  useEffect(() => {
    if (photo.photo !== null) {
      uploadImage();
    }
  }, [photo]);

  return (
    <AccountContext.Provider
      value={{ account, editAccount, uploadImageAccount }}
    >
      <input
        accept="image/*"
        type="file"
        hidden
        style={{ display: "none" }}
        ref={inputFileRef}
        onChange={selectImage}
      />
      {children}
    </AccountContext.Provider>
  );
};

export const useAccount = () => {
  const context = useContext(AccountContext) as values;
  return context;
};
