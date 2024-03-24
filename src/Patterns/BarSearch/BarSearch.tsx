"use client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Search } from "lucide-react";
import { useState } from "react";

interface BarSearchProps {
  onChangeValue?: (value: string) => any;
  placeholder?: string;
}

export function BarSearch({
  onChangeValue = () => {},
  placeholder = "Search an inventory, folder and producto",
}: BarSearchProps) {
  const [searchValue, setSearchValue] = useState("");
  return (
    <section className="px-3 gap-1 h-14 flex justify-between items-center w-full">
      <Badge
        variant="secondary"
        className="flex font-normal bg-muted/70 p-0 items-center justify-between w-full h-10 rounded-md"
      >
        <div className="flex items-center w-full">
          <span className="w-10 h-10 flex items-center justify-center">
            <Search strokeWidth={1.5} className="w-4 h-4 opacity-50" />
          </span>
          <input
            onChange={(e) => {
              onChangeValue(e.target.value);
              setSearchValue(e.target.value);
            }}
            value={searchValue}
            className="bg-muted/70 text-sm w-full focus:outline-none placeholder:text-neutral-500"
            placeholder={placeholder}
            type="text"
          />
        </div>
      </Badge>
      <div className="flex items-center justify-end">
        <Button
          onClick={() => {
            setSearchValue("");
            onChangeValue("");
          }}
          size="default"
          variant="outline"
        >
          Clear
        </Button>
      </div>
    </section>
  );
}

//f3/f4/f6
