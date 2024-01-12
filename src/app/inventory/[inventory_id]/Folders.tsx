"use client";

import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Folder } from "lucide-react";
import { useParams, useRouter } from "next/navigation";

export function Folders({ folders }: { folders: any }) {
  const { push } = useRouter();
  const params = useParams();

  return (
    <div className="p-3 w-full">
      <div className="w-full">
        <h2 className="text-2xl font-semibold pb-3">Folders</h2>
      </div>
      <ScrollArea className="h-[300px]">
        {folders?.length === 0 ? (
          <p className="w-full h-[300px] flex items-center justify-center text-neutral-500">
            No Folders
          </p>
        ) : (
          folders.map((folder: any, i: any) => {
            return (
              <Button
                onClick={() => {
                  push(
                    `/inventory/${params.inventory_id}/folder/${folder.uuid}`
                  );
                }}
                variant="ghost"
                className="w-full flex justify-start gap-1 items-center"
                key={i}
              >
                <div className="flex items-center w-full justify-start gap-2">
                  <div className="flex items-center justify-center text-neutral-500">
                    <Folder className="text-black fill-black dark:fill-white dark:text-white" />
                  </div>
                  <p>{folder.name}</p>
                </div>
                <div></div>
              </Button>
            );
          })
        )}
      </ScrollArea>
    </div>
  );
}
