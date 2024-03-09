"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
import {
  ArrowUpRight,
  Box,
  FileSymlink,
  MoreHorizontal,
  Pen,
  Search,
  Trash2,
} from "lucide-react";
import { TypeFetchInventories } from "@/types";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

interface InventoriesTableProps {
  dataInventory?: TypeFetchInventories | undefined;
}

const MotionDiv = ({
  uuid,
  i,
  children,
  className,
}: {
  uuid: string;
  i: number;
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <motion.div
      className={className}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {
          opacity: 0,
          position: "relative",
          left: -100,
        },
        visible: ({ delay }) => ({
          opacity: 1,
          position: "relative",
          left: 0,
          transition: {
            delay,
            duration: 0.2,
          },
        }),
      }}
      custom={{ delay: (i + 1) * 0.1 }}
      layoutId={uuid}
    >
      {children}
    </motion.div>
  );
};

export function InventoriesTable({ dataInventory }: InventoriesTableProps) {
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
          {dataInventory?.docs?.map(
            ({ name, uuid, createdAt, updatedAt }, i) => {
              const created = new Date(createdAt).toDateString();
              const updated = new Date(updatedAt).toDateString();
              return (
                <TableRow key={i}>
                  <TableCell>
                    <MotionDiv
                      i={i}
                      uuid={uuid}
                      className="flex items-center gap-1"
                    >
                      <Badge
                        variant="secondary"
                        className="w-10 h-10 flex items-center justify-center rounded-md p-0"
                      >
                        <Box strokeWidth={1.5} className="w-4 h-4 opacity-50" />
                      </Badge>
                      <span>{name}</span>
                    </MotionDiv>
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
                          <Link className="flex gap-1" href={`${pn}/${uuid}`}>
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
                            href={`${pn}/${uuid}/info`}
                          >
                            <Pen strokeWidth={1.5} className="h-4 w-4" />
                            <span>Edit inventory</span>
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link
                            className="flex gap-1"
                            href={`${pn}/${uuid}/search`}
                          >
                            <Search strokeWidth={1.5} className="h-4 w-4" />
                            <span>Search {name}</span>
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link
                            className="flex gap-1"
                            href={`${pn}/${uuid}/config`}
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
