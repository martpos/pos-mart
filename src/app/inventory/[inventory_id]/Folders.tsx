"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { TypeFetchFolders, TypeFolder } from "@/types/folder";
import { Folder, MoreHorizontal } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface Props {
  folders: TypeFolder[];
  dataFolders: TypeFetchFolders | undefined;
}

export function Folders({ folders, dataFolders }: Props) {
  const { push } = useRouter();
  const params = useParams();

  return (
    <div className="px-3 w-full">
      <Accordion type="single" collapsible>
        <AccordionItem value="item-1">
          <AccordionTrigger>Note</AccordionTrigger>
          <AccordionContent>
            Folders optimize the organization of products in inventories,
            facilitating access and efficient classification for more effective
            control.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      <div className="w-full py-3 flex justify-between items-center gap-3">
        <Input placeholder="Search" />
        <Button asChild>
          <Link href={`/inventory/${params?.inventory_id}/folder/new`}>
            Create Folder
          </Link>
        </Button>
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
              <div key={i} className="flex flex-col">
                <Button
                  className=" w-full flex items-center my-1"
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
                        <Folder className="text-amber-500 fill-amber-500 dark:text-amber-400 dark:fill-amber-400" />
                      </div>
                      <p>{folder.name}</p>
                    </div>
                  </div>
                  <div className="w-[40px] h-[40px] flex justify-center items-center text-neutral-500">
                    <MoreHorizontal />
                  </div>
                </Button>
                {<Separator />}
              </div>
            );
          })
        )}
      </ScrollArea>
    </div>
  );
}
