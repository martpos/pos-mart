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
    <section className="px-3 h-14 flex items-center w-full">
      <Badge
        variant="secondary"
        className="flex font-normal p-0 items-center gap-3 justify-between w-full h-10 rounded-md"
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
            className="bg-transparent text-sm w-full focus:outline-none"
            placeholder={placeholder}
            type="text"
          />
        </div>
        <div className="flex items-center ">
          <Separator orientation="vertical" className="h-10 mr-3" />
          <Button
            onClick={() => {
              setSearchValue("");
              onChangeValue("");
            }}
            className="mr-3"
            size="xs"
            variant="secondary"
          >
            Clear
          </Button>
        </div>
      </Badge>
    </section>
  );
}

//f3/f4/f6
