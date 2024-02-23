import { ActionPanelSkeleton } from "@/components/ActionPanel";
import { Skeleton } from "@/components/ui/skeleton";

export function Loading() {
  return (
    <>
      <ActionPanelSkeleton />
      <div className="w-full px-3 py-6 flex flex-col gap-3">
        <Skeleton className="w-full h-[40px] " />
        <Skeleton className="w-full h-[700px] " />
      </div>
    </>
  );
}
