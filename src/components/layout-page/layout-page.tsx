"use client";

import { Dictionary } from "@/models";
import { Button, DropdownUser, LogoMart, SideBar } from "..";
import { ValidatePath } from ".";
import { Menu } from "lucide-react";
import { useAccount } from "@/contexts";

interface Props {
  children?: React.ReactNode;
  lang: string;
  dict: Dictionary;
}

export function LayoutPage({ children, lang, dict }: Props) {
  const { account } = useAccount();
  const buttons_bar = [
    { name: "Home" },
    { name: "Dashboard" },
    { name: "Inventories" },
    { name: "Customers" },
    { name: "Employees" },
    { name: "Business" },
    { name: "Settings" },
  ];
  return (
    <ValidatePath invalid={children} lang={lang}>
      <div className="flex flex-col min-h-screen w-full">
        <header className="flex w-full bg-background z-50 sticky top-0 gap-2 justify-between items-center h-16 border-b px-4 lg:px-20">
          <div className="max-md:hidden flex w-full items-center">
            <LogoMart />
            <SideBar buttons={buttons_bar} />
          </div>
          <div className="md:hidden flex gap-1 items-center">
            <Button variant="outline" size="icon">
              <Menu className="w-5 h-5" />
            </Button>
            <LogoMart />
          </div>
          <DropdownUser />
        </header>
        <main className="flex w-full bg-[#fff] dark:bg-[#000] gap-4 px-4 lg:px-20">
          {children}
        </main>
      </div>
    </ValidatePath>
  );
}
