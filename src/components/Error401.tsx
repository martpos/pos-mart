import Link from "next/link";
import { Button } from "./ui/button";

interface Props {
  message: string;
  href: string;
  linkText: string;
}

export function Error401({ message, href, linkText }: Props) {
  return (
    <div className="w-full h-[80dvh] justify-center flex flex-col items-center gap-2">
      <span className="text-3xl md:w-[700px] text-center font-black tracking-tighter">
        {message}
      </span>
      <Button asChild variant="secondary">
        <Link href={href}>{linkText}</Link>
      </Button>
    </div>
  );
}
