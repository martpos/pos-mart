"use client";

import { BarSearch, Header, Section } from "@/Patterns";
import { LayoutPage } from "@/components/LayoutPage";
import { Button } from "@/components/ui/button";
import { useCashRegisters } from "@/hooks/use-cashRegisters";
import { ReceiptText } from "lucide-react";
import Link from "next/link";

export function SelectBox() {
  const { cashRegisters } = useCashRegisters();
  return (
    <LayoutPage>
      <div className="pt-3">
        <Header title="Check in" />
        <BarSearch placeholder="Search cash registers" />
        {cashRegisters?.boxes?.docs?.map(
          ({ name, assigned_inventories, id }, i) => {
            return (
              <Section key={i} title={name} description={id}>
                <Button className="flex items-center gap-1" asChild>
                  <Link href={`/c/${id}`} target="_blank">
                    <ReceiptText className="w-4 h-4" />
                    Sell Products
                  </Link>
                </Button>
              </Section>
            );
          }
        )}
      </div>
    </LayoutPage>
  );
}
