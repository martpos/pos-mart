/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import Link from "next/link";
import { BarSearch, Header, Section } from "@/Patterns";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { BriefcaseBusiness, Plus, Printer, ScanBarcode } from "lucide-react";
import { Validator } from "@/components/Validator";
import { Loader } from "@/components/Loader";
import { useSales } from "../salesContext";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useACashRegisterStatus, useCashRegister } from "@/context-mart";
import { ProductToSell } from "../components/ProductsToSell";
import {
  DialogToSell,
  DrawerToSell,
  FilterProductsToSellResults,
  NoProductsAddedMessage,
  ProductsToAdd,
} from "../components";

export default function Page() {
  const { assignedProducts, cashRegister } = useCashRegister();
  const { cashRegisterStatus } = useACashRegisterStatus();
  const {
    sale,
    CancelSale,
    productsToSell,
    FilterProductsToSell,
    filterProductsToSellQuery,
  } = useSales();

  if (cashRegister === undefined || cashRegisterStatus === undefined) {
    return <Loader />;
  }

  return (
    <>
      <Validator
        isValid={cashRegisterStatus !== null}
        error={
          <div className="fixed flex items-center justify-center w-full h-screen bg-neutral-500/50 z-50">
            <Section
              variant="secondary"
              title="Warning"
              description={
                <>
                  This cash register is closed, open it to be able to invoice
                  your products.
                  <strong>
                    While the box is closed you will not be able to sell your
                    products.
                  </strong>
                </>
              }
            >
              <Button asChild>
                <Link
                  href={`/cash_registers/${cashRegister?.box?.id}/closures`}
                >
                  Open cash register
                </Link>
              </Button>
            </Section>
          </div>
        }
      ></Validator>
      <div className="flex border-t max-sm:flex-col-reverse w-full">
        <section className="h-screen max-sm:border-t flex flex-col justify-between sm:w-[500px] max-sm:-w-full ">
          <div className="sm:w-[400px] max-sm:w-[400px]" />
          <div>
            <div className="border-b">
              <Header
                user
                title="Sales Invoice"
                action={
                  <Button variant="secondary" className="flex gap-1" size="xs">
                    <Printer strokeWidth={1.5} className="w-4 h-4 opacity-50" />
                  </Button>
                }
              />
            </div>
            <section className="h-[45px] w-full flex items-center px-3 gap-2">
              <Button
                size="xs"
                variant="secondary"
                className="flex items-center gap-1 border "
              >
                <BriefcaseBusiness
                  strokeWidth={1.5}
                  className="w-4 h-4 opacity-40"
                />
                <span>Main sale</span>
              </Button>
              <Button
                size="xs"
                variant="secondary"
                className="flex items-center gap-1 cursor-no-drop"
              >
                <Plus strokeWidth={1.5} className="w-4 h-4 opacity-40" />
              </Button>
            </section>
            <div className="p-3 py-2 pt-0">
              <div className="p-1 bg-muted rounded-md text-base">
                <p className="flex items-center gap-1">
                  <span className="opacity-50 flex items-center">
                    Total to pay
                  </span>
                  <span>${sale.total_amount.toLocaleString()}</span>
                </p>
                <p className="flex items-center gap-1">
                  <span className="opacity-50 flex items-center">Items</span>
                  <span>{sale.total_articles}</span>
                </p>
              </div>
            </div>
            <div className="px-3 w-full h-fit flex items-center">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <span className="w-9 h-10 flex items-center justify-end bg-muted rounded-tl-md rounded-bl-md">
                      <ScanBarcode className="w-4 h-4 opacity-50" />
                    </span>
                  </TooltipTrigger>
                  <TooltipContent align="start">
                    <p className="max-w-[150px]">
                      For a more exact result, search for a product by code.
                    </p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <Input
                type="search"
                onChange={(e) => FilterProductsToSell(e.target.value)}
                defaultValue={filterProductsToSellQuery}
                className="bg-muted border-none rounded-none rounded-tr-md rounded-br-md"
                placeholder="Search for a product in this list"
              />
            </div>
          </div>
          <ScrollArea className="h-screen w-full">
            <div className="flex flex-col px-1 gap-2 py-2 items-center">
              <NoProductsAddedMessage />
              <FilterProductsToSellResults />
              <ProductToSell products={productsToSell} />
            </div>
          </ScrollArea>
          <div className="sticky border-t bottom-0 w-full flex justify-between items-center h-[60px] py-2 bg-muted">
            <div className="flex gap-1 justify-between items-center px-3 w-full">
              <DialogToSell />
              <DrawerToSell />
              <Button
                onClick={CancelSale}
                className="bg-red-500 hover:bg-red-500/90"
              >
                Cancel
              </Button>
            </div>
          </div>
        </section>
        <Separator orientation="vertical" className="h-screen max-sm:hidden" />
        <ScrollArea className="h-screen w-full max-sm:h-[400px]">
          <section className="w-full">
            <div className="sticky top-0 flex items-baseline h-12 w-full bg-white dark:bg-[#09090b] z-10">
              <BarSearch placeholder="Search products" />
            </div>
            <div className="px-2 py-3 flex justify-center flex-wrap gap-1">
              <ProductsToAdd products={assignedProducts} />
            </div>
          </section>
        </ScrollArea>
      </div>
    </>
  );
}
