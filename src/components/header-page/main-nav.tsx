import Link from "next/link";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { Button } from "../ui/button";
import { ScrollArea, ScrollBar } from "../ui/scroll-area";
import { Separator } from "../ui/separator";

export function MainNav({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  const pn = usePathname();

  return (
    <ScrollArea className="w-full">
      <nav className={cn("flex items-center gap-1", className)} {...props}>
        <Button variant={pn === "/" ? "secondary" : "ghost"} size="xs" asChild>
          <Link
            href="/"
            className={`break-normal whitespace-nowrap text-sm font-medium transition-colors`}
          >
            POS
          </Link>
        </Button>
        <Separator orientation="vertical" className="h-[15px]" />
        <Button
          variant={pn === "/sales" ? "secondary" : "ghost"}
          size="xs"
          asChild
        >
          <Link
            href="/"
            className={`break-normal whitespace-nowrap text-sm font-medium transition-colors`}
          >
            Dashboard
          </Link>
        </Button>
        <Button
          variant={pn === "/inventories" ? "secondary" : "ghost"}
          size="xs"
          asChild
        >
          <Link
            href="/inventories"
            className={`break-normal whitespace-nowrap text-sm font-medium transition-colors`}
          >
            Inventories
          </Link>
        </Button>
        <Button
          variant={pn === "/settings" ? "secondary" : "ghost"}
          size="xs"
          asChild
        >
          <Link
            href="/settings"
            className={`break-normal whitespace-nowrap text-sm font-medium transition-colors`}
          >
            Settings
          </Link>
        </Button>
      </nav>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  );
}
