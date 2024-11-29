import { TranslationsProvider } from '@/components';
import { AppSidebar } from '@/components/app-sidebar';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from '@/components/ui/breadcrumb';
import { Separator } from '@/components/ui/separator';
import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import initTranslations from '@/i18n';
import { cookies } from 'next/headers';
import Image from 'next/image';

const namespaces = ['(management_pos)'];

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const { resources, t } = await initTranslations(lang, namespaces);
  const cookieStore = await cookies();
  const defaultOpen = cookieStore.get('sidebar:state')?.value === 'true';

  return (
    <TranslationsProvider namespaces={namespaces} locale={lang} resources={resources}>
      <SidebarProvider defaultOpen={defaultOpen}>
        <AppSidebar />
        <SidebarInset className="overflow-x-hidden">
          <nav className="flex w-full z-50 fixed top-0 bg-sidebar max-md:hidden h-12 shrink-0 items-center gap-2 border-b px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbPage>{t('sidebar.insed.breadcrumb.app')}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </nav>
          <nav className="flex w-full z-50 fixed top-0 md:hidden justify-between items-center bg-sidebar border-b h-12 px-4">
            <Image
              src={'/mart-logo-dark.svg'}
              className="dark:invert"
              alt="size-4"
              width={25}
              height={25}
              priority
            />
            <SidebarTrigger />
          </nav>
          <div className="flex-1 w-full h-full px-4 pb-4 md:pb-6 md:px-6 pt-[48px]">{children}</div>
        </SidebarInset>
      </SidebarProvider>
    </TranslationsProvider>
  );
}
