"use client";

import Link from "next/link";
import { Button, Render } from "@/components";
import { ArrowRight, Folder, Loader, Loader2, Settings } from "lucide-react";
import { ModalCreateFolder } from "./modal-create-folder";
import {
  useDictionary,
  useFolder,
  useInventory,
  useInventoryFolders,
} from "@/contexts";
import { motion } from "framer-motion";
import { useDocumentTitle } from "usehooks-ts";
import { useOpenFolder } from "../context/seleted-folder";
import { ModalFolders } from "./modal-folders";
import { useParams } from "next/navigation";

export function AboutInventory() {
  const { recentFolders, dataFolders } = useInventoryFolders();
  const { inventory } = useInventory();
  const { openAFolder, openFolder, isOpen, closeAFolder } = useOpenFolder();
  const { folder } = useFolder();
  const { lang } = useDictionary();
  const { inventory_id }: { inventory_id: string } = useParams();

  useDocumentTitle(`${inventory?.name} - Inventory | POS - Mart`);

  return (
    <nav className="flex sticky top-16 h-fit max-md:hidden gap-3 w-full max-w-[300px] flex-col">
      <div className="flex flex-col gap-3 transition-all">
        <div className="flex z-10 sticky top-16 flex-col pt-6 bg-background gap-3">
          <motion.div
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="flex flex-col gap-1"
          >
            <Link
              href={`/${lang}/inventory/${inventory_id}/settings`}
              className="flex transition-colors cursor-pointer gap-1 items-center text-neutral-500 hover:text-current text-sm w-fit"
            >
              <Settings className="icon" />
              Settings
            </Link>
            <div className="flex flex-col w-full overflow-hidden  items-start">
              <h1 className="break-words w-full">{inventory?.name}</h1>
              <p className="text-sm break-words w-full text-neutral-500">
                {inventory?.description ?? "No description"}
              </p>
            </div>
          </motion.div>
          <div className="flex justify-between">
            <ModalFolders>
              <Button
                variant="outline"
                className="w-full border-r-0 rounded-none rounded-tl-md rounded-bl-md shadow-none"
              >
                Folders
              </Button>
            </ModalFolders>
            <ModalCreateFolder />
          </div>
        </div>
        <div className="flex flex-col gap-3 w-full">
          <div className="flex flex-col gap-1 w-full">
            <span className="text-sm font-medium">Recent activity</span>
            <Render condition={dataFolders?.folders.totalDocs === 0}>
              <span className="border rounded-md border-dotted flex items-center justify-center text-sm text-neutral-500 p-5">
                There is no recent activity
              </span>
            </Render>
            {recentFolders?.map(({ uuid, name }) => {
              return (
                <Button
                  onClick={() => {
                    if (folder === undefined) return;
                    if (openFolder === uuid) {
                      if (isOpen) closeAFolder();
                      else openAFolder(uuid);
                      return;
                    }
                    openAFolder(uuid);
                  }}
                  key={uuid}
                  variant={"ghost"}
                  className="flex items-center px-2 justify-start gap-1"
                >
                  <Render
                    condition={openFolder === uuid}
                    failed={
                      <Folder className="icon fill-yellow-500/50 text-yellow-500 dark:text-yellow-300 dark:fill-yellow-500" />
                    }
                  >
                    <Render
                      condition={folder !== undefined}
                      failed={<Loader2 className="icon animate-spin" />}
                    >
                      <motion.span
                        initial={{ x: -10, opacity: 0, scale: 0 }}
                        animate={{ x: 0, opacity: 1, scale: 1 }}
                      >
                        <ArrowRight className="icon" />
                      </motion.span>
                    </Render>
                  </Render>
                  <span className="w-[250px] text-start overflow-hidden text-ellipsis">
                    {name}
                  </span>
                </Button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
