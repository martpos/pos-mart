"use client";

import Link from "next/link";
import { Button, Card, CardHeader, CardTitle } from "@/components";
import { useInventoryFolders } from "@/contexts";
import { Folders, Settings } from "lucide-react";
import { useParams } from "next/navigation";
import { useOpenFolder } from "../../context/seleted-folder";

export function ActionsInventory() {
  const { closeAFolder, isOpen } = useOpenFolder();
  const { dataFolders } = useInventoryFolders();
  const className = "flex items-center justify-start gap-1 w-full";
  const { lang, inventory_id }: { lang: string; inventory_id: string } =
    useParams();

  return (
    <div className="w-full flex flex-col gap-2">
      <div className="w-full flex flex-col gap-1">
        <Card className="shadow-none bg-muted border-none w-full">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-sm font-normal">Folders</CardTitle>
            <span className="font-semibold pr-3">
              {dataFolders?.folders.totalDocs ?? 0}
            </span>
          </CardHeader>
        </Card>
        <Card className="shadow-none bg-muted border-none w-full">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-sm font-normal">
              Products <span className="opacity-50">(coming soon)</span>
            </CardTitle>
            <span className="font-semibold pr-3 opacity-0">
              {dataFolders?.folders.totalDocs ?? 0}
            </span>
          </CardHeader>
        </Card>
      </div>
      <div className="w-full flex flex-col gap-1">
        <Button
          onClick={closeAFolder}
          className={className}
          variant={!isOpen ? "secondary" : "ghost"}
        >
          <Folders className="icon" />
          <span>See all folders</span>
        </Button>
        <Button variant="ghost" className={className} asChild>
          <Link href={`/${lang}/inventory/${inventory_id}/settings`}>
            <Settings className="icon" />
            Settings
          </Link>
        </Button>
      </div>
    </div>
  );
}
