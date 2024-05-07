"use client";

import Link from "next/link";
import { Button } from "@/components";
import { useDictionary, useInventory } from "@/contexts";
import { Search } from "lucide-react";

export function NavigationFolder() {
  const { inventory } = useInventory();
  const { lang } = useDictionary();

  return (
    <nav className="flex gap-3">
      <div className="flex h-9 w-full rounded-lg border border-input bg-transparent text-sm overflow-hidden transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50">
        <span className="w-10 flex items-center justify-center h-full">
          <Search className="w-5 h-5 stroke-[1.5px] opacity-70" />
        </span>
        <input
          placeholder="Search an product"
          className="w-full h-full bg-transparent placeholder:text-muted-foreground focus:outline-none"
        />
      </div>
      <Button asChild className="border" variant="secondary">
        <Link href={`/${lang}/inventory/${inventory?.uuid}/create_product`}>
          New Product...
        </Link>
      </Button>
    </nav>
  );
}
