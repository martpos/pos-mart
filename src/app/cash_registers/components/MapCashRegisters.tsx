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
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Box, FileSymlink, MoreHorizontal, WalletCards } from "lucide-react";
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

export function MapCashRegisters({ cashRegisters }: Props) {
  return (
    <>
      {cashRegisters?.boxes.totalDocs !== 0 && (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Code</TableHead>
              <TableHead>Assigned inventories</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {cashRegisters?.boxes?.docs?.map(
              ({ id, name, code, assigned_inventories }, i) => {
                return (
                  <TableRow key={id}>
                    <TableCell>
                      <MotionDiv
                        i={i}
                        uuid={id!}
                        className="flex items-center gap-1"
                      >
                        <Badge
                          variant="secondary"
                          className="w-10 h-10 flex items-center justify-center rounded-md p-0"
                        >
                          <WalletCards
                            strokeWidth={1.5}
                            className="w-4 h-4 opacity-50"
                          />
                        </Badge>
                        <span>{name}</span>
                      </MotionDiv>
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
                              <WalletCards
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
      )}

      {cashRegisters?.boxes.totalDocs === 0 && (
        <InfoBox alert>No cash registers</InfoBox>
      )}
    </>
  );
}
