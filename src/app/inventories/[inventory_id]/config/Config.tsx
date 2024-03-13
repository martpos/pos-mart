/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import Image from "next/image";
import {
  useGetAInventory,
  useFolder,
  useInventory as useInventoryContext,
  useLanguage,
  useProduct,
  useGetFoldersInventory,
} from "@/hooks";
import { Button } from "@/components/ui/button";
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
import {
  HeaderSkeleton,
  InfoBox,
  NavigationSkeleton,
  Section,
} from "@/Patterns";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useInventories, useInventory } from "@/context-mart";
import { Validator } from "@/components/Validator";
import { GettingInventory } from "../desing";

export function Config() {
  const { DeleteInventory } = useInventoryContext();
  const { dataInventory, inventory } = useInventory();
  const { DeleteInventoryFolder } = useFolder();
  const { DeleteInventoryProduct } = useProduct();
  const { push } = useRouter();
  const params: any = useParams();
  const { tl } = useLanguage();
  const { path } = tl({ path: "page.inventories.inventory_id.config" });
  const ce = tl({ path: `${path}.card_elimination` });
  const { updateInventories } = useInventories();

  const handleDeleteInventory = async (inventory_id: string) => {
    await DeleteInventoryProduct(inventory_id);
    await DeleteInventoryFolder(inventory_id);
    await DeleteInventory(inventory_id);
    updateInventories();
  };

  if (!dataInventory) {
    return (
      <>
        <InfoBox loading>Getting inventory. Please wait</InfoBox>
      </>
    );
  }

  return (
    <div className="">
      <Validator
        isValid={dataInventory !== undefined}
        error={<GettingInventory />}
      >
        <Section
          title="Privacy & Security"
          description="The security of your data comes first"
        >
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
              <p className="text-sm font-medium leading-none">Inventory</p>
              <p className="text-sm opacity-90" translate="no">
                Private
              </p>
            </div>
            <Switch disabled checked />
          </div>
        </Section>
        <Section
          title="Inventory Id"
          description="Used to perform important actions on inventory."
        >
          <Badge
            variant="outline"
            className="flex font-normal p-0 items-center gap-3 justify-between w-full h-10 rounded-md"
          >
            <div className="flex items-center w-full">
              <input
                value={inventory?.uuid}
                autoFocus={false}
                className="pl-3 bg-transparent text-sm w-full focus:outline-none"
                placeholder="Search an inventory, folder and producto"
                type="text"
              />
            </div>
            <div className="flex items-center ">
              <Separator orientation="vertical" className="h-10 mr-3" />
              <Button
                onClick={() => {
                  navigator.clipboard.writeText(
                    inventory?.uuid ?? "Inventory ID"
                  );
                  toast.success("Inventory id copied successfully");
                }}
                className="mr-3 flex items-center gap-1"
                size="xs"
                variant="secondary"
              >
                <span>Copy</span>
              </Button>
            </div>
          </Badge>
        </Section>
        <Section
          title="Elimination area"
          description="The actions you take in this area are not reversible, please continue with caution."
          variant="secondary"
        >
          <div className="flex flex-col gap-5">
            <div className=" flex items-center space-x-4">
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
                  <Button className="flex gap-1 items-center" variant="default">
                    <span>Delete Inventory</span>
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
            <div className=" flex items-center space-x-4">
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
                  <Button className="flex gap-1 items-center" variant="default">
                    <span>Delete Content</span>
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
          </div>
        </Section>
      </Validator>
    </div>
  );
}
