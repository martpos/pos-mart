import React from "react";
import { Check, ChevronsUpDown, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Command,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { useInventory } from "@/hooks";
import { TypeInventory } from "@/types";
import { Value } from "./AssignedInventories";

interface Props {
  inventories: TypeInventory[] | undefined;
  setInventories: React.Dispatch<
    React.SetStateAction<TypeInventory[] | undefined>
  >;
  value: Value | undefined;
  setValue: React.Dispatch<React.SetStateAction<Value | undefined>>;
}

export function Combox({
  inventories,
  setInventories,
  value,
  setValue,
}: Props) {
  const [open, setOpen] = React.useState(false);
  const { SearchInventories } = useInventory();

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        disabled={inventories !== undefined && inventories!.length === 0}
        asChild
      >
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between"
        >
          {value
            ? inventories?.find(({ uuid }) => uuid === value.value)?.name
            : "Search a inventory"}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="p-0">
        <Command>
          <CommandInput
            onValueChange={async (e) => {
              const inventories = await SearchInventories(e === "" ? " " : e);
              setInventories(inventories);
            }}
            placeholder="Inventory Id"
          />
          {inventories?.length !== 0 && (
            <CommandGroup>
              {inventories?.map(({ _id, uuid, name }) => (
                <CommandItem
                  key={_id}
                  value={uuid}
                  onSelect={(currentValue) => {
                    setValue(
                      currentValue === value?.value
                        ? undefined
                        : { name, value: currentValue }
                    );
                    setOpen(false);
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      value?.value === uuid ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {name}
                </CommandItem>
              ))}
            </CommandGroup>
          )}
        </Command>
      </PopoverContent>
    </Popover>
  );
}
