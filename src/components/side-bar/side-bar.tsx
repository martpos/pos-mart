import Link from "next/link";
import { ScrollArea, ScrollBar } from "@/components";

interface Props {
  buttons: { name: string }[];
}

export function SideBar({ buttons }: Props) {
  return (
    <ScrollArea>
      <nav className="flex items-start w-full">
        {buttons.map(({ name }) => {
          return (
            <Link
              key={name}
              href=""
              className="px-3 md:w-full text-start focus:outline-none focus:text-current hover:text-current cursor-pointer text-muted-foreground text-sm transition-all"
            >
              {name}
            </Link>
          );
        })}
      </nav>
      <ScrollBar className="opacity-0" orientation="horizontal" />
    </ScrollArea>
  );
}
