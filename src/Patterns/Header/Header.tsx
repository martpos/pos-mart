import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Box, ChevronLeft, File, Folder, Package2, User } from "lucide-react";

interface HeaderProps {
  title?: string;
  action?: React.ReactNode;
  back?: string;
  icon?:
    | "cash_register"
    | "inventory"
    | "folder"
    | "product"
    | "account"
    | null
    | undefined;
}

export function Header(props: HeaderProps) {
  const { title = "Header", action = <></>, back = "", icon } = props;
  return (
    <header className="h-12 px-3 gap-2 flex items-center justify-between overflow-hidden">
      <h1 className="text-3xl w-full flex capitalize items-center gap-1 font-extrabold tracking-tighter">
        {icon && (
          <Button variant="secondary" size="xs" className="cursor-default">
            {icon === "cash_register" && (
              <Package2
                strokeWidth={1.5}
                className="w-4 h-4 scale-125 opacity-25"
              />
            )}
            {icon === "folder" && (
              <Folder
                strokeWidth={1.5}
                className="w-4 h-4 scale-125 opacity-25"
              />
            )}
            {icon === "inventory" && (
              <Box strokeWidth={1.5} className="w-4 h-4 scale-125 opacity-25" />
            )}
            {icon === "product" && (
              <File
                strokeWidth={1.5}
                className="w-4 h-4 scale-125 opacity-25"
              />
            )}
            {icon === "account" && (
              <User
                strokeWidth={1.5}
                className="w-4 h-4 scale-125 opacity-25"
              />
            )}
          </Button>
        )}

        <span className="whitespace-nowrap w-full md:w-[500px] overflow-hidden text-ellipsis">
          {title}
        </span>
      </h1>
      <div className="flex items-center gap-1 sticky right-3">{action}</div>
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
