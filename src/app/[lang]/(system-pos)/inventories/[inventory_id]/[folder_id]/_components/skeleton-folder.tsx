import { Skeleton } from '@/components/ui/skeleton';

export function SkeletonFolder() {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex justify-between w-full items-center gap-1">
        <div className="flex items-center gap-1">
          <Skeleton className="w-7 h-7 rounded-full" />
          <Skeleton className="h-6 w-32" />
        </div>
        <Skeleton className="h-10 w-10 rounded-full" />
      </div>
      <div className="flex max-md:flex-col gap-3 md:items-center">
        {[...Array(4)].map((_, index) => (
          <div
            key={index}
            className="text-sm w-full p-3 rounded-lg border dark:border-muted/50 border-muted dark:bg-card bg-accent"
          >
            <Skeleton className="h-4 w-24 mb-2" />
            <Skeleton className="h-6 w-16" />
          </div>
        ))}
      </div>
      <div className="flex gap-3 items-center">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-10 w-32" />
        <Skeleton className="h-10 w-36" />
      </div>
      <div className="h-[200px] border dark:border-muted/50 border-muted rounded-md w-full dark:bg-card bg-accent flex items-center justify-center">
        <Skeleton className="h-6 w-32" />
      </div>
    </div>
  );
}
