import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";

interface HeaderProps {
  title?: string;
  action?: React.ReactNode;
  back?: string;
}

export function Header(props: HeaderProps) {
  const {
    title = "Header",
    action = (
      <Button className="rounded-md flex gap-1" asChild>
        <Link href={"/"}>New</Link>
      </Button>
    ),
    back = "",
  } = props;
  return (
    <header className="h-12 px-3 gap-2 flex items-center justify-between">
      <h1 className="text-3xl flex capitalize items-center gap-1 font-extrabold tracking-tighter">
        <span className="whitespace-nowrap w-[200px] md:w-[500px] overflow-hidden text-ellipsis">
          {title}
        </span>
      </h1>
      <ScrollArea className="flex items-center gap-1">
        <div className="flex items-center gap-1">{action}</div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </header>
  );
}

export function HeaderSkeleton() {
  return (
    <header className="h-9 pt-2 px-3 gap-2 flex items-center justify-between">
      <div className="h-[30px] flex items-center gap-1">
        <Button variant="secondary" size="xs">
          <ChevronLeft className="w-4 h-4 opacity-0" />
        </Button>
        <Skeleton className="w-[200px] h-[30px]" />
      </div>
      <Button className="w-[120px]" variant="secondary" size="xs"></Button>
    </header>
  );
}
