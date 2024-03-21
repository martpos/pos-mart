"use client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useAccount } from "@/hooks/use-account";
import { useSession, signOut } from "next-auth/react";
import * as IconLucide from "lucide-react";
import {
  Box,
  Languages,
  LifeBuoy,
  LogOut,
  Plus,
  Settings,
  Store,
  SunMoon,
  User,
} from "lucide-react";
import { useTheme } from "next-themes";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "../ui/badge";
import { useLanguage } from "@/hooks";
import Link from "next/link";
export const not_picture_url =
  "https://res.cloudinary.com/jeffersoncloud/image/upload/v1701628837/photos/e9fqfyuthrjjo9ojcw6p.jpg";

export function UserNav() {
  const { account } = useAccount();
  const { data: session }: any = useSession();
  const { changeLanguage, lang } = useLanguage();
  const { setTheme } = useTheme();

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger className="focus:outline-none" asChild>
          <Button variant="ghost" className="relative h-8 w-8 rounded-full">
            <Avatar className="h-10 w-10 drop-shadow-2xl outline-neutral-500">
              <AvatarImage
                src={
                  !account?.image?.url ? not_picture_url : account?.image?.url
                }
                alt="@martpos"
              />
              <AvatarFallback></AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-[200px]" align="end">
          <DropdownMenuLabel className="font-normal text-ellipsis overflow-hidden">
            {session?.user?.email}
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem asChild>
              <Link href="/account">
                <User strokeWidth={1.5} className="mr-2 h-4 w-4" />
                Account
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/inventories">
                <Box strokeWidth={1.5} className="mr-2 h-4 w-4" />
                Inventories
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/cash_registers">
                <Store strokeWidth={1.5} className="mr-2 h-4 w-4" />
                Cash Registers
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <SunMoon strokeWidth={1.5} className="mr-2 h-4 w-4" />
                Theme
              </DropdownMenuSubTrigger>
              <DropdownMenuPortal>
                <DropdownMenuSubContent>
                  <DropdownMenuItem
                    onClick={() => {
                      setTheme("dark");
                    }}
                  >
                    <IconLucide.Moon
                      strokeWidth={1.5}
                      className="mr-2 h-4 w-4"
                    />
                    <span>Dark</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => {
                      setTheme("light");
                    }}
                  >
                    <IconLucide.Sun
                      strokeWidth={1.5}
                      className="mr-2 h-4 w-4"
                    />
                    <span>Ligth</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => {
                      setTheme("system");
                    }}
                  >
                    <IconLucide.Laptop
                      strokeWidth={1.5}
                      className="mr-2 h-4 w-4"
                    />
                    <span>System</span>
                  </DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuPortal>
            </DropdownMenuSub>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <Languages strokeWidth={1.5} className="mr-2 h-4 w-4" />
                Language
              </DropdownMenuSubTrigger>
              <DropdownMenuPortal>
                <DropdownMenuSubContent>
                  <DropdownMenuItem
                    onClick={() => {
                      changeLanguage("es");
                    }}
                  >
                    <IconLucide.Check
                      className={`mr-2 h-4 w-4  ${
                        lang === "es" ? "opacity-100" : "opacity-0"
                      } `}
                    />
                    <span>Español</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => {
                      changeLanguage("en");
                    }}
                  >
                    <IconLucide.Check
                      className={`mr-2 h-4 w-4 ${
                        lang === "en" ? "opacity-100" : "opacity-0"
                      }`}
                    />
                    <span>English</span>
                  </DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuPortal>
            </DropdownMenuSub>
            <DropdownMenuItem disabled>
              <Plus strokeWidth={1.5} className="mr-2 h-4 w-4" />
              Subscriptions
              <DropdownMenuShortcut>
                <Badge
                  className={`text-xs font-normal capitalize tracking-tight`}
                >
                  {account?.suscription}
                </Badge>
              </DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem asChild>
              <Link href="/inventories/create_inventory">
                <IconLucide.PackagePlus
                  strokeWidth={1.5}
                  className="mr-2 h-4 w-4"
                />
                <span>New Inventory</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/cash_registers/create">
                <IconLucide.PlusCircle
                  strokeWidth={1.5}
                  className="mr-2 h-4 w-4"
                />
                <span>New Cash Register</span>
              </Link>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem disabled>
            <LifeBuoy strokeWidth={1.5} className="mr-2 h-4 w-4" />
            <span>Support</span>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/settings">
              <Settings strokeWidth={1.5} className="mr-2 h-4 w-4" />
              <span>Settings</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => {
              signOut();
            }}
          >
            <LogOut strokeWidth={1.5} className="mr-2 h-4 w-4" />
            <span>Log out</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}
