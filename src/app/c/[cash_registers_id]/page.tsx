/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { BarSearch, Header, Section } from "@/Patterns";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { TableCell, TableRow } from "@/components/ui/table";
import { useACashRegisterStatus, useCashRegister } from "@/context-mart";
import { getProductsFromInventories } from "@/endpoint/pos/product";
import { TypeProduct } from "@/types/product";
import {
  Barcode,
  BriefcaseBusiness,
  Circle,
  CreditCard,
  File,
  FileCheck,
  FileWarning,
  HandCoins,
  Layers,
  Minus,
  Plus,
  Printer,
  ScanBarcode,
  Tag,
  Trash,
  Wallet,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { productSold, salesEntity } from "./type";
import { Validator } from "@/components/Validator";
import Link from "next/link";
import { Loader } from "@/components/Loader";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { useProduct } from "@/hooks";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { useSession } from "next-auth/react";
import { useLocalStorage } from "../hooks/use-localStorage";

export default function Page() {
  const [products, setProducts] = useState<TypeProduct[]>();
  const { cashRegister } = useCashRegister();
  const { cashRegisterStatus } = useACashRegisterStatus();
  const [changes, setChanges] = useState(false);
  const [productsSales, setProductsSales] = useLocalStorage<productSold[]>(
    "productsSales",
    []
  );
  const [addedsProducts, setAddedsProducts] = useLocalStorage<TypeProduct[]>(
    "addedsProducts",
    []
  );
  const { data: session }: any = useSession();
  const saleDefault: salesEntity = {
    cash_register_id: cashRegister?.box?.id!,
    cash_register_status_ref: cashRegisterStatus?.ref!,
    total_articles: 0,
    change: 0,
    money_received: 0,
    payment_method: "Cash",
    sale_status: true,
    total_amount: 0,
    customer_id: null,
    employee_id: null,
  };

  // const [sale, setSale] = useState<salesEntity>(saleDefault);

  const [sale, setSale] = useLocalStorage<salesEntity>("sale", saleDefault);

  useEffect(() => {
    let total_amount = 0;
    let total_articles = 0;

    const updatedProductsSales = productsSales
      .map((element) => {
        const updatedElement = { ...element };
        total_amount += updatedElement.price * updatedElement.amount;
        total_articles += updatedElement.amount;
        return updatedElement;
      })
      .filter((product) => product.amount !== 0);

    setProductsSales(updatedProductsSales);
    setSale({
      ...sale,
      total_articles,
      total_amount,
      customer_id: null,
      employee_id: null,
      auth: {
        id: session?.user?.id,
      },
      change: sale.money_received - sale.total_amount,
      cash_register_id: cashRegister?.box?.id!,
      cash_register_status_ref: cashRegisterStatus?.ref!,
    });
  }, [changes, session, cashRegister, cashRegisterStatus]);

  const ids = cashRegister?.box?.assigned_inventories
    ?.map((item) => item?.inventory_id)
    .filter((id) => id);

  useEffect(() => {
    async function getIp() {
      if (ids && ids.length > 0) {
        const data = await getProductsFromInventories({
          data: ids.map((id) => ({ inventory_id: id })),
        });
        setProducts(data.data.docs);
      }
    }
    getIp();
  }, [ids]);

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
                <span>Sale 1</span>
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
              <span className="w-9 h-10 flex items-center justify-end bg-muted rounded-tl-md rounded-bl-md">
                <ScanBarcode className="w-4 h-4 opacity-50" />
              </span>
              <Input
                className="bg-muted border-none rounded-none rounded-tr-md rounded-br-md"
                placeholder="Search for a product in this list"
              />
            </div>
          </div>
          <ScrollArea className="h-screen w-full">
            <div className="flex flex-col gap-2 py-2 items-center">
              {productsSales?.length === 0 && (
                <div className="h-[400px] w-full flex flex-col pt-10 justify-center items-center">
                  <Layers strokeWidth={1.5} className="opacity-50" />
                  <p className="text-sm w-[80%] opacity-50 px-16 text-center">
                    Here you will see the products you choose in your next sale
                  </p>
                </div>
              )}
              {productsSales
                ?.map(({ name, amount, price, product_id }, i) => {
                  let no_item = false;

                  const existing = addedsProducts?.find(
                    (product) => product.uuid === product_id
                  );

                  if (existing?.quantity! <= amount) {
                    no_item = true;
                  }

                  return (
                    <TableRow
                      className={`cursor-pointer outline outline-1 outline-transparent transition-colors hover:outline-green-500/30 ${
                        no_item &&
                        "outline-yellow-500/30 hover:outline-yellow-500/30"
                      } w-[95%] bg-muted/50 flex justify-between rounded-md`}
                      key={i}
                    >
                      <TableCell className="flex items-center gap-1 w-[200px]">
                        <Badge
                          variant="secondary"
                          className={`w-10 h-10 flex items-center justify-center rounded-md p-0 bg-green-500/10 hover:bg-green-500/10 ${
                            no_item && "bg-yellow-500/10 hover:bg-yellow-500/10"
                          }`}
                        >
                          <Validator
                            isValid={!no_item}
                            error={
                              <FileWarning
                                strokeWidth={1}
                                className="w-5 h-5 text-yellow-500"
                              />
                            }
                          >
                            <FileCheck
                              strokeWidth={1}
                              className="w-5 h-5 text-green-500"
                            />
                          </Validator>
                        </Badge>
                        <div className="flex flex-col">
                          <span className="capitalize text-base max-w-[100px] whitespace-nowrap overflow-hidden text-ellipsis">
                            {name}
                          </span>
                          <p className="text-xs opacity-50">
                            ${price.toLocaleString()}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell className="flex items-center gap-1">
                        <Button
                          onClick={() => {
                            const existing = productsSales.findIndex(
                              (product) => product.product_id === product_id
                            );

                            if (existing !== -1) {
                              setChanges(!changes);
                              productsSales[existing].amount -= 1;
                              return;
                            }
                          }}
                          variant="secondary"
                          className="flex gap-1"
                          size="xs"
                        >
                          <Minus
                            strokeWidth={1.5}
                            className="w-4 h-4 opacity-50"
                          />
                        </Button>
                        <span className="w-[30px] text-center">{amount}</span>
                        <Button
                          onClick={() => {
                            const existing = productsSales.findIndex(
                              (product) => product.product_id === product_id
                            );

                            if (existing !== -1) {
                              setChanges(!changes);
                              productsSales[existing].amount += 1;
                              return;
                            }
                          }}
                          variant="secondary"
                          className="flex gap-1"
                          size="xs"
                        >
                          <Plus
                            strokeWidth={1.5}
                            className="w-4 h-4 opacity-50"
                          />
                        </Button>
                      </TableCell>
                      <TableCell className="flex items-center gap-1">
                        <Button
                          onClick={() => {
                            const existing = productsSales.findIndex(
                              (product) => product.product_id === product_id
                            );
                            setChanges(!changes);
                            productsSales.splice(existing, 1);
                          }}
                          variant="secondary"
                          className="flex gap-1"
                          size="xs"
                        >
                          <Trash
                            strokeWidth={1.5}
                            className="w-4 h-4 opacity-50"
                          />
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })
                .reverse()}
            </div>
          </ScrollArea>
          <div className="sticky border-t bottom-0 w-full flex justify-between items-center h-[60px] py-2 bg-muted">
            <div className="flex gap-1 justify-between items-center px-3 w-full">
              <Dialog
                onOpenChange={() => {
                  setSale({ ...sale, products: productsSales });
                  setChanges(!changes);
                }}
              >
                <DialogTrigger className="sm:visible max-sm:hidden" asChild>
                  <Button className="bg-green-500 w-full hover:bg-green-500/90">
                    To Sell ${sale.total_amount.toLocaleString()}
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Pay invoice</DialogTitle>
                    <DialogDescription>
                      Everything ready? establish the payment method, money
                      received and the status of the invoice
                    </DialogDescription>
                    <div className="">
                      <span className="text-base w-full flex justify-start">
                        Payment method
                      </span>
                      <div className="flex gap-2">
                        <Badge
                          onClick={() => {
                            setSale({ ...sale, payment_method: "Cash" });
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
                            setSale({
                              ...sale,
                              payment_method: "CreditCard",
                              change: 0,
                              money_received: 0,
                            });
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
                            setSale({ ...sale, payment_method: "Other" });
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
                                inputValue = inputValue.replace(
                                  /([.,])[.,]+/g,
                                  "$1"
                                );
                                inputValue = inputValue.replace(/[^\d.,]/g, "");
                                e.target.value = inputValue;
                              }}
                              min={0}
                              defaultValue={sale.money_received}
                              onChange={(e) => {
                                setSale({
                                  ...sale,
                                  money_received: !e.target.value
                                    ? 0
                                    : Number(e.target.value),
                                  change: !e.target.value
                                    ? 0
                                    : Number(e.target.value) -
                                      sale.total_amount,
                                });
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
                          <span
                            className={`${sale.change < 0 && "text-red-500"}`}
                          >
                            ${sale.change.toLocaleString()}
                          </span>
                        </div>
                      </div>
                      <div className="flex justify-between gap-2">
                        <DialogClose asChild>
                          <Button size="default" variant="secondary">
                            Closed
                          </Button>
                        </DialogClose>
                        <Button
                          size="default"
                          className="bg-green-500 hover:bg-green-500/90"
                        >
                          Sell
                        </Button>
                      </div>
                    </div>
                  </DialogHeader>
                </DialogContent>
              </Dialog>
              <Drawer>
                <DrawerTrigger className="sm:hidden max-sm:visible" asChild>
                  <Button className="bg-green-500 w-full hover:bg-green-500/90">
                    To Sell ${sale.total_amount.toLocaleString()}
                  </Button>
                </DrawerTrigger>
                <DrawerContent>
                  <DrawerHeader>
                    <DrawerTitle>Pay invoice</DrawerTitle>
                    <DrawerDescription>
                      Everything ready? establish the payment method, money
                      received and the status of the invoice
                    </DrawerDescription>
                  </DrawerHeader>
                  <div className="p-3">
                    <div className="">
                      <span className="text-base">Payment method</span>
                      <div className="flex gap-2">
                        <Badge
                          onClick={() => {
                            setSale({ ...sale, payment_method: "Cash" });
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
                            setSale({
                              ...sale,
                              payment_method: "CreditCard",
                              change: 0,
                              money_received: 0,
                            });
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
                            setSale({ ...sale, payment_method: "Other" });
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
                    </div>
                    {sale.payment_method !== "CreditCard" && (
                      <>
                        <div className="pt-3">
                          <span>Money received</span>
                          <div className="w-full h-fit flex items-center">
                            <Input
                              autoFocus={false}
                              onInput={(e: any) => {
                                let inputValue = e.target.value;
                                inputValue = inputValue.replace(/[.,]+/g, ".");
                                inputValue = inputValue.replace(
                                  /([.,])[.,]+/g,
                                  "$1"
                                );
                                inputValue = inputValue.replace(/[^\d.,]/g, "");
                                e.target.value = inputValue;
                              }}
                              min={0}
                              defaultValue={sale.money_received}
                              onChange={(e) => {
                                setSale({
                                  ...sale,
                                  money_received: !e.target.value
                                    ? 0
                                    : Number(e.target.value),
                                  change: !e.target.value
                                    ? 0
                                    : Number(e.target.value) -
                                      sale.total_amount,
                                });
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
                    <div className="flex flex-col gap-3 pt-3">
                      <div className="flex justify-between items-center bg-muted h-[40px] px-3 rounded-md">
                        <div className="flex gap-1">
                          <span>Total</span>
                          <span>${sale.total_amount.toLocaleString()}</span>
                        </div>
                        <div className="flex gap-1">
                          <span>Change</span>
                          <span
                            className={`${sale.change < 0 && "text-red-500"}`}
                          >
                            ${sale.change.toLocaleString()}
                          </span>
                        </div>
                      </div>
                      <div className="flex justify-between gap-2">
                        <DrawerClose asChild>
                          <Button size="default" variant="secondary">
                            Closed
                          </Button>
                        </DrawerClose>
                        <Button
                          size="default"
                          className="bg-green-500 hover:bg-green-500/90"
                        >
                          Sell
                        </Button>
                      </div>
                    </div>
                  </div>
                </DrawerContent>
              </Drawer>
              <Button
                onClick={() => {
                  setSale({
                    ...sale,
                    total_amount: 0,
                    money_received: 0,
                    change: 0,
                    payment_method: "Cash",
                    total_articles: 0,
                    products: [],
                  });
                  setProductsSales([]);
                  setAddedsProducts([]);
                }}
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
              {products?.map((item, i) => {
                return (
                  <TableRow
                    onClick={() => {
                      const existing = productsSales.findIndex(
                        (product) => product.product_id === item.uuid
                      );

                      if (existing !== -1) {
                        setChanges(!changes);
                        productsSales[existing].amount += 1;
                        return;
                      }

                      setChanges(!changes);
                      setAddedsProducts([...addedsProducts, { ...item }]);
                      setProductsSales([
                        ...productsSales,
                        {
                          name: item.name,
                          amount: 1,
                          code: item.code,
                          description: item.description,
                          price: item.final_price,
                          folder_id: item.folder_id,
                          inventory_id: item.inventory_id,
                          product_id: item.uuid,
                        },
                      ]);
                    }}
                    className="cursor-pointer outline outline-1 outline-transparent transition-colors hover:outline-neutral-500/30 lg:w-[49%] w-[95%] bg-muted/50 flex rounded-md"
                    key={i}
                  >
                    <TableCell className="flex items-center gap-1">
                      <Badge
                        variant="secondary"
                        className={`w-16 h-16 flex items-center justify-center rounded-md p-0 bg-neutral-500/10 hover:bg-neutral-500/10`}
                      >
                        <Tag
                          strokeWidth={1}
                          className="w-5 h-5 text-neutral-500"
                        />
                      </Badge>
                      <div className="flex flex-col">
                        <strong className="capitalize text-base w-full max-sm:w-full max-md:w-[150px] max-[845px]:w-[250px] lg:w-[220px] xl:w-full whitespace-nowrap overflow-hidden text-ellipsis">
                          {item.name}
                        </strong>
                        <span className="capitalize text-base w-full max-sm:w-full max-md:w-[150px] whitespace-nowrap overflow-hidden text-ellipsis">
                          ${item.final_price.toLocaleString()}
                        </span>
                        <p className="text-xs opacity-50">{item.code}</p>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </div>
          </section>
        </ScrollArea>
      </div>
    </>
  );
}
