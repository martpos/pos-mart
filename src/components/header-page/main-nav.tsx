import { cn } from "@/lib/utils";
import { ScrollArea, ScrollBar } from "../ui/scroll-area";
import { ButtonLink } from "./ButtonLink";
import { useLanguage } from "@/hooks";

export function MainNav({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  const { tl } = useLanguage();
  const { t } = tl({ path: "header.navbar_button" });

  return (
    <ScrollArea className="w-full">
      <nav className={cn("flex items-start gap-1", className)} {...props}>
        <ButtonLink href="/">{t("pos")}</ButtonLink>
        <ButtonLink href="/dashboard"> {t("dashboard")}</ButtonLink>
        <ButtonLink href="/cash_registers">Cash registers</ButtonLink>
        <ButtonLink href="/inventories">{t("inventories")}</ButtonLink>
        <ButtonLink href="/account"> Account</ButtonLink>
        <ButtonLink href="/settings"> {t("settings")}</ButtonLink>
      </nav>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  );
}
