import { ActionPanelSkeleton } from "@/components/ActionPanel";
import { LayoutPage } from "@/components/LayoutPage";
import { Skeleton } from "@/components/ui/skeleton";

export function SkeletonInventoryId() {
  return (
    <div className="w-full flex flex-col items-center">
      <LayoutPage>
        <ActionPanelSkeleton />
        <div className="p-3">
          <div className="w-full">
            <h2 className="text-2xl font-semibold pb-3">Folders</h2>
          </div>
          <div className="h-[300px] flex flex-col gap-1">
            <Skeleton className="w-full h-[40px]" />
            <Skeleton className="w-full h-[40px]" />
          </div>
        </div>
        <div className="p-3">
          <div className="w-full">
            <h2 className="text-2xl font-semibold pb-3">Products</h2>
          </div>
          <div className="h-[300px] flex flex-col gap-1">
            <Skeleton className="w-full h-[40px]" />
            <Skeleton className="w-full h-[40px]" />
            <Skeleton className="w-full h-[40px]" />
            <Skeleton className="w-full h-[40px]" />
          </div>
        </div>
        <div></div>
      </LayoutPage>
    </div>
  );
}
