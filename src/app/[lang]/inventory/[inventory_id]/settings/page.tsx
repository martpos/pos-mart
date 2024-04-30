"use client";

import Link from "next/link";
import { Button, H1, H3, Input, Label } from "@/components";
import { ArrowLeft } from "lucide-react";
import { TextColor as tc } from "mart-next";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { useDictionary, useInventory } from "@/contexts";

export default function SettingsInventoryPage() {
  const { lang } = useDictionary();
  const { inventory } = useInventory();
  return (
    <div className="w-full flex justify-center">
      <div className="w-full flex gap-2 items-start max-md:flex-col">
        <header className="py-5 z-10 bg-background sticky top-16 h-fit md:max-w-[300px] w-full">
          <Link
            className="flex gap-0 text-neutral-500 hover:text-current justify-start transition-all group w-fit items-center"
            href={`/${lang}/inventory/${inventory?.uuid}`}
          >
            <ArrowLeft className="icon relative right-0 group-hover:right-1 transition-all" />
            <span className="text-sm">Back</span>
          </Link>
          <H1 className="break-words max-w-[1000px] w-full text-wrap">
            Settings Inventory
          </H1>
          <p className="text-neutral-500 w-full max-w-[800px]">
            Any action taken here will be reflected in the{" "}
            <span className="font-semibold">vegetable</span> inventory
          </p>
        </header>
        <article className="py-5 pb-10 flex flex-col gap-10 w-full">
          <section className="flex max-w-[500px] flex-col gap-5 w-full">
            <H3 className="w-full border-b">Edit</H3>
            <div className="flex flex-col gap-3">
              <div className="flex flex-col h-fit">
                <Label>Name {tc("*", "red")} </Label>
                <Input
                  className="shadow-none"
                  placeholder="Name of your inventory"
                />
                <span className="text-xs text-neutral-500">
                  Place a name that adds value to your inventory.
                </span>
              </div>
              <div className="flex flex-col h-fit">
                <Label>Description</Label>
                <Textarea
                  className="max-h-[200px] shadow-none"
                  placeholder="Describe your inventory a little"
                />

                <span className="text-xs text-neutral-500">
                  A good description can help you give a better context to the
                  content of your inventory.
                </span>
              </div>
              <Button className="w-fit border" variant="secondary">
                Save Changes
              </Button>
            </div>
          </section>
          <section className="flex flex-col gap-5 w-full">
            <H3 className="w-full border-b">Settings</H3>
            <div className="items-top flex space-x-2">
              <Checkbox disabled checked id="inventory" />
              <div className="grid gap-1.5 leading-none">
                <label
                  htmlFor="inventory"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Inventory Private
                </label>
                <p className="text-sm text-muted-foreground">
                  The privacy of your data is very important, which is why all
                  the content of this inventory is private, for now this option
                  cannot be changed.
                </p>
              </div>
            </div>
            <div className="items-top flex space-x-2">
              <Checkbox disabled checked id="assignments" />
              <div className="grid gap-1.5 leading-none">
                <label
                  htmlFor="assignments"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Assignments
                </label>
                <p className="text-sm text-muted-foreground">
                  The assignments will help you have better control over your{" "}
                  <Link
                    href=""
                    className="text-blue-500 underline underline-offset-4"
                  >
                    cash registers
                  </Link>{" "}
                  , over what products you can and cannot sell.
                </p>
              </div>
            </div>
          </section>
          <section className="flex flex-col gap-5 w-full">
            <H3 className="w-full border-b">Export Data</H3>
            <div>
              <p className="text-sm text-muted-foreground">
                Export all the information of this inventory in json or excel
                tables
              </p>
              <Button className="w-fit border" variant="secondary">
                Export
              </Button>
            </div>
          </section>
          <section className="flex flex-col gap-5 w-full">
            <H3 className="w-full border-b text-red-500">Delete</H3>
            <div>
              <p className="text-sm text-muted-foreground">
                Continue with caution, any action taken here cannot be
                reversible, once the inventory is deleted you will not be able
                to recover its contents
              </p>
              <Button className="w-fit" variant="destructive">
                Delete Inventory
              </Button>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
