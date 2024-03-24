/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useLocalStorage } from "@/hooks/use-localStorage";
import { children } from "@/types";
import { createContext, useContext, useEffect, useState } from "react";
import { productSold, salesEntity } from "./[cash_registers_id]/type";
import { TypeProduct } from "@/types/product";
import { useACashRegisterStatus, useCashRegister } from "@/context-mart";
import { useSession } from "next-auth/react";
import { ACashRegisters } from "@/hooks/use-cashRegisters";
import { TypeCashRegisterStatus } from "@/types/cash_registers_status";

const salesContext = createContext({});

interface values {
  sale: salesEntity;
  productsToSell: productSold[];
  addedProducts: TypeProduct[];
  changes: boolean;
  cashRegister: ACashRegisters;
  cashRegisterStatus: TypeCashRegisterStatus;
  filterProductsToSellResults: productSold[];
  filterProductsToSellQuery: string;
  refresh: () => void;
  ProductsAvailable: (product_id: string, amount: number) => boolean;
  MinusProductAmount: (product_id: string) => void;
  PlusProductAmount: (product_id: string) => boolean;
  RemoveProductToSell: (product_id: string) => void;
  AddAProductToSale: (
    product_id: string,
    addedProduct: TypeProduct,
    productToSell: productSold
  ) => void;
  CancelSale: () => void;
  setProductsSale: () => void;
  setPaymentMethod: (payment_method: "Cash" | "CreditCard" | "Other") => void;
  setMoneyReceivedAndChange: (money: number) => void;
  FilterProductsToSell: (query: string) => productSold[];
  ChargeProductsToSell: () => void;
}

const SalesProvider = ({ children }: children) => {
  const { cashRegister } = useCashRegister();
  const { cashRegisterStatus } = useACashRegisterStatus();
  const { data: session }: any = useSession();
  const [changes, setChanges] = useState(false);
  const [filterProductsToSellResults, setFilterProductsToSellResults] =
    useLocalStorage<productSold[]>("filterProductsToSellResults", []);
  const [productsToSell, setProductsToSell] = useLocalStorage<productSold[]>(
    "ProductsToSell",
    []
  );
  const [addedProducts, setAddedProducts] = useLocalStorage<TypeProduct[]>(
    "AddedProducts",
    []
  );
  const [sale, setSale] = useLocalStorage<salesEntity>("Sale", {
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
  });
  const [filterProductsToSellQuery, setFilterProductsToSellQuery] =
    useLocalStorage("filterProductsToSellQuery", "", { json: false });
  const [salesDone, setSalesDone] = useLocalStorage<salesEntity[]>(
    "salesDone",
    []
  );

  function refresh() {
    setChanges(!changes);
  }

  function ProductsAvailable(product_id: string, amount: number): boolean {
    let available = true;
    const product = addedProducts?.find((p) => p.uuid === product_id);
    if (product?.quantity! <= amount) {
      available = false;
    }
    return available;
  }

  function MinusProductAmount(product_id: string) {
    const product = productsToSell.findIndex(
      (p) => p.product_id === product_id
    );

    if (product !== -1) {
      productsToSell[product].amount -= 1;
      refresh();
      return;
    }
  }

  function PlusProductAmount(product_id: string): boolean {
    const product = productsToSell.findIndex(
      (p) => p.product_id === product_id
    );

    if (product !== -1) {
      productsToSell[product].amount += 1;
      refresh();
    }
    return product !== -1;
  }

  function RemoveProductToSell(product_id: string) {
    const product = productsToSell.findIndex(
      (p) => p.product_id === product_id
    );
    productsToSell.splice(product, 1);
    refresh();
  }

  function AddAProductToSale(
    product_id: string,
    addedProduct: TypeProduct,
    productToSell: productSold
  ) {
    const plus = PlusProductAmount(product_id);
    if (plus) return;
    setAddedProducts([...addedProducts, { ...addedProduct }]);
    setProductsToSell([...productsToSell, { ...productToSell }]);
    refresh();
  }

  function CancelSale() {
    setSale({
      ...sale,
      total_amount: 0,
      money_received: 0,
      change: 0,
      payment_method: "Cash",
      total_articles: 0,
      products: [],
    });
    setProductsToSell([]);
    setAddedProducts([]);
    setFilterProductsToSellResults([]);
    setFilterProductsToSellQuery("");
  }

  function setProductsSale() {
    setSale({ ...sale, products: productsToSell });
    refresh();
  }

  function setPaymentMethod(payment_method: "Cash" | "CreditCard" | "Other") {
    if (payment_method === "CreditCard") {
      setSale({
        ...sale,
        payment_method: "CreditCard",
        change: 0,
        money_received: 0,
      });
      return;
    }
    setSale({ ...sale, payment_method });
  }

  function setMoneyReceivedAndChange(money: number) {
    setSale({
      ...sale,
      money_received: !money ? 0 : money,
      change: !money ? 0 : money - sale.total_amount,
    });
  }

  function FilterProductsToSell(query: string = "") {
    setFilterProductsToSellQuery(query);
    if (query === "") {
      setFilterProductsToSellResults([]);
      return;
    }

    const results = productsToSell.filter((product) => {
      return (
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.price.toString().toLowerCase().includes(query.toLowerCase()) ||
        product.code.toString().includes(query.toLowerCase())
      );
    });

    setFilterProductsToSellResults(results);
  }

  function ChargeProductsToSell() {
    setSalesDone([...salesDone, sale]);
    CancelSale();
  }

  useEffect(() => {
    if (filterProductsToSellQuery !== "") {
      FilterProductsToSell(filterProductsToSellQuery);
    }
  }, [productsToSell]);

  useEffect(() => {
    let total_amount = 0;
    let total_articles = 0;

    const updatedProductsSales = productsToSell
      .map((element) => {
        const updatedElement = { ...element };
        total_amount += updatedElement.price * updatedElement.amount;
        total_articles += updatedElement.amount;
        return updatedElement;
      })
      .filter((product) => product.amount !== 0);

    setProductsToSell(updatedProductsSales);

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

  return (
    <salesContext.Provider
      value={{
        //variables
        sale,
        productsToSell,
        addedProducts,
        changes,
        cashRegister,
        cashRegisterStatus,
        filterProductsToSellResults,
        filterProductsToSellQuery,
        //fns
        refresh,
        ProductsAvailable,
        MinusProductAmount,
        PlusProductAmount,
        RemoveProductToSell,
        AddAProductToSale,
        CancelSale,
        setProductsSale,
        setPaymentMethod,
        setMoneyReceivedAndChange,
        FilterProductsToSell,
        ChargeProductsToSell,
      }}
    >
      {children}
    </salesContext.Provider>
  );
};

const useSales = () => {
  return useContext(salesContext) as values;
};

export { SalesProvider, useSales };
