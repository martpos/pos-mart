"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TypeFetchFolders, TypeFolder } from "@/types/folder";
import { useParams, useRouter } from "next/navigation";
import { Folder } from "lucide-react";
import Link from "next/link";

interface Props {
  folders: TypeFolder[] | undefined;
  dataFolders: TypeFetchFolders | undefined;
}

export function Folders({ folders, dataFolders }: Props) {
  const { push } = useRouter();
  const params = useParams();

  return (
    <div className="px-3 w-full">
      <div className="w-full py-3 flex justify-between items-center gap-3">
        <Input placeholder="Search in this inventory" />
        <Button asChild>
          <Link href={`/inventory/${params?.inventory_id}/folder/new`}>
            Create Folder
          </Link>
        </Button>
      </div>
      <div className="h-[500px]">
        {dataFolders?.totalDocs === 0 ? (
          <div className="w-full h-[350px] gap-3 flex flex-col items-center justify-center ">
            <p className=" text-center w-[80%] flex items-center justify-center text-neutral-500">
              You have not created folders in this inventory yet, but you can do
              so now by creating your first folder here.
            </p>
          </div>
        ) : (
          folders !== undefined &&
          folders.map((folder: TypeFolder, i: any) => {
            return (
              <Button
                key={i}
                className="w-full flex items-center"
                variant="ghost"
                size="xs"
                onClick={() => {
                  push(
                    `/inventory/${params.inventory_id}/folder/${folder.uuid}`
                  );
                }}
              >
                <div className="flex items-center w-full justify-start gap-2">
                  <Folder
                    size={20}
                    className="text-blue-500 fill-blue-500 dark:text-blue-400 dark:fill-blue-400"
                  />
                  <span>{folder.name}</span>
                </div>
              </Button>
            );
          })
        )}
      </div>
    </div>
  );
}
