"use client";

import { useGetACashRegisters } from "@/hooks/use-cashRegisters";
import { Panel } from "../components/Panel";
import { Badges, InfoBox, Pagination, Section } from "@/Patterns";
import {
  useACashRegisterStatus,
  useCashRegistersStatus,
  useCloseCashRegister,
  useOpenCashRegister,
} from "@/context-mart/pos/cashRegisters";
import {
  ArrowRight,
  ListChecks,
  Lock,
  LockOpen,
  MoreHorizontal,
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import moment from "moment";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import { Validator } from "@/components/Validator";
import TableRowWithDynamicTime from "./TableRowWithDynamicTime";

export default function Page() {
  const { cashRegister } = useGetACashRegisters();
  const { cashRegisterStatus, updateStatus: updateStatusCashRegister } =
    useACashRegisterStatus();
  const { status, dataStatus, updateStatus } = useCashRegistersStatus();
  const { OpenCashRegister } = useOpenCashRegister();
  const { CloseCashRegister } = useCloseCashRegister();

  const statusOrdenados = status?.slice().sort((a, b) => {
    const dateCloseA: any = moment(a.createdAt);
    const dateCloseB: any = moment(b.createdAt);
    return dateCloseB - dateCloseA;
  });

  return (
    <div>
      <Panel cashRegister={cashRegister} />
      <div className="px-3 pt-3">
        <span className="opacity-50 text-sm flex items-center gap-1">
          <ArrowRight strokeWidth={1.5} className="w-4 h-4" />
          Now
        </span>
      </div>
      <Section
        variant="secondary"
        title={
          cashRegisterStatus?.status
            ? "Cash register is open"
            : "Cash register is closed"
        }
        description="As long as the cash register is open, each sale made can be recorded. Once the checkout is closed, it will provide a detailed report of the sales made."
      />

      <Validator
        isValid={dataStatus?.totalDocs !== 0}
        error={
          <InfoBox error>
            Open the box to be able to record sales and obtain your report when
            you close the box
          </InfoBox>
        }
      >
        <Badges
          badges={[
            {
              label: "History",
              fact:
                dataStatus?.totalDocs === 0
                  ? "No records"
                  : dataStatus?.totalDocs,
            },
          ]}
        />
        <Pagination
          page={dataStatus?.page}
          results={dataStatus?.docs?.length}
        />
        <div className="px-3">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Status</TableHead>
                <TableHead>Open</TableHead>
                <TableHead>Close</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {statusOrdenados?.map(
                (
                  {
                    status,
                    details: {
                      open: { date: DateOpen },
                      close: { date: DateClose },
                    },
                  },
                  i
                ) => {
                  const open = new Date(DateOpen!).toLocaleDateString();
                  const dateCloseMoment = moment(DateClose);

                  let now = moment();

                  setInterval(() => {
                    now = moment();
                  }, 1000);

                  const closeseconds = now.diff(dateCloseMoment, "seconds");
                  const closeMin = now.diff(dateCloseMoment, "minutes");
                  const closeHours = now.diff(dateCloseMoment, "hours");
                  const closeDays = now.diff(dateCloseMoment, "days");

                  let closeDate;

                  if (DateClose !== null) {
                    if (closeDays > 0) {
                      closeDate = `${closeDays} day${
                        closeDays > 1 ? "s" : ""
                      } ago`;
                    } else if (closeHours > 0) {
                      closeDate = `${closeHours} hour${
                        closeHours > 1 ? "s" : ""
                      } ago`;
                    } else if (closeMin > 0) {
                      closeDate = `${closeMin} minute${
                        closeMin > 1 ? "s" : ""
                      } ago`;
                    } else if (closeseconds > 0) {
                      closeDate = `${closeseconds} second${
                        closeseconds > 1 ? "s" : ""
                      } ago`;
                    } else {
                      closeDate = "Just now";
                    }
                  } else {
                    closeDate = "Unclosed";
                  }

                  return (
                    <TableRowWithDynamicTime
                      status={status}
                      DateClose={DateClose}
                      DateOpen={DateOpen}
                      key={i}
                    />
                  );
                }
              )}
            </TableBody>
          </Table>
        </div>
      </Validator>
    </div>
  );
}
