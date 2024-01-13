import { Separator } from "../ui/separator";
import { Skeleton } from "../ui/skeleton";

export function ActionPanelSkeleton() {
  return (
    <div className="w-full flex flex-col justify-center">
      <div className="w-full max-w-[730px] px-3 pb-4">
        <div className="h-[50px] flex items-center justify-between">
          <Skeleton className="w-[120px] h-[20px]" />
          <Skeleton className="w-[30px] h-[30px]" />
        </div>
        <div className="h-[60px] flex gap-2 flex-col">
          <Skeleton className="w-[250px] h-[30px]" />
          <Skeleton className="w-[150px] h-[15px]" />
        </div>
        <div className="flex gap-4 h-[35px] items-center justify-between">
          <Skeleton className="w-[250px] h-[35px]" />
          <Skeleton className="w-[150px] h-[35px]" />
        </div>
      </div>
      <Separator />
    </div>
  );
}
