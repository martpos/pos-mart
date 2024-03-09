import { Badge } from "@/components/ui/badge";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";

export interface BadgesType {
  label?: string;
  fact?: string | number;
}

export interface BadgesProps {
  badges?: BadgesType[];
  className?: string;
}

export function Badges(props: BadgesProps) {
  const {
    badges = [
      { label: "Total", fact: 9067 },
      { label: "Likes", fact: 40101 },
    ],
    className,
  } = props;
  return (
    <section className={`mx-3 h-24 flex items-center ${className}`}>
      <ScrollArea className="w-full">
        <div className="w-full flex gap-1">
          {badges.map(({ label, fact }, i) => {
            return (
              <Badge
                key={i}
                variant="secondary"
                className="w-full text-base h-16 rounded-lg flex flex-col items-start justify-center"
              >
                <span className="flex items-center font-normal opacity-60">
                  {label}
                </span>
                <span className="font-normal">{fact?.toLocaleString()}</span>
              </Badge>
            );
          })}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </section>
  );
}

interface BadgesSkeletonProps {
  badges?: 0 | 1 | 2;
}

export function BadgesSkeleton({ badges = 0 }: BadgesSkeletonProps) {
  const array = [[0], [0, 0], [0, 0, 0]];
  return (
    <section className={`mx-3 h-24 flex items-center`}>
      <ScrollArea className="w-full">
        <div className="w-full flex gap-1">
          {array[badges].map((i) => {
            return <Skeleton key={i} className="w-full h-16 rounded-lg" />;
          })}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </section>
  );
}
