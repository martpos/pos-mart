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
import { Loader2, MoreHorizontal } from "lucide-react";

export function InventoriesTableOnLoad() {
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
          <TableRow>
            <TableCell className="flex items-center gap-1">
              <Badge
                variant="secondary"
                className="w-10 h-10 flex items-center justify-center rounded-md p-0"
              >
                <Loader2
                  strokeWidth={1.5}
                  className="w-4 h-4 opacity-50 animate-spin"
                />
              </Badge>
              <span>Inventory</span>
            </TableCell>
            <TableCell>Create...</TableCell>
            <TableCell>Update...</TableCell>
            <TableCell>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button size="xs" variant="ghost">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>Go to...</DropdownMenuItem>
                  <DropdownMenuItem>Edit inventory</DropdownMenuItem>
                  <DropdownMenuItem>Delete inventory</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}
