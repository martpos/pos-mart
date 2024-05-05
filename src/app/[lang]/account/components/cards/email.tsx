"use client";

import {
  ButtonLoaderAsync,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Label,
} from "@/components";
import { useAccount, useDictionary } from "@/contexts";
import { useState } from "react";

export function Email() {
  const { account, editAccount } = useAccount();
  const [email, setEmail] = useState<string>();
  const { dict } = useDictionary();
  const { title, description, fields, save } = dict.page.account.cards.contact;

  const Inputs = [
    {
      label: fields.email.label,
      placeholder: fields.email.placeholder,
      required: false,
    },
  ];

  const validateEmail = (email: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  return (
    <Card className="shadow-none">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex max-sm:flex-col items-end justify-between gap-3 w-full"
        >
          <div className="flex flex-col w-full gap-1">
            <Label>{Inputs[0].label}</Label>
            <Input
              placeholder={Inputs[0].placeholder}
              type="email"
              onChange={({ target: { value } }) => {
                if (validateEmail(value)) {
                  setEmail(value);
                }
              }}
              defaultValue={account?.email}
            />
          </div>
          <ButtonLoaderAsync
            runFn={email ? true : false}
            fn={async () => {
              await editAccount({ email });
            }}
          >
            {save}
          </ButtonLoaderAsync>
        </form>
      </CardContent>
    </Card>
  );
}
