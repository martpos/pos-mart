"use client";

import { ChevronLeft } from "lucide-react";
import { Separator } from "../ui/separator";
import { useRouter } from "next/navigation";

export function ActionPanelSmall({
  text = "Title",
  route = "/",
}: {
  text?: string;
  route?: string;
}) {
  const { push } = useRouter();
  return (
    <div>
      <nav className="flex h-[70px] w-full px-1 items-center">
        <div
          onClick={() => {
            push(route);
          }}
          className="w-[30px] text-neutral-500 h-[30px] flex justify-start items-center cursor-pointer"
        >
          <ChevronLeft size={30} />
        </div>
        <h1 className="text-3xl font-bold">{text}</h1>
      </nav>
      <Separator />
    </div>
  );
}
