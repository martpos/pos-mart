"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Files, Folders, Package } from "lucide-react";
import { LegacyRef } from "react";
import { useDictionary } from "@/contexts";

interface Props {
  name: string;
  uuid: string;
  updatedAt: string;
  className?: string;
  index: number;
  ref?: LegacyRef<HTMLElement> | undefined;
}

export function InventoryGrid({ name, uuid, className, index, ref }: Props) {
  const { lang } = useDictionary();
  return (
    <article
      ref={ref}
      className={`min-sm:visible flex bg-background sm:hidden flex-col gap-3 py-5 ${className}`}
    >
      <div className="flex flex-col px-5 gap-3">
        <nav className="flex flex-col gap-3 justify-between">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full flex items-center justify-center bg-muted/30 border">
              <Package strokeWidth={1.5} className="w-4 h-4 opacity-50" />
            </div>
            <div className="flex flex-col gap-1">
              <div>
                <p className="text-neutral-500 text-xs">Index {index + 1}</p>
                <span className="font-medium text-lg capitalize flex items-center gap-1">
                  {name}
                </span>
              </div>
              <div>
                <p className="text-neutral-500 text-sm flex items-center gap-1">
                  Id - {uuid}
                </p>
                <p className="text-neutral-500 text-sm flex items-center gap-1">
                  <Folders className="w-3 h-3" /> Folders 0
                </p>
                <p className="text-neutral-500 text-sm flex items-center gap-1">
                  <Files className="w-3 h-3" /> Products 0
                </p>
              </div>
            </div>
          </div>
          <Button variant="outline" asChild>
            <Link href={`/${lang}/inventory/${uuid}`}>Enter</Link>
          </Button>
        </nav>
      </div>
    </article>
  );
}

export function InventoryCard({ name, uuid, className, index, ref }: Props) {
  const { lang } = useDictionary();

  return (
    <article
      ref={ref}
      className={`max-sm:hidden flex bg-background justify-between gap-3 p-3 ${className}`}
    >
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-full flex items-center justify-center bg-muted/30 border">
          <Package strokeWidth={1.5} className="w-4 h-4 opacity-50" />
        </div>
        <div className="flex flex-col gap-1">
          <div>
            <p className="text-neutral-500 text-xs">Index {index + 1}</p>
            <span className="font-medium text-lg capitalize flex items-center gap-1">
              {name}
            </span>
          </div>
          <div>
            <p className="text-neutral-500 text-sm flex items-center gap-1">
              Id - {uuid}
            </p>
            <p className="text-neutral-500 text-sm flex items-center gap-1">
              <Folders className="w-3 h-3" /> Folders 0
            </p>
            <p className="text-neutral-500 text-sm flex items-center gap-1">
              <Files className="w-3 h-3" /> Products 0
            </p>
          </div>
        </div>
      </div>
      <div className="flex items-start gap-3">
        <Button variant="outline" asChild>
          <Link href={`/${lang}/inventory/${uuid}`}>Enter</Link>
        </Button>
      </div>
    </article>
  );
}
