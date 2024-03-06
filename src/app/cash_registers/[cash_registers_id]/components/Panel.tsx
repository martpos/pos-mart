import { ActionPanel } from "@/components/ActionPanel";
import { ACashRegisters } from "@/hooks/use-cashRegisters";

interface Props {
  cashRegister: ACashRegisters | undefined;
}

export function Panel({ cashRegister }: Props) {
  return (
    <ActionPanel
      title={cashRegister?.box?.name}
      description={`Code ${cashRegister?.box?.code}`}
      keaworks={[{ text: "Cash Register Settings", variant: "default" }]}
      preferences={{
        viewKeaworks: true,
        buttonBack: {
          render: true,
          text: "Back",
          route: "/cash_registers",
        },
      }}
    />
  );
}
