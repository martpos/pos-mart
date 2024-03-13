import { Header, Navigation } from "@/Patterns";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { ACashRegisters } from "@/hooks/use-cashRegisters";
import Link from "next/link";

interface Props {
  cashRegister: ACashRegisters | undefined;
}

export function Panel({ cashRegister }: Props) {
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
      <Header title={cashRegister?.box?.name} action={<></>} />
      <Navigation
        buttons={[
          { text: "General", href: `/cash_registers/${cashRegister?.box?.id}` },
          {
            text: "Assigned Inventories",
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
