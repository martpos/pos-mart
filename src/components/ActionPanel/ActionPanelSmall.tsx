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
      <nav className="flex flex-col h-[90px] w-full px-3 pt-2">
        <div
          onClick={() => {
            push(route);
          }}
          className="text-neutral-500 h-[30px] flex items-center cursor-pointer"
        >
          <ChevronLeft size={15} />
          <span className="text-sm">Back</span>
        </div>
        <h1 className="text-3xl font-semibold">{text}</h1>
      </nav>
      <Separator />
    </div>
  );
}
