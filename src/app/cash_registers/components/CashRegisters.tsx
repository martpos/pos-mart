import Link from "next/link";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface Props {
  id: string | number | undefined;
  code: string | number | undefined;
  name: string | undefined;
}

export function CashRegisters({ code, id, name }: Props) {
  return (
    <Link href={`/cash_registers/${id}`}>
      <Card>
        <CardHeader className="p-2">
          <CardTitle className="text-2xl font-extrabold tracking-tighter capitalize">
            {name}
          </CardTitle>
          <CardDescription>Code {code}</CardDescription>
        </CardHeader>
      </Card>
    </Link>
  );
}
