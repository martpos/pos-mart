"use client";

import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  Label,
} from "@/components";
import { useInventories } from "@/contexts";
import { TextColor } from "mart-next";
import { PackagePlus } from "lucide-react";
import { useForm } from "react-hook-form";

export function ModalCreateInventory() {
  const { register, handleSubmit, reset } = useForm();
  const { createInventory } = useInventories();

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="w-fit">Create Inventory</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>New Inventory</DialogTitle>
          <DialogDescription>
            A new inventory can help you store new products, have better order
            and expand your possibilities
          </DialogDescription>
        </DialogHeader>
        <form
          onSubmit={handleSubmit(async (data) => {
            await createInventory({
              name: data.name,
              description: data.description,
            });
            reset();
          })}
          className="flex flex-col gap-10"
        >
          <div className="flex flex-col gap-3">
            <div>
              <Label>Name {TextColor("*", "red")}</Label>
              <Input
                {...register("name", {
                  maxLength: 55,
                  required: true,
                })}
                placeholder="Enter a precise and descriptive name"
              />
            </div>
            <div>
              <Label>Description</Label>
              <Input
                {...register("description", {
                  maxLength: 120,
                })}
                placeholder="Describe your inventory"
              />
            </div>
          </div>
          <div className="flex gap-3 w-full justify-between">
            <DialogClose asChild>
              <Button className="w-full" type="button" variant="outline">
                Cancel
              </Button>
            </DialogClose>
            <DialogClose asChild>
              <Button className="w-full flex items-center gap-1" type="submit">
                <PackagePlus className="icon" />
                <span>Create</span>
              </Button>
            </DialogClose>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
