"use client";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useInventories } from "@/context-mart";
import { usePathname } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Box,
  FileSymlink,
  MoreHorizontal,
  Pen,
  Search,
  Trash2,
} from "lucide-react";

export function InventoriesTable() {
  const { dataInventories } = useInventories();
  const pn = usePathname();
  return (
    <div className="px-3">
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
          {dataInventories?.docs?.map(
            ({ name, uuid, createdAt, updatedAt }, i) => {
              const created = new Date(createdAt).toDateString();
              const updated = new Date(updatedAt).toDateString();
              return (
                <TableRow key={i}>
                  <TableCell className="flex items-center gap-1">
                    <Badge
                      variant="secondary"
                      className="w-10 h-10 flex items-center justify-center rounded-md p-0 bg-blue-500/20 hover:bg-blue-500/20"
                    >
                      <Box
                        strokeWidth={1.5}
                        className="w-4 h-4 opacity-50 text-blue-500"
                      />
                    </Badge>
                    <span className="capitalize max-w-[100px] whitespace-nowrap overflow-hidden text-ellipsis">
                      {name}
                    </span>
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
                            href={{
                              pathname: `${pn}/${uuid}`,
                              query: {
                                ip: dataInventories?.page ?? 1,
                              },
                            }}
                          >
                            <FileSymlink
                              strokeWidth={1.5}
                              className="h-4 w-4"
                            />
                            <span>Go to {name}</span>
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link
                            className="flex gap-1"
                            href={{
                              pathname: `${pn}/${uuid}/info`,
                              query: {
                                ip: dataInventories?.page ?? 1,
                              },
                            }}
                          >
                            <Pen strokeWidth={1.5} className="h-4 w-4" />
                            <span>Edit inventory</span>
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link
                            className="flex gap-1"
                            href={{
                              pathname: `${pn}/${uuid}/search`,
                              query: {
                                ip: dataInventories?.page ?? 1,
                              },
                            }}
                          >
                            <Search strokeWidth={1.5} className="h-4 w-4" />
                            <span>Search {name}</span>
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link
                            className="flex gap-1"
                            href={{
                              pathname: `${pn}/${uuid}/config`,
                              query: {
                                ip: dataInventories?.page ?? 1,
                              },
                            }}
                          >
                            <Trash2 strokeWidth={1.5} className="h-4 w-4" />
                            Delete inventory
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
    </div>
  );
}
