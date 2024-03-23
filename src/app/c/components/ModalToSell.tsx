"use client";

import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@radix-ui/react-checkbox";
import { Separator } from "@radix-ui/react-separator";
import { CreditCard, Wallet, X } from "lucide-react";
import { useSales } from "../salesContext";
import { Button } from "@/components/ui/button";
import { ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
}

//children

export function ModalToSell({ children, className }: Props) {
  const { sale, setPaymentMethod, setMoneyReceivedAndChange } = useSales();

  return (
    <div className={className}>
      <span className="text-base w-full flex justify-start">
        Payment method
      </span>
      <div className="flex gap-2">
        <Badge
          onClick={() => {
            setPaymentMethod("Cash");
          }}
          variant="secondary"
          className={`h-10 cursor-pointer gap-2 flex items-center justify-center rounded-md p-0 px-3 ${
            sale.payment_method === "Cash"
              ? "bg-green-500/10 hover:bg-green-500/10"
              : "bg-neutral-500/10 hover:bg-neutral-500/10"
          } `}
        >
          <Wallet
            strokeWidth={1}
            className={`w-5 h-5 ${
              sale.payment_method === "Cash"
                ? "text-green-500"
                : "text-neutral-500"
            }`}
          />
          <span>Cash</span>
        </Badge>
        <Badge
          onClick={() => {
            setPaymentMethod("CreditCard");
          }}
          variant="secondary"
          className={`h-10 cursor-pointer gap-2 flex items-center justify-center rounded-md p-0 px-3 ${
            sale.payment_method === "CreditCard"
              ? "bg-green-500/10 hover:bg-green-500/10"
              : "bg-neutral-500/10 hover:bg-neutral-500/10"
          } `}
        >
          <CreditCard
            strokeWidth={1}
            className={`w-5 h-5 ${
              sale.payment_method === "CreditCard"
                ? "text-green-500"
                : "text-neutral-500"
            }`}
          />
          <span>Credit Card</span>
        </Badge>
        <Badge
          onClick={() => {
            setPaymentMethod("Other");
          }}
          variant="secondary"
          className={`h-10 cursor-pointer gap-2 flex items-center justify-center rounded-md p-0 px-3 ${
            sale.payment_method === "Other"
              ? "bg-green-500/10 hover:bg-green-500/10"
              : "bg-neutral-500/10 hover:bg-neutral-500/10"
          } `}
        >
          <X
            strokeWidth={1}
            className={`w-5 h-5 ${
              sale.payment_method === "Other"
                ? "text-green-500"
                : "text-neutral-500"
            }`}
          />
          <span>Other</span>
        </Badge>
      </div>
      {sale.payment_method !== "CreditCard" && (
        <>
          <div className="pt-3">
            <span className="text-base w-full flex justify-start">
              Money received
            </span>
            <div className="w-full h-fit flex items-center">
              <Input
                autoFocus={false}
                onInput={(e: any) => {
                  let inputValue = e.target.value;
                  inputValue = inputValue.replace(/[.,]+/g, ".");
                  inputValue = inputValue.replace(/([.,])[.,]+/g, "$1");
                  inputValue = inputValue.replace(/[^\d.,]/g, "");
                  e.target.value = inputValue;
                }}
                min={0}
                defaultValue={sale.money_received}
                onChange={(e) => {
                  setMoneyReceivedAndChange(Number(e.target.value));
                }}
                type="text"
                className="bg-muted border-none"
                placeholder="Amount"
              />
            </div>
          </div>
        </>
      )}
      <div className="py-3 flex items-center gap-2 w-full">
        <span>Invoice paid</span>
        <Checkbox disabled checked />
      </div>
      <Separator />
      <div className="flex flex-col justify-between gap-3 pt-3">
        <div className="flex justify-between items-center bg-muted h-[40px] px-3 rounded-md">
          <div className="flex gap-1">
            <span>Total</span>
            <span>${sale.total_amount.toLocaleString()}</span>
          </div>
          <div className="flex gap-1">
            <span>Change</span>
            <span className={`${sale.change < 0 && "text-red-500"}`}>
              ${sale.change.toLocaleString()}
            </span>
          </div>
        </div>
        <div className="flex justify-between gap-2">
          {children}
          <Button size="default" className="bg-green-500 hover:bg-green-500/90">
            Sell
          </Button>
        </div>
      </div>
    </div>
  );
}
