import Link from "next/link";
import { Button } from "../ui/button";

interface ButtonNavLinkProps {
  active?: boolean;
  children?: string;
  href?: string;
  queryKey?: { [key: string]: string | number } | null | undefined;
}

export function ButtonNav({
  active = false,
  children = "Button",
  href = "",
  queryKey = null,
}: ButtonNavLinkProps) {
  return (
    <div
      className={`w-fit pb-2 border-b transition-colors ${
        active
          ? "border-neutral-950 dark:border-neutral-50 "
          : "border-transparent"
      } `}
    >
      <Button className="px-3" variant="ghost" size="xs" asChild>
        <Link
          className={
            active
              ? "dark:text-neutral-50 text-neutral-950"
              : "dark:text-neutral-50/70 text-neutral-950/50"
          }
          href={{
            pathname: href,
            query: queryKey,
          }}
        >
          {children}
        </Link>
      </Button>
    </div>
  );
}
