"use client";
import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { ButtonLoader } from "@/components/ButtonLoader";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useTheme } from "next-themes";
import { useCashRegisters } from "@/hooks/use-cashRegisters";
import { useRouter } from "next/navigation";
import { PlanFree } from "@/subscriptionPlans";
import { toast } from "sonner";
import { useAccount } from "@/hooks";

export function CreateForm() {
  const { CreateCashRegisters, creatingCashRegister, cashRegisters } =
    useCashRegisters();
  const { handleSubmit, register } = useForm();
  const { account } = useAccount();
  const { theme } = useTheme();
  const { push } = useRouter();

  const handleCreate = handleSubmit(async (data) => {
    if (account === undefined) return;
    if (account?.suscription === "free") {
      if (cashRegisters.boxes.docs?.length! >= PlanFree.cash_register) {
        toast.info("Upgrade your pro subscription", {
          cancel: {
            label: "Close",
          },
          description:
            "You have reached the limit of cash registers to have more cash registers improve your plan",
        });
        push("/cash_registers");
        return;
      }
    }
    await CreateCashRegisters({ name: data.name, code: data.code });
    push("/cash_registers");
  });

  return (
    <div className={`body-${theme}-3 p-3`}>
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl font-black tracking-tighter">
            Create Cash Register
          </CardTitle>
          <CardDescription>
            They will help you have better control of your business sales
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleCreate} className="flex flex-col gap-5">
            <div className="w-full">
              <Label>
                Name
                <span className="opacity-70 text-red-500">*</span>
              </Label>
              <Input
                autoFocus
                type="text"
                {...register("name", { required: true })}
              />
            </div>
            <div className="w-full">
              <Label>
                Code
                <span className="opacity-70 text-red-500">*</span>
              </Label>
              <Input
                autoFocus
                type="text"
                {...register("code", { required: true })}
              />
            </div>
            <div className="flex justify-between">
              <Button type="button" variant="destructive" asChild>
                <Link href={`/cash_registers`}>Cancel</Link>
              </Button>
              <ButtonLoader
                isLoading={creatingCashRegister}
                baseText="Create"
                loadingText="Creating"
              />
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
