"use client";

import {
  ButtonLoaderAsync,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
} from "@/components";
import { useAccount } from "@/contexts";
import { useState } from "react";

export function Email() {
  const { account, editAccount } = useAccount();
  const [email, setEmail] = useState<string>();

  const validateEmail = (email: string) => {
    // Expresión regular para validar un email
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  return (
    <Card className="shadow-none">
      <CardHeader>
        <CardTitle>Email</CardTitle>
        <CardDescription>
          Write your best gmail, for those who want to connect you
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex max-sm:flex-col justify-between gap-3 w-full"
        >
          <Input
            placeholder="mart@mart.c"
            type="email"
            onChange={({ target: { value } }) => {
              if (validateEmail(value)) {
                setEmail(value);
              }
            }}
            defaultValue={account?.email}
          />
          <ButtonLoaderAsync
            runFn={email ? true : false}
            fn={async () => {
              await editAccount({ email });
            }}
          >
            Save
          </ButtonLoaderAsync>
        </form>
      </CardContent>
    </Card>
  );
}
