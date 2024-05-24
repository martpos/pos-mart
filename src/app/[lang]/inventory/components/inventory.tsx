"use client";

import { Button } from "@/components/ui/button";
import { useDictionary } from "@/contexts";
import { Package } from "lucide-react";
import Link from "next/link";
import { LegacyRef } from "react";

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
            <div className="w-16 h-16 rounded-md flex items-center justify-center bg-muted">
              <Package strokeWidth={1.5} className="w-5 h-5 text-neutral-500" />
            </div>
            <div className="flex flex-col">
              <div>
                <p className="text-neutral-500 text-xs">Index {index + 1}</p>
                <span className="font-semibold text-lg capitalize flex items-center gap-1">
                  {name}
                </span>
              </div>
              <p className="text-neutral-500 text-sm flex items-center gap-1">
                {uuid}
              </p>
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
        <div className="w-16 h-16 rounded-md flex items-center justify-center bg-muted">
          <Package strokeWidth={1.5} className="w-5 h-5 text-neutral-500" />
        </div>
        <div className="flex flex-col">
          <div>
            <p className="text-neutral-500 text-xs">Index {index + 1}</p>
            <span className="font-semibold text-lg capitalize flex items-center gap-1">
              {name}
            </span>
          </div>
          <p className="text-neutral-500 text-sm flex items-center gap-1">
            {uuid}
          </p>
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
