import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export function CardInventorySkeleton() {
  return (
    <Card className="w-full flex flex-col">
      <CardHeader className="flex-grow-0">
        <div className="flex items-center justify-between">
          <Skeleton className="h-6 w-3/4" />
          <Skeleton className="h-5 w-20" />
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="grid gap-4">
          <div className="flex items-start space-x-2">
            <Skeleton className="h-4 w-4 mt-0.5 flex-shrink-0" />
            <Skeleton className="h-4 w-full" />
          </div>
          <div className="flex items-center space-x-2">
            <Skeleton className="h-4 w-4 flex-shrink-0" />
            <Skeleton className="h-4 w-3/4" />
          </div>
          <div className="flex items-center space-x-2">
            <Skeleton className="h-4 w-4 flex-shrink-0" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        </div>
      </CardContent>
      <CardFooter className="mt-auto">
        <Skeleton className="h-9 w-full" />
      </CardFooter>
    </Card>
  );
}
