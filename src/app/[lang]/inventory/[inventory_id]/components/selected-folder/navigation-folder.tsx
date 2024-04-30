import {
  Button,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components";
import { RefreshCcw, Search } from "lucide-react";
import React from "react";

export function NavigationFolder() {
  return (
    <nav className="flex gap-3">
      <Button className="border" variant="secondary">
        New Product
      </Button>
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="outline" className="w-fit px-[9px]">
              <RefreshCcw className={`icon`} />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Refresh products</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
      <div className="flex h-9 w-full rounded-lg border border-input bg-transparent text-sm overflow-hidden transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50">
        <span className="w-10 flex items-center justify-center h-full">
          <Search className="w-5 h-5 stroke-[1.5px] opacity-70" />
        </span>
        <input
          placeholder="Search an product"
          className="w-full h-full bg-transparent placeholder:text-muted-foreground focus:outline-none"
        />
      </div>
    </nav>
  );
}
