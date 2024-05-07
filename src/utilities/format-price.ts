import { useAccount } from "@/contexts";
import { getCurrency } from "./get-currency";

export function FormatPrice(number: number) {
  const { account } = useAccount();

  // Verifica si el número es un entero o tiene decimales
  const isInteger = number === Math.floor(number);

  // Si es un entero, devuelve directamente sin formato
  if (isInteger) {
    return number.toLocaleString("en-US", {
      style: "currency",
      currency: getCurrency(account?.country),
      maximumFractionDigits: 0,
      minimumFractionDigits: 0,
    });
  } else {
    // Si tiene decimales, formatea manteniendo los decimales
    const formattedNumber = parseFloat(number.toFixed(2)); // Mantener solo dos decimales
    return formattedNumber.toLocaleString("en-US", {
      style: "currency",
      currency: getCurrency(account?.country),
    });
  }
}
