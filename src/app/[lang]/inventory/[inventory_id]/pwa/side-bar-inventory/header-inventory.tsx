"use client";

import Link from "next/link";
import { Button } from "@/components";
import { useInventory } from "@/contexts";
import { useParams } from "next/navigation";
import { ChevronLeft } from "lucide-react";

export function HeaderInventory() {
  const { inventory } = useInventory();
  const { lang, inventory_id }: { lang: string; inventory_id: string } =
    useParams();

  return (
    <div className="flex flex-col gap-1 w-full overflow-hidden items-start">
      <div className="flex items-center gap-1">
        <Button
          variant="secondary"
          className="rounded-full px-2"
          size="sm"
          asChild
        >
          <Link className="text-sm" href={`/${lang}/inventory`}>
            <ChevronLeft className="icon" />
          </Link>
        </Button>
        <Button variant="secondary" className="rounded-full" size="sm" asChild>
          <Link
            className="text-sm"
            href={`/${lang}/inventory/${inventory_id}/settings`}
          >
            Settings
          </Link>
        </Button>
      </div>
      <div className="flex flex-col w-full">
        <h1 className="break-words w-full">{inventory?.name}</h1>
        <p className="text-sm break-words w-full text-neutral-500">
          {inventory?.description ?? "No description"}
        </p>
      </div>
    </div>
  );
}
