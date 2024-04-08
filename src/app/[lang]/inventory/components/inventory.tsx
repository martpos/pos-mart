"use client";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Copy, Package } from "lucide-react";
import { useAccount } from "@/contexts";

interface Props {
  name: string;
  uuid: string;
  updatedAt: string;
  className?: string;
}

export function InventoryGrid({ name, uuid, updatedAt, className }: Props) {
  const { account } = useAccount();
  const updated = new Date(updatedAt).toUTCString();

  return (
    <article
      className={`flex min-sm:visible bg-background sm:hidden flex-col gap-3 py-5 border rounded-lg ${className}`}
    >
      <div className="flex flex-col px-5 gap-3">
        <nav className="flex justify-between">
          <div className="w-10 h-10 rounded-full flex items-center justify-center bg-muted/50 border">
            <Package strokeWidth={1.5} className="w-4 h-4 opacity-50" />
          </div>
          <Button variant="outline" asChild>
            <Link href={``}>Enter</Link>
          </Button>
        </nav>
        <div>
          <span className="font-medium">{name}</span>
          <p className="opacity-50 cursor-pointer text-sm flex items-center gap-1">
            {uuid}
            <Copy className="w-3 h-3" />
          </p>
        </div>
      </div>
      <div className="w-full border-b" />
      <footer className="flex pt-1 items-center px-5 justify-between">
        <p className="opacity-50 text-sm">{updated}</p>
        <Image
          className="rounded-full"
          alt=""
          width={25}
          height={25}
          priority
          src={account?.image?.url}
        />
      </footer>
    </article>
  );
}

export function InventoryCard({ name, uuid, updatedAt, className }: Props) {
  const { account } = useAccount();
  const updated = new Date(updatedAt).toDateString();

  return (
    <article
      className={`flex max-sm:hidden bg-background justify-between gap-3 p-3 ${className}`}
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full flex items-center justify-center bg-muted/30 border">
          <Package strokeWidth={1.5} className="w-4 h-4 opacity-50" />
        </div>
        <div>
          <span className="font-medium">{name}</span>
          <p className="opacity-50 cursor-pointer text-sm flex items-center gap-1">
            {uuid}
            <Copy className="w-3 h-3" />
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <footer className="flex items-center gap-2">
          <p className="opacity-50 text-sm">{updated}</p>
          <Image
            className="rounded-full"
            alt=""
            width={25}
            height={25}
            priority
            src={account?.image?.url}
          />
        </footer>
        <Button variant="outline" asChild>
          <Link href={`/inventories/${uuid}`}>Enter</Link>
        </Button>
      </div>
    </article>
  );
}
