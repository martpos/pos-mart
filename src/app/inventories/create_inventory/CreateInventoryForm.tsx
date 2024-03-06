"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { useAccount, useGetInventories, useInventory } from "@/hooks";
import { ButtonLoader } from "@/components/ButtonLoader";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { useTheme } from "next-themes";
import { PlanFree } from "@/subscriptionPlans";
import { toast } from "sonner";

export function CreateInventoryForm() {
  const { CreateInventory, creatingInventory } = useInventory();
  const { handleSubmit, register } = useForm();
  const { account } = useAccount();
  const { dataInventory } = useGetInventories();
  const { push } = useRouter();
  const { t } = useTranslation("global");
  const { theme } = useTheme();

  const handleCreateInventory = handleSubmit(async (data) => {
    if (account === undefined) return;
    if (account?.suscription === "free") {
      if (dataInventory?.docs?.length! >= PlanFree.inventories) {
        toast.info("Upgrade your pro subscription", {
          cancel: {
            label: "Close",
          },
          description: `You have reached the limit. The maximum inventory you can create is ${PlanFree.inventories}`,
        });
        push("/inventories");
        return;
      }
    }
    await CreateInventory({
      name: data.name,
      description: data.description,
    });
    push("/inventories");
  });

  useEffect(() => {
    document.title = "Create Inventory - Mart";
  }, []);

  return (
    <div className={`body-${theme}-3 p-3`}>
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl font-black tracking-tighter">
            {t("page.inventories.create_inventory.title")}
          </CardTitle>
          <CardDescription>
            {t("page.inventories.create_inventory.description")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={handleCreateInventory}
            className="flex flex-col gap-5"
          >
            <div className="w-full">
              <Label>
                {t("page.inventories.create_inventory.inputs.name")}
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
                {t("page.inventories.create_inventory.inputs.description")}
              </Label>
              <Input type="text" {...register("description")} />
            </div>
            <div className="flex justify-between">
              <Button type="button" variant="destructive" asChild>
                <Link href={`/inventories`}>
                  {t("page.inventories.create_inventory.buttons.cancel")}
                </Link>
              </Button>
              <ButtonLoader
                isLoading={creatingInventory}
                baseText={t("page.inventories.create_inventory.buttons.create")}
                loadingText={t(
                  "page.inventories.create_inventory.buttons.creating"
                )}
              />
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
