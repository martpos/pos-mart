"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ButtonLoader } from "@/components/ButtonLoader";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import {
  useAccount,
  useFolder,
  useGetAFolder,
  useGetFoldersInventory,
} from "@/hooks";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useTheme } from "next-themes";
import { PlanFree } from "@/subscriptionPlans";
import { toast } from "sonner";

export function CreateFolderForm() {
  const { handleSubmit, register } = useForm();
  const { CreateFolder, creatingFolder } = useFolder();
  const { push } = useRouter();
  const params: any = useParams();
  const { t } = useTranslation("global");
  const { theme } = useTheme();
  const { account } = useAccount();
  const { dataFolders } = useGetFoldersInventory();

  useEffect(() => {
    document.title = "Create Folder - Mart";
  }, []);

  return (
    <div className={`body-${theme}-3 p-3`}>
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl font-black tracking-tighter">
            {t("page.inventories.inventory_id.create_folder.title")}
          </CardTitle>
          <CardDescription>
            {t("page.inventories.inventory_id.create_folder.description")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={handleSubmit(async (data) => {
              if (account === undefined) return;
              if (account?.suscription === "free") {
                if (dataFolders?.docs?.length! >= PlanFree.inventories) {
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
              await CreateFolder({
                name: data.name,
                description: data.description,
                inventory_id: String(params.inventory_id),
              });
              push(`/inventories/${params.inventory_id}`);
            })}
            className="flex flex-col gap-5"
          >
            <div className="w-full">
              <Label>
                {t("page.inventories.inventory_id.create_folder.inputs.name")}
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
                {t(
                  "page.inventories.inventory_id.create_folder.inputs.description"
                )}
              </Label>
              <Input type="text" {...register("description")} />
            </div>
            <div className="flex justify-between">
              <Button type="button" variant="destructive" asChild>
                <Link href={`/inventories/${params.inventory_id}`}>
                  {t(
                    "page.inventories.inventory_id.create_folder.buttons.cancel"
                  )}
                </Link>
              </Button>
              <ButtonLoader
                isLoading={creatingFolder}
                baseText={t(
                  "page.inventories.inventory_id.create_folder.buttons.create"
                )}
                loadingText={t(
                  "page.inventories.inventory_id.create_folder.buttons.creating"
                )}
              />
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
