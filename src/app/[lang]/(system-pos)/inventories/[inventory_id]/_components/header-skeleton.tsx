import { Button, Skeleton } from '@/components';
import { ArrowLeft, Circle } from 'lucide-react';
import Link from 'next/link';

export function HeaderSkeleton({ lang }: { lang: string }) {
  return (
    <div className="w-full border-b dark:border-muted/50 border-muted dark:bg-card bg-accent">
      <div className="container flex flex-col gap-7 mx-auto py-7 px-4 lg:px-24">
        <header className="border-b dark:border-muted/50 border-muted w-full pb-7 flex items-center justify-between">
          <div className="flex w-full flex-col space-y-[-5px] justify-start">
            <Button asChild className="flex w-fit py-0 px-0 items-center transition-all" variant="link">
              <Link href={`/${lang}/inventories`}>
                <ArrowLeft className="stroke-[1.5px] w-4 h-4" />
                All Inventories
              </Link>
            </Button>
            <div className="flex flex-col w-full gap-1 items-start">
              <div className="flex w-full justify-between items-center">
                <div className="flex w-full gap-1 items-center">
                  <div className="w-8 h-8 bg-blue-500/20 rounded-md flex items-center justify-center animate-pulse">
                    <div className="w-4 h-4 bg-blue-500/80 rounded"></div>
                  </div>
                  <Skeleton className="h-6 w-40" />
                </div>
                <div className="text-sm max-md:hidden">
                  <Skeleton className="h-4 w-20 mb-1" />
                  <Skeleton className="h-4 w-16" />
                </div>
              </div>
              <Skeleton className="h-4 w-full md:max-w-[700px]" />
            </div>
          </div>
        </header>
        <div className="flex text-sm max-md:flex-col gap-10 w-full justify-between">
          <div className="flex max-sm:flex-col gap-5 sm:gap-12">
            <div>
              <Skeleton className="h-4 w-24 mb-1" />
              <div className="flex items-center gap-1">
                <Circle className="w-2 h-2 stroke-none fill-green-500" />
                <Skeleton className="h-4 w-16" />
              </div>
            </div>
            <div>
              <Skeleton className="h-4 w-16 mb-1" />
              <Skeleton className="h-4 w-32" />
            </div>
          </div>
          <div className="flex gap-12">
            <div className="flex flex-col md:items-end">
              <Skeleton className="h-4 w-20 mb-1" />
              <Skeleton className="h-4 w-16" />
            </div>
            <div className="flex flex-col md:items-end">
              <Skeleton className="h-4 w-24 mb-1" />
              <Skeleton className="h-4 w-16" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
