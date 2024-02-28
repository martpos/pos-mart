/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import { toast } from "@/components/ui/use-toast";
import {
  apiChangeProfilePicture,
  apiDeleteProfilePicture,
  apiGetProfileData,
  apiUpdateProfileData,
  apiChangeProfilePictureURL,
} from "@/endpoint";
import { DataCredsProfile, children } from "@/types";
import { useSession } from "next-auth/react";
import { createContext, createRef, useEffect, useState } from "react";
import { toast as sonner } from "sonner";

export const ProfileUserContext = createContext({});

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

export const ProfileUserProvider = ({ children }: children) => {
  const { data: session }: any = useSession();
  const [profilePhoto, setProfilePhoto] = useState<any>(false);
  const [onLoadImg, setOnLoadImg] = useState(false);
  const [data, setData] = useState<DataCredsProfile>(initalData);
  const [newPhoto, setNewPhoto] = useState<{ photo: File | null }>({
    photo: null,
  });

  const getProfile = async () => {
    const { creds_profile, status, data } = await apiGetProfileData({
      id: session?.user?._id ?? session?.user?.id,
      fullname: session?.user?.fullname
        ? session?.user?.fullname
        : session?.user?.name,
      email: session?.user?.email,
      url_picture: session?.user?.image ? session?.user?.image : undefined,
    });

    if (status === 204) {
      setData(creds_profile);
      setProfilePhoto(creds_profile.picture.url);
    }
    return data;
  };

  const updateProfile = async (data: object) => {
    const res = await apiUpdateProfileData({
      id: session?.user?._id ? session?.user?._id : session?.user?.id,
      ...data,
    });
    if (res.data.status === 200) {
      getProfile();
      return {
        status: 200,
        message: res.data.message,
      };
    }
  };

  const changePhoto = async () => {
    if (newPhoto.photo === null) return;
    const data = await getProfile();
    sonner.promise(apiChangeProfilePicture(newPhoto, data.id), {
      loading: "Loading image",
      async success(res) {
        await getProfile();
        setNewPhoto({
          photo: null,
        });
        return res.data.message;
      },
      error: "Error loading image",
    });
  };

  const changePhotoURL = async (url: string) => {
    const data = await getProfile();
    sonner.promise(apiChangeProfilePictureURL({ id: data.id, url }), {
      loading: "Loading Avatar",
      async success(res) {
        await getProfile();
        return res.data.message;
      },
      error: "Error loading image",
    });
  };

  const deletePhoto = async () => {
    const data = await getProfile();
    toast({
      title: "Deleting profile photo. Please wait.",
      description: "This process may take a moment.",
    });
    const res = await apiDeleteProfilePicture(data.id);
    if (res.data.status === 200) {
      await getProfile();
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
    getProfile();
  }, [session]);

  useEffect(() => {
    if (newPhoto.photo !== null) {
      changePhoto();
    }
  }, [newPhoto]);

  return (
    <ProfileUserContext.Provider
      value={{
        getProfile,
        updateProfile,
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
    </ProfileUserContext.Provider>
  );
};
