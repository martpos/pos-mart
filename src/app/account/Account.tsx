/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { ActionPanel, ActionPanelSkeleton } from "@/components/ActionPanel";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardTitle,
  CardHeader,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAccount } from "@/hooks";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { ButtonLoader } from "@/components/ButtonLoader";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { avatar } from "./avatars";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

export function Account() {
  const {
    account,
    UpdateAccount,
    UpdateImageAccountUrl,
    inputFileRef,
    imageClick,
    selectImage,
  } = useAccount();
  const [updating, setUpdating] = useState(false);

  const { register, handleSubmit, setValue } = useForm();
  const date = new Date(String(account?.createdAt));

  useEffect(() => {
    setValue("name", account?.name);
    setValue("last_name", account?.last_name);
    setValue("email", account?.email);
    setValue("username", account?.username);
    setValue("person", account?.person);
    setValue("country", account?.country);
    setValue("createdAt", date.toDateString());
    setValue("subscription", account?.suscription);
  }, [account]);

  if (account === undefined) {
    return (
      <div>
        <ActionPanelSkeleton />
        <Skeleton className="h-[400px] mx-3" />
        <Skeleton className="h-[200px] mx-3 mt-3" />
      </div>
    );
  }

  const handleSubmitAccount = handleSubmit(async (data) => {
    if (data === undefined) return;
    setUpdating(true);
    const res = await UpdateAccount({
      name: data.name,
      country: data.country,
      email: data.email,
      last_name: data.last_name,
      person: data.person,
      username: data.username,
    });
    setUpdating(false);
    toast.success(res?.message);
  });

  return (
    <div>
      <input
        accept="image/*"
        type="file"
        hidden
        style={{ display: "none" }}
        ref={inputFileRef}
        onChange={selectImage}
      />
      <ActionPanel
        title="Your Account"
        description="Have mart of your home, personalize and edit your account"
        preferences={{
          buttonBack: {
            render: true,
            text: "POS",
            route: "/",
          },
          viewKeaworks: true,
        }}
        keaworks={[{ text: "Mart", variant: "default" }, { text: "POS" }]}
      />
      <div className="px-3 flex flex-col gap-3">
        <Card>
          <CardHeader>
            <div className="flex gap-3 justify-between">
              <div>
                <CardTitle className="text-3xl font-black tracking-tighter capitalize">
                  {`${account?.name} ${account?.last_name}`}
                </CardTitle>
                <CardDescription>
                  Click on the picture to upload a custom one from your files.
                </CardDescription>
              </div>
              <div className="flex flex-col gap-3">
                <Drawer>
                  <DrawerTrigger>
                    <Image
                      className="cursor-pointer rounded-full outline"
                      src={
                        account?.image?.url ??
                        "https://res.cloudinary.com/jeffersoncloud/image/upload/v1709414821/avatars-mart/bbnqrcaithflzingndk8.svg"
                      }
                      alt="@mart_image"
                      width={85}
                      height={85}
                    />
                  </DrawerTrigger>
                  <DrawerContent>
                    <DrawerHeader>
                      <DrawerTitle className="text-3xl text-center font-black tracking-tighter">
                        {account.name} {account.last_name}
                      </DrawerTitle>
                      <DrawerDescription className="text-center">
                        Select an avatar or choose an image from your gallery by
                        clicking on your profile photo
                      </DrawerDescription>
                    </DrawerHeader>
                    <div className="flex flex-col gap-5 items-center pb-5">
                      <Image
                        onClick={imageClick}
                        className="cursor-pointer rounded-full outline"
                        src={
                          account?.image?.url ??
                          "https://res.cloudinary.com/jeffersoncloud/image/upload/v1709414821/avatars-mart/bbnqrcaithflzingndk8.svg"
                        }
                        alt="@mart_image"
                        width={300}
                        height={300}
                      />
                      <div className="flex gap-3">
                        <Button
                          onClick={imageClick}
                          variant={"outline"}
                          size={"sm"}
                        >
                          Upload a picture
                        </Button>
                        <Drawer>
                          <DrawerTrigger>
                            <Button variant={"outline"} size={"sm"}>
                              Select an avatar
                            </Button>
                          </DrawerTrigger>
                          <DrawerContent>
                            <DrawerHeader>
                              <DrawerTitle className="text-3xl text-center font-black tracking-tighter">
                                Avatars
                              </DrawerTitle>
                              <DrawerDescription className="text-center">
                                Select an avatar
                              </DrawerDescription>
                            </DrawerHeader>
                            <DrawerClose>
                              <ScrollArea>
                                <div className="flex justify-start md:justify-center gap-1">
                                  {avatar.map(({ url }, i) => {
                                    return (
                                      <Image
                                        key={i}
                                        onClick={() => {
                                          UpdateImageAccountUrl(url);
                                        }}
                                        className={`cursor-pointer rounded-full border ${
                                          account.image?.url == url &&
                                          "border-blue-500"
                                        }`}
                                        src={url}
                                        alt="@mart_avatar"
                                        width={100}
                                        height={100}
                                      />
                                    );
                                  })}
                                </div>
                                <ScrollBar orientation="horizontal" />
                              </ScrollArea>
                            </DrawerClose>
                          </DrawerContent>
                        </Drawer>
                      </div>
                    </div>
                  </DrawerContent>
                </Drawer>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={handleSubmitAccount}
              className="flex flex-col gap-3"
            >
              <div className="flex gap-3">
                <div className="w-full">
                  <Label>Name</Label>
                  <Input
                    className="w-full"
                    {...register("name", {
                      required: true,
                    })}
                  />
                </div>
                <div className="w-full">
                  <Label>Last name</Label>
                  <Input
                    placeholder="your last names"
                    className="w-full"
                    {...register("last_name")}
                  />
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-full">
                  <Label>Email</Label>
                  <Input
                    placeholder="your best public email"
                    className="w-full"
                    {...register("email")}
                  />
                </div>
                <div className="w-full">
                  <Label>Username</Label>
                  <Input
                    placeholder="an envelope name?"
                    className="w-full"
                    {...register("username")}
                  />
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-full">
                  <Label>Person</Label>
                  <Select
                    onValueChange={async (e) => {
                      await UpdateAccount({ person: e });
                      toast.success("Your account details have been updated");
                    }}
                    value={account?.person}
                  >
                    <SelectTrigger className="w-full focus:outline-none">
                      <SelectValue placeholder="Male, female or none" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="none">None</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="w-full">
                  <Label>Country</Label>
                  <Select
                    onValueChange={async (e) => {
                      await UpdateAccount({ country: e });
                      toast.success("Your account details have been updated");
                    }}
                    value={account?.country}
                  >
                    <SelectTrigger className="w-full focus:outline-none">
                      <SelectValue placeholder="Where are you from?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ar">Argentina</SelectItem>
                      <SelectItem value="bz">Belize</SelectItem>
                      <SelectItem value="bo">Bolivia</SelectItem>
                      <SelectItem value="br">Brazil</SelectItem>
                      <SelectItem value="ca">Canada</SelectItem>
                      <SelectItem value="cl">Chile</SelectItem>
                      <SelectItem value="co">Colombia</SelectItem>
                      <SelectItem value="cr">Costa Rica</SelectItem>
                      <SelectItem value="cu">Cuba</SelectItem>
                      <SelectItem value="do">Dominican Republic</SelectItem>
                      <SelectItem value="ec">Ecuador</SelectItem>
                      <SelectItem value="sv">El Salvador</SelectItem>
                      <SelectItem value="fk">Falkland Islands</SelectItem>
                      <SelectItem value="gy">Guyana</SelectItem>
                      <SelectItem value="ht">Haiti</SelectItem>
                      <SelectItem value="hn">Honduras</SelectItem>
                      <SelectItem value="jm">Jamaica</SelectItem>
                      <SelectItem value="mx">Mexico</SelectItem>
                      <SelectItem value="ni">Nicaragua</SelectItem>
                      <SelectItem value="pa">Panama</SelectItem>
                      <SelectItem value="py">Paraguay</SelectItem>
                      <SelectItem value="pe">Peru</SelectItem>
                      <SelectItem value="pr">Puerto Rico</SelectItem>
                      <SelectItem value="sr">Suriname</SelectItem>
                      <SelectItem value="us">United States</SelectItem>
                      <SelectItem value="uy">Uruguay</SelectItem>
                      <SelectItem value="ve">Venezuela</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="w-full flex justify-end">
                <ButtonLoader
                  variant="secondary"
                  baseText="Save changes"
                  isLoading={updating}
                  loadingText="Saving changes"
                />
              </div>
            </form>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-black tracking-tighter capitalize">
              About your account
            </CardTitle>
            <CardDescription>
              Status and verification of your account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-3">
              <div className="flex gap-3">
                <div className="w-full">
                  <Label>Subscription plan</Label>
                  <Input
                    className="w-full"
                    disabled
                    {...register("subscription", {
                      required: true,
                    })}
                  />
                </div>
                <div className="w-full">
                  <Label>Creatin date</Label>
                  <Input
                    placeholder="your last names"
                    className="w-full"
                    disabled
                    {...register("createdAt")}
                  />
                </div>
              </div>
              <Select disabled>
                <SelectTrigger className="w-full focus:outline-none">
                  <SelectValue placeholder="Account Private" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="yes">Yes</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle
              className={`text-3xl font-black tracking-tighter capitalize`}
            >
              Subscription plan {account?.suscription}
            </CardTitle>
            <CardDescription>
              Unlock more benefits! Upgrade your subscription plan to get access
              to premium features for an even better experience.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="secondary">Upgrade to pro</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle
              className={`text-3xl font-black tracking-tighter capitalize`}
            >
              Verified account
            </CardTitle>
            <CardDescription>
              {
                "You haven't verified your account yet! Please start the verification process by clicking the 'Verify my account' button."
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="secondary">Verify my account</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
