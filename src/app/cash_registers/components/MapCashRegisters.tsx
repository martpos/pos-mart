import { InfoBox } from "@/Patterns";
import { CashRegisters } from "./CashRegisters";
import { CashRegistersData } from "@/endpoint/cash_registers/types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, Package2, WalletCards } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface Props {
  cashRegisters: CashRegistersData | undefined;
}

export function MapCashRegisters({ cashRegisters }: Props) {
  return (
    <>
      {cashRegisters?.boxes.totalDocs !== 0 && (
        <div className="px-3 ">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Code</TableHead>
                <TableHead>Assigned inventories</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {cashRegisters?.boxes?.docs?.map(
                ({ id, name, code, assigned_inventories }, i) => {
                  return (
                    <TableRow key={id}>
                      <TableCell className="flex items-center gap-1">
                        <Badge
                          variant="secondary"
                          className="w-10 h-10 flex items-center justify-center rounded-md p-0"
                        >
                          <Package2
                            strokeWidth={1.5}
                            className="w-4 h-4 opacity-50"
                          />
                        </Badge>
                        <span>{name}</span>
                      </TableCell>
                      <TableCell>{code}</TableCell>
                      <TableCell>{assigned_inventories?.length}</TableCell>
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
                                href={`/cash_registers/${id}`}
                              >
                                <Package2
                                  strokeWidth={1.5}
                                  className="h-4 w-4"
                                />
                                <span>Go to {name}</span>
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
      )}

      {cashRegisters?.boxes.totalDocs === 0 && (
        <InfoBox alert>No cash registers</InfoBox>
      )}
    </>
  );
}
