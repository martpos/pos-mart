"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { GetFoldersInventory } from "@/hooks";
import { TypeFetchFolders, TypeFolder } from "@/types/folder";
import {
  ArrowUpRight,
  Folder,
  Fullscreen,
  Info,
  Maximize,
  MoreHorizontal,
  MoreVertical,
  Spade,
} from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface Props {
  folders: TypeFolder[];
  dataFolders: TypeFetchFolders | undefined;
}

export function Folders({ folders, dataFolders }: Props) {
  const { push } = useRouter();
  const params = useParams();

  return (
    <div className="px-3 w-full">
      <Alert>
        <AlertTitle>Note</AlertTitle>
        <AlertDescription>
          Folders optimize the organization of products in inventories,
          facilitating access and efficient classification for more effective
          control.
        </AlertDescription>
      </Alert>
      <div className="w-full py-3 flex justify-between items-center gap-3">
        <Input placeholder="Search" />
        <Button variant="secondary">See all folders</Button>
      </div>
      <ScrollArea className="h-[500px]">
        {dataFolders?.totalDocs === 0 ? (
          <div className="w-full h-[350px] gap-3 flex flex-col items-center justify-center ">
            <p className=" text-center w-[80%] flex items-center justify-center text-neutral-500">
              You have not created folders in this inventory yet, but you can do
              so now by creating your first folder here.
            </p>
          </div>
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
                    <MoreHorizontal />
                  </div>
                </Button>
                <Separator />
              </>
            );
          })
        )}
      </ScrollArea>
      <div className="h-[50px] items-center py-3 flex justify-between">
        <p className="text-neutral-500 text-sm">Page 1 of 3</p>
        <div className="flex gap-3 h-full items-center">
          <Button variant="outline" size="sm">
            Back
          </Button>
          <Button variant="outline" size="sm">
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
