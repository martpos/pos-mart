import { ActionPanelSkeleton } from "@/components/ActionPanel";
import { Skeleton } from "@/components/ui/skeleton";

export function SkeletonPage() {
  return (
    <div>
      <ActionPanelSkeleton />
      <Skeleton className="h-[400px] mx-3" />
      <Skeleton className="h-[200px] mx-3 mt-3" />
    </div>
  );
}
