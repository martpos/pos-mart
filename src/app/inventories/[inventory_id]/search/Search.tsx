/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import Link from "next/link";
import {
  BarSearch,
  Header,
  HeaderSkeleton,
  InfoBox,
  Navigation,
  NavigationSkeleton,
} from "@/Patterns";
import { Button } from "@/components/ui/button";
import {
  Box,
  FileBox,
  Folder,
  MoreHorizontal,
  Package2,
  Plus,
} from "lucide-react";
import { usePathname } from "next/navigation";
import {
  useFolder,
  useGetAInventory,
  useGetFoldersInventory,
  useInventory,
  useProduct,
} from "@/hooks";
import { useEffect, useState } from "react";
import { TypeInventory } from "@/types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { TypeFolder } from "@/types/folder";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { TypeProduct } from "@/types/product";
import { motion } from "framer-motion";
import { ComponentValidator } from "@/components/ComponentValidator";
import { HeaderNav } from "../General";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";

export function Search() {
  const pn = usePathname();
  const { SearchInventoryFolders } = useFolder();
  const { SearchInventoryProducts } = useProduct();
  const [searchValue, setSearchValue] = useState<string>("");
  const [resFolders, setResFolders] = useState<TypeFolder[]>();
  const [resProducts, setResProducts] = useState<TypeProduct[]>();
  const [totalResults, setTotalResults] = useState(0);
  const { inventory } = useGetAInventory();
  const { refreshFolders } = useGetFoldersInventory();

  useEffect(() => {
    async function petition() {
      if (inventory === undefined) return;
      const folders = await SearchInventoryFolders(
        inventory?.uuid!,
        searchValue
      );
      const products = await SearchInventoryProducts(
        inventory?.uuid!,
        searchValue
      );
      setResFolders(folders);
      setResProducts(products);
      if (searchValue === "") {
        setTotalResults(0);
      } else {
        const total = (folders?.length ?? 0) + (products?.length ?? 0);
        setTotalResults(total);
      }
    }
    petition();
  }, [searchValue]);

  if (!inventory) {
    return (
      <>
        <HeaderSkeleton />
        <NavigationSkeleton />
        <InfoBox loading>Getting inventory. Please wait</InfoBox>
      </>
    );
  }

  return (
    <div>
      <HeaderNav refreshFolders={refreshFolders} inventory={inventory} />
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
        <InfoBox packageSearch>
          Search this inventory for folders or products
        </InfoBox>
      )}
      {searchValue !== "" && (
        <div>
          <ComponentValidator
            condition={
              searchValue !== "" &&
              resFolders?.length === 0 &&
              resProducts?.length === 0
            }
            elementCheck={
              <InfoBox searchX>
                No results were found, try searching with a specific name or an
                id or code of the folder or product
              </InfoBox>
            }
          />
          <ComponentValidator
            condition={
              searchValue !== "" &&
              resFolders === undefined &&
              resProducts === undefined
            }
            elementCheck={
              <InfoBox loading>
                Searching for an inventory, folder or a product
              </InfoBox>
            }
          />
          <div className="px-3">
            <Table>
              <TableBody>
                {resFolders?.map(({ name, uuid, inventory_id }, i) => {
                  return (
                    <TableRow key={i}>
                      <TableCell className="flex px-0 items-center gap-1">
                        <Badge
                          variant="secondary"
                          className="w-10 h-10 flex items-center justify-center rounded-md p-0"
                        >
                          <Folder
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
                                href={`/inventories/${inventory_id}/${uuid}`}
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
                {resProducts?.map(
                  ({ name, inventory_id, folder_id, uuid }, i) => {
                    return (
                      <TableRow key={i}>
                        <TableCell className="flex  items-center gap-1">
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
                  }
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      )}
    </div>
  );
}
