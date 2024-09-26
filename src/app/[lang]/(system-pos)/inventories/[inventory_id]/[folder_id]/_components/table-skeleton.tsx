import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ChevronDown } from 'lucide-react';

export function TableSkeleton() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-3 items-center">
        <Skeleton className="h-8 min-w-[200px]" />
        <Button variant="outline" className="ml-auto" disabled>
          Columns <ChevronDown className="ml-2 h-4 w-4" />
        </Button>
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              {Array.from({ length: 5 }).map((_, index) => (
                <TableHead key={index} className="whitespace-nowrap">
                  <Skeleton className="h-4 w-[100px]" />
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {Array.from({ length: 10 }).map((_, rowIndex) => (
              <TableRow key={rowIndex}>
                {Array.from({ length: 5 }).map((_, cellIndex) => (
                  <TableCell key={cellIndex} className="whitespace-nowrap">
                    <Skeleton className="h-4 w-[100px]" />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end space-x-2 py-4">
        <div className="flex-1 text-sm text-muted-foreground">
          <Skeleton className="h-4 w-[100px]" />
        </div>
        <Button variant="outline" disabled>
          Previous
        </Button>
        <Button variant="outline" disabled>
          Next
        </Button>
      </div>
    </div>
  );
}
