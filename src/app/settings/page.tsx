/* eslint-disable @next/next/no-img-element */
"use client";
import React, { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { useProfile } from "@/hooks/use-profile";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ActionPanel } from "@/components/ActionPanel";
import { LayoutPage } from "@/components/LayoutPage";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { ButtonLoader } from "@/components/ButtonLoader";
import { toast } from "sonner";
import { Switch } from "@/components/ui/switch";
import { facebook, google } from "@/lib/svg";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { ComponentValidator } from "@/components/ComponentValidator";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { avatar } from "./avatars";
import { useTheme } from "next-themes";

function Picture() {
  const {
    data: {
      picture: { url, status },
    },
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
          <Skeleton className="rounded-xl w-[75px] h-[75px] cursor-pointer" />
        </div>
      )}
      {status && (
        <div className="w-[85px] h-[85px] flex justify-end">
          <div>
            <Image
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
    data: {
      email,
      fullname,
      picture: { url, status },
    },
    updateProfile,
    handleImageClick,
    changePhotoURL,
  } = useProfile();
  const { theme } = useTheme();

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
        title="Settings"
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
            <Drawer>
              <DrawerTrigger>
                <Picture />
              </DrawerTrigger>
              <DrawerContent className="flex flex-col items-center">
                <DrawerHeader>
                  <DrawerTitle className="text-4xl font-black tracking-tighter">
                    {fullname}
                  </DrawerTitle>
                </DrawerHeader>
                <ComponentValidator
                  condition={status}
                  elementCheck={
                    <Image
                      className={`rounded-xl`}
                      width={350}
                      height={350}
                      src={url}
                      alt="@martpos"
                      priority={true}
                    />
                  }
                  elementFaild={
                    <Skeleton className="rounded-xl w-[350px] h-[350px] cursor-pointer" />
                  }
                />
                <h2 className="text-2xl pt-3 font-black">Avatars</h2>
                <div className={`body-${theme}-3 flex justify-center h-[75px]`}>
                  <ScrollArea>
                    <div className="flex p-3 gap-3 items-center w-full justify-start">
                      {avatar.map((avatar, i) => {
                        return (
                          <Image
                            className={`cursor-pointer rounded-full  ${
                              url === avatar.url
                                ? "border-blue-500 border-2"
                                : "border-neutral-500 border"
                            } transition-all`}
                            onClick={async () => {
                              await changePhotoURL(avatar.url);
                            }}
                            key={i}
                            src={avatar.url}
                            width={50}
                            height={50}
                            quality={100}
                            alt="@avatars_mart"
                          />
                        );
                      })}
                    </div>
                    <ScrollBar orientation="horizontal" />
                  </ScrollArea>
                </div>
              </DrawerContent>
            </Drawer>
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
          <CardTitle>Your information</CardTitle>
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
              <Label htmlFor="name">Full name</Label>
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
                Email <span className="text-blue-500 opacity-80">(Public)</span>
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
              <Label>
                Username <span className="text-neutral-500">(Coming soon)</span>
              </Label>
              <Input placeholder="Customize your username" disabled />
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="name">
                Country <span className="text-neutral-500">(Coming soon)</span>
              </Label>
              <Input placeholder="Set your country" disabled />
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="framework">
                Genre <span className="text-neutral-500">(Coming soon)</span>
              </Label>
              <Select>
                <SelectTrigger disabled id="framework">
                  <SelectValue placeholder="Select your genre" />
                </SelectTrigger>
                <SelectContent position="popper">
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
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
              <Image
                src="/favicon-mart.png"
                alt=""
                width="25"
                height="25"
                quality={100}
                priority
              />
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
      <Card className="mx-3 border-red-500">
        <CardHeader>
          <CardTitle>
            Delete Account{" "}
            <span className="text-neutral-500">(Coming soon)</span>
          </CardTitle>
          <CardDescription>
            Permanently remove your Personal Account and all of its contents
            from Mart. This action is not reversible, so please continue with
            caution.
          </CardDescription>
        </CardHeader>
        <CardFooter>
          <div className="w-full flex items-center justify-end">
            <Button
              onClick={() => {
                toast.error("You try to delete your account", {
                  description:
                    "This action is not allowed at the moment, try it later",
                  closeButton: false,
                  cancel: {
                    label: "Close",
                  },
                });
              }}
              variant="destructive"
            >
              Delete Personal Account
            </Button>
          </div>
        </CardFooter>
      </Card>
    </LayoutPage>
  );
}
