"use client";

import Link from "next/link";
import { Button, Render } from "@/components";
import { useParams } from "next/navigation";
import { FolderPlus, Folders, Settings } from "lucide-react";
import { useOpenFolder } from "../../context/seleted-folder";
import { ModalCreateFolder } from "../../components";

export function ActionsInventory() {
  const { closeAFolder, isOpen } = useOpenFolder();
  const { inventory_id, lang }: { lang: string; inventory_id: string } =
    useParams();

  const className = "flex justify-start items-center gap-1 w-full px-2";

  return (
    <div className="w-full flex flex-col gap-1">
      <Button variant="secondary" className={className} asChild>
        <Link href={`/${lang}/inventory/${inventory_id}/settings`}>
          <Settings className="icon" />
          Settings inventory
        </Link>
      </Button>
      <Render condition={isOpen}>
        <Button
          onClick={closeAFolder}
          className={className}
          variant="secondary"
        >
          <Folders className="icon" />
          See all folders
        </Button>
      </Render>
      <ModalCreateFolder>
        <Button variant="secondary" className={className}>
          <FolderPlus className="icon" />
          Create folder
        </Button>
      </ModalCreateFolder>
    </div>
  );
}
