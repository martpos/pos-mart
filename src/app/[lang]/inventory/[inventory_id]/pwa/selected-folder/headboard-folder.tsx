"use client";

import Link from "next/link";
import { Button, H3 } from "@/components";
import { useFolder } from "@/contexts";
import { FolderOpen } from "lucide-react";
import { useOpenFolder } from "../../context/seleted-folder";
import { useParams } from "next/navigation";

export function HeadBoardFolder() {
  const { closeAFolder } = useOpenFolder();
  const { folder } = useFolder();
  const { inventory_id, lang }: { lang: string; inventory_id: string } =
    useParams();

  return (
    <header className="flex max-lg:flex-col gap-3 justify-between items-start">
      <div className="flex flex-col justify-start">
        <H3 className="flex items-center">
          <FolderOpen className="stroke-1 fill-yellow-500/50  text-yellow-500 dark:text-yellow-300 dark:fill-yellow-500" />
          <span className="max-lg:max-w-[300px] overflow-hidden text-ellipsis">
            {folder?.name}
          </span>
        </H3>
        <p className="text-sm text-ellipsis overflow-hidden max-lg:max-w-[250px] lg:max-w-[500px] h-[14px] text-neutral-500">
          {folder?.description ?? "No description"}
        </p>
      </div>
      <div className="flex gap-3 max-lg:w-full max-sm:flex-col lg:items-center">
        <Button variant="secondary" className="border md:hidden" asChild>
          <Link
            href={`/${lang}/inventory/${inventory_id}/settings`}
            className="flex gap-1 items-center"
          >
            Settings Inventory
          </Link>
        </Button>
        <Button variant="secondary" className="border">
          Edit folder
        </Button>
        <Button onClick={closeAFolder} variant="default">
          Close folder
        </Button>
      </div>
    </header>
  );
}
