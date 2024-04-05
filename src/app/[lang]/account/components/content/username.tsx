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
import { useParams } from "next/navigation";
import { useState } from "react";
import { useDocumentTitle } from "usehooks-ts";

export function Username() {
  const { account, editAccount } = useAccount();
  const [username, setUsername] = useState<string>();
  const { lang } = useParams();
  useDocumentTitle(`${account?.name ?? "Account"} - Mart POS`, {
    preserveTitleOnUnmount: false,
  });

  return (
    <Card className="shadow-none">
      <CardHeader>
        <CardTitle>Username</CardTitle>
        <CardDescription>
          Changing your username can have unintended side effects.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex max-sm:flex-col justify-between gap-3 w-full"
        >
          <div className="flex items-center w-full">
            <span className="h-9 cursor-not-allowed text-sm text-neutral-500 bg-muted border-r-0 flex items-center border px-3 rounded-tl-md rounded-bl-md">
              mart.c/{lang}/
            </span>
            <Input
              placeholder="user_123"
              onChange={({ target: { value } }) => {
                setUsername(value);
              }}
              defaultValue={account?.username}
              className="rounded-tl-none rounded-bl-none"
            />
          </div>
          <ButtonLoaderAsync
            runFn={username ? true : false}
            fn={async () => {
              await editAccount({ username: username?.trim() });
              setUsername(undefined);
            }}
          >
            Save
          </ButtonLoaderAsync>
        </form>
      </CardContent>
    </Card>
  );
}
