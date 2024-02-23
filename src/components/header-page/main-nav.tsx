import Link from "next/link";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { Button } from "../ui/button";
import { ScrollArea, ScrollBar } from "../ui/scroll-area";
import { Separator } from "../ui/separator";
import { useTranslation } from "react-i18next";

export function MainNav({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  const pn = usePathname();
  const { t, i18n } = useTranslation("global");

  return (
    <ScrollArea className="w-full">
      <nav className={cn("flex items-center gap-1", className)} {...props}>
        <Button variant={pn === "/" ? "secondary" : "ghost"} size="xs" asChild>
          <Link
            href="/"
            className={`break-normal whitespace-nowrap text-sm font-medium transition-colors`}
          >
            {t("header.navbar_button.pos")}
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
            {t("header.navbar_button.dashboard")}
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
            {t("header.navbar_button.inventories")}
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
            {t("header.navbar_button.settings")}
          </Link>
        </Button>
      </nav>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  );
}
