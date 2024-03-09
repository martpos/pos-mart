import {
  Badges,
  BadgesSkeleton,
  Header,
  Navigation,
  Pagination,
  PaginationSkeleton,
} from "@/Patterns";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import Link from "next/link";

export function PanelOnLoad() {
  return (
    <>
      <Header
        title="Inventories"
        action={
          <Button variant="secondary" className="flex gap-1" size="xs" asChild>
            <Link href="">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Loading</span>
            </Link>
          </Button>
        }
        back="/"
      />
      <Navigation
        buttons={[
          { text: "All inventories", href: "/inventories" },
          { text: "Search", href: `` },
        ]}
      />
      <BadgesSkeleton badges={2} />
      <PaginationSkeleton />
    </>
  );
}
