/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import { ActionPanel, ActionPanelSkeleton } from "@/components/ActionPanel";
import { ButtonLoader } from "@/components/ButtonLoader";
import { LayoutPage } from "@/components/LayoutPage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useFolder } from "@/hooks";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

export default function Page({ params }: any) {
  const { EditFolder, SearchAFolder, updatingFolder } = useFolder();
  const [folder, setFolder] = useState<any>();
  const { data: session }: any = useSession();
  const { handleSubmit, register, setValue } = useForm();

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

  useEffect(() => {
    setValue("name", folder?.name);
    setValue("description", folder?.description);
  }, [folder]);

  useEffect(() => {
    async function name() {
      const folder = await SearchAFolder(params.folder_id);
      setFolder(folder.data);
    }
    if (session?.user !== undefined) {
      name();
    }
  }, [session?.user?._id, session?.user?.id, EditFolder]);

  return (
    <LayoutPage>
      {folder !== undefined ? (
        <ActionPanel
          preferences={{
            buttonBack: {
              render: true,
              route: `/inventory/${params.inventory_id}/folder/${params.folder_id}`,
              text: `Back to ${folder?.name}`,
            },
            iconTitle: {
              render: true,
              icon: "Folder",
              fill: true,
            },
            viewKeaworks: true,
          }}
          title={`Edit the folder ${folder?.name}`}
          description="Edit the name and description of the folder according to your preferences and tastes."
          keaworks={[{ text: "Name" }, { text: "Description" }]}
        />
      ) : (
        <ActionPanelSkeleton />
      )}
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
        className="w-full max-w-[730px] px-3 py-4 flex flex-col gap-5"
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
                          isLoading={updatingFolder}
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
      <div className="px-3 flex flex-col gap-3 py-3">
        <h2 className="text-neutral-500">
          Deleted Folder: This action is irreversible. By deleting this Folder,
          you will not You will be able to recover its content once it has been
          deleted.
        </h2>
        <div>
          <Button variant="destructive">Delete Inventory</Button>
        </div>
      </div>
    </LayoutPage>
  );
}
