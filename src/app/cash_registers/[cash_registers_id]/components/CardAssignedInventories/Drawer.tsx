/* eslint-disable react-hooks/exhaustive-deps */
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useInventory } from "@/hooks";
import { ACashRegisters, useCashRegisters } from "@/hooks/use-cashRegisters";
import { TypeInventory } from "@/types";
import { Plus, X } from "lucide-react";
import { useEffect, useState } from "react";
import { handleAssignInventories } from "../../hadlers";

interface Props {
  cashRegister: ACashRegisters | undefined;
  RefreshCashRegister: () => void;
}

export function DrawerSearchInventory({
  cashRegister,
  RefreshCashRegister,
}: Props) {
  const [searchValue, setSearchValue] = useState("");
  const { SearchInventories } = useInventory();
  const [inventories, setInventories] = useState<TypeInventory[]>();
  const { AssignInventories } = useCashRegisters();

  useEffect(() => {
    const fecth = async () => {
      const inventories = await SearchInventories(
        searchValue === "" ? "e" : searchValue
      );
      setInventories(inventories);
    };
    fecth();
  }, [searchValue]);

  return (
    <div>
      <Drawer>
        <DrawerTrigger asChild>
          <Button variant="secondary" className="flex gap-2 px-3 w-full">
            <Plus className="h-4 w-4 flex items-center justify-center" />
            Add a inventory
          </Button>
        </DrawerTrigger>
        <DrawerContent className="h-[95dvh]">
          <DrawerHeader>
            <DrawerTitle className="text-3xl text-center font-black capitalize tracking-tighter">
              Assign an inventory
            </DrawerTitle>
            <DrawerDescription>
              <div className="w-full flex justify-center">
                <div className="flex w-full md:w-[700px] border rounded-md bg-white dark:bg-black">
                  <input
                    value={searchValue}
                    onChange={(e) => {
                      setSearchValue(e.target.value);
                    }}
                    className="w-full text-sm bg-transparent focus:outline-none pl-3"
                    placeholder="Search a inventory"
                    type={"text"}
                  />
                  <span
                    onClick={() => {
                      setSearchValue("");
                    }}
                    className="h-[40px] cursor-pointer w-[50px] flex items-center justify-center"
                  >
                    <X strokeWidth={1.5} />
                  </span>
                </div>
              </div>
            </DrawerDescription>
          </DrawerHeader>
          <ScrollArea>
            <div className="flex flex-col pb-5 gap-1 md:items-center">
              {inventories?.map(({ _id, name, uuid }) => {
                return (
                  <section
                    className="flex justify-between md:w-[700px] rounded-md items-center mx-4 p-2 border"
                    key={_id}
                  >
                    <div>
                      <span>{name}</span>
                      <p className="text-sm text-neutral-500">ID {uuid}</p>
                    </div>
                    <DrawerClose asChild>
                      <Button
                        onClick={() => {
                          handleAssignInventories({
                            AssignInventories,
                            cashRegister,
                            RefreshCashRegister,
                            value: {
                              value: uuid,
                              name: name,
                            },
                          });
                        }}
                        variant="secondary"
                        size="xs"
                      >
                        Add
                      </Button>
                    </DrawerClose>
                  </section>
                );
              })}
            </div>
          </ScrollArea>
        </DrawerContent>
      </Drawer>
    </div>
  );
}
