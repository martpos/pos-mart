import { useAccount } from "@/contexts";
import { getCurrency } from "./get-currency";

export function FormatPrice(number: number) {
  const { account } = useAccount();

  return number?.toLocaleString("en-US", {
    style: "currency",
    currency: getCurrency(account?.country),
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}
