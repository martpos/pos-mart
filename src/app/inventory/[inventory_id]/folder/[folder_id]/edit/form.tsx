/* eslint-disable react-hooks/exhaustive-deps */
import { ButtonLoader } from "@/components/ButtonLoader";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useFolder } from "@/hooks";
import { TypeInput } from "@/types";
import { TypeFolder } from "@/types/folder";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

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

export function FormEditFolder({ folder }: { folder: TypeFolder | undefined }) {
  const { EditFolder, SearchAFolder, updatingFolder } = useFolder();
  const { handleSubmit, register, setValue } = useForm();

  useEffect(() => {
    setValue("name", folder?.name);
    setValue("description", folder?.description);
  }, [folder]);
  return (
    <form
      onSubmit={handleSubmit(async (data) => {
        if (folder !== undefined) {
          await EditFolder({
            name: data.name,
            description: data.description,
            folder_uuid: folder.uuid,
          });
        }
      })}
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
          isLoading={updatingFolder}
          baseText="Save Changes"
          loadingText="Saving"
        />
      </div>
    </form>
  );
}
