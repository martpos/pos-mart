import Image from "next/image";
import clsx from "clsx";
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components";
import { TimeAgo } from "@/components/time-ago";
import { BasicProduct } from "@/models";
import { FormatPrice, formatDateToMonthDayYear } from "@/utilities";
import { MoreVertical, Tag } from "lucide-react";

export function CardBasicProducts({
  name,
  price,
  createdAt,
  updatedAt,
  picture,
}: BasicProduct) {
  function Information({ className }: { className: string }) {
    return (
      <div className={clsx("flex flex-col", className)}>
        <p className="text-sm text-neutral-500">Active: yes</p>
        <p className="text-sm text-neutral-500">Amount: 1</p>
        <p className="text-sm text-neutral-500">
          Created ago: <TimeAgo dateString={createdAt} />
        </p>
        <p className="text-sm text-neutral-500">
          Last update: {formatDateToMonthDayYear(updatedAt)}
        </p>
      </div>
    );
  }

  return (
    <article className="flex justify-between p-3 gap-2 rounded-md border-[0.5px] border-neutral-500/10">
      <div className="flex gap-2">
        {picture?.url ? (
          <Image
            className="rounded-md w-[80px] h-[80px] bg-muted border"
            src={picture?.url}
            alt="product name"
            height={80}
            width={80}
            quality={100}
            priority
          />
        ) : (
          <span className="w-[80px] min-w-[80px] h-[80px] flex items-center border justify-center bg-muted rounded-md">
            <Tag className="icon" />
          </span>
        )}
        <div className="flex flex-col w-full justify-between">
          <div className="flex flex-col">
            <span className="font-semibold text-lg">{name ?? "Name"}</span>
            <p className="text-sm text-neutral-500">No description</p>
          </div>
          <Information className="md:hidden" />
          <span className="text-sm max-w-[100px] text-green-500">
            {FormatPrice(price) ?? "$0"}{" "}
          </span>
        </div>
      </div>
      <div className="flex xl:gap-40">
        <Information className="max-md:hidden pr-20" />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button className="px-[9px]" variant="ghost">
              <MoreVertical className="icon" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Edit</DropdownMenuItem>
            <DropdownMenuItem>Delete</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </article>
  );
}
