/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import Link from "next/link";
import { BarSearch, Header, InfoBox, Navigation } from "@/Patterns";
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
import { useFolder, useInventory, useProduct } from "@/hooks";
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
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";

export function Search() {
  const pn = usePathname();
  const { SearchInventories } = useInventory();
  const { SearchFolders } = useFolder();
  const { SearchProducts } = useProduct();
  const [searchValue, setSearchValue] = useState<string>("");
  const [resInventories, setResInventories] = useState<TypeInventory[]>();
  const [resFolders, setResFolders] = useState<TypeFolder[]>();
  const [resProducts, setResProducts] = useState<TypeProduct[]>();
  const [totalResults, setTotalResults] = useState(0);

  useEffect(() => {
    async function petition() {
      const inventories = await SearchInventories(searchValue);
      const folders = await SearchFolders(searchValue);
      const products = await SearchProducts(searchValue);
      setResInventories(inventories);
      setResFolders(folders);
      setResProducts(products);
      if (searchValue === "") {
        setTotalResults(0);
      } else {
        const total =
          (inventories?.length ?? 0) +
          (folders?.length ?? 0) +
          (products?.length ?? 0);
        setTotalResults(total);
      }
    }
    petition();
  }, [searchValue]);

  return (
    <div className="pt-3">
      <Header
        title="Inventories"
        action={
          <Button variant="secondary" className="flex gap-1" size="xs" asChild>
            <Link href={`${pn}/create_inventory`}>
              <Plus className="w-4 h-4" />
              <span>Create a inventory</span>
            </Link>
          </Button>
        }
        back="/"
      />
      <Navigation
        buttons={[
          { text: "All inventories", href: "/inventories" },
          { text: "Search", href: `/inventories/search` },
        ]}
        point={{ show: true, animation: false }}
      />
      <BarSearch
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
          Perform a search of your inventories, folders or products
        </InfoBox>
      )}
      {searchValue !== "" && (
        <div>
          <ComponentValidator
            condition={
              searchValue !== "" &&
              resInventories?.length === 0 &&
              resFolders?.length === 0 &&
              resProducts?.length === 0
            }
            elementCheck={
              <InfoBox searchX>
                Perform a search of your inventories, folders or products
              </InfoBox>
            }
          />
          <ComponentValidator
            condition={
              searchValue !== "" &&
              resInventories === undefined &&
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
                {resInventories?.map(({ name, uuid }, i) => {
                  return (
                    <TableRow className="p-0" key={i}>
                      <TableCell className="flex px-0 items-center gap-1">
                        <Badge
                          variant="secondary"
                          className="w-10 h-10 flex items-center justify-center rounded-md p-0"
                        >
                          <Box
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
                              <Link href={`/inventories/${uuid}`}>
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
