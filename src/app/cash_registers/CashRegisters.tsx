"use client";

import { ActionPanel } from "@/components/ActionPanel";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useCashRegisters } from "@/hooks/use-cashRegisters";
import Link from "next/link";

export function CashRegisters() {
  const { cashRegisters } = useCashRegisters();
  return (
    <div>
      <ActionPanel
        title="Cash Registers"
        description="Have better control of your sales"
        keaworks={[
          { text: `Cash Registers ${cashRegisters?.boxes?.docs?.length}` },
        ]}
        preferences={{
          buttonBack: {
            render: true,
            route: "/",
            text: "POS",
          },
          buttonSecondary: {
            render: true,
            route: "/cash_registers/create",
            text: "Create",
          },
          viewKeaworks: true,
        }}
      />
      <div className="px-3 flex flex-col gap-1">
        {cashRegisters &&
          cashRegisters?.boxes?.docs?.map(({ id, name, code }) => {
            return (
              <Link href={`/cash_registers/${id}`} key={id}>
                <Card>
                  <CardHeader className="p-2">
                    <CardTitle className="text-3xl font-black tracking-tighter capitalize">
                      {name}
                    </CardTitle>
                    <CardDescription>Code {code}</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            );
          })}
      </div>
    </div>
  );
}
