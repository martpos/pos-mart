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
  useCashRegister,
  useCashRegistersStatus,
  useCloseCashRegister,
  useOpenCashRegister,
} from "@/context-mart/pos/cashRegisters";
import {
  ExternalLinkIcon,
  Loader2,
  Lock,
  LockOpen,
  ReceiptText,
} from "lucide-react";
import Link from "next/link";

export function PanelCashRegister() {
  const { cashRegisterStatus, updateStatus: updateStatusCashRegister } =
    useACashRegisterStatus();
  const { cashRegister } = useCashRegister();
  const { updateStatus } = useCashRegistersStatus();
  const { OpenCashRegister } = useOpenCashRegister();
  const { CloseCashRegister } = useCloseCashRegister();

  return (
    <>
      <Validator isValid={cashRegister !== undefined}>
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
                        <span>Closed</span>
                      </>
                    }
                  >
                    <LockOpen className="w-4 h-4 text-green-500" />
                    <span>Open</span>
                  </Validator>
                </Button>
              </Validator>
              <Button
                variant="secondary"
                className="flex gap-1"
                size="xs"
                asChild
              >
                <Link href={`/c/${cashRegister?.box?.id}`} target="_blank">
                  <ReceiptText strokeWidth={1.5} className="w-4 h-4" />
                  <span>Sell Products</span>
                </Link>
              </Button>
            </>
          }
          icon="cash_register"
        />
        <Navigation
          buttons={[
            {
              text: "General",
              href: `/cash_registers/${cashRegister?.box?.id}`,
            },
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
      </Validator>
    </>
  );
}
