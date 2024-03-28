"use client";

import { Link } from "./link";
import { CircleUser, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { LogoMart } from ".";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import Image from "next/image";

export function LayoutPage({
  children,
  lang,
}: {
  children?: React.ReactNode;
  lang?: string;
}) {
  const path = usePathname();
  const { data } = useSession();

  return path !== `/${lang}/auth/login` && path !== `/${lang}/auth/register` ? (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-muted/10 md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <div className="flex items-center gap-2 font-semibold">
              <LogoMart height={24} width={24} />
              <span className="w-[100px] md:w-[150px] text-2xl font-black whitespace-nowrap overflow-hidden text-ellipsis">
                POS
              </span>
            </div>
          </div>
          <div className="flex-1">
            <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
              <Link icon="Home" path="">
                Check in
              </Link>
              <Link icon="LayoutDashboard">Dashboard</Link>
              <Link icon="Box">Cash Registers</Link>
              <Link icon="Package2">Products</Link>
              <Link icon="Users">Customers</Link>
              <Link icon="LineChart">Analytics</Link>
            </nav>
          </div>
          <div className="mt-auto p-4">
            <Card>
              <CardHeader className="p-2 pt-0 md:p-4">
                <CardTitle>Upgrade to Pro</CardTitle>
                <CardDescription>
                  Unlock all features and get unlimited access to our support
                  team.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-2 pt-0 md:p-4 md:pt-0">
                <Button size="sm" className="w-full">
                  Upgrade
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <header className="flex h-14 justify-between items-center gap-4 border-b bg-muted/10 px-4 lg:h-[60px] lg:px-6">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="shrink-0 md:hidden"
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <div className="flex h-full max-h-screen flex-col gap-2">
                <div className="flex h-14 items-center border-b px-2">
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
                    <Link icon="Home" path="">
                      Check in
                    </Link>
                    <Link icon="LayoutDashboard">Dashboard</Link>
                    <Link icon="Box">Cash Registers</Link>
                    <Link icon="Package2">Products</Link>
                    <Link icon="Users">Customers</Link>
                    <Link icon="LineChart">Analytics</Link>
                  </nav>
                </div>
              </div>
              <div className="mt-auto">
                <Card>
                  <CardHeader>
                    <CardTitle>Upgrade to Pro</CardTitle>
                    <CardDescription>
                      Unlock all features and get unlimited access to our
                      support team.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button size="sm" className="w-full">
                      Upgrade
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </SheetContent>
          </Sheet>
          <div className="max-md:hidden" />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="secondary"
                size="icon"
                className="rounded-full overflow-hidden"
              >
                {data?.user?.image ? (
                  <Image
                    src={data?.user?.image}
                    alt="user"
                    width={40}
                    height={40}
                    quality={100}
                  />
                ) : (
                  <CircleUser className="h-8 w-8 stroke-1 opacity-50" />
                )}
                <span className="sr-only">Toggle user menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuItem>Support</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => {
                  signOut();
                }}
              >
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
          {children}
          <div className="flex items-center">
            <h1 className="text-lg font-semibold md:text-2xl">Inventory</h1>
          </div>
          <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm">
            <div className="flex flex-col items-center gap-1 text-center">
              <h3 className="text-2xl font-bold tracking-tight">
                You have no products
              </h3>
              <p className="text-sm text-muted-foreground">
                You can start selling as soon as you add a product.
              </p>
              <Button className="mt-4">Add Product</Button>
            </div>
          </div>
        </main>
      </div>
    </div>
  ) : (
    children
  );
}
