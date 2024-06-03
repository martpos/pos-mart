'use client';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAccount } from '@/contexts';
import { useInternetConnection } from '@/hooks';
import { Check, Languages, LogOut, Moon, Sun, SunMoon, User, Wifi, WifiOff } from 'lucide-react';
import { signOut, useSession } from 'next-auth/react';
import { useTheme } from 'next-themes';
import Link from 'next/link';
import { useParams, usePathname, useRouter } from 'next/navigation';
import { Button, Render } from '..';
import { Avatar, AvatarImage } from '../ui/avatar';

export const not_picture_url =
  'https://res.cloudinary.com/jeffersoncloud/image/upload/v1701628837/photos/e9fqfyuthrjjo9ojcw6p.jpg';

export function DropdownUser() {
  const { data: session } = useSession();
  const { account } = useAccount();
  const { setTheme } = useTheme();
  const { lang }: any = useParams();
  const path = usePathname();
  const { replace } = useRouter();
  const { isOnline } = useInternetConnection();

  function setLang(lang: 'en' | 'es') {
    return path.substring(0, 1) + lang + path.substring(3);
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="focus:outline-none" asChild>
        <Button variant="secondary" className="h-10 border flex items-center gap-3 ml-3 rounded-full">
          <span>{account?.name ?? 'Loading'}</span>

          <Avatar className="h-8 w-8 drop-shadow-2xl outline-neutral-500">
            <AvatarImage src={account?.image?.url ? account?.image?.url : not_picture_url} alt="@martpos" />
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-[200px]" align="end">
        <DropdownMenuLabel className="font-normal text-ellipsis overflow-hidden">
          {session?.user?.email ?? 'Your Account'}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem asChild>
            <Link href={`/${lang}/account`}>
              <User strokeWidth={1.5} className="mr-2 h-4 w-4" />
              Account
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem className="flex items-center gap-1">
            <Render condition={isOnline} failed={<WifiOff strokeWidth={1.5} className="mr-2 h-4 w-4" />}>
              <Wifi strokeWidth={1.5} className="mr-2 h-4 w-4" />
            </Render>
            {isOnline ? 'Online' : 'Offline'}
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
                    setTheme('dark');
                  }}
                >
                  <Moon strokeWidth={1.5} className="mr-2 h-4 w-4" />
                  <span>Dark</span>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => {
                    setTheme('light');
                  }}
                >
                  <Sun strokeWidth={1.5} className="mr-2 h-4 w-4" />
                  <span>Ligth</span>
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
                    replace(setLang('es'));
                  }}
                >
                  <Check className={`mr-2 h-4 w-4  ${lang === 'es' ? 'opacity-100' : 'opacity-0'} `} />
                  <span>Español</span>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => {
                    replace(setLang('en'));
                  }}
                >
                  <Check className={`mr-2 h-4 w-4 ${lang === 'en' ? 'opacity-100' : 'opacity-0'}`} />
                  <span>English</span>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>
        </DropdownMenuGroup>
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
