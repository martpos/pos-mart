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
      <nav className={cn("flex items-start gap-1", className)} {...props}>
        <Button variant={pn === "/" ? "default" : "ghost"} size="xs" asChild>
          <Link
            href="/"
            className={`break-normal whitespace-nowrap text-sm font-medium transition-colors`}
          >
            {t("header.navbar_button.pos")}
          </Link>
        </Button>
        <Button
          variant={pn === "/sales" ? "default" : "ghost"}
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
          variant={pn === "/inventories" ? "default" : "ghost"}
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
          variant={pn === "/account" ? "default" : "ghost"}
          size="xs"
          asChild
        >
          <Link
            href="/account"
            className={`break-normal whitespace-nowrap text-sm font-medium transition-colors`}
          >
            Account
          </Link>
        </Button>
        <Button
          variant={pn === "/settings" ? "default" : "ghost"}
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
