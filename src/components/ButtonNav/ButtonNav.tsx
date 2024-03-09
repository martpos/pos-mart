import Link from "next/link";
import { Button } from "../ui/button";

interface ButtonNavLinkProps {
  active?: boolean;
  children?: string;
  href?: string;
}

export function ButtonNav({
  active = false,
  children = "Button",
  href = "",
}: ButtonNavLinkProps) {
  return (
    <div
      className={`w-fit pb-1 border-b-2 transition-colors ${
        active ? "border-blue-500" : "border-transparent"
      } `}
    >
      <Button
        className={`${active && "text-blue-500 hover:text-blue-500"}`}
        variant="ghost"
        size="xs"
        asChild
      >
        <Link href={href}>{children}</Link>
      </Button>
    </div>
  );
}
