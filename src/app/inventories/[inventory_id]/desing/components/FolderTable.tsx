"use client";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
  Copy,
  FileSymlink,
  Folder,
  FolderInput,
  FolderOpen,
  MoreHorizontal,
  Pen,
  Trash2,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { useInventories, useInventoryFolders } from "@/context-mart";
import { toast } from "sonner";
import Image from "next/image";
import { useAccount } from "@/hooks";
import { not_picture_url } from "@/components/header-page/user-nav";

export function FolderTable() {
  const { dataInventoryFolders, inventoryFolders } = useInventoryFolders();
  const { dataInventories } = useInventories();
  const pn = usePathname();
  const { account } = useAccount();

  function copyText(text: string, success?: string) {
    navigator.clipboard.writeText(text);
    toast.success(success ?? `Text copied successfully ${text}`);
  }

  return (
    <div className="px-5">
      {dataInventoryFolders?.totalDocs !== 0 &&
        inventoryFolders?.length !== 0 && (
          <div className="border overflow-hidden rounded-lg">
            {inventoryFolders?.map(
              ({ name, uuid, createdAt, updatedAt }, i, arr) => {
                const created = new Date(createdAt).toDateString();
                const updated = new Date(updatedAt).toDateString();
                return (
                  <article
                    className={`flex group justify-between p-3 ${
                      i !== arr.length - 1 && "border-b"
                    }`}
                    key={i}
                  >
                    <div className="flex items-center gap-1">
                      <Folder
                        strokeWidth={1.5}
                        className="w-10 h-10 group-hover:ml-1 transition-all fill-yellow-500 text-yellow-500"
                      />
                      <div>
                        <span className="font-medium text-sm capitalize">
                          {name}
                        </span>
                        <p
                          onClick={() => copyText(uuid)}
                          className="opacity-50 cursor-pointer text-sm flex items-center gap-1"
                        >
                          {uuid}
                          <Copy className="w-3 h-3" />
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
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
                              href={`${pn}/${uuid}?ip=${
                                dataInventories?.page ?? 1
                              }&fp=${dataInventoryFolders?.page ?? 1}`}
                            >
                              <FolderInput
                                strokeWidth={1.5}
                                className="w-4 h-4"
                              />
                              <span>Enter</span>
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <Link
                              className="flex gap-1"
                              href={{
                                pathname: `${pn}/${uuid}/info`,
                                query: {
                                  ip: dataInventories?.page ?? 1,
                                  fp: dataInventoryFolders?.page ?? 1,
                                },
                              }}
                            >
                              <Pen strokeWidth={1.5} className="w-4 h-4" />
                              <span>Edit</span>
                            </Link>
                          </DropdownMenuItem>

                          <DropdownMenuItem asChild>
                            <Link
                              className="flex gap-1"
                              href={{
                                pathname: `${pn}/${uuid}/config`,
                                query: {
                                  ip: dataInventories?.page ?? 1,
                                  fp: dataInventoryFolders?.page ?? 1,
                                },
                              }}
                            >
                              <Trash2 strokeWidth={1.5} className="w-4 h-4" />
                              <span>Delete</span>
                            </Link>
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </article>
                  // <TableRow key={i}>
                  //   <TableCell className="flex items-center gap-1">
                  //     <Badge
                  //       variant="secondary"
                  //       className="w-10 h-10 flex items-center justify-center rounded-md p-0 bg-yellow-500/30 hover:bg-yellow-500/30"
                  //     >
                  //       <Folder
                  //         strokeWidth={1.5}
                  //         className="w-4 h-4 opacity-50 text-yellow-500"
                  //       />
                  //     </Badge>
                  //     <span className="capitalize max-w-[100px] whitespace-nowrap overflow-hidden text-ellipsis">
                  //       {name}
                  //     </span>
                  //   </TableCell>
                  //   <TableCell>{created}</TableCell>
                  //   <TableCell>{updated}</TableCell>
                  //   <TableCell>
                  //     <DropdownMenu>
                  //       <DropdownMenuTrigger asChild>
                  //         <Button size="xs" variant="ghost">
                  //           <MoreHorizontal className="w-4 h-4" />
                  //         </Button>
                  //       </DropdownMenuTrigger>
                  //       <DropdownMenuContent align="end">
                  //         <DropdownMenuItem asChild>
                  //           <Link
                  //             className="flex gap-1"
                  //             href={`${pn}/${uuid}?ip=${
                  //               dataInventories?.page ?? 1
                  //             }&fp=${dataInventoryFolders?.page ?? 1}`}
                  //           >
                  //             <FileSymlink strokeWidth={1.5} className="w-4 h-4" />
                  //             <span>Go to {name}</span>
                  //           </Link>
                  //         </DropdownMenuItem>
                  //         <DropdownMenuItem asChild>
                  //           <Link
                  //             className="flex gap-1"
                  //             href={{
                  //               pathname: `${pn}/${uuid}/info`,
                  //               query: {
                  //                 ip: dataInventories?.page ?? 1,
                  //                 fp: dataInventoryFolders?.page ?? 1,
                  //               },
                  //             }}
                  //           >
                  //             <Pen strokeWidth={1.5} className="w-4 h-4" />
                  //             <span>Edit Folder</span>
                  //           </Link>
                  //         </DropdownMenuItem>

                  //         <DropdownMenuItem asChild>
                  //           <Link
                  //             className="flex gap-1"
                  //             href={{
                  //               pathname: `${pn}/${uuid}/config`,
                  //               query: {
                  //                 ip: dataInventories?.page ?? 1,
                  //                 fp: dataInventoryFolders?.page ?? 1,
                  //               },
                  //             }}
                  //           >
                  //             <Trash2 strokeWidth={1.5} className="w-4 h-4" />
                  //             <span>Delete Folder</span>
                  //           </Link>
                  //         </DropdownMenuItem>
                  //       </DropdownMenuContent>
                  //     </DropdownMenu>
                  //   </TableCell>
                  // </TableRow>
                );
              }
            )}
          </div>
        )}
    </div>
  );
}
