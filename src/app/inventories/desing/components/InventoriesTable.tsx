"use client";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useInventories } from "@/context-mart";
import { Copy, Package } from "lucide-react";
import { useAccount } from "@/hooks";
import { not_picture_url } from "@/components/header-page/user-nav";
import { toast } from "sonner";

function copyText(text: string, success?: string) {
  navigator.clipboard.writeText(text);
  toast.success(success ?? `Text copied successfully ${text}`);
}

export function InventoriesTable() {
  const { dataInventories } = useInventories();
  const { account } = useAccount();
  return (
    <div className="w-full flex flex-col max-sm:gap-3 sm:border sm:rounded-xl overflow-hidden">
      {dataInventories?.docs?.map(({ name, uuid, updatedAt }, i) => {
        const updated = new Date(updatedAt).toUTCString();
        return (
          <article
            className="flex min-sm:visible sm:hidden flex-col gap-3 py-5 border rounded-lg"
            key={i}
          >
            <div className="flex flex-col px-5 gap-3">
              <nav className="flex justify-between">
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-muted/50 border">
                  <Package strokeWidth={1.5} className="w-4 h-4 opacity-50" />
                </div>
                <Button variant="outline" asChild>
                  <Link href={`/inventories/${uuid}`}>Enter</Link>
                </Button>
              </nav>
              <div>
                <span className="font-medium">{name}</span>
                <p
                  onClick={() => copyText(uuid)}
                  className="opacity-50 cursor-pointer text-sm flex items-center gap-1"
                >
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
                src={account?.image?.url ?? not_picture_url}
              />
            </footer>
          </article>
        );
      })}
      {dataInventories?.docs?.map(({ name, uuid, updatedAt }, i, arr) => {
        const updated = new Date(updatedAt).toDateString();
        return (
          <article
            className={`flex max-sm:hidden justify-between gap-3 p-3 ${
              i !== arr.length - 1 && "border-b"
            }`}
            key={i}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center bg-muted/30 border">
                <Package strokeWidth={1.5} className="w-4 h-4 opacity-50" />
              </div>
              <div>
                <span className="font-medium">{name}</span>
                <p
                  onClick={() => copyText(uuid)}
                  className="opacity-50 cursor-pointer text-sm flex items-center gap-1"
                >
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
                  src={account?.image?.url ?? not_picture_url}
                />
              </footer>
              <Button variant="outline" asChild>
                <Link href={`/inventories/${uuid}`}>Enter</Link>
              </Button>
            </div>
          </article>
        );
      })}
    </div>
  );
}
