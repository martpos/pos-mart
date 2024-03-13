/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { children } from "@/types";
import { useSession } from "next-auth/react";
import { useParams } from "next/navigation";
import { TypeFolder } from "@/types/folder";
import { getAFolder } from "@/endpoint/pos/folder";

interface Values {
  folder: TypeFolder;
  updateFolder: () => void;
}

const FolderContext = createContext({});

const FolderProvider = ({ children }: children) => {
  const [folder, setfolder] = useState<TypeFolder>();
  const [refresh, setRefresh] = useState(false);
  const { data: session }: any = useSession();
  const { folder_id }: any = useParams();

  const updatefolder = () => {
    setTimeout(() => {
      setRefresh(!refresh);
    }, 500);
  };

  const Gettingsfolder = async () => {
    const data: any = await getAFolder({
      create_by: session?.user?.id,
      folder_id: String(folder_id),
    });
    setfolder(data);
  };

  useEffect(() => {
    if (session === undefined) return;
    Gettingsfolder();
  }, [session, refresh, folder_id]);

  return (
    <FolderContext.Provider
      value={{
        folder,
        updatefolder,
      }}
    >
      {children}
    </FolderContext.Provider>
  );
};

const useFolder = () => {
  const context = useContext(FolderContext) as Values;
  return context;
};

export { FolderProvider, FolderContext, useFolder };
