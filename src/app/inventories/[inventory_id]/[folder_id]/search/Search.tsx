/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import Link from "next/link";
import {
  BarSearch,
  HeaderSkeleton,
  InfoBox,
  NavigationSkeleton,
} from "@/Patterns";
import { Button } from "@/components/ui/button";
import { FileBox, Folder, MoreHorizontal } from "lucide-react";
import { usePathname } from "next/navigation";
import {
  useFolder,
  useGetAFolder,
  useGetAInventory,
  useGetFolderProducts,
  useGetFoldersInventory,
  useProduct,
} from "@/hooks";
import { useEffect, useState } from "react";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { TypeFolder } from "@/types/folder";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { TypeProduct } from "@/types/product";
import { ComponentValidator } from "@/components/ComponentValidator";
import { PanelFolder } from "../../Modules";
import { PanelProduct } from "../Modules";

export function Search() {
  const { SearchFolderProducts } = useProduct();
  const [searchValue, setSearchValue] = useState<string>("");
  const [resProducts, setResProducts] = useState<TypeProduct[]>();
  const [totalResults, setTotalResults] = useState(0);
  const { inventory } = useGetAInventory();
  const { folder } = useGetAFolder();
  const { dataProducts, refreshProducts } = useGetFolderProducts();

  useEffect(() => {
    async function petition() {
      if (folder === undefined) return;
      const products = await SearchFolderProducts(folder?.uuid!, searchValue);
      setResProducts(products);
      if (searchValue === "") {
        setTotalResults(0);
      } else {
        const total = products?.length ?? 0;
        setTotalResults(total);
      }
    }
    petition();
  }, [searchValue]);

  if (!folder) {
    return (
      <>
        <HeaderSkeleton />
        <NavigationSkeleton />
        <InfoBox loading>Getting Folder. Please wait</InfoBox>
      </>
    );
  }

  return (
    <div>
      <PanelProduct
        inventory={inventory}
        folder={folder}
        dataProducts={dataProducts}
        refreshProducts={refreshProducts}
      />
      <BarSearch
        placeholder="Search this inventory for a folder or product"
        onChangeValue={(e) => {
          setTotalResults(0);
          setSearchValue(e);
        }}
      />
      <span className="text-sm px-3 opacity-50 flex items-baseline h-5">
        Results {totalResults}
      </span>
      {searchValue === "" && (
        <InfoBox packageSearch>Search this folder a product</InfoBox>
      )}
      {searchValue !== "" && (
        <div>
          <ComponentValidator
            condition={searchValue !== "" && resProducts?.length === 0}
            elementCheck={
              <InfoBox searchX>
                No results were found, try searching with a specific name or an
                id or code of the folder or product
              </InfoBox>
            }
          />
          <ComponentValidator
            condition={searchValue !== "" && resProducts === undefined}
            elementCheck={
              <InfoBox loading>
                Searching for an inventory, folder or a product
              </InfoBox>
            }
          />
          <div className="px-3">
            <Table>
              <TableBody>
                {resProducts?.map(({ name, inventory_id, folder_id }, i) => {
                  return (
                    <TableRow key={i}>
                      <TableCell className="flex px-0 items-center gap-1">
                        <Badge
                          variant="secondary"
                          className="w-10 h-10 flex items-center justify-center rounded-md p-0"
                        >
                          <FileBox
                            strokeWidth={1.5}
                            className="w-4 h-4 opacity-50"
                          />
                        </Badge>
                        <span>{name}</span>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button size="xs" variant="ghost">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem asChild>
                              <Link
                                href={`/inventories/${inventory_id}/${folder_id}`}
                              >
                                Go to {name}
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem disabled>
                              Edit inventory
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </div>
      )}
    </div>
  );
}
