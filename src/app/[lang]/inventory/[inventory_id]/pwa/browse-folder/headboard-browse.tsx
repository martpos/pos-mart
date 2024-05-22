"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  H3,
} from "@/components";
import { useInventory } from "@/contexts";
import { Box, ChevronDown, ChevronRight, Settings } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function HeadboardBrowse() {
  const { inventory } = useInventory();
  const { lang, inventory_id }: { lang: string; inventory_id: string } =
    useParams();

  const BreadcrumbInventory = (
    <div className="flex gap-1 items-center lg:hidden">
      <Box className="stroke-1 w-5 h-5" />
      <ChevronRight className="icon text-neutral-500" />
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <div className="flex gap-1 items-center cursor-pointer">
            <span className="text-neutral-500 text-sm">{inventory?.name}</span>
            <ChevronDown className="icon text-neutral-500" />
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuItem asChild className="flex items-center gap-1">
            <Link
              href={`/${lang}/inventory/${inventory_id}/settings`}
              className="flex gap-1 items-center"
            >
              <Settings className="icon" />
              <span>Settings Inventory</span>
            </Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );

  return (
    <header className="flex flex-col gap-2 w-full justify-between items-start">
      {BreadcrumbInventory}
      <div className="flex flex-col justify-start">
        <H3 className="flex items-center">
          <span>Browse this inventory</span>
        </H3>
        <p className="text-sm h-[14px] text-neutral-500">
          Open a folder to see its contents
        </p>
      </div>
    </header>
  );
}
