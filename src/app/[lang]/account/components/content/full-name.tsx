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
import { useAccount } from "@/contexts";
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

  useEffect(() => {
    setValue("name", account?.name);
    setValue("last_name", account?.last_name);
  }, [account]);

  const Inputs = [
    {
      label: "Name",
      key: "name",
      placeholder: "Jefferson",
    },
    {
      label: "Last Name",
      key: "last_name",
      placeholder: "Lopez",
    },
  ];

  return (
    <Card className="shadow-none">
      <CardHeader>
        <CardTitle>Basic info</CardTitle>
        <CardDescription>
          Please enter your full name, or a display name you are comfortable
          with.
        </CardDescription>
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
            {Inputs.map(({ label, key, placeholder }) => {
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
                        value: true,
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
            Save
          </ButtonLoader>
        </form>
      </CardContent>
    </Card>
  );
}
