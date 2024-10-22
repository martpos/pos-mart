import { Button, ScrollArea } from '@/components/ui';
import { Printer, ScanBarcode, Trash } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
export function SkeletonProducts() {
  return (
    <ScrollArea className="flex-1">
      <div className="w-full grid gap-4 pb-4 max-[1150px]:grid-cols-1 max-[1250px]:grid-cols-2 grid-cols-3">
        {Array(12)
          .fill(0)
          .map((_, i) => (
            <div
              key={i}
              className="p-4 cursor-pointer dark:bg-card bg-accent overflow-hidden flex items-center gap-3 rounded-md"
            >
              <Skeleton className="w-[65px] h-[65px] rounded-md" />
              <div className="flex w-full flex-col gap-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-4 w-1/4" />
              </div>
            </div>
          ))}
      </div>
    </ScrollArea>
  );
}

export function SkeletonPOS() {
  return (
    <div className="flex h-[calc(100dvh-64px)] md:pl-[24px]">
      <div className="flex-1 max-md:hidden flex flex-col gap-4 pt-4 md:pr-4">
        <h2 className="text-xl flex items-center gap-2">
          <Skeleton className="h-6 w-24" />
          <Skeleton className="h-6 w-16" />
        </h2>
        <Skeleton className="h-10 w-full" />
        <SkeletonProducts />
      </div>
      <div className="w-full md:border-l dark:border-muted/80 md:w-[450px] md:min-w-[450px] flex flex-col">
        <div className="flex justify-between gap-3 p-4 border-b items-center w-full">
          <Skeleton className="h-6 w-32" />
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" disabled>
              <Printer className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden" disabled>
              <ScanBarcode className="w-5 h-5" />
            </Button>
          </div>
        </div>
        <ScrollArea className="flex-1 w-full">
          <div className="p-4 w-full space-y-4">
            {Array(6)
              .fill(0)
              .map((_, i) => (
                <div key={i} className="py-2 dark:border-muted/50 w-full flex flex-col gap-3">
                  <div className="flex gap-3 w-full items-start">
                    <Skeleton className="w-[72px] h-[72px] rounded-md" />
                    <div className="flex w-full flex-col gap-2">
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-4 w-1/2" />
                      <div className="flex items-center gap-3">
                        <Skeleton className="h-6 w-24" />
                        <Skeleton className="h-8 w-8 rounded-full" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </ScrollArea>
        <div className="border-t dark:border-muted/80 p-4">
          <ul className="space-y-2 dark:bg-card bg-accent rounded-md p-3">
            {Array(4)
              .fill(0)
              .map((_, i) => (
                <li key={i} className="flex text-sm justify-between items-center">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-4 w-16" />
                </li>
              ))}
            <div className="border-b border-dashed" />
            <li className="flex text-xl font-semibold justify-between items-center">
              <Skeleton className="h-6 w-16" />
              <Skeleton className="h-6 w-24" />
            </li>
          </ul>
          <div className="mt-3 flex justify-between gap-3">
            <Button size="icon" variant="destructive" className="min-w-10 w-10 h-10" disabled>
              <Trash className="w-4 h-5" />
            </Button>
            <Button size="lg" className="w-full" disabled>
              <Skeleton className="h-4 w-16" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
