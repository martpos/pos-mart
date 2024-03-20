import React, { useState, useEffect } from "react";
import moment from "moment";
import { TableCell, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ListChecks, Lock, LockOpen, MoreHorizontal } from "lucide-react";
import { Validator } from "@/components/Validator";
import Link from "next/link";
import {
  useACashRegisterStatus,
  useCashRegistersStatus,
  useCloseCashRegister,
  useOpenCashRegister,
} from "@/context-mart/pos/cashRegisters";

interface TableRowProps {
  status: boolean;
  DateOpen: string | null;
  DateClose: string | null;
  createdAt: string | null;
  updatedAt: string | null;
  refe: string | null;
}

const TableRowWithDynamicTime = ({
  status,
  DateOpen,
  DateClose,
  createdAt,
  updatedAt,
  refe,
}: TableRowProps) => {
  const [closeDate, setCloseDate] = useState(status ? "Unclosed" : "Closed");
  const [wasOpen, setWasOpen] = useState(status && "Calculated");
  const { cashRegisterStatus, updateStatus: updateStatusCashRegister } =
    useACashRegisterStatus();
  const { updateStatus } = useCashRegistersStatus();
  const { OpenCashRegister } = useOpenCashRegister();
  const { CloseCashRegister } = useCloseCashRegister();

  useEffect(() => {
    if (DateClose || createdAt) {
      const intervalId = setInterval(() => {
        const dateCloseMoment = moment(DateClose);
        const now = moment();
        const dateOpenMoment = moment(createdAt);
        const dateCLs = moment(updatedAt);

        let WasOpen;

        const wasOpenSeconds = dateCLs.diff(dateOpenMoment, "seconds");
        const wasOpenMin = dateCLs.diff(dateOpenMoment, "minutes");
        const wasOpenHours = dateCLs.diff(dateOpenMoment, "hours");
        const wasOpenDays = dateCLs.diff(dateOpenMoment, "days");
        const wasOpenWeeks = dateCLs.diff(dateOpenMoment, "weeks");
        const wasOpenMonths = dateCLs.diff(dateOpenMoment, "months");
        const wasOpenYears = dateCLs.diff(dateOpenMoment, "years");

        if (DateClose !== null) {
          if (wasOpenYears > 0) {
            WasOpen = `${wasOpenYears} year${wasOpenYears > 1 ? "s" : ""} ago`;
          } else if (wasOpenMonths > 0) {
            WasOpen = `${wasOpenMonths} month${
              wasOpenMonths > 1 ? "s" : ""
            } ago`;
          } else if (wasOpenWeeks > 0) {
            WasOpen = `${wasOpenWeeks} week${wasOpenWeeks > 1 ? "s" : ""} ago`;
          } else if (wasOpenDays > 0) {
            WasOpen = `${wasOpenDays} day${wasOpenDays > 1 ? "s" : ""} ago`;
          } else if (wasOpenHours > 0) {
            WasOpen = `${wasOpenHours} hour${wasOpenHours > 1 ? "s" : ""} ago`;
          } else if (wasOpenMin > 0) {
            WasOpen = `${wasOpenMin} minute${wasOpenMin > 1 ? "s" : ""} ago`;
          } else if (wasOpenSeconds > 0) {
            WasOpen = `${wasOpenSeconds} second${
              wasOpenSeconds > 1 ? "s" : ""
            } ago`;
          }
        } else {
          WasOpen = "Calculated";
        }

        setWasOpen(WasOpen!);

        const closeSeconds = now.diff(dateCloseMoment, "seconds");
        const closeMin = now.diff(dateCloseMoment, "minutes");
        const closeHours = now.diff(dateCloseMoment, "hours");
        const closeDays = now.diff(dateCloseMoment, "days");
        const closeWeeks = now.diff(dateCloseMoment, "weeks");
        const closeMonths = now.diff(dateCloseMoment, "months");
        const closeYears = now.diff(dateCloseMoment, "years");

        let closeDate;

        if (DateClose !== null) {
          if (closeYears > 0) {
            closeDate = `${closeYears} year${closeYears > 1 ? "s" : ""} ago`;
          } else if (closeMonths > 0) {
            closeDate = `${closeMonths} month${closeMonths > 1 ? "s" : ""} ago`;
          } else if (closeWeeks > 0) {
            closeDate = `${closeWeeks} week${closeWeeks > 1 ? "s" : ""} ago`;
          } else if (closeDays > 0) {
            closeDate = `${closeDays} day${closeDays > 1 ? "s" : ""} ago`;
          } else if (closeHours > 0) {
            closeDate = `${closeHours} hour${closeHours > 1 ? "s" : ""} ago`;
          } else if (closeMin > 0) {
            closeDate = `${closeMin} minute${closeMin > 1 ? "s" : ""} ago`;
          } else if (closeSeconds > 0) {
            closeDate = `${closeSeconds} second${
              closeSeconds > 1 ? "s" : ""
            } ago`;
          } else {
            closeDate = "Just now";
          }
        } else {
          closeDate = "Unclosed";
        }
        setCloseDate(closeDate);
      }, 1000);

      return () => clearInterval(intervalId);
    }
  }, [DateClose, DateOpen, createdAt, updatedAt, status]);

  const open = new Date(DateOpen!).toLocaleDateString();

  return (
    <TableRow className="">
      <TableCell className="flex items-center gap-1">
        <Badge
          variant="secondary"
          className={`w-10 h-10 flex items-center justify-center rounded-md p-0 ${
            status
              ? "bg-green-500/10 hover:bg-green-500/10"
              : "bg-red-500/10 hover:bg-red-500/10"
          }`}
        >
          {status ? (
            <LockOpen
              strokeWidth={1.5}
              className="w-4 h-4 text-green-500 dark:text-green-400"
            />
          ) : (
            <Lock
              strokeWidth={1.5}
              className="w-4 h-4 text-red-500 dark:text-red-400"
            />
          )}
        </Badge>
        <div>
          <span className="capitalize max-w-[100px] text-base whitespace-nowrap overflow-hidden text-ellipsis">
            {status ? "Open" : "Closed"}
          </span>
          <p className="md:w-full w-[100px] opacity-50 text-xs overflow-hidden text-ellipsis whitespace-nowrap">
            Ref:{refe}
          </p>
        </div>
      </TableCell>
      <TableCell>{open}</TableCell>
      <TableCell>{wasOpen}</TableCell>
      <TableCell>{DateClose === null ? "Unclosed" : closeDate}</TableCell>
      <TableCell>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button size="xs" variant="ghost">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <Validator
              isValid={!status}
              error={
                <DropdownMenuItem
                  onClick={async () => {
                    if (!cashRegisterStatus?.status) {
                      await OpenCashRegister();
                    } else {
                      await CloseCashRegister();
                    }
                    updateStatus();
                    updateStatusCashRegister();
                  }}
                  className="flex items-center gap-1"
                >
                  <Validator
                    isValid={cashRegisterStatus?.status}
                    error={
                      <>
                        <Lock className="w-4 h-4 text-red-500 dark:text-red-400" />
                        <span>Open cash register</span>
                      </>
                    }
                  >
                    <LockOpen className="w-4 h-4 text-green-500 dark:text-green-400" />
                    <span>Close cash register</span>
                  </Validator>
                </DropdownMenuItem>
              }
            >
              <DropdownMenuItem disabled={DateClose === null} asChild>
                <Link
                  className="flex gap-1"
                  href={{
                    pathname: ``,
                  }}
                >
                  <ListChecks strokeWidth={1.5} className="h-4 w-4" />
                  <span>See sales report</span>
                </Link>
              </DropdownMenuItem>
            </Validator>
          </DropdownMenuContent>
        </DropdownMenu>
      </TableCell>
    </TableRow>
  );
};

export default TableRowWithDynamicTime;
