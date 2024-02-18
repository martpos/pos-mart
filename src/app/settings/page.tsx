/* eslint-disable @next/next/no-img-element */
"use client";
import React, { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { useProfile } from "@/hooks/use-profile";
import { BellRing, Copy, ImageIcon, Loader2, TrashIcon } from "lucide-react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { Separator } from "@/components/ui/separator";
import { ActionPanel } from "@/components/ActionPanel";
import { LayoutPage } from "@/components/LayoutPage";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { ButtonLoader } from "@/components/ButtonLoader";
import { toast } from "sonner";
import { Switch } from "@/components/ui/switch";
import { facebook, google } from "@/lib/svg";

function Picture() {
  const {
    data: {
      picture: { url, status },
    },
    handleImageClick,
    inputFileRef,
    handleFileChange,
  } = useProfile();
  return (
    <>
      <input
        accept="image/*"
        type="file"
        hidden
        style={{ display: "none" }}
        ref={inputFileRef}
        onChange={handleFileChange}
      />
      {!status && (
        <div className="w-[85px] h-[85px] flex justify-end">
          <Skeleton className="rounded-full w-[75px] h-[75px] cursor-pointer" />
        </div>
      )}
      {status && (
        <div className="w-[85px] h-[85px] flex justify-end">
          <div>
            <Image
              onClick={handleImageClick}
              className={`rounded-xl w-[75px] h-[75px] cursor-pointer`}
              width={80}
              height={80}
              src={url}
              alt="@martpos"
              priority={true}
            />
            <Skeleton className="w-[75px] h-[0px]" />
          </div>
        </div>
      )}
    </>
  );
}

export default function Settings() {
  const [updateFullName, setUpdateFullName] = useState(false);
  const { handleSubmit, register, setValue } = useForm();
  const {
    data: { email, fullname },
    updateProfile,
    handleImageClick,
  } = useProfile();

  useEffect(() => {
    setValue("fullname", fullname);
    setValue("email", email);
  }, [fullname, setValue, email]);

  const loadingName =
    fullname === undefined ? "Loading..." : fullname === "" ? "Name" : fullname;
  const loadingGmail =
    fullname === undefined ? "Loading..." : email === "" ? "Gmail" : email;

  return (
    <LayoutPage>
      <ActionPanel
        title="Account Settings"
        description="Make the necessary account settings."
        keaworks={[{ text: loadingName }, { text: loadingGmail }]}
        preferences={{
          buttonBack: {
            render: true,
            route: "/",
            text: "Home",
          },
          viewKeaworks: true,
        }}
      />
      <Card className="mx-3">
        <CardHeader>
          <div className="flex justify-between items-start gap-5">
            <div>
              <CardTitle>Picture</CardTitle>
              <CardDescription className="w-4/5">
                Click on the picture to upload a custom one from your files.
              </CardDescription>
            </div>
            <Picture />
          </div>
          <Separator />
        </CardHeader>
        <CardContent className="flex items-center justify-between gap-3">
          <CardDescription>
            An picture is optional but strongly recommended.
          </CardDescription>
          <Button variant="secondary" onClick={handleImageClick}>
            Upload
          </Button>
        </CardContent>
      </Card>
      <Card className="mx-3">
        <CardHeader>
          <CardTitle>Edit Your Data</CardTitle>
          <CardDescription>
            You can update your data at any time.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            className="flex flex-col gap-5"
            onSubmit={handleSubmit(async (data) => {
              setUpdateFullName(true);
              const res = await updateProfile(data);
              if (res.status === 200) {
                setUpdateFullName(false);
              }
            })}
          >
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="name">
                Full name <span className="text-red-500">*</span>
              </Label>
              <Input
                placeholder="Type your full name"
                {...register("fullname", {
                  required: true,
                  maxLength: 32,
                })}
              />
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="name">
                Email (Public) <span className="text-red-500">*</span>
              </Label>
              <Input
                type="email"
                placeholder="Place a public email to show"
                {...register("email", {
                  required: true,
                })}
              />
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="name">Country (Coming soon)</Label>
              <Input
                placeholder="Soon you will be able to establish your country"
                disabled
              />
            </div>
            <div className="w-full flex items-center justify-end">
              <ButtonLoader
                isLoading={updateFullName}
                baseText="Save"
                loadingText="Saving"
              />
            </div>
          </form>
        </CardContent>
      </Card>
      <Card className="mx-3">
        <CardHeader>
          <CardTitle>Configurations</CardTitle>
          <CardDescription>Set up your account.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-5">
          <div className=" flex items-center space-x-4 rounded-md">
            <div className="h-[30px] w-[30px] flex items-center justify-center">
              <img src="/favicon-mart.png" alt="" width="25px" height="25px" />
            </div>
            <div className="flex-1 space-y-1">
              <p className="text-sm font-medium leading-none">Picture</p>
              <p className="text-sm text-muted-foreground" translate="no">
                Mart
              </p>
            </div>
            <Switch disabled checked />
          </div>
          <div className=" flex items-center space-x-4 rounded-md">
            <div className="h-[30px] w-[30px] flex items-center justify-center">
              {facebook}
            </div>
            <div className="flex-1 space-y-1">
              <p className="text-sm font-medium leading-none">Picture</p>
              <p className="text-sm text-muted-foreground" translate="no">
                Facebook
              </p>
            </div>
            <Switch disabled />
          </div>
          <div className=" flex items-center space-x-4 rounded-md">
            <div className="h-[30px] w-[30px] flex items-center justify-center">
              {google}
            </div>
            <div className="flex-1 space-y-1">
              <p className="text-sm font-medium leading-none">Picture</p>
              <p className="text-sm text-muted-foreground" translate="no">
                Google
              </p>
            </div>
            <Switch disabled />
          </div>
        </CardContent>
      </Card>
    </LayoutPage>
  );
}
