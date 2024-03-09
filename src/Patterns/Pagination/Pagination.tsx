import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { ChevronLeft, ChevronRight, RefreshCcw } from "lucide-react";

interface PaginationProps {
  page?: number | string;
  results?: number | string;
  refresh?: () => void;
  back?: {
    onClick?: () => void;
    disabled: boolean;
  };
  next?: {
    onClick?: () => void;
    disabled: boolean;
  };
  className?: string;
}

export function Pagination(props: PaginationProps) {
  const { page = 2, results = 10, refresh, back, next, className } = props;
  return (
    <section
      className={`h-12 flex items-center justify-between px-3 ${className}`}
    >
      <div className="flex items-center gap-1">
        <Button
          onClick={refresh}
          className="flex gap-1 opacity-50 hover:opacity-100"
          variant="ghost"
          size="xs"
        >
          <RefreshCcw strokeWidth={1.5} className="w-4 h-4" />
        </Button>
        <span className="text-sm opacity-50">Page {page ?? 1}</span>
        <Separator orientation="vertical" className="h-4 mx-3" />
        <span className="text-sm opacity-50">Results {results ?? 0}</span>
      </div>
      <div className="flex gap-1">
        <Button
          disabled={back?.disabled}
          onClick={back?.onClick}
          className="flex gap-1"
          variant="secondary"
          size="xs"
        >
          <ChevronLeft strokeWidth={1.5} className="w-4 h-4" />
        </Button>
        <Button
          disabled={next?.disabled}
          onClick={next?.onClick}
          className="flex gap-1"
          variant="secondary"
          size="xs"
        >
          <ChevronRight strokeWidth={1.5} className="w-4 h-4" />
        </Button>
      </div>
    </section>
  );
}
export function PaginationSkeleton() {
  return (
    <section className={"h-12 flex items-center justify-between px-3"}>
      <div className="flex items-center gap-1">
        <Skeleton className="h-9 w-[170px]" />
      </div>
      <div className="flex gap-1">
        <Button disabled className="flex gap-1" variant="secondary" size="xs">
          <ChevronLeft strokeWidth={1.5} className="w-4 h-4 opacity-0" />
        </Button>
        <Button disabled className="flex gap-1" variant="secondary" size="xs">
          <ChevronRight strokeWidth={1.5} className="w-4 h-4 opacity-0" />
        </Button>
      </div>
    </section>
  );
}
