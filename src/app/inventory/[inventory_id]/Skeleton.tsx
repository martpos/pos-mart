import { ActionPanelSkeleton } from "@/components/ActionPanel";
import { LayoutPage } from "@/components/LayoutPage";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";

export function SkeletonInventoryId() {
  return (
    <div className="w-full flex flex-col items-center">
      <LayoutPage>
        <ActionPanelSkeleton />
        <div className="w-full px-3 flex flex-col gap-3">
          <Skeleton className="w-full h-[40px]" />
          <Skeleton className="w-full h-[300px]" />
        </div>
        <Separator />
        <div className="w-full px-3 flex flex-col gap-3">
          <Skeleton className="w-full h-[40px]" />
          <Skeleton className="w-full h-[300px]" />
        </div>
      </LayoutPage>
    </div>
  );
}
