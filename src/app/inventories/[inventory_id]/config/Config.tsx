/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { ActionPanel } from "@/components/ActionPanel";
import {
  FetchingInventoryById,
  useFolder,
  useInventory,
  useLanguage,
  useProduct,
} from "@/hooks";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { ButtonLoader } from "@/components/ButtonLoader";
import { Copy } from "lucide-react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useParams, useRouter } from "next/navigation";
import { Switch } from "@/components/ui/switch";
import Image from "next/image";

export function Config() {
  const { updateDataInventory, updatingInventory, DeleteInventory } =
    useInventory();
  const { DeleteInventoryFolder } = useFolder();
  const { DeleteInventoryProduct } = useProduct();
  const { inventory, refreshInventory } = FetchingInventoryById();
  const { handleSubmit, register, setValue } = useForm();
  const { push } = useRouter();
  const params: any = useParams();
  const { tl } = useLanguage();

  const { path } = tl({ path: "page.inventories.inventory_id.config" });
  const ap = tl({ path: `${path}.action_panel` });
  const cei = tl({ path: `${path}.card_edit_inventory` });
  const cp = tl({ path: `${path}.card_privacy` });
  const cii = tl({ path: `${path}.card_inventory_id` });
  const ce = tl({ path: `${path}.card_elimination` });

  const handleDeleteInventory = async (inventory_id: string) => {
    await DeleteInventoryProduct(inventory_id);
    await DeleteInventoryFolder(inventory_id);
    await DeleteInventory(inventory_id);
  };

  useEffect(() => {
    setValue("name", inventory?.name);
    setValue("description", inventory?.description);
  }, [inventory]);

  const handleUpdateInventory = handleSubmit(async (data) => {
    await updateDataInventory({
      name: String(data.name),
      description: String(data.description),
      uuid: String(params.inventory_id),
    });
    refreshInventory();
  });

  return (
    <div className="flex flex-col gap-3">
      <ActionPanel
        title={`${ap.t("title")} ${inventory?.name ?? "..."}`}
        description={ap.t("description")}
        preferences={{
          buttonBack: {
            render: true,
            route: `/inventories/${params.inventory_id}`,
            text: ap.t("btn_back"),
          },
          viewKeaworks: true,
        }}
        keaworks={[
          { text: ap.t("keaworks.1") },
          { text: inventory?.name ?? "..." },
        ]}
      />
      <Card className="mx-3">
        <CardHeader>
          <CardTitle>{cei.t("title")}</CardTitle>
          <CardDescription>{cei.t("description")}</CardDescription>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={handleUpdateInventory}
            className="flex flex-col gap-5"
          >
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="name">
                {cei.t("inputs.name")}
                <span className="text-red-500">*</span>
              </Label>
              <Input
                placeholder="Name of your inventory"
                {...register("name", {
                  required: true,
                })}
              />
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="name">{cei.t("inputs.description.value")}</Label>
              <Input
                placeholder={cei.t("inputs.description.placeholder")}
                {...register("description")}
              />
            </div>
            <div className="w-full flex items-center justify-end">
              <ButtonLoader
                isLoading={updatingInventory}
                baseText={cei.t("btn_submit.default")}
                loadingText={cei.t("btn_submit.loading")}
              />
            </div>
          </form>
        </CardContent>
      </Card>
      <Card className="mx-3">
        <CardHeader>
          <CardTitle>{cp.t("title")}</CardTitle>
          <CardDescription>{cp.t("description")}</CardDescription>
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
                priority={true}
              />
            </div>
            <div className="flex-1 space-y-1">
              <p className="text-sm font-medium leading-none">
                {cp.t("options.1.title")}
              </p>
              <p className="text-sm text-muted-foreground" translate="no">
                {cp.t("options.1.description")}
              </p>
            </div>
            <Switch disabled checked />
          </div>
        </CardContent>
      </Card>
      <Card className="mx-3">
        <CardHeader>
          <CardTitle>{cii.t("title")}</CardTitle>
          <CardDescription>{cii.t("description")}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-5">
            <Input placeholder="Unique id" value={inventory?.uuid} />
            <Button
              onClick={() => {
                navigator.clipboard.writeText(
                  inventory?.uuid ?? "Inventory ID"
                );
                toast.success("Inventory id copied successfully", {
                  position: "top-right",
                });
              }}
              className="w-[45px] h-[40px]"
              size="icon"
              variant="secondary"
            >
              <Copy size={16} />
            </Button>
          </div>
        </CardContent>
      </Card>
      <Card className="mx-3 border-red-500">
        <CardHeader>
          <CardTitle>{ce.t("title")}</CardTitle>
          <CardDescription>{ce.t("description")}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <div className=" flex items-center space-x-4 rounded-md border p-4">
            <div className="flex-1 space-y-1">
              <p className="text-sm font-medium leading-none">
                {ce.t("options.1.title")}
              </p>
              <p className="text-sm text-muted-foreground">
                {ce.t("options.1.description")}
              </p>
            </div>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive">
                  {ce.t("options.1.button")}
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>
                    {ce.t("options.1.alert_dialog.title")}
                  </AlertDialogTitle>
                  <AlertDialogDescription>
                    {ce.t("options.1.alert_dialog.description")}
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>
                    {ce.t("options.1.alert_dialog.btn_no")}
                  </AlertDialogCancel>
                  <AlertDialogAction
                    onClick={() => {
                      handleDeleteInventory(params.inventory_id);
                      push("/inventories");
                    }}
                  >
                    {ce.t("options.1.alert_dialog.btn_yes")}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
          <div className=" flex items-center space-x-4 rounded-md border p-4">
            <div className="flex-1 space-y-1">
              <p className="text-sm font-medium leading-none">
                {ce.t("options.2.title")}
              </p>
              <p className="text-sm text-muted-foreground">
                {ce.t("options.2.description")}
              </p>
            </div>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive">
                  {ce.t("options.2.button")}
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>
                    {ce.t("options.2.alert_dialog.title")}
                  </AlertDialogTitle>
                  <AlertDialogDescription>
                    {ce.t("options.2.alert_dialog.description")}
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>
                    {ce.t("options.2.alert_dialog.btn_no")}
                  </AlertDialogCancel>
                  <AlertDialogAction
                    onClick={async () => {
                      await DeleteInventoryProduct(params.inventory_id);
                      await DeleteInventoryFolder(params.inventory_id);
                    }}
                  >
                    {ce.t("options.2.alert_dialog.btn_yes")}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
