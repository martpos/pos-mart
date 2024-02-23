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
import { useFolder } from "@/hooks";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";

export function CreateFolderForm() {
  const { handleSubmit, register } = useForm();
  const { CreateFolder, creatingFolder } = useFolder();
  const { push } = useRouter();
  const params: any = useParams();

  useEffect(() => {
    document.title = "Create Folder - Mart";
  }, []);

  return (
    <Card className="mx-3 mt-3">
      <CardHeader>
        <CardTitle>Create Folder</CardTitle>
        <CardDescription>
          Folders work to have better organization of your products, give them a
          good name.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={handleSubmit(async (data) => {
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
              Folder name <span className="opacity-70 text-red-500">*</span>
            </Label>
            <Input
              autoFocus
              type="text"
              {...register("name", { required: true })}
            />
          </div>
          <div className="w-full">
            <Label>
              Folder description <span className="opacity-70">(optional)</span>
            </Label>
            <Input type="text" {...register("description")} />
          </div>
          <div className="flex justify-between">
            <Button type="button" variant="destructive" asChild>
              <Link href={`/inventories/${params.inventory_id}`}>Cancel</Link>
            </Button>
            <ButtonLoader
              isLoading={creatingFolder}
              baseText="Create"
              loadingText="Creating"
            />
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
