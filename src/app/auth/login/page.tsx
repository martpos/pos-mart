"use client";

import Link from "next/link";
import { Metadata } from "next";
import { FormLogin } from "./form";
import { HeaderAuth } from "@/components/header-auth";
import { useTheme } from "next-themes";
import { Card } from "@/components/ui/card";

export default function LoginAuth() {
  const { theme } = useTheme();
  return (
    <div className={`body-${theme}-gradient`}>
      <div
        className={`h-[100dvh] flex-col items-center justify-center md:grid lg:px-0 body-${theme} body-${theme}-gradient`}
      >
        <HeaderAuth urlLink="/auth/register" buttonText="Create an Account" />
        <div className="h-full flex items-center justify-between px-10">
          <div className="flex w-full border-0 flex-col justify-center p-10 rounded-3xl gap-3">
            <div className="flex flex-col space-y-2 text-center">
              <h1 className="text-4xl font-bold tracking-tighter">
                Welcome back
              </h1>
              <p className="text-sm text-muted-foreground">
                Enjoy infinite possibilities in <span translate="no">Mart</span>
                .
              </p>
            </div>
            <FormLogin />
            <p className="px-8 text-center text-sm text-muted-foreground whitespace-nowrap w-full">
              First time here?{" "}
              <Link
                href="/auth/register"
                className="text-blue-500 hover:underline underline-offset-4"
              >
                Create account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
