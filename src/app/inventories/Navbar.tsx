import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { RefreshCcw } from "lucide-react";
import Link from "next/link";
import React from "react";

interface Props {
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  funtionRefresh: () => void;
  value?: string;
  hrefButtonPrincipal: string;
  textButtonPrincipal: string;
  textToolpitButtonPrincipal?: string;
  placeholderInput: string;
  className?: string;
}

export default function Navbar({
  funtionRefresh,
  hrefButtonPrincipal,
  textButtonPrincipal,
  textToolpitButtonPrincipal = "Refresh",
  placeholderInput,
  value,
  className,
  onChange,
}: Props) {
  return (
    <section className={`flex gap-3 ${className}`}>
      <Input
        type="search"
        defaultValue={value}
        onChange={onChange}
        placeholder={placeholderInput}
      />
      <TooltipProvider delayDuration={100}>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button size="icon" variant="outline" onClick={funtionRefresh}>
              <RefreshCcw strokeWidth={1} />
            </Button>
          </TooltipTrigger>
          <TooltipContent>{textToolpitButtonPrincipal}</TooltipContent>
        </Tooltip>
      </TooltipProvider>
      <Button asChild>
        <Link href={hrefButtonPrincipal}>{textButtonPrincipal}</Link>
      </Button>
    </section>
  );
}

export function NavbarLoading() {
  return (
    <div className="flex px-3 flex-col gap-3">
      <Skeleton className="w-full h-[40px]" />
    </div>
  );
}
