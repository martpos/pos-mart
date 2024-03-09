/* eslint-disable react-hooks/exhaustive-deps */

"use client";
import {
  useGetAInventory,
  useGetFoldersInventory,
  useGetInventoryProducts,
} from "@/hooks";
import { useParams, usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { FileSymlink, Folder, Pen, Trash2 } from "lucide-react";
import Link from "next/link";
import {
  Badges,
  BadgesSkeleton,
  InfoBox,
  Pagination,
  PaginationSkeleton,
} from "@/Patterns";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react";
import { GettingInventory, HeaderNav } from "./General";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export function Inventory() {
  const pn = usePathname();
  const { inventory, dataInventory } = useGetAInventory();
  const { dataFolders, refreshFolders } = useGetFoldersInventory();
  const { dataProducts } = useGetInventoryProducts();
  const { inventory_id }: any = useParams();
  const { push } = useRouter();
  const CountPage = dataFolders?.page ?? 1;

  const next = () => {
    if (dataFolders === undefined) return;
    const count = CountPage + 1;
    push(`/inventories/${inventory_id}/?folder_page=${count}`);
  };

  const back = () => {
    if (dataFolders === undefined) return;
    const count = CountPage - 1;
    push(`/inventories/${inventory_id}/?folder_page=${count}`);
  };

  if (dataInventory === undefined) {
    return <GettingInventory />;
  }

  if (dataFolders === undefined) {
    return (
      <div>
        <div className="px-3 pt-3">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/inventories">Inventories</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="scale-75" />
              <BreadcrumbItem>
                <BreadcrumbPage>Inventory {inventory?.name}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
        <HeaderNav refreshFolders={refreshFolders} inventory={inventory} />
        <BadgesSkeleton badges={1} />
        <PaginationSkeleton />
        <InfoBox loading>
          Searching your folders, this may take a while. please wait
        </InfoBox>
      </div>
    );
  }

  return (
    <div>
      <HeaderNav refreshFolders={refreshFolders} inventory={inventory} />
      <Badges
        badges={[
          { label: "Folders", fact: dataFolders?.totalDocs },
          { label: "Products", fact: dataProducts?.totalDocs },
        ]}
      />
      <Pagination
        page={dataFolders?.page}
        results={dataFolders?.docs?.length}
        back={{ disabled: (dataFolders?.page ?? 1) === 1, onClick: back }}
        next={{
          disabled: (dataFolders?.page! ?? 1) >= dataFolders?.totalPages!,
          onClick: next,
        }}
        refresh={refreshFolders}
      />
      {dataFolders?.totalDocs === 0 && (
        <InfoBox error>
          You do not have any folders created in this inventory
        </InfoBox>
      )}
      {dataFolders.totalDocs !== 0 && dataFolders?.docs?.length === 0 && (
        <InfoBox error>No folders</InfoBox>
      )}
      <div className="px-3">
        {dataFolders.totalDocs !== 0 && dataFolders?.docs?.length !== 0 && (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Creation date</TableHead>
                <TableHead>Last update</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {dataFolders?.docs?.map(
                ({ name, uuid, createdAt, updatedAt }, i) => {
                  const created = new Date(createdAt).toDateString();
                  const updated = new Date(updatedAt).toDateString();
                  return (
                    <TableRow key={i}>
                      <TableCell className="flex items-center gap-1">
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
                      <TableCell>{created}</TableCell>
                      <TableCell>{updated}</TableCell>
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
                                className="flex gap-1"
                                href={`${pn}/${uuid}`}
                              >
                                <FileSymlink
                                  strokeWidth={1.5}
                                  className="w-4 h-4"
                                />
                                <span>Go to {name}</span>
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                              <Link className="flex gap-1" href="">
                                <Pen strokeWidth={1.5} className="w-4 h-4" />
                                <span>Edit Folder</span>
                              </Link>
                            </DropdownMenuItem>

                            <DropdownMenuItem asChild>
                              <Link className="flex gap-1" href="">
                                <Trash2 strokeWidth={1.5} className="w-4 h-4" />
                                <span>Delete Folder</span>
                              </Link>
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
        )}
      </div>
    </div>
  );
}
