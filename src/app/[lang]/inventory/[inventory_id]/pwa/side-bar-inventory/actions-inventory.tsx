"use client";

import Link from "next/link";
import { Button } from "@/components";
import { useParams } from "next/navigation";
import { FolderPlus, Folders, Settings } from "lucide-react";
import { useOpenFolder } from "../../context/seleted-folder";

export function ActionsInventory() {
  const { closeAFolder } = useOpenFolder();
  const { inventory_id, lang }: { lang: string; inventory_id: string } =
    useParams();

  const className = "border flex justify-start items-center gap-1 w-full";

  return (
    <div className="w-full flex flex-col gap-3">
      <Button variant="secondary" className={className} asChild>
        <Link href={`/${lang}/inventory/${inventory_id}/settings`}>
          <Settings className="icon" />
          Settings inventory
        </Link>
      </Button>
      <Button onClick={closeAFolder} variant="secondary" className={className}>
        <Folders className="icon" />
        See all folders
      </Button>
      <Button variant="secondary" className={className}>
        <FolderPlus className="icon" />
        Create a new folder
      </Button>
    </div>
  );
}
