"use client";
import { Header, Navigation } from "@/Patterns";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { usePathname } from "next/navigation";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useAccount } from "@/hooks";
import { useForm } from "react-hook-form";
import { useCudsInventory, useInventories } from "@/context-mart";
import { PlanFree } from "@/subscriptionPlans";
import { toast } from "sonner";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { ButtonLoader } from "@/components/ButtonLoader";

export function PanelInventories() {
  const pn = usePathname();
  const { updateInventories, dataInventories } = useInventories();
  const { CreateInventory, creatingInventory } = useCudsInventory();
  const { register, handleSubmit, reset } = useForm();
  const { account } = useAccount();

  return (
    (pn === "/inventories" || pn === "/inventories/search") && (
      <div className="pt-3">
        <Header
          title="Inventories"
          action={
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="secondary" className="flex gap-1" size="xs">
                  <Plus className="w-4 h-4" />
                  <span>Create Inventory</span>
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle className="text-2xl font-bold">
                    Create Inventory
                  </SheetTitle>
                  <SheetDescription>
                    The Inventory will help you have a better order in your
                    products
                  </SheetDescription>
                </SheetHeader>
                <form
                  onSubmit={handleSubmit(async (data) => {
                    if (account === undefined) return;
                    if (account?.suscription === "free") {
                      if (dataInventories?.totalDocs! >= PlanFree.inventories) {
                        toast.warning("Upgrade your pro subscription", {
                          cancel: {
                            label: "Close",
                          },

                          description: `You have reached the limit. The maximum inventories you can create is ${PlanFree.inventories}`,
                          important: true,
                        });
                        return;
                      }
                    }
                    await CreateInventory({
                      name: data.name,
                      description: data.description,
                    });
                    updateInventories();
                    reset();
                  })}
                  className="flex flex-col gap-1 py-3"
                >
                  <div className="w-full">
                    <Label>
                      Name
                      <span className="opacity-70 text-red-500">*</span>
                    </Label>
                    <Input
                      type="text"
                      {...register("name", { required: true })}
                    />
                  </div>
                  <div className="w-full">
                    <Label>Description</Label>
                    <Input type="text" {...register("description")} />
                  </div>
                  <SheetFooter>
                    <SheetClose asChild>
                      <ButtonLoader
                        type="submit"
                        isLoading={creatingInventory}
                        baseText="Create"
                        loadingText="Creating"
                      />
                    </SheetClose>
                  </SheetFooter>
                </form>
              </SheetContent>
            </Sheet>
          }
          back="/"
        />
        <Navigation
          buttons={[
            {
              text: "Inventories",
              href: "/inventories",
              queryKey: {
                ip: dataInventories?.page ?? "1",
              },
            },
            {
              text: "Search",
              href: `/inventories/search`,
              queryKey: {
                ip: dataInventories?.page ?? "1",
              },
            },
          ]}
          point={{ show: true, animation: false }}
        />
      </div>
    )
  );
}
