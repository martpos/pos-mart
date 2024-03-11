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
import { TypeFetchFolders } from "@/types/folder";
import { FileSymlink, Folder, MoreHorizontal, Pen, Trash2 } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface FolderTableProps {
  dataFolders: TypeFetchFolders | undefined;
}

export function FolderTable({ dataFolders }: FolderTableProps) {
  const pn = usePathname();
  return (
    dataFolders?.totalDocs !== 0 &&
    dataFolders?.docs?.length !== 0 && (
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
          {dataFolders?.docs?.map(({ name, uuid, createdAt, updatedAt }, i) => {
            const created = new Date(createdAt).toDateString();
            const updated = new Date(updatedAt).toDateString();
            return (
              <TableRow key={i}>
                <TableCell className="flex items-center gap-1">
                  <Badge
                    variant="secondary"
                    className="w-10 h-10 flex items-center justify-center rounded-md p-0"
                  >
                    <Folder strokeWidth={1.5} className="w-4 h-4 opacity-50" />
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
                        <Link className="flex gap-1" href={`${pn}/${uuid}`}>
                          <FileSymlink strokeWidth={1.5} className="w-4 h-4" />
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
          })}
        </TableBody>
      </Table>
    )
  );
}
