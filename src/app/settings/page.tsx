/* eslint-disable @next/next/no-img-element */
"use client";
import React, { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { useAccount } from "@/hooks/use-account";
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
import { useSession, SessionContext } from "next-auth/react";
import { Eye, EyeOff } from "lucide-react";

function Picture() {
  const {
    data: {
      picture: { url, status },
    },
    inputFileRef,
    handleFileChange,
  } = useAccount();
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
  const { data }: any = useSession();

  return (
    <LayoutPage>
      <ActionPanel
        title="Settings Account"
        description="Make the necessary account settings."
        keaworks={[{ text: data?.user?.email }]}
        preferences={{
          buttonBack: {
            render: true,
            route: "/",
            text: "POS",
          },
          viewKeaworks: true,
        }}
      />
      <Card className="mx-3">
        <CardHeader>
          <CardTitle className="text-3xl font-black tracking-tighter capitalize">
            authenticated
          </CardTitle>
          <CardDescription>
            You have started section to mart with the following information
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="flex flex-col gap-5">
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="name">Email</Label>
              <Input
                value={data?.user?.email}
                placeholder="Type your full name"
              />
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label>
                Password <span className="text-neutral-500">(hidden)</span>
              </Label>
              <Input value={"************"} />
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="name">Authenticated with</Label>
              <div className="flex w-full border rounded-md bg-white dark:bg-black">
                <span className="h-[40px] cursor-pointer w-[45px] flex items-center justify-center">
                  {data?.user === undefined ? (
                    ""
                  ) : data?.user?.account ? (
                    <Image
                      src={"/favicon-mart.png"}
                      alt="@mart"
                      width={24}
                      height={24}
                      priority
                      quality={100}
                    />
                  ) : (
                    google
                  )}
                </span>
                <input
                  className="w-full capitalize text-sm bg-transparent focus:outline-none"
                  value={
                    data?.user === undefined
                      ? ""
                      : data?.user?.account ?? "google"
                  }
                  type="text"
                />
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
      <Card className="mx-3 border-red-500">
        <CardHeader>
          <CardTitle className="text-3xl font-black tracking-tighter capitalize">
            Delete Account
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
