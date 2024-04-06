import { Dictionary } from "@/models";
import {
  Button,
  CardUpgrade,
  DropdownUser,
  Input,
  LogoMart,
  SheetNavigation,
} from "..";
import { NavigationButtons, ValidatePath } from ".";
import Link from "next/link";
import { Bell } from "lucide-react";

interface Props {
  children?: React.ReactNode;
  lang: string;
  dict: Dictionary;
}

export function LayoutPage({ children, lang, dict }: Props) {
  return (
    <ValidatePath invalid={children} lang={lang}>
      <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
        <div className="hidden border-r md:block ">
          <div className="flex h-full max-h-screen flex-col gap-2 sticky top-0 z-50">
            <div className="flex h-14 items-center px-4 lg:h-[60px] lg:px-6">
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
              <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
                <NavigationButtons dict={dict} />
              </nav>
            </div>
            <div className="px-3 py-3">
              <Button className="w-full">Upgrade to Pro</Button>
            </div>
          </div>
        </div>
        <div className="flex flex-col">
          <header className="flex h-14 bg-background z-50 sticky top-0 justify-between items-center gap-4 border-b px-4 lg:h-[60px] lg:px-6">
            <SheetNavigation dict={dict} />
            <div className="max-md:hidden" />
            <div className="flex items-center gap-5">
              <div className="flex items-center gap-3">
                <Button variant="outline">Feedback</Button>
                <Button size="icon" variant="outline">
                  <Bell className="w-4 h-5 stroke-[1.5px]" />
                </Button>
              </div>
              <DropdownUser />
            </div>
          </header>
          <main className="flex  bg-muted/50 dark:bg-muted/10 flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
            {children}
          </main>
        </div>
      </div>
    </ValidatePath>
  );
}
