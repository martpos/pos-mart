import { ActionPanel } from "@/components/ActionPanel";
import { useAccount } from "@/hooks";

interface Props {
  count: number | string | undefined;
  maxCount: number | string | undefined;
  plan: "free" | "pro";
}

export function Panel({ count, maxCount, plan }: Props) {
  const { account } = useAccount();
  return (
    <ActionPanel
      title="Cash Registers"
      description="Have better control of your sales"
      keaworks={[
        {
          text: `Cash Registers ${
            account?.suscription === "free" ? count + "/" + maxCount : count
          }`,
        },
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
  );
}
