'use client';

import {
  BadgeCheck,
  Box,
  Building,
  ChevronsUpDown,
  CreditCard,
  Home,
  LayoutDashboard,
  LogOut,
  Monitor,
  Settings,
  Sparkles,
} from 'lucide-react';

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
  SidebarRail,
} from '@/components/ui/sidebar';
import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';
import { useParams, usePathname } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { useTranslation } from 'react-i18next';
import { TFunction } from 'i18next';

function itemsMenuGroupApp(t: TFunction<'translation', undefined>) {
  return [
    {
      title: t('sidebar.content.app.pos'),
      url: '/pos',
      icon: Home,
    },
    {
      title: t('sidebar.content.app.dashboard'),
      url: '/dashboard',
      icon: LayoutDashboard,
    },
    {
      title: t('sidebar.content.app.inventories'),
      url: '/inventories',
      icon: Box,
    },
    {
      title: t('sidebar.content.app.cash-registers'),
      url: '/cash-registers',
      icon: Monitor,
    },
    {
      title: t('sidebar.content.app.my-business'),
      url: '/my-business',
      icon: Building,
    },
    {
      title: t('sidebar.content.app.plan'),
      url: '/plan',
      icon: CreditCard,
    },
    {
      title: t('sidebar.content.app.settings'),
      url: '/settings',
      icon: Settings,
    },
  ];
}

export function AppSidebar() {
  const { lang }: { lang: string } = useParams();
  const pathname = usePathname();
  const { open } = useSidebar();
  const { t } = useTranslation();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader
        className={clsx('trasition-all', {
          'p-0': open,
        })}
      >
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              className={clsx(
                'data-[state=open]:bg-sidebar-accent rounded-none h-12 active:bg-transparent cursor-default -space-x-1 hover:bg-transparent data-[state=open]:text-sidebar-accent-foreground',
                {
                  'border-b': open,
                },
              )}
            >
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg text-sidebar-primary-foreground">
                <Image
                  className="dark:invert"
                  src={'/favicon.svg'}
                  alt="size-4"
                  width={24}
                  height={24}
                  priority
                />
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <Image
                  src={'/mart-pos-logotipo-ligth.svg'}
                  alt="size-4"
                  className="invert dark:invert-0"
                  width={100}
                  height={80}
                  priority
                />
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>{t('sidebar.content.app.title')}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {itemsMenuGroupApp(t).map((item) => {
                const isActive = `/${lang}${item.url}` === pathname;

                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton tooltip={item.title} asChild>
                      <Link
                        className={clsx({
                          'text-primary bg-secondary': isActive,
                          'text-primary/70': !isActive,
                        })}
                        href={`/${lang}${item.url}`}
                      >
                        <item.icon />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>{t('sidebar.content.recent-activity.title')}</SidebarGroupLabel>
          <SidebarGroupContent>
            {open && (
              <span className="text-xs border border-dashed rounded-md flex items-center justify-center px-5 text-muted-foreground  text-center w-full h-[60px]">
                {t('sidebar.content.recent-activity.message')}
              </span>
            )}
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  size="lg"
                  className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                >
                  <Avatar className="h-8 w-8 rounded-lg">
                    <AvatarImage src={'/avatar.jpeg'} alt={'jefferson'} />
                    <AvatarFallback className="rounded-lg">MP</AvatarFallback>
                  </Avatar>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-semibold">{'Jefferson'}</span>
                    <span className="truncate text-xs">{'jefferson@mart.lat'}</span>
                  </div>
                  <ChevronsUpDown className="ml-auto size-4" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
                side="top"
                align="start"
                sideOffset={4}
              >
                <DropdownMenuLabel className="p-0 font-normal">
                  <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                    <Avatar className="h-8 w-8 rounded-lg">
                      <AvatarImage src={'/avatar.jpeg'} alt={'jefferson'} />
                      <AvatarFallback className="rounded-lg">MP</AvatarFallback>
                    </Avatar>
                    <div className="grid flex-1 text-left text-sm leading-tight">
                      <span className="truncate font-semibold">{'Jefferson'}</span>
                      <span className="truncate text-xs">{'jefferson@mart.lat'}</span>
                    </div>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem>
                    <Sparkles />
                    {t('sidebar.footer.upgrade-to-pro')}
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem>
                    <BadgeCheck />
                    {t('sidebar.footer.my-account')}
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <CreditCard />
                    {t('sidebar.footer.plan-usage')}
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <LogOut />
                  {t('sidebar.footer.log-out')}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail title={t('sidebar.rail.title')} />
    </Sidebar>
  );
}
