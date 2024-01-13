"use client";

import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { GetFoldersInventory } from "@/hooks";
import { TypeFetchFolders, TypeFolder } from "@/types/folder";
import {
  ArrowUpRight,
  Folder,
  Fullscreen,
  Maximize,
  MoreVertical,
  Spade,
} from "lucide-react";
import { useParams, useRouter } from "next/navigation";

interface Props {
  folders: TypeFolder[];
  dataFolders: TypeFetchFolders | undefined;
}

export function Folders({ folders, dataFolders }: Props) {
  const { push } = useRouter();
  const params = useParams();

  return (
    <div className="p-3 w-full">
      <div className="w-full pb-3 flex justify-between items-center">
        <h2 className="text-2xl text-neutral-500">Folders</h2>
      </div>
      <ScrollArea className="h-[300px]">
        {dataFolders?.totalDocs === 0 ? (
          <p className="w-full h-[300px] flex items-center justify-center text-neutral-500">
            No Folders
          </p>
        ) : (
          folders !== undefined &&
          folders.map((folder: any, i: any) => {
            return (
              <>
                <Button
                  className=" w-full flex items-center my-1"
                  key={i}
                  variant="ghost"
                  onClick={() => {
                    push(
                      `/inventory/${params.inventory_id}/folder/${folder.uuid}`
                    );
                  }}
                >
                  <div className="w-full flex justify-start gap-1 items-center">
                    <div className="flex items-center w-full justify-start gap-2">
                      <div className="flex items-center justify-center text-neutral-500">
                        <Folder className="text-amber-500 fill-amber-500" />
                      </div>
                      <p>{folder.name}</p>
                    </div>
                  </div>
                  <div className="w-[40px] h-[40px] flex justify-center items-center text-neutral-500">
                    <MoreVertical />
                  </div>
                </Button>
                <Separator />
              </>
            );
          })
        )}
      </ScrollArea>
    </div>
  );
}
