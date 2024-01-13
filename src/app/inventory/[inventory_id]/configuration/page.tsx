/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { ActionPanel } from "@/components/ActionPanel";
import { ButtonLoader } from "@/components/ButtonLoader";
import { LayoutPage } from "@/components/LayoutPage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useInventory } from "@/hooks";
import { Loader2 } from "lucide-react";
import { useSession } from "next-auth/react";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function SettingsInventory() {
  const params: any = useParams();
  const { getInventoryById, updateDataInventory, updatingInventory } =
    useInventory();
  const { data: session }: any = useSession();
  const [inventory, setInventory] = useState<any>();
  const [fechDataInventory, setFechDataInventory] = useState<any>();
  const [loadingInventory, setLoadingInventory] = useState(true);
  const { register, handleSubmit, setValue } = useForm();

  type TypeInput = "text" | "password" | "email" | "number";

  interface Input {
    title: string;
    required: boolean;
    type: TypeInput;
    register: string;
  }

  const Inputs: Input[][] = [
    [{ title: "Name", register: "name", required: true, type: "text" }],
    [
      {
        title: "Description",
        register: "description",
        required: false,
        type: "text",
      },
    ],
  ];

  const loadingName = loadingInventory
    ? "Loading..."
    : inventory?.name === ""
    ? "No Name"
    : inventory?.name;

  useEffect(() => {
    setValue("name", inventory?.name);
    setValue("description", inventory?.description);
  }, [inventory]);

  useEffect(() => {
    async function name() {
      const res = await getInventoryById(
        params.inventory_id,
        session?.user?._id ? session?.user?._id : session?.user?.id
      );
      setInventory(res.inventory);
      setFechDataInventory(res);
      setLoadingInventory(false);
    }
    if (session?.user !== undefined) {
      name();
    }
  }, [session?.user?._id, session?.user?.id, updateDataInventory]);

  return (
    <div className="flex flex-col items-center">
      <ActionPanel
        title="Inventory Configuration"
        description="Make the required configurations in the inventory."
        keaworks={[
          { text: loadingName },
          { text: "Name" },
          { text: "Description" },
        ]}
        preferences={{
          buttonBack: {
            render: true,
            route: `/inventory/${params.inventory_id}`,
            text: `Back to ${inventory?.name}`,
          },
          viewKeaworks: true,
        }}
      />
      <LayoutPage>
        <div className="flex-col flex gap-5">
          <form
            onSubmit={handleSubmit(async (data) => {
              if (inventory !== undefined) {
                await updateDataInventory({
                  name: String(data.name),
                  description: String(data.description),
                  uuid: String(params.inventory_id),
                });
              }
            })}
            className="w-full px-3 flex flex-col gap-7"
          >
            {Inputs.map((inp, i) => {
              return (
                <div key={i} className="flex-col flex gap-2">
                  {i === 0 && <h2 className="text-neutral-500">General</h2>}
                  <div className="flex gap-3">
                    {Inputs[i].map((input, i) => {
                      return (
                        <div key={i} className="w-full">
                          <Label>
                            {input.title}{" "}
                            {input.required ? (
                              <span className="opacity-70 text-red-500">*</span>
                            ) : (
                              <span className="opacity-70">(optional)</span>
                            )}
                          </Label>
                          <div className="flex gap-6">
                            <Input
                              type={input.type}
                              {...register(input.register, {
                                required: input.required,
                              })}
                            />
                            <ButtonLoader
                              isLoading={updatingInventory}
                              baseText="Save"
                              loadingText="Saving"
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </form>
          <Separator />
          <div className="px-3 flex flex-col gap-3">
            <h2 className="text-neutral-500">
              Deleted Inventory: This action is irreversible. By deleting this
              inventory, you will not You will be able to recover its content
              once it has been deleted.
            </h2>
            <div>
              <Button variant="destructive">Delete Inventory</Button>
            </div>
          </div>
        </div>
      </LayoutPage>
    </div>
  );
}
