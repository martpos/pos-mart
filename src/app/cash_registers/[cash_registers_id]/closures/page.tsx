"use client";

import { Badges, InfoBox, Pagination, Section } from "@/Patterns";
import {
  useACashRegisterStatus,
  useCashRegister,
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
import { useEffect, useState } from "react";
import { SkeletonPage } from "../desing/components/Skeleton";
import { useTheme } from "next-themes";

export default function Page() {
  const { cashRegister } = useCashRegister();
  const { cashRegisterStatus, updateStatus: updateStatusCashRegister } =
    useACashRegisterStatus();
  const { status, dataStatus, updateStatus } = useCashRegistersStatus();
  const { OpenCashRegister } = useOpenCashRegister();
  const { CloseCashRegister } = useCloseCashRegister();
  const [closeDate, setCloseDate] = useState(
    status ? "Loading time" : "No data"
  );
  const { theme } = useTheme();

  const statusOrdenados = status?.slice().sort((a, b) => {
    const dateCloseA: any = moment(a.createdAt);
    const dateCloseB: any = moment(b.createdAt);
    return dateCloseB - dateCloseA;
  });

  const date = moment(cashRegisterStatus?.details?.open?.date!);

  useEffect(() => {
    if (cashRegisterStatus?.status) {
      if (cashRegisterStatus?.createdAt) {
        const intervalId = setInterval(() => {
          const dateCloseMoment = moment(cashRegisterStatus?.createdAt);
          const now = moment();

          const closeSeconds = now.diff(dateCloseMoment, "seconds");
          const closeMin = now.diff(dateCloseMoment, "minutes");
          const closeHours = now.diff(dateCloseMoment, "hours");
          const closeDays = now.diff(dateCloseMoment, "days");
          const closeWeeks = now.diff(dateCloseMoment, "weeks");
          const closeMonths = now.diff(dateCloseMoment, "months");
          const closeYears = now.diff(dateCloseMoment, "years");

          let closeDate;

          if (cashRegisterStatus?.status === true) {
            if (closeYears > 0) {
              closeDate = `${closeYears} year${closeYears > 1 ? "s" : ""} ago`;
            } else if (closeMonths > 0) {
              closeDate = `${closeMonths} month${
                closeMonths > 1 ? "s" : ""
              } ago`;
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
    } else {
      setCloseDate("No data");
    }
  }, [cashRegisterStatus?.createdAt, cashRegisterStatus?.status]);

  if (cashRegister === undefined) {
    return <SkeletonPage />;
  }

  return (
    <div>
      <Section
        // variant={theme === "dark" ? "default" : "secondary"}
        title={
          cashRegisterStatus?.status
            ? "Cash register is open"
            : "Cash register is closed"
        }
        description={
          <p>
            As long as the cash register is open, each sale made can be
            recorded. Once the checkout is closed, it will provide a detailed
            report of the sales made.{" "}
            <strong>
              This will not work with your physical cash register.
            </strong>
          </p>
        }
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
              icon: "history",
              label: "History",
              fact:
                dataStatus?.totalDocs === 0
                  ? "No records"
                  : `Box closures ${dataStatus?.totalDocs}`,
            },
            {
              icon: cashRegisterStatus?.status ? "lockOpen" : "lock",
              label: "Status",
              fact: cashRegisterStatus?.status ? "Open" : "Closed",
            },
            {
              icon: "clock",
              label: "Open ago",
              fact: closeDate,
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
                <TableHead>Was open</TableHead>
                <TableHead>Close</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {statusOrdenados?.map(
                (
                  {
                    ref,
                    status,
                    details: {
                      open: { date: DateOpen },
                      close: { date: DateClose },
                    },
                    createdAt,
                    updatedAt,
                  },
                  i
                ) => {
                  return (
                    <TableRowWithDynamicTime
                      status={status}
                      DateClose={DateClose}
                      DateOpen={DateOpen}
                      createdAt={createdAt}
                      updatedAt={updatedAt}
                      refe={ref}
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
