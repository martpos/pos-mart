"use client";

import { Form, H1, H3, Input, Label } from "@/components";
import { useDictionary, useFolder, useInventory } from "@/contexts";
import { useProductMethodsCUD } from "@/contexts/pos/product";
import { clsx } from "clsx";
import { ArrowLeft } from "lucide-react";
import { TextColor } from "mart-next";
import Link from "next/link";
import { HTMLInputTypeAttribute } from "react";
import { Message, ValidationRule, useForm } from "react-hook-form";

interface InputProps {
  label?: string;
  type?: HTMLInputTypeAttribute | undefined;
  key?: string;
  placeholder?: string;
  required?: boolean;
  value?: string | undefined;
  default_message?: string;
  options?: {
    required?: Message | ValidationRule<boolean>;
    min?: ValidationRule<number | string>;
    max?: ValidationRule<number | string>;
    maxLength?: ValidationRule<number | string>;
    minLength?: ValidationRule<number | string>;
    pattern?: ValidationRule;
  };
}

export function InputForm({
  label,
  default_message,
  options,
  placeholder,
  key,
  required,
  type,
  value,
}: InputProps) {
  const {
    register,
    formState: { errors },
  } = useForm();

  return (
    <div key={label} className="flex flex-col gap-1 w-full">
      <Label>
        {label} {required && TextColor("*", "red")}
      </Label>
      <Input
        {...register(key!, {
          required: options?.required,
          max: options?.max,
          min: options?.min,
          maxLength: options?.maxLength as any,
          minLength: options?.minLength as any,
          pattern: options?.pattern as any,
        })}
        defaultValue={value!}
        type={type}
        placeholder={placeholder}
        className={clsx({
          "border-red-500 focus-visible:ring-0": errors?.[key!],
        })}
      />

      <span
        className={clsx("text-xs h-[10px] w-full", {
          "text-red-500": errors?.[key!],
          "text-neutral-500": !errors?.[key!],
        })}
      >
        {errors?.[key!] ? (errors[key!]!.message as string) : default_message}
      </span>
    </div>
  );
}

export default function CreateProductPage() {
  const { lang } = useDictionary();
  const { folder } = useFolder();
  const { inventory } = useInventory();
  const { createProduct } = useProductMethodsCUD();

  return (
    <div className="w-full flex justify-center">
      <div className="w-full flex gap-2 items-start max-md:flex-col">
        <header className="py-5 z-10 bg-background sticky top-16 h-fit md:max-w-[300px] w-full">
          <Link
            className="flex gap-0 text-neutral-500 hover:text-current justify-start transition-all group w-fit items-center"
            href={`/${lang}/inventory/${inventory?.uuid}`}
          >
            <ArrowLeft className="icon relative right-0 group-hover:right-1 transition-all" />
            <span className="text-sm">Back</span>
          </Link>
          <H1 className="break-words max-w-[1000px] w-full text-wrap">
            Create Product
          </H1>
          <p className="text-neutral-500 w-full max-w-[800px]">
            Every product created here will be saved in the folder{" "}
            <span className="font-semibold">{folder?.name}</span>
          </p>
        </header>
        <article className="py-5 pb-10 flex flex-col gap-5 w-full">
          <section className="flex flex-col gap-5 w-full">
            <H3 className="w-full border-b">Create Individual Product</H3>
            <p className="text-sm text-muted-foreground">
              Creates a product that is sold and handled as individual units.
            </p>
            <div className="max-w-[500px]">
              <form></form>
              <Form
                fnWatch={(watch, setValue) => {
                  const { taxes, base_price, final_price } = watch;
                  if (base_price === "" || taxes === "") {
                    return;
                  } else {
                    const basePriceAsNumber = parseFloat(base_price);
                    const taxesAsNumber = parseFloat(taxes);

                    const increase = basePriceAsNumber * (taxesAsNumber / 100);
                    const price = basePriceAsNumber + increase;

                    if (!price) return;
                    if (final_price === "") {
                      setValue("final_price", price.toString());
                    } else {
                      const basePrice = parseFloat(final_price);
                      const plus = basePrice * (taxesAsNumber / 100);
                      const asd = basePrice + plus;

                      setValue("final_price", asd);
                    }
                  }
                }}
                button_submit={{
                  text: "Create Product",
                  cn: "border",
                  variant: "secondary",
                }}
                fnSubmit={async (data) => {
                  createProduct(data);
                }}
                inputs={[
                  {
                    label: "Name",
                    placeholder: "Enter a precise and descriptive name",
                    register: "name",
                    required: true,
                    options: {
                      required: {
                        value: true,
                        message: "Name is required",
                      },
                      maxLength: {
                        value: 25,
                        message: `The maximum character is 25`,
                      },
                    },
                  },
                  {
                    label: "Description",
                    placeholder: "Brief description of your folder",
                    register: "description",
                    required: false,
                    options: {
                      maxLength: {
                        value: 82,
                        message: `The maximum character is 82`,
                      },
                    },
                  },
                  {
                    label: "Code",
                    placeholder: "Bar code of product",
                    register: "code",
                    required: true,
                  },
                  {
                    label: "Initial Cost",
                    placeholder: "Initial Cost of product",
                    register: "initial_cost",
                    required: true,
                  },
                  {
                    label: "Base Price",
                    placeholder: "Base Price of product",
                    register: "base_price",
                    required: true,
                  },
                  {
                    label: "Final Price",
                    placeholder: "Final Price of product",
                    register: "final_price",
                    required: true,
                  },
                  {
                    label: "Taxes",
                    placeholder: "Taxes of product",
                    register: "taxes",
                    required: true,
                  },
                  {
                    label: "Quantity Available",
                    placeholder: "Quantity Available of product",
                    register: "quantity_available",
                    required: true,
                  },
                ]}
              />
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
