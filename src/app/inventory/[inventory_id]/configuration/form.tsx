/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import { ButtonLoader } from "@/components/ButtonLoader";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useInventory } from "@/hooks";
import { TypeInput, TypeInventory } from "@/types";
import { useParams } from "next/navigation";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

interface PropsFormEditInventory {
  inventory: TypeInventory | undefined;
}

const Inputs: TypeInput[][] = [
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

export function FormEditInventory({ inventory }: PropsFormEditInventory) {
  const { updateDataInventory, updatingInventory } = useInventory();
  const { handleSubmit, register, setValue } = useForm();
  const params = useParams();

  const handleUpdateInventory = handleSubmit(async (data) => {
    await updateDataInventory({
      name: String(data.name),
      description: String(data.description),
      uuid: String(params.inventory_id),
    });
  });

  useEffect(() => {
    setValue("name", inventory?.name);
    setValue("description", inventory?.description);
  }, [inventory]);

  return (
    <form
      onSubmit={handleUpdateInventory}
      className="w-full flex flex-col px-3 gap-3 justify-center"
    >
      {Inputs.map((inp, i) => {
        return (
          <div key={i} className="flex-col flex gap-2">
            {i === 0 && <h2 className="text-neutral-500">Edit</h2>}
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
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
      <div>
        <ButtonLoader
          isLoading={updatingInventory}
          baseText="Save Changes"
          loadingText="Saving"
        />
      </div>
    </form>
  );
}
