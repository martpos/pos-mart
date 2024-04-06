/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Label,
  ButtonLoader,
} from "@/components";
import { useAccount, useDictionary } from "@/contexts";
import { Dictionary } from "@/models";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

export function FullName() {
  const { account, editAccount } = useAccount();
  const {
    handleSubmit,
    setValue,
    formState: { errors },
    register,
  } = useForm();
  const [loading, setLoading] = useState(false);
  const { dict } = useDictionary();

  const { title, description, fields, save } =
    dict.page.account.cards.basic_info;

  const Inputs = [
    {
      label: fields.name.label,
      placeholder: fields.name.placeholder,
      key: "name",
      required: true,
    },
    {
      label: fields.last_name.label,
      placeholder: fields.last_name.placeholder,
      key: "last_name",
      required: false,
    },
  ];

  useEffect(() => {
    setValue("name", account?.name);
    setValue("last_name", account?.last_name);
  }, [account]);

  return (
    <Card className="shadow-none">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={handleSubmit(async (data) => {
            if (
              data.name !== account.name ||
              data.last_name !== account.last_name
            ) {
              setLoading(true);
              await editAccount(data);
              setLoading(false);
            }
          })}
          className="flex flex-col gap-3"
        >
          <div className="flex max-sm:flex-col justify-between w-full gap-3">
            {Inputs.map(({ label, key, placeholder, required }) => {
              return (
                <div className="flex flex-col w-full gap-1" key={label}>
                  <Label>{label}</Label>
                  <Input
                    placeholder={placeholder}
                    disabled={!account}
                    {...register(key, {
                      maxLength: {
                        value: 55,
                        message: "The maximum number of characters is 55",
                      },
                      required: {
                        value: required,
                        message: `${label} is required`,
                      },
                    })}
                  />
                  <span className="h-4 text-sm text-red-500 dark:text-red-400">
                    {errors[key] ? errors[key]?.message?.toString() : ""}
                  </span>
                </div>
              );
            })}
          </div>
          <ButtonLoader type="submit" loading={loading}>
            {save}
          </ButtonLoader>
        </form>
      </CardContent>
    </Card>
  );
}
