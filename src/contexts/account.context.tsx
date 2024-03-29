/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { account, cn } from "@/models";
import { getAccountService } from "@/services";
import { useSession } from "next-auth/react";
import { createContext, useContext, useEffect, useState } from "react";

interface values {
  account: account;
}

const AccountContext = createContext({});

export const AccountProvider = ({ children }: cn) => {
  const { data: session }: any = useSession();
  const [account, setAccount] = useState<account>();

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

  useEffect(() => {
    getAccount();
  }, [session]);

  return (
    <AccountContext.Provider value={{ account }}>
      {children}
    </AccountContext.Provider>
  );
};

export const useAccount = () => {
  const context = useContext(AccountContext) as values;
  return context;
};
