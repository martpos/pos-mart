"use client";

import {
  Check,
  Languages,
  Laptop,
  LifeBuoy,
  LogOut,
  Moon,
  PackagePlus,
  PlusCircle,
  Settings,
  Sun,
  SunMoon,
  User,
} from "lucide-react";
import { signOut, useSession } from "next-auth/react";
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
import Link from "next/link";
import { Button } from "..";
import { useAccount } from "@/contexts";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { useParams, usePathname, useRouter } from "next/navigation";
export const not_picture_url =
  "https://res.cloudinary.com/jeffersoncloud/image/upload/v1701628837/photos/e9fqfyuthrjjo9ojcw6p.jpg";

export function DropdownUser() {
  const { data: session } = useSession();
  const { account } = useAccount();
  const { setTheme } = useTheme();
  const { lang }: any = useParams();
  const path = usePathname();
  const { replace } = useRouter();

  function setLang(lang: "en" | "es") {
    return path.substring(0, 1) + lang + path.substring(3);
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="focus:outline-none" asChild>
        <Button variant="ghost" className="relative h-8 w-8 rounded-full">
          <Avatar className="h-10 w-10 drop-shadow-2xl outline-neutral-500">
            <AvatarImage
              src={!account?.image?.url ? not_picture_url : account?.image?.url}
              alt="@martpos"
            />
            <AvatarFallback></AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-[200px]" align="end">
        <DropdownMenuLabel className="font-normal text-ellipsis overflow-hidden">
          {session?.user?.email ?? "Your Account"}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem asChild>
            <Link href={`/${lang}/account`}>
              <User strokeWidth={1.5} className="mr-2 h-4 w-4" />
              Account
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
                  <Moon strokeWidth={1.5} className="mr-2 h-4 w-4" />
                  <span>Dark</span>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => {
                    setTheme("light");
                  }}
                >
                  <Sun strokeWidth={1.5} className="mr-2 h-4 w-4" />
                  <span>Ligth</span>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => {
                    setTheme("system");
                  }}
                >
                  <Laptop strokeWidth={1.5} className="mr-2 h-4 w-4" />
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
                    replace(setLang("es"));
                  }}
                >
                  <Check
                    className={`mr-2 h-4 w-4  ${
                      lang === "es" ? "opacity-100" : "opacity-0"
                    } `}
                  />
                  <span>Español</span>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => {
                    replace(setLang("en"));
                  }}
                >
                  <Check
                    className={`mr-2 h-4 w-4 ${
                      lang === "en" ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  <span>English</span>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem asChild>
            <Link href="/">
              <PackagePlus strokeWidth={1.5} className="mr-2 h-4 w-4" />
              <span>New Inventory</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/">
              <PlusCircle strokeWidth={1.5} className="mr-2 h-4 w-4" />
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
          <Link href="/">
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
  );
}
