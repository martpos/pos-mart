/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import { toast } from "@/components/ui/use-toast";
import {
  getAccount,
  updateAccount,
  updateAccountType,
  apiChangeProfilePicture,
  apiDeleteProfilePicture,
  apiChangeProfilePictureURL,
} from "@/endpoint/account";
import { DataCredsProfile, children } from "@/types";
import { useSession } from "next-auth/react";
import { createContext, createRef, useEffect, useState } from "react";
import { toast as sonner } from "sonner";
import { AccountType } from "./types";

export const AccountContext = createContext({});

const initalData = {
  country: "",
  createdAt: "",
  email: "",
  fullname: "Your name",
  picture: {
    url: "https://res.cloudinary.com/jeffersoncloud/image/upload/v1701628837/photos/e9fqfyuthrjjo9ojcw6p.jpg",
    status: false,
  },
  id: "",
};

export const AccountProvider = ({ children }: children) => {
  const { data: session }: any = useSession();
  const [account, setAccount] = useState<AccountType>({
    account: {
      name: "Your name",
      last_name: "",
      image: {
        url: "https://res.cloudinary.com/jeffersoncloud/image/upload/v1709414821/avatars-mart/bbnqrcaithflzingndk8.svg",
      },
    },
  });
  const [profilePhoto, setProfilePhoto] = useState<any>(false);
  const [onLoadImg, setOnLoadImg] = useState(false);
  const [data, setData] = useState<DataCredsProfile>(initalData);
  const [newPhoto, setNewPhoto] = useState<{ photo: File | null }>({
    photo: null,
  });

  const GetAccount = async () => {
    if (session === undefined) return;
    const data = await getAccount({
      name: session?.user?.name,
      auth: {
        id: session?.user?.id,
        account: session?.user?.account ?? "google",
      },
    });
    setAccount(data);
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
  };

  const changePhoto = async () => {
    if (newPhoto.photo === null) return;
    const data = await GetAccount();
    sonner.promise(apiChangeProfilePicture(newPhoto, data.id), {
      loading: "Loading image",
      async success(res) {
        await GetAccount();
        setNewPhoto({
          photo: null,
        });
        return res.data.message;
      },
      error: "Error loading image",
    });
  };

  const changePhotoURL = async (url: string) => {
    const data = await GetAccount();
    sonner.promise(apiChangeProfilePictureURL({ id: data.id, url }), {
      loading: "Loading Avatar",
      async success(res) {
        await GetAccount();
        return res.data.message;
      },
      error: "Error loading image",
    });
  };

  const deletePhoto = async () => {
    const data = await GetAccount();
    toast({
      title: "Deleting profile photo. Please wait.",
      description: "This process may take a moment.",
    });
    const res = await apiDeleteProfilePicture(data.id);
    if (res.data.status === 200) {
      await GetAccount();
      toast({
        title: "Profile photo deleted successfully!",
        description: "You no longer have a profile photo.",
      });
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files && event.target.files[0];
    setNewPhoto({
      photo: selectedFile,
    });
  };

  const inputFileRef = createRef<HTMLInputElement>();
  const handleImageClick = () => {
    if (inputFileRef.current) {
      inputFileRef.current.click();
    }
  };

  const handleImageLoad = () => {
    setTimeout(() => {
      setOnLoadImg(true);
    }, 1000);
  };

  useEffect(() => {
    GetAccount();
  }, [session]);

  useEffect(() => {
    if (newPhoto.photo !== null) {
      changePhoto();
    }
  }, [newPhoto]);

  return (
    <AccountContext.Provider
      value={{
        account,
        GetAccount,
        UpdateAccount,
        changePhoto,
        deletePhoto,
        handleFileChange,
        handleImageClick,
        inputFileRef,
        profilePhoto,
        data,
        onLoadImg,
        handleImageLoad,
        changePhotoURL,
      }}
    >
      {children}
    </AccountContext.Provider>
  );
};
