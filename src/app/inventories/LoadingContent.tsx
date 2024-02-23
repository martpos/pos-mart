import { Skeleton } from "@/components/ui/skeleton";

export function LoadingContent() {
  return (
    <div className="px-3 flex flex-col gap-3">
      <section className="flex flex-col gap-1 h-[616px]">
        <Skeleton className="h-[40px] w-full" />
        <Skeleton className="h-[568px] w-full" />
      </section>
    </div>
  );
}
