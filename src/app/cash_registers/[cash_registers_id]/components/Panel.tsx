"use client";

import { Header, Navigation } from "@/Patterns";
import { Validator } from "@/components/Validator";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import {
  useACashRegisterStatus,
  useCashRegistersStatus,
  useCloseCashRegister,
  useOpenCashRegister,
} from "@/context-mart/pos/cashRegisters";
import { ACashRegisters } from "@/hooks/use-cashRegisters";
import { ExternalLinkIcon, Loader2, Lock, LockOpen } from "lucide-react";
import Link from "next/link";

interface Props {
  cashRegister: ACashRegisters | undefined;
}

export function Panel({ cashRegister }: Props) {
  const { cashRegisterStatus, updateStatus: updateStatusCashRegister } =
    useACashRegisterStatus();
  const { updateStatus } = useCashRegistersStatus();
  const { OpenCashRegister } = useOpenCashRegister();
  const { CloseCashRegister } = useCloseCashRegister();

  return (
    <>
      <div className="px-3 pt-3">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/cash_registers">Cash Registers</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator className="scale-75" />
            <BreadcrumbItem>
              <BreadcrumbPage>Box {cashRegister?.box?.name}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
      <Header
        title={cashRegister?.box?.name}
        action={
          <>
            <Validator
              isValid={cashRegisterStatus !== undefined}
              error={
                <Button variant="secondary" className="flex gap-1" size="xs">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Verifying</span>
                </Button>
              }
            >
              <Button
                onClick={async () => {
                  if (!cashRegisterStatus?.status) {
                    await OpenCashRegister();
                  } else {
                    await CloseCashRegister();
                  }
                  updateStatus();
                  updateStatusCashRegister();
                }}
                variant="secondary"
                className="flex gap-1"
                size="xs"
              >
                <Validator
                  isValid={cashRegisterStatus?.status}
                  error={
                    <>
                      <Lock className="w-4 h-4 text-red-500" />
                      <span>Open cash register</span>
                    </>
                  }
                >
                  <LockOpen className="w-4 h-4 text-green-500" />
                  <span>Close cash register</span>
                </Validator>
              </Button>
            </Validator>
            <Button
              variant="secondary"
              className="flex gap-1"
              size="xs"
              asChild
            >
              <Link href={""}>
                <ExternalLinkIcon className="w-4 h-4" />
                <span>Check in</span>
              </Link>
            </Button>
          </>
        }
        icon="cash_register"
      />
      <Navigation
        buttons={[
          { text: "General", href: `/cash_registers/${cashRegister?.box?.id}` },
          {
            text: "Box closures",
            href: `/cash_registers/${cashRegister?.box?.id}/closures`,
          },
          {
            text: "Sales",
            href: `/cash_registers/${cashRegister?.box?.id}/`,
          },
          {
            text: "Reports",
            href: `/cash_registers/${cashRegister?.box?.id}/`,
          },
          {
            text: "Assigned inventories",
            href: `/cash_registers/${cashRegister?.box?.id}/assign`,
          },
          {
            text: "Config",
            href: `/cash_registers/${cashRegister?.box?.id}/config`,
          },
        ]}
        point={{ show: true, animation: false }}
      />
    </>
  );
}
