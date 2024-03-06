/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import {
  useAccount,
  useGetFolderProducts,
  useGetInventoryProducts,
  useLanguage,
  useProduct,
} from "@/hooks";
import { useParams, useRouter } from "next/navigation";
import { ButtonLoader } from "@/components/ButtonLoader";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input as IP } from "./config";
import { useTheme } from "next-themes";
import { PlanFree } from "@/subscriptionPlans";
import { toast } from "sonner";

export function CreateProductForm() {
  const { handleSubmit, register, watch: watchForm, setValue } = useForm();
  const { CreateProduct, creatingProduct } = useProduct();
  const { push } = useRouter();
  const params = useParams();
  const { taxes, base_price } = watchForm();
  const { tl } = useLanguage();
  const { theme } = useTheme();
  const { account } = useAccount();
  const { dataProducts } = useGetFolderProducts();

  const { t, path } = tl({
    path: "page.inventories.inventory_id.folder_id.create_product",
  });
  const ip = tl({ path: `${path}.input` });
  const bt = tl({ path: `${path}.buttons` });

  const InputProducts: IP[][] = [
    [
      { title: ip.t("name"), register: "name", required: true, type: "text" },
      { title: ip.t("code"), register: "code", required: true, type: "text" },
    ],
    [
      {
        title: ip.t("description"),
        register: "description",
        required: false,
        type: "text",
      },
    ],
    [
      {
        title: ip.t("category"),
        register: "category",
        required: false,
        type: "text",
      },
    ],
    [
      {
        title: ip.t("quantity"),
        register: "quantity",
        required: true,
        type: "number",
      },
      {
        title: ip.t("initial_cost"),
        register: "initial_cost",
        required: true,
        type: "number",
      },
      {
        title: ip.t("base_price"),
        register: "base_price",
        required: true,
        type: "number",
      },
    ],
    [
      {
        title: ip.t("taxes"),
        register: "taxes",
        required: true,
        type: "text",
      },
      {
        title: ip.t("final_price"),
        register: "final_price",
        required: true,
        type: "number",
      },
    ],
  ];

  useEffect(() => {
    if (base_price === "" || taxes === "") {
      setValue("final_price", base_price);
      return;
    }

    const basePriceAsNumber = parseFloat(base_price);
    const taxesAsNumber = parseFloat(taxes);

    const increase = basePriceAsNumber * (taxesAsNumber / 100);
    const final_price = basePriceAsNumber + increase;

    setValue("final_price", final_price.toString());
  }, [taxes, base_price]);

  useEffect(() => {
    document.title = "Create Product";
    setValue("taxes", 0);
  }, []);

  return (
    <div className={`body-${theme}-3 p-3`}>
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl font-black tracking-tighter">
            {t("title")}
          </CardTitle>
          <CardDescription>{t("description")}</CardDescription>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={handleSubmit(async (data) => {
              if (account === undefined) return;
              if (account?.suscription === "free") {
                if (dataProducts?.docs?.length! >= PlanFree.inventories) {
                  toast.info("Upgrade your pro subscription", {
                    cancel: {
                      label: "Close",
                    },
                    description: `You have reached the limit. The maximum inventory you can create is ${PlanFree.inventories}`,
                  });
                  push("/inventories");
                  return;
                }
              }
              await CreateProduct({
                name: data.name,
                code: data.code,
                description: data.description,
                category: data.category,
                quantity: data.quantity,
                initial_cost: data.initial_cost,
                base_price: data.base_price,
                taxes: data.taxes,
                final_price: data.final_price,
                folder_id: String(params.folder_id),
                inventory_id: String(params.inventory_id),
              });
              push(`/inventories/${params.inventory_id}/${params.folder_id}`);
            })}
            className="flex flex-col gap-3"
          >
            {InputProducts.map((inp, i) => {
              return (
                <div key={i} className="flex-col flex gap-2">
                  <div className="flex gap-3">
                    {InputProducts[i].map((input, i) => {
                      return (
                        <div key={i} className="w-full">
                          <Label>
                            {input.title}{" "}
                            {input.required ? (
                              <span className="opacity-70 text-red-500">*</span>
                            ) : (
                              <span className="opacity-70">(optional)</span>
                            )}
                          </Label>
                          <Input
                            type={input.type}
                            {...register(input.register, {
                              required: input.required,
                            })}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
            <div className="flex justify-between">
              <Link
                href={`/inventories/${params.inventory_id}/${params.folder_id}`}
              >
                <Button type="button" variant="destructive">
                  {bt.t("cancel")}
                </Button>
              </Link>
              <ButtonLoader
                isLoading={creatingProduct}
                baseText={bt.t("create")}
                loadingText={bt.t("creating")}
              />
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
