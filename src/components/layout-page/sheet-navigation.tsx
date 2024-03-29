import { Menu } from "lucide-react";
import {
  Button,
  LogoMart,
  NavigationButtons,
  NavigationButtonsSheet,
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from "..";
import { Dictionary } from "@/utilities/dictionaries";

export function SheetNavigation({ dict }: { dict: Dictionary }) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="shrink-0 md:hidden">
          <Menu className="h-5 w-5" />
          <span className="sr-only">Toggle navigation menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent
        className="rounded-tr-lg rounded-br-lg flex flex-col gap-3"
        side="left"
      >
        <div className="flex max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center px-2">
            <div className="flex items-center gap-2 font-semibold">
              <LogoMart height={24} width={24} />
              <span
                translate="no"
                className="w-[100px] md:w-[150px] text-2xl font-black whitespace-nowrap overflow-hidden text-ellipsis"
              >
                POS
              </span>
            </div>
          </div>
          <div className="flex-1">
            <nav className="grid items-start text-sm font-medium">
              <NavigationButtonsSheet dict={dict} />
            </nav>
          </div>
        </div>
        <Button className="w-full">Upgrade to Pro</Button>
      </SheetContent>
    </Sheet>
  );
}
