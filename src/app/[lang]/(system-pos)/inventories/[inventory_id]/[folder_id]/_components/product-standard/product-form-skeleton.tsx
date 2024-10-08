import { Skeleton } from '@/components/ui/skeleton';

export function ProductFormSkeleton() {
  return (
    <div className="space-y-8 w-full py-5">
      {/* Main Image Skeleton */}
      <div className="space-y-2">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-48 w-full rounded-lg" />
      </div>

      {/* Input Fields Skeleton */}
      <div className="grid grid-cols-1 min-[320px]:grid-cols-2 gap-4">
        {[...Array(8)].map((_, index) => (
          <div key={index} className="space-y-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-10 w-full" />
          </div>
        ))}
      </div>

      {/* Description Skeleton */}
      <div className="space-y-2">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-32 w-full" />
      </div>

      {/* Discount Checkbox Skeleton */}
      <div className="flex items-center space-x-2">
        <Skeleton className="h-5 w-5 rounded" />
        <Skeleton className="h-4 w-32" />
      </div>

      {/* Additional Images Skeleton */}
      <div className="space-y-2">
        <Skeleton className="h-4 w-32" />
        <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
          {[...Array(5)].map((_, index) => (
            <Skeleton key={index} className="aspect-square rounded-lg" />
          ))}
        </div>
      </div>

      {/* Submit Button Skeleton */}
      <Skeleton className="h-10 w-full" />
    </div>
  );
}
